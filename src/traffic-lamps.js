import * as T from "three";

// Some models have painted lenses in the colour chart rather than separate
// lamp surfaces. Positions are measured in the unscaled parked mesh.
// Each entry is [half spacing, height, distance from centre, half span].
// Negative spans denote the upswept, segmented lights of the low GT.
const truck = [
  [0.875, 0.858, 3.81, 0.128],
  [0.922, 0.565, 3.92, 0.14],
];
const inlays = {
  goblin: [
    [0.531, 0.502, 2.04, -0.071],
    [0.673, 0.747, 2.057, -0.165],
  ],
  town: [
    [0.77, 0.78, 5.54, 0.145],
    [0.806, 1.16, 5.61, 0.064],
  ],
  van: [
    [0.762, 0.79, 3.29, 0.14],
    [0.87, 0.89, 3.33, 0.068],
  ],
  dump: truck,
  mixer: truck,
  tanker: [
    [0.92, 0.856, 4.27, 0.136],
    [0.91, 0.562, 4.22, 0.142],
  ],
  ace: [null, [0.657, 0.812, 1.785, 0.085]],
  placeholder: [[0.644, 0.617, 1.737, 0.104], null],
};

// For tagged lenses take the outboard part of the housing. The stop light
// above the rear window and roof markers should not project onto the lane.
export function trafficLenses(geometry, spec, key) {
  const { position: p, motor, surfaceKind } = geometry.attributes;
  const ends = [new T.Box3(), new T.Box3()];
  const v = new T.Vector3();
  const kinds = motor || surfaceKind;
  for (let i = 0; i < kinds.count; i++) {
    const end = kinds.getX(i) - 5;
    if (end !== 0 && end !== 1) continue;
    v.fromBufferAttribute(p, i);
    v.x = Math.abs(v.x);
    v.z *= end ? 1 : -1;
    if (
      v.y < 0.32 ||
      v.y > 1.46 ||
      v.x < spec.width * 0.21 ||
      v.z < spec.length * 0.34
    )
      continue;
    ends[end].expandByPoint(v);
  }
  return ends.map((box, i) => {
    const patch = inlays[key]?.[i];
    if (patch) return new T.Vector4(...patch);
    if (box.isEmpty())
      return new T.Vector4(
        spec.width * 0.36,
        spec.height * 0.41,
        spec.length * 0.48,
        0,
      );
    box.getCenter(v);
    return new T.Vector4(v.x, v.y, v.z, 0);
  });
}

// Use the same damage envelope for the lens and the road reflection.
export function updateLampPower(power, hits, opacity) {
  for (let i = 0; i < 4; i++)
    power.setComponent(
      i,
      opacity * (1 - T.MathUtils.smoothstep(hits[i], 9, 29)),
    );
}

// Project the luminous insert into the existing housing. Resolve the
// individual cells into a continuous line as their footprint shrinks.
export const trafficEmission = `
  bool back=panel.z>0.;
  vec4 unit=back?rearHousing:frontHousing;
  int index=(back?2:0)+(panel.x>0.?1:0);
  float supply=lampVoltage[index]*dynamic.z;
  vec2 offset=vec2(abs(panel.x),panel.y)-unit.xy;
  bool swept=unit.w<0.;
  if(swept)offset.y-=offset.x*(back?.268:.42);
  vec2 footprint=max(fwidth(offset),vec2(.001));
  float flute=cos(offset.x*310.)*(1.-smoothstep(.008,.021,footprint.x));
  if(unit.w!=0. && abs(abs(panel.z)-unit.z)<.165){
    vec2 size=vec2(abs(unit.w),swept?(back?.018:.023):.064);
    vec2 q=abs(offset)-size;
    vec2 aa=min(.57*footprint,size);
    float cover=1.-smoothstep(-aa.x,aa.x,q.x);
    cover*=1.-smoothstep(-aa.y,aa.y,q.y);
    cover*=min(1.,2.*size.y/footprint.y);
    float stepSize=swept?.038:.071;
    float cell=fract(offset.x/stepSize)-.5;
    float core=exp(-13.*cell*cell-2.3*pow(abs(offset.y)/size.y,2.));
    core=mix(core,.28,smoothstep(.28,.97,footprint.x/stepSize));
    vec3 tint=back?vec3(1.,.028,.006)*dynamic.w:vec3(.81,.91,1.)*3.25;
    outgoingLight=mix(outgoingLight,outgoingLight*.17+tint*(.17+2.42*core)*supply,cover);
  }else if(lamp){
    float lit=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));
    // Dark reflector charts still have a bulb. Retain the original
    // indicator colours and keep clear trim outside the hot core.
    vec2 radial=offset/vec2(.14,.057);
    float core=exp(-dot(radial,radial))*(1.+.32*flute);
    vec3 glow=kind<5.5
      ?mix(vec3(1.,.93,.82),diffuseColor.rgb,.32)*(.12+2.4*smoothstep(.12,.55,lit)+4.6*core)
      :diffuseColor.rgb*vec3(1.35,.8,.8)*dynamic.w*1.5;
    outgoingLight+=glow*supply;
  }
`;
