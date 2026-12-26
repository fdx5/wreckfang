import { echoGate } from "./cave-mouth.js";
import {
  wayfinding,
  brakingBoards,
  banners,
  markers,
  direction,
} from "./wayfinding.js";
import { timingFace, timingLights, startPhase } from "./timing.js";
import {
  gridBay,
  grandstand,
  spectators,
  crowdBatch,
  circuits,
} from "./grandstand.js";
import raceFans from "./race-fans.webp";
import { shadeIce } from "./icefall.js";
import { cloudSky } from "./cloud-deck.js";
import { landmarks, levelFrame, crossings } from "./landmarks.js";
import { bankChart, makeShoulder } from "./shoulder.js";
import { cutProfile, engineering } from "./trackside.js";
import {
  apron,
  formationMaterial,
  formBank,
  talus,
  weatherEdges,
  splitIce,
} from "./formation.js";
import { hasRail } from "./barrier.js";
import { tablet } from "./device.js";
import { roadworks, millStation } from "./sites.js";
import { groundCover } from "./grass.js";
import { canopy } from "./canopy.js";
import { coastalStand, woodland } from "./woodland.js";
import { horizon, caveStone, grove } from "./detail.js";
import { textureAsset } from "./assets.js";
import {
  region,
  glacier,
  snowCrags,
  coast,
  cavern,
  spans,
  palmLeaves,
} from "./regions.js";
import horizons from "./horizons.webp";
import weathering from "./weathering.png";
import flora from "./flora.webp";
import tempest from "./tempest.webp";
import { ridges } from "./ridges.js";
import { mountainRange } from "./ranges.js";
import { districts } from "./vistas.js";
import { foothills, steam } from "./landscape.js";
import { layBasin } from "./valley.js";
import { groundView } from "./skyway.js";
import { gallery } from "./gallery.js";
import { vegetation, verge, bankCover } from "./verge.js";
import { roadSurface, roadMesh } from "./road.js";
import { viaduct } from "./bridge.js";
import { cutting, terrainBatch, textures } from "./scenery.js";
import * as T from "three";
import { texture } from "./car.js";
import { tracks } from "./race.js";
const { sin, cos, abs, floor, PI } = Math;
const noise = (n) => abs(sin(n * 123.49 + 54) * 4724.11) % 1;
export const assets = {};
async function loadMaps(keys) {
  const loader = new T.TextureLoader();
  const packed = { raceFans, horizons, flora, storm: tempest, weathering };
  await Promise.all(
    keys.map(async (key) => {
      if (assets[key]) return;
      const map = await (packed[key]
        ? loader.loadAsync(packed[key])
        : textureAsset(loader, key + ".webp"));
      if (key === "raceFans") map.anisotropy = 2;
      if (key !== "weathering") map.colorSpace = T.SRGBColorSpace;
      if (key === "tar" || key === "weathering") {
        map.wrapS = map.wrapT = T.RepeatWrapping;
        map.anisotropy = tablet ? 2 : 8;
      }
      assets[key] = map;
    }),
  );
}
export function courseMaps() {
  return loadMaps(["flora", "weathering", "raceFans"]);
}
export async function preload(garageOnly = false) {
  await loadMaps(
    garageOnly || tablet
      ? ["tar", "wearplate"]
      : ["raceFans", "tar", "wearplate", "flora", "weathering"],
  );
  assets.wearplate.wrapS = assets.wearplate.wrapT = T.RepeatWrapping;
  assets.soft = texture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "white");
    g.addColorStop(0.26, "#ffffff96");
    g.addColorStop(1, "#ffffff00");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  assets.shadow = texture(256, 256, (c) => {
    // Occlusion under a body falls off over half a metre. Draw only the blur,
    // offset from a shape outside the canvas, so no outline is left behind.
    c.shadowBlur = 46;
    c.shadowColor = "#000";
    c.shadowOffsetX = 400;
    for (let i = 0; i < 2; i++) {
      c.beginPath();
      c.roundRect(62 - 400, 48, 132, 160, 34);
      c.fill();
    }
  });
}
function skyBox(map, haze, id, sun, clock, clouds, weather) {
  const m = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: {
      sky: { value: map },
      ...(weather
        ? {
            skyVolume: weather,
            cloudTime: clock,
            turbulence: { value: clouds },
          }
        : {}),
      haze: { value: haze },
      band: { value: id },
      axis: { value: sun },
      photo: { value: map === horizon ? 1 : 0 },
      ...(map.userData.hdr ? { veil: { value: map.userData.hdr } } : {}),
    },
    // A sky ray has no finite distance. Keep the dome inside the short
    // reflection camera frustum as well as the main camera frustum.
    vertexShader: `varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.0);gl_Position.z=gl_Position.w;}`,
    fragmentShader: `varying vec3 v;uniform sampler2D sky;uniform vec3 haze,axis;uniform float band,photo;
 ${weather && !map.userData.hdr ? "" : "#define STILL"}
 ${map.userData.hdr ? "#define PHOTO_HDR\n uniform float veil;" : ""}
 ${weather ? cloudSky : ""}
 vec3 solar(vec3 d){
    float f=max(0.,dot(d,axis));
    float disc=smoothstep(.999934,.999972,f);
    float cloud=band==2.?.07:band==1.?.41:1.;
    vec3 light=band<1.5?vec3(1.,.59,.24):vec3(1.,.93,.78);
    return light*cloud*(.25*pow(f,36.)+.91*pow(f,640.)+7.5*disc);
 }
 #ifdef COURSE_LIGHT
 uniform vec3 earthTint;
 uniform float skyGain;
 #endif
 void main(){
 vec3 d=normalize(v);
 vec3 skyLight=haze;
 #ifdef PHOTO_HDR
   // Measured radiance with the photographed sun turned to the key light.
   float turn=(atan(d.x,-d.z)-atan(axis.x,-axis.z))*.15915494+.5;
   float rise=(degrees(asin(clamp(d.y,-1.,1.)))+4.)/94.;
   vec3 code=textureLod(sky,vec2(turn,clamp(rise,.001,.999)),0.).rgb;
   code*=code;
   skyLight=code/max(vec3(.024),1.-code);
   float facing=max(0.,dot(d,axis));
   skyLight+=veil*vec3(1.,.93,.82)*(9.*smoothstep(.99992,.99997,facing)+.5*pow(facing,1800.));
   skyLight=mix(skyLight,haze,.55*(1.-smoothstep(-.02,.05,d.y)));
 #else
 if(photo>.5 && band<3.){
   float sunAz=atan(axis.x,-axis.z);
   float az=(atan(d.x,-d.z)-sunAz)*.15915494+(band==2.?.554:band==1.?.641:.606);
   float el=asin(clamp(d.y,-1.,1.));
   float skyY=1.-(.488-.31831*el+(band==1.?-.024:0.))*(.5*float(textureSize(sky,0).x))/float(textureSize(sky,0).y);
   vec3 radiance=textureLod(sky,vec2(az,skyY),0.).rgb;
   float directional=pow(max(0.,dot(d,axis)),7.);
   vec3 skyTint=band==2.?vec3(.46,.59,.74):band==1.?vec3(.86,.68,.69):vec3(1.12,.92,.85);
   radiance*=skyTint*(1.09+directional*.38);
   radiance=mix(haze*.85,radiance,smoothstep(-.11,.12,d.y));
   skyLight=radiance+solar(d);
 }else if(band==4. && photo<.5){
   vec3 sun=normalize(vec3(.46,.41,-.813));
   float glare=clamp(dot(d,sun),0.,1.);
   vec3 zenith=mix(vec3(.93,.84,.58),vec3(.10,.36,.62),smoothstep(-.06,.66,d.y));
   vec3 air=mix(haze,zenith,smoothstep(-.13,.19,d.y));
   vec2 cloudUV=d.xz/(.36+max(0.,d.y));
   float vapor=texture2D(sky,cloudUV*.21).r+.56*texture2D(sky,cloudUV*.51).r;
   air=mix(air,vec3(1.26,1.11,.84),.48*smoothstep(.145,.38,vapor));
   skyLight=air+vec3(1.,.76,.39)*(.78*pow(glare,21.)+6.*pow(glare,1640.));
 }else if(photo>.5){
   float az=(atan(d.x,-d.z)-atan(axis.x,-axis.z))*.15915494+(band==3.?.639:.596);
   float el=asin(clamp(d.y,-1.,1.));
   vec2 viewUV=vec2(az,clamp(.2+el*.63662+(band==5.?.028:band==3.?.063:0.),.002,.998));
   vec3 skyCol=textureLod(sky,viewUV,0.).rgb;
   if(band==3.){
     skyCol=pow(skyCol,vec3(1.17,1.08,.96))*vec3(.72,.89,1.06);
   }
   if(band==5.)skyCol=pow(skyCol,vec3(1.08,.91,.92))*vec3(.84,1.13,1.27);
   if(band==4.)skyCol*=vec3(1.09,1.04,.92);
   float forward=pow(max(dot(d,axis),0.),8.);
   skyCol+=vec3(1.,.83,.58)*forward*.19;
   float mist=.51*(1.-smoothstep(-.06,.078,d.y));
   skyLight=mix(skyCol,haze,mist)+solar(d);
 }else{
 float u=atan(d.x,-d.z)*.15915494+.538;
 float t=.195+asin(d.y)*.78;
 if(band==1.) t=.31+asin(d.y)*1.83;
 float x=.04+fract(u)*.96;
 float y=clamp(t,.005,.995);
 if(band==2.)y=clamp(.213+asin(d.y)*1.21,.009,.989);
 if(band>2.5)y=(5.-band+clamp(.161+asin(d.y)*1.16,.019,.98))/3.;
 vec3 c=texture2D(sky,vec2(x,y)).rgb;
 if(x>.96)c=mix(c,texture2D(sky,vec2(x-.96,y)).rgb,smoothstep(.96,1.,x));
 if(band<2.5){
 c=mix(haze*.77,c,smoothstep(-.09,.13,d.y));
 if(band==1.)c=mix(haze*.75,c,.31+.59*smoothstep(.016,.32,d.y));
 if(band==2.)c+=haze*vec3(.22,.28,.37)*(1.-smoothstep(.025,.33,d.y));
 c=mix(c,vec3(dot(c,vec3(.2126,.7152,.0722))),.17);
 }else c=mix(haze,c,.58+.42*smoothstep(-.05,.2,d.y));
 skyLight=c+solar(d);
 }
 #endif
 #ifndef STILL
 skyLight=atmosphere(skyLight,d);
 #endif
 #ifdef COURSE_LIGHT
   vec3 bounce=earthTint*(.22+.30*smoothstep(-1.,-.1,d.y));
   skyLight=mix(bounce,min(vec3(9.),skyLight*skyGain),smoothstep(-.065,.15,d.y));
 #endif
 gl_FragColor=vec4(skyLight,1.);
 #include <colorspace_fragment>
 }`,
  });
  let sphere = new T.Mesh(new T.SphereGeometry(690, 48, 24), m);
  // The depth-tested dome shades only pixels left open by opaque scenery.
  sphere.renderOrder = 10;
  return sphere;
}
// Rolled plates share one curve. Average the normals of coincident corners
// unless they meet at a real edge, so a tank shades as a cylinder.
export function roundShells(geo, limit = 0.72) {
  const { position, normal } = geo.attributes;
  const groups = new Map();
  for (let i = 0; i < position.count; i++) {
    const key =
      Math.round(position.getX(i) * 512) +
      "," +
      Math.round(position.getY(i) * 512) +
      "," +
      Math.round(position.getZ(i) * 512);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(i);
  }
  const source = normal.array.slice();
  for (const group of groups.values())
    for (const i of group) {
      const x = source[3 * i],
        y = source[3 * i + 1],
        z = source[3 * i + 2];
      let u = 0,
        v = 0,
        w = 0;
      for (const j of group) {
        const a = source[3 * j],
          b = source[3 * j + 1],
          c = source[3 * j + 2];
        if (x * a + y * b + z * c < limit) continue;
        u += a;
        v += b;
        w += c;
      }
      const n = Math.hypot(u, v, w) || 1;
      normal.setXYZ(i, u / n, v / n, w / n);
    }
}
export async function buildCircuit(
  scene,
  track,
  sun,
  maxTextureSize,
  clouds,
  weather = null,
  sunlightMap = null,
) {
  const id = track.id;
  // Do not fetch two panoramas for a single race. The atlas is needed
  // only if the course-specific photo failed or is unavailable.
  const fallback = [
    "panorama",
    "refinery",
    "storm",
    "horizons",
    "tar",
    "horizons",
  ][id];
  if (!horizon && !assets[fallback]) await loadMaps([fallback]);
  const map = horizon || assets[fallback];
  map.wrapS = T.RepeatWrapping;
  map.needsUpdate = true;
  scene.fog = new T.FogExp2(
    [0xc09276, 0xa47973, 0x839cac, 0xaccfea, 0x84978c, 0x87c9e4][id],
    tablet
      ? [0.0045, 0.0049, 0.0056, 0.0047, 0.0055, 0.004][id]
      : [0.00276, 0.00315, 0.00392, 0.0031, 0.0041, 0.00252][id],
  );
  if (map.userData.hdr) {
    // Air takes the measured colour of the photographed horizon.
    scene.fog.color.setRGB(
      ...[
        [0.78, 0.73, 0.64],
        [0.47, 0.465, 0.46],
        [0.27, 0.28, 0.285],
        [0.68, 0.75, 0.81],
        [0.68, 0.71, 0.72],
        [0.64, 0.73, 0.88],
      ][id],
    );
    scene.fog.density *= [0.52, 0.66, 0.78, 0.5, 0.74, 0.5][id];
  }
  const clock = region(scene, track, sun, horizon, !!weather);
  const sky = skyBox(map, scene.fog.color, id, sun, clock, clouds, weather);
  scene.add(sky);
  const stacks = [];
  if (textures.range) {
    mountainRange(scene, id, sun, clock, clouds, weather);
  } else ridges(scene, id, sun);
  const hills = foothills(track, assets.flora);
  scene.add(hills);
  layBasin(scene, track, hills, clock, assets.flora, sun, horizon);
  districts(scene, track, clock, stacks, assets.tar, tablet);
  const trees = canopy(track, clock);
  const grass = groundCover(track, clock, tablet, textures.understory?.map);

  const batch = terrainBatch(track);
  const sites = roadworks(track);
  const stand =
    woodland(track, grove, clock, sites?.addition) ??
    coastalStand(track, clock, sites?.addition);
  const strata = formationMaterial(id, assets.weathering);
  // Desktop glacier walls use photoscanned cliffs under snow.
  const alpine = id === 3 && !tablet;
  // Only the current circuit needs a mask. Keep it linear and one byte per texel.
  const mask = await sunlightMap;
  if (mask) {
    mask.format = T.RedFormat;
    mask.flipY = false;
  }
  const road = roadSurface(
    track,
    assets.tar,
    clock,
    maxTextureSize,
    mask,
    assets.weathering,
  );
  const earth = cutting(id, false, mask, track.length);
  const fronds = id === 5 ? palmLeaves(clock) : null;
  const vault = id === 4 ? caveStone() : null;
  const concrete = textures.concrete || sites?.cast || textures.rocks_ground_05;
  const plain = tablet
    ? new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
    : new T.MeshStandardMaterial({
        vertexColors: true,
        side: T.DoubleSide,
        roughness: 0.8,
      });
  if (tablet) {
    plain.onBeforeCompile = (shader) => {
      shader.uniforms.grunge = { value: assets.tar };
      shader.uniforms.castMap = { value: concrete.map };
      shader.uniforms.castBump = { value: concrete.normalMap };
      shader.vertexShader =
        "varying vec3 wall;varying vec2 railUV;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\n wall=position;railUV=uv;",
        );
      shader.fragmentShader =
        "varying vec3 wall;varying vec2 railUV;uniform sampler2D grunge,castMap,castBump;\n" +
        shader.fragmentShader
          .replace(
            "#include <color_fragment>",
            `
        #include <color_fragment>
        vec3 across=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
        vec2 form=across.y>.72?wall.xz:vec2(across.x>across.z?wall.z:wall.x,wall.y)*2.31;
        vec2 formwork=across.y>.72?form*.37:form*.16;
        vec3 cement=texture2D(castMap,formwork).rgb;
        float grit=texture2D(grunge,form*.46).r;
        float pits=smoothstep(.029,.26,cement.g);
        bool rolled=railUV.x < -9.5||railUV.y<0.;
        bool timber=railUV.x < -10.5;
        if(timber){
          float fibre=texture2D(grunge,formwork*vec2(6.,.29)).r;
          diffuseColor.rgb*=.36+clamp(fibre*4.,.1,1.06);
        }else if(!rolled) diffuseColor.rgb*=mix(.47,1.31,pits);
        float runoff=texture2D(grunge,wall.xz*.142+wall.y*.008).r;
        float chip=smoothstep(.24,.39,grit+runoff*.26);
        diffuseColor.rgb*=clamp(.45+runoff*1.75+grit*1.81,.46,1.19);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.101,.076),chip*.48);
        float wash=smoothstep(.124,.39,runoff+.22*grit);
        diffuseColor.rgb*=1.-wash*vec3(.18,.229,.27)*(1.-across.y);
        `,
          )
          .replace(
            "#include <normal_fragment_maps>",
            `
        vec2 relief=texture2D(castBump,formwork).rg*2.-1.;
        vec3 reliefNormal=across.y>.72?vec3(relief.x,0.,relief.y):across.x>across.z?vec3(0.,relief.yx):vec3(relief,0.);
        normal=normalize(normal+mat3(viewMatrix)*reliefNormal*(rolled?.08:.72));
        `,
          )
          .replace(
            "#include <opaque_fragment>",
            `
          // A folded zinc rail reflects the sky along the upper lips
          // and picks up warm road bounce on downward facing folds.
          if(rolled&&!timber){
            vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
            vec3 stripLight=mix(vec3(.056,.042,.035),vec3(.19,.25,.33),smoothstep(-.08,.51,r.y));
            // Road grime settles under the returns. The zinc remains
            // exposed on the crowns, with oxidised seams at the lap.
            float overlap=abs(mod(railUV.x+3.,6.)-3.);
            float fine=1.-smoothstep(.016,.11,fwidth(railUV.x));
            float lap=1.-smoothstep(.012,.037,overlap);
            float nut=length(vec2(overlap-.065,abs(railUV.y+.51)-.105));
            float bolts=(1.-smoothstep(.013,.027,nut))*fine;
            float salt=smoothstep(.14,.29,grit+runoff*.35+.06*lap);
            float weather=clamp(.72+grit-.29*salt-.42*lap*fine,.19,1.);
            float glint=pow(max(dot(reflect(-normalize(vViewPosition),normal),directionalLights[0].direction),0.),32.);
            float edge=1.-smoothstep(.0,.024,abs(railUV.y+.51));
            float shine=railUV.y<0.?1.:.18;
            outgoingLight=outgoingLight*(1.-.19*shine)+(stripLight+glint*.68)*clamp(.56+grit-wash*.32,.22,.83)*shine;
            outgoingLight*=mix(1.,weather*(1.-edge*.35),shine);
            outgoingLight=mix(outgoingLight,vec3(.081,.044,.021),salt*shine*(.16+.4*lap));
            outgoingLight=mix(outgoingLight,vec3(.035+.39*smoothstep(.004,.017,nut)),bolts*shine);
            // Brushed zinc spreads the sun. Keep it below a lamp's radiance.
            outgoingLight/=max(1.,dot(outgoingLight,vec3(.33))/1.35);
          }
          #include <opaque_fragment>
        `,
          );
    };
  } else
    plain.onBeforeCompile = (shader) => {
      shader.uniforms.grunge = { value: assets.tar };
      shader.uniforms.castMap = { value: concrete.map };
      shader.uniforms.castNormal = { value: concrete.normalMap };
      shader.vertexShader =
        "varying vec3 surfacePos;varying float fixture;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nsurfacePos=position;fixture=uv.x;",
        );
      shader.fragmentShader =
        "varying vec3 surfacePos;varying float fixture;uniform sampler2D grunge,castMap,castNormal;\n" +
        shader.fragmentShader.replace(
          "#include <color_fragment>",
          `
 #include <color_fragment>
 vec3 faceNormal=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
 vec2 formUV=faceNormal.y>.72?surfacePos.xz:vec2(faceNormal.x>faceNormal.z?surfacePos.z:surfacePos.x,surfacePos.y);
 formUV*=.385;
 vec3 form=texture2D(castMap,formUV).rgb;
 if(fixture< -10.5){
   float fibre=texture2D(grunge,formUV*vec2(6.,.29)).r;
   diffuseColor.rgb*=.41+clamp(fibre*3.93,.09,1.04);
 }else if(fixture> -9.5)diffuseColor.rgb*=clamp(.39+form*4.6,.48,1.32);
 float grit=texture2D(grunge,(surfacePos.xz+surfacePos.y*vec2(.86,.32))*.21).r;
 float grime=texture2D(grunge,(surfacePos.xz*.294+surfacePos.y*.016)).r;
 diffuseColor.rgb*=.64+clamp(grime*3.8,.015,.52);
 diffuseColor.rgb*=clamp(.41+grit*4.5,.41,1.01);
 float vertical=texture2D(grunge,vec2(surfacePos.x+surfacePos.z*.65,surfacePos.y*.13)*.58).r;
 float weather=smoothstep(.16,.48,vertical+.42*grit);
 vec2 wp=surfacePos.xz+vec2(.15,.72)*surfacePos.y;
 float pits=texture2D(grunge,wp*.85).r;
 float abrasion=smoothstep(.23,.47,pits+weather*.16+grit*.47);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.107,.092,.079),abrasion*.77);
 diffuseColor.rgb*=clamp(.64+.31*grime+.83*pits,.64,1.08);
 diffuseColor.rgb*=1.-weather*vec3(.18,.27,.31);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.245,.205),.25*smoothstep(.33,.52,grit)*weather);
 `,
        );
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <normal_fragment_maps>",
        `
      vec2 d=texture2D(castNormal,formUV).rg*2.-1.;
      vec3 relief=faceNormal.y>.72?vec3(d.x,0.,d.y):faceNormal.x>faceNormal.z?vec3(0.,d.y,d.x):vec3(d,0.);
      normal=normalize(normal+mat3(viewMatrix)*relief*(fixture< -9.5?.11:.83));
 if(fixture< -9.5&&fixture> -10.5){roughnessFactor=clamp(.29+grit+weather*.36,.27,.89);metalnessFactor=.48-.37*weather;}
    `,
      );
    };
  // Mark concrete in metre coordinates on the shared fixture batch.
  // Rails, wood, gantries and signs retain their own surface treatment.
  const finishFixture = plain.onBeforeCompile;
  const castWall = !tablet && textures.castWall?.map;
  if (castWall)
    plain.defines = {
      ...plain.defines,
      CAST_WALL: 1,
      WET_CAST: id === 2 ? 1 : 0,
    };
  plain.onBeforeCompile = (s, gl) => {
    finishFixture(s, gl);
    if (id === 4) {
      s.fragmentShader = s.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        `
        #include <emissivemap_fragment>
        // Stone reveals receive forest skylight from outside and warm
        // spill from the recessed fittings at every fourth voussoir.
        if (concreteFace.x>=8000. && concreteFace.x<8100.) {
          float bay=concreteFace.x-8000.-3.;
          float depth=concreteFace.y;
          float edge=abs(fract(bay)-.5);
          float grout=smoothstep(.445,.497,edge);
          float bulb=abs(mod(bay+.5,4.)-2.);
          float reach=exp(-1.6*bulb*bulb-.45*(depth-4.)*(depth-4.));
          float daylight=smoothstep(-1.,5.,depth);
          diffuseColor.rgb*=1.-.54*grout;
          totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.30,.37,.41)*(.69+daylight)
            +vec3(2.1,1.18,.42)*reach);
        }
      `,
      );
    }
    if (id === 2 && !tablet) {
      s.fragmentShader = s.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        `
        #include <emissivemap_fragment>
        // Gallery lining, in ground metres. Baked diffuse bounce follows
        // the actual 4 m fittings, including the 2 m gaps at the ribs.
        if(concreteFace.x>=5000. && concreteFace.x<7500.) {
          vec2 panel=concreteFace-vec2(5000.,0.);
          float h=panel.y;
          vec2 tile=abs(fract(panel*vec2(.66,2.4))-.5);
          float joint=smoothstep(.454,.499,max(tile.x,tile.y))*(1.-smoothstep(9.,35.,length(vViewPosition)));
          float band=smoothstep(.92,1.11,h)*(1.-smoothstep(4.08,4.24,h));
          float bay=abs(mod(panel.x+1.,6.)-3.);
          float lit=1.-smoothstep(1.44,3.4,bay);
          float warm=exp(-.52*abs(h-6.87))*(.13+.87*lit);
          float marker=exp(-1.55*length(vec2(3.-bay,h-1.71)));
          vec3 finish=diffuseColor.rgb*mix(vec3(.82,.85,.9),vec3(1.35,1.43,1.51)*(1.-.49*joint),band);
          diffuseColor.rgb=finish;
          totalEmissiveRadiance+=finish*(vec3(1.,.83,.61)*(.04+.65*warm)+vec3(.78,.24,.033)*marker);
          roughnessFactor=mix(roughnessFactor,.43+.19*grit,band);
        }
      `,
      );
    }
    if (castWall) s.uniforms.pour = { value: castWall };
    s.uniforms.flaws = { value: assets.weathering };
    s.vertexShader =
      "varying vec2 concreteFace;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nconcreteFace=uv;",
      );
    s.fragmentShader =
      "varying vec2 concreteFace;uniform sampler2D flaws;\n" +
      (castWall ? "uniform sampler2D pour;\n" : "") +
      s.fragmentShader.replace(
        "#include <normal_fragment_begin>",
        `
       #include <normal_fragment_begin>
       #ifdef CAST_WALL
       // The two walls have opposite winding. Reconstruct each panel's
       // metre axes from its own UVs, even on a bank or a sloping toe.
       vec3 faceU=dFdx(-vViewPosition),faceV=dFdy(-vViewPosition);
       vec2 uvU=dFdx(concreteFace),uvV=dFdy(concreteFace);
       #endif
       if(concreteFace.x>=9999.){
         vec2 metric=vec2(concreteFace.x-10000.,concreteFace.y);
         bool kerb=metric.y<1.5;
         metric.y-=kerb?0.:3.;
         vec3 wearField=texture2D(flaws,metric*vec2(.257,.353)).rgb;
         float seam=abs(fract(metric.x*.25+.5)-.5)*4.;
         float h=metric.y;
         float muck=1.-smoothstep(.14,.72,h+.25*wearField.b);
         float hole=length(vec2(abs(seam-1.03),abs(fract(h*1.62)-.61)*.62));
         float aa=clamp(fwidth(metric.x),.002,.13);
         float socket=(1.-smoothstep(.018,.032+aa,hole))*(1.-smoothstep(.017,.079,aa));
         float streak=texture2D(grunge,metric*vec2(.75,.053)).r;
         float contactBand=1.-smoothstep(.025,.103,abs(h-.44+.075*sin(metric.x*.43)+.063*wearField.b));
         float scrape=smoothstep(.086,.27,streak+.21*wearField.g)*contactBand;
         float chip=clamp(.93*wearField.g+.48*wearField.b+.26*muck+.19*streak,0.,1.);
         vec3 raw=vec3(.225,.207,.185)*(.76+.47*wearField.b);
         diffuseColor.rgb=mix(diffuseColor.rgb,raw,chip*(kerb?1.:.76));
         diffuseColor.rgb*=1.-wearField.r*.59;
         if(!kerb){
           diffuseColor.rgb*=1.-.42*muck;
           diffuseColor.rgb*=1.-.61*scrape;
           #ifdef CAST_WALL
           if(h>.02 && h<.897){
             vec3 reliefSample=textureGrad(pour,metric*vec2(.25,1.),
               uvU*vec2(.25,1.),uvV*vec2(.25,1.)).rgb;
             float orient=sign(uvU.x*uvV.y-uvV.x*uvU.y);
             vec3 along=faceU*uvV.y-faceV*uvU.y;
             vec3 rise=faceV*uvU.x-faceU*uvV.x;
             vec2 slope=(reliefSample.rg*2.-1.)*orient;
             normal=normalize(normal+slope.x*along/max(1e-9,length(along))
                                    +slope.y*rise/max(1e-9,length(rise)));
             diffuseColor.rgb*=clamp(reliefSample.b*1.94,.09,1.31);
             float scoured=smoothstep(.29,.58,reliefSample.b);
             roughnessFactor=clamp(.9-.19*scoured-.15*scrape,.44,.94);
             #if WET_CAST
               // Spray saturates the base and polished impact band first.
               float damp=clamp(.29+.53*muck+.15*scrape+.22*streak,0.,1.);
               roughnessFactor=mix(roughnessFactor,.24,damp*scoured);
               diffuseColor.rgb*=1.-.37*damp;
             #endif
           }
           #else
           diffuseColor.rgb*=1.-.84*socket;
           #endif
           diffuseColor.rgb*=mix(vec3(1.),vec3(.68,.52,.38),smoothstep(.129,.36,streak)*muck);
         }else{
           float lip=abs(fract(metric.x+.5)-.5);
           diffuseColor.rgb*=.69+.32*h-.38*(1.-smoothstep(.008,.033+aa,lip));
         }
       }
    `,
      );
  };
  const leaves = vegetation(assets.flora, clock);
  const tank = textures.steel
    ? new T.MeshStandardMaterial({
        ...textures.steel,
        vertexColors: true,
        roughness: 0.53,
        metalness: 0.42,
        side: T.DoubleSide,
        normalScale: new T.Vector2(2.2, 2.2),
      })
    : plain;
  if (tank !== plain)
    tank.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
      vec3 sheet=texture2D(map,vMapUv).rgb;
        float oxidation=smoothstep(.041,.21,sheet.r-sheet.b);
      float runoff=texture2D(map,vMapUv*vec2(3.,.29)).g;
      vec3 enamel=diffuseColor.rgb*(.27+sheet*2.15+runoff*.74);
        diffuseColor.rgb=mix(enamel,sheet*vec3(.89,.49,.25),oxidation*.83);
      float course=vMapUv.y*(8./2.1);
      float gap=abs(fract(course-.476+.5)-.5);
      float aa=clamp(fwidth(course),.001,.16);
      float line=1.-smoothstep(.003,.022+aa,gap);
      // Stagger the rolled plates. Rust bleeds from each welded lap
      // into the enamel and broad, clean panels catch the sunset.
      float seamDist=abs(fract(vMapUv.x*2.+.5*mod(floor(course+.024),2.))-.5);
      float streak=smoothstep(.08,.27,runoff+.17*sheet.g)*exp(-gap*7.);
      float panel=smoothstep(.018,.115,seamDist);
      float oxideMask=clamp(oxidation+.71*streak+.42*(1.-panel),0.,1.);
      diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.19,1.17,1.14),vec3(.173,.054,.022)*(.61+2.*sheet.r),.72*oxideMask);
      diffuseColor.rgb*=1.-.61*line;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.44,.29),smoothstep(.09,.28,runoff)*exp(-6.*gap));
      float joint=abs(fract(vMapUv.x*4.)-.5);
      float weld=1.-smoothstep(.001,.009+fwidth(joint),joint);
      diffuseColor.rgb*=1.-.37*weld*(1.-smoothstep(.01,.09,fwidth(vMapUv.x)));
    `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `
      float roughnessFactor=.26+.58*oxideMask+.17*runoff;
    `,
        )
        .replace(
          "#include <metalnessmap_fragment>",
          `
      float metalnessFactor=mix(.68,.08,oxideMask);
    `,
        );
    };
  // Galvanised steel has a continuous longitudinal grain. Use the existing
  // road noise at two scales instead of projecting concrete onto the W-beams.
  const galvanized = new T.MeshStandardMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    metalness: 0.69,
    roughness: 0.36,
  });
  galvanized.onBeforeCompile = (s) => {
    s.uniforms.zinc = { value: assets.tar };
    s.vertexShader =
      "varying vec2 steelUV;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nsteelUV=uv;",
      );
    s.fragmentShader =
      "varying vec2 steelUV;uniform sampler2D zinc;\n" +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
        #include <color_fragment>
        vec2 coord=steelUV;
        float roll=texture2D(zinc,coord*vec2(.39,3.2)).g;
        float dirt=texture2D(zinc,coord*vec2(.16,.84)).r;
        float joint=abs(mod(coord.x+3.,6.)-3.);
        float edgeMask=1.-smoothstep(.08,.17,joint);
        float rust=smoothstep(.223,.39,dirt+.064*edgeMask+.49*roll);
        float detail=1.-smoothstep(.014,.08,fwidth(coord.x));
        float lap=1.-smoothstep(.004,.019,joint);
        diffuseColor.rgb*=.73+clamp(roll*2.2,.06,.51)-lap*.55*detail;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.057,.018),rust*.86);
        vec2 bolt=vec2(abs(joint-.053),abs(abs(coord.y-.505)-.105));
        float screw=(1.-smoothstep(.016,.024,length(bolt)))*detail;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.049+.54*smoothstep(-.019,.02,bolt.y)),screw);
      `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `
        float roughnessFactor=clamp(.25+roll*.32+rust*.42,.24,.91);
      `,
        )
        .replace(
          "#include <metalnessmap_fragment>",
          `
        float metalnessFactor=metalness*(1.-.9*rust);
      `,
        );
  };
  // Continuous tension cables with crimped mesh between them. The small
  // repeating alpha map mip-filters to wire coverage at oblique angles.
  const wire = texture(512, 512, (ctx) => {
    for (const sign of [-1, 1]) {
      for (let k = -512; k <= 1024; k += 64) {
        ctx.beginPath();
        ctx.moveTo(k, 0);
        ctx.lineTo(k + sign * 512, 512);
        ctx.strokeStyle = "#242932";
        ctx.lineWidth = 3.1;
        ctx.stroke();
        ctx.strokeStyle = sign === 1 ? "#929994" : "#686c68";
        ctx.lineWidth = 1.16;
        ctx.stroke();
      }
    }
    for (let y = 0; y <= 512; y += 256) {
      ctx.fillStyle = "#242931";
      ctx.fillRect(0, y - 3, 512, 6);
      ctx.fillStyle = "#b3af9f";
      ctx.fillRect(0, y - 2, 512, 1.5);
    }
  });
  wire.wrapS = wire.wrapT = T.RepeatWrapping;
  const meshWire = new T.MeshStandardMaterial({
    map: wire,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    metalness: 0.45,
    roughness: 0.49,
    forceSinglePass: true,
  });
  const tunnelLight = new T.MeshBasicMaterial({
    vertexColors: true,
    side: T.DoubleSide,
  });
  tunnelLight.color.setScalar(2.74);
  const [trimColor, girderColor] = circuits[id];
  const trimHex = "#" + trimColor.toString(16).padStart(6, "0");
  const darkHex = "#" + girderColor.toString(16).padStart(6, "0");
  const panels = ["FINISH", "START"].map(
    (v) =>
      new T.MeshStandardMaterial({
        map: timingFace(v, texture, trimHex),
        side: T.DoubleSide,
      }),
  );
  const signals = timingLights(panels[1]);
  const boards = brakingBoards(track);
  const arrow = wayfinding(texture, tracks[id][1], trimHex, darkHex);
  const arrows = new T.MeshStandardMaterial({
    map: arrow,
    side: T.DoubleSide,
    roughness: 0.52,
  });
  arrows.onBeforeCompile = (s) => {
    s.uniforms.wearMap = { value: assets.tar };
    s.uniforms.signWear = { value: assets.weathering };
    s.fragmentShader =
      "uniform sampler2D wearMap,signWear;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
      bool title=vMapUv.y>.5;
      bool metres=!title && vMapUv.x>.625;
      vec2 face=title?vec2(vMapUv.x,fract(vMapUv.y*6.)):
          metres?vec2((vMapUv.x-.625)/.375,fract(vMapUv.y*4.)):
          vec2(vMapUv.x*1.6,(vMapUv.y-.083333)*2.4);
      float dust=texture2D(wearMap,face*vec2(1.7,.44)).r;
      vec2 rim=min(face,1.-face)*vec2(2.,1.);
      float rolled=1.-smoothstep(.01,.021,min(rim.x,rim.y));
      float rain=smoothstep(.11,.39,texture2D(wearMap,face*vec2(4.7,.24)).g);
      float bolt=length(rim-vec2(.055,.046));
      outgoingLight*=1.-.41*rain*(1.-face.y);
      outgoingLight=mix(outgoingLight,vec3(.32,.30,.26),.79*rolled);
      outgoingLight=mix(outgoingLight,vec3(.097+.58*smoothstep(.039,.051,rim.y)),1.-smoothstep(.011,.024,bolt));
      float backscatter=pow(abs(dot(normalize(vViewPosition),normal)),6.);
      float grit=texture2D(wearMap,face*vec2(.96,2.34)).g;
      float film=(1.-smoothstep(.0,.35,face.y+grit*.47))*.45;
      vec2 wear=texture2D(signWear,face*vec2(1.86,.83)).rg;
      float stain=exp(-125.*abs(rim.x-.055))*rain*(1.-face.y);
      float edgeChip=wear.g*(1.-smoothstep(.02,.15,min(rim.x,rim.y)));
      float signLight=(.22+.52*backscatter)*(1.-film);
      outgoingLight=mix(outgoingLight,vec3(.24,.21,.17),edgeChip);
      outgoingLight*=mix(vec3(1.),vec3(.58,.49,.42),film);
      outgoingLight=(outgoingLight*.62+diffuseColor.rgb*signLight)*clamp(.66+dust*2.7,.63,1.05);
      outgoingLight*=1.-.38*stain-.31*wear.r-.34*edgeChip;
      #include <opaque_fragment>
    `,
      );
  };
  const glazing = new T.MeshStandardMaterial({
    color: 0x476179,
    metalness: 0.78,
    roughness: 0.126,
    side: T.DoubleSide,
  });
  // Interior shading behind the reflective pane. Keep reflections continuous
  // across the mullions and darken the returns just inside each frame.
  glazing.onBeforeCompile = (shader) => {
    shader.uniforms.paneDirt = { value: assets.tar };
    shader.vertexShader =
      "varying vec2 pane;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\npane=uv;",
      );
    shader.fragmentShader =
      "varying vec2 pane;uniform sampler2D paneDirt;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `

      // Follow a view ray to the rear, side or ceiling of a recessed
      // room. The five panes of a pit suite share one room and light rig.
      vec2 windowUV=fract(pane);
      vec2 inset=min(windowUV,1.-windowUV);
      float cavity=smoothstep(.0,.046,min(inset.x,inset.y));
      vec3 eye=normalize(vViewPosition);
      vec3 ax=dFdx(-vViewPosition),ay=dFdy(-vViewPosition);
      vec3 tangent=ax*dFdy(pane.y)-ay*dFdx(pane.y);
      tangent*=sign(dFdx(pane.x)*dFdy(pane.y)-dFdy(pane.x)*dFdx(pane.y));
      tangent=normalize(tangent);
      vec3 vertical=normalize(ax*dFdx(pane.y)+ay*dFdy(pane.y)-tangent*dot(tangent,ax*dFdx(pane.y)+ay*dFdy(pane.y)));
      float headOn=abs(dot(normal,eye));
      vec3 ray=vec3(-dot(eye,tangent),-dot(eye,vertical),max(.025,headOn));
      float suite=step(1.5,pane.y);
      float seed=floor(pane.y)*.613;
      vec3 box=vec3(mix(2.5,11.9,suite),3.05,3.89);
      vec3 origin=vec3(windowUV.x*2.18+.16+floor(pane.x)*2.4,1.06+windowUV.y*1.58,0.);
      vec3 times=abs(step(0.,ray)*box-origin)/max(abs(ray),vec3(.001));
      vec3 hit=origin+ray*min(times.x,min(times.y,times.z));
      vec3 room=vec3(.045,.058,.063)*(.24+.76*smoothstep(.1,2.94,hit.y));
      float lit=step(.37,fract(seed+.44));
      float ceiling=smoothstep(3.01,3.05,hit.y);
      float tube=abs(fract(hit.x/2.4)-.5);
      float fixture=(1.-smoothstep(.215,.26,tube))*(1.-smoothstep(.075,.17,abs(hit.z-1.76)));
      room+=ceiling*(vec3(.043,.055,.063)+vec3(2.1,1.81,1.42)*fixture)*(.13+.87*lit);
      float screenGlow=smoothstep(3.84,3.89,hit.z)*(1.-smoothstep(.15,.23,tube))*(1.-smoothstep(.27,.32,abs(hit.y-1.52)));
      room+=screenGlow*vec3(.064,.149,.202);
      float runoff=texture2D(paneDirt,pane*vec2(3.13,.49)).r;
      float fogging=smoothstep(.18,.41,runoff+.17*(1.-windowUV.y));
      float fresnel=pow(1.-headOn,4.);
      outgoingLight=outgoingLight*(.54+.69*fresnel)+room*cavity*(1.-fresnel)*(.63+lit*.94);
      outgoingLight=mix(outgoingLight,vec3(.186,.194,.203),fogging*.16);
      outgoingLight*=.54+.46*cavity;
      #include <opaque_fragment>
    `,
      );
  };
  const screen = new T.MeshBasicMaterial({
    color: 0x3b4041,
    side: T.DoubleSide,
    alphaTest: 0.34,
    alphaToCoverage: true,
    map: texture(128, 128, (c) => {
      c.strokeStyle = "#fff";
      c.lineWidth = 3;
      for (let j = -128; j <= 128; j += 32) {
        c.beginPath();
        c.moveTo(j, 0);
        c.lineTo(j + 128, 128);
        c.moveTo(j, 128);
        c.lineTo(j + 128, 0);
        c.stroke();
      }
    }),
  });
  screen.map.wrapS = screen.map.wrapT = T.RepeatWrapping;
  const people = spectators(assets.raceFans, clock, id);
  const pitWall = new T.MeshStandardMaterial({
    side: T.DoubleSide,
    map: texture(2048, 2048, (c) => {
      // A 4 by 8 atlas gives each bay a number without adding draw calls.
      for (let bay = 0; bay < 32; bay++) {
        c.save();
        c.translate((bay % 4) * 512, Math.floor(bay / 4) * 256);
        c.scale(0.5, 0.5);
        if (bay < 16) {
          // A continuous enamel panel along each spectator block.
          c.fillStyle = bay % 3 === 1 ? darkHex : "#19212a";
          c.fillRect(0, 0, 1024, 512);
          c.save();
          c.scale(1, 5);
          c.fillStyle = trimHex;
          for (let j = 0; j < 3; j++) {
            c.beginPath();
            const x = 32 + j * 31;
            c.moveTo(x, 89);
            c.lineTo(x + 41, 13);
            c.lineTo(x + 61, 13);
            c.lineTo(x + 20, 89);
            c.fill();
          }
          c.fillStyle = "#f7f5e9";
          c.font = "italic 72px Anton,Impact,sans-serif";
          c.fillText(
            [tracks[id][1], "WRECKFANG", "MOTORSPORT"][bay % 3],
            174,
            84,
            629,
          );
          c.fillStyle = trimHex;
          c.fillRect(832, 15, 3, 71);
          c.font = "bold 51px Arial,sans-serif";
          c.fillText("A" + String(bay + 1).padStart(2, "0"), 866, 70, 130);
          c.restore();
          c.restore();
          continue;
        }
        c.fillStyle = "#111619";
        c.fillRect(0, 0, 1024, 512);
        for (let j = 0; j < 56; j++) {
          c.fillStyle = j % 2 ? "#262f38" : "#171e23";
          c.fillRect(0, j * 9, 1024, 8);
        }
        c.fillStyle = bay % 4 < 2 ? trimHex : darkHex;
        c.fillRect(0, 66, 1024, 72);
        c.font = "italic 185px Anton";
        c.fillStyle = "#c7b697";
        c.fillText(String(bay + 1).padStart(2, "0"), 51, 352);
        c.font = "italic 72px Anton";
        c.fillText("WRECKFANG", 368, 275);
        c.fillStyle = trimHex;
        c.fillRect(384, 312, 571, 12);
        c.fillStyle = "#151921";
        c.fillRect(0, 0, 1024, 31);
        c.fillStyle = "#fff3df";
        for (let j = 0; j < 2; j++) c.fillRect(69 + 498 * j, 9, 364, 13);
        c.restore();
      }
    }),
  });
  pitWall.metalness = 0.46;
  pitWall.roughness = 0.52;
  pitWall.onBeforeCompile = (shader) => {
    shader.uniforms.seams = { value: assets.tar };
    shader.fragmentShader =
      "uniform sampler2D seams;\n" +
      shader.fragmentShader.replace(
        "#include <normal_fragment_maps>",
        `
      vec2 bay=fract(vMapUv*vec2(4.,8.));
      float door=1.-step(.5,vMapUv.y);
      float shutter=fract(bay.y*56.);
      float resolved=1.-smoothstep(.17,.74,fwidth(vMapUv.y)*448.);
      resolved*=door;
      float rain=texture2D(seams,vMapUv*vec2(93.,1.3)).g;
      float grooves=(1.-smoothstep(.035,.136,abs(shutter-.08)))*resolved;
      diffuseColor.rgb*=1.-.49*grooves-.37*smoothstep(.16,.44,rain)*(1.-bay.y);
      roughnessFactor=clamp(.37+.86*rain+.27*grooves,.35,.93);
      vec3 axis=mat3(viewMatrix)*vec3(0.,1.,0.);
      normal=normalize(normal+axis*resolved*(smoothstep(.62,.92,shutter)-smoothstep(.05,.36,shutter)*.36));
      float runoff=texture2D(seams,bay*vec2(3.6,.27)).r;
      diffuseColor.rgb*=clamp(.59+runoff*2.7,.49,1.17)*(.54+.46*smoothstep(.0,.18,bay.y));
    `,
      );
  };
  const rimrock = cutting(id, true);
  const chunks = [];
  const animateSites = landmarks(scene, track, chunks);
  const rotors = [];
  const towerMat = new T.MeshStandardMaterial({
    color: 0xccc9ba,
    metalness: 0.36,
    roughness: 0.45,
  });
  const turbinePole = new T.CylinderGeometry(0.51, 1.18, 55, 10);
  const bladeGeo = new T.BufferGeometry();
  const blade = [];
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094395;
    for (const [x, y] of [
      [-0.19, 0],
      [1, 3],
      [-0.43, 16],
      [-0.19, 0],
      [-0.43, 16],
      [-0.94, 4],
    ])
      blade.push(x * cos(a) - y * sin(a), y * cos(a) + x * sin(a), 0.024 * y);
  }
  bladeGeo.setAttribute("position", new T.Float32BufferAttribute(blade, 3));
  bladeGeo.computeVertexNormals();
  const rotorMat = new T.MeshStandardMaterial({
    color: 0xf8ebcf,
    side: T.DoubleSide,
  });
  for (let i = 0; i < (id >= 3 ? 0 : 7); i++) {
    const site = track.at(125 + id * 230 + i * 81);
    const pos = site.p
      .clone()
      .addScaledVector(site.r, (id === 1 ? -1 : 1) * (72 + 17 * sin(i * 4)));
    // Don't site the wind farm over a different leg of the circuit.
    if (
      track.frames.some(
        (f, n) => n % 7 === 0 && Math.hypot(f.p.x - pos.x, f.p.z - pos.z) < 45,
      )
    )
      continue;
    const pole = new T.Mesh(turbinePole, towerMat);
    pole.position.copy(pos);
    pole.position.y += 6.8 + id * 3.7;
    const rotor = new T.Mesh(bladeGeo, rotorMat);
    rotor.position.copy(pole.position);
    rotor.position.y += 27.5;
    rotor.rotation.y = Math.atan2(-site.r.x, -site.r.z) + 0.32;
    rotor.translateZ(0.58);
    const hub = new T.Mesh(new T.SphereGeometry(1.14, 10, 8), towerMat);
    hub.position.copy(rotor.position);
    rotors.push(rotor);
    scene.add(pole, rotor, hub);
  }
  const mark = new T.MeshBasicMaterial({
    side: T.DoubleSide,
    transparent: true,
    opacity: 0.77,
    depthWrite: false,
  });
  mark.forceSinglePass = true;
  // All chevrons share one draw and one braking point. Metres are
  // relative to the apex, including when a bend crosses the lap seam.
  const approach = new T.Vector3();
  mark.onBeforeCompile = (shader) => {
    shader.uniforms.approach = { value: approach };
    shader.vertexShader =
      "attribute float toApex; varying float metres;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nmetres=toApex;",
      );
    shader.fragmentShader =
      "uniform vec3 approach; varying float metres;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
        float ahead=approach.x-metres;
        float warning=smoothstep(approach.y+14.,approach.y+23.,metres);
        float brake=1.-smoothstep(approach.y-3.,approach.y+3.,metres);
        vec3 green=vec3(.063,.89,.61);
        vec3 heat=mix(vec3(1.,.47,.024),vec3(1.,.042,.008),brake);
        float zone=smoothstep(-5.,1.,metres)*approach.z;
        diffuseColor.rgb=mix(green,heat,zone*(1.-warning));
        diffuseColor.a*=smoothstep(-2.,6.,ahead)*(1.-smoothstep(78.,132.,ahead));
      `,
      );
  };
  const marks = [];
  for (const turn of track.turns) {
    const vertices = [],
      distances = [];
    for (let j = -90; j <= 26; j += 5) {
      const s = turn.s + j,
        x = turn.dir * (5.85 * Math.exp(-((j / 27) ** 2)) - 2.45);
      for (const side of [-1, 1]) {
        for (const [offset, width] of [
          [1, 0],
          [0, 0.92],
          [-0.56, 0.92],
          [1, 0],
          [-0.56, 0.92],
          [0.44, 0],
        ]) {
          distances.push(-j);
          vertices.push(
            ...track.point(s + offset, x + side * width, 0.086).toArray(),
          );
        }
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    geo.setAttribute("toApex", new T.Float32BufferAttribute(distances, 1));
    const mesh = new T.Mesh(geo, mark);
    scene.add(mesh);
    marks.push({ turn, mesh });
  }
  let onGround;
  function line(full, models, fleet) {
    onGround ??= groundView(full);
    const race = onGround();
    const aloft = full.track.groundAt(full.player.s) === null;
    clock.value = race.t;
    signals.value = startPhase(race.t);
    animateSites(race.t);
    clock.updateWeather?.(race.player, full.track.at(full.player.s), aloft);
    road.userData.lightRoad(race, models, fleet);
    rotors.forEach((r, j) => {
      r.rotation.z = j + race.t * (0.66 + 0.039 * j);
    });
    const next = !aloft && !race.player.finish && race.corner(race.player);
    const [leave, join] = track.bypass ?? [0, 0];
    const a = next && (next.s < leave - 20 || next.s > join) ? next : null;
    for (const { turn, mesh } of marks)
      mesh.visible =
        !!a && turn.s === a.s && a.distance < 139 && a.distance > -18;
    if (a)
      approach.set(
        a.distance,
        a.brakeDist,
        T.MathUtils.smoothstep(race.player.v - a.speed, 2, 5),
      );
  }

  // Wider ribbons enclose the banked course. Chunk culling keeps distant cliffs off the GPU.
  // Let the staging UI paint between batches on slower tablet CPUs.
  const terrain = cutProfile(track, spans[id]);
  const shoulders = terrain.profiles.map((profile, n) =>
    makeShoulder(track, n ? 1 : -1, profile, noise),
  );
  const swatches = new Map();
  let batchStart = performance.now();
  for (let first = 0; first < track.length; first += 84) {
    if (tablet && performance.now() - batchStart > 50) {
      await new Promise(requestAnimationFrame);
      batchStart = performance.now();
    }
    const end = Math.min(first + 84, track.length),
      meshes = new Map(),
      group = new T.Group();
    chunks.push({ first, group });
    scene.add(group);
    group.add(roadMesh(track, road, first, end));
    const rocks = batch(group, first);
    const crowd = crowdBatch(group, people);
    const span = spans[id][0] || [-200, -100];
    for (const [index, [a, b]] of spans[id].entries())
      if (first <= a && end > a) {
        const spanGroup = new T.Group();
        scene.add(spanGroup);
        chunks.push({ first: a, span: b - a, group: spanGroup });
        viaduct(
          spanGroup,
          track,
          a,
          b,
          id === 5
            ? [0xe7d8bb, 0x1086ac, 0xe25228, 0xe0e8e9][index]
            : [0xc03c1a, 0x996227, 0x4e656d, 0x4884b0][id],
        );
      }
    function quad(mat, a, b, c, d, uv = [0, 0, 1, 1], col = 0xffffff) {
      if (!meshes.has(mat))
        meshes.set(mat, { pos: [], uv: [], colors: [], index: [] });
      const data = meshes.get(mat);
      // Weld only continuous surfaces. UV charts and hard metal edges
      // remain independent, while neighbouring terrain shares normals.
      if (
        (mat === vault || mat === earth || mat === rimrock) &&
        uv.length === 4
      ) {
        const cache = (data.lookup ??= new Map());
        const index = (p, u, v) => {
          // Use an integer bucket, then compare all five quantized values.
          // Collisions must never weld a distinct face or UV seam.
          const x = Math.round(p.x * 4096),
            y = Math.round(p.y * 4096),
            z = Math.round(p.z * 4096),
            a = Math.round(u * 4096),
            b = Math.round(v * 4096);
          const key =
            Math.imul(x, 73856093) ^
            Math.imul(y, 19349663) ^
            Math.imul(z, 83492791) ^
            Math.imul(a, 48611) ^
            b;
          let j = cache.get(key);
          while (j !== undefined) {
            if (
              Math.round(data.pos[j * 3] * 4096) === x &&
              Math.round(data.pos[j * 3 + 1] * 4096) === y &&
              Math.round(data.pos[j * 3 + 2] * 4096) === z &&
              Math.round(data.uv[j * 2] * 4096) === a &&
              Math.round(data.uv[j * 2 + 1] * 4096) === b
            )
              return j;
            j = data.next?.get(j);
          }
          j = data.pos.length / 3;
          data.pos.push(p.x, p.y, p.z);
          data.uv.push(u, v);
          if (cache.has(key)) (data.next ??= new Map()).set(j, cache.get(key));
          cache.set(key, j);
          return j;
        };
        const [l, t, r, f] = uv;
        const A = index(a, l, t),
          B = index(b, r, t),
          C = index(c, r, f),
          D = index(d, l, f);
        data.index.push(A, B, C, A, C, D);
        return;
      }
      const k = data.pos.length / 3;
      let color;
      if (mat.vertexColors) {
        color = swatches.get(col);
        if (!color) {
          color = new T.Color(col);
          if (typeof col === "number") swatches.set(col, color);
        }
      }
      for (const v of [a, b, c, d]) {
        if (mat === strata && uv.length === 8) {
          const joints = (data.joints ??= new Map());
          if (!joints.has(v)) joints.set(v, []);
          joints.get(v).push(data.pos.length / 3);
        }
        data.pos.push(v.x, v.y, v.z);
        if (mat.vertexColors) data.colors.push(color.r, color.g, color.b);
      }
      const [l, t, r, f] = uv;
      if (uv.length === 8) data.uv.push(...uv);
      else data.uv.push(l, t, r, t, r, f, l, f);
      data.index.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
    const p = (z, x, y) => track.roadside(z, x, y);
    // Structural members share the static batch. The unused U range
    // selects rolled metal or wood grain, leaving cast surfaces untagged.
    const metalUV = [-10, 0, -10, 1],
      woodUV = [-11, 0, -11, 1];
    function slab(s, x, y, w, h, d, col, finish = metalUV, point = p) {
      const a = s - d / 2,
        b = s + d / 2,
        l = x - w / 2,
        r = x + w / 2;
      const corners = [
          point(a, l, y),
          point(a, r, y),
          point(b, r, y),
          point(b, l, y),
        ],
        top = [
          point(a, l, y + h),
          point(a, r, y + h),
          point(b, r, y + h),
          point(b, l, y + h),
        ];
      for (let j = 0; j < 4; j++) {
        const k = (j + 1) % 4;
        quad(plain, corners[j], corners[k], top[k], top[j], finish, col);
      }
      quad(plain, ...top, finish, col);
    }
    // Set the face just ahead of the folded backing. Reuse the static
    // scenery batch for the rim, steel stanchions and mounting feet.
    function chevron(s, center, dir, bottom, w, h, chart = direction) {
      const a = center - (dir * w) / 2,
        b = center + (dir * w) / 2;
      quad(
        arrows,
        p(s, a, bottom),
        p(s, b, bottom),
        p(s, b, bottom + h),
        p(s, a, bottom + h),
        chart,
      );
      slab(
        s + 0.083,
        center,
        bottom - 0.042,
        w + 0.084,
        h + 0.084,
        0.1,
        0x696862,
      );
      // Folded hems catch the sun. Rear struts bolt the panel to both posts.
      for (const y of [bottom - 0.038, bottom + h + 0.004])
        slab(s + 0.031, center, y, w + 0.091, 0.034, 0.104, 0xb7b4a6);
      for (const y of [0.21, 0.79])
        slab(
          s + 0.29,
          center,
          bottom + h * y,
          w * 0.76,
          0.086,
          0.062,
          0x645f55,
        );
      for (const sign of [-1, 1]) {
        const x = center + sign * w * 0.315;
        slab(s + 0.195, x, -0.28, 0.092, bottom + h + 0.12, 0.124, 0x888780);
        slab(s + 0.195, x, -0.12, 0.19, 0.31, 0.25, 0x504e49);
      }
    }
    // Keep the refinery vertical even on banked sections of the road.
    function vessel(s, x, r, h, stack) {
      const center = p(s, x, 0);
      const sides = stack ? 12 : 28;
      const at = (i, y, radius = r) => {
        const angle = (i * 2 * Math.PI) / sides;
        return new T.Vector3(
          center.x + cos(angle) * radius,
          center.y + y,
          center.z + sin(angle) * radius,
        );
      };
      function course(a, b, col, rad = r, gap = -1) {
        // The cylindrical chart closes at a whole number of panels and
        // continues through painted stripes, rings and the stack base.
        const repeat = Math.max(1, Math.round((2 * Math.PI * rad) / 8));
        for (let m = 0; m < sides; m++) {
          if (gap === m) continue;
          const u = (m * repeat) / sides + s * 0.051;
          const v = u + repeat / sides;
          quad(
            tank,
            at(m, a, rad),
            at(m, b, rad),
            at(m + 1, b, rad),
            at(m + 1, a, rad),
            [u, a / 8, u, b / 8, v, b / 8, v, a / 8],
            col,
          );
        }
      }
      let exitPanel = -1;
      course(-5, 1, 0x432c27);
      if (stack) {
        stacks.push(at(0, h + 0.12, 0));
        for (let i = 1; i < h; i += 3) {
          course(i, i + 3, i % 2 ? 0xa44934 : 0xdfdbca);
          course(i, i + 0.14, 0x422c22, r + 0.09);
        }
        course(h, h + 0.32, 0x2e2020, r + 0.1);
      } else {
        course(1, h - 3, 0xc5c3b5);
        course(h - 3, h - 1.5, 0xb64326);
        course(h - 1.5, h, 0xc5c3b5);
        // The plate seams are in the material. Spend the faces on an
        // actual climbing access stair, stringer, posts and safety rail.
        const front = track.at(s).p.clone().sub(center);
        const azimuth = Math.atan2(front.z, front.x);
        const steps = Math.ceil(h / 0.235);
        const panel = (i) =>
          ((azimuth + (Math.sign(x) * (i - steps * 0.5) * 0.346) / (r + 0.55)) *
            sides) /
          (2 * Math.PI);
        exitPanel = Math.floor((panel(steps) + sides) % sides);
        const point = (i, y, offset) => at(panel(i), y, r + offset);
        const member = (a, b, c, d, tint) =>
          quad(plain, a, b, c, d, metalUV, tint);
        for (let i = 0; i < steps; i++) {
          const floor = (h * (i + 1)) / steps;
          member(
            point(i, floor, 0.08),
            point(i + 1, floor, 0.08),
            point(i + 1, floor, 1),
            point(i, floor, 1),
            0x6f7170,
          );
          if (i % 4 !== 0) continue;
          const j = Math.min(i + 4, steps),
            a = (h * i) / steps,
            b = (h * j) / steps;
          for (const [y, w, tone] of [
            [-0.07, 0.24, 0x483733],
            [1, 0.078, 0xf3b343],
          ])
            member(
              point(i, a + y, 1),
              point(j, b + y, 1),
              point(j, b + y + w, 1),
              point(i, a + y + w, 1),
              tone,
            );
          member(
            point(i, a, 1),
            point(i + 0.19, a, 1),
            point(i + 0.19, a + 1, 1),
            point(i, a + 1, 1),
            0x574d41,
          );
        }
        member(
          point(steps, h, 1),
          point(steps + 0.2, h, 1),
          point(steps + 0.2, h + 1, 1),
          point(steps, h + 1, 1),
          0x574d41,
        );
        for (let m = 0; m < sides; m++)
          quad(
            plain,
            at(m, h),
            at(m + 1, h),
            at(m, h, 0),
            at(m, h, 0),
            undefined,
            0x433630,
          );
      }
      const top = stack ? h - 5 : h;
      course(top - 0.22, top, 0x332524, r + 0.45);
      course(top + 0.9, top + 1, 0xe29936, r + 0.42, exitPanel);
      for (let m = 0; m < sides; m++)
        quad(
          plain,
          at(m, top, r + 0.42),
          at(m + 0.09, top, r + 0.42),
          at(m + 0.09, top + 1, r + 0.42),
          at(m, top + 1, r + 0.42),
          undefined,
          0x36271a,
        );
      if (!stack) return;
      const toward = track.at(s).p.clone().sub(center).setY(0).normalize();
      const ladder = (u, v) =>
        center
          .clone()
          .addScaledVector(toward, r + 0.19)
          .add(new T.Vector3(-toward.z * u, v, toward.x * u));
      function rail(a, b, y, z) {
        quad(
          plain,
          ladder(a, y),
          ladder(b, y),
          ladder(b, z),
          ladder(a, z),
          undefined,
          0x3a2924,
        );
      }
      for (const d of [-0.37, 0.37]) rail(d - 0.055, d + 0.055, 0, top + 1);
      for (let y = 0.2; y < top; y += 0.49) rail(-0.37, 0.37, y, y + 0.06);
    }
    const furnish = engineering(track, terrain, {
      p,
      quad,
      slab,
      plain,
      light: tunnelLight,
      meshWire,
    });
    for (let i = first; i < end; i++) {
      const feature = track.at(i);
      if (feature.gap) continue;
      furnish(i, feature);
      const onSpan = spans[id].some(([a, b]) => i >= a && i < b);
      const { dirt, k, works } = track.at(i);
      const strip = (mat, l, r, y = 0, color = 0xffffff, scale = 8) =>
        quad(
          mat,
          p(i, l, y),
          p(i, r, y),
          p(i + 1, r, y),
          p(i + 1, l, y),
          [l / scale, i / scale, r / scale, (i + 1) / scale],
          color,
        );

      if (feature.deck || feature.ramp || feature.landing) {
        const accent = feature.landing
          ? 0x4effc3
          : feature.deck
            ? 0x418eaa
            : 0xff7021;
        for (const side of [-1, 1]) {
          const line = (s, y) => p(s, side * 8.98, y);
          strip(tunnelLight, side * 8.35, side * 8.45, 0.045, accent);
          if (
            (feature.ramp && i % 9 === 0) ||
            (feature.loop && (i - track.stunt.start) % 24 === 0)
          ) {
            for (const lane of feature.ramp ? [-5, 0, 5] : [-6, 6]) {
              quad(
                tunnelLight,
                p(i, lane + side * 1.18, 0.085),
                p(i + 1, lane + side * 1.18, 0.085),
                p(i + 2.13, lane, 0.085),
                p(i + 1.13, lane, 0.085),
                undefined,
                accent,
              );
            }
          }
          if (feature.deck) {
            quad(
              plain,
              line(i, -1.32),
              line(i, 0.94),
              line(i + 1, 0.94),
              line(i + 1, -1.32),
              undefined,
              i % 12 < 2 ? 0xbc5421 : 0x4b5457,
            );
            quad(
              tunnelLight,
              line(i, 0.94),
              line(i, 1.05),
              line(i + 1, 1.05),
              line(i + 1, 0.94),
              undefined,
              accent,
            );
            if (i % 4 === 0)
              slab(i, side * 9, -1.6, 0.48, 2.86, 0.31, 0x2c3339);
          }
        }
        if (feature.deck) {
          strip(plain, -9.1, 9.1, -0.91, 0x28303a);
          if ((i - track.stunt.start) % 12 === 0)
            quad(
              plain,
              p(i, -8.25, 0.03),
              p(i, 8.25, 0.03),
              p(i + 0.16, 8.25, 0.03),
              p(i + 0.16, -8.25, 0.03),
              metalUV,
              0x514f47,
            );
          if ((i - track.stunt.start) % 6 === 0)
            slab(i, 0, -1.6, 18.32, 0.56, 0.37, 0xd04c18);
          continue;
        }
      }
      if (works) {
        const side = Math.sign(works),
          wall = 9.3 * side - works,
          next = 9.3 * side - track.at(i + 1).works;
        const edge = (t, y, o = 0) => p(i + t, (t ? next : wall) + side * o, y);
        for (const [a, b, col] of [
          [0, 0.24, 0x393537],
          [0.24, 0.82, i % 4 < 2 ? 0xf2660f : 0xede2bf],
          [0.82, 0.91, 0x433938],
        ])
          quad(
            plain,
            edge(0, a),
            edge(1, a),
            edge(1, b),
            edge(0, b),
            undefined,
            col,
          );
        quad(
          plain,
          edge(0, 0.91),
          edge(1, 0.91),
          edge(1, 0.91, 0.51),
          edge(0, 0.91, 0.51),
          undefined,
          0x6a6765,
        );
        quad(
          plain,
          edge(0, 0.045, -0.31),
          edge(1, 0.045, -0.31),
          edge(1, 0.045, -0.47),
          edge(0, 0.045, -0.47),
          undefined,
          0xffb623,
        );
        if (i % 7 === 0) {
          slab(i, wall + side * 0.22, 0.9, 0.15, 0.64, 0.15, 0x272125);
          slab(i, wall + side * 0.22, 1.45, 0.23, 0.24, 0.24, 0xff8812);
        }
        if (i % 21 === 0 && Math.abs(works) > 0.5) {
          chevron(i, wall + side * 0.98, -side, 1.18, 1.76, 1.19);
        }
      }
      // Steel rail crossing. Use the common batch and its shadow pass;
      // keep all piers outside the guards, even on the widest section.
      if (i === crossings[id]) {
        const p = levelFrame(track, i).point;
        const piece = (s, x, y, w, h, d, col, finish) =>
          slab(s, x, y, w, h, d, col, finish, p);
        const rust = [0x713724, 0x83551f, 0x3f5259][id];
        const deck = 10.1;
        // Plate girders carry the rail sleepers across the live road.
        // Add both flanges and the soffit: piece() leaves its bottom open.
        const underside = (z, y, half, color) =>
          quad(
            plain,
            p(i + z - half, -41, y),
            p(i + z + half, -41, y),
            p(i + z + half, 41, y),
            p(i + z - half, 41, y),
            metalUV,
            color,
          );
        underside(0, deck, 2.55, 0x303037);
        piece(i, 0, deck, 82, 0.56, 5.1, 0x393335);
        for (const sign of [-1, 1]) {
          const z = i + sign * 2.38;
          // Galleries enclose the train turnaround at the abutments.
          const castWall = [0, 0, 1, 1],
            x = sign * 38.5;
          piece(i, x, 16.14, 19, 1.45, 8.8, 0x887968, castWall);
          piece(i, x, 17.58, 19.4, 0.38, 9.48, 0xb9aa97, castWall);
          piece(i, sign * 47, -21, 2, 37.2, 8.8, 0x766f61, castWall);
          for (const side of [-1, 1]) {
            piece(i + side * 3.55, x, -21, 19, 37.25, 1.44, 0x897c6f, castWall);
            for (let j = 0; j < 4; j++)
              piece(
                i + side * 4.24,
                sign * (29.85 + j * 5.62),
                -21,
                1.45,
                38.4,
                1.2,
                0xaea393,
                castWall,
              );
            piece(
              i + side * 2.58,
              sign * 29.32,
              15.08,
              0.9,
              0.51,
              0.44,
              0xe89b43,
            );
          }
          piece(z, 0, deck - 0.76, 82, 0.74, 0.19, rust);
          piece(z, 0, deck - 0.84, 82, 0.12, 0.62, 0x725e4c);
          underside(z - i, deck - 0.84, 0.31, 0x3b3637);
          for (let j = -13; j <= 13; j++) {
            piece(z, j * 3, deck - 0.75, 0.093, 0.71, 0.47, 0x62514b);
            if (j % 2 === 0)
              piece(i, j * 3, deck - 0.55, 0.24, 0.55, 4.62, 0x484042);
          }
          // Exposed utility run on the outside of each beam.
          piece(z + sign * 0.28, 0, deck - 0.31, 82, 0.126, 0.14, 0x938272);
          for (let j = -6; j <= 6; j++)
            piece(
              z + sign * 0.28,
              j * 6,
              deck - 0.38,
              0.16,
              0.28,
              0.25,
              0x393839,
            );
          for (const h of [0, 3.5]) piece(z, 0, deck + h, 82, 0.34, 0.42, rust);
          piece(i + sign * 0.83, 0, deck + 0.71, 82, 0.16, 0.153, 0x625751);
          for (let j = -10; j <= 10; j++) {
            const x = j * 4;
            piece(z, x, deck, 0.29, 3.59, 0.29, rust);
            if (j === 10) continue;
            const y = deck + (j % 2 ? 0 : 3.5),
              endY = deck + (j % 2 ? 3.5 : 0);
            const at = (t, h) => p(z + t, x + 4 * h, y + (endY - y) * h);
            const ends = [
              at(-0.134, 0),
              at(-0.134, 1),
              at(0.134, 1),
              at(0.134, 0),
            ];
            const top = ends.map((v) =>
              v.clone().add(new T.Vector3(0, 0.36, 0)),
            );
            for (let n = 0; n < 4; n++) {
              const m = (n + 1) % 4;
              if (n % 2 === 0)
                quad(plain, ends[n], ends[m], top[m], top[n], metalUV, rust);
            }
            quad(plain, ...ends, metalUV, 0x3a3030);
            quad(plain, ...top, metalUV, 0x805349);
            piece(z, x, deck + 3.33, 0.67, 0.59, 0.37, 0x55463d);
          }
          for (const d of [13, 29, 39]) {
            const pier = sign * d,
              cast = [0, 0, 1, 1];
            piece(i, pier, -18, 1.89, 26.12, 4.18, 0x958878, cast);
            piece(i, pier, deck - 1.98, 2.76, 0.78, 5.88, 0xb0a08b, cast);
            piece(i, pier, deck - 1.28, 2.91, 0.11, 5.96, 0x655c51, cast);
            for (const end of [-1, 1]) {
              piece(
                i + end * 2.38,
                pier,
                deck - 1.17,
                1.24,
                0.34,
                0.96,
                0x33383a,
              );
              piece(
                i + end * 2.38,
                pier,
                deck - 0.96,
                1.41,
                0.098,
                1.1,
                0x927f59,
              );
            }
            for (let level = 0.93; level < 8; level += 1.62)
              piece(i, pier, level, 1.91, 0.052, 4.22, 0x5e564f, cast);
          }
        }
        for (let n = -39; n < 40; n++)
          piece(i, n, deck + 0.52, 0.23, 0.19, 2.93, 0x43332a);
      }
      if (i >= track.length - 40 && i % 4 === 0) {
        for (let side of [-1, 1]) {
          const x = 2.35 * side;
          strip(plain, x - 1.43, x - 1.33, 0.027, 0xe9e3cc);
          strip(plain, x + 1.33, x + 1.43, 0.027, 0xe9e3cc);
          quad(
            plain,
            p(i, x - 1.43, 0.029),
            p(i, x + 1.43, 0.029),
            p(i + 0.135, x + 1.43, 0.029),
            p(i + 0.135, x - 1.43, 0.029),
            undefined,
            0xe9e3cc,
          );
        }
      }
      if (id === 2 && i > 110 && i % 610 < 72 && track.length - i > 90)
        gallery(i, p, slab, quad, plain, tunnelLight, earth, rocks);
      if (id === 4) cavern(i, p, quad, vault, tunnelLight, slab, rocks, plain);
      if (i < 2)
        for (let a = -9; a < 9; a++)
          strip(plain, a, a + 1, 0.019, (a + i) % 2 ? 0xe8e0c9 : 0x15191e);
      for (const side of [-1, 1]) {
        const x = side * 9.3;
        if (
          strata &&
          (i + (side > 0 ? 11 : 0)) % [31, 1, 26, 28, 24, 29][id] === 0
        ) {
          formBank(
            track,
            i,
            side,
            (...face) => quad(strata, ...face),
            alpine
              ? (s, mass, r) =>
                  snowCrags(
                    s,
                    side,
                    mass,
                    r,
                    rocks,
                    shoulders[side > 0 ? 1 : 0].ground,
                  )
              : null,
          );
        }
        if (!dirt) {
          const paint = i % 6 < 3 ? 0xb42619 : 0xd2c8b7;
          if (Math.abs(k) > 0.004 && !works) {
            // Sloping, serrated kerbs. The dark end face catches the low sun.
            const a = side * 8.32,
              b = side * 9.28;
            quad(
              plain,
              p(i, a, 0.018),
              p(i, b, 0.046),
              p(i + 1, b, 0.154),
              p(i + 1, a, 0.018),
              [10000 + i, 0, 10000 + i, 1, 10001 + i, 1, 10001 + i, 0],
              paint,
            );
            quad(
              plain,
              p(i + 1, a, 0.018),
              p(i + 1, b, 0.154),
              p(i + 1, b, 0.046),
              p(i + 1, a, 0.018),
              undefined,
              0x544947,
            );
          } else {
            // Concrete run-off and inset drainage channels on straights.
            strip(
              plain,
              side * 8.37,
              x,
              0.023,
              i % 6 === 0 ? 0x555454 : 0x746e65,
            );
            strip(plain, side * 8.83, side * 9.07, 0.028, 0x373337);
            strip(plain, side * 9.03, side * 9.064, 0.032, 0x999891);
            if (i % 8 === 0)
              for (let m = 0; m < 7; m++) {
                const z = i + m * 0.12;
                quad(
                  plain,
                  p(z, side * 8.83, 0.032),
                  p(z, side * 9.03, 0.032),
                  p(z + 0.052, side * 9.03, 0.032),
                  p(z + 0.052, side * 8.83, 0.032),
                  undefined,
                  0x14181b,
                );
              }
          }
        }
        const { bank, h, ground } = shoulders[side > 0 ? 1 : 0];
        if (strata && !alpine && !onSpan && (i + (side > 0 ? 8 : 0)) % 17 === 0)
          apron(track, i, side, bank, (...face) => quad(strata, ...face));
        if (!onSpan && (id === 5 || id === 3)) {
          // Loose shards must sit behind the face of a retained snow cut.
          const retained =
            id === 3 && terrain.profiles[side > 0 ? 1 : 0][i] > 0;
          if (
            strata &&
            !alpine &&
            !retained &&
            i < track.length - 96 &&
            i % 3 === 0
          )
            talus(id, i, side, bank, feature, (...face) =>
              quad(strata, ...face),
            );
          trees.place(i, side, bank, feature);
          if (i < track.length - 98)
            bankCover(id, i, side, bank, feature, leaves, quad, tablet);
          for (let n = 0; n < 6; n++)
            quad(
              earth,
              bank(i, n),
              bank(i, n + 1),
              bank(i + 1, n + 1),
              bank(i + 1, n),
              bankChart(i, side, n, 6),
            );
          if (i > 80 && i < track.length - 85) {
            if (id === 3) glacier(i, side, rocks, ground);
            else {
              coast(i, side, p, quad, plain, fronds, ground);
              if (i % 16 === 0 && noise(i + side * 112) > 0.52) {
                const base = ground(i, 17) - 1.62;
                rocks.add(
                  "granite",
                  i,
                  side * 17,
                  base,
                  noise(i) * 6,
                  2.5,
                  2.3,
                  2.1,
                );
              }
            }
          }
        } else if (!onSpan) {
          if (strata && i < track.length - 96 && i % 3 === 0)
            talus(id, i, side, bank, feature, (...face) =>
              quad(strata, ...face),
            );
          trees.place(i, side, bank, feature);
          if (i < track.length - 98)
            bankCover(id, i, side, bank, feature, leaves, quad, tablet);
          for (let j = 0; j < 8; j++)
            quad(
              earth,
              bank(i, j),
              bank(i, j + 1),
              bank(i + 1, j + 1),
              bank(i + 1, j),
              bankChart(i, side, j, 8),
            );

          const slope = (s, t) =>
            p(
              s,
              side * (24 + t * 29),
              h(s) -
                t * (36 + sin(s * 0.11) * 5) +
                sin(t * 3.14) * sin(s * 0.18) * 4,
            );
          for (let k = 0; k < 4; k++)
            quad(
              rimrock,
              slope(i, k / 4),
              slope(i, (k + 1) / 4),
              slope(i + 1, (k + 1) / 4),
              slope(i + 1, k / 4),
              [k * 0.6, i / 13, (k + 1) * 0.6, (i + 1) / 13],
            );
        } else {
          strip(plain, x, side * 10.83, -0.06, 0x24272a);
          if (i % 14 === 0 && side < 0)
            quad(
              plain,
              p(i, -9.4, 0.011),
              p(i, 9.4, 0.011),
              p(i + 0.156, 9.4, 0.011),
              p(i + 0.156, -9.4, 0.011),
              undefined,
              0x24272a,
            );
        }
        const wallColor = i % 16 < 8 ? (dirt ? 0xe79321 : 0x952b1b) : 0xbab5ab;
        const rail = hasRail(track, i);
        if (rail && i % 6 === 0) {
          // A folded splice plate bridges the overlap at a support. Keep
          // its return and the steel spacer attached to the same post.
          const plate = (z, o, y) => p(i + z, x + side * o, y);
          for (const [a, b] of [
            [
              [0.34, -0.038],
              [0.44, 0.052],
            ],
            [
              [0.44, 0.052],
              [0.51, -0.018],
            ],
            [
              [0.51, -0.018],
              [0.58, 0.06],
            ],
            [
              [0.58, 0.06],
              [0.686, -0.043],
            ],
          ]) {
            quad(
              plain,
              plate(-0.122, a[1], a[0]),
              plate(0.122, a[1], a[0]),
              plate(0.122, b[1], b[0]),
              plate(-0.122, b[1], b[0]),
              [i - 0.122, -a[0], i + 0.122, -b[0]],
              0x9e9d93,
            );
          }
          slab(i, x + side * 0.115, 0.432, 0.169, 0.147, 0.15, 0x403e39);
        }
        if (tablet) {
          // Give each fold a separate normal within the shared scenery batch.
          const section = rail
            ? [
                [0.29, 0.085],
                [0.34, 0, 0x45403e],
                [0.44, 0.083, 0x94958d],
                [0.51, 0.012, 0x575453],
                [0.58, 0.092, 0xc4bca9],
                [0.686, -0.01, 0x656464],
                [0.72, 0.115, 0xd2ccc2],
              ]
            : [
                [-0.12, 0],
                [0.103, 0, 0x373431],
                [0.303, 0.128, 0x817b73],
                [0.854, 0.186, wallColor],
                [0.903, 0.226, 0xd2cbbf],
                [0.903, 0.433, 0x878278],
              ];
          const vertex = (t, j) =>
            p(i + t, x + side * section[j][1], section[j][0]);
          const edge = !rail && i % 4 === 0 ? 0.038 : 0;
          for (let j = 1; j < section.length; j++) {
            quad(
              plain,
              vertex(edge, j - 1),
              vertex(1, j - 1),
              vertex(1, j),
              vertex(edge, j),
              // Negative V encodes rail height within the shared tablet batch.
              rail
                ? [i, -section[j - 1][0], i + 1, -section[j][0]]
                : [
                    10000 + i + edge,
                    3 + section[j - 1][0],
                    10001 + i,
                    3 + section[j][0],
                  ],
              section[j][2],
            );
            if (edge)
              quad(
                plain,
                vertex(0, j - 1),
                vertex(edge, j - 1),
                vertex(edge, j),
                vertex(0, j),
                undefined,
                0x332e2c,
              );
          }
          if (rail && i % 3 === 0)
            slab(i, x + side * 0.163, -0.18, 0.139, 0.998, 0.124, 0x474a4b);
          if (i % (rail ? 6 : 4) === 0) {
            const offset = rail ? -0.022 : 0.118;
            slab(
              i + 0.23,
              x + side * offset,
              0.503,
              0.079,
              0.192,
              0.152,
              0x242326,
            );
            quad(
              plain,
              p(i + 0.174, x + side * (offset - 0.041), 0.545),
              p(i + 0.286, x + side * (offset - 0.041), 0.545),
              p(i + 0.286, x + side * (offset - 0.041), 0.664),
              p(i + 0.174, x + side * (offset - 0.041), 0.664),
              undefined,
              side < 0 ? 0xff6036 : 0xffebac,
            );
          }
        } else if (rail) {
          // Rows of cat's eyes close to the driver give a steady visual beat at speed.
          if (i % 4 === 0 && !onSpan) {
            const sx = side * 9.32;
            quad(
              tunnelLight,
              p(i, sx, 0.51),
              p(i, sx - side * 0.095, 0.51),
              p(i, sx - side * 0.095, 0.71),
              p(i, sx, 0.71),
              undefined,
              dirt ? 0xff9941 : side < 0 ? 0xff5424 : 0xe1e5cb,
            );
          }

          // Folded steel beam, rolled lips, dark undersides and intermittent retroreflectors.
          const lip = (z, y, o) => p(i + z, x + side * o, y);
          const ribs = [
            [0.3, 0.09],
            [0.34, -0.015],
            [0.43, 0.086],
            [0.5, 0.011],
            [0.575, 0.095],
            [0.686, -0.02],
            [0.716, 0.095],
          ];
          for (let d = 1; d < ribs.length; d++) {
            const [h1, o1] = ribs[d - 1],
              [h2, o2] = ribs[d];
            quad(
              galvanized,
              lip(0, h1, o1),
              lip(1, h1, o1),
              lip(1, h2, o2),
              lip(0, h2, o2),
              [i, h1, i + 1, h2],
              [0, 0x49474a, 0x807e74, 0x4a4340, 0xb6ac96, 0x646567, 0xd4cfc0][
                d
              ],
            );
          }
          if (i % 3 === 0) {
            slab(i, x + side * 0.19, -0.13, 0.134, 0.93, 0.128, 0x564d43);
            slab(i, x, 0.39, 0.047, 0.106, 0.058, 0xbcae9b);
          }
          if (i % 9 === 0) {
            slab(i, x + side * 0.17, 0.73, 0.121, 0.59, 0.139, 0xdad6c6);
            slab(i, x + side * 0.17, 1.01, 0.132, 0.245, 0.151, 0x22221e);
            slab(i, x + side * 0.17, 1.06, 0.14, 0.131, 0.156, 0xffad26);
          }
        } else {
          // Bent catch fencing along the pit straight and the exposed
          // shoulders of the industrial circuits. Open spans retain the view.
          const pit = i < 116 || i >= track.length - 100;
          const fenceSection = Math.floor(i / 48);
          if (
            !onSpan &&
            !works &&
            !dirt &&
            (pit ||
              (id < 3 &&
                (fenceSection + side + id) % 4 === 0 &&
                abs(k) < 0.009))
          ) {
            const wirePoint = (s, h, o) => p(s, x + side * (0.357 + o), h);
            const section = [
              [0.9, 0],
              [2.52, 0],
              [2.93, -0.276],
            ];
            for (let j = 0; j < 2; j++) {
              const [a, q] = section[j],
                [b, r] = section[j + 1];
              quad(
                meshWire,
                wirePoint(i, a, q),
                wirePoint(i + 1, a, q),
                wirePoint(i + 1, b, r),
                wirePoint(i, b, r),
                [i, (a - 0.9) / 0.81, i + 1, (b - 0.9) / 0.81],
              );
              if (i % 4 === 0) {
                for (const dir of [-1, 1]) {
                  const l = dir * 0.04;
                  quad(
                    plain,
                    wirePoint(i - 0.047, a, q + l),
                    wirePoint(i + 0.047, a, q + l),
                    wirePoint(i + 0.047, b, r + l),
                    wirePoint(i - 0.047, b, r + l),
                    undefined,
                    0x4d5359,
                  );
                  quad(
                    plain,
                    wirePoint(i + l, a, q - 0.044),
                    wirePoint(i + l, a, q + 0.044),
                    wirePoint(i + l, b, r + 0.044),
                    wirePoint(i + l, b, r - 0.044),
                    undefined,
                    0x686967,
                  );
                }
              }
            }
            if (i % 4 === 0) {
              slab(i, x + side * 0.357, 0.9, 0.154, 0.175, 0.159, 0x34373a);
              slab(i, x + side * 0.357, 2.46, 0.108, 0.105, 0.141, 0x967053);
            }
          }
          // Cast barriers have a battered toe, a steep face and a bevel
          // catching the light. Recess the joint at each four-metre pour.
          const section = [
            [-0.2, 0],
            [0.095, 0, 0x373536],
            [0.304, 0.133, 0x77736a],
            [0.862, 0.187, wallColor],
            [0.903, 0.225, 0xccc3b6],
            [0.903, 0.438, 0x898175],
            [0.852, 0.48, 0x736d64],
            [-0.19, 0.48, 0x47433f],
          ];
          const post = (z, j, indent = 0) => {
            const [y, o] = section[j];
            return p(i + z, x + side * (o + indent), y);
          };
          const edge = i % 4 === 0 ? 0.029 : 0;
          for (let j = 1; j < section.length; j++) {
            quad(
              plain,
              post(edge, j - 1),
              post(1, j - 1),
              post(1, j),
              post(edge, j),
              [
                10000 + i + edge,
                3 + section[j - 1][0],
                10001 + i,
                3 + section[j][0],
              ],
              section[j][2],
            );
            if (edge) {
              quad(
                plain,
                post(0, j - 1),
                post(0.014, j - 1, 0.017),
                post(0.014, j, 0.017),
                post(0, j),
                undefined,
                0x37332e,
              );
              quad(
                plain,
                post(0.014, j - 1, 0.017),
                post(edge, j - 1),
                post(edge, j),
                post(0.014, j, 0.017),
                undefined,
                0x494441,
              );
            }
          }
          if (i % 4 === 0) {
            // Reflective marker on the chamfer, above the tyre scrub line.
            slab(
              i + 0.28,
              x + side * 0.139,
              0.536,
              0.066,
              0.189,
              0.144,
              0x252522,
            );
            quad(
              tunnelLight,
              p(i + 0.22, x + side * 0.104, 0.56),
              p(i + 0.34, x + side * 0.104, 0.56),
              p(i + 0.34, x + side * 0.104, 0.698),
              p(i + 0.22, x + side * 0.104, 0.698),
              undefined,
              side < 0 ? 0xde532f : 0xeae6c6,
            );
          }
          if (i % 5 === 0) {
            slab(i, x + side * 0.31, 0.78, 0.17, 0.44, 0.17, 0x24272a);
            slab(i, x + side * 0.31, 1.09, 0.19, 0.12, 0.19, 0xffba34);
          }
        }
        // Denser arrow banks on hairpins. Give gentler bends a wider
        // interval so the scenery remains readable through the turn.
        const marker = boards.get(i);
        if (marker?.side === side) {
          chevron(
            i,
            x + side * 1.16,
            1,
            1.29,
            2.03,
            1.04,
            markers[marker.distance],
          );
        }
        const severe = abs(k) > 0.012;
        if (
          i % (severe ? 12 : 18) === 0 &&
          ![i - 1, i, i + 1].some((s) => boards.get(s)?.side === side) &&
          Math.abs(k) > 0.006 &&
          k * side < 0
        ) {
          const w = severe ? 2.54 : 2.19;
          chevron(
            i,
            x + side * (w * 0.5 + 0.12),
            Math.sign(k),
            1.23 + 0.16 * noise(i),
            w,
            w * 0.5,
          );
        }
        if (!rail && i % 48 === 0) {
          const z = i + 1;
          const a = x - 0.05 * side;
          quad(
            arrows,
            p(z + (side < 0 ? 0 : 7), a, 0.09),
            p(z + (side < 0 ? 7 : 0), a, 0.09),
            p(z + (side < 0 ? 7 : 0), a, 0.83),
            p(z + (side < 0 ? 0 : 7), a, 0.83),
            banners[(i / 48) % 3],
          );
        }
        const j = i + (side < 0 ? 371 : 0);
        const station = id === 1 ? millStation(i, side) : 0;
        // Course furniture doubles as close-range speed references.
        if (!dirt && i % (tablet ? 6 : 12) === 0) {
          for (const lane of [4.23, 7.96]) {
            slab(
              i,
              lane * side * (1 - abs(works) / 18.6) - works * 0.5,
              tablet ? 0.023 : 0.016,
              tablet ? 0.104 : 0.05,
              tablet ? 0.02 : 0.012,
              tablet ? 0.215 : 0.05,
              tablet ? 0xffdf99 : 0xc9c3b2,
            );
          }
        }
        if (
          !dirt &&
          i % 3 === 0 &&
          Math.abs(track.at(i + 38).k) > 0.013 &&
          Math.abs(k) < 0.008
        ) {
          const a = side * 8.07,
            b = side * 7.44;
          for (const offset of [0, 0.26]) {
            const z = i + offset;
            quad(
              plain,
              p(z, a, 0.016),
              p(z + 0.35, b, 0.016),
              p(z + 0.46, b, 0.016),
              p(z + 0.11, a, 0.016),
              undefined,
              0xc6b27c,
            );
          }
        }
        if (!rail && i % 24 === 0) {
          const stand = side * 9.72;
          slab(i, stand, 0.14, 0.19, 3.4, 0.195, 0x37383a);
          slab(
            i,
            stand,
            2.73,
            0.224,
            0.48,
            0.25,
            id === 2 ? 0x80daff : 0xff450e,
          );
          slab(i, stand, 3.22, 0.232, 0.18, 0.27, 0xffe6a1);
        }
        if (id === 4 && track.at(i).cave && i % 8 === 0) {
          rocks.add(
            "crag",
            i,
            side * 20,
            -4,
            -side * 1.55,
            2.4,
            3 + noise(j) * 1.86,
            2.5,
          );
        }
        if (id === 5 && i >= 88 && track.length - i >= 86) continue;
        if (id === 3 && i >= 88 && track.length - i >= 86) continue;
        if ((abs(i - span[0]) < 11 || abs(i - span[1]) < 11) && i % 6 === 0)
          rocks.add("crag", i, side * 23, -18, -side * 1.6, 2.65, 4.21, 2.7);
        if (onSpan) {
          if (i % 16 === 0)
            rocks.add(
              "bluff",
              i,
              side * (50 + noise(j) * 18),
              -34,
              -side * 1.49,
              4,
              5.8 + noise(j) * 4,
              4,
            );
          continue;
        }
        if (i < 88 || track.length - i < 86) {
          const station = gridBay(i, track.length);
          if (station >= 0) {
            if (side < 0) {
              grandstand(i, station, id, {
                p,
                quad,
                slab,
                plain,
                pitWall,
                light: tunnelLight,
                crowd,
                compact: tablet,
              });
              continue;
            }
            const face = (v, y) => p(i + v, side * 13.76, y);
            const bay = station + 16;
            const u = (bay % 4) / 4,
              v = 1 - Math.floor(bay / 4) / 8;
            // Recess the service bays behind the shutters. The canopy,
            // tool carts and wheels share the existing pit material batches.
            const open = bay % 3 === 1;
            const lift = open ? 2.97 : 0;
            if (!open) slab(i, side * 16.3, -2.3, 4.83, 10.68, 12.01, 0x292933);
            else {
              const box = (z, x, y, w, h, d, col) =>
                slab(i + z, side * x, y, w, h, d, col);
              box(0, 18.61, -0.48, 0.27, 8.91, 11.99, 0x252c31);
              box(0, 16.18, -0.33, 4.75, 0.47, 11.99, 0x64676b);
              box(0, 16.18, 4.86, 4.75, 3.53, 11.99, 0x272934);
              for (const edge of [-1, 1]) {
                box(edge * 5.86, 16.1, -0.11, 4.81, 5.23, 0.24, 0x35393b);
                const at = (z, x, y) => p(i + z, side * x, y);
                for (const h of [1.82, 2.08]) {
                  box(edge * 2.84, 18.41, h, 0.17, 0.11, 5.49, trimColor);
                }
                quad(
                  tunnelLight,
                  at(edge * 2.9 - 0.064, 14.36, 4.82),
                  at(edge * 2.9 + 0.064, 14.36, 4.82),
                  at(edge * 2.9 + 0.064, 17.97, 4.82),
                  at(edge * 2.9 - 0.064, 17.97, 4.82),
                  undefined,
                  0xffe4be,
                );
                const cart = edge * 3.63;
                box(
                  cart,
                  15.24,
                  0.22,
                  0.74,
                  1.32,
                  1.59,
                  bay % 2 ? 0x93311a : 0x27496c,
                );
                box(cart, 15.24, 1.54, 0.8, 0.086, 1.66, 0x7c827e);
                for (let k = 0; k < 5; k++)
                  box(
                    cart,
                    14.85,
                    0.45 + 0.226 * k,
                    0.07,
                    0.05,
                    1.39,
                    0x33363c,
                  );
                box(cart, 16.72, 0.15, 0.91, 2.66, 1.81, 0x2f343b);
              }
              // Stack of slicks with a stepped sidewall and an open hub.
              const tyre = (j, r, h) =>
                p(
                  i - 1.53 + r * cos((j * Math.PI) / 6),
                  side * (14.62 + r * sin((j * Math.PI) / 6)),
                  h,
                );
              const section = [
                [0.392, 0],
                [0.446, 0.049],
                [0.446, 0.234],
                [0.391, 0.284],
                [0.23, 0.284],
                [0.23, 0],
              ];
              for (let k = 0; k < 4; k++)
                for (let j = 0; j < 12; j++) {
                  const ring = (m, t) =>
                    tyre(
                      j + t,
                      section[m][0],
                      0.141 + 0.284 * k + section[m][1],
                    );
                  for (let m = 1; m < section.length; m++)
                    quad(
                      plain,
                      ring(m - 1, 0),
                      ring(m - 1, 1),
                      ring(m, 1),
                      ring(m, 0),
                      undefined,
                      [0, 0x101114, 0x232527, 0x313237, 0x191c21, 0x090a0c][m],
                    );
                }
            }
            // Deep lintel, guide rails and the shutter bottom seal.
            for (const z of [-5.63, 5.63])
              slab(i + z, side * 13.56, 0, 0.47, 5.09, 0.2, 0x4e535a);
            slab(i, side * 13.6, 0.12 + lift, 0.39, 0.128, 11.21, 0x1b2124);
            slab(i, side * 13.26, 4.86, 1.23, 0.25, 11.54, 0x292e36);
            for (const dz of [-3.06, 3.06]) {
              const lamp = (z, x) => p(i + dz + z, side * x, 4.827);
              quad(
                tunnelLight,
                lamp(-1.84, 12.83),
                lamp(1.84, 12.83),
                lamp(1.84, 13.1),
                lamp(-1.84, 13.1),
                undefined,
                0xffe8cb,
              );
            }
            quad(
              pitWall,
              face(-5.83 * side, 0.16 + lift),
              face(5.83 * side, 0.16 + lift),
              face(5.83 * side, 5.02),
              face(-5.83 * side, 5.02),
              [u + 0.249, v - 0.124 + lift * 0.0253, u + 0.001, v - 0.001],
            );
            if (sites?.concrete) {
              quad(
                sites.concrete,
                face(-6, 5.1),
                face(6, 5.1),
                face(6, 8.82),
                face(-6, 8.82),
                [0, 0, 3, 1],
              );
            }
            slab(i, side * 13.6, 5.14, 0.64, 0.41, 12, trimColor);
            for (let k = 0; k < 5; k++) {
              const z = i - 4.8 + 2.4 * k;
              const windowPoint = (offset, y) => p(z + offset, side * 13.63, y);
              quad(
                glazing,
                windowPoint(-1.09, 5.78),
                windowPoint(1.09, 5.78),
                windowPoint(1.09, 7.36),
                windowPoint(-1.09, 7.36),
                [k, bay + 2, k + 1, bay + 3],
              );
              slab(z, side * 13.53, 5.71, 0.34, 0.085, 2.35, 0x74716d);
              slab(z, side * 13.56, 5.78, 0.065, 1.58, 0.052, 0x242931);
              slab(z, side * 13.56, 6.97, 0.065, 0.04, 2.24, 0x23282f);
              slab(
                i - 4.8 + 2.4 * k,
                side * 13.84,
                5.73,
                0.23,
                1.77,
                2.25,
                k % 2 ? 0x283a4e : 0x344d5b,
              );
              slab(
                i - 4.8 + 2.4 * k,
                side * 13.64,
                7.41,
                0.17,
                0.082,
                2.2,
                0xffd082,
              );
            }
            slab(i, side * 13.2, 8.18, 1.66, 0.32, 12, 0x141e28);
            slab(i + 5.77, side * 13.01, 0, 0.77, 9.45, 0.37, 0x35383f);
            slab(i, side * 11.5, 2.51, 0.086, 0.068, 12, 0x6e6a64);
            slab(i, side * 11.5, 3.08, 0.086, 0.068, 12, 0x413d38);
            for (let j = -6; j < 6; j += 3) {
              slab(i + j, side * 11.52, 0.0, 0.094, 3.24, 0.095, 0x30343a);
              const link = (z, y) => p(i + j + z, side * 11.51, y);
              quad(
                screen,
                link(0, 0.22),
                link(3, 0.22),
                link(3, 3.08),
                link(0, 3.08),
                [0, 0, 7, 6],
              );
            }
            slab(i, side * 18.8, 1, 0.32, 9, 0.33, 0x3c393a);
            slab(i, side * 15, 9.3, 9, 0.29, 11.98, 0x2c323a);
            slab(i, side * 10.5, 8.95, 0.19, 0.38, 11.98, trimColor);
            // Exposed cantilevers and a deep aluminium drip edge.
            for (const z of [-5.66, -2.82, 0, 2.82, 5.66]) {
              const brace = (x, y) => p(i + z, side * x, y);
              quad(
                plain,
                brace(13.52, 7.68),
                brace(10.68, 9.04),
                brace(10.68, 9.25),
                brace(13.52, 8.14),
                undefined,
                0x4a5055,
              );
              slab(i + z, side * 12.04, 9.13, 3.04, 0.15, 0.14, 0x64696e);
            }
            slab(i, side * 10.44, 9.33, 0.19, 0.085, 11.99, 0x949b9f);
            for (let n = -3; n <= 3; n++)
              slab(
                i + n * 1.41,
                side * 10.71,
                8.69,
                0.44,
                0.28,
                0.92,
                0xffedb3,
              );
          }
        } else if (id === 0 && i % 37 === 0 && i > 144 && abs(k) < 0.009) {
          const tx = side * 14;
          slab(i, tx, -2, 0.231, 12, 0.23, 0x4e2b15, woodUV);
          for (const y of [6.8, 8.88]) {
            slab(i, tx, y, 3.46, 0.18, 0.24, 0x483125, woodUV);
            for (const f of [-1, 1]) {
              const x = tx + 1.44 * f;
              slab(i, x, y + 0.1, 0.245, 0.36, 0.245, 0x242c33);
              const link = (t) =>
                p(i + 37 * t, x, y + 0.4 - Math.sin(t * Math.PI) * 1.62);
              if (
                abs(track.at(i + 37).k) < 0.009 &&
                !(i + 37 >= span[0] && i + 37 < span[1])
              )
                for (let j = 0; j < 8; j++) {
                  const l = link(j / 8),
                    r = link((j + 1) / 8);
                  quad(
                    plain,
                    l,
                    r,
                    r.clone().add(new T.Vector3(0, 0.052, 0)),
                    l.clone().add(new T.Vector3(0, 0.052, 0)),
                    undefined,
                    0x241e19,
                  );
                }
            }
          }
        }
        if (i > 92 && i < track.length - 92 && !track.at(i).cave) {
          // Basins with a modelled floor need no shelf hanging above it.
          if (i % 9 === 0 && (id === 3 || id === 5)) {
            const far = (t, x) =>
              p(t, side * x, -14 + sin(t * 0.069) * 4 + cos(t * 0.039) * 3);
            quad(
              rimrock,
              p(i, side * 28, -24),
              p(i + 9, side * 28, -24),
              far(i + 9, 74),
              far(i, 74),
              [0, 0, 1, 3],
            );
          }
          if (id === 4 && j % 19 === 0 && side * k < 0.006) {
            const size = 1.9 + noise(j + 5) * 1.48;
            rocks.add(
              noise(j) > 0.5 ? "bluff" : "crag",
              i,
              side * (21 + size * 1.32),
              -3.2,
              -side * 1.53 + noise(j + 3) * 0.4,
              size,
              size * (0.97 + noise(j + 8) * 0.66),
              size,
            );
          }
          if (j % 8 === 0 && (id !== 1 || (station > 13 && station < 54))) {
            const size = 0.52 + noise(j - 2) * 1.24;
            rocks.add(
              "granite",
              i,
              side * (12.6 + noise(j) * 8),
              ground(i, 12.6 + noise(j) * 8) - size * 0.79,
              noise(j + 1) * 6.28,
              size,
              size * 1.27,
              size,
            );
          }
          if (
            id < 3 &&
            id !== 1 &&
            j % 24 === 0 &&
            k * side < 0.009 &&
            (side < 0 || Math.sin(i * 0.036) > -0.29)
          ) {
            const factor = 1.16 + noise(j + 4) * 1.05;
            const key = noise(j + 85) > 0.55 ? "crag" : "bluff";
            const x = side * (11.52 + factor * 4 + noise(j - 2) * 4.1);
            rocks.add(
              key,
              i,
              x,
              -2.22,
              -side * 1.57 + (noise(j) - 0.5) * 0.37,
              factor,
              factor *
                ((id === 0 && key === "crag" ? 0.56 : 0.88) + noise(j) * 0.96),
              factor,
            );
            if (noise(j) > (textures.range ? 0.77 : 0.57))
              rocks.add(
                "crag",
                i + 7,
                side * 25,
                -4.8,
                -side * 1.48,
                3.83,
                3.7 + noise(j) * 3.21,
                3.16,
              );
          }
          if (
            id < 3 &&
            id !== 1 &&
            j % 91 === 0 &&
            k * side < 0.003 &&
            noise(j + 7) > 0.45
          )
            rocks.add(
              "bluff",
              i,
              side * 63,
              -10,
              -side * 1.58,
              5,
              6.6 + noise(j + 11) * 3,
              6,
            );
        }
        if (id === 1 && station === 29)
          vessel(i, side * 21, 6 + noise(j), 11 + noise(j + 1) * 7, false);
        if (id === 1 && station === 46 && noise(j + 7) > 0.21)
          vessel(i, side * 17, 1.33, 25, true);
        if (
          !dirt &&
          i % 8 === 0 &&
          (i < 144 || track.length - i < 170 || id === 1)
        ) {
          slab(i, side * 9.68, 0.82, 0.101, 2.55, 0.101, 0x1d2024);
          for (let k = 0; k < 5; k++) wallLine(k);
          function wallLine(k) {
            const y = 1.12 + k * 0.55;
            quad(
              plain,
              p(i, side * 9.65, y),
              p(i + 8, side * 9.65, y),
              p(i + 8, side * 9.65, y + 0.036),
              p(i, side * 9.65, y + 0.036),
              undefined,
              0x343637,
            );
          }
        }
        if (
          (!rail && j % 32 === 0) ||
          (i % 9 === 0 && (i < 65 || track.length - i < 76))
        ) {
          const a = side * 10.4;
          slab(i, a, -0.3, 0.081, 5.1, 0.081, 0x292b2c);
          for (let step = 0; step < 4; step++) {
            let t = step / 4,
              b = t + 0.25;
            const edge = (v) => a + side * (0.75 + 0.19 * sin(v * 4 + i));
            quad(
              plain,
              p(i, a, 2 + 2.8 * t),
              p(i - 0.44, edge(t), 2 + 2.8 * t),
              p(i - 0.44, edge(b), 2 + 2.8 * b),
              p(i, a, 2 + 2.8 * b),
              undefined,
              step % 2 ? 0x101218 : 0xee4521,
            );
          }
        }
      }
      // A single frame across the full road width keeps couplings aligned
      // even in a banked corner. The rack shares the existing metalwork batch.
      if (id === 1 && i % 180 === 0 && i > 0 && !feature.deck) {
        const beam = 0x473d36;
        for (const side of [-1, 1]) {
          const x = side * 10.44;
          for (const depth of [-1.32, 1.32]) {
            slab(i + depth, x, -1.24, 0.36, 10.94, 0.38, beam);
            slab(i + depth, x, -0.3, 0.75, 1.56, 0.81, 0x887f72);
            slab(i + depth, x, 1.23, 0.41, 0.59, 0.45, 0xe7a338);
          }
          for (const y of [3.8, 7.25, 8.43, 9.38])
            slab(i, x, y, 0.27, 0.21, 3.01, beam);
        }
        for (const depth of [-1.32, 1.32]) {
          for (const y of [7.24, 8.43])
            slab(i + depth, 0, y, 21.14, 0.21, 0.26, beam);
          for (let j = -10; j <= 10; j += 2) {
            slab(i + depth, j, 7.44, 0.12, 1.01, 0.15, 0x766456);
            if (j === 10) break;
            const h = j % 4 === 0 ? 7.44 : 8.43;
            const q = (x, y) => p(i + depth - 0.05, x, y);
            quad(
              plain,
              q(j, h),
              q(j + 0.18, h),
              q(j + 2, 15.87 - h),
              q(j + 1.82, 15.87 - h),
              undefined,
              0x857367,
            );
          }
        }
        for (const [z, r, color] of [
          [-0.66, 0.34, 0xbe502a],
          [0.09, 0.25, 0x948572],
          [0.73, 0.3, 0x716050],
        ]) {
          // Use the same cross section along a pipe, independent of bends.
          const tube = (l, u, radius, col) => {
            const point = (x, j) =>
              p(
                i + z + cos((j * PI) / 5) * radius,
                x,
                7.56 + r + sin((j * PI) / 5) * radius,
              );
            for (let j = 0; j < 10; j++)
              quad(
                plain,
                point(l, j),
                point(u, j),
                point(u, j + 1),
                point(l, j + 1),
                undefined,
                col,
              );
          };
          tube(-11.47, 11.47, r, color);
          // Quarter bends return each main into the ground outside the rail.
          for (const side of [-1, 1]) {
            const elbow = (k, j) => {
              const a = (Math.min(k, 4) * PI) / 8;
              const radial = 0.81 + r * sin((j * PI) / 5);
              return p(
                i + z + r * cos((j * PI) / 5),
                side * (11.47 + radial * sin(a)),
                k === 5 ? -1.3 : 6.75 + r + radial * cos(a),
              );
            };
            for (let k = 0; k < 5; k++)
              for (let j = 0; j < 10; j++)
                quad(
                  plain,
                  elbow(k, j),
                  elbow(k + 1, j),
                  elbow(k + 1, j + 1),
                  elbow(k, j + 1),
                  undefined,
                  color,
                );
          }
          for (const x of [-10, -5, 0, 5, 10])
            tube(x - 0.086, x + 0.086, r + 0.065, 0x3a3a3b);
        }
        slab(i, 0, 8.56, 21.22, 0.12, 2.88, 0x584c41);
        for (const y of [9, 9.5])
          slab(i - 1.31, 0, y, 21, 0.057, 0.058, 0xd89634);
        for (let n = -10; n <= 10; n += 2)
          slab(i - 1.31, n, 8.65, 0.061, 0.91, 0.062, 0xca8333);
        for (const x of [-7, -3, 3, 7])
          slab(i, x, 7.11, 1.26, 0.09, 0.42, 0xffe7b2);
      }
      // Transmission lines over the canyon, steam mains in the mill and snow fences on the ridge.
      if (
        !onSpan &&
        i > 92 &&
        i < track.length - 115 &&
        i % 184 === 88 &&
        id < 3 &&
        (id !== 2 || i % 610 > 124)
      ) {
        const beam = (x, y, w, h, d, color) => slab(i, x, y, w, h, d, color);
        if (id === 1) {
          for (const side of [-1, 1]) {
            beam(side * 10.1, -1, 0.46, 10.2, 0.58, 0x373637);
            beam(side * 10.1, 3.4, 0.49, 1.6, 0.61, 0xc8a249);
          }
          for (const h of [6.4, 8.1]) {
            beam(0, h, 21, 0.32, 0.64, 0x443d3a);
            beam(0, h + 0.32, 21, 0.12, 0.67, 0x978576);
          }
          for (let n = -10; n <= 10; n += 2)
            beam(n, 6.8, 0.15, 1.38, 0.17, 0x645748);
          for (let n = -10; n < 10; n += 2)
            quad(
              plain,
              p(i - 0.28, n, 6.8),
              p(i - 0.28, n + 0.19, 6.8),
              p(i - 0.28, n + 2.1, 8.1),
              p(i - 0.28, n + 1.91, 8.1),
              undefined,
              0x534a49,
            );
          beam(0, 7, 21, 0.64, 0.44, 0x974326);
        } else if (!id) {
          for (const side of [-1, 1]) {
            beam(12 * side, -3, 0.27, 15, 0.33, 0x4a392d);
            beam(12 * side, 11.6, 1, 0.25, 3, 0x312f30);
          }
          for (const z of [-1, 0, 1]) {
            const wire = (t, d) =>
              p(i + z, (t - 0.5) * 24, 11.9 - 2.6 * sin(t * Math.PI) + d);
            for (let n = 0; n < 12; n++)
              quad(
                plain,
                wire(n / 12, 0),
                wire(n / 12, 0.06),
                wire((n + 1) / 12, 0.06),
                wire((n + 1) / 12, 0),
                undefined,
                0x131419,
              );
          }
        } else {
          for (let n = 0; n < 32; n += 4) {
            slab(i + n, -10.7, -0.7, 0.16, 4.2, 0.17, 0x685144);
            for (let j = 0; j < 6; j++)
              slab(
                i + n + 2,
                -10.7,
                1 + j * 0.4,
                0.085,
                0.27,
                4.05,
                j === 5 ? 0xa02d19 : 0x897569,
              );
          }
        }
      }
      // Keep overhead gantries out of the full takeoff and landing envelope.
      const gate =
        id === 4
          ? echoGate(i)
          : id === 0 && i < 840
            ? i === 480
            : i % 560 === 0;
      if (i === 0 || (gate && track.length - i > 160)) {
        for (const s of [-1, 1]) {
          // Twin uprights on bolted concrete plinths.
          slab(i, s * 9.47, -0.34, 1.04, 1.72, 1.52, 0x797975);
          slab(i, s * 9.47, 1.38, 0.88, 0.16, 1.37, 0x373939);
          for (const z of [-0.37, 0.37]) {
            slab(i + z, s * 9.47, 1.54, 0.59, 6.25, 0.23, 0x35383c);
            for (const o of [-0.29, 0.29])
              slab(i + z, s * 9.47 + o, 1.54, 0.081, 6.24, 0.34, 0x626769);
          }
          for (let j = 0; j < 6; j++)
            slab(
              i - 0.54,
              s * 8.56,
              5.78 + j * 0.296,
              0.87,
              0.068,
              0.22,
              0x747b7c,
            );
          slab(i, s * 9.47, 2.1, 0.63, 2.35, 0.98, 0xe7470e);
        }
        if (i === 0) {
          // Bolted top walkway and cable railing, on the far face of
          // the beam. All hard parts join the existing fixture batch.
          for (const h of [7.74, 8.38])
            slab(i + 0.52, 0, h, 19.58, 0.053, 0.071, 0x515864);
          for (let j = -6; j <= 6; j++)
            slab(i + 0.52, 1.58 * j, 7.62, 0.069, 0.79, 0.064, 0x494e57);
          for (const side of [-1, 1]) {
            slab(i - 0.42, side * 9.45, 7.61, 0.23, 0.37, 0.26, 0x2a3036);
            slab(i - 0.42, side * 9.45, 7.98, 0.19, 0.21, 0.22, trimColor);
          }
        }
        slab(i, 0, 5.62, 19.8, 2, 1, 0x15191e);
        for (const h of [5.55, 7.6]) slab(i, 0, h, 20.1, 0.11, 1.37, 0x717473);
        for (const sign of [-1, 1])
          slab(i - 0.55, sign * 8.02, 5.62, 0.086, 2, 0.15, 0x515454);
        quad(
          i === 0 ? panels[1] : arrows,
          p(i - 0.54, -8, 5.69),
          p(i - 0.54, 8, 5.69),
          p(i - 0.54, 8, 7.55),
          p(i - 0.54, -8, 7.55),
          i === 0 ? undefined : banners[i % 3],
        );
        for (let j = -3; j <= 3; j++) {
          const x = j * 2.5;
          slab(i - 0.38, x, 5.29, 1.92, 0.26, 0.56, 0x323437);
          slab(i - 0.68, x, 5.51, 1.95, 0.052, 0.34, 0x54565b);
          for (let k = -2; k <= 2; k++) {
            const l = x + k * 0.35;
            quad(
              tunnelLight,
              p(i - 0.67, l - 0.148, 5.342),
              p(i - 0.67, l + 0.148, 5.342),
              p(i - 0.67, l + 0.148, 5.483),
              p(i - 0.67, l - 0.148, 5.483),
              undefined,
              0xffe2b1,
            );
          }
        }
      }
    }
    trees.finish(group);
    if (id !== 3 && !tablet)
      verge(track, group, first, end, leaves, quad, slab, !!grove, plain);
    // Shorter vegetation batches avoid submitting a whole bend of needles
    // and ground cover when only its nearest few metres enter the frustum.
    for (let s = first; s < end; s += 42) {
      const before = group.children.length;
      const to = Math.min(s + 42, end);
      stand?.(group, s, to, shoulders);
      grass?.(group, s, to, shoulders);
      for (let i = before; i < group.children.length; i++)
        group.children[i].userData.center = (s + to) * 0.5 - first;
    }
    sites?.chunk(group, first, end, quad, glazing, shoulders);
    crowd.finish();
    rocks.finish((a, b, c, d) => quad(rimrock, a, b, c, d, [0, 0, 0, 0]));
    for (const [material, data] of meshes) {
      const original = data.index;
      if (!tablet && id === 3 && data.joints) {
        if (textures.firn) shadeIce(data);
        splitIce(data);
        // Only the near mesh receives the finer wind-cut silhouette.
        splitIce(data, true);
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(data.pos, 3));
      geo.setAttribute("uv", new T.Float32BufferAttribute(data.uv, 2));
      if (data.colors.length)
        geo.setAttribute("color", new T.Float32BufferAttribute(data.colors, 3));
      geo.setIndex(data.index);
      geo.computeVertexNormals();
      if (material === tank && tank !== plain) roundShells(geo);
      if (data.joints)
        weatherEdges(geo.attributes.normal, data.joints, id === 3);
      const mesh = new T.Mesh(geo, material);
      // Let the opaque car and road fill the depth buffer before shading
      // multi-layer stone. Explicit ordering also applies in the probe.
      if (original !== data.index) {
        // The distant ice and cubemap use the unsplit silhouette.
        // Both index buffers address the same point and normal arrays.
        const far = new T.BufferGeometry();
        for (const [key, attribute] of Object.entries(geo.attributes))
          far.setAttribute(key, attribute);
        far.setIndex(original);
        geo.computeBoundingBox();
        mesh.userData.lod = { near: geo, far };
      }
      if (material === strata) mesh.renderOrder = 1;
      if (material === earth) mesh.renderOrder = 2;
      if (material === rimrock) mesh.renderOrder = 3;
      if (material === meshWire || (material === leaves && tablet))
        mesh.userData.skipProbe = true;
      if (material === leaves && tablet) mesh.name = "bank-cover";
      if (material === earth) mesh.name = "cut-bank";
      mesh.userData.trackStrip =
        material === plain ||
        material === strata ||
        material === earth ||
        material === rimrock ||
        material === galvanized ||
        material === tank ||
        material === leaves;
      if (material === strata) {
        mesh.name = "strata";
        mesh.userData.skipProbe = tablet;
      }
      mesh.receiveShadow = material !== meshWire;
      mesh.castShadow =
        material === strata ||
        material === plain ||
        material === tank ||
        material === leaves ||
        material === fronds ||
        material === vault;
      group.add(mesh);
    }
    group.updateMatrixWorld(true);
    group.traverse((o) => {
      o.matrixAutoUpdate = o.matrixWorldAutoUpdate = false;
    });
  }
  steam(scene, stacks, clock, assets.tar);
  return {
    road,
    sky,
    hills,
    chunks,
    panels,
    line,
    clock,
    shore: clock.shore,
  };
}
