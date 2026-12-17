import * as T from "three";
import { texture } from "./car.js";

// Project short strips along the bank instead of floating a sprite over a crest.
export function blastMarks(scene, track) {
  const map = texture(256, 256, (c) => {
    const g = c.createRadialGradient(128, 128, 8, 128, 128, 124);
    g.addColorStop(0, "#100e0bed");
    g.addColorStop(0.47, "#201b16bf");
    g.addColorStop(0.76, "#33201458");
    g.addColorStop(1, "#30281600");
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 3750; i++) {
      const a = Math.random() * Math.PI * 2,
        d = Math.random() * 119;
      c.fillStyle = "rgba(12,9,6," + (1 - d / 120) * Math.random() * 0.69 + ")";
      c.fillRect(
        128 + d * Math.cos(a),
        128 + d * Math.sin(a),
        1 + Math.random() * 9,
        1 + Math.random() * 4,
      );
    }
  });
  const max = 24,
    segments = 8,
    size = segments * 6;
  const geo = new T.BufferGeometry();
  const position = new T.BufferAttribute(
    new Float32Array(max * size * 3),
    3,
  ).setUsage(T.DynamicDrawUsage);
  const uv = new T.BufferAttribute(new Float32Array(max * size * 2), 2);
  geo.setAttribute("position", position);
  geo.setAttribute("uv", uv);
  geo.setDrawRange(0, 0);
  const mat = new T.MeshBasicMaterial({
    map,
    transparent: true,
    opacity: 0.89,
    depthWrite: false,
    side: T.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -1,
  });
  mat.forceSinglePass = true;
  const mesh = new T.Mesh(geo, mat);
  mesh.frustumCulled = false;
  scene.add(mesh);
  let count = 0;
  return (point, s, radius) => {
    const origin = track.point(s),
      axis = track.at(s);
    const d = point.clone().sub(origin);
    if (d.dot(axis.u) > 3.1) return;
    const x = d.dot(axis.r);
    const width = radius * 0.86;
    const left = Math.max(-9.19, x - width),
      right = Math.min(9.19, x + width);
    if (left >= right) return;
    let index = (count++ % max) * size;
    for (let i = 0; i < segments; i++)
      for (const [off, step] of [
        [left, 0],
        [right, 0],
        [right, 1],
        [left, 0],
        [right, 1],
        [left, 1],
      ]) {
        const t = (i + step) / segments;
        const roadS = s + radius * (t * 2 - 1);
        const p = track.point(roadS, off, track.at(roadS).dirt ? 0.041 : 0.017);
        position.setXYZ(index, p.x, p.y, p.z);
        uv.setXY(index++, 0.5 + (0.5 * (off - x)) / width, t);
      }
    position.needsUpdate = uv.needsUpdate = true;
    geo.setDrawRange(0, Math.min(max, count) * size);
  };
}
