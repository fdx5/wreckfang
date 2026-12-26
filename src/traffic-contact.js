import * as T from "three";

// Measure the footprint at the tread, not at the mirrors or wheel rims.
// A dual truck tyre has one pivot and a wider contact area. Ignore the
// concrete mixer drum, which shares the animation attribute with the wheels.
const footprints = new WeakMap();
export function tyreFootprint(geometry) {
  const { position, axle } = geometry.attributes;
  if (footprints.has(position)) return footprints.get(position);
  const rows = new Map();
  const treads = geometry.userData.treads;
  for (let i = 0; !treads && i < axle.count; i++) {
    if (axle.getX(i) !== 1 || position.getY(i) > 0.09) continue;
    const z = axle.getZ(i);
    const x = Math.abs(position.getX(i));
    let row = rows.get(z);
    if (!row) {
      row = { inside: x, outside: x, radius: axle.getY(i), z };
      rows.set(z, row);
    }
    row.inside = Math.min(x, row.inside);
    row.outside = Math.max(x, row.outside);
  }
  const patches = Array.from(
    treads ?? rows.values(),
    ({ inside, outside, radius, z }) =>
      new T.Vector4((inside + outside) / 2, z, (outside - inside) / 2, radius),
  ).sort((a, b) => a.y - b.y);
  const rear = patches.at(-1);
  const fit = {
    patches,
    spray: rear && new T.Vector4(patches[0].y, rear.y, rear.x, rear.w),
  };
  footprints.set(position, fit);
  return fit;
}

// The wet-road resolve also reads alpha. Fade both radiance and opacity
// inside the quad so the reflection never reveals the rectangular card.
export function trafficShadow(c, patches) {
  const width = c.spec.width + 1.6,
    length = c.spec.length + 1.8;
  const mat = new T.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    fog: false,
  });
  const segments = Math.ceil(length / 1.8);
  const card = new T.Mesh(new T.PlaneGeometry(width, length, 1, segments), mat);
  // A rigid plane can cut the road in half under a long bus on a crest.
  // Lift each edge to its local road plane. Leave XY in vehicle metres so
  // the tyre patches follow the axle centres through banking and yaw.
  const vertices = card.geometry.attributes.position;
  vertices.setUsage(T.DynamicDrawUsage);
  const up = new T.Vector3(),
    point = new T.Vector3(),
    delta = new T.Vector3();
  card.userData.conform = (track, root) => {
    up.set(0, 1, 0).applyQuaternion(root.quaternion);
    const sin = Math.sin(c.yaw),
      cos = Math.cos(c.yaw);
    for (let i = 0; i < vertices.count; i++) {
      const x = vertices.getX(i),
        forward = vertices.getY(i);
      const s = c.s + forward * cos - x * sin;
      const a = track.at(s),
        b = track.at(s + 1);
      point
        .set(x, 0, -forward)
        .applyQuaternion(root.quaternion)
        .add(root.position);
      const left =
        delta.subVectors(a.p, point).dot(a.u) / Math.max(0.7, up.dot(a.u));
      const right =
        delta.subVectors(b.p, point).dot(b.u) / Math.max(0.7, up.dot(b.u));
      vertices.setZ(i, T.MathUtils.lerp(left, right, s - Math.floor(s)));
    }
    vertices.needsUpdate = true;
  };
  const axles = Array.from(
    { length: 3 },
    (_, i) => patches[i] ?? new T.Vector4(0, 0, 0, 0),
  );
  mat.onBeforeCompile = (s) => {
    s.uniforms.treads = { value: axles };
    s.uniforms.floorSize = { value: new T.Vector2(c.halfWidth, c.halfLength) };
    s.vertexShader =
      "varying vec2 footprint;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nfootprint=position.xy*vec2(1.,-1.);",
      );
    s.fragmentShader =
      "varying vec2 footprint;uniform vec4 treads[3];uniform vec2 floorSize;\n" +
      s.fragmentShader.replace(
        "#include <map_fragment>",
        `
      vec2 p=vec2(abs(footprint.x),footprint.y);
      vec2 apron=max(abs(p)-floorSize+vec2(.43,.62),vec2(0.));
      float reach=length(apron*vec2(1.31,1.04));
      float shade=.87*(1.-smoothstep(.23,1.43,reach));
      for(int i=0;i<3;i++){
        vec4 tyre=treads[i];
        if(tyre.w<=0.)continue;
        vec2 q=abs(p-tyre.xy);
        q.x=max(0.,q.x-.69*tyre.z);
        q/=vec2(.146+.23*tyre.z,.13+.54*tyre.w);
        shade=max(shade,exp(-dot(q,q)));
      }
      diffuseColor=vec4(.002,.0027,.004,opacity*shade);
      `,
      );
  };
  card.rotation.x = -Math.PI / 2;
  card.position.y = 0.041;
  return card;
}
