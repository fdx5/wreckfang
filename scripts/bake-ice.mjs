// Offline only. Pack crevasse depth, a chipped white rim and trapped
// air into a single linear tile. Every operation wraps on both axes.
// To regenerate, install sharp as an offline tool and run this file.
import sharp from "sharp";
const width = 1536;
let seed = 91345;
const random = () =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
const wrap = (n) => ((n % width) + width) % width;
const at = (x, y) => wrap(y) * width + wrap(x);
const seams = new Float32Array(width * width);
const ice = new Float32Array(width * width);
const plates = new Float32Array(width * width);
const history = new Uint16Array(width * width);
const fractures = [];
function propagate(x, y, angle, length, radius, order) {
  const id = fractures.length + 1;
  const path = [];
  fractures.push(path);
  const slope = angle,
    phase = random() * 6.28;
  let target = slope;
  for (let s = 0; s < length; s++) {
    const a = Math.floor(x),
      b = Math.floor(y);
    if (s > 5 && history[at(a, b)] && history[at(a, b)] !== id) break;
    if (random() < 0.041) target = slope + (random() - 0.5) * 0.89;
    angle += 0.24 * (target - angle) + 0.24 * (random() - 0.5);
    x += Math.cos(angle);
    y += Math.sin(angle);
    path.push([x, y, angle]);
    const w =
      radius *
        (0.37 + 0.63 * Math.sqrt(1 - s / length)) *
        (0.91 + 0.22 * Math.cos(phase + s * 0.048)) +
      0.25;
    const size = Math.ceil(w * 2.3 + 2);
    for (let j = -size; j <= size; j++)
      for (let i = -size; i <= size; i++) {
        const d = Math.sqrt((i + a - x) ** 2 + (j + b - y) ** 2);
        if (d > size) continue;
        const k = at(a + i, b + j);
        if (d < 1.2) history[k] = id;
        const l = d / w;
        const energy = Math.min(1, w * 0.38);
        seams[k] = Math.max(
          seams[k],
          energy * Math.max(0, 1 - l * 0.59) ** 1.5,
        );
        ice[k] = Math.max(
          ice[k],
          (1 - Math.min(1, Math.abs(d - w * 0.85) / (1 + w * 0.36))) *
            (0.58 + energy * 0.42),
        );
        plates[k] = Math.max(plates[k], Math.max(0, 1 - l * 0.39) * energy);
      }
  }
  if (order <= 0 || path.length < 25) return;
  for (
    let j = 6 + Math.floor(22 * random());
    j < path.length;
    j += Math.floor(11 + random() * 52)
  ) {
    const [x, y, a] = path[j];
    propagate(
      x,
      y,
      a + (random() < 0.5 ? -1 : 1) * (0.21 + random() * 0.88),
      Math.min(217, length * (0.14 + 0.42 * random())),
      radius * (0.28 + 0.33 * random()),
      order - 1,
    );
  }
}
for (let i = 0; i < 90; i++) {
  const a = 1.63 + 0.99 * (random() - 0.5) + (i % 5 === 0 ? 1.18 : 0);
  const x = width * random(),
    y = width * random();
  const size = i < 10 ? 6 + random() * 3 : 0.7 + random() * 3;
  const len = i < 10 ? 800 : 70 + random() * 360;
  propagate(x, y, a, len, size, 2);
  propagate(x, y, a + Math.PI, len, size, 1);
}
function blur(src, r) {
  const tmp = new Float32Array(src.length),
    dst = new Float32Array(src.length);
  for (let y = 0; y < width; y++) {
    let sum = 0;
    for (let i = -r; i < r; i++) sum += src[at(i, y)];
    for (let x = 0; x < width; x++) {
      sum += src[at(x + r, y)];
      tmp[at(y, x)] = sum / (2 * r + 1);
      sum -= src[at(x - r, y)];
    }
  }
  for (let x = 0; x < width; x++) {
    let sum = 0;
    for (let i = -r; i < r; i++) sum += tmp[at(i, x)];
    for (let y = 0; y < width; y++) {
      sum += tmp[at(y + r, x)];
      dst[at(x, y)] = sum / (2 * r + 1);
      sum -= tmp[at(y - r, x)];
    }
  }
  return dst;
}
const mist = blur(blur(plates, 15), 22);
const shards = blur(ice, 3);
const pack = new Uint8ClampedArray(width * width * 3);
for (let i = 0; i < ice.length; i++) {
  pack[3 * i] = seams[i] * 235 + plates[i] * 39;
  pack[3 * i + 1] = ice[i] * (163 + 89 * random()) + shards[i] * 61;
  pack[3 * i + 2] = mist[i] * 451 + shards[i] * 71;
}
await sharp(pack, { raw: { width, height: width, channels: 3 } })
  .avif({ quality: 74, effort: 6, chromaSubsampling: "4:4:4" })
  .toFile("src/scans/firn-fracture.avif");
