// Offline terrain bake. Elevation data courtesy of the U.S. Geological Survey,
// via Mapzen Terrain Tiles on AWS. Only the baked fields ship to the browser.
import fs from "node:fs";
import { PNG } from "pngjs";
import {
  columns,
  rings,
  lightWidth,
  lightHeight,
  rangeNames,
  sunlight,
} from "../src/range-layout.js";

const areas = [
  // latitude, longitude, tile zoom, centre in tile mosaic, radius, yaw, datum, vertical scale
  [37.2446, -112.9732, 13, 641, 442, 374, -32, 1360, 0.385],
  [40.64, -111.807, 12, 483, 540, 463, -31, 1330, 0.204],
  [37.734, -119.606, 12, 550, 455, 448, -29, 1320, 0.211],
  [46.78, -121.867, 12, 551, 570, 448, 15, 1070, 0.307],
  [48.672, -113.8, 12, 565, 596, 413, -14, 1220, 0.276],
  [22.211, -159.647, 12, 402, 438, 390, -103, 0, 0.276],
];
const cache = ".tmp/dem";
fs.mkdirSync(cache, { recursive: true });
fs.mkdirSync("src/ranges", { recursive: true });
const { sin, cos, PI } = Math;
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const mix = (a, b, t) => a + (b - a) * t;
async function mosaic(lat, lon, z) {
  const n = 2 ** z;
  const x = Math.round(n * (0.5 + lon / 360)) - 2;
  const y =
    Math.round((n * (1 - Math.asinh(Math.tan((lat * PI) / 180)) / PI)) / 2) - 2;
  const dem = new Float32Array(1024 * 1024);
  for (let j = 0; j < 4; j++)
    await Promise.all(
      [0, 1, 2, 3].map(async (i) => {
        const key = [z, x + i, y + j],
          file = cache + "/" + key.join("-") + ".png";
        if (!fs.existsSync(file)) {
          const r = await fetch(
            "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/" +
              key.join("/") +
              ".png",
          );
          if (!r.ok)
            throw Error("DEM tile " + key + " unavailable: " + r.status);
          const bytes = Buffer.from(await r.arrayBuffer());
          PNG.sync.read(bytes);
          fs.writeFileSync(file, bytes);
        }
        const { data, width, height } = PNG.sync.read(fs.readFileSync(file));
        if (width !== 256 || height !== 256)
          throw Error("Unexpected terrain resolution");
        for (let v = 0; v < 256; v++)
          for (let u = 0; u < 256; u++) {
            const k = (v * 256 + u) * 4;
            dem[(v + j * 256) * 1024 + u + i * 256] =
              data[k] * 256 + data[k + 1] + data[k + 2] / 256 - 32768;
          }
      }),
    );
  return dem;
}
async function bake(id) {
  const [lat, lon, z, cx, cy, range, degrees, base, scale] = areas[id];
  const dem = await mosaic(lat, lon, z);
  const yaw = (degrees * PI) / 180;
  const pitch = (40075017 * cos((lat * PI) / 180)) / 256 / 2 ** z;
  const [sx, sy, sz] = sunlight[id];
  const ax = sx * cos(yaw) + sz * sin(yaw),
    ay = sz * cos(yaw) - sx * sin(yaw);
  const sample = (x, y) => {
    x = Math.max(0, Math.min(1022.99, x));
    y = Math.max(0, Math.min(1022.99, y));
    const i = x | 0,
      j = y | 0,
      k = i + 1024 * j;
    return mix(
      mix(dem[k], dem[k + 1], x - i),
      mix(dem[k + 1024], dem[k + 1025], x - i),
      y - j,
    );
  };
  const positions = Buffer.alloc(columns * rings * 2),
    light = Buffer.alloc(lightWidth * lightHeight * 2);
  for (let i = 0; i < columns; i++) {
    const theta = (i * 2 * PI) / columns - yaw;
    for (let j = 0; j < rings; j++) {
      const t = j / (rings - 1),
        d = t * range;
      const elevation = sample(cx + sin(theta) * d, cy - cos(theta) * d);
      const y =
        id === 5
          ? elevation * scale - 3
          : Math.max(-36, (elevation - base) * scale);
      const floor = id === 5 ? -22 : -94;
      positions.writeInt16LE(
        Math.round(16 * mix(floor, y, ease((t - 0.016) / 0.185))),
        2 * (j * columns + i),
      );
    }
  }
  // Cast a ray along the same sun as the race. Combine broader depressions
  // and narrow gullies at three scales to soften the unlit side of the valley.
  const field = new Uint8Array(1024 * 1024 * 2);
  for (let y = 0; y < 1024; y++)
    for (let x = 0; x < 1024; x++) {
      if ((x - cx) ** 2 + (y - cy) ** 2 > (range + 3) ** 2) continue;
      const h = dem[x + y * 1024];
      const dx = (sample(x + 1, y) - sample(x - 1, y)) / (2 * pitch);
      const dy = (sample(x, y + 1) - sample(x, y - 1)) / (2 * pitch);
      let shadow = 0,
        pocket = 0;
      for (let d = 2; d < 136; d = d * 1.25 + 1) {
        const delta = (sample(x + ax * d, y + ay * d) - h) / (d * pitch);
        shadow = Math.max(shadow, ease((delta - sy + 0.055) / 0.17));
      }
      for (const r of [3, 11, 38]) {
        pocket +=
          (sample(x + r, y) +
            sample(x - r, y) +
            sample(x, y + r) +
            sample(x, y - r) -
            4 * h) /
          (r * pitch);
      }
      const normalY = 1 / Math.hypot(dx, dy, 1);
      const sun = clamp((sy - ax * dx - ay * dy) * normalY);
      const ambient = clamp(0.36 - 0.058 * pocket);
      const k = (x + y * 1024) * 2;
      field[k] = Math.round(
        255 * clamp(ambient * 0.62 + sun * (0.76 - 0.62 * shadow)),
      );
      field[k + 1] = Math.round(255 * clamp(1.43 * (1 - normalY)));
    }
  for (let i = 0; i < lightWidth; i++) {
    const theta = ((i + 0.5) / lightWidth) * 2 * PI - yaw;
    for (let j = 0; j < lightHeight; j++) {
      const d = ((j + 0.5) * range) / lightHeight;
      const x = cx + sin(theta) * d,
        y = cy - cos(theta) * d;
      const k = ((x | 0) + (y | 0) * 1024) * 2;
      for (let b = 0; b < 2; b++) {
        const q = k + b;
        light[2 * (j * lightWidth + i) + b] = Math.round(
          mix(
            mix(field[q], field[q + 2], x % 1),
            mix(field[q + 2048], field[q + 2050], x % 1),
            y % 1,
          ),
        );
      }
    }
  }
  fs.writeFileSync(
    "src/ranges/" + rangeNames[id] + ".bin",
    Buffer.concat([positions, light]),
  );
  console.log(rangeNames[id], positions.length + light.length);
}
for (const id of areas.keys()) await bake(id);
