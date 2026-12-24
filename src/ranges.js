import { decodePeaks } from "./peak-mesh.js";
import { skyField } from "./cloud-deck.js";
import { tablet } from "./device.js";
import * as T from "three";
import {
  columns,
  rings,
  lightWidth,
  lightHeight,
  rangeNames,
  radiusAt,
  reliefRows,
} from "./range-layout.js";
import { textures } from "./scenery.js";
import { crownCover } from "./crown-cover.js";
import { hasHillwood } from "./hillwood.js";

async function loadPeaks(id) {
  const url = new URL(`./peaks/${rangeNames[id]}_hi.bin`, import.meta.url).href;
  const read = async (uri) => {
    const response = await fetch(uri);
    if (!response.ok) throw Error("Fine elevation unavailable");
    return decodePeaks(await response.arrayBuffer());
  };
  try {
    return await read(url);
  } catch (error) {
    if (url.includes("cdn.jsdelivr.net"))
      return read(url.replace("cdn.jsdelivr.net", "fastly.jsdelivr.net"));
    throw error;
  }
}
export async function readRange(id, large = false) {
  const peaks = large ? loadPeaks(id).catch(() => null) : null;
  const url = new URL(`./ranges/${rangeNames[id]}.bin`, import.meta.url).href;
  const offset = columns * rings * 2;
  async function load(uri) {
    const res = await fetch(uri);
    if (!res.ok) throw Error("Range data unavailable");
    const data = await res.arrayBuffer();
    if (data.byteLength !== offset + lightWidth * lightHeight * 2)
      throw Error("Incomplete range data");
    return data;
  }
  const data = await load(url).catch((e) => {
    if (!url.includes("cdn.jsdelivr.net")) throw e;
    return load(url.replace("cdn.jsdelivr.net", "fastly.jsdelivr.net"));
  });
  const field = new T.DataTexture(
    new Uint8Array(data, offset),
    lightWidth,
    lightHeight,
    T.RGFormat,
  );
  field.wrapS = T.RepeatWrapping;
  field.generateMipmaps = true;
  field.minFilter = T.LinearMipMapLinearFilter;
  field.magFilter = T.LinearFilter;
  field.needsUpdate = true;
  return {
    heights: new Int16Array(data, 0, columns * rings),
    field,
    peaks: await peaks,
  };
}

// Smooth normals across the seams between wedges and their radial cells, so
// close slopes can be lit by the sun instead of by the coarse light chart.
export function rangeNormals(geometries) {
  const seams = new Map();
  for (const g of geometries) {
    g.computeVertexNormals();
    const { position, normal } = g.attributes;
    for (let i = 0; i < position.count; i++) {
      const key =
        Math.round(position.getX(i) * 4) * 1e6 +
        Math.round(position.getZ(i) * 4);
      const seen = seams.get(key);
      if (seen) seen.push(normal, i);
      else seams.set(key, [normal, i]);
    }
  }
  const sum = new T.Vector3(),
    v = new T.Vector3();
  for (const list of seams.values()) {
    if (list.length < 4) continue;
    sum.set(0, 0, 0);
    for (let i = 0; i < list.length; i += 2)
      sum.add(v.fromBufferAttribute(list[i], list[i + 1]));
    sum.normalize();
    for (let i = 0; i < list.length; i += 2)
      list[i].setXYZ(list[i + 1], sum.x, sum.y, sum.z);
  }
}

// True world-space parallax at true depth.
export function mountainRange(
  scene,
  id,
  sun,
  clock = { value: 0 },
  clouds,
  deck = null,
) {
  const { heights, field, peaks } = textures.range;
  const mat = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      lighting: { value: field },
      weather: { value: clouds },
      seconds: clock,
      ...(deck ? { skyVolume: deck } : {}),
      rock: { value: (textures.vault || textures.rocks_ground_05).map },
      rockBump: {
        value: (textures.vault || textures.rocks_ground_05).normalMap,
      },
      soil: {
        value: (textures.local || textures.vault || textures.rocks_ground_05)
          .map,
      },
      air: { value: scene.fog.color },
      sun: { value: sun },
    },
    defines: {
      REGION: id,
      FINE_RANGE: peaks ? 1 : 0,
      CLOSE_RANGE: tablet ? 0 : 1,
      // Real trees stand here, so the ground only needs their undergrowth.
      PLANTED: hasHillwood(id) ? 1 : 0,
      MOVING_CLOUDS: clouds ? 1 : 0,
    },
    vertexShader: `
 #if FINE_RANGE
 attribute vec2 skyAccess;varying vec2 accessLight;
 #endif
   varying vec2 chart;varying vec3 terrain,lie;
   void main(){
    chart=uv;terrain=position;lie=normal;
    #if FINE_RANGE
    accessLight=skyAccess;
    #endif
    vec4 eye=viewMatrix*vec4(position,1.);
    float depth=-eye.z;
    // The road probe only reaches 125 m. Reserve its last metre
    // for the distant skyline so glass reflects ridges, not empty sky.
    if(projectionMatrix[3][2]/(projectionMatrix[2][2]+1.) < 130. && depth>123.){
      eye.xyz*=(123.+1.9*(1.-123./depth))/depth;
    }
    gl_Position=projectionMatrix*eye;
   }`,
    fragmentShader: `
 #if FINE_RANGE
 varying vec2 accessLight;
 #endif
   varying vec2 chart;varying vec3 terrain,lie;
   uniform sampler2D lighting,rock,weather,rockBump,soil;
   ${crownCover}
   uniform float seconds;
   ${deck ? skyField : ""}
   uniform vec3 sun,air;
   void main(){
    vec2 bake=texture2D(lighting,chart).rg;
    vec3 delta=terrain-cameraPosition;
    float dist=length(delta);
    float sunward=pow(max(dot(sun,delta/dist),0.),6.);
    // Follow the fold of the ridge rather than stretching rock across
    // a whole radial chart. A sloping dirt band breaks up vertical cuts.
    vec2 plane=terrain.xz*.0021;
    float fold=texture2D(rock,plane).g;
    vec2 uv=vec2(chart.x*89.+fold*.24,terrain.y*.027+chart.y*7.+fold*.11);
    vec3 stone=texture2D(rock,uv).rgb;
    float grain=texture2D(rock,terrain.xz*.009+vec2(.13,.034)*stone.g).g;
    vec2 scarp=vec2(chart.x*55.+fold*.21,terrain.y*.012+chart.y*4.);
    vec3 fracture=texture2D(rock,scarp+vec2(grain,stone.g)*.094).rgb;
    float slope=clamp(bake.g+.47*(stone.g-.19)+.26*(fracture.r-.25),0.,1.);
    float face=smoothstep(.085,.49,slope);
    float y=terrain.y;
    float light=clamp((bake.r-.223)*1.38,0.,1.);
    // Read valley depth at two footprints of the baked drainage field.
    vec2 flank=texture2D(lighting,chart,3.8).rg;
    float ravine=smoothstep(.025,.24,flank.r-bake.r+.11*(flank.g-bake.g));
    float treeline=1.-smoothstep(95.,301.,y+67.*fold+83.*slope-49.*ravine);
    // Isolate local crests and gullies from the broad slope. Fade the
    // relief with distance so the skyline stays stable at racing speed.
    float broad=texture2D(lighting,chart,2.2).r;
    float relief=clamp((bake.r-broad)*2.9,-.48,.38)*(1.-smoothstep(800.,2250.,dist));
    light=clamp(light+relief*.63,0.,1.12);
    float skylight=(.135+.44*bake.r)*(1.+min(0.,relief)*.67);
    vec3 albedo;
    #if REGION == 0
     float beds=y+stone.r*4.+sin(terrain.x*.032)*1.4+2.7*sin(terrain.z*.016);
     float band=texture2D(rock,vec2(chart.x*46.+grain*.28,beds*.019+fracture.g*.19)).g;
     vec3 oxide=mix(vec3(.22,.062,.024),vec3(.58,.246,.105),smoothstep(.04,.22,band));
     albedo=mix(oxide,vec3(.63,.44,.27),smoothstep(200.,340.,beds+grain*51.))*(.54+2.1*stone.g);
     albedo=mix(albedo,vec3(.083,.071,.042),.67*(1.-face)*(1.-smoothstep(55.,192.,y)));
    #elif REGION == 3
     // Snow stays in sheltered chutes while the wind scours exposed rock.
     vec2 fallLine=vec2(chart.x*217.+grain*.51,terrain.y*.012+fold*.4);
     vec3 seams=texture2D(rock,fallLine).rgb;
     float fluting=smoothstep(.05,.46,seams.g+.23*stone.r);
     float pack=.33+.00041*y-.79*slope+.24*grain+.28*fracture.r-relief*.17+.15*ravine;
     float snow=smoothstep(.144,.32,pack+.26*fluting-.151*face);
     vec3 slate=vec3(.118,.152,.19)*(.27+1.9*stone.r+.71*fluting);
     vec3 firn=vec3(.74,.82,.91)*(.45+.47*grain+.65*stone.g+.32*fracture.r);
     albedo=mix(slate,firn,snow);
     light*=.72+.49*fluting;
     skylight+=.034;
    #elif REGION == 5
     vec3 green=mix(vec3(.009,.023,.018),vec3(.056,.105,.048),smoothstep(.065,.38,grain));
     // Humid windward valleys carry dense tree cover well above
     // the water. Bare basalt shows through on the steepest ridges.
     float humid=smoothstep(.06,.31,fold+.39*grain+.18*ravine);
     green*=mix(vec3(.54,.77,.79),vec3(1.04,1.19,1.08),humid);
     float rockFace=smoothstep(.31,.71,slope+.21*fracture.g-.34*grain-.17*humid);
     vec3 basalt=mix(vec3(.053,.059,.065),vec3(.21,.17,.143),smoothstep(.11,.37,stone.r+.13*fold));
     albedo=mix(green,basalt*(.41+.96*fracture.g),rockFace);
     light=mix(light,bake.r,.27);
     skylight+=.085;
     albedo=mix(vec3(.5,.43,.29),albedo,smoothstep(-3.,.5,y+grain*3.));
    #elif REGION == 1
     albedo=mix(vec3(.13,.092,.064),vec3(.32,.188,.106),face)*(.69+grain*1.33);
    #else
     vec3 shale=vec3(.132,.15,.155)*(.58+stone.g*2.19);
     vec3 alpine=vec3(.043,.082,.051)*(.44+grain*2.8);
     albedo=mix(alpine,shale,smoothstep(.2,.67,slope+grain*.37));
     albedo=mix(albedo,vec3(.49,.58,.64),smoothstep(305.,425.,y+grain*86.-slope*154.));
    #endif
    #if REGION==2 || REGION==4 || REGION==5
      float timber=treeline*(1.-smoothstep(.19,.58,slope+.27*fold-.41*grain));
      float crown=texture2D(rock,terrain.xz*.037+stone.rg*.062).r;
      vec3 greenSlope=mix(vec3(.008,.019,.012),vec3(.049,.096,.033),smoothstep(.014,.27,crown+grain*.31));
      float grove=smoothstep(.062,.36,crown+.46*grain-.22*fracture.r);
      greenSlope*=mix(vec3(.44,.55,.63),vec3(1.22,1.25,1.08),grove);
      albedo=mix(albedo,greenSlope,timber*.86);
      light*=.89+.28*grove;
      timber*=smoothstep(1.,4.,y);
    #endif
    // The suspended course passes within two hundred metres of the first
    // slopes. Give them scanned stone, soil and tree crowns at true scale.
    float nearby=0.;vec3 facing=normalize(lie);
    if(dot(facing,delta)>0.)facing=-facing;
    #if CLOSE_RANGE
    // Snow is blank without its relief, so carry it further out.
    #if REGION == 3
    nearby=1.-smoothstep(800.,2300.,dist);
    #else
    nearby=1.-smoothstep(430.,1150.,dist);
    #endif
    if(nearby>0.){
      vec3 w=facing*facing;w*=w;w/=w.x+w.y+w.z;
      vec3 p=terrain*.041,dx=dFdx(p),dy=dFdy(p);
      vec3 grit=vec3(0.),bump=vec3(0.);
      if(w.x>.04){grit+=w.x*(textureGrad(rock,p.zy,dx.zy,dy.zy).rgb+textureGrad(rock,p.zy*3.7+.3,dx.zy*3.7,dy.zy*3.7).rgb);
        vec2 b=textureGrad(rockBump,p.zy,dx.zy,dy.zy).rg*2.-1.;bump+=w.x*vec3(0.,b.yx);}
      if(w.z>.04){grit+=w.z*(textureGrad(rock,p.xy,dx.xy,dy.xy).rgb+textureGrad(rock,p.xy*3.7+.3,dx.xy*3.7,dy.xy*3.7).rgb);
        vec2 b=textureGrad(rockBump,p.xy,dx.xy,dy.xy).rg*2.-1.;bump+=w.z*vec3(b,0.);}
      if(w.y>.04){grit+=w.y*(textureGrad(rock,p.xz,dx.xz,dy.xz).rgb+textureGrad(rock,p.xz*3.7+.3,dx.xz*3.7,dy.xz*3.7).rgb);
        vec2 b=textureGrad(rockBump,p.xz,dx.xz,dy.xz).rg*2.-1.;bump+=w.y*vec3(b.x,0.,b.y);}
      vec3 mean=max(textureLod(rock,vec2(.5),12.).rgb,vec3(.01));
      vec3 turf=textureGrad(soil,p.xz*1.7,dx.xz*1.7,dy.xz*1.7).rgb/max(textureLod(soil,vec2(.5),12.).rgb,vec3(.01));
      vec3 stoneDetail=clamp(grit*.5/mean,vec3(.25),vec3(2.4));
      float flatland=smoothstep(.72,.9,facing.y);
      vec3 texel=mix(stoneDetail,clamp(turf,vec3(.35),vec3(1.9)),flatland*.75);
      #if REGION == 3
       // Wind packs the snow into ripples and drifts, scours rocks bare and
       // leaves stands of dark conifers on the lower benches.
       texel=mix(texel,vec3(1.),.35);bump*=.7;
       vec2 lee=mat2(.86,.51,-.51,.86)*terrain.xz;
       vec2 gustA=texture2D(rockBump,lee*vec2(.0052,.021)).rg*2.-1.;
       vec2 gustB=texture2D(rockBump,lee*vec2(.021,.093)+.4).rg*2.-1.;
       vec2 packed=(gustA*1.15+gustB*.8*(1.-smoothstep(300.,800.,dist)))*mat2(.86,.51,-.51,.86);
       bump+=vec3(packed.x,0.,packed.y)*snow*.62;
       float ridge=texture2D(rock,terrain.xz*.0019+.2).g/mean.g-1.;
       float scour=smoothstep(.3,.62,.75*ridge+.22*(texel.g-1.)+1.5*(1.-facing.y)-.12);
       // Buttresses, chutes and joints tens of metres wide. Without them a
       // bare face seen from the road is a smooth, waxy mound.
       float bare=max(scour,(1.-snow)*smoothstep(.9,.62,facing.y));
       if(bare>.01){
       float level=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))*.0529)+log2(float(textureSize(rock,0).x))-.6);
       vec3 q=p*.23,crag=vec3(0.),set=vec3(0.);
       if(w.x>.04){crag+=w.x*textureLod(rock,q.zy,level).rgb;
         vec2 b=textureLod(rockBump,q.zy,level).rg*2.-1.;set+=w.x*vec3(0.,b.yx);}
       if(w.z>.04){crag+=w.z*textureLod(rock,q.xy,level).rgb;
         vec2 b=textureLod(rockBump,q.xy,level).rg*2.-1.;set+=w.z*vec3(b,0.);}
       if(w.y>.04){crag+=w.y*textureLod(rock,q.xz,level).rgb;
         vec2 b=textureLod(rockBump,q.xz,level).rg*2.-1.;set+=w.y*vec3(b.x,0.,b.y);}
       float block=crag.g/mean.g;
       vec3 granite=vec3(.145,.147,.15)*(.45+.6*stoneDetail.g)*clamp(block*block,.3,2.);
       albedo=mix(albedo,granite,bare*.92);
       // Snow lodges on every shelf and down the joints of a bare face.
       float lodged=smoothstep(.62,.98,facing.y+.75*set.y+.3*(1.-block)+.12*(texel.g-1.));
       albedo=mix(albedo,vec3(.72,.77,.84),lodged*bare*.85);
       bump+=set*1.5*bare;
       }
       vec2 pines=terrain.xz/5.2+(texel.rg-1.)*.35;
       float bench=texture2D(rock,terrain.xz*.0023+.6).g/mean.g+.35*texture2D(rock,terrain.xz*.011).g/mean.g;
       float stands=smoothstep(1.3,1.55,bench)*smoothstep(.62,.8,facing.y)*(1.-smoothstep(95.,170.,y+30.*grain))*smoothstep(2.,8.,y);
       if(stands>0.){
         float apart=1.-smoothstep(.28,.8,max(length(dx.xz),length(dy.xz))*4.7);
         vec4 tree=mix(vec4(0.,0.,.4,.5),crownsAt(pines),apart);
         float kept=stands*mix(.62,smoothstep(.04,.2,tree.z)*step(tree.w,.35+.6*stands),apart);
         vec3 needles=mix(vec3(.018,.032,.03),vec3(.34,.39,.44),smoothstep(.62,.95,tree.z+.3*(texel.g-1.)));
         albedo=mix(albedo,needles,kept);
         bump=mix(bump,vec3(tree.x,0.,tree.y)*.9,kept);
       }
      #endif
      float leafy=0.;
      #if REGION==2 || REGION==4 || REGION==5
       // Crowns merge into a soft cover once they shrink below a few pixels.
       // Species grow in patches of different height, so crowns never tile.
       float size=mix(5.4,9.6,smoothstep(.8,1.25,texture2D(rock,terrain.xz*.0037).g/mean.g));
       vec2 stand=terrain.xz/6.8+vec2(.23,.17)*terrain.y*.06+(texel.rg-1.)*.62;
       vec2 understory=mat2(.8,.6,-.6,.8)*terrain.xz/3.9+(texel.gb-1.)*.5;
       float pixel=max(length(dx.xz),length(dy.xz))*3.6;
       float distinct=1.-smoothstep(.28,.8,pixel);
       #if REGION == 4 || REGION == 2
       // Damp slopes stay wooded until they are nearly sheer. The stone left
       // showing between the stands is stained by lichen and wet soil.
       leafy=smoothstep(.12,.4,timber+.34*(grove-.4)+.3*treeline*(1.-face))*smoothstep(.42,.64,facing.y);
       vec3 lichen=mix(vec3(.082,.083,.066),vec3(.2,.19,.165),smoothstep(.55,1.5,stoneDetail.g));
       lichen=mix(lichen,vec3(.05,.066,.028),smoothstep(.3,.75,facing.y+.5*(grain-.3))*.7);
       albedo=mix(albedo,lichen,nearby*.85);
       #else
       leafy=smoothstep(.34,.62,timber+.34*(grove-.4))*smoothstep(.45,.68,facing.y);
       #endif
       if(leafy>0.){
         vec4 crown=vec4(0.,0.,.52,.5);
         // Most of a wooded range is too far to tell single trees apart.
         if(distinct>0.){
           vec4 low=crownsAt(understory);
           // Standing trees cover the gentler slopes close by. Walls and the
           // far side of the valley still need their crowns painted.
           #if PLANTED
           float bare=1.-smoothstep(.44,.58,facing.y)*(1.-smoothstep(430.,640.,dist));
           #else
           float bare=1.;
           #endif
           vec4 tall=low*vec4(.7,.7,.62,1.);
           if(bare>.01){
           tall=crownsAt(stand);
           tall.z*=.78+.4*tall.w;
           tall=mix(tall,low*vec4(.7,.7,.72,1.),step(tall.z,low.z*.72));
           tall.z*=mix(1.12,.86,smoothstep(5.4,9.6,size)*low.z);
           tall=mix(low*vec4(.7,.7,.62,1.),tall,bare);
           }
           crown=mix(crown,tall,distinct);
         }
         vec3 leaf=mix(vec3(.021,.044,.014),vec3(.082,.112,.031),crown.w*.65+.35*grove);
         #if REGION == 2
         // Rain cloud takes the yellow out of the leaves.
         leaf=mix(vec3(dot(leaf,vec3(.3,.6,.1))),leaf,.6)*vec3(.8,.84,.86);
         #endif
         leaf*=mix(.22,1.2,crown.z)*clamp(.25+.75*stoneDetail.g,.3,1.7);
         albedo=mix(albedo,leaf,leafy*nearby);
         bump=mix(bump,vec3(crown.x,0.,crown.y)*.55+bump*1.15,leafy);
       }
      #endif
      #if REGION != 3 && REGION != 0
       // Buttresses and chutes, tens of metres wide, under the fine grain.
       float steep=smoothstep(.86,.55,facing.y)*(1.-leafy);
       if(steep>.01){
         float level=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))*.0529)+log2(float(textureSize(rock,0).x))-.6);
         vec3 q=p*.23;float block=0.;vec3 set=vec3(0.);
         if(w.x>.04){block+=w.x*textureLod(rock,q.zy,level).g;
           vec2 b=textureLod(rockBump,q.zy,level).rg*2.-1.;set+=w.x*vec3(0.,b.yx);}
         if(w.z>.04){block+=w.z*textureLod(rock,q.xy,level).g;
           vec2 b=textureLod(rockBump,q.xy,level).rg*2.-1.;set+=w.z*vec3(b,0.);}
         if(w.y>.04){block+=w.y*textureLod(rock,q.xz,level).g;
           vec2 b=textureLod(rockBump,q.xz,level).rg*2.-1.;set+=w.y*vec3(b.x,0.,b.y);}
         block/=mean.g;
         float pillar=textureLod(rock,vec2(dot(terrain.xz,vec2(.0051,-.0047)),y*.0011)+texel.rg*.012,max(0.,level-1.)).g/mean.g;
         float split=1.-smoothstep(.03,.19,abs(pillar-.95));
         albedo*=mix(1.,clamp(block*block,.35,1.9)*(1.-.55*split),steep*nearby);
         bump+=set*1.4*steep;
       }
      #endif
      #if REGION < 2
       // Bedding planes, desert varnish and rubble on a bare wall.
       texel=pow(texel,vec3(1.9));
       float bedY=y+2.4*fold+1.1*texel.g;
       vec3 seam=texture2D(rock,vec2(dot(terrain.xz,vec2(.0041,.0037)),bedY*.043)).rgb/mean;
       #if REGION == 1
       // Shale beds differ in tone, hardly in hue, and break off in places.
       float broken=smoothstep(.75,1.3,texture2D(rock,terrain.xz*.0061+y*.003).g/mean.g);
       texel*=mix(1.,clamp(mix(seam.g,seam.r,.3),.55,1.4),(.25+.35*broken)*(1.-w.y));
       #else
       texel*=mix(vec3(1.),clamp(seam*seam,vec3(.35),vec3(1.7)),.75*(1.-w.y));
       #endif
       float varnish=smoothstep(.75,1.25,texture2D(rock,vec2(dot(terrain.xz,vec2(.019,.023)),y*.0037)).g/mean.g);
       texel*=mix(vec3(.62,.58,.6),vec3(1.12,1.08,1.02),varnish);
       bump*=1.35;
      #endif
      albedo*=mix(vec3(1.),texel,nearby*(1.-leafy*.85));
      facing=normalize(facing+bump*nearby*mix(1.1,.9,leafy));
    }
    #endif
    #if REGION == 5
     // The coastal plain is a mosaic of forest, meadow and bare red earth.
     float plain=smoothstep(.8,.94,abs(normalize(lie).y))*(1.-smoothstep(40.,75.,y));
     if(plain>0.){
      vec3 tone=texture2D(rock,vec2(.5),12.).rgb;
      float parcel=1.+1.9*(texture2D(rock,terrain.xz*.00153+.13*fold,2.).g/tone.g-1.)+.55*(texture2D(rock,terrain.xz*.0071).r/tone.r-1.);
      float copse=smoothstep(1.02,1.16,parcel),dry=smoothstep(.86,.7,parcel);
      vec3 field=mix(albedo*vec3(1.12,1.02,.86),vec3(.018,.04,.014)*(.7+.9*stone.g),copse*.85);
      field=mix(field,vec3(.2,.165,.082)*(.6+1.3*stone.g),dry*.6);
      float gullyline=1.-smoothstep(.012,.05,abs(texture2D(rock,terrain.xz*.0011+.37).r/tone.r-1.));
      field=mix(field,vec3(.02,.045,.02),gullyline*.6);
      albedo=mix(albedo,field,plain*smoothstep(.4,2.,y));
     }
    #endif
    vec3 skin=albedo;
    albedo*=mix(.52,1.,1.-ravine);
    vec3 key=vec3(1.,.956,.851);
    vec3 bounce=vec3(.58,.74,1.);
    #if REGION < 2
     key=vec3(1.39,.79,.41);
     bounce=vec3(.62,.63,.81);
    #elif REGION == 2
     key=mix(vec3(.72,.84,1.),vec3(.97,.98,1.),nearby);
     skylight+=.18;
     // Storm light is grey. Blue sky fill turned wet rock into painted slate.
     bounce=mix(bounce,vec3(.86,.91,.95),nearby);
    #elif REGION == 4
     // A veiled white sky fills the shade, not a clear blue one.
     bounce=vec3(.84,.89,.9);
    #elif REGION == 3
     // Thin overcast over snowfields: shade is cool, never ink blue.
     bounce=mix(bounce,vec3(.76,.86,1.),nearby);
    #endif
    #if FINE_RANGE
      // Sky visibility and occlusion along the solar ray were traced
      // separately. A valley can see cool sky even in direct shadow.
      float skyView=accessLight.x;
      float litFace=accessLight.y;
      float canopySky=.065+.24*skyView*skyView;
      float beam=max(0.,bake.r-canopySky);
      float ledge=smoothstep(.018,.19,beam+relief*.11);
      light=mix(light,clamp(beam*1.64+relief*.28,0.,1.25),.58)*(.55+.45*litFace);
      skylight=mix(skylight,.095+.31*skyView*skyView+.052*ledge,.68);
      bounce=mix(bounce*vec3(.72,.86,1.06),bounce,litFace);
      // Diffuse interreflection from the opposite sunlit slope.
      float spill=(1.-skyView)*(1.-litFace)*smoothstep(.22,.54,flank.r);
      bounce+=vec3(.44,.27,.14)*spill;
      #if REGION == 3
       albedo=mix(albedo,vec3(.052,.086,.124)*(1.+fracture.g),.55*(1.-nearby)*smoothstep(.25,.59,slope+.14*relief));
       skylight+=.052;
      #elif REGION==5
       albedo*=mix(vec3(.79,.87,.82),vec3(1.24,1.33,1.07),skyView);
      #endif
    #endif
    // Close by, the sun strikes the actual surface.
    float struck=max(0.,dot(facing,sun));
    #if FINE_RANGE
      float exposed=smoothstep(.04,.62,accessLight.y);
    #else
      float exposed=smoothstep(.24,.5,bake.r);
    #endif
    light=mix(light,struck*1.32*exposed,nearby*.86);
    // Shaded walls still see the bright sky opposite the sun.
    float open=.5+.5*dot(facing,normalize(vec3(-sun.x*.6,1.,-sun.z*.6)));
    skylight=mix(skylight,(.12+.62*open*open)*(.68+.5*bake.r),nearby*.85);
    // Broad cloud shadows use a world-space projection, independent
    // of camera angle. Preserve blue skylight in shaded ravines.
    #if MOVING_CLOUDS
      vec2 ground=terrain.xz+(94.-y)*sun.xz/max(.14,sun.y);
      vec2 q=(ground+seconds*vec2(1.36,.56))*.0037;
      float density=.75*textureLod(weather,q,0.).r+.25*textureLod(weather,q*3.65,0.).r;
      float gap=1.-smoothstep(.39,.64,density);
      ${deck ? "gap=.19+.81*sunOpening(terrain,sun,seconds);" : ""}
      light*=.39+.82*gap;
      skylight*=.86+.18*gap;
    #endif
    // Reuse the two drainage footprints to reveal narrow gullies,
    // talus fans and the illuminated shoulders between them.
    float incision=smoothstep(.037,.24,flank.r-bake.r+.24*(slope-flank.g));
    float apron=(1.-face)*smoothstep(.072,.23,grain+.21*fracture.g);
    albedo*=mix(vec3(.57,.65,.74),vec3(1.14,1.1,1.03),1.-incision);
    albedo*=.8+.31*apron+.4*fracture.g;
    vec3 lit=albedo*(bounce*skylight+key*light*1.29);
    lit*=clamp(.59+1.33*fracture.g+.58*stone.g,.62,1.41);
    // The terms above paint relief onto a distant chart. A close slope has
    // real relief, and only needs its own colour, the sky and the sun.
    float hollow=mix(.72,1.,1.-ravine);
    vec3 honest=skin*hollow*(mix(bounce,vec3(.8,.86,.95),.5)*skylight*(REGION==2||REGION==4||REGION==5?2.0:REGION==3?1.25:1.55)+key*light*(REGION==3?.98:1.42));
    lit=mix(lit,honest,nearby*.92);
    float base=1.-smoothstep(0.,225.,y+grain*24.);
    // Optical depth through the low valley layer drops as the camera
    // climbs. Preserve the face lighting of ridges that rise above it.
    float valley=1.-smoothstep(8.,164.,.48*cameraPosition.y+.52*y+grain*23.);
    // The far side of the basin still looks through the air above the
    // road. Account for that first stretch even on a high sight line.
    float column=1.-smoothstep(.065,.37,delta.y/dist);
    float mist=1.-exp(-dist*(.00024+.00019*base+.00021*valley)-.53*column);
    vec3 haze=mix(vec3(.23,.37,.56),air,.28+.56*base);
    #if REGION < 2
     haze=mix(vec3(.307,.231,.215),air,.31+.56*base);
     mist=1.-exp(-dist*(.00031+.00032*base+.00023*valley)-.88*column);
    #elif REGION == 5
     haze=mix(vec3(.124,.26,.39),air,.105+.19*base);
     mist=1.-exp(-dist*(.00033+.00022*base+.00021*valley)-.28*column);
    #elif REGION == 4
     // Damp forest air under a bright, veiled sky is pale, not blue.
     haze=mix(vec3(.43,.49,.53),air,.45+.45*base);
     mist=1.-exp(-dist*(.0006+.00025*base+.00021*valley)-.6*column);
    #endif
    float ray=sunward*(.035+.078*base);
    // Towards the sun the air in front of a ridge glows like the sky beside
    // it. A dark cut-out there reads as a painted backdrop.
    float lobe=max(dot(sun,delta/dist),0.);
    #if REGION == 4
    float glare=lobe*lobe*lobe*smoothstep(180.,760.,dist);
    #else
    float glare=lobe*lobe*lobe*smoothstep(260.,1500.,dist);
    #endif
    haze=mix(haze,air*1.12+key*.1,.86*glare);
    mist=max(mist,.93*glare);
    float gully=1.-smoothstep(.16,.51,bake.r);
    float drift=smoothstep(.09,.36,grain+.41*fracture.g);
    float belt=valley*gully*(.27+.73*drift)*smoothstep(250.,1380.,dist);
    lit*=mix(mix(vec3(.68,.74,.83),vec3(1.12,1.06,.98),smoothstep(.16,.62,bake.r)),vec3(1.),nearby);
    float clearAir=1.-smoothstep(540.,1870.,dist);
    float path=mist*(.82-clearAir*(.38-.16*valley));
    #if FINE_RANGE
      // Keep the first crest clear, then build up optical depth in the
      // lowlands between successive ridges. Preserve high snow in the sun.
      float nearRidge=1.-smoothstep(710.,1910.,dist);
      float basin=1.-smoothstep(18.,194.,y);
      float sheltered=(1.-skyView)*basin;
      path=path*(.77+.25*smoothstep(930.,2180.,dist));
      path+=.105*smoothstep(920.,2420.,dist)*basin+.16*sheltered;
      lit*=mix(mix(vec3(.82,.9,1.),vec3(1.17,1.1,1.02),clamp(litFace*ledge+.19*skyView,0.,1.)),vec3(1.),nearby);
      lit*=1.+nearRidge*clamp(.87*relief,-.21,.18);
    #endif
    // The frame adds its own air later. Only distance may veil a slope.
    // Humid forest air already greys a slope a few hundred metres away.
    #if REGION == 4
    path*=1.-.55*nearby;
    path=max(path,.9*glare*smoothstep(240.,520.,dist));
    #else
    path*=1.-.92*nearby;
    #endif
    vec3 rgb=mix(lit,haze,clamp(path+.12*belt*(1.-nearby),0.,.94))+key*ray*(1.-.93*nearby);
    rgb+=key*(.072*belt+.037*sunward)*drift*(1.-nearby*.95);
    #if REGION >= 2
      float cloudHeight=REGION==3 ? 542. : REGION==5 ? 175. : 207.;
      float vapour=abs(y-cloudHeight+68.*grain-56.*fracture.g);
      float cloud=(1.-smoothstep(0.,94.,vapour))*smoothstep(.045,.39,fracture.r+.28*grain);
      rgb=mix(rgb,air*.89,cloud*(.055+.11*base)*(.34+.66*ravine));
    #endif
    vec3 fogBank=mix(haze,air,.42)+key*sunward*.16;
    float stratus=abs(y-49.-79.*fold-24.*grain);
    float settled=valley*(1.-smoothstep(2.,68.,stratus))*smoothstep(320.,980.,dist);
    settled*=1.-nearby;
    rgb=mix(rgb,fogBank,settled*(.14+.35*gully)*(1.-face*.43)*(.46+.54*drift));
    gl_FragColor=vec4(rgb,1.);
    #include <colorspace_fragment>
   }`,
  });
  if (peaks) rangeNormals(peaks.map((p) => p.geometry));
  const mirror = peaks ? mirrorLighting(peaks) : null;
  const coarse = [];
  // Each wedge can be culled separately, including when the camera looks back.
  const layout = mirror
    ? Array.from({ length: 33 }, (_, i) => Math.round((i * (rings - 1)) / 32))
    : reliefRows(heights, tablet ? Math.ceil(rings / 2) : rings);
  const span = columns / 8;
  for (let slice = 0; slice < 8; slice++) {
    const vertices = [],
      uv = [],
      indices = [];
    // Preserve the full angular skyline and lighting atlas. Sample fewer
    // radial rows on tablet, always including both boundary rings.
    const rows = layout.length;
    for (let row = 0; row < rows; row++) {
      const j = layout[row];
      const t = j / (rings - 1),
        r = radiusAt(t);
      for (let k = 0; k <= span; k++) {
        const i = slice * span + k;
        const a = ((i % columns) * 2 * Math.PI) / columns;
        const y = heights[j * columns + (i % columns)] / 16;
        vertices.push(298 + Math.sin(a) * r, y, -123 - Math.cos(a) * r);
        uv.push(i / columns, t);
        const p = row * (span + 1) + k;
        if (j && k) {
          // Follow contour lines instead of connecting a high rock spur
          // across a gully. Both diagonals share the same four samples.
          const a = p - span - 2,
            b = p - 1,
            d = p - span - 1;
          if (
            Math.abs(vertices[a * 3 + 1] - y) <=
            Math.abs(vertices[b * 3 + 1] - vertices[d * 3 + 1])
          )
            indices.push(a, b, p, a, p, d);
          else indices.push(a, b, d, b, p, d);
        }
      }
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute(
      "position",
      new T.Float32BufferAttribute(vertices, 3),
    );
    geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geometry.setIndex(indices);
    coarse.push(geometry);
    const patch = new T.Mesh(peaks ? peaks[slice].geometry : geometry, mat);
    // An ordinary bounding sphere extends far behind the camera here.
    // Keep tighter radial boxes for the four side planes of the view.
    const cells = Array.from({ length: 8 }, () => new T.Box3());
    const v = new T.Vector3();
    for (let row = 0; row < rows; row++) {
      // Include the shared boundary in both neighbouring boxes.
      const band = Math.min(
        cells.length - 1,
        Math.floor((row * cells.length) / (rows - 1)),
      );
      const previous = Math.max(
        0,
        Math.floor(((row - 1) * cells.length) / (rows - 1)),
      );
      for (let k = 0; k <= span; k++) {
        v.fromBufferAttribute(
          geometry.attributes.position,
          row * (span + 1) + k,
        );
        // Bounds are evaluated against the submitted float positions.
        cells[band].expandByPoint(v);
        if (previous !== band) cells[previous].expandByPoint(v);
      }
    }
    // The GPU remaps depth for the skyline and the 125 m reflection
    // probe. A second CPU far-plane test would drop whole mountain slices.
    patch.frustumCulled = false;
    patch.userData.rangeCells = cells;
    // Each strip belongs to the band containing its first row. Its last
    // row was also included in that box, even at a band boundary.
    patch.userData.bandStarts = Array.from(
      { length: cells.length + 1 },
      (_, i) => Math.ceil((i * (rows - 1)) / cells.length) * span * 6,
    );
    if (mirror) {
      const exposure = new Uint8Array((vertices.length / 3) * 2);
      for (let j = 0; j < rows; j++)
        for (let k = 0; k <= span; k++) {
          const p = (j * (span + 1) + k) * 2;
          const cell = (j * columns + ((slice * span + k) % columns)) * 2;
          exposure[p] = mirror[cell];
          exposure[p + 1] = mirror[cell + 1];
        }
      geometry.setAttribute(
        "skyAccess",
        new T.BufferAttribute(exposure, 2, true),
      );
      patch.userData.lod = { near: patch.geometry, far: geometry };
      patch.userData.mirrorBands = patch.userData.bandStarts;
      patch.userData.bandStarts = peaks[slice].bandStarts;
      for (let i = 0; i < 8; i++) cells[i].union(peaks[slice].cells[i]);
    }
    patch.matrixAutoUpdate = false;
    patch.layers.enable(2);
    patch.renderOrder = 6;
    scene.add(patch);
  }
  rangeNormals(coarse);
}

// Reduce only the cubemap. Keep the same eight radial cells and shader,
// and average the baked sky and light terms over each probe footprint.
function mirrorLighting(peaks) {
  const stride = columns * 33,
    count = new Uint16Array(stride);
  const sky = new Float32Array(stride),
    sun = new Float32Array(stride);
  for (const { geometry } of peaks) {
    const { uv, skyAccess } = geometry.attributes;
    for (let i = 0; i < uv.count; i++) {
      const k =
        (Math.round(uv.getX(i) * columns) % columns) +
        columns * Math.round(uv.getY(i) * 32);
      count[k]++;
      sky[k] += skyAccess.getX(i);
      sun[k] += skyAccess.getY(i);
    }
  }
  const pixels = new Uint8Array(stride * 2);
  for (let j = 0; j < 33; j++)
    for (let i = 0; i < columns; i++) {
      const k = i + columns * j;
      let n = count[k],
        a = sky[k],
        b = sun[k];
      // On nearly flat terrain the decimator can remove the entire cell.
      // Look along the same radial line for the closest locked boundary.
      for (let d = 1; !n && d <= 4; d++)
        for (const r of [j - d, j + d]) {
          if (r < 0 || r > 32) continue;
          const l = r * columns + i;
          n += count[l];
          a += sky[l];
          b += sun[l];
        }
      pixels[2 * k] = n ? Math.round((a * 255) / n) : 211;
      pixels[2 * k + 1] = n ? Math.round((b * 255) / n) : 171;
    }
  return pixels;
}
