import * as T from "three";
import { softSpill } from "./reflections.js";
import { deposits, splatter, depositShader } from "./deposits.js";

// Shared seamless noise in linear space. Two channels of independent
// value noise at different scales, plus fine grit, filtered by the GPU.
let debrisGrain;
function impactGrain() {
  if (debrisGrain) return debrisGrain;
  const size = 256,
    pixels = new Uint8Array(size * size * 4);
  let seed = 0x319b;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed >>> 24;
  };
  const grid = Uint8Array.from({ length: size * size }, random);
  for (let y = 0, i = 0; y < size; y++)
    for (let x = 0; x < size; x++, i += 4) {
      for (let channel = 0; channel < 2; channel++) {
        const step = channel ? 4 : 16;
        const a = x / step,
          b = y / step,
          ix = Math.floor(a),
          iy = Math.floor(b);
        const width = size / step,
          u = a - ix,
          v = b - iy;
        const row = (iy + channel * 64) * size,
          col = (ix + 1) % width;
        const next = (((iy + 1) % width) + channel * 64) * size;
        pixels[i + channel] =
          (grid[row + ix] * (1 - u) + grid[row + col] * u) * (1 - v) +
          (grid[next + ix] * (1 - u) + grid[next + col] * u) * v;
      }
      pixels[i + 2] = grid[y * size + x];
    }
  splatter(pixels, size, random);
  const grain = new T.DataTexture(pixels, size, size);
  grain.generateMipmaps = true;
  grain.minFilter = T.LinearMipmapLinearFilter;
  grain.magFilter = T.LinearFilter;
  grain.wrapS = grain.wrapT = T.RepeatWrapping;
  grain.needsUpdate = true;
  return (debrisGrain = grain);
}

// Rare moving drops leave thin curved trails between the small pinned
// beads. Integrate their travel on the CPU to avoid jumps when braking.
const runoff = `
uniform float travel;
vec3 rivulet(vec3 p){
  vec2 uv=vec2((p.x+.31*p.z)*22.,(-p.y+.85*p.z)*3.1);
  float pixel=length(fwidth(uv));
  float strip=floor(uv.x);
  vec3 jitter=fract(strip*vec3(.3197,.1721,.2187)+.131);
  jitter+=dot(jitter,jitter.yzx+23.15);
  jitter=fract(jitter.xxy*jitter.yzz);
  float phase=travel*(.71+.61*jitter.x)+jitter.z;
  float dx=fract(uv.x)-.5-.52*(jitter.y-.5)-.043*sin(uv.y*6.1+strip);
  float dy=fract(uv.y-phase+.78)-.78;
  float tip=length(vec2(dx,dy*4.7));
  float blur=min(.15,pixel*.51);
  float body=1.-smoothstep(.044,.109+blur,tip);
  float tail=(1.-smoothstep(.009,.033+blur,abs(dx)))*smoothstep(-.72,-.09,dy)*(1.-smoothstep(-.024,.001,dy));
  float wet=(1.-smoothstep(.11,.46,pixel))*smoothstep(.37,.75,jitter.y);
  float bend=(body+.48*tail)*wet;
  return vec3(clamp(dx*9.,-1.,1.)*bend,-dy*38.*body*wet,wet*(body*(.29+smoothstep(.002,.016,dy))+.13*tail));
}
`;

// Per-vehicle damage in shell coordinates. Eight local marks are evaluated on
// the existing surface, including trim and panels which later break free.
const slots = 8;
// Linear diffuse returns from dry shoulders. The wet and ice tracks
// retain some cool sky even where the asphalt is exposed.
const shoulderLight = [
  [0.54, 0.26, 0.123],
  [0.32, 0.22, 0.16],
  [0.121, 0.162, 0.218],
  [0.69, 0.863, 1],
  [0.193, 0.243, 0.129],
  [0.69, 0.526, 0.284],
].map((rgb) => new T.Vector3(...rgb));
const pavedLight = new T.Vector3(0.132, 0.141, 0.152);
export function bodyFinish(mats, noiseMap, player = false, wheels, lenses) {
  const soil = deposits(wheels);
  const bounce = new T.Vector3(),
    up = new T.Vector3(0, 1, 0);
  const reflected = new T.Vector3();
  const scars = Array.from({ length: slots }, () => new T.Vector4(0, 0, 0, 0));
  // Heat, mechanism, obliquity and severity. Keep the same uniform
  // footprint as a vec2 array on implementations with vec4 packing.
  const energy = Array.from({ length: slots }, () => new T.Vector4());
  const wreckSource = new T.Vector4(0, 0, 0, 0);
  const lastPoint = new T.Vector3();
  const wreckAge = { value: 0 };
  let next = 0;
  const count = { value: 0 },
    rain = { value: 0 },
    travel = { value: 0 },
    airflow = { value: 0 };
  const profiles = {
    flame: [0.58, 1],
    laser: [0.276, 2],
    rail: [0.369, 4],
    shell: [0.88, 1],
    rocket: [1.01, 1],
    blast: [0.96, 1],
    contact: [0.48, 3],
    pulse: [0.41, 5],
    scatter: [0.138, 0],
    twin: [0.184, 0],
    gun: [0.196, 0],
  };
  const glow = new Float32Array(4);
  function hit(p, kind, amount, slide = 0) {
    if (!p || kind === "burn") return;
    const [radius, type] = profiles[kind] || profiles.gun;
    lastPoint.copy(p);
    const variation = Math.sin(17.61 * p.x + 8.57 * p.y + 23.17 * p.z);
    const w =
      radius *
      (1 + 0.1 * variation) *
      (type === 3
        ? T.MathUtils.clamp(amount / 19, 0.54, 1.64)
        : type === 0
          ? 0.65
          : 1);
    const tilt =
      T.MathUtils.clamp(slide, -1, 1) * 0.23 +
      variation * (type === 3 ? 0.14 : 0.47);
    const strength = T.MathUtils.clamp(
      0.3 + amount / (type === 0 ? 14 : 43),
      0.33,
      1,
    );
    let id = -1;
    for (let i = 0; i < count.value; i++) {
      const point = scars[i];
      if (
        energy[i].y === type &&
        Math.hypot(p.x - point.x, p.y - point.y, p.z - point.z) <
          w * (type === 0 ? 0.19 : 0.35)
      ) {
        id = i;
        break;
      }
    }
    const severity = id < 0 ? strength : Math.max(strength, energy[id].w);
    if (id < 0) {
      id = next;
      next = (next + 1) % slots;
      scars[id].set(p.x, p.y, p.z, w);
    } else {
      // Repeated fire widens the existing scar instead of consuming fresh slots.
      const mark = scars[id];
      mark.w = Math.max(mark.w, Math.min(w * 1.48, mark.w + w * 0.12));
    }
    energy[id].set(type === 3 ? 0 : 1, type, tilt, severity);
    count.value = Math.max(count.value, id + 1);
    // On a bus a side impact two metres from the centre is still several
    // metres away from either lamp. Test against the fitted housing.
    const lens = lenses?.[p.z > 0 ? 1 : 0];
    const nearLamp = lens
      ? Math.abs(Math.abs(p.z) - lens.z) < 0.55 &&
        Math.abs(Math.abs(p.x) - lens.x) < 0.42 &&
        Math.abs(p.y - lens.y) < 0.47
      : Math.abs(p.z) > 1.69 && Math.abs(p.x) > 0.33 && p.y < 1.39;
    if (nearLamp) {
      const lamp = (p.z > 0 ? 2 : 0) + (p.x > 0 ? 1 : 0);
      glow[lamp] += amount;
    }
  }
  for (const [part, m] of Object.entries(mats)) {
    if (part === "tire") continue;
    const before = m.onBeforeCompile,
      key = m.customProgramCacheKey();
    const streams = player && (part === "paint" || part === "glass");
    const coat = player && part === "paint";
    const collects = part === "paint" || part === "trim";
    m.customProgramCacheKey = () =>
      key + "-impacts-" + part + (streams ? "-drops" : "");
    m.onBeforeCompile = (s, renderer) => {
      before(s, renderer);
      Object.assign(s.uniforms, {
        scars: { value: scars },
        energy: { value: energy },
        activeMarks: count,
        wreckSource: { value: wreckSource },
        wreckAge,
        ...soil.uniforms,
        rain,
        airflow,
        travel,
        bodyMap: { value: noiseMap },
        scarMap: { value: impactGrain() },
        lampHits: { value: glow },
        roadReturn: { value: bounce },
        roadUp: { value: up },
      });
      s.vertexShader =
        "attribute vec3 skin;varying vec3 panel;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\npanel=skin;",
        );
      if (coat) {
        // Resolve droplets once per paint fragment, in metres on the shell.
        // Deform the clear coat only. The pigmented layer remains smooth.
        s.fragmentShader = s.fragmentShader.replace(
          "#include <clearcoat_normal_fragment_maps>",
          `
        #include <clearcoat_normal_fragment_maps>
        float dropGlint=0.;
        float dropShade=0.;
        if(rain>.01){
          vec2 uvDrop=vec2(panel.x+.68*panel.z,panel.y-.67*panel.z)*38.;
          vec2 span=fwidth(uvDrop);
          vec3 hash=fract(floor(uvDrop).xyx*vec3(.1031,.11369,.13787));
          hash+=dot(hash,hash.yzx+19.19);
          vec3 jitter=fract((hash.xxy+hash.yzz)*hash.zyx);
          vec2 delta=fract(uvDrop)-.5-.52*(jitter.xy-.5);
          delta.y*=1.-airflow*.24;
          float radius=.06+.161*jitter.z*jitter.z;
          vec2 d=delta/radius;
          float edge=dot(d,d);
          float cover=(1.-smoothstep(.56,1.28,edge))*(1.-smoothstep(.27,.86,length(span)));
          float crown=max(0.,dot(clearcoatNormal,mat3(viewMatrix)*vec3(0.,1.,0.)));
          // Lacquer sheds most of the water: beads gather in patches.
          cover*=rain*(.52+.48*crown)*step(jitter.z*.45+jitter.x*.55,.38+.49*texture2D(bodyMap,uvDrop*.0061).r);
          // A bead bends the reflection along the surface of the panel.
          // Project the chart gradient into the local tangent plane so a
          // camera orbit doesn't rotate every drop on the car.
          vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
          vec3 gx=cross(dy,clearcoatNormal),gy=cross(clearcoatNormal,dx);
          vec2 du=dFdx(uvDrop),dv=dFdy(uvDrop);
          vec3 slope=gx*dot(du,d)+gy*dot(dv,d);
          float area=dot(dx,gx);
          slope*=sign(area)/max(38.*abs(area),1.e-8);
          clearcoatNormal=normalize(clearcoatNormal+slope*(.72*cover/max(1.,length(slope))));
          vec2 focus=d-vec2(-.25,.32);
          dropGlint=cover*max(0.,1.-dot(focus,focus)*2.45);
          dropShade=cover*.42*edge;
          vec3 flow=rivulet(panel)*rain;
          clearcoatNormal=normalize(clearcoatNormal+vec3(flow.xy*.54,0.));
          dropGlint+=flow.z*.12;
        }`,
        );
      }
      const lit = part !== "light";
      if (lit) softSpill(s);
      const stage = lit
        ? "#include <normal_fragment_begin>"
        : "#include <opaque_fragment>";
      s.fragmentShader = s.fragmentShader.replace(
        stage,
        `
         ${damageMasks(part)}
         ${stage}
         ${lit ? surfaceResponse : ""}
         ${collects ? depositShader : ""}
      `,
      );
      if (part === "paint")
        s.fragmentShader = s.fragmentShader.replace(
          "#include <lights_physical_fragment>",
          `
         #include <lights_physical_fragment>
         #ifdef USE_CLEARCOAT
         material.clearcoat*=(1.-max(rupture,scorch))*(1.-mud*(1.-.56*soilLoad.w));
         material.clearcoatRoughness=max(material.clearcoatRoughness,.62*max(max(rupture,scorch),mud*(1.-.71*soilLoad.w)));
         clearcoatNormal=normalize(clearcoatNormal+scarBend);
         #endif
      `,
        );
      s.fragmentShader =
        `
       varying vec3 panel;
       uniform vec3 roadReturn,roadUp;
       uniform int activeMarks;
       uniform vec4 scars[8];
       uniform vec4 energy[8];
       uniform vec4 wreckSource; uniform float wreckAge;
       uniform sampler2D bodyMap,scarMap;
       ${part === "trim" ? "#define SOIL_HARDWARE" : ""}
       ${streams ? "#define MOVING_DROPS\n" + runoff : ""}
       uniform vec4 soilLoad,soilAxle; uniform vec3 soilTint;
       uniform float rain,airflow;uniform float lampHits[4];
     ` +
        s.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
       ${
         part === "trim" || part === "paint"
           ? `
       // The underside receives little skylight. A change of finish on the
       // rocker panels makes the surface read differently from the roof.
       float skyAccess=smoothstep(.09,.98,panel.y);
       float horizon=dot(normal,mat3(viewMatrix)*roadUp);
       outgoingLight*=mix(.49,1.,skyAccess)*(.85+.19*smoothstep(-.65,.62,horizon));
       // Diffuse interreflection from the lane. Mask the contact patch
       // and the roof. Recessed trim retains its baked occlusion.
       float apron=smoothstep(.06,.28,panel.y)*(1.-smoothstep(.68,1.48,panel.y));
       float groundView=apron*(1.-smoothstep(-.52,.59,horizon));
       outgoingLight+=roadReturn*groundView*(diffuseColor.rgb*.81+vec3(.021))*(1.-scorch);
       if(rain>.01){
          vec2 proj=vec2(panel.x+panel.z*.72,panel.y+.19*panel.x);
          float flecks=smoothstep(.62,.94,texture2D(bodyMap,proj*vec2(.51,.7)).r+.22*texture2D(bodyMap,proj*2.32).r);
          outgoingLight*=1.-rain*(.09+.08*flecks);
          ${
            coat
              ? `
          // Water has no colour of its own. A bead gathers the light that
          // already reaches the panel, so it stays dark in shadow.
          outgoingLight*=1.-dropShade+.55*dropGlint;
          outgoingLight+=(clearcoatSpecularIndirect*2.1+reflectedLight.indirectDiffuse*.83)*dropGlint;`
              : ""
          }
       }
       `
           : ""
       }
       ${part === "light" ? `if(abs(panel.z)>1.76&&abs(panel.x)>.35)outgoingLight*=1.-.985*smoothstep(9.,29.,lampHits[(panel.z>0.?2:0)+(panel.x>0.?1:0)]);` : ""}
       outgoingLight*=1.-.78*scorch;
       outgoingLight+=incandescence;
       ${part === "glass" ? "outgoingLight+=vec3(.53,.66,.78)*splinters; diffuseColor.a=max(diffuseColor.a,splinters);" : ""}
       ${part === "light" ? "outgoingLight*=1.-.93*max(pitMark,abrasion);" : ""}
       #include <opaque_fragment>
     `,
        );
    };
  }
  return {
    hit,
    glow,
    wreck(kind) {
      const thermal = ["rocket", "shell", "blast", "flame", "burn"].includes(
        kind,
      );
      const point = count.value ? lastPoint : new T.Vector3(0.22, 0.9, -1.35);
      wreckSource.set(point.x, point.y, point.z, thermal ? 1 : 0.58);
      wreckAge.value = 0;
      return point.clone();
    },
    reset() {
      count.value = next = travel.value = 0;
      soil.reset();
      glow.fill(0);
      wreckSource.set(0, 0, 0, 0);
      wreckAge.value = 0;
      lastPoint.set(0, 0, 0);
    },
    tick(c, dt, dirt, wet = false, frame, course) {
      if (frame && shoulderLight[course]) {
        up.copy(frame.u);
        const open = frame.dirt || c.off ? 1 : course === 3 ? 0.62 : 0.18;
        const strength =
          (frame.cave ? 0.08 : 1) / (1 + Math.max(0, c.air || 0));
        bounce.lerp(
          reflected
            .lerpVectors(pavedLight, shoulderLight[course], open)
            .multiplyScalar(strength),
          1 - Math.exp(-dt * 11),
        );
      }
      if (wreckSource.w > 0) wreckAge.value += dt;
      rain.value = wet ? 1 : 0;
      airflow.value = T.MathUtils.smoothstep(c.v, 5, 58);
      if (wet && player) travel.value += dt * (0.197 + 0.538 * airflow.value);
      soil.tick(c, dt, dirt, wet, frame, course);
      for (let i = 0; i < count.value; i++)
        energy[i].x = Math.max(
          0,
          energy[i].x -
            dt * (energy[i].y === 1 ? 0.78 : energy[i].y === 2 ? 1.19 : 3.12),
        );
    },
  };
}

// Use factory shell coordinates for one continuous damage field across
// painted panels, trim, lamp clusters and glass. All texture derivatives
// are taken outside the per-impact branches so they remain defined at rims.
function damageMasks(part) {
  return `
 float abrasion=0.,pitMark=0.,scorch=0.,primer=0.,relief=0.,splinters=0.;
 vec3 incandescence=vec3(0.);
 vec2 chart=vec2(panel.x+.79*panel.z,panel.y-.32*panel.z+.26*panel.x);
 float pixelWidth=clamp(length(fwidth(panel)),.0007,.048);
 vec2 grainUV=chart*.73;
 vec2 grainUV2=vec2(panel.z-.56*panel.y,panel.x+.73*panel.y)*1.68;
 if(activeMarks>0 || wreckSource.w>0.){
   vec3 fine=texture2D(scarMap,grainUV2).rgb;
   vec3 grain=texture2D(scarMap,grainUV).rgb;
   vec2 irregular=mix(grain.rg,fine.gr,.31);
   float grit=clamp(dot(grain.gb,vec2(.46,.84))+.47*fine.b-.38,0.,1.);
   float jag=(irregular.r-.5)*.49+(grit-.5)*.18;
   for(int i=0;i<8;i++){
     if(i>=activeMarks)break;
     vec4 hit=scars[i],eventInfo=energy[i];
     vec3 delta=panel-hit.xyz;
     float radius2=dot(delta,delta);
     if(radius2>hit.w*hit.w*2.2)continue;
     float tilt=eventInfo.z;
     float force=eventInfo.w;
     bool side=abs(hit.x)>.69 && abs(hit.z)<1.93;
     bool roof=!side && abs(hit.z)<1.85;
     vec2 coord=side ? delta.zy : roof ? delta.xz : delta.xy;
     float depth=side ? delta.x : roof ? delta.y : delta.z;
     vec2 q=vec2(coord.x+tilt*coord.y,coord.y-tilt*coord.x)/hit.w;
     float aa=min(.35,pixelWidth/hit.w);
     float heat=eventInfo.x*eventInfo.x;
     float d=length(vec3(q,depth/hit.w));
     if(eventInfo.y==3.){
       // Shallow grazing contact drags streaks across the slipping panel.
       // Three ribbons with independent taper and interrupted bare edges.
       float along=abs(q.x);
       float taper=1.-smoothstep(.41,1.27,along+.3*jag);
       float path=q.y+.054*q.x*q.x+.025*sin(q.x*6.+tilt*44.)+.05*jag;
       float gap=abs(path);
       float scrape=min(gap, min(abs(path-.113+.036*q.x),abs(path+.071-.025*q.x)));
       float width=(.008+.019*force+.013*grit)*taper;
       float hair=(1.-smoothstep(width*.36,width+aa*.53,scrape))*taper;
       float patchiness=smoothstep(.13,.74,grit+.41*irregular.g-.21*along);
       float rub=(1.-smoothstep(.02,.26,gap+abs(jag)*.44))*taper;
       float contact=(1.-smoothstep(.1,.53,abs(depth)/hit.w))*force;
       abrasion=max(abrasion,contact*(hair*(.47+patchiness)+rub*.24));
       primer=max(primer,contact*rub*(.33+patchiness*.66));
       relief-=contact*hair*.002;
     }else if(eventInfo.y==1.){
       // Convection draws soot up the body. Paint blisters at the hot
       // boundary, leaving bright fragments between darker carbon deposits.
       float plume=length(vec3(q.x,q.y*(q.y>0.?.69:1.49),depth/hit.w));
       float burn=plume+.83*jag+.12*sin(q.x*8.+tilt*23.+q.y*4.);
       float fringe=1.-smoothstep(.1,.49,abs(burn-.49));
       scorch=max(scorch,force*(1.-smoothstep(.17,1.08,burn)));
       primer=max(primer,fringe*.67);
       abrasion=max(abrasion,fringe*smoothstep(.42,.73,grit)*.76);
       incandescence+=vec3(1.62,.182,.014)*heat*fringe*smoothstep(.56,.91,grit+.17*(irregular.r-.5));
       relief-=.009*(1.-smoothstep(.08,.64,plume));
     }else{
       // Recessed puncture, raised lip, primer and locally chipped enamel.
       bool arc=eventInfo.y==2.||eventInfo.y==4.;
       float edge=d+jag*.43;
       if(arc)edge+=.49*abs(q.y);
       float core=1.-smoothstep(.083-aa*.21,.156+aa*.43,edge);
       float lip=(1.-smoothstep(.022,.109+aa*.3,abs(edge-.188)));
       float peel=(1.-smoothstep(.21,.59,edge))*(.24+.76*smoothstep(.29,.59,grit+jag));
       float halo=1.-smoothstep(.12,.97,edge);
       pitMark=max(pitMark,core);
       primer=max(primer,peel);
       abrasion=max(abrasion,lip*.91+peel*.5);
       scorch=max(scorch,halo*(arc?.74:.37));
       relief+=lip*.0027-core*.009-halo*.002;
       vec3 tint=eventInfo.y==5.?vec3(.12,1.6,.91):arc?vec3(2.6,.87,.19):vec3(2.27,.32,.024);
       incandescence+=tint*heat*(lip+core*.28);
       if(arc)incandescence+=halo*(1.-core)*mix(vec3(.017,.04,.094),vec3(.11,.048,.013),smoothstep(.21,.64,d));
     }
     ${
       part === "glass"
         ? `
       vec2 crackUV=vec2(q.x+q.y*.39,q.y-q.x*.39);
       float scale=mix(.17,.096,force);
       float stepMask=(1.-smoothstep(.09,.41,abs(depth)))*smoothstep(.31,.81,force);
       float fractures=fracture(crackUV*scale+vec2(jag*.006));
       splinters=max(splinters,stepMask*max(fractures,1.-smoothstep(.04,.16,d)));
     `
         : ""
     }
   }
   if(wreckSource.w>0.){
     vec3 offset=panel-wreckSource.xyz;
     float wave=length(offset*vec3(.72,.93,.54))+.59*jag+.19*irregular.g;
     float plume=1.-smoothstep(.18,.94+wreckSource.w*.71,wave);
     float ash=clamp(plume+.16*irregular.r+.13*(1.-smoothstep(.18,.78,panel.y)),0.,1.);
     scorch=max(scorch,min(1.,ash+.12*plume));
     ${
       part === "glass"
         ? `
     // Stress from a failed pillar propagates into the nearest pane.
     vec3 pillar=vec3(clamp(wreckSource.x,-.68,.68),1.09,clamp(wreckSource.z,-1.25,1.48));
     vec3 shard=panel-pillar;
     vec2 sheet=vec2(shard.x-.6*shard.z,shard.y+.51*shard.z);
     splinters=max(splinters,fracture(sheet*.37+.003*jag)*(1.-smoothstep(.17,.65,length(shard))));
     `
         : ""
     }
     float flakes=smoothstep(.41,.72,grit+irregular.r*.23)*plume;
     abrasion=max(abrasion,flakes*.68);
     float embers=smoothstep(.71,.96,grit+.55*(grain.r-.63))*plume*plume;
     incandescence+=vec3(2.72,.291,.009)*embers*wreckSource.w*exp(-wreckAge*.84);
   }
 }
 abrasion=clamp(abrasion,0.,1.);
 float rupture=max(pitMark,max(primer,abrasion));
 `;
}

const surfaceResponse = `
 // Convert a relief field in metres to a screen-space surface gradient.
 // Scratches bend the specular reflection as well as changing the pigment.
 vec3 scarBend=vec3(0.);
 vec3 du=dFdx(-vViewPosition),dv=dFdy(-vViewPosition);
 vec2 slope=vec2(dFdx(relief),dFdy(relief));
 if(activeMarks>0||wreckSource.w>0.){
   vec3 across=cross(dv,normal),up=cross(normal,du);
   float area=dot(du,across);
   vec3 gradient=sign(area)*(slope.x*across+slope.y*up)/max(abs(area),.0000001);
   scarBend=-gradient*.64/(1.+length(gradient));
   normal=normalize(normal+scarBend);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.104,.086),primer*.85);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.58,.54,.49),abrasion);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.003,.002,.001),pitMark);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.019,.014,.012),scorch*.89);
   roughnessFactor=mix(roughnessFactor,.68,primer);
   roughnessFactor=mix(roughnessFactor,.31,abrasion);
   roughnessFactor=mix(roughnessFactor,.92,max(scorch,pitMark));
   metalnessFactor=mix(metalnessFactor,.81,abrasion)*(1.-max(scorch,pitMark));
 }
`;
