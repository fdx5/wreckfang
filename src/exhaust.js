import { builds } from "./race.js";

// Half-spacing, outlet height, longitudinal position and bore radius
// in sprung-body metres. Shared by the emitter and the road reflection.
export function exhaustFit(car, data, out) {
  const spec = builds[car.kit ?? 0];
  const [offset, height] = spec.exhaust;
  const x = data?.nozzle ? offset : offset * spec.breadth;
  const radius = data?.bore || data?.outlet?.w || Math.min(0.098, x * 0.68);
  return out.set(x, height, data?.nozzle || 2.405, radius);
}

// Project both ends in the same camera used for the main colour pass.
// Do not bend the image when the exhaust is behind a reverse camera.
export function projectHeat(heat, cam, output) {
  if (!heat?.power) return 0;
  for (let i = 0; i < 4; i++) {
    const p = heat.points[i],
      q = output[i];
    q.set(p.x, p.y, p.z, 1).applyMatrix4(cam.matrixWorldInverse);
    const depth = -q.z;
    if (depth < 0.28 || depth > 26) return 0;
    q.applyMatrix4(cam.projectionMatrix);
    q.set(
      (q.x / q.w) * 0.5 + 0.5,
      (q.y / q.w) * 0.5 + 0.5,
      depth,
      (0.5 * cam.projectionMatrix.elements[5] * (i % 2 ? 0.39 : 0.145)) / depth,
    );
  }
  return heat.power;
}
