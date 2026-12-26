import { racingLine } from "./racing-line.js";
import { exhaustFit } from "./exhaust.js";
import * as T from "three";
import { tablet } from "./device.js";
import { crisp } from "./crisp.js";
import { wheelTraces } from "./traces.js";
import { stoneMaterial, textures } from "./scenery.js";

// Paint in the same road chart as the tyre history. Calculate pixel
// coverage before branching or wrapping the lap and the grid cells.
const gridPaint = `
 vec3 gridColour(vec3 base, vec2 xy, float grit, float wet, out float filmBreak) {
   filmBreak=0.;
   vec2 pixel=max(.55*fwidth(xy),vec2(.001));
   if(xy.y>3. && xy.y<lapMetres-41.)return base;
   float lane=abs(xy.x);
   float wheel=abs(abs(lane-2.35)-.94);
   float scrub=(1.-smoothstep(.03,.34,wheel))*(.17+.25*smoothstep(.08,.26,grit));
   float flake=smoothstep(.17,.34,grit)*(1.-smoothstep(.04,.21,pixel.y));
   float coverage=0.;
   vec3 paint=vec3(.83,.77,.62);
   if(xy.y<3.){
     vec2 span=min(pixel,vec2(.5));
     float row=smoothstep(1.-span.y,1.+span.y,xy.y);
     float col=smoothstep(.5-span.x,.5+span.x,abs(mod(xy.x-.5,2.)-1.));
     float white=mix(col,1.-col,row);
     white=mix(white,.5,smoothstep(.35,.94,max(pixel.x,pixel.y)));
     paint=mix(vec3(.009,.012,.018),paint,white);
     coverage=(1.-smoothstep(2.-span.y,2.+span.y,xy.y))*
              (1.-smoothstep(9.-span.x,9.+span.x,lane));
   }else{
     // Box-filter the short strokes as they approach subpixel width.
     float x=abs(lane-2.35);
     float y=mod(xy.y+1.,4.)-1.;
     vec2 d=abs(vec2(x-1.38,y-.0675));
     vec2 halfSize=vec2(.05,.0675);
     vec2 line=clamp((halfSize+pixel-d)/max(2.*pixel,vec2(.001)),vec2(0.),min(vec2(1.),halfSize/pixel));
     float side=line.x*(1.-smoothstep(.5-pixel.y,.5+pixel.y,abs(y-.5)));
     float front=line.y*(1.-smoothstep(1.43-pixel.x,1.43+pixel.x,x));
     coverage=max(side,front)*step(lapMetres-40.,xy.y);
   }
   paint*=clamp(.84+grit*1.16,.79,1.13)*(1.-.42*wet);
   // Anti-skid aggregate scatters the reflected sky even on the wet grid.
   filmBreak=coverage*(.96-scrub-.38*flake);
   return mix(base,paint,filmBreak);
 }
`;

// Smooth the asphalt scan over a wider footprint before finding pools.
// The two scales trace irregular basins in road space. Fine grit only
// breaks the waterline, so shallow pools don't shimmer in motion.
const pooling = `
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 float impound(vec2 road,float grit,float rut,float dirt,float shoulder,float distanceZ){
   vec2 basin=road*vec2(.091,.044);
   float depth=textureLod(macro,basin,4.6).r;
   vec2 runoff=vec2(.211*road.x+.039*road.y,.073*road.y);
   float drainage=textureLod(macro,runoff+depth*.34,3.3).g;
   float head=depth*.91+drainage*.64+.008*shoulder+.009*rut*dirt;
   float rim=(TRACK_ID==2?.019:.005)+.024*smoothstep(16.,48.,distanceZ);
   float level=TRACK_ID==2?.137:TRACK_ID==4?.153:.158;
   return smoothstep(level-rim,level+rim,head+(TRACK_ID==2?.007:.052)*(grit-.08));
 }
 #endif
`;

// Route-space frost and fatigue damage. Broad offsets pick the repairs,
// finer aggregate breaks the edges. Width fades with pixel coverage.
const resealing = `
 vec3 binderLine(vec2 metres,float grit,float noise){
   vec2 tile=floor((metres+vec2(1.6,4.))/vec2(5.6,21.));
   vec2 at=metres+vec2(1.6,4.)-(tile+.5)*vec2(5.6,21.);
   vec3 seed=fract(vec3(tile.xyx)*vec3(.163,.147,.119));
   seed+=dot(seed,seed.yzx+18.37);
   seed=fract((seed.xxy+seed.yzz)*seed.zyx);
   float footprint=clamp(fwidth(metres.x)+.22*fwidth(metres.y),.006,.36);
   float close=1.-smoothstep(.058,.19,footprint);
   float x=at.x+(seed.x-.5)*1.82+at.y*(seed.y-.5)*.23;
   float y=at.y+(seed.z-.5)*6.3;
   vec2 cut=abs(vec2(x,y))-vec2(.52+.91*seed.y,1.17+seed.x*4.9);
   float rim=max(cut.x,cut.y)+.32*(grit-.15)+.098*(noise-.21);
   float activePatch=smoothstep(.39,.51,seed.z);
   float fresh=(1.-smoothstep(-footprint,footprint,rim))*activePatch;
   float strip=abs(x+.31*sin(at.y*1.62+seed.z*17.)+.63*(noise-.16)+.33*(grit-.13));
   float split=max(strip,.59*(abs(y)-4.3));
   float tar=min(abs(rim)+(1.-activePatch),abs(split)+activePatch);
   float line=(1.-smoothstep(.012,.048+footprint,tar))*.05/(.05+footprint);
   return vec3(fresh*mix(.43,1.,close),line*close,seed.y);
 }
`;

// Eight strips of road share a single filtered shadow texture. Use gradients
// before folding the coordinates so a tile boundary never selects a coarse mip.
const shadowCode = `
 uniform sampler2D sunMask;
 vec3 sunTransmission(vec2 metres){
   vec2 size=vec2(textureSize(sunMask,0));
   float row=metres.y*8./lapMetres;
   vec2 p=vec2(metres.x*9.,row*(size.y-16.))/size;
   vec2 coord=(vec2((floor(row)+.5)*size.x*.125+metres.x*9.,8.+fract(row)*(size.y-16.)))/size;
   float blocker=textureGrad(sunMask,coord,dFdx(p),dFdy(p)).r;
   float edge=smoothstep(7.32,9.35,abs(metres.x));
   return (1.-edge*edge*.29)*(1.-blocker*vec3(.49,.404,.318));
 }
`;
function roadShade(mat, mask, weather) {
  if (weather) {
    const before = mat.onBeforeCompile;
    const key = mat.customProgramCacheKey();
    mat.customProgramCacheKey = () => key + "-surfacing";
    mat.onBeforeCompile = (s, gl) => {
      before(s, gl);
      s.uniforms.weatherMap = { value: weather };
      const stage = tablet
        ? "#include <lights_phong_fragment>"
        : "#include <lights_physical_fragment>";
      s.fragmentShader =
        "uniform sampler2D weatherMap;\n" +
        s.fragmentShader.replace(
          stage,
          `
        // Project one physical wear chart onto both rendering paths.
        // Rotate away from the paving seam and break up the footprint.
        vec2 roadChart=mat2(.119,.077,-.077,.119)*road;
        roadChart+=.036*sin(road.yx*vec2(.25,.51))+.051*drainage;
        vec3 defects=texture2D(weatherMap,roadChart).rgb;
        float edgeDist=smoothstep(5.8,8.9,abs(x));
        float bond=smoothstep(.048,.27,drainage+.31*edgeDist);
        float footprint=1.-smoothstep(.051,.24,fwidth(s));
        float exposedStone=defects.g*(.38+.62*bond);
        float split=defects.r*(.12+.88*bond)*(1.-dirt);
        float gritStone=defects.b*(.36+.64*max(dirt,edgeDist));
        float loss=clamp((.78*split+${tablet ? ".56" : ".1"}*exposedStone+.34*gritStone)*footprint,0.,1.);
        vec3 ballast=mix(vec3(.076,.068,.055),diffuseColor.rgb*.61,dirt);
        ${tablet ? "diffuseColor.rgb=mix(diffuseColor.rgb,ballast,exposedStone*(1.-dirt)*.71);" : ""}
        diffuseColor.rgb*=1.-loss+${tablet ? ".57" : ".34"}*gritStone*footprint;
        float relief=(.006*gritStone-.013*split-.004*exposedStone)*footprint${tablet ? "" : "*.3"};
        vec3 rx=dFdx(-vViewPosition),ry=dFdy(-vViewPosition);
        vec3 gx=cross(ry,normal),gy=cross(normal,rx);
        float handed=dot(rx,gx);
        vec3 displaced=gx*dFdx(relief)+gy*dFdy(relief);
        normal=normalize(normal-sign(handed)*displaced/max(abs(handed),1.e-7));
        ${tablet ? "specularStrength*=1.-.65*loss;" : "roughnessFactor=mix(roughnessFactor,.84,.12*loss);"}
        ${stage}`,
        );
    };
  }
  if (mask) mat.defines.ROAD_MASK = 1;
  if (mask) mat.addEventListener("dispose", () => mask.dispose());
  return mat;
}

// Keep the normal-mapped road in the main pass. The tablet uses a single
// specular lobe and metre-space light footprints instead of ray marching.
function tabletRoad(track, macro, traces, mask) {
  const mat = new T.MeshPhongMaterial({
    map: textures.race.map,
    normalMap: textures.race.normalMap,
    normalScale: new T.Vector2(0.92, 0.92),
    specular: 0x646464,
    shininess: 28,
  });
  const lamps = Array.from({ length: 4 }, () => new T.Vector4());
  const exhaust = new Float32Array(lamps.length);
  const outlets = lamps.map(() => new T.Vector4());
  mat.addEventListener("dispose", () => traces.map.dispose());
  mat.userData.lightRoad = (race, models, fleet) => {
    traces.update(race, fleet);
    let i = 0;
    for (const c of race.cars) {
      if (
        c.dead ||
        c.flight ||
        c.ghost ||
        Math.abs(race.gap(race.player, c)) > 62
      )
        continue;
      exhaust[i] = c.thrust;
      if (c.thrust > 0.06) exhaustFit(c, models?.[c.id]?.userData, outlets[i]);
      lamps[i++].set(c.x, c.s, Math.sin(c.yaw), c.braking ? 1 : 0.32);
      if (i === lamps.length) break;
    }
    while (i < lamps.length) lamps[i++].w = 0;
  };
  mat.defines = { ...mat.defines, TRACK_ID: track.id };
  const guide = racingLine(mat);
  mat.onBeforeCompile = (shader) => {
    if (mask) shader.uniforms.sunMask = { value: mask };
    Object.assign(shader.uniforms, {
      climate: { value: [0.015, 0.24, 0.91, 0.18, 0.43, 0.095][track.id] },
      tailLamps: { value: lamps },
      exhaustPower: { value: exhaust },
      pipes: { value: outlets },
      macro: { value: macro },
      traceMap: { value: traces.map },
      earth: { value: (textures.local || textures.rally).map },
      worn: { value: textures.wear || textures.race.map },
      surfaceBump: { value: (textures.local || textures.rally).normalMap },
      lapMetres: { value: track.length },
    });
    shader.vertexShader =
      "attribute vec4 surface;attribute vec2 roadWidth; varying vec4 pavingData;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\npavingData=vec4(surface.x,surface.y,roadWidth);",
      );
    shader.vertexShader = shader.vertexShader.replace(
      "#include <uv_vertex>",
      `
      #include <uv_vertex>
      vNormalMapUv = uv * vec2(.154,.107) + vec2(.03*sin(uv.y*.049),0.);
    `,
    );
    shader.fragmentShader =
      `
 varying vec4 pavingData;
 uniform sampler2D macro,traceMap,earth,worn,surfaceBump;
 uniform float lapMetres,climate;
 ${mask ? shadowCode : ""}
 ${resealing}
 ${pooling}
 ${gridPaint}
 uniform vec4 tailLamps[4],pipes[4];
 uniform float exhaustPower[4];
 ` +
      shader.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
 vec2 road=vMapUv;
 float x=road.x,s=road.y;
 float lane=x*pavingData.z;
 float center=abs((lane+.5*pavingData.w)/(pavingData.z-abs(pavingData.w)/18.6));
 float aa=max(fwidth(center)*.61,.004);
 float dash=(1.-smoothstep(1.86,2.08,abs(mod(s+4.5,9.)-4.5)))*step(3.,s);
 float stripe=max(dash*(1.-smoothstep(.073-aa,.073+aa,abs(center-4.38))),
                   1.-smoothstep(.088-aa,.088+aa,abs(center-8.21)));
 float median=1.-smoothstep(.058-aa,.058+aa,abs(center-.132));
 float grain=texture2D(macro,road*vec2(.43,.19)).r;
 float drainage=texture2D(macro,road*vec2(.064,.042)).r;
 vec3 asphalt=texture2D(map,vNormalMapUv).rgb;
 vec3 chips=texture2D(map,road*.52).rgb;
 // Tie the colour and relief of the road cut to the same local scan.
 vec2 drift=vec2(.105*sin(s*.087),.066*sin(x*.51+s*.058));
 vec2 soilChart=road*.18+drift;
 vec3 earthColor=texture2D(earth,soilChart).rgb;
 float lineOffset=x-pavingData.y+.67*sin(.038*s)+.19*sin(.109*s);
 float groove=abs(abs(lineOffset)-1.01);
 float rubber=1.-smoothstep(.06,.56,groove);
 float ridge=1.-smoothstep(.08,.38,abs(groove-.47));
 float paired=abs(abs(x+3.68*sign(-x)+.49*sin(s*.091)+.29*sin(s*.033))-1.03);
 float winding=min(groove,paired+.028);
 float trackBed=(1.-smoothstep(.075,.32,winding+.09*grain))*(.41+.59*smoothstep(.042,.21,drainage+.46*grain));
 float dirt=smoothstep(.24,.82,pavingData.x+.44*(grain-.14));
 float shoulder=smoothstep(6.4,9.34,abs(x)+grain*1.8);
 // The long wave follows runoff. A second scale exposes aggregate between
 // paired tyre grooves without adding a second surface or a decal pass.
 float mottling=smoothstep(.074,.26,drainage+.31*grain+.14*chips.g);
 float grit=smoothstep(.043,.29,chips.g*.79+grain*.61);
 float polish=smoothstep(.072,.25,drainage+.49*grain)*rubber;
 float wet=climate*clamp(.16+.93*smoothstep(.065,.24,drainage+.21*grain)-.12*rubber,0.,1.);
 float seam=abs(mod(s+.07*sin(x*2.)+grain*.41,17.)-8.5);
 float closeDetail=1.-smoothstep(.042,.22,fwidth(s));
 float seal=(1.-smoothstep(.019,.057+fwidth(s),seam))*closeDetail;
 asphalt=mix(asphalt,chips,.34)*(2.38+4.5*grain-.55*rubber-.86*seal);
 asphalt*=1.-.31*wet+.82*shoulder;
 asphalt=mix(asphalt,earthColor,.23*shoulder);
 // Worn road paint and scattered aggregate. The chip pattern fades
 // before it becomes smaller than a pixel at grazing angles.
 float aggregateEdge=closeDetail*smoothstep(.095,.28,grain+.4*chips.g);
 stripe*=clamp(.64+grain*2.9-.28*rubber-.45*aggregateEdge,.2,1.);
 median*=1.-.41*aggregateEdge;
 asphalt*=1.-.36*shoulder*aggregateEdge;
 vec3 soil=earthColor*vec3(1.56,1.12,.83);
 vec3 gravel=texture2D(earth,vec2(.38*x+.12*s,.38*s-.12*x)).rgb;
 float sediment=smoothstep(.12,.47,earthColor.g+.47*gravel.g+.29*grain);
 asphalt*=.83+.26*mottling+.158*grit*closeDetail-.17*polish;
 asphalt=mix(asphalt,gravel*vec3(.93,.84,.72),.33*shoulder*sediment);
 float gravelBed=clamp(.29+shoulder*.36+.31*ridge+.21*mottling-.34*rubber,0.,1.);
 soil=mix(soil,gravel*vec3(1.52,1.21,.98),gravelBed);
 soil*=.67+.46*mottling+.37*grit*closeDetail+.24*ridge-.17*polish;
 #if TRACK_ID == 3
 soil=vec3(.51,.61,.72)*(.68+grain+earthColor.g*.61+gravel.r*.48);
 float hardpack=clamp(.52*rubber+.34*mottling+.36*grit-.22*ridge-.45*shoulder,0.,1.);
 soil=mix(soil,vec3(.114,.21,.312)*(.67+gravel.g+grain),hardpack*.73);
 wet=max(wet,dirt*hardpack*.72);
 asphalt=mix(asphalt,soil,.32);
 #elif TRACK_ID == 2 || TRACK_ID == 4
 asphalt*=vec3(.58,.69,.79);
 soil*=mix(vec3(.58,.49,.44),vec3(.95,.91,.83),sediment);
 #if TRACK_ID == 2
 wet=max(wet,.89*smoothstep(.11,.25,drainage+.37*grain-.057*ridge));
 soil*=1.-wet*.38;
 #endif
 #elif TRACK_ID == 5
 soil*=vec3(1.35,1.51,1.48);
 soil*=1.-.23*smoothstep(.18,.27,drainage+grain*.4);
 #elif TRACK_ID == 0
 soil*=mix(vec3(.91,.69,.51),vec3(1.33,1.08,.82),sediment);
 #endif
 // A worn surface scan supplies exposed stones. Break up the repeat
 // with staggered repair strips and silt along the softened joins.
 vec2 wearUV=road*vec2(.163,.138)+vec2(.142*sin(.083*s),.024*x);
 vec3 wornBed=texture2D(worn,wearUV).rgb;
 float scoured=smoothstep(.025,.118,wornBed.g+.077*grain);
 vec3 repaired=binderLine(road,grain,drainage);
 float repairPatch=repaired.x;
 float jointMask=repaired.y;
 #if TRACK_ID==3
 float salt=smoothstep(.045,.31,wornBed.g);
 soil*=.67+.49*salt+.36*wornBed.g;
 soil=mix(soil,vec3(.092,.213,.336)*(wornBed.b+.41),rubber*(.37+.38*hardpack));
 asphalt=mix(asphalt,wornBed*vec3(.91,1.1,1.31),.46);
 #else
 vec3 stoneGrain=wornBed*vec3(1.04,1.31,1.62);
 asphalt=mix(asphalt,stoneGrain,clamp(.27+.29*shoulder+.19*scoured-.19*polish,.09,.79));
 asphalt=mix(asphalt,asphalt.bgr*vec3(.80,.85,.87),.29*repairPatch);
 asphalt*=1.-(.23+.25*repaired.z)*repairPatch-.63*jointMask;
 wet=clamp(wet+.32*jointMask+.074*repairPatch,0.,1.);
 soil*=.83+.41*scoured+.25*ridge-.18*rubber;
 #endif
 float sweep=texture2D(macro,vec2(x*.41+drainage*.23,s*.038)).r;
 float crackle=smoothstep(.027,.119,wornBed.g+.21*grain);
 asphalt*=.65+.69*crackle+.18*closeDetail*grit;
 float binderWear=smoothstep(.052,.166,sweep+.32*grain);
 float pebbles=smoothstep(.064,.198,grain+.42*chips.g+.21*gravel.r);
 float loose=clamp(.13+.67*shoulder+.28*ridge+.39*binderWear-.27*trackBed,0.,1.);
 // Torn edges of compacted lines and a broken lip against the loose bed.
 float trackLip=1.-smoothstep(.012,.088,abs(winding-.21+grain*.081));
 float stamp=abs(fract(s*5.6+winding*2.7+.11*grain+sign(lineOffset)*.19)-.5);
 float printFade=1.-smoothstep(.041,.119,fwidth(s));
 float stampMask=trackBed*(1.-smoothstep(.11,.26,stamp))*printFade;
 soil*=.76+.43*loose+.28*pebbles+.17*trackLip-.31*stampMask-.22*trackBed;
 asphalt*=.81+.29*binderWear+.13*pebbles-.15*trackBed;
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 float pool=impound(road,grain,trackBed,dirt,shoulder,vViewPosition.z);
 #if TRACK_ID==2
 wet=clamp(.21+.26*wet+.61*pool-.12*trackBed,0.,1.);
 soil=mix(soil,vec3(.034,.031,.027)*(.36+pebbles+gravel.g),.46);
 #else
 wet=mix(wet,.85,pool);
 #endif
 asphalt*=1.-.39*pool;
 soil*=1.-.39*pool;
 #endif
 stripe*=1.-.35*closeDetail*scoured;
 asphalt=mix(asphalt,vec3(.49,.47,.405),stripe*(.46+grain));
 asphalt=mix(asphalt,vec3(.76,.422,.068),median*(.55+grain));
 vec4 marks=texture2D(traceMap,vec2(.5+lane/24.,s/lapMetres));
 float lug=abs(fract(5.95*s+1.14*abs(marks.a-.5)+.13*grain)-.5);
 float tread=(1.-smoothstep(.09,.25,lug))*closeDetail;
 // Scrub arcs extend downhill into the braking zone. Material banked
 // at the tyre edge catches light on one side and shades the return.
 float treadDepth=marks.r*(.34+.4*tread);
 float tyreSign=marks.a*2.-1.;
 float wear=mix(marks.b*.53,treadDepth-marks.g*.26,dirt);
 float brakeZone=smoothstep(.84,2.93,abs(pavingData.y))*smoothstep(.07,.8,sin(.127*s+.35));
 float scrubPair=abs(abs(lineOffset+.27*sin(s*.117)+.18*grain)-1.01);
 float skid=(1.-smoothstep(.065,.164,scrubPair))*brakeZone*(.32+.54*binderWear);
 asphalt*=1.-.45*skid;
 float apron=smoothstep(6.36,8.93,abs(x)+.51*grain);
 float looseGrit=smoothstep(.14,.32,gravel.g+.48*grain)*apron;
 asphalt=mix(asphalt,gravel*vec3(.57,.49,.42),.42*looseGrit);
 wet*=1.-.45*looseGrit;
 wear*=1.-smoothstep(24.,65.,vViewPosition.z);
 wet*=1.-.43*marks.b;
 vec3 coat=mix(asphalt,soil*(.89+grain-.21*rubber),dirt);
 float paintBed;
 diffuseColor.rgb*=gridColour(coat,vec2(lane,s),grain,wet,paintBed)*(1.-wear);
 diffuseColor.rgb*=1.-.48*smoothstep(8.3,9.47,abs(x));
 `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
 #include <normal_fragment_maps>
 // Match the normal to the loose material in dirt sections, rather
 // than reflecting the underlying asphalt through snow and gravel.
 vec3 ground=texture2D(surfaceBump,soilChart).xyz*2.-1.;
 float rutSide=sign(lineOffset)*(abs(lineOffset)-1.01);
 ground.x+=closeDetail*(.23*sign(rutSide)*(trackLip-trackBed)-.51*tyreSign*treadDepth);
 ground.y+=.28*marks.r*(.5-tread)*closeDetail;
 ground.y+=stampMask*(stamp-.11)*2.;
 vec3 nSoil=normalize(tbn*vec3(ground.xy*1.34,max(.24,ground.z)));
 normal=normalize(mix(normal,nSoil,dirt*.88));
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 normal=normalize(mix(normal,normalize(vNormal),pool*.92));
 #endif
 `,
        )
        .replace(
          "#include <specularmap_fragment>",
          `
 float specularStrength=(.22+wet*1.08+grain*.65+.43*polish+jointMask*.41*(1.-dirt)+skid*.12-.14*looseGrit)*(1.-(.86-.39*wet)*dirt);
 `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
 vec3 eye=normalize(vViewPosition);
 float fresnel=pow(1.-clamp(dot(eye,normal),0.,1.),4.);
 outgoingLight+=vec3(.28,.41,.58)*(.128+.28*wet)*fresnel*(1.-.83*dirt);
 float aggregate=clamp(.77+2.13*grain,.71,1.37);
 outgoingLight*=mix(aggregate,1.,smoothstep(17.,56.,vViewPosition.z));
 ${mask ? "outgoingLight*=sunTransmission(road);" : ""}
 if(vViewPosition.z<60.){
   for(int j=0;j<4;j++){
     vec4 lamp=tailLamps[j];
     float gap=lamp.y-s;
     gap-=round(gap/lapMetres)*lapMetres;
     if(lamp.w==0. || gap<1.7 || gap>9.)continue;
     float dx=abs(abs(lane-lamp.x+lamp.z*2.2)-.73);
     float along=abs(gap-2.32);
     float tail=exp(-along*2.-4.1*dx);
     float glint=wet*exp(-.46*along-7.4*dx)*(.45+grain*3.);
     outgoingLight+=vec3(1.,.035,.012)*lamp.w*(.27*tail+glint);
     if(exhaustPower[j]>.06){
       // Fold the two lobes into one symmetric footprint on tablet.
       vec4 fit=pipes[j];
       float span=abs(abs(lane-lamp.x+lamp.z*gap)-fit.x);
       float dist=abs(gap-fit.z-.61*exhaustPower[j]);
       float radius=.15+.48*fit.y+fit.w;
       float lightPool=exp(-1.87*dist-span*span/(radius*radius));
       float trail=wet*exp(-.54*dist-7.4*span)*(.45+grain*3.);
       outgoingLight+=vec3(.022,.31,1.16)*exhaustPower[j]*(.57*lightPool+1.42*trail)/(.82+1.6*fit.y);
     }
   }
 }
 paintGuide(outgoingLight,vec2(lane,s),lapMetres,grain,rubber,wet);
 #include <opaque_fragment>
 gl_FragColor.a=1.-wet*(1.-.53*dirt)*(.94-.26*rubber);
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 gl_FragColor.a=min(gl_FragColor.a,1.-pool*(.97-.17*trackBed-.14*pebbles-.18*marks.b));
 #endif
 gl_FragColor.a=mix(gl_FragColor.a,1.,.65*paintBed);
 `,
        );
    guide(shader);
  };
  return mat;
}

// Coordinates are metres from the centreline and metres around the lap.
// Use one continuous mesh so normals and masks interpolate across surface changes.
export function roadSurface(
  track,
  macro,
  clock,
  maxTextureSize,
  mask,
  weather,
) {
  const traces = wheelTraces(track, maxTextureSize, !tablet);
  if (tablet)
    return roadShade(tabletRoad(track, macro, traces, mask), mask, weather);
  const mat = stoneMaterial("race", 0xffffff, 0.82, 1);
  if (textures.paving) Object.assign(mat, textures.paving);
  mat.aoMap = null;
  mat.roughnessMap = null;
  mat.side = T.FrontSide;
  // A tightly bounded set of lamp footprints, each in track metres. No
  // extra point lights or draw calls for each AI car.
  const lamps = Array.from({ length: 8 }, () => new T.Vector4(0, 0, 0, 0));
  const heads = lamps.map(() => new T.Vector4());
  const tails = lamps.map(() => new T.Vector4());
  const power = lamps.map(() => new T.Vector4());
  const traffic = Array.from({ length: 4 }, () => new T.Vector4());
  const civilHeads = traffic.map(() => new T.Vector4());
  const civilTails = traffic.map(() => new T.Vector4());
  const civilPower = traffic.map(() => new T.Vector4());
  const jets = new Float32Array(lamps.length);
  const outlets = lamps.map(() => new T.Vector4());
  mat.addEventListener("dispose", () => traces.map.dispose());
  mat.userData.lightRoad = (race, models, fleet) => {
    traces.update(race, fleet);
    let count = 0;
    for (let i = 0; i < race.traffic.length; i++) {
      const c = race.traffic[i];
      if (c.dead || c.ghost || Math.abs(race.gap(race.player, c)) > 83)
        continue;
      const vehicle = fleet?.[i];
      if (vehicle) {
        const [head, tail] = vehicle.lenses;
        civilHeads[count].copy(head).setW(0.42);
        civilTails[count].copy(tail).setW(Math.cos(c.yaw));
        civilPower[count].copy(vehicle.power);
      } else {
        civilHeads[count].set(0.74, 0.7, c.halfLength, 0.42);
        civilTails[count].set(0.74, 0.7, c.halfLength, Math.cos(c.yaw));
        civilPower[count].setScalar(c.alpha);
      }
      traffic[count++].set(c.x, c.s, Math.sin(c.yaw), c.braking ? 1 : 0.24);
      if (count === traffic.length) break;
    }
    mat.userData.civilCount.value = count;
    // Road lighting extends 76 m from the eye. Leave room for camera
    // setback, bends, the lamp footprint and the backward view at the seam.
    let lit = 0;
    for (const c of race.cars) {
      if (c.id && (c.dead || Math.abs(race.gap(race.player, c)) > 124))
        continue;
      const s = ((c.s % track.length) + track.length) % track.length;
      const active = !c.dead && !c.flight && (!c.finish || c.runout < 8);
      jets[lit] = active ? c.thrust : 0;
      exhaustFit(c, models?.[c.id]?.userData, outlets[lit]);
      const data = models?.[c.id]?.userData;
      const anchors = data?.lensAnchors;
      // Each pair consists of two four-vertex flares. The positive side
      // shares its model-space centre with the mirrored negative side.
      if (anchors) {
        heads[lit].set(
          anchors.getX(8),
          anchors.getY(8),
          -anchors.getZ(8),
          data.warmBeam ? 1 : 0,
        );
        tails[lit].set(
          anchors.getX(12),
          anchors.getY(12),
          anchors.getZ(12),
          Math.cos(c.yaw),
        );
      } else {
        heads[lit].set(0.68, 0.72, 2.32, 0);
        tails[lit].set(0.73, 0.74, 2.32, Math.cos(c.yaw));
      }
      const hits = data?.finish?.glow;
      for (let side = 0; side < 4; side++)
        power[lit].setComponent(
          side,
          1 - T.MathUtils.smoothstep(hits?.[side] ?? 0, 9, 29),
        );
      lamps[lit++].set(
        c.x,
        s,
        Math.sin(c.yaw),
        active ? (c.braking ? 1 : 0.24) : 0,
      );
    }
    mat.userData.lampCount.value = lit;
  };
  mat.userData.civilCount = { value: 0 };
  mat.userData.lampCount = { value: 0 };
  // Specialize each course so dry roads do not pay for snow, rain or
  // forest-specific texture reads in the main and reflection passes.
  mat.defines = {
    ...mat.defines,
    TRACK_ID: track.id,
    HAS_PAVING: textures.paving ? 1 : 0,
    SHELL_SAND: textures.local?.map.userData.surface === "beach" ? 1 : 0,
    MATCHED_PAVING: textures.paving?.aoMap ? 1 : 0,
    CHIP_BED: textures.chips ? 1 : 0,
  };
  const guide = racingLine(mat);
  mat.onBeforeCompile = (shader) => {
    if (mask) shader.uniforms.sunMask = { value: mask };
    const maps = {
      ...(textures.chips && { chipsMap: textures.chips.map }),
      traceMap: traces.map,
      macro,
      binder: textures.paving?.aoMap ?? textures.race.aoMap,
      worn: textures.wear || textures.race.map,
      // Retain the rut normal and reuse the local mineral colour below it.
      // Reserve one of the sixteen texture units for the Cycles bake.
      ...(!textures.chips && { mud: textures.muddy_tracks.map }),
      mudN: textures.muddy_tracks.normalMap,
      earth: (textures.local ?? textures.rally).map,
      earthN: (textures.local ?? textures.rally).normalMap,
    };
    const declarations = Object.keys(maps)
      .map((name) => {
        shader.uniforms[name] = { value: maps[name] };
        return "uniform sampler2D " + name + ";";
      })
      .join("\n");
    shader.uniforms.climate = {
      value: [0, 0.24, 0.76, 0.28, 0.37, 0.08][track.id],
    };
    shader.uniforms.tailLamps = { value: lamps };
    shader.uniforms.headLens = { value: heads };
    shader.uniforms.tailLens = { value: tails };
    shader.uniforms.lensPower = { value: power };
    shader.uniforms.jetPower = { value: jets };
    shader.uniforms.pipes = { value: outlets };
    shader.uniforms.civilLights = { value: traffic };
    shader.uniforms.civilHeads = { value: civilHeads };
    shader.uniforms.civilTails = { value: civilTails };
    shader.uniforms.civilPower = { value: civilPower };
    shader.uniforms.civilCount = mat.userData.civilCount;
    shader.uniforms.lampCount = mat.userData.lampCount;
    shader.uniforms.lapMetres = { value: track.length };
    shader.uniforms.sunTime = clock;
    if (track.id === 2) shader.uniforms.washPhase = { value: traces.phase };
    shader.vertexShader =
      "attribute vec4 surface; varying vec4 vSurface;attribute vec2 roadWidth;varying vec2 vWidth;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvSurface=surface;vWidth=roadWidth;",
      );
    shader.fragmentShader =
      declarations +
      `
 const float zone=float(TRACK_ID),freshPaving=float(HAS_PAVING);
 uniform float climate,sunTime,lapMetres;
 #if TRACK_ID==2
 uniform vec2 washPhase;
 #endif
 ${mask ? shadowCode : ""}
 ${pooling}
 ${gridPaint}
 uniform vec4 tailLamps[8];
 uniform vec4 headLens[8],tailLens[8],lensPower[8];
 uniform float jetPower[8];
 uniform vec4 pipes[8];
 uniform vec4 civilLights[4],civilHeads[4],civilTails[4],civilPower[4];
 uniform int civilCount,lampCount;
 varying vec2 vWidth;
 varying vec4 vSurface;
 float pairTrack(float x){return abs(abs(x)-1.01);}
 float stripWear(float x,float w){return 1.-smoothstep(.054,w,pairTrack(x));}
 ` +
      shader.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
 vec2 road=vMapUv;
 float s=road.y,x=road.x;
 float closeUp=1.-smoothstep(19.,64.,length(vViewPosition));
 float cloud=texture2D(macro,road*vec2(.067,.029)).r;
 float stones=texture2D(macro,road*.297).r;
 float grit=texture2D(macro,road*.813).r;
 float field=clamp(cloud*3.8+stones*1.6,.0,1.);
 float shoulder=smoothstep(6.77,9.7,abs(x)+field*.99);
 // A paved section stays paved: broad stains must not cross the threshold.
 float dirt=smoothstep(.26,.83,vSurface.x+.58*(field-.48)*smoothstep(.02,.2,vSurface.x));
 // Rolling wheel paths diverge at different rates and cut toward the apex.
 float path=x-vSurface.y;
 float lane1=path+.67*sin(.038*s)+.19*sin(.109*s);
 float lane2=x-3.73+.69*sin(.074*s-.8)+.19*sin(.156*s);
 float lane3=x+3.82+.48*sin(.116*s+1.7)+.29*cos(.063*s);
 float trackWeight=max(stripWear(lane1,.63),max(stripWear(lane2,.52)*.76,stripWear(lane3,.51)*.81));
 // Signed lateral distance to the nearest tyre, in track metres.
 float contact=pairTrack(lane1)<pairTrack(lane2)?lane1:lane2;
 contact=pairTrack(contact)<pairTrack(lane3)?contact:lane3;
 float offsetTyre=contact-(contact<0.?-1.01:1.01);
 float groove=abs(offsetTyre);
 // Individual wheel passes fade at different rates. Keep the channels
 // aligned with the normal, including where sand has filled a section.
 float trackAge=smoothstep(.055,.238,cloud+.48*stones+.27*grit);
 float rut=(1.-smoothstep(.068,.295,groove+stones*.29))*(.42+.58*trackAge);
 float drainage=texture2D(macro,road*.052+vec2(.415,.17)).r;
 float water=smoothstep(.46,.69,drainage*2.14+field*.25+vSurface.z*.15+rut*.095);
 float wet=water*climate;
 // A continuous, eroded road marking, broken where the asphalt ends.
 float laneX=x*vWidth.x;
 float centerX=(laneX+.5*vWidth.y)/(vWidth.x-abs(vWidth.y)/18.6);
 float dashed=(1.-smoothstep(1.86,2.08,abs(mod(s+4.5,9.)-4.5)))*step(3.,s);
 float brush=abs(centerX+.016*(grit-.14)+.006*sin(s*3.5));
 float bandWidth=max(fwidth(centerX)*.61,.004);
 float stripe=max(dashed*(1.-smoothstep(.073-bandWidth,.073+bandWidth,abs(brush-4.38))),
                   1.-smoothstep(.088-bandWidth,.088+bandWidth,abs(brush-8.21)));
 float flaked=smoothstep(.055,.29,grit*.85+stones+.55*cloud);
 float paintWear=mix(.29,.9,flaked)*(1.-smoothstep(.09,.53,dirt))*(1.-.78*rut);
 stripe*=paintWear;
 float median=paintWear*(1.-smoothstep(.058-bandWidth,.058+bandWidth,abs(brush-.132)));
 vec2 stud=vec2(centerX,mod(s+3.,6.)-3.);
 float reflector=(1.-smoothstep(.043,.081+bandWidth,length(stud)))*(1.-dirt)*closeUp;
 if(zone==2.)wet=clamp(.23+.63*water+.12*field-.09*trackWeight,0.,.84);
 if(zone==4.)wet+=.048+.15*vSurface.w;
 // Compress fine grit beneath the racing line. The shaded shoulder retains loose aggregate.
 vec2 pebbleUV=road*vec2(.61,.42);
 // Sample the local bank at the same scale as its gravel normal. This
 // also keeps a sampler free for the circuit's indirect lighting.
 vec3 pebble=texture2D(earth,pebbleUV).rgb;
 vec2 patchUV=road*vec2(.154,.107)+freshPaving*vec2(.034*sin(s*.049)+.007*cloud,.022*sin(x*.61));
 #if MATCHED_PAVING
 // Ground distance is in metres. Keep the measured 2.5 m grain size,
 // using a second, wider footprint to break up the repeated paving.
 vec2 aggregateUV=road*.4;
 patchUV=road*.19+vec2(.143*sin(s*.074),.023*sin(x*.55));
 vec3 scan=texture2D(binder,aggregateUV).rgb;
 vec2 pavement=vec2(clamp(.82+(scan.r-.79)*1.42,.1,1.),clamp(.56+2.08*(scan.g-.744),.14,.95));
 float recess=clamp((.56-scan.b)*5.,-.46,.62);
 vec3 grain=texture2D(map,aggregateUV).rgb;
 vec3 paving=texture2D(map,patchUV).rgb;
 vec3 neutralize=vec3(.94,1.045,1.22);
 grain*=neutralize*(.332-.138*recess);
 paving*=neutralize*.323;
 #else
 vec3 paving=texture2D(map,patchUV).rgb;
 vec2 pavement=texture2D(binder,patchUV).rg;
 vec3 grain=texture2D(map,road*.614).rgb;
 paving*=mix(1.,.245,freshPaving);
 grain*=mix(1.,.219,freshPaving);
 #endif
 float polish=trackWeight*(.36+.53*vSurface.z);
 vec3 tar=paving*1.38+grain*1.02;
 tar*=.63+clamp(stones*3.+grit*1.68,.06,.83);
 // Rubber builds up where riders brake, with pairs of long, fading skid arcs.
 float braking=smoothstep(.29,.87,vSurface.z)*smoothstep(-.6,.41,sin(s*.139+.7));
 float twinLines=1.-smoothstep(.068,.156,pairTrack(lane1+.33*sin(s*.117)+.16*stones));
 float rubber=braking*twinLines*(.42+.37*field);
 tar*=1.-.48*polish-.46*rubber;
 float edge=abs(abs(x+.034*field)-4.19);
 tar*=.99-.33*(1.-smoothstep(.007,.027,edge));
 // Repaired cuts, sealed cracks and fragmented edges.
 vec3 seed=fract(sin(floor(s/18.)*vec3(2.73,8.62,1.34))*3271.1);
 vec2 q=vec2(x-12.*(seed.x-.5),mod(s,18.)-5.-8.*seed.y);
 q.x+=q.y*(seed.y-.5)*.22;
 vec2 box=abs(q)-vec2(.53+seed.z*1.23,.95+2.64*seed.x);
 float sd=max(box.x,box.y)+.31*(stones+grit-.21);
 float repair=step(.28,seed.z)*(1.-smoothstep(-.034,.034,sd));
 float seal=(1.-smoothstep(.025,.069,abs(sd)))*step(.28,seed.z);
 float branch=abs(mod(x+.22*sin(s*2.)+.29*sin(s*.83)+.28*field+stones,7.1)-3.55);
 seal+=.76*(1.-smoothstep(.004,.035,branch))*smoothstep(.36,.63,field)*closeUp;
 tar=mix(tar,grain*1.16,repair*.74);
 tar*=1.-.53*seal;
 // Stretched, worn strips of asphalt and dusty singed shoulders. Split
 // the broad bands from the small aggregates so both survive at speed.
 float sweep=texture2D(macro,vec2(x*.36+.025*field,s*.031)).r;
 float dust=clamp(.32*field+.74*shoulder+.56*sweep-.26*polish,.0,1.);
 float tarWear=clamp(.26+.73*polish+.32*rubber+.24*repair-.55*sweep,0.,1.);
 tar*=mix(.71,1.31,smoothstep(.05,.24,sweep))*(.42+.58*pavement.r);
 tar=mix(tar,tar*vec3(1.52,1.19,.9)+vec3(.039,.022,.008),dust*dust);
 tar*=1.-.36*smoothstep(7.45,9.36,abs(x));
 tar=mix(tar,pebble*vec3(2.3,1.67,1.17),shoulder*smoothstep(.12,.85,field));
 // The photographed aggregate follows the road. Change the lateral offset
 // slowly and let tyre paths and patched areas interrupt the repeat.
 vec2 wearUV=road*vec2(.151,.136)+vec2(.185*sin(s*.072),.021*x);
 vec3 wearSample=texture2D(worn,wearUV).rgb;
 float looseEdge=smoothstep(5.65,9.45,abs(x)+.86*field+.53*stones);
 float scuff=clamp(.24+.46*looseEdge+.37*drainage-.27*polish-.29*repair,0.,.84);
 if(zone!=3.){
   vec3 aggregate=wearSample*vec3(.67,.94,1.23);
   #if MATCHED_PAVING
     // Expose the older base layer on eroded patches, not on every tile.
     float exposedBase=smoothstep(.048,.112,wearSample.g)*smoothstep(.025,.146,sweep+.055*shoulder);
     scuff=clamp(scuff+.48*exposedBase,0.,.89);
     aggregate=wearSample*vec3(.97,1.02,1.055);
     tar*=1.-.31*recess*closeUp;
     wet=clamp(wet+.41*recess*wet*closeUp,0.,1.);
   #endif
   tar=mix(tar,aggregate*(.71+.86*pavement.r),scuff);
   tar*=1.-.18*trackWeight*(1.-repair);
 }
 // Packed clay, eroded gravel, tyre cuts and standing water have independent specular response.
 vec2 rutUV=vec2((x+.39*sin(.066*s))*.37,s*.227);
 vec3 bed=texture2D(earth,road*.18).rgb;
 #if CHIP_BED
 vec3 clay=texture2D(earth,rutUV).rgb*vec3(.73,.54,.38);
 #else
 vec3 clay=texture2D(mud,rutUV).rgb;
 #endif
 float erosion=clamp(field*.83+trackWeight*.62+rut*.26,.0,1.);
 vec3 soil=mix(bed*vec3(1.29,.86,.63),clay*vec3(1.86,2.41,2.8),erosion);
 float debris=clamp(.75-erosion+.67*shoulder,.07,1.);
 soil=mix(soil,pebble*vec3(2.93,1.91,1.59),debris);
 float tread=1.-smoothstep(.19,.28,abs(fract(road.y*6.55+groove*2.35)-.5));
 soil*=.64+field*.64+.14*trackWeight-rut*(.375+.23*tread*closeUp)+grit*.76;
 float ridge=smoothstep(.15,.32,groove)*(1.-smoothstep(.33,.55,groove));
 soil*=1.+ridge*(.17+.22*field)-.24*trackWeight;
 // Under a dry sky the aggregate holds no water film to mirror it.
 wet*=smoothstep(.1,.45,climate);
 float puddle=clamp(wet*(1.26+.85*dirt),0.,1.);
 vec2 regionUV=road*vec2(.217,.195)+vec2(.035*cloud,.013*stones);
 vec3 localSoil=texture2D(earth,regionUV).rgb;
 float ridgeMask=smoothstep(.16,.49,groove+.11*stones);
 float shoulderMix=clamp(shoulder*.65+debris*.38+.39*ridgeMask+.34*field,0.,1.);
 float frost=0.;
 if(zone==3.){
    frost=clamp(.31+.7*field+.5*shoulder-.38*trackWeight,0.,1.);
    float chips=texture2D(earth,road*.076+vec2(.27,.11)).r;
    float pack=smoothstep(.22,.68,frost*.47+.53*chips+.26*localSoil.r-.49*trackWeight-.16*rut);
    vec3 glaze=mix(vec3(.018,.065,.122),vec3(.128,.29,.41),clamp(.36*field+.53*chips+.36*grain.g,0.,1.));
    vec3 snow=localSoil*vec3(.84,.93,1.06)*(.46+.44*grit+.39*chips);
    soil=mix(glaze,snow,pack)*(.78+.27*field-.31*rut)+.027*ridge;
    frost=pack;
    soil=mix(soil,vec3(.43,.61,.76)*(.42+localSoil.b),.19);
    tar=mix(tar*vec3(.89,1.16,1.46),glaze,.18+.52*shoulder);
    float slush=smoothstep(.32,.85,.25+.77*looseEdge+.44*drainage+.62*wearSample.g-.41*trackWeight);
    tar=mix(tar,vec3(.78,.9,1.)*(.043+wearSample.g*1.22),.18+.73*slush);
    // Clear, compressed ice follows wheel paths. Broken snow gathers in
    // the rough margins. Keep the same samples for colour and smoothness.
    float polishedIce=smoothstep(.26,.86,trackWeight*.58+rut*.37+drainage*.93+.17*field);
    float rimIce=smoothstep(.08,.43,looseEdge+.33*ridge+.2*chips)*(1.-polishedIce);
    tar*=mix(vec3(1.),vec3(.66,.78,.87),polishedIce*(1.-slush));
    tar+=vec3(.068,.083,.097)*rimIce*(.55+chips);
    puddle=mix(.09+.38*polishedIce*(1.-.77*slush),.89-.72*pack,dirt);
 }else if(zone==4.){
    soil=mix(clay*vec3(1.54,1.46,1.22),localSoil*.76,clamp(.085+.73*shoulderMix-.33*trackWeight,.04,.9))*(.62+field*.58-rut*.41);
    soil*=1.-.18*tread*closeUp*rut;
    puddle*=.53;
 }else if(zone==5.){
    vec3 sand=localSoil*mix(vec3(1.62,1.52,1.21),vec3(1.28,1.04,.71),float(SHELL_SAND));
    float wetLine=smoothstep(.39,.69,field+.22*drainage+.18*rut);
    soil=sand*(.76+grit*.72-.22*rut+.16*ridge-.13*rut*tread*closeUp);
    soil*=vec3(1.)-vec3(.31,.33,.29)*wetLine;
    puddle=wetLine*.26*dirt;
    tar=mix(tar,soil,.59*shoulder);
 }
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 float standing=impound(road,grit,rut,dirt,shoulder,vViewPosition.z);
 // Steady rain keeps one film over the whole lane. Depth only changes how
 // smooth it is, so the waterline has no bright, flaking edge.
 puddle=zone==2.?mix(.43+.19*puddle,.96,standing):mix(puddle*.8,.98,standing);
 #if TRACK_ID==2
   // Tyres pump water out of the wheel path. Fine aggregate protrudes
   // through shallow water, but stays submerged in the centre of a pool.
   float drainageCut=clamp(trackWeight*.63+rut*.46,0.,1.);
   float textureBreak=clamp((pavement.r-.76)*1.8+.56*(grit-.13),-.29,.32);
   puddle=clamp(puddle*(1.-drainageCut*(.29-.18*standing))
      -textureBreak*(.55-.48*standing)*closeUp,.17,.97);
 #endif
 #endif
 // Filled longitudinal saw-cuts follow the paving lanes. Small pools collect at the seam.
 float joint=abs(abs(x+.013*sin(s*2.4)+.04*(field-.5))-3.29);
 float sealLine=(1.-smoothstep(.012,.053,joint))*(1.-smoothstep(14.,42.,length(vViewPosition)));
 tar*=1.-.51*sealLine;
 puddle=max(puddle,smoothstep(.1,.45,climate)*climate*.65*sealLine*(1.-dirt));
 if(zone==4.) puddle=max(puddle,.84*smoothstep(.54,.71,.53*field+drainage*1.15+.15*rut+.16*vSurface.w));
 tar=mix(tar,vec3(.49,.47,.405)*(.77+.4*pavement.r),stripe);
 tar=mix(tar,vec3(.76,.422,.068)*(.81+.35*pavement.r),median);
 // Per-wheel fine tracks and wind-blown ripples fade before the pixel footprint exceeds a ridge.
 float detailMask=1.-smoothstep(.05,.21,fwidth(s));
 // The existing height scan drives pits, rolled aggregate and the
 // specular width together. Keep paint and standing water independent.
 float exposed=detailMask*(1.-dirt)*(1.-puddle)*(1.-max(stripe,median));
 float aggregateHeight=clamp((pavement.r-.77)*2.3+(grit-.13)*.9,-.68,.63);
 #if MATCHED_PAVING
   aggregateHeight=clamp(aggregateHeight-recess*.72,-.77,.68);
 #endif
 float rolled=exposed*(.32+.68*tarWear);
 tar*=1.+aggregateHeight*exposed*.47-.22*rolled;
 float sandRipple=sin(road.y*17.+x*4.21+2.9*field+sin(x*1.14+.47*s));
 #if TRACK_ID==5
 // Wind ripples fork, fade and disappear where cars have packed the sand.
 sandRipple=sin(s*13.+1.7*sin(x*.83+.21*s)+1.3*sin(x*2.1-.37*s)+9.*cloud+5.*stones)*smoothstep(.1,.26,drainage+.4*cloud)*(1.-.8*trackWeight);
 #endif
 // Paired herringbone blocks, longitudinal land and displaced lips.
 // Fade the pattern before its pitch falls below a pixel on the horizon.
 float printAA=1.-smoothstep(.038,.115,fwidth(s)+bandWidth*.54);
 float bedEdge=groove+grit*.047;
 float contactBed=(1.-smoothstep(.084,.17,bedEdge))*closeUp*(.42+.58*trackAge);
 float lip=1.-smoothstep(.0,.078,abs(bedEdge-.184));
 float tooth=abs(fract(5.38*s+groove*3.14+.36*offsetTyre+.12*grit)-.5);
 float imprint=printAA*contactBed*smoothstep(.013,.034,groove)*(1.-smoothstep(.11,.245,tooth));
 float gritLip=lip*closeUp*(.37+.63*field)*trackAge;
 soil*=1.+.18*gritLip-.31*imprint-.125*contactBed+.096*detailMask*sandRipple*(zone==5.?1.:.32)*shoulderMix;
 // Debris collects outside the swept line and along the painted shoulder.
 float marbles=closeUp*smoothstep(5.58,8.4,abs(x)+field*.88)*smoothstep(.12,.32,grit+.27*stones);
 tar*=1.-.46*marbles-.17*contactBed*(.35+.65*braking);
 tar*=1.-.12*imprint*braking;
 tar*=.96+.13*detailMask*(pavement.g-.41);
 // Weathered bitumen is nearly neutral. Iron-rich soil keeps its hue,
 // at the chroma measured on dry ground rather than on polished rock.
 float tarGrey=dot(tar,vec3(.2126,.7152,.0722));
 float markings=max(stripe,median);
 // Laid tarmac varies by a third of a stop across a lane, far less than the
 // product of the masks above. Compress that range around the measured
 // albedo and put the photographed aggregate back at its own contrast.
 #if MATCHED_PAVING
   float chipMean=dot(textureLod(map,aggregateUV,9.).rgb,vec3(.3333));
   float chipTone=dot(texture2D(map,aggregateUV).rgb,vec3(.3333))/max(chipMean,.01);
 #else
   float chipTone=1.;
 #endif
 float tarBase=zone==3.?.24:zone==2.?.066:zone==5.?.135:.115;
 float evenTar=tarBase*pow(max(tarGrey,.002)/tarBase,.43)*mix(1.,clamp(chipTone,.45,1.9),.82*closeUp);
 #if TRACK_ID!=3
 // Service life in lane coordinates: oil dripped between the wheels, rubber
 // pressed into the wheel paths, resurfaced lengths and a pale, dusty edge.
 float laneMid=abs(abs(centerX)-2.25);
 laneMid=min(laneMid,abs(abs(centerX)-6.3));
 float oil=exp(-laneMid*laneMid*5.2)*(.5+1.7*cloud+.9*stones);
 float bay=fract(sin(floor((s+31.)/83.)*17.31+step(0.,centerX)*4.7)*953.7);
 float bayEdge=smoothstep(0.,.05+fwidth(s),abs(mod(s+31.,83.)-41.5)-41.4);
 evenTar*=(1.-.27*clamp(oil,0.,1.))*(1.-.15*trackWeight)*(.87+.25*bay)*(.8+1.5*cloud);
 evenTar*=1.-.42*bayEdge*closeUp;
 evenTar*=1.+.2*smoothstep(7.2,9.1,abs(x)+.7*field);
 evenTar*=1.-.42*seal*(1.-dirt)*closeUp;
 #endif
 tar*=mix(evenTar/max(tarGrey,.002),1.,markings);
 tarGrey=mix(evenTar,tarGrey,markings);
 tar=mix(vec3(tarGrey)*(zone==3.?vec3(1.,1.,1.):vec3(1.03,1.,.955)),tar,(zone==3.?.3:.14)+(zone==3.?.7:.86)*markings);
 float soilGrey=dot(soil,vec3(.2126,.7152,.0722));
 float soilBase=zone==3.?.4:zone==2.?.075:zone==4.?.07:zone==5.?.3:.16;
 float evenSoil=soilBase*pow(max(soilGrey,.002)/soilBase,.68);
 soil*=evenSoil/max(soilGrey,.002);soilGrey=evenSoil;
 // Dry earth is ochre. The source scans were graded towards magenta.
 if(zone<3.)soil=mix(vec3(soilGrey)*(zone==0.?vec3(1.27,.97,.68):zone==1.?vec3(1.03,1.02,.84):vec3(1.1,1.,.83)),soil,zone==0.?.3:.12);
 if(zone==3.)soil=mix(vec3(soilGrey)*vec3(.99,1.,1.02),soil,.25);
 if(zone==4.)soil=mix(vec3(soilGrey)*vec3(1.1,1.,.82),soil,.3);
 if(zone==5.)soil=mix(vec3(soilGrey)*vec3(1.05,1.,.9),soil,.72);
 diffuseColor.rgb=mix(tar,soil,dirt)*(1.-.57*puddle);
 #if CHIP_BED
 // Use the same fragments for light, relief and drainage. Rotate the
 // normals back into the road frame after sampling the oblique tile.
 mat2 bedRotation=mat2(.96,.28,-.28,.96);
 vec2 bedUV=bedRotation*road*.625+.14*vec2(cloud,drainage);
 vec3 chips=texture2D(chipsMap,bedUV).rgb;
 vec2 facets=transpose(bedRotation)*(chips.rg*2.-1.);
 float exposedBed=closeUp*(1.-.82*markings)*(1.-.58*contactBed);
 float porous=exposedBed*(.72+.42*looseEdge+.33*dirt-.26*tarWear);
 float mineral=clamp((chips.b-.452)*2.6,-.78,1.);
 diffuseColor.rgb*=1.+mineral*porous*(.89-.57*puddle);
 #if TRACK_ID==2
 puddle=clamp(puddle-mineral*porous*.27*(1.-standing),.1,.98);
 #endif
 #endif
 float paintBed;
 diffuseColor.rgb=gridColour(diffuseColor.rgb,vec2(laneX,s),grit,puddle,paintBed);
 // Rubber laid on tarmac, compression and displaced grit in loose ground.
 // Read the same tyre history in the main camera and vehicle reflections.
 vec4 prints=texture2D(traceMap,vec2(.5+laneX/24.,s/lapMetres));
 float trackFade=(1.-smoothstep(23.,72.,length(vViewPosition)))*(1.-smoothstep(.12,.54,bandWidth));
 float softRoad=zone==3.?max(dirt,.76):dirt;
 float printDepth=prints.r*trackFade*softRoad;
 float printRim=prints.g*trackFade*softRoad;
 float printSlip=prints.b*trackFade;
 float crossGroove=prints.a*2.-1.;
 float lug=abs(fract(5.95*s+.57*abs(crossGroove)+.13*grit)-.5);
 float treadShadow=(1.-smoothstep(.095,.245,lug))*printAA;
 float wheelWear=printDepth*(.34+.45*treadShadow);
 diffuseColor.rgb*=1.-.53*printSlip*(1.-softRoad)-wheelWear*(.87+.26*grit)+.26*printRim;
 if(zone==3.)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.053,.13,.21),.35*printDepth);
 // Fractured tar around sealed transverse cuts. A fine band of exposed
 // stone catches sunlight on either side of the recessed expansion gap.
 float crossAA=clamp(.63*fwidth(s),.005,.28);
 float ageBand=mod(s+2.1,37.);
 float cut=ageBand-8.4+.019*x+.074*(field-.49)+.049*(grit-.18)+.009*sin(13.6*x);
 float jointFade=closeUp*(1.-dirt)*(1.-smoothstep(.035,.185,crossAA));
 float opening=(1.-smoothstep(.013,.023+crossAA,abs(cut)))*jointFade;
 float brokenEdge=(1.-smoothstep(.009,.031+crossAA,abs(abs(cut)-.041)))*jointFade;
 float saw=smoothstep(.02,.19,grit+.15*stones);
 diffuseColor.rgb*=1.-opening*.84+brokenEdge*(saw*.53-.21);
 // Rolled aggregate with a thin film of swept rubber beside the centreline.
 float milling=smoothstep(.082,.19,stones+.17*grit)*closeUp*(1.-puddle)*(1.-dirt);
 float glintMask=detailMask*smoothstep(.13,.36,pavement.g*grit*3.2+.18*stones);
 diffuseColor.rgb*=1.+milling*(.39*glintMask-.116*trackWeight);
 // The wheel grooves break up reflected sky and cut through surface water.
 #if TRACK_ID==2
 // A passing tyre expels the film. The bead alongside the contact patch
 // survives a little longer than the dry line across its middle.
 float drained=dot(2.*prints.rg-prints.a,washPhase);
 float refill=smoothstep(.04,.995,drained/max(.015,prints.a));
 float cleared=trackFade*(1.-smoothstep(.03,.22,dirt))*refill;
 float wakeEdge=4.*prints.a*(1.-prints.a);
 float wetSweep=cleared*prints.a;
 float beading=cleared*wakeEdge*(1.-.76*prints.a);
 diffuseColor.rgb*=1.-.19*wetSweep+.059*beading;
 puddle=clamp(puddle*(1.-.46*printSlip-.17*contactBed)*(1.-.69*wetSweep)+.16*beading,0.,1.);
 #endif
 if(zone==3.)puddle=clamp(puddle+.15*printDepth-.11*printRim,0.,1.);
 float section=mod(s,610.);
 float roof=step(.52,climate)*step(610.,s)*(1.-step(2440.,s));
 float shade=roof*smoothstep(0.,15.,section)*(1.-smoothstep(57.,72.,section));
 float interior=0.;
 #if TRACK_ID==2
 // Water carried in by traffic keeps the wheel paths darker. Beyond
 // each portal the uncovered film narrows to patches and damp shoulders.
 interior=roof*smoothstep(0.,23.,section)*(1.-smoothstep(49.,72.,section));
 float runoff=clamp(.23+.39*shoulder+.32*trackWeight+.38*field,0.,1.);
 puddle*=mix(1.,.48+.42*runoff,interior);
 #endif
 diffuseColor.rgb*=1.-.74*shade;
 `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `
 float asphaltRough=clamp(.49+.31*pavement.g+.11*dust-.29*tarWear-.18*seal+scuff*(.06+wearSample.g),.32,.92);
 float roughnessFactor=mix(asphaltRough,.94-.28*erosion,dirt);
 roughnessFactor-=rolled*(.092+.134*aggregateHeight);
 roughnessFactor=mix(roughnessFactor,.38+.16*grit,max(stripe,median));
 if(zone==3.)roughnessFactor=mix(.55,.23+.65*frost,dirt);
 roughnessFactor=clamp(roughnessFactor+.08*marbles*(1.-dirt)-.082*contactBed+.054*gritLip*dirt,.19,.98);
 roughnessFactor=mix(roughnessFactor,.125,puddle);
 roughnessFactor+=.16*brokenEdge-.12*opening+milling*(.063-.19*glintMask);
 roughnessFactor=clamp(roughnessFactor-.17*printDepth+.096*printRim+.117*printSlip,.095,.97);
 #if CHIP_BED
 roughnessFactor=clamp(roughnessFactor-.2*porous*mineral*(1.-puddle),.095,.97);
 #endif
 #if TRACK_ID!=2 && TRACK_ID!=3
 // The mip chain flattens subpixel stones. Carry their unresolved
 // slope into the specular lobe instead of turning the road into glass.
 float dryBed=(1.-smoothstep(.03,.52,puddle))*(1.-.78*markings);
 float compacted=clamp(.46*trackWeight+.29*tarWear+.31*contactBed+.48*seal,0.,1.);
 float textureSpread=clamp(1.72*(stones-.13)+.86*(grit-.13)+.42*aggregateHeight,-.48,.57);
 float hiddenSlope=smoothstep(.012,.137,max(fwidth(s),fwidth(x)));
 float dryRough=mix(.548-.141*compacted,.78-.107*erosion,dirt)
    +.115*textureSpread+.079*hiddenSlope+.052*shoulder;
 roughnessFactor=mix(roughnessFactor,max(roughnessFactor,dryRough),dryBed);
 #endif
 `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
 #if MATCHED_PAVING
 vec3 asphaltN=texture2D(normalMap,aggregateUV).xyz*2.-1.;
 asphaltN.xy*=.67+.34*closeUp;
 asphaltN.xy+=closeUp*(texture2D(normalMap,patchUV).xy-.5)*.49;
 asphaltN.z=max(.61,asphaltN.z);
 #else
 vec3 asphaltN=texture2D(normalMap,patchUV).xyz*2.-1.;
 asphaltN.xy+=closeUp*(texture2D(normalMap,road*.614).xy-.5)*1.17;
 #endif
 // Reuse the regional rock normal at gravel scale. This keeps the
 // weathered road inside the 16-sampler budget with shadows enabled.
 vec3 rockN=texture2D(earthN,pebbleUV).xyz*2.-1.;
 vec3 mixedN=asphaltN*vec3(vec2(mix(2.28,1.21,freshPaving)),1.);
 // Fully paved pixels don't use the mud or subsoil normals. Evaluate
 // gradients before diverging so the transition keeps its mip level.
 vec2 roadDx=dFdx(road),roadDy=dFdy(road);
 vec2 rutDx=dFdx(rutUV),rutDy=dFdy(rutUV);
 vec2 regionDx=dFdx(regionUV),regionDy=dFdy(regionUV);
 if(dirt>0.){
   vec3 soilN=textureGrad(earthN,road*.18,roadDx*.18,roadDy*.18).xyz;
   vec3 rutN=textureGrad(mudN,rutUV,rutDx,rutDy).xyz;
   mixedN=mix(mixedN,mix(soilN,rutN,erosion)*2.-1.,dirt);
 }
 mixedN=mix(mixedN,rockN,mix(.14+.61*shoulder,debris,dirt));
 if(zone>=3.&&dirt>0.){
   vec3 detailN=textureGrad(earthN,regionUV,regionDx,regionDy).xyz*2.-1.;
   detailN.xy*=zone==3.?.86:zone==4.?.91:.73;
   detailN.x+=.17*sign(x)*ridge;
   mixedN=mix(mixedN,detailN,dirt*(zone==4.?.34+.53*shoulderMix:.91));
 }
 // Face the inward slope into the rut and turn it back at its raised lip.
 mixedN.x+=dirt*closeUp*trackAge*sign(offsetTyre)*(.24*lip*sign(bedEdge-.184)-.26*smoothstep(.055,.127,groove)*(1.-smoothstep(.126,.18,groove)));
 mixedN.xy*=1.+exposed*.31-rolled*.42;
 #if TRACK_ID == 5
   mixedN.y+=.13*sandRipple*detailMask*shoulderMix*dirt*(1.-rut);
 #endif
 mixedN.y+=dirt*.16*imprint*(tooth*8.-.8);
 mixedN.xy*=mix(.82,1.55,closeUp)*(1.-.965*puddle);
 #if CHIP_BED
 mixedN.xy+=facets*porous*(.67-.61*puddle);
 #endif
 float waveHeight=0.;
 #if TRACK_ID == 2
 // A shallow impact has a steep lip and a softer, trailing trough.
 // Filter both lobes before they become subpixel in the distance.
 float rainPixel=length(fwidth(road)) * 2.35;
 if(puddle>.22 && closeUp>.02 && shade<.1 && rainPixel<.31){
   vec2 drops=road*2.35;
   vec3 seeds=fract(vec3(floor(drops),floor(drops.x))*.1031);
   seeds+=dot(seeds,seeds.yzx+33.33);
   vec3 jitter=fract((seeds.xxy+seeds.yzz)*seeds.zyx);
   float cycle=sunTime*(1.86+.93*jitter.x)+jitter.z;
   float age=fract(cycle);
   vec2 centre=.33+.34*fract(jitter.xy+floor(cycle)*vec2(.371,.618));
   vec2 delta=fract(drops)-centre;
   float r=length(delta);
   float reach=age*(.44-.14*age);
   float ring=r-reach;
   float width=.029+.031*age+.47*rainPixel;
   float crest=1.-smoothstep(.003,width,abs(ring));
   float trough=1.-smoothstep(.006,width*1.23,abs(ring+.049));
   float attenuation=(1.-age)*smoothstep(.23,.71,puddle)*closeUp*(1.-smoothstep(.043,.31,rainPixel));
   float amplitude=attenuation*(.041/(.041+.55*rainPixel))*(.64+.53*jitter.y);
   mixedN.xy+=delta*(.18*amplitude*(crest-.78*trough)/max(.041,r));
   waveHeight=amplitude*crest;
 }
 #endif
 mixedN.y+=sign(cut)*(.67*opening-.31*brokenEdge);
 mixedN.x+=.053*x/8.-.037*shoulder*sign(x);
 mixedN.x-=crossGroove*printDepth*.69;
 mixedN.y+=treadShadow*printDepth*(lug-.11)*1.47;
 normal=normalize(tbn*mixedN);
 `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
 #if TRACK_ID==2
 // Overcast hides the solar disc, so water has no hard glint to mirror.
 outgoingLight-=reflectedLight.directSpecular*.86;
 #elif TRACK_ID!=3
 // Micro-shadowing at grazing incidence: exposed grains occlude the
 // binder between them. Retain brighter glints on rolled wheel tracks.
 float skim=1.-smoothstep(.09,.51,abs(dot(normal,normalize(vViewPosition))));
 float masked=clamp(.59+.27*dirt-.32*compacted-.36*textureSpread,.11,.83)*dryBed*skim;
 outgoingLight-=masked*(reflectedLight.directSpecular+.35*reflectedLight.indirectSpecular);
 #endif
 if(zone==3.){
   // Cool the warm pit environment reflected in the ice, retaining the
   // high frequency relief and the highlights seen at grazing angles.
   float skyLight=dot(outgoingLight,vec3(.2126,.7152,.0722));
   vec3 cold=vec3(.88,.98,1.08)*skyLight+vec3(.07,.082,.094)*frost;
   outgoingLight=mix(outgoingLight,cold,dirt*.72);
   outgoingLight*=vec3(.97,1.,1.03);
 }
 #if TRACK_ID==2
 outgoingLight=mix(outgoingLight,outgoingLight*vec3(.55,.54,.51),shade);
 #endif
 // Cloud fronts and dappled light in metres, anchored to the circuit.
 vec2 castUV=vec2(x+.31*s,s);
 float mist=texture2D(macro,castUV*.009+sunTime*vec2(.002,.003)).r;
 float sunlight=smoothstep(.048,.185,mist);
 float cover=0.;
 if(zone==4.||zone==2.){
    vec2 sway=vec2(.006*sin(sunTime*1.26+.61*x),.004*cos(sunTime*.87+s*.35));
    float crown=texture2D(macro,castUV*vec2(.098,.074)+sway).r;
    float lace=texture2D(macro,castUV*.47+sway*2.).r;
    cover=smoothstep(.16,.36,crown*1.41+lace*.69+.063*shoulder)*(zone==4.?1.:.47);
 }
 ${tablet ? "vec3 day=mix(vec3(.81,.86,.94),vec3(1.22,1.14,1.04),sunlight);" : "vec3 day=vec3(1.04,1.02,1.);"}
 outgoingLight*=mix(day,vec3(.43,.55,.64),cover*(1.-vSurface.w)*(1.-shade));
 float grazing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
 outgoingLight+=mix(vec3(.39,.58,.78),vec3(.077,.141,.109),cover)*grazing*puddle*.21*(1.-.72*paintBed)*(1.-vSurface.w)*(1.-.68*interior);
 ${mask ? "outgoingLight*=sunTransmission(road);" : ""}
 if(zone==4.){
   float lamp=exp(-abs(abs(x)-8.87)*.71-abs(mod(s+4.5,9.)-4.5)*.98);
   outgoingLight+=vSurface.w*vec3(1.,.41,.105)*lamp*(.41+2.3*puddle);
 }
 #if TRACK_ID==2
 // Mirror the eye ray onto the lamp rows at the crown. Bound the
 // intersection by this portal pair, not by screen visibility, so
 // off-camera fittings can leave highlights on the near road.
 vec3 eye=normalize(vViewPosition);
 vec2 incidence=vec2(dot(eye,normalize(tbn[0])),dot(eye,normalize(tbn[1])));
 float slope=max(.058,abs(dot(eye,tbn[2])));
 vec2 hitPoint=road-incidence*(6.87/slope);
 vec2 footprintAA=min(vec2(2.,6.),fwidth(hitPoint));
 if(shade>.001){
    float reach=abs(hitPoint.y-s);
    float lamp=hitPoint.y-s+section;
    float inside=smoothstep(-2.,2.,lamp)*(1.-smoothstep(70.,74.,lamp));
    float gap=abs(mod(hitPoint.y+1.,6.)-3.);
    float blend=smoothstep(.34,2.5,footprintAA.y+.041*reach);
    float stripLight=mix(1.-smoothstep(1.56,2.48,gap),.6667,blend);
    float spread=.25+.018*reach+.37*footprintAA.x+.52*(1.-puddle);
    float roughBreak=.34*(field-.5)+.95*(grit-.13);
    float miss=(abs(hitPoint.x)-5.705+roughBreak)/spread;
    float spec=1./(1.+miss*miss);
    float wetness=clamp(.47+field*.5+grit*1.33,.22,1.32)*puddle;
    float beam=spec*spec*stripLight*inside*wetness*.62/spread;
    float fill=exp(-.45*abs(abs(x)-5.705))*(.014+.017*field);
    outgoingLight+=shade*vec3(1.,.796,.522)*(beam+fill);
 }
 #endif
 if(length(vViewPosition)<76.){
   outgoingLight+=reflector*vec3(1.,.58,.1)*(.67+2.8*grazing);
   // Project the eye into the same cross-road / along-road frame as
   // the lights. The two UV derivatives have unequal lengths on bends.
   vec3 viewRay=normalize(vViewPosition);
   vec2 sight=vec2(dot(viewRay,normalize(tbn[0])),dot(viewRay,normalize(tbn[1])));
   float elevation=max(.025,abs(dot(viewRay,tbn[2])));
   vec2 azimuth=sight/max(.01,length(sight));
   vec2 lateral=vec2(azimuth.y,-azimuth.x);
   float film=puddle*(.76+.24*grazing);
   float breakup=clamp(.71+.68*(field-.5)+2.3*(grit-.12)+.39*waveHeight,.22,1.55);
   // Both fleets use the same reflection lobe. Only traffic also needs a
   // diffuse headlight footprint (the player has physical spotlights).
   for(int j=0;j<12;j++){
     if(j>=lampCount+civilCount)break;
     bool civil=j>=lampCount;
     int k=civil?j-lampCount:j;
     vec4 light=civil?civilLights[k]:tailLamps[k];
     float gap=light.y-s;
     gap-=round(gap/lapMetres)*lapMetres;
     vec2 delta=vec2(laneX-light.x,-gap);
     if(light.w<.01||dot(delta,delta)>324.)continue;
     vec4 tail=civil?civilTails[k]:tailLens[k];
     vec2 axis=vec2(light.z,tail.w);
     vec2 across=vec2(axis.y,-axis.x);
     float reach=dot(delta,axis);
     bool rear=reach<0.;
     vec4 lens=rear?tail:(civil?civilHeads[k]:headLens[k]);
     float along=abs(reach)-lens.z;
     if(lens.y<0.||along<-.36)continue;
     vec4 outputPower=civil?civilPower[k]:lensPower[k];
     vec2 watts=rear?outputPower.zw:outputPower.xy;
     vec3 hue=rear?vec3(1.,.025,.006)*sqrt(light.w):
       mix(vec3(.61,.82,1.),vec3(1.,.74,.37),lens.w);
     vec2 offset=delta+axis*(rear?lens.z:-lens.z);
     float spill=0.;
     for(int side=0;side<2;side++){
       vec2 ray=offset-across*(side==0?-lens.x:lens.x);
       float d=dot(ray,azimuth);
       float dist2=dot(ray,ray);
       float halo=1./(1.+3.6*dist2);
       float radiance=halo*(rear?.09:.065)*(.39+climate+2.6*vSurface.w);
       if(civil && !rear){
         float crossBeam=dot(ray,across);
         float beam=exp(-.21*abs(along)-crossBeam*crossBeam/(.14+.095*along));
         radiance+=beam*(.016+.068*climate+.29*vSurface.w);
       }
       if(d>0. && film>.025){
         // Mirror constraint in the plane of incidence. The rough film
         // broadens the vertical lobe much more than the cross-slope lobe.
         float width=.115+d*(.019+.043*(1.-film));
         float slip=dot(ray,lateral)+(.14+.045*d)*(grit-.12+.31*(field-.5));
         vec2 miss=vec2(slip/width,(d*elevation-lens.y*length(sight))/(.29+.21*d));
         float lobe=1./(1.+dot(miss,miss));
         radiance+=lobe*lobe*film*breakup*smoothstep(0.,.4,d)
           *(rear?3.9:5.1)/(1.+.047*dist2);
       }
       spill+=watts[side]*radiance;
     }
     outgoingLight+=hue*spill*smoothstep(-.36,.06,along)*(1.-smoothstep(13.,15.,along));
     if(civil)continue;
     float jet=jetPower[k];
     if(rear && jet>.05){
       // Work in the car's yaw frame, including closely spaced
       // centre exits. The pool widens with outlet height and bore.
       vec4 pipeFit=pipes[k];
       float distanceBack=-reach-pipeFit.z;
       float width=.15+.48*pipeFit.y+pipeFit.w;
       float spread=abs(distanceBack-.61*jet);
       float halo=0.;
       for(int side=0;side<2;side++){
         float dx=dot(delta,across)+(side==0?-pipeFit.x:pipeFit.x);
         float radial=dx/width;
         float pool=exp(-spread*1.86-radial*radial);
         float trail=exp(-.59*spread-6.6*abs(dx+.21*(field-.5)))*puddle;
         halo+=pool*.57+trail*1.42;
       }
       float falloff=1./(.82+1.6*pipeFit.y);
       outgoingLight+=vec3(.022,.31,1.16)*jet*halo*falloff;
     }
   }
 }
 paintGuide(outgoingLight,vec2(laneX,s),lapMetres,grit,rubber,puddle);
 #include <opaque_fragment>
 // The opaque road owns alpha in the offscreen HDR buffer.
 gl_FragColor.a=1.-.89*clamp(puddle*(.87+.16*grit)+.24*waveHeight,0.,1.)*(1.-.65*paintBed);
 #if TRACK_ID==3
 // Frosted ice scatters even in the polished tracks. Keep the relief in
 // the BRDF but give the reflection pass a smaller coherent fraction.
 gl_FragColor.a=mix(1.,gl_FragColor.a,.49+.31*(1.-dirt));
 #endif
 `,
        );
    shader.fragmentShader = crisp(shader.fragmentShader);
    guide(shader);
  };
  return roadShade(mat, mask, weather);
}
export function roadMesh(track, mat, first, end) {
  const g = new T.BufferGeometry(),
    pos = [],
    normal = [],
    surface = [],
    width = [],
    uv = [],
    idx = [];
  // Sample the full profile on gravel. Paved cross-sections are flat, so
  // place fewer vertices there, keeping the exact kerb and shoulder edges.
  let previous = 0,
    prior = 0;
  const weight = (s) => {
    let value = 0;
    for (let j = -6; j <= 6; j++) if (track.at(s + j).dirt) value += 1 / 13;
    return value;
  };
  for (let i = first; i <= end; i++) {
    const a = track.at(i),
      dirt = weight(i),
      bend = track.at(i + 9).k;
    const apex = T.MathUtils.clamp(bend * 156, -3.4, 3.4);
    const load = Math.min(1, Math.abs(bend) * 65);
    const row = pos.length / 3;
    const columns = dirt ? (tablet ? 14 : 34) : tablet ? 6 : 10;
    const pushPoint = (x, h, slope) => {
      const lateral = x + T.MathUtils.clamp(x / 9.3, -1, 1) * a.widthDelta;
      pos.push(
        a.p.x + a.r.x * lateral + a.u.x * h,
        a.p.y + a.r.y * lateral + a.u.y * h,
        a.p.z + a.r.z * lateral + a.u.z * h,
      );
      normal.push(
        a.u.x - a.r.x * slope,
        a.u.y - a.r.y * slope,
        a.u.z - a.r.z * slope,
      );
      surface.push(dirt, apex, load, a.cave ? 1 : 0);
      width.push(1 + a.widthDelta / 9.3, a.works);
      uv.push(x, i);
    };
    for (let j = 0; j <= columns; j++) {
      const x = (j / columns - 0.5) * 18.94;
      if (!dirt) {
        pushPoint(x, 0, 0);
        continue;
      }
      const offset =
        x - apex + 0.67 * Math.sin(i * 0.038) + 0.19 * Math.sin(i * 0.109);
      const groove = Math.abs(offset) - 1.01;
      const mound = T.MathUtils.smoothstep(Math.abs(x), 6.5, 9.47);
      const height =
        dirt *
        (0.012 * Math.sin(x * 9 + i * 0.83) +
          0.008 * Math.sin(x * 2 - i * 0.5) -
          0.04 * Math.exp(-groove * groove * 6) +
          mound * (0.126 + 0.083 * Math.sin(i * 0.42 + x)));
      // Differentiate the wheel rut and shoulder profile in track space.
      const slope =
        dirt *
        (0.108 * Math.cos(x * 9 + i * 0.83) +
          0.016 * Math.cos(x * 2 - i * 0.5) +
          0.48 * groove * Math.exp(-groove * groove * 6) * Math.sign(offset) +
          mound * 0.083 * Math.cos(i * 0.42 + x));
      pushPoint(x, height, slope);
    }
    if (i > first && !track.at(i - 1).gap) {
      // Compare rational progress without rounding. Each edge advances
      // exactly once, also where full and compact rows meet.
      let upper = 0,
        lower = 0;
      while (upper < previous || lower < columns) {
        const delta = (upper + 1) * columns - (lower + 1) * previous;
        if (delta <= 0) {
          idx.push(
            prior + upper,
            prior + upper + 1,
            row + lower + (delta === 0 ? 1 : 0),
          );
        }
        if (delta >= 0) {
          idx.push(prior + upper, row + lower + 1, row + lower);
          lower++;
        }
        if (delta <= 0) upper++;
      }
    }
    previous = columns;
    prior = row;
  }
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setAttribute("normal", new T.Float32BufferAttribute(normal, 3));
  g.setAttribute("surface", new T.Float32BufferAttribute(surface, 4));
  g.setAttribute("roadWidth", new T.Float32BufferAttribute(width, 2));
  g.setIndex(idx);
  const mesh = new T.Mesh(g, mat);
  mesh.receiveShadow = true;
  mesh.userData.trackStrip = true;
  return mesh;
}
