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
  const shot = (w, back, side, rise, ahead, lift) => {
    if (w < 0.0001) return;
    const eye = point
      .clone()
      .addScaledVector(frame.f, -back)
      .addScaledVector(frame.r, side)
      .addScaledVector(frame.u, rise + tall);
    const aim = point
      .clone()
      .addScaledVector(frame.f, ahead)
      .addScaledVector(frame.u, lift);
    origin.lerp(eye, w);
    target.lerp(aim, w);
    weight = max(weight, w);
  };
  if (p.flight?.guided) {
    const q = clamp((p.s - p.flight.lip) / p.flight.span, 0, 1);
    // Track out to the side of the car, look down across the valley, and
    // settle behind it again well before the landing.
    const orbit =
      smoothstep(q, 0.05, 0.34) * (1 - smoothstep(q, 0.56, 0.86)) * narrow;
    // Look back across the basin, where the rest of the course lies.
    const inland = (298 - point.x) * frame.r.x + (-123 - point.z) * frame.r.z;
    const side = (p.flight.lens ??= inland > 0 ? -1 : 1);
    const a = 1.72 * orbit;
    const range = lerp(6.3, 8.1, orbit);
    shot(
      1,
      range * cos(a),
      side * range * sin(a),
      lerp(1.9, 3.3, orbit) - 0.7 * smoothstep(q, 0.86, 1),
      lerp(9, 0.4, orbit),
      lerp(0.2, p.height * 0.42, orbit),
    );
    roll = side * 0.075 * orbit;
    zoom = lerp(6, -9, orbit);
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
    if (a.type === "dive") {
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
      // Let the horizon turn a little later than the car.
      roll += 0.32 * sin(2 * PI * t) * w * sign(sky.rolls[0]?.side || 1);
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
