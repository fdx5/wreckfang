// Project the oriented chassis boxes onto both pairs of axle axes.
// Choose the shallowest overlap, including glancing nose-to-door contacts.
const halfLength = 2.325;
export function contactPlane(a, b, dx, dz) {
  const la = a.halfLength ?? halfLength,
    lb = b.halfLength ?? halfLength;
  const reach = la + lb + 1;
  if (Math.abs(dx) > reach || Math.abs(dz) > reach) return null;
  const ca = Math.cos(a.yaw),
    sa = Math.sin(a.yaw),
    cb = Math.cos(b.yaw),
    sb = Math.sin(b.yaw);
  const co = Math.abs(ca * cb + sa * sb),
    si = Math.abs(sa * cb - ca * sb);
  let depth = Infinity,
    nx,
    nz;
  function project(x, z, radius) {
    const d = x * dx + z * dz;
    const penetration = radius - Math.abs(d);
    if (penetration <= 0) return false;
    if (penetration < depth) {
      depth = penetration;
      nx = d < 0 ? -x : x;
      nz = d < 0 ? -z : z;
    }
    return true;
  }
  if (
    !project(ca, -sa, a.halfWidth + b.halfWidth * co + lb * si) ||
    !project(sa, ca, la + lb * co + b.halfWidth * si) ||
    !project(cb, -sb, b.halfWidth + a.halfWidth * co + la * si) ||
    !project(sb, cb, lb + la * co + a.halfWidth * si)
  )
    return null;
  return { nx, nz, depth };
}

// The damage timer only suppresses repeated hits. Resolve penetration
// every physics tick, including after a kill while the wreck is visible.
// A racer must never gain lap distance from a position correction.
export function separateObstacle(track, a, b, plane) {
  const { nx, nz, depth } = plane;
  if (Math.abs(nx) <= Math.abs(nz)) {
    b.s += (depth + 0.002) / nz;
    if (b.spec) b.s = (b.s + track.length) % track.length;
    return;
  }
  const dx = (depth + 0.002) / nx;
  const f = track.at(b.s);
  const old = b.x;
  b.x = Math.min(
    Math.max(
      old + dx * (b.dead ? 1 : 0.52),
      -9.2 - f.widthDelta - Math.min(0, f.works) + b.halfWidth,
    ),
    9.2 + f.widthDelta - Math.max(0, f.works) - b.halfWidth,
  );
  a.x -= dx - (b.x - old);
}

// Limit cutaway to the camera corridor. A car alongside the player
// should stay solid even when its centre is just behind the rear axle.
// Raised while a car between the eye and the player is drawn as a screen
// door. The temporal pass then blends that mask into even transparency.
export const screenDoor = { value: 0 };
export function cameraOcclusion(behind, dx, halfWidth, length = halfLength) {
  const rise = Math.max(
    0,
    Math.min(1, (behind - Math.min(3, length + 0.2)) / 1.7),
  );
  const across = Math.max(
    0,
    Math.min(1, (halfWidth + 0.88 - Math.abs(dx)) / 0.88),
  );
  const fade = rise * across;
  if (fade > 0.001) screenDoor.value = 1;
  return fade;
}

export function resolveContact(a, b, dx, dz, plane) {
  const { nx, nz, depth } = plane;
  const lateral = Math.abs(nx) > Math.abs(nz);
  const dir = Math.sign(lateral ? nx : nz);
  const invA = 1 / a.mass,
    invB = 1 / b.mass,
    reduced = 1 / (invA + invB);
  const vx = a.side - b.side,
    vz = a.v - b.v;
  const closing = vx * nx + vz * nz;
  const difference = vx * nz - vz * nx;
  const push = (depth + 0.002) * reduced * (lateral ? 1 / (nx * nx) : 1);
  a.x -= push * invA * nx;
  b.x += push * invB * nx;
  // Correct the longitudinal overlap at the trailing car only. Never
  // advance a driver across a checkpoint with a penetration correction.
  if (!lateral) {
    const rear = nz > 0 ? a : b;
    rear.s -= (depth + 0.002) * Math.abs(nz);
  }
  if (closing <= 0) return { lateral, dir, closing };
  const restitution = 0.075 + 0.18 * Math.exp(-closing / 9);
  const impulse = (1 + restitution) * closing * reduced;
  const friction =
    Math.sign(difference) *
    Math.min(0.18 * impulse, Math.abs(difference) * reduced);
  const jx = impulse * nx + friction * nz,
    jz = impulse * nz - friction * nx;
  a.side -= jx * invA;
  b.side += jx * invB;
  a.v = Math.max(0, a.v - jz * invA);
  b.v = Math.max(0, b.v + jz * invB);
  const torque = bound(impulse * (nz * dx - nx * dz) * 0.086, 1.65);
  a.tailRate += torque * invA;
  b.tailRate += torque * invB;
  return { lateral, dir, closing };
}
const bound = (x, k) => Math.max(-k, Math.min(k, x));
// The chassis points into the bend before its centre of mass changes lanes.
// Estimate turn-in over the front tyre response time. Saturate the angle
// at low speed, and let a sliding front axle run wide.
export function updateHeading(c, spec, gripLimit, dt) {
  const speed = Math.max(0, c.v);
  const rolling = Math.min(1, speed / 7);
  const heading = Math.atan2(c.side, Math.max(16, speed));
  const response = 0.135 + 0.031 * (spec.axle / 1.47);
  const lead = bound(
    Math.atan2(gripLimit * c.steer * response, Math.max(26, speed)),
    0.175,
  );
  const bite = rolling * (1 - 0.59 * c.slide);
  const turn = bound(heading * 0.95 + (lead + 0.024 * c.steer) * bite, 0.385);
  const desired = bound(turn + c.tail, 0.61);
  const rate = 10 + spec.steer * 0.85;
  c.yaw += (desired - c.yaw) * -Math.expm1(-rate * dt);
}

// The inner knuckle rotates farther than the outer one. Respect the real
// track width, the tandem rear axle centre and the steering lock at speed.
export function wheelAngle(c, spec, x) {
  const wheelbase =
    c.kit === 6 ? 1.593 + (0.56 + spec.axle) * 0.5 : spec.axle * 2;
  const lock = 0.145 + 0.315 / (1 + (c.v / 24) ** 2);
  const rack = bound(c.steer * lock - c.tail * 0.98, 0.455);
  const tangent = Math.tan(rack);
  return Math.atan2(wheelbase * tangent, wheelbase - x * tangent);
}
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
  const road = c.flight
    ? 0
    : (c.off ? 0.045 : frame.dirt && !ice ? 0.023 : 0.004) * motion;
  const wheel = (distance, offset) =>
    road *
    (0.56 * Math.sin(distance * 0.72 + offset) +
      0.29 * Math.sin(distance * 1.38 - offset * 2) +
      0.15 * Math.cos(distance * 2.1));
  const front = wheel(c.s + 1.36, c.x * 0.52),
    rear = wheel(c.s - 1.31, c.x * 0.52);
  const roll = bound(
    (lateral * 0.00172 * travel * c.height) / 1.52 +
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
