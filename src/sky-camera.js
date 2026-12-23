import { MathUtils } from "three";
const { smoothstep, clamp, lerp } = MathUtils;
const { sin, cos, PI, exp, sign, max, abs } = Math;

// Every act of the skyway has its own shot. Weights come from track
// distance, so a cut can never outlast a fast or a slow pass. All shots
// blend from the chase mount and return to it before the driver has to steer.
export function skyCamera(track, p, frame, point, origin, target, aspect, dt) {
  const { sky } = track;
  if (!sky || !frame.sky) return null;
  const m = frame.station + (p.s - Math.floor(p.s));
  const tall = max(0, p.height - 1.6);
  const narrow = clamp(aspect * 0.93, 0.5, 1);
  let roll = 0,
    zoom = 0,
    weight = 0;
  let view = frame;
  const shot = (w, back, side, rise, ahead, lift) => {
    if (w < 0.0001) return;
    const eye = point
      .clone()
      .addScaledVector(view.f, -back)
      .addScaledVector(view.r, side)
      .addScaledVector(view.u, rise + tall);
    const aim = point
      .clone()
      .addScaledVector(view.f, ahead)
      .addScaledVector(view.u, lift);
    origin.lerp(eye, w);
    target.lerp(aim, w);
    weight = max(weight, w);
  };
  if (p.flight?.guided) {
    const fly = p.flight;
    const q = clamp(fly.x / fly.distance, 0, 1);
    // Follow the car on its own arc, not the slope of the deck below.
    const flat = frame.f.clone().setY(0).normalize();
    const f = flat.clone().multiplyScalar(cos(fly.angle));
    f.y = sin(fly.angle);
    view = { f, r: frame.r, u: frame.r.clone().cross(f).normalize() };
    // Look back across the basin, where the rest of the course lies.
    const inland = (298 - point.x) * frame.r.x + (-123 - point.z) * frame.r.z;
    const side = (fly.lens ??= inland > 0 ? -1 : 1);
    // Another lens every time: a flank, the nose from below, or a crane high
    // above. A long flight pulls the camera further away.
    const style = (fly.style ??= ((p.jumps ?? 1) - 1 + track.id) % 3);
    const [swing, range, rise, lens] = [
      [1.72, 8.1, 3.3, -9],
      [2.55, 8.8, 0.7, -6],
      [0.62, 12.5, 8.6, -4],
    ][style];
    const orbit =
      smoothstep(q, 0.05, 0.3) * (1 - smoothstep(q, 0.6, 0.86)) * narrow;
    const a = swing * orbit,
      wide = lerp(6.3, range + 2.6 * fly.kick, orbit);
    shot(
      1,
      wide * cos(a),
      side * wide * sin(a),
      lerp(1.9, rise, orbit) - 0.7 * smoothstep(q, 0.86, 1),
      lerp(9, style === 2 ? 3.5 : 0.4, orbit),
      lerp(0.2, p.height * 0.42, orbit),
    );
    roll = side * (0.075 + 0.05 * fly.kick) * orbit;
    zoom = lerp(6 + 5 * fly.kick, lens, orbit);
    return { roll, zoom, fixed: true };
  }
  // Crouch behind the bumper on the launch ramp.
  const crouch = smoothstep(m, sky.jump.start - 150, sky.jump.start - 40);
  if (m < sky.jump.start && crouch) {
    shot(crouch * 0.85, 5.3, p.x > 0 ? -0.7 : 0.7, 1.35, 12, 1.15);
    zoom += 9 * crouch;
  }
  if (p.impactTime > 0) {
    const t = 0.55 - p.impactTime;
    const wave = p.landingLoad * exp(-7.5 * t) * sin(26 * t);
    origin.addScaledVector(frame.u, -0.62 * wave);
    target.addScaledVector(frame.u, 0.2 * wave);
    roll += 0.02 * wave;
  }
  for (const a of sky.sections) {
    if (m < a.start - 40 || m > a.end + 40) continue;
    const t = clamp((m - a.start) / (a.end - a.start), 0, 1);
    if (a.type === "tower") {
      // Drop low before the foot of the wall so it fills the sky, then hang
      // under the car on the face and rise over the rim.
      const foot =
        smoothstep(m, a.start - 38, a.start + 10) *
        (1 - smoothstep(m, a.start + 50, a.start + 110));
      const face =
        smoothstep(m, a.start + 50, a.start + 120) *
        (1 - smoothstep(m, a.end - 110, a.end - 30));
      shot(foot * 0.8, 6.4, 0, 1.15, 15, 3.4);
      shot(face * 0.8, 6.6, -1.7, 2.3, 11, 0.7);
      zoom += 9 * foot + 13 * face;
      roll += 0.05 * face * sin(m * 0.012);
    } else if (a.type === "dive") {
      // Rise over the crest first, then fall in behind the car.
      const crest =
        smoothstep(m, a.start - 34, a.start + 18) *
        (1 - smoothstep(m, a.start + 60, a.start + 120));
      const plunge =
        smoothstep(m, a.start + 24, a.start + 80) *
        (1 - smoothstep(m, a.end - 40, a.end + 16));
      shot(crest * 0.8, 7.2, 0, 3.7, 17, -4.2);
      shot(plunge * 0.75, 5.6, 0, 1.9, 15, 0.3);
      zoom += 6 * crest + 17 * plunge;
    } else if (a.type === "loop") {
      for (const [i, ring] of a.rings.entries()) {
        const turn = clamp((m - ring.start) / (ring.end - ring.start), 0, 1);
        if (m < ring.start - 20 || m > ring.end + 20) continue;
        const w =
          smoothstep(m, ring.start - 14, ring.start + 34) *
          (1 - smoothstep(m, ring.end - 38, ring.end + 10)) *
          narrow;
        const side = i % 2 ? -1 : 1;
        shot(w, 6.2, side * 2.9, 2.0, 2.6, p.height * 0.5);
        roll += side * 0.2 * sin(PI * turn) * w;
        zoom -= 3 * w;
      }
    } else if (a.type === "roll") {
      const w = smoothstep(t, 0, 0.14) * (1 - smoothstep(t, 0.84, 1));
      shot(w * 0.7, 6.1, 0, 1.75, 9, 0.8);
      zoom += 11 * w;
      // Let the horizon turn a little later than the car. Over several turns
      // it swings only once, or the picture would never settle.
      roll += (a.turns > 1 ? 0.16 : 0.32) * sin(2 * PI * t) * w * sign(a.side);
    } else if (a.type === "invert") {
      // Low behind the car, so the valley hangs overhead.
      const w = smoothstep(t, 0.06, 0.3) * (1 - smoothstep(t, 0.7, 0.96));
      shot(w * 0.75, 6.3, p.x > 0 ? -1.3 : 1.3, 1.55, 14, 1.5);
      zoom += 9 * w;
    } else if (a.type === "sweep") {
      // Drift from the outer rail to the inner one around the tower.
      const w =
        smoothstep(m, a.start - 6, a.start + 50) *
        (1 - smoothstep(m, a.end - 60, a.end + 6));
      shot(w * 0.66, 6.4, a.dir * -2.1 * cos(PI * t), 2.15, 11, 0.9);
      zoom += 9 * w;
    } else if (a.type === "funnel") {
      // High on the outside: the far wall and the coils below stay in view.
      const w =
        smoothstep(m, a.start + 10, a.start + 90) *
        (1 - smoothstep(m, a.end - 90, a.end - 10));
      shot(w * 0.7, 7.6, a.dir * -1.9, 3.1, 12, a.down ? -0.4 : 1.6);
      zoom += 8 * w;
    } else if (a.type === "wall") {
      const w =
        smoothstep(m, a.start - 6, a.start + 40) *
        (1 - smoothstep(m, a.end - 40, a.end + 6));
      // k > 0 bends to the right: sit on the outside and look through.
      shot(w * 0.62, 6.0, a.dir * -1.5, 1.95, 10, 0.6);
      zoom += 6 * w;
    }
  }
  // The drive in a launch gate pushes the camera back in its mount.
  const push = clamp((p.launcher || 0) / 0.55, 0, 1);
  p.shove = (p.shove ?? 0) + (push - (p.shove ?? 0)) * clamp(dt * 7, 0, 1);
  origin.addScaledVector(frame.f, -0.95 * p.shove);
  zoom += 8.5 * p.shove;
  return { roll, zoom, weight };
}
