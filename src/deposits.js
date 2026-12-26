import * as T from "three";

// Dry ochre, clay, wet silt, compacted snow, forest loam and beach sand.
// The same tint reaches the rubber and the sprung panels.
export const sediments = [
  0xb57049, 0x91715a, 0x64584a, 0xd4e3ee, 0x77613d, 0xd2ad73,
].map((c) => new T.Color(c));

// x: material thrown directly by the tyres, y: fine suspended dust,
// z: snow fraction, w: moisture. Integration in metres keeps a paused
// car clean and makes the transition off gravel independent of frame rate.
export function deposits(wheels) {
  const load = new T.Vector4(0, 0, 0, 0);
  const pigment = new T.Color();
  const axle = new T.Vector4(-1.36, 1.36, 0.91, 0.41);
  // Traffic has a fixed axle measurement from the merged wheel mesh.
  // Race cars use their individual wheel transforms once fitted.
  if (wheels?.isVector4) axle.copy(wheels);
  let fitted = !!wheels?.isVector4;
  return {
    uniforms: {
      soilLoad: { value: load },
      soilTint: { value: pigment },
      soilAxle: { value: axle },
    },
    reset() {
      load.set(0, 0, 0, 0);
    },
    tick(c, dt, loose, wet, frame, course = 0) {
      const distance = Math.abs(c.v) * dt;
      if (!(distance > 0) || c.dead || c.flight || c.air) return;
      if (!fitted && wheels?.length) {
        let front = Infinity,
          rear = -Infinity;
        for (const wheel of wheels) {
          const p = wheel.position;
          front = Math.min(front, p.z);
          if (p.z > rear) {
            rear = p.z;
            axle.z = Math.abs(p.x);
            axle.w = wheel.userData.radius || p.y;
          }
        }
        axle.setX(front).setY(rear);
        fitted = true;
      }
      pigment.copy(sediments[course] ?? sediments[0]);
      const snow = course === 3;
      const spray = loose || frame?.dirt || c.off;
      const throwRate = 1 + 0.55 * Math.min(1, Math.abs(c.scrub || 0));
      const approach = (value, target, length) =>
        value + (target - value) * -Math.expm1(-distance / length);
      load.x = approach(
        load.x,
        spray ? (wet ? 0.73 : 1) : snow ? 0.12 : 0,
        spray ? (snow ? 82 : 118) / throwRate : wet ? 42 : snow ? 138 : 590,
      );
      load.y = approach(
        load.y,
        spray ? (wet ? 0.27 : 1) : snow ? 0.14 : wet ? 0 : 0.055,
        spray ? 180 : wet ? 25 : 310,
      );
      load.z = snow ? 1 : 0;
      load.w = wet ? 1 : 0;
    },
  };
}

// A tile of impact groups, satellite droplets and raised drying rings.
// Alpha was unused in the existing linear, mipmapped damage texture.
export function splatter(pixels, size, random) {
  function dot(cx, cy, r) {
    const bound = Math.ceil(r + 1);
    for (let j = -bound; j <= bound; j++)
      for (let i = -bound; i <= bound; i++) {
        const x = Math.floor(cx) + i,
          y = Math.floor(cy) + j;
        const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
        if (d > r + 0.5) continue;
        const k = 4 * (((y + size) % size) * size + ((x + size) % size)) + 3;
        const edge = Math.min(1, r + 0.5 - d);
        pixels[k] = Math.max(
          pixels[k],
          Math.round(edge * (162 + 86 * Math.min(1, d / r))),
        );
      }
  }
  for (let i = 0; i < 340; i++) {
    const x = random(),
      y = random(),
      r = 0.52 + 3.8 * (random() / 255) ** 5;
    dot(x, y, r);
    for (let j = 0; j < 5; j++) {
      const a = (random() * Math.PI) / 128;
      const reach = r * (1.2 + random() / 53);
      dot(
        x + reach * Math.cos(a),
        y + reach * Math.sin(a),
        0.26 + (r * random()) / 660,
      );
    }
  }
}

// Evaluate on the intact body chart so a detached door carries its own
// marks. Change the BRDF before lighting, preserving shadows and highlights.
export const depositShader = `
 float mud=0.;
 if(soilLoad.x+soilLoad.y>.001){
   vec2 side=vec2(abs(panel.x),panel.z);
   float height=panel.y/max(.24,soilAxle.w);
   float edge=smoothstep(soilAxle.z-.53,soilAxle.z+.06,side.x);
   float rear=smoothstep(soilAxle.y-.1,soilAxle.y+.54,side.y);
   // Two fans open aft of the front and rear wheel arches.
   vec2 aft=side.yy-soilAxle.xy;
   vec2 fan=smoothstep(vec2(.06),vec2(.41),aft)
     *(1.-smoothstep(vec2(.65),vec2(2.14),aft));
   float throwMask=max(fan.x,fan.y)*edge;
   float reach=max(throwMask,.44*rear+.23*edge);
   // Crossing a convex corner, changes in x and z cancel in one
   // diagonal projection. Cross-fade to the other before it stretches.
   vec2 chart=vec2(panel.x+.86*panel.z,panel.y-.19*panel.z+.047*panel.x);
   vec2 other=chart-vec2(1.72*panel.z,0.);
   float quadrant=smoothstep(-.48,.48,panel.x*panel.z);
   vec4 film=mix(texture2D(scarMap,chart*vec2(.52,.81)),texture2D(scarMap,other*vec2(.52,.81)),quadrant);
   vec2 shift=film.rg*.027;
   vec4 spray=mix(texture2D(scarMap,chart*vec2(1.73,2.35)+shift),texture2D(scarMap,other*vec2(1.73,2.35)+shift),quadrant);
   float noise=.46*film.r+.29*film.g+.25*spray.r;
   float band=height+1.63*(noise-.5)+.47*(spray.g-.5);
   float low=1.-smoothstep(.38,1.31+1.08*reach,band);
   float salt=soilLoad.z;
   float veil=soilLoad.y*(.009+.034*rear+.048*edge+.11*low)*(.46+.9*noise);
   float mass=soilLoad.x*low*(.19+.79*reach);
   float drops=max(film.a,spray.a);
   float clumps=smoothstep(.49,.84,mass+1.58*(noise-.5)+.47*(spray.g-.5));
   float fleck=soilLoad.x*reach*drops*(1.-smoothstep(1.06,2.83,band));
   mud=clamp(veil+mass*(.15+.055*salt)+clumps*(.46+.26*salt)*low*soilLoad.x+fleck*.84,.0,.95);
   mud*=1.-max(scorch,rupture);
   #ifdef SOIL_HARDWARE
   // Preserve the depth of recessed and blackened metal.
   mud*=.13+.56*smoothstep(.003,.15,max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b));
   #endif
   #ifdef WF_TAILPIPE
   // Hot sleeves shed snow and water. Only the apron can hold a crust.
   if(outlet.w>0.){
     float vent=length(vec3(abs(panel.x)-outlet.x,panel.y-outlet.y,max(0.,outlet.z-panel.z-.16)));
     mud*=smoothstep(1.07,1.86,vent/outlet.w);
   }
   #endif
   vec3 deposit=soilTint*(.49+.61*spray.r+.16*film.b);
   diffuseColor.rgb=mix(diffuseColor.rgb,deposit,mud);
   roughnessFactor=mix(roughnessFactor,mix(.91,.47,soilLoad.w),mud);
   metalnessFactor*=1.-mud;
   float thickness=(.00048+.0025*salt)*mud*(.32+spray.g+.77*drops);
   vec3 gxSoil=cross(dv,normal),gySoil=cross(normal,du);
   float areaSoil=dot(du,gxSoil);
   vec3 bend=sign(areaSoil)*(dFdx(thickness)*gxSoil+dFdy(thickness)*gySoil)/max(abs(areaSoil),1.e-8);
   normal=normalize(normal-bend/(1.+length(bend)*2.));
 }
`;
