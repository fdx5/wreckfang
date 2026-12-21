// Offline terrain bake. Elevation data courtesy of the U.S. Geological Survey,
// via Mapzen Terrain Tiles on AWS. Only the baked fields ship to the browser.
import fs from "node:fs";
import { PNG } from "pngjs";
import {
  columns,
  rings,
  lightWidth,
  lightHeight,
  radiusAt,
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
  [22.211, -159.647, 12, 402, 438, 390, -103, 0, 0.196],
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
// Derive catchment area on the source height field in descending order.
// Spread each cell's flow among descending neighbours. Unlike a random
// displacement, narrow cuts join the main gullies, avoiding a tiled pattern.
// Bake this into BOTH silhouette and illumination at the original byte size.
export function weatherSlopes(dem, pitch, id, width = 1024) {
  const order = Uint32Array.from(dem, (_, i) => i);
  order.sort((a, b) => dem[b] - dem[a]);
  const dirs = [
    1,
    -1,
    width,
    -width,
    width + 1,
    width - 1,
    1 - width,
    -1 - width,
  ];
  const runoff = new Float32Array(dem.length).fill(1);
  const weights = new Float32Array(8);
  const relief = new Float32Array(dem.length);
  for (const i of order) {
    const x = i % width,
      y = (i / width) | 0;
    if (x < 1 || x >= width - 1 || y < 1 || y >= width - 1) continue;
    const h = dem[i];
    let total = 0,
      slope = 0;
    for (let k = 0; k < 8; k++) {
      const descent =
        Math.max(0, h - dem[i + dirs[k]]) * (k < 4 ? 1 : Math.SQRT1_2);
      slope = Math.max(slope, descent);
      total += weights[k] = descent ** 2;
    }
    if (!total) continue;
    const flow = runoff[i] / total;
    for (let k = 0; k < 8; k++) runoff[i + dirs[k]] += weights[k] * flow;
    const steep = ease((slope / pitch - 0.045) / 0.72);
    const cut = Math.min(3.5, Math.log2(1 + runoff[i]) * 0.56);
    // Preserve rock shelves and the coastal waterline. Asymmetry in the
    // local cross section sharpens ridges without spiking individual tips.
    const convex = clamp(
      0.5 +
        (4 * h - dem[i + 1] - dem[i - 1] - dem[i + width] - dem[i - width]) /
          (pitch * 2.8),
    );
    const coast = id === 5 ? ease((h - 1) / 38) : 1;
    const bedding =
      id === 0 ? 0.83 * Math.sin(h * 0.125 + 0.5 * sin(x * 0.17)) : 0;
    const scale = [1.18, 0.87, 1.18, 1.06, 1.28, 1.42][id];
    relief[i] =
      coast *
      steep *
      pitch *
      scale *
      (0.87 + 1.95 * (convex - 0.5) - cut + bedding);
  }
  for (let i = 0; i < dem.length; i++) dem[i] += relief[i];
}

async function bake(id) {
  const [lat, lon, z, cx, cy, range, degrees, base, scale] = areas[id];
  const dem = await mosaic(lat, lon, z);
  const yaw = (degrees * PI) / 180;
  const pitch = (40075017 * cos((lat * PI) / 180)) / 256 / 2 ** z;
  weatherSlopes(dem, pitch, id);
  const [sx, sy, sz] = sunlight[id];
  const rise = (pitch * scale * range) / radiusAt(1);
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
  // Use the same metre scale on every bearing, including the 426 m
  // inner ring. Stretching one valley pixel across the entire ring
  // produces radial streaks and steep, curtain-like valley walls.
  const radius = (t) => (range * radiusAt(t)) / radiusAt(1);
  // Bake the exact surface that the car sees. Moving just the vertices
  // at the inner edge leaves the old valley's shadows painted on the new
  // escarpment. Apply the basin to the source grid before tracing light.
  const floor = id === 5 ? -22 : -94;
  for (let i = 0; i < dem.length; i++) {
    const elevation = dem[i];
    const y =
      id === 5
        ? elevation * scale - 3
        : Math.max(-36, (elevation - base) * scale);
    const r =
      (Math.hypot((i % 1024) - cx, Math.floor(i / 1024) - cy) * radiusAt(1)) /
      range;
    const t =
      (Math.sqrt(Math.max(0, 1510 ** 2 + 2720 * (r - radiusAt(0)))) - 1510) /
      1360;
    const apron =
      id === 5 ? 0.18 + 0.128 * ease(y / 131) : 0.19 + 0.135 * ease(y / 240);
    // Keep the grid in source metres for the ray and slope calculations.
    dem[i] = mix(floor, y, ease((t - 0.016) / apron)) / scale;
  }
  const positions = Buffer.alloc(columns * rings * 2),
    light = Buffer.alloc(lightWidth * lightHeight * 2);
  for (let i = 0; i < columns; i++) {
    const theta = (i * 2 * PI) / columns - yaw;
    for (let j = 0; j < rings; j++) {
      const d = radius(j / (rings - 1));
      const y = sample(cx + sin(theta) * d, cy - cos(theta) * d) * scale;
      positions.writeInt16LE(Math.round(16 * y), 2 * (j * columns + i));
    }
  }
  // Trace the open sky around each sample offline, including ridges that
  // shelter a valley on the side facing away from the sun. Store the
  // visibility with the key light in the original two-channel atlas.
  const bearings = Array.from({ length: 12 }, (_, i) => {
    const a = (i * PI) / 6;
    return [cos(a), sin(a)];
  });
  const fine = process.argv.includes("--peaks");
  const access = fine ? new Uint8Array(1024 * 1024 * 2) : null;
  const field = new Uint8Array(1024 * 1024 * 2);
  for (let y = 0; y < 1024; y++)
    for (let x = 0; x < 1024; x++) {
      if ((x - cx) ** 2 + (y - cy) ** 2 > (range + 3) ** 2) continue;
      const h = dem[x + y * 1024];
      const dx = (sample(x + 1, y) - sample(x - 1, y)) / (2 * pitch);
      const dy = (sample(x, y + 1) - sample(x, y - 1)) / (2 * pitch);
      let shadow = 0,
        blocked = 0;
      for (let d = 1.5; d < 192; d = d * 1.14 + 0.5) {
        const delta = (sample(x + ax * d, y + ay * d) - h) / (d * pitch);
        shadow = Math.max(shadow, ease((delta * rise - sy + 0.038) / 0.087));
        if (shadow === 1) break;
      }
      for (const [u, v] of bearings) {
        let horizon = 0;
        for (const r of [1.5, 3, 6, 12, 24, 48, 96]) {
          const slope =
            ((sample(x + u * r, y + v * r) - h) * rise) / (pitch * r);
          horizon = Math.max(horizon, slope);
        }
        blocked += horizon / Math.hypot(1, horizon);
      }
      // Match the displayed vertical exaggeration and horizontal extent.
      const normalY = 1 / Math.hypot(dx * rise, dy * rise, 1);
      const sun = clamp((sy - (ax * dx + ay * dy) * rise) * normalY);
      const sky = 1 - blocked / bearings.length;
      const ambient = 0.066 + 0.24 * sky * sky;
      const k = (x + y * 1024) * 2;
      if (access) {
        access[k] = Math.round(255 * sky);
        access[k + 1] = Math.round(255 * (1 - shadow));
      }
      field[k] = Math.round(
        255 * clamp(ambient + sun * (0.79 - 0.766 * shadow)),
      );
      field[k + 1] = Math.round(255 * clamp(1.43 * (1 - normalY)));
    }
  if (fine) {
    const { bakePeaks } = await import("./peak-mesh.mjs");
    const bytes = await bakePeaks((angle, t) => {
      const d = radius(t),
        x = cx + sin(angle - yaw) * d,
        y = cy - cos(angle - yaw) * d;
      const k = 2 * (Math.round(x) + Math.round(y) * 1024);
      return [sample(x, y) * scale, access[k] / 255, access[k + 1] / 255];
    });
    fs.mkdirSync("src/peaks", { recursive: true });
    fs.writeFileSync("src/peaks/" + rangeNames[id] + "_hi.bin", bytes);
    console.log(rangeNames[id], bytes.length);
    return;
  }
  for (let i = 0; i < lightWidth; i++) {
    const theta = ((i + 0.5) / lightWidth) * 2 * PI - yaw;
    for (let j = 0; j < lightHeight; j++) {
      const d = radius((j + 0.5) / lightHeight);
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
if (import.meta.main) for (const id of areas.keys()) await bake(id);
