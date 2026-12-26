import * as T from "three";
import { builds } from "./race.js";

// Rear contact points rotated with the body. Smoke and rubber use the same anchors.
export function footprint(c, side, out = [], rear) {
  const x = side * (rear?.x ?? builds[c.kit].width),
    axle = rear?.y ?? builds[c.kit].axle;
  const cos = Math.cos(c.yaw),
    sin = Math.sin(c.yaw);
  out[0] = c.s - axle * cos - x * sin;
  out[1] = c.x + x * cos - axle * sin;
  return out;
}
// The atlas is parameterized by road distance, not world coordinates.
// This keeps the two levels of a loop separate and prevents floating decals.
// RGBA holds compression, displaced soil, rubber and the signed tread offset.
export function wheelTraces(track, maxTextureSize = 4096, clearWater = false) {
  const height = Math.min(
    maxTextureSize,
    track.length * (track.length * 2 <= maxTextureSize ? 2 : 1),
  );
  const density = height / track.length;
  const width = 336,
    perMetre = width / 24;
  const pixels = new Uint8Array(width * height * 4);
  const map = new T.DataTexture(pixels, width, height);
  map.name = "circuit-wheel-traces";
  map.wrapT = T.RepeatWrapping;
  map.magFilter = map.minFilter = T.LinearFilter;
  map.needsUpdate = true;
  // Reuse rear contact coordinates, and coalesce both wheels into one
  // upload per dirty row. Keep the upload within the row for WebGL.
  const previous = [];
  const dirty = new Map();
  const wet = clearWater && track.id === 2;
  const phase = new T.Vector2(1, 0);
  // Paved sections only use B for rubber. Encode the displaced water in
  // the other channels as a premultiplied unit vector and its amplitude.
  // A dot product fades the trail on the GPU, including across the seam.
  // Retire each short span once, before its phase could come around again.
  const queue = [];
  let head = 0;
  function change(row, first, end) {
    const range = dirty.get(row);
    if (range) {
      range.first = Math.min(first, range.first);
      range.end = Math.max(end, range.end);
    } else dirty.set(row, { first, end });
  }
  function drain(now) {
    const angle = (now * Math.PI) / 4;
    phase.set(Math.cos(angle), Math.sin(angle));
    while (
      head < queue.length &&
      (now - queue[head].time > 2.5 || now < queue[head].time)
    ) {
      const { time, row, first, end } = queue[head++];
      if (track.at((row + 0.5) / density).dirt) continue;
      let changed = false;
      for (let j = first; j < end; j++) {
        const k = 4 * (row * width + j),
          a = pixels[k + 3];
        if (!a) continue;
        const dot =
          (2 * pixels[k] - a) * phase.x + (2 * pixels[k + 1] - a) * phase.y;
        if (now >= time && now - time < 5 && dot > -0.26 * a) continue;
        pixels[k] = pixels[k + 1] = pixels[k + 3] = 0;
        changed = true;
      }
      if (changed) change(row, first, end);
    }
    if (head > 1024) {
      queue.splice(0, head);
      head = 0;
    }
  }
  function stamp(y, x, loose, stress, water, now, halfWidth) {
    const row = ((y % height) + height) % height;
    if (wet) {
      loose = track.at((row + 0.5) / density).dirt;
      if (loose) water = 0;
    }
    const mid = width * 0.5 + x * perMetre - 0.5;
    const radius = halfWidth + 0.058 * stress;
    const span = Math.max(5, Math.ceil((radius + 0.123) * perMetre));
    const first = Math.max(0, Math.floor(mid - span)),
      end = Math.min(width, Math.ceil(mid + span + 1));
    if (first >= end) return;
    let changed = false;
    for (let j = first; j < end; j++) {
      const k = 4 * (row * width + j);
      const u = (j - mid) / perMetre;
      const d = Math.abs(u);
      const core = 1 - T.MathUtils.smoothstep(d, radius * 0.48, radius + 0.039);
      const pressure = loose ? Math.round(core * (165 + 90 * stress)) : 0;
      const lip = loose
        ? Math.round(
            230 *
              (1 -
                T.MathUtils.smoothstep(
                  Math.abs(d - radius - 0.038),
                  0.005,
                  0.085,
                )),
          )
        : 0;
      const rubber = Math.round(255 * core * stress);
      // With less than 14 levels of coverage the quantized phase error
      // can exceed the retirement margin. Omit that faint outer fringe.
      const load = Math.round(core * water * 255);
      if (load >= 14) {
        pixels[k] = Math.round(load * (0.5 + 0.5 * phase.x));
        pixels[k + 1] = Math.round(load * (0.5 + 0.5 * phase.y));
        pixels[k + 2] = Math.max(pixels[k + 2], rubber);
        pixels[k + 3] = load;
        changed = true;
        continue;
      }
      if (
        pressure > pixels[k] ||
        lip > pixels[k + 1] ||
        rubber > pixels[k + 2]
      ) {
        if (pressure > pixels[k])
          pixels[k + 3] = Math.round(
            127.5 + Math.max(-1, Math.min(1, u / 0.22)) * 127.5,
          );
        pixels[k] = Math.max(pixels[k], pressure);
        pixels[k + 1] = Math.max(pixels[k + 1], lip);
        pixels[k + 2] = Math.max(pixels[k + 2], rubber);
        changed = true;
      }
    }
    if (!changed) return;
    if (water) queue.push({ time: now, row, first, end });
    change(row, first, end);
  }
  function update(race, fleet) {
    dirty.clear();
    const now = race.t ?? 0;
    if (wet) drain(now);
    // Ground view remaps stations across the skyway. Read the projected
    // car, using the render model only for its fixed tyre dimensions.
    const racers = race.cars.length;
    const total = racers + (fleet?.length ?? 0);
    for (let i = 0; i < total; i++) {
      const traffic = i >= racers;
      const c = traffic ? race.traffic[i - racers] : race.cars[i];
      const rear = traffic ? fleet[i - racers]?.rear : null;
      if (
        traffic &&
        (!rear || c.alpha < 0.65 || Math.abs(race.gap(race.player, c)) > 90)
      ) {
        previous[2 * c.id] = previous[2 * c.id + 1] = null;
        continue;
      }
      const f = track.at(c.s);
      const stress = Math.max(
        T.MathUtils.smoothstep(c.scrub ?? 0, 0.11, 0.82),
        c.braking ? 0.21 : 0,
      );
      const loose = f.dirt || track.id === 3;
      const water =
        wet && !loose ? T.MathUtils.smoothstep(Math.abs(c.v), 3, 35) : 0;
      const rolling =
        !(c.flight || c.dead || c.ghost || f.gap) && Math.abs(c.v) > 1;
      for (let side = -1; side <= 1; side += 2) {
        const key = c.id * 2 + (side === 1 ? 1 : 0);
        if (!rolling) {
          previous[key] = null;
          continue;
        }
        const prev = previous[key];
        if (!prev) {
          previous[key] = footprint(c, side, [], rear);
          continue;
        }
        const oldS = prev[0],
          oldX = prev[1];
        const [s, x] = footprint(c, side, prev, rear);
        if (!loose && !stress && !water) continue;
        let ds = s - oldS;
        ds -= Math.round(ds / track.length) * track.length;
        if (!ds || Math.abs(ds) > 6 || Math.abs(x - oldX) > 2.4) continue;
        const start = (s - ds) * density;
        const dir = Math.sign(ds);
        // Sample each row centre once, independently of frame rate.
        for (
          let y = Math.floor(start * dir + 0.5);
          y + 0.5 <= s * density * dir;
          y++
        ) {
          const t = ((y + 0.5) * dir - start) / (ds * density);
          stamp(
            dir === 1 ? y : -1 - y,
            oldX + t * (x - oldX),
            loose,
            stress,
            water,
            now,
            rear ? T.MathUtils.clamp(rear.z, 0.092, 0.31) : 0.127,
          );
        }
      }
    }
    if (dirty.size) {
      for (const [row, { first, end }] of dirty)
        map.addUpdateRange(4 * (row * width + first), 4 * (end - first));
      map.needsUpdate = true;
    }
  }
  return { map, update, phase };
}
