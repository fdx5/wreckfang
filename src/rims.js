import * as T from "three";

// Six fitted wheels. Every colour in the shop has its own casting:
// 1 twin five-spoke, 2 woven mesh, 3 beadlock six, 4 swept turbine,
// 5 forked star, 6 drilled rally disc. They share the hub, lip and brake.
const white = new T.Color(0xffffff);

// A spoke follows its spine of [radius, angle, width, height, twist] stations.
// The section has a flat machined face, two bevels and dark flanks.
function spoke(spine, turn, s, color, thick) {
  const face = new T.Color(color),
    bevel = face.clone().lerp(white, 0.45),
    flank = face.clone().multiplyScalar(0.3);
  const rings = spine.map(([r, a, width, height, twist = 0], i) => {
    const phi = turn + a;
    // Width runs square to the spine, not to the radius.
    const p = spine[Math.max(0, i - 1)],
      q = spine[Math.min(spine.length - 1, i + 1)];
    const lean = Math.atan2(r * (q[1] - p[1]), q[0] - p[0]);
    const y = r * Math.cos(phi),
      z = r * Math.sin(phi);
    const ty = -Math.sin(phi + lean),
      tz = Math.cos(phi + lean);
    return [
      [-0.5, -thick],
      [-0.5, -0.007],
      [-0.36, 0],
      [0.36, 0],
      [0.5, -0.007],
      [0.5, -thick],
    ].map(([w, h]) => [
      s * (height + h + twist * w),
      y + ty * w * width,
      z + tz * w * width,
    ]);
  });
  const position = [],
    colors = [];
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3(),
    out = new T.Vector3();
  for (let i = 1; i < rings.length; i++) {
    const near = rings[i - 1],
      far = rings[i];
    // The middle of the back of this stretch lies inside the casting.
    out.set(0, 0, 0);
    for (const ring of [near, far])
      for (const k of [0, 5])
        out.add(a.fromArray(ring[k]).multiplyScalar(0.25));
    for (let k = 0; k < 5; k++) {
      const tone = k === 2 ? face : k === 1 || k === 3 ? bevel : flank;
      for (const corners of [
        [near[k], far[k], far[k + 1]],
        [near[k], far[k + 1], near[k + 1]],
      ]) {
        a.fromArray(corners[0]);
        b.fromArray(corners[1]).sub(a);
        c.fromArray(corners[2]).sub(a);
        if (b.cross(c).dot(a.sub(out)) < 0) corners.reverse();
        for (const v of corners) {
          position.push(...v);
          colors.push(tone.r, tone.g, tone.b);
        }
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

const along = (n, station) =>
  Array.from({ length: n + 1 }, (_, i) => station(i / n));
const mix = T.MathUtils.lerp;
const outer = 0.309;

export function fittedRim(level, color, s, { add, cyl }, fine = true) {
  const steps = fine ? 9 : 4;
  const set = (count, spine, thick = 0.022) => {
    for (let i = 0; i < count; i++)
      add(
        spoke(spine, (i * 2 * Math.PI) / count, s, color, thick),
        null,
        0,
        0,
        0,
      );
  };
  const dish = (t, hub = 0.254, waist = 0.238, lip = 0.242) =>
    t < 0.55 ? mix(hub, waist, t / 0.55) : mix(waist, lip, (t - 0.55) / 0.45);
  if (level === 1)
    for (const d of [-1, 1])
      set(
        5,
        along(steps, (t) => {
          const r = mix(0.05, outer, t);
          const gap = mix(0.027, 0.047, t * t);
          return [r, (d * gap) / r, mix(0.034, 0.03, t), dish(t)];
        }),
      );
  else if (level === 2) {
    for (const d of [-1, 1])
      set(
        12,
        along(steps, (t) => [
          mix(0.06, outer, t),
          d * mix(-0.26, 0.26, t),
          mix(0.013, 0.017, t),
          dish(t, 0.25, 0.24, 0.246) + d * 0.0015,
        ]),
        0.018,
      );
    // Small bolts sit on every outer crossing.
    if (fine)
      for (let i = 0; i < 12; i++) {
        const a = ((i + 0.5) * Math.PI) / 6;
        cyl(
          0xd9dbde,
          0.249 * s,
          0.291 * Math.cos(a),
          0.291 * Math.sin(a),
          0.0075,
          0.012,
          "x",
          "trim",
          6,
        );
      }
  } else if (level === 3) {
    set(
      6,
      along(steps, (t) => [
        mix(0.05, 0.292, t),
        0,
        t < 0.5 ? mix(0.082, 0.05, t * 2) : mix(0.05, 0.092, t * 2 - 1),
        dish(t, 0.252, 0.236, 0.248),
      ]),
      0.03,
    );
    // The clamping ring and its bolts carry the tyre bead.
    const clamp = new T.TorusGeometry(
      0.292,
      0.021,
      fine ? 10 : 5,
      fine ? 72 : 32,
    );
    clamp.scale(1, 1, 0.62);
    add(clamp, color, 0.243 * s, 0, 0, 0, Math.PI / 2);
    for (let i = 0; i < 12; i++) {
      const a = ((i + 0.5) * Math.PI) / 6;
      cyl(
        0xc2c7cb,
        0.258 * s,
        0.292 * Math.cos(a),
        0.292 * Math.sin(a),
        0.0125,
        0.012,
        "x",
        "trim",
        6,
      );
    }
  } else if (level === 4)
    set(
      13,
      along(steps, (t) => [
        mix(0.055, outer, t),
        // Blades lean the same way round on both sides of the car.
        0.62 * t ** 1.35,
        mix(0.018, 0.047, t),
        dish(t, 0.254, 0.243, 0.245),
        0.012 * s * Math.min(1, t * 2),
      ]),
      0.018,
    );
  else if (level === 5) {
    set(
      5,
      along(Math.ceil(steps / 2), (t) => [
        mix(0.05, 0.172, t),
        0,
        mix(0.066, 0.052, t),
        mix(0.262, 0.248, t),
      ]),
      0.03,
    );
    for (const d of [-1, 1])
      set(
        5,
        along(steps, (t) => [
          mix(0.152, outer, t),
          d * mix(0.055, 0.335, t ** 0.9),
          mix(0.032, 0.025, t),
          mix(0.249, 0.241, t),
        ]),
        0.024,
      );
  } else if (level === 6) {
    const plate = new T.Shape();
    plate.absarc(0, 0, 0.303, 0, 2 * Math.PI, false);
    const count = 8;
    for (let i = 0; i < count; i++) {
      // Rounded windows, wider towards the lip.
      const a = (i * 2 * Math.PI) / count;
      const half = 0.235;
      const hole = new T.Path();
      const at = (r, phi) => [r * Math.cos(a + phi), r * Math.sin(a + phi)];
      hole.moveTo(...at(0.15, 0));
      hole.quadraticCurveTo(...at(0.15, half), ...at(0.2, half));
      hole.lineTo(...at(0.235, half));
      hole.quadraticCurveTo(...at(0.272, half), ...at(0.272, half * 0.45));
      hole.lineTo(...at(0.272, -half * 0.45));
      hole.quadraticCurveTo(...at(0.272, -half), ...at(0.235, -half));
      hole.lineTo(...at(0.2, -half));
      hole.quadraticCurveTo(...at(0.15, -half), ...at(0.15, 0));
      plate.holes.push(hole);
    }
    const disc = new T.ExtrudeGeometry(plate, {
      depth: 0.012,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: fine ? 3 : 1,
      curveSegments: fine ? 10 : 4,
    });
    add(disc, color, 0.226 * s, 0, 0, 0, (s * Math.PI) / 2);
    const dome = new T.CylinderGeometry(0.075, 0.108, 0.018, fine ? 48 : 20);
    add(dome, color, 0.251 * s, 0, 0, 0, 0, (-s * Math.PI) / 2);
  }
}
