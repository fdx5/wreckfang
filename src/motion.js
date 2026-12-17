// Normal impulse in the road frame (metres, seconds, relative mass).
// Never add energy to separating contacts. Send tangential scrub to
// both cars, and use the lever arm to kick the slip-angle spring.
export function resolveContact(a, b, dx, dz, width) {
  const lateral = width - Math.abs(dx) < 4.65 - Math.abs(dz);
  const dir = Math.sign(lateral ? dx : dz) || 1;
  const n = lateral ? "side" : "v",
    tangent = lateral ? "v" : "side";
  const invA = 1 / a.mass,
    invB = 1 / b.mass,
    reduced = 1 / (invA + invB);
  const closing = dir * (a[n] - b[n]);
  const difference = a[tangent] - b[tangent];
  if (lateral) {
    const push = dir * (width + 0.002 - Math.abs(dx)) * reduced;
    a.x -= push * invA;
    b.x += push * invB;
  } else {
    // Avoid awarding a lap or a pickup through positional correction.
    const rear = dir > 0 ? a : b;
    rear.s -= 4.652 - Math.abs(dz);
  }
  if (closing <= 0) return { lateral, dir, closing };
  const restitution = 0.075 + 0.18 * Math.exp(-closing / 9);
  const impulse = (1 + restitution) * closing * reduced;
  const drag =
    Math.sign(difference) *
    Math.min(0.18 * impulse, Math.abs(difference) * reduced);
  a[n] -= dir * impulse * invA;
  b[n] += dir * impulse * invB;
  a[tangent] -= drag * invA;
  b[tangent] += drag * invB;
  a.v = Math.max(0, a.v);
  b.v = Math.max(0, b.v);
  const torque = Math.max(
    -1.65,
    Math.min(1.65, dir * impulse * (lateral ? -dz : dx) * 0.086),
  );
  a.tailRate += torque * invA;
  b.tailRate += torque * invB;
  return { lateral, dir, closing };
}

const bound = (x, k) => Math.max(-k, Math.min(k, x));
export function suspension(car) {
  return {
    lastV: car.v,
    lastSide: car.side,
    roll: 0,
    pitch: 0,
    lift: 0,
    rollRate: 0,
    pitchRate: 0,
    liftRate: 0,
  };
}
export function strike(state, car, part, amount) {
  const strength = Math.min(1.25, amount * 0.029) / Math.sqrt(car.mass);
  const side = part === "left" ? 1 : part === "right" ? -1 : car.hitSide * 0.22;
  state.rollRate = bound(state.rollRate - 2.38 * side * strength, 3);
  state.pitchRate = bound(
    state.pitchRate +
      strength * (part === "front" ? -1.87 : part === "rear" ? 1.87 : -0.33),
    2.45,
  );
  state.liftRate = bound(state.liftRate + 0.93 * strength, 1.72);
}
// Semi-implicit spring integration at <= 1/120 s, independent of display refresh.
export function settleBody(b, c, frame, travel, dt, ice) {
  if (dt <= 0) return;
  const accel = bound((c.v - b.lastV) / dt, 34);
  const lateral = bound((c.side - b.lastSide) / dt + frame.k * c.v * c.v, 40);
  b.lastV = c.v;
  b.lastSide = c.side;
  const motion = Math.min(c.v / 19, 1);
  const road = (c.off ? 0.045 : frame.dirt && !ice ? 0.023 : 0.004) * motion;
  const wheel = (distance, offset) =>
    road *
    (0.56 * Math.sin(distance * 0.72 + offset) +
      0.29 * Math.sin(distance * 1.38 - offset * 2) +
      0.15 * Math.cos(distance * 2.1));
  const front = wheel(c.s + 1.36, c.x * 0.52),
    rear = wheel(c.s - 1.31, c.x * 0.52);
  const roll = bound(
    (-lateral * 0.00142 * travel * c.height) / 1.52 +
      (wheel(c.s, c.x + 0.93) - wheel(c.s, c.x - 0.93)) * 0.39,
    0.098,
  );
  const pitch = bound(accel * 0.00145 * travel + (front - rear) * 0.28, 0.073);
  const lift =
    travel * (front + rear) * 0.55 -
    0.012 * motion * motion * Math.min(1, (c.v * c.v) / 5000);
  const spring = 19 / Math.sqrt(0.44 + 0.56 * travel);
  const steps = Math.ceil(Math.min(dt, 0.1) * 120),
    h = Math.min(dt, 0.1) / steps;
  for (let i = 0; i < steps; i++) {
    b.rollRate += h * spring * ((roll - b.roll) * spring - 1.23 * b.rollRate);
    b.pitchRate +=
      h * spring * ((pitch - b.pitch) * spring - 1.27 * b.pitchRate);
    b.liftRate +=
      h * spring * ((lift - b.lift) * spring * 1.62 - 1.31 * b.liftRate);
    b.roll += h * b.rollRate;
    b.pitch += h * b.pitchRate;
    b.lift += h * b.liftRate;
  }
}
