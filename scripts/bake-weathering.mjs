// Six metres of seamless physical wear. Pack crack depth, spalling and
// aggregate relief separately so the same field can weather several surfaces.
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";
const n = 1024,
  image = new PNG({ width: n, height: n }),
  pixels = image.data;
const { sin, cos, PI, max, min, floor, ceil, hypot } = Math;
let seed = 7319;
const unit = () =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
const wrap = (x) => x & (n - 1);
for (let i = 3; i < pixels.length; i += 4) pixels[i] = 255;
function chip(x, y, r, k, angle, channel, power) {
  const c = cos(angle),
    s = sin(angle);
  const reach = ceil(r + 1);
  for (let i = floor(x) - reach; i <= x + reach; i++) {
    for (let j = floor(y) - reach; j <= y + reach; j++) {
      const dx = i - x,
        dy = j - y;
      const u = dx * c + dy * s,
        v = (dy * c - dx * s) / k;
      const d = hypot(u, v);
      const boundary =
        r * (1 + 0.11 * sin(u * 1.7 + v * 1.07) + 0.08 * sin(v * 3.1 - u));
      const weight = min(1, max(0, boundary - d + 0.6));
      if (!weight) continue;
      const at = 4 * (wrap(j) * n + wrap(i)) + channel;
      pixels[at] = max(pixels[at], floor(power * weight));
    }
  }
}
function fracture(x, y, heading, len, width, depth) {
  let angle = heading;
  while (len > 0) {
    const step = 3 + unit() * 7;
    angle += 0.21 * (heading - angle) + 0.91 * (unit() - 0.5);
    const a = angle + (unit() - 0.5) * 0.69;
    for (let j = 0; j < step; j++) {
      const dx = x + j * cos(a),
        dy = y + j * sin(a);
      chip(dx, dy, width * (0.57 + 0.65 * unit()), 1, 0, 0, 234);
      if (unit() < 0.23)
        chip(
          dx,
          dy,
          width + unit() * 3,
          0.33 + unit() * 0.54,
          a,
          1,
          91 + unit() * 139,
        );
    }
    x += step * cos(a);
    y += step * sin(a);
    len -= step;
    if (depth && unit() < 0.092)
      fracture(
        x,
        y,
        angle + (unit() < 0.5 ? 1 : -1) * (0.58 + unit() * 0.94),
        min(len, 38 + unit() * 128),
        width * 0.7,
        depth - 1,
      );
    width *= 0.99;
  }
}
for (let i = 0; i < 23; i++)
  fracture(
    unit() * n,
    unit() * n,
    unit() * 2 * PI,
    84 + unit() * 471,
    0.84 + unit() * 2.17,
    2,
  );
for (let i = 0; i < 186; i++) {
  const x = unit() * n,
    y = unit() * n,
    r = 4 + unit() ** 2 * 33,
    angle = unit() * PI;
  for (let j = 0; j < 90; j++) {
    const a = unit() * 2 * PI,
      d = r * unit() ** 0.56,
      u = d * cos(a),
      v = d * sin(a) * 0.55;
    chip(
      x + u * cos(angle) - v * sin(angle),
      y + u * sin(angle) + v * cos(angle),
      1 + unit() * r * 0.32,
      0.47 + unit() * 0.52,
      a,
      1,
      80 + unit() * 167,
    );
  }
}
for (let i = 0; i < 29700; i++) {
  const x = unit() * n,
    y = unit() * n,
    r = 0.72 + unit() ** 4 * 4;
  chip(x, y, r, 0.46 + 0.53 * unit(), unit() * PI, 2, 65 + 180 * unit());
}
writeFileSync(
  new URL("../src/weathering.png", import.meta.url),
  PNG.sync.write(image, { colorType: 2 }),
);
