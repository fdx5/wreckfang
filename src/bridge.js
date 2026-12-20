import * as T from "three";
import { steelwork } from "./steel.js";

// Steel suspension span over the wash. A single batch per span includes web
// plates, cable hangers, cross-bracing, deck trusses and navigation lights.
export function viaduct(group, track, start, end, paint) {
  const { bar, tube, finish } = steelwork();
  const dark = 0x242830,
    steel = 0x55565a,
    beamColor = 0xaa3619;
  const point = (s, x, y) =>
    track.roadside(s, x, 0).add(new T.Vector3(0, y, 0));
  const towers = [start + 19, end - 19];
  for (const s of towers) {
    const tower = (x, y) => point(s, x, y);
    for (const direction of [-1, 1]) {
      const x = direction * 10.94;
      const base = tower(x, -23),
        top = tower(x, 26);
      const f = track.at(s).f;
      bar(base, top, 2.19, 2.19, paint, "column", f);
      // Four stepped shoes spread the tower into the pier below the deck.
      for (let h = 0; h < 4; h++) {
        const w = 3.65 - h * 0.38;
        bar(
          tower(x, -3.2 + h * 0.68),
          tower(x, -2.52 + h * 0.68),
          w,
          w,
          dark,
          "column",
          f,
        );
      }
      // Saddles, service platforms and the rail around the inspection walk.
      bar(tower(x, 24.88), tower(x, 25.8), 2.72, 2.58, steel, "column", f);
      for (const h of [7.86, 17.84]) {
        const corner = (a, v) =>
          tower(x + 1.55 * Math.cos(a), h + v).addScaledVector(
            f,
            1.55 * Math.sin(a),
          );
        bar(tower(x, h - 0.22), tower(x, h), 3.18, 3.18, steel, "column", f);
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4,
            b = a + Math.PI / 4;
          bar(corner(a, 0), corner(a, 1.02), 0.056, 0.056, dark);
          for (const v of [0.51, 1.01])
            bar(corner(a, v), corner(b, v), 0.054, 0.054, 0xe6a944);
        }
      }
      for (const m of [-1, 1]) {
        for (const u of [-1, 1]) {
          const shift = f
            .clone()
            .multiplyScalar(m * 1.09)
            .addScaledVector(track.at(s).r, u * 0.85);
          bar(
            base.clone().add(shift),
            top.clone().add(shift),
            0.29,
            0.29,
            beamColor,
          );
        }
      }
      for (let k = -6; k <= 12; k++) {
        const y = 2 * k;
        bar(tower(x, y), tower(x, y + 0.19), 2.37, 2.37, dark, "column", f);
      }
      bar(tower(x, 25.9), tower(x, 26.43), 2.51, 2.51, dark);
      bar(tower(x, 26.43), tower(x, 26.86), 0.58, 0.58, 0xff470c);
      bar(tower(x, 8.55), tower(0, 14.4), 0.64, 0.85, paint, "girder", f);
      bar(tower(x, 23.4), tower(0, 17), 0.64, 0.85, paint, "girder", f);
      for (let k = 0; k < 5; k++) {
        const a = k * 2.17 * direction,
          b = a + 2.17 * direction;
        bar(tower(a, 14.77), tower(b, 16.97), 0.24, 0.24, paint);
        bar(tower(a, 16.97), tower(b, 14.77), 0.24, 0.24, paint);
      }
    }
    for (const y of [14.64, 17.04, 24.1])
      bar(tower(-11, y), tower(11, y), 1.19, 0.78, paint, "girder");
    for (const y of [14.18, 17.5])
      bar(tower(-11, y), tower(11, y), 1.03, 0.134, steel);
  }
  for (const side of [-1, 1]) {
    const x = side * 10.39;
    const height = (s) =>
      s < towers[0]
        ? 1 + (24 * (s - start)) / 19
        : s > towers[1]
          ? 1 + (24 * (end - s)) / 19
          : 4.22 +
            20.78 *
              ((s - (start + end) * 0.5) / ((end - start) * 0.5 - 19)) ** 2;
    const cable = (s) => point(s, x, height(s));
    // Preserve the crest exactly at the saddle, even on odd stations.
    const path = [];
    for (let s = start; s <= end; s++)
      if (s === end || s % 2 === 0 || towers.includes(s)) path.push(cable(s));
    tube(path, 0.177, paint, 10);
    for (let s = start; s < end; s += 2) {
      if (track.at(s).gap) continue;

      if (s % 4 === 0) {
        tube([point(s, x, 0.42), cable(s)], 0.049, steel, 6);
        bar(point(s, x, 0.46), point(s, x, 1.74), 0.183, 0.18, paint);
        for (const sign of [-1, 1]) {
          const a = cable(s).addScaledVector(track.at(s).f, 0.16 * sign);
          bar(
            a.clone().add(new T.Vector3(0, -0.32, 0)),
            a.clone().add(new T.Vector3(0, 0.21, 0)),
            0.44,
            0.079,
            dark,
            "bar",
            track.at(s).f,
          );
        }
        bar(
          cable(s),
          cable(s).add(new T.Vector3(0, 0.236, 0)),
          0.41,
          0.41,
          steel,
        );
      }
      for (const y of [1.13, 1.55, -2.82])
        bar(point(s, x, y), point(s + 2, x, y), 0.145, 0.148, dark);
      bar(point(s, x, 0), point(s + 2, x, -2.81), 0.214, 0.207, paint);
      bar(point(s, x, -2.82), point(s + 2, x, 0), 0.217, 0.203, paint);
      bar(point(s, x, -0.11), point(s, x, 1.58), 0.098, 0.097, steel);
    }
  }
  const mesh = finish();
  // Pack triangles along the span once, so the camera and reflection
  // probe can each trim hidden sections without splitting the draw call.
  const { index, attributes } = mesh.geometry;
  const origin = track.at(start).p;
  const axis = track.at(end).p.clone().sub(origin);
  axis.multiplyScalar(1 / Math.max(1, axis.lengthSq()));
  const bins = Array.from({ length: 32 }, () => []);
  const point3 = new T.Vector3();
  const indices = index.array;
  for (let j = 0; j < indices.length; j += 3) {
    const t = point3
      .fromBufferAttribute(attributes.position, indices[j])
      .sub(origin)
      .dot(axis);
    bins[
      T.MathUtils.clamp(Math.floor(t * bins.length), 0, bins.length - 1)
    ].push(indices[j], indices[j + 1], indices[j + 2]);
  }
  let cursor = 0;
  for (const bin of bins) {
    indices.set(bin, cursor);
    cursor += bin.length;
  }
  mesh.userData.trackStrip = true;
  mesh.name = "suspension-span";
  group.add(mesh);
}
