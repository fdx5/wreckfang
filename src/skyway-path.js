import { Vector3 } from "three";

// Suspended stunt course, authored as plan-view legs and spliced into the
// ground circuit. Headings are degrees clockwise from north (-z). Every leg
// ends at height y. The last approach is solved, so the course always closes
// on the ground road with a matching position, direction and grade.
const { PI, sin, cos, atan2, sqrt, abs, max, min, round, hypot } = Math;
const rad = PI / 180;
const mod = (a) => ((a % (2 * PI)) + 2 * PI) % (2 * PI);
const clamp = (x, a = 0, b = 1) => max(a, min(b, x));
const ease = (t) => t * t * (3 - 2 * t);
const to = (x, z, heading, y, r = 120, wall) => ({
  kind: "to",
  x,
  z,
  heading: heading * rad,
  y,
  r,
  wall,
});
const turn = (deg, r, y, wall) => ({ kind: "turn", deg, r, y, wall });
const go = (length, y) => ({ kind: "go", length, y });
const jump = (length, y, slope = 0.42) => ({ kind: "jump", length, y, slope });
// One wide double helix, or a pair that steps out and back again.
const loop = (radius, turns = 1, side = 1) => ({
  kind: "loop",
  radius,
  turns,
  side,
});
// A near-vertical face: two arcs of radius r around a straight pitch. The
// course climbs or drops dy at the given angle and leaves level.
const pitch = (angle, dy, r = 70) => ({ kind: "pitch", angle, dy, r });
// The long slope every flight comes down on. Slow cars land near its crest,
// fast ones far down.
const hill = (length, y) => ({ kind: "hill", length, y });
const roll = (length, y, side = 1, turns = 1) => ({
  kind: "roll",
  length,
  y,
  side,
  turns,
});
// Half a turn, a long run hanging from the underside, and half a turn back.
const invert = (length, y, side = 1) => ({
  kind: "roll",
  length,
  y,
  side,
  turns: 1,
  hold: 0.34,
});
// A spiral on the inside of a cone, wide to narrow or the other way round.
// Radius and height change together, so the banked road lies flush on it.
const funnel = (deg, r, to, y) => ({ kind: "funnel", deg, r, to, y });
// A level sweep on a near-vertical bank around one centre.
const carousel = (deg, r, y, wall = 1.36) => ({
  ...turn(deg, r, y, wall),
  sweep: true,
});
// Constant rate between two soft ends of share w.
const glideIn = (t, w) => {
  const peak = 1 / (1 - w);
  if (t < w) return (peak * t * t) / (2 * w);
  if (t > 1 - w) return 1 - (peak * (1 - t) ** 2) / (2 * w);
  return peak * (t - w / 2);
};
// Share of the full rotation at t along a corkscrew.
export const twist = ({ turns = 1, hold = 0 }, t) => {
  if (hold) {
    const w = (1 - hold) / 2;
    return t < 0.5
      ? 0.5 * ease(clamp(t / w))
      : 1 - 0.5 * ease(clamp((1 - t) / w));
  }
  return turns > 1 ? glideIn(t, 0.2) : ease(t);
};

// leave/join: metres before the start line where the ground road hands over.
// Every circuit has its own running order and one signature that no other
// circuit repeats. Exactly one jump each, with its own reach and kick.
export const skyways = [
  // Canyon: straight up a cliff, the longest jump, down a second cliff and
  // through a triple corkscrew along the gorge.
  {
    leave: 640,
    glide: [235, 74],
    join: 130,
    lead: [130, 118],
    legs: [
      to(170, -70, -15, 50, 130),
      to(-222, -340, 0, 66, 130),
      pitch(78, 350, 62),
      to(-96, -640, 90, 422, 100),
      go(40, 432),
      jump(460, 354, 0.44),
      hill(365),
      turn(90, 104, 240, 0.95),
      pitch(76, -184, 66),
      go(92, 56),
      roll(450, 58, 1, 3),
      go(40, 60),
      turn(90, 112, 78, 1.0),
    ],
  },
  // Refinery: the double loop comes first, then a grand carousel around the
  // blast furnace winds up to a flat, fast jump.
  {
    leave: 560,
    glide: [180, 72],
    join: 126,
    lead: [84, 110],
    legs: [
      to(70, 226, -78, 32, 80),
      to(-215, 60, 0, 42, 105),
      go(124, 40),
      loop(33, 2),
      go(130, 42),
      pitch(62, 96, 60),
      go(40, 142),
      carousel(450, 100, 204),
      go(60, 216),
      jump(380, 164, 0.4),
      hill(330),
      turn(80, 104, 62, 1.05),
      pitch(60, -26, 32),
      turn(-60, 96, 40, 1.05),
      turn(120, 100, 44, 1.05),
    ],
  },
  // Storm front: climb the inside of a tornado, from its foot to the rim.
  {
    leave: 560,
    glide: [180, 90],
    r: 120,
    join: 130,
    lead: [130, 80],
    legs: [
      to(-205, 90, 0, 44, 110),
      funnel(720, 42, 114, 152),
      to(-30, -600, 95, 214, 120),
      go(40, 224),
      jump(360, 184, 0.5),
      hill(330),
      turn(85, 112, 84, 0.95),
      pitch(58, -36, 36),
      go(60, 48),
      turn(160, 98, 68, 1.18),
      turn(-160, 92, 80, 1.18),
      go(40, 85),
    ],
  },
  // Glacier: the steepest wall, a run hanging under the ice shelf, a stepped
  // plunge and two giant rings.
  {
    leave: 690,
    glide: [235, 94],
    join: 120,
    lead: [130, 110],
    legs: [
      to(-195, -90, 0, 60, 120),
      pitch(80, 236, 80),
      go(88, 298),
      invert(290, 302),
      go(40, 303),
      turn(98, 110, 312),
      go(40, 322),
      jump(430, 252),
      hill(350),
      turn(88, 104, 148, 1.1),
      pitch(68, -62, 42),
      go(30, 84),
      pitch(68, -50, 42),
      go(90, 32),
      loop(45),
      go(110, 32),
      loop(45, 1, -1),
      go(90, 36),
      turn(90, 112, 50),
    ],
  },
  // Forest: a fourfold corkscrew between the trunks, a watchtower spiral and
  // a slalom of wall rides through the crowns.
  {
    leave: 525,
    glide: [240, 60],
    r: 105,
    join: 120,
    lead: [130, 70],
    legs: [
      to(-205, 105, 0, 62, 100),
      go(60, 62),
      roll(620, 66, -1, 4),
      go(40, 68),
      pitch(58, 84, 60),
      turn(462, 84, 212, 1.0),
      go(50, 224),
      jump(350, 180, 0.36),
      hill(330),
      turn(113, 96, 88, 1.1),
      turn(-95, 84, 68, 1.15),
      turn(95, 84, 62, 1.15),
      turn(-70, 84, 58, 1.15),
      turn(90, 96, 54, 1.05),
    ],
  },
  // Coast: three breakers, each higher than the last, and a whirlpool that swallows the
  // road before the last run hangs over the reef.
  {
    leave: 620,
    glide: [180, 72],
    join: 130,
    lead: [100, 90],
    legs: [
      to(215, 40, -31, 58, 105),
      pitch(46, 74, 66),
      pitch(40, -34, 60),
      pitch(52, 104, 66),
      pitch(40, -38, 60),
      pitch(60, 150, 66),
      turn(120, 105, 322),
      go(40, 330),
      jump(420, 246, 0.34),
      hill(330),
      go(30, 138),
      funnel(810, 122, 42, 58),
      go(90, 56),
      invert(280, 54),
      go(50, 52),
      turn(90, 110, 46),
    ],
  },
];

function curvePoints(x, z, h, dir, r, length, out) {
  // dir +1 turns right.
  const steps = max(1, round(length));
  for (let i = 1; i <= steps; i++) {
    const a = h + (dir * ((length * i) / steps)) / r;
    out.push([
      x + dir * r * (cos(h) - cos(a)),
      z - dir * r * (sin(a) - sin(h)),
    ]);
  }
  const a = h + (dir * length) / r;
  return [...out.at(-1), a];
}
// Polar spiral that starts and ends square to its radius.
function spiral([x, z, h], { deg, r, to, y }, y0, out) {
  const dir = Math.sign(deg),
    total = abs(deg) * rad,
    w = 0.26;
  const cx = x + dir * r * cos(h),
    cz = z + dir * r * sin(h);
  const heights = [];
  const put = (q) => {
    const t = glideIn(q / total, w),
      rho = r + (to - r) * t,
      a = h + dir * q;
    out.push([cx - dir * rho * cos(a), cz - dir * rho * sin(a)]);
    heights.push([0, (y - y0) * t]);
  };
  let q = 0;
  for (;;) {
    const e = 1e-4,
      rho = r + (to - r) * glideIn(q / total, w);
    const next = r + (to - r) * glideIn(min(1, (q + e) / total), w);
    q += 1 / hypot(rho, (next - rho) / e);
    if (q > total - 0.5 / to) break;
    put(q);
  }
  put(total);
  return { pose: [...out.at(-1), h + dir * total], heights, centre: [cx, cz] };
}
// Shortest pair of equal arcs joined by a straight.
export function dubins([x, z, h], [tx, tz, th], r) {
  let best = null;
  const centre = (px, pz, a, d) => [px + d * r * cos(a), pz + d * r * sin(a)];
  for (const a of [-1, 1])
    for (const b of [-1, 1]) {
      const [ax, az] = centre(x, z, h, a),
        [bx, bz] = centre(tx, tz, th, b);
      const dx = bx - ax,
        dz = bz - az,
        d = hypot(dx, dz);
      let heading = atan2(dx, -dz),
        straight = d;
      if (a !== b) {
        if (d < 2 * r) continue;
        straight = sqrt(d * d - 4 * r * r);
        heading += a * Math.asin((2 * r) / d);
      }
      const first = mod(a * (heading - h)),
        last = mod(b * (th - heading));
      const tidy = (v) => (v > 2 * PI - 1e-6 ? 0 : v);
      const p = [a, tidy(first) * r, straight, b, tidy(last) * r];
      const total = p[1] + p[2] + p[4];
      if (!best || total < best.total) best = { total, p, heading };
    }
  return best;
}
function straightPoints(x, z, h, length, out) {
  const steps = max(1, round(length));
  for (let i = 1; i <= steps; i++) {
    const d = (length * i) / steps;
    out.push([x + d * sin(h), z - d * cos(h)]);
  }
  return [x + length * sin(h), z - length * cos(h), h];
}
// Profile of a pitch, one point per metre of road.
function pitchProfile({ angle, dy, r }) {
  let a = angle * rad;
  const height = abs(dy);
  // A low step never reaches the full angle.
  if (2 * r * (1 - cos(a)) > height) a = Math.acos(1 - height / (2 * r));
  const face = (height - 2 * r * (1 - cos(a))) / sin(a);
  const arc = r * a,
    total = 2 * arc + face;
  const steps = round(total),
    out = [];
  for (let i = 1; i <= steps; i++) {
    const q = (total * i) / steps;
    let x, y;
    if (q < arc) [x, y] = [r * sin(q / r), r * (1 - cos(q / r))];
    else if (q < arc + face)
      [x, y] = [
        r * sin(a) + (q - arc) * cos(a),
        r * (1 - cos(a)) + (q - arc) * sin(a),
      ];
    else {
      const b = (total - q) / r;
      x = 2 * r * sin(a) + face * cos(a) - r * sin(b);
      y = height - r * (1 - cos(b));
    }
    out.push([x, y * Math.sign(dy)]);
  }
  return out;
}
function smooth(values, sigma, weight = () => 1) {
  const reach = Math.ceil(sigma * 2.6);
  const kernel = [];
  for (let i = -reach; i <= reach; i++)
    kernel.push(Math.exp((-0.5 * i * i) / (sigma * sigma)));
  const last = values.length - 1;
  return values.map((v, i) => {
    let sum = 0,
      total = 0;
    for (let j = -reach; j <= reach; j++) {
      const w = kernel[j + reach];
      sum += w * values[clamp(i + j, 0, last)];
      total += w;
    }
    return v + (sum / total - v) * weight(i);
  });
}
// Monotone cubic through the height keys. Launch and landing grades are fixed.
function heights(keys, count) {
  const m = keys.map((k, i) => {
    if (k.slope !== undefined) return k.slope;
    if (!i || i === keys.length - 1) return 0;
    const a = keys[i - 1],
      b = keys[i + 1];
    const s = (k.y - a.y) / (k.d - a.d),
      t = (b.y - k.y) / (b.d - k.d);
    if (s * t <= 0) return 0;
    const u = 2 * (b.d - k.d) + (k.d - a.d),
      v = b.d - k.d + 2 * (k.d - a.d);
    return (u + v) / (u / s + v / t);
  });
  const out = new Array(count);
  let j = 0;
  for (let i = 0; i < count; i++) {
    while (j < keys.length - 2 && i > keys[j + 1].d) j++;
    const a = keys[j],
      b = keys[j + 1],
      h = b.d - a.d,
      t = clamp((i - a.d) / h);
    const t2 = t * t,
      t3 = t2 * t;
    out[i] =
      a.y * (2 * t3 - 3 * t2 + 1) +
      h * m[j] * (t3 - 2 * t2 + t) +
      b.y * (3 * t2 - 2 * t3) +
      h * m[j + 1] * (t3 - t2);
  }
  return out;
}

export function skyPath(id, ground) {
  const spec = skyways[id],
    n = ground.length;
  const leave = n - spec.leave,
    join = n - spec.join;
  const [out, back] = spec.lead;
  const road = (i) => ground[i];
  const headingAt = (i) => {
    const a = road(i - 3).p,
      b = road(i + 3).p;
    return atan2(b.x - a.x, -(b.z - a.z));
  };
  const plan = [];
  const keys = [];
  const marks = [];
  const walls = [];
  const faces = [];
  for (let i = leave; i <= leave + out; i++)
    plan.push([road(i).p.x, road(i).p.z]);
  let pose = [...plan.at(-1), headingAt(leave + out)];
  const y0 = road(leave).p.y,
    lift = 22;
  keys.push({ d: 0, y: y0, slope: road(leave).f.y });
  keys.push({ d: out, y: road(leave + out).p.y + lift });
  const target = [
    road(join - back).p.x,
    road(join - back).p.z,
    headingAt(join - back),
  ];
  const arcTo = (goal, r) => {
    const { p, heading } = dubins(pose, goal, r);
    if (p[1] > 0.5) pose = curvePoints(...pose, p[0], r, p[1], plan);
    pose[2] = heading;
    if (p[2] > 0.5) pose = straightPoints(...pose, p[2], plan);
    if (p[4] > 0.5) pose = curvePoints(...pose, p[3], r, p[4], plan);
    pose = [...goal];
  };
  for (let leg of spec.legs) {
    const from = plan.length - 1;
    if (leg.kind === "to") arcTo([leg.x, leg.z, leg.heading], leg.r);
    else if (leg.kind === "turn")
      pose = curvePoints(
        ...pose,
        Math.sign(leg.deg),
        leg.r,
        abs(leg.deg) * rad * leg.r,
        plan,
      );
    else if (leg.kind === "loop") {
      marks.push({ ...leg, type: "loop", d: from });
      continue;
    } else if (leg.kind === "pitch") {
      const start = keys.at(-1);
      start.slope = 0;
      const [x, z, h] = pose;
      const profile = pitchProfile(leg);
      for (const [d] of profile) plan.push([x + d * sin(h), z - d * cos(h)]);
      pose = [...plan.at(-1), h];
      const end = plan.length - 1;
      faces.push({ from, y: start.y, profile });
      keys.push({ d: end, y: start.y + leg.dy, slope: 0 });
      marks.push({ type: "pitch", d: from, end, up: leg.dy > 0 });
      continue;
    } else if (leg.kind === "funnel") {
      const start = keys.at(-1);
      start.slope = 0;
      const cone = spiral(pose, leg, start.y, plan);
      pose = cone.pose;
      const end = plan.length - 1;
      faces.push({ from, y: start.y, profile: cone.heights });
      keys.push({ d: end, y: leg.y, slope: 0 });
      // The road lies in the surface of the cone.
      const lean = atan2(abs(leg.y - start.y), abs(leg.to - leg.r));
      walls.push([from, end, lean]);
      marks.push({
        type: "funnel",
        d: from,
        end,
        lean,
        centre: cone.centre,
        radii: [leg.r, leg.to],
        levels: [start.y, leg.y],
        turns: abs(leg.deg) / 360,
        dir: Math.sign(leg.deg),
      });
      continue;
    } else pose = straightPoints(...pose, leg.length, plan);
    const end = plan.length - 1;
    if (leg.sweep)
      marks.push({
        type: "sweep",
        d: from,
        end,
        turns: abs(leg.deg) / 360,
        dir: Math.sign(leg.deg),
      });
    if (leg.wall) walls.push([from, end, leg.wall]);
    if (leg.kind === "jump") {
      const start = keys.at(-1);
      start.slope = leg.slope;
      const span = end - from;
      keys.push({
        d: end,
        y: leg.y,
        slope: (2 * (leg.y - start.y)) / span - leg.slope,
      });
      marks.push({ type: "jump", d: from, end, slope: leg.slope });
    } else {
      // By default a hill falls just steeply enough to meet the glide slope.
      if (leg.kind === "hill")
        leg = {
          ...leg,
          y: leg.y ?? keys.at(-1).y + (keys.at(-1).slope * leg.length) / 2.4,
        };
      keys.push({ d: end, y: leg.y });
      if (leg.kind === "hill") {
        // Starts on the glide slope of the slowest car and runs out level.
        const start = keys.at(-2),
          n = end - from,
          power = (start.slope * n) / (leg.y - start.y);
        faces.push({
          from,
          y: start.y,
          profile: Array.from({ length: n }, (_, i) => [
            0,
            (leg.y - start.y) * (1 - (1 - (i + 1) / n) ** power),
          ]),
        });
        keys.at(-1).slope = 0;
        marks.push({ type: "hill", d: from, end });
      }
      if (leg.kind === "roll")
        marks.push({
          type: "roll",
          d: from,
          end,
          side: leg.side,
          turns: leg.turns,
          hold: leg.hold,
        });
    }
  }
  arcTo(target, spec.r ?? 105);
  // Hold the last height over the rocks, then drop onto the road.
  keys.push({ d: plan.length - 1 - spec.glide[0], y: spec.glide[1] });
  keys.push({ d: plan.length - 1, y: road(join - back).p.y + 13 });
  for (let i = join - back + 1; i <= join; i++)
    plan.push([road(i).p.x, road(i).p.z]);
  const last = plan.length - 1;
  keys.push({ d: last, y: road(join).p.y, slope: road(join).f.y });

  // Ease the change of curvature. Both ends stay on the ground alignment.
  const hold = (i) => ease(clamp(min(i - 50, last - 50 - i) / 60));
  const xs = smooth(
    plan.map((p) => p[0]),
    13,
    hold,
  );
  const zs = smooth(
    plan.map((p) => p[1]),
    13,
    hold,
  );
  const flight = marks.find((m) => m.type === "jump");
  const free = (i) =>
    hold(i) *
    clamp(
      (i < flight.d ? flight.d - i : i > flight.end ? i - flight.end : 0) / 25,
    );
  const profile = heights(keys, last + 1);
  for (const f of faces)
    f.profile.forEach(([, y], i) => (profile[f.from + 1 + i] = f.y + y));
  const ys = smooth(profile, 7, free);
  let bank = plan.map((_, i) => {
    if (i < 4 || i > last - 4) return 0;
    const a = atan2(xs[i] - xs[i - 4], zs[i] - zs[i - 4]),
      b = atan2(xs[i + 4] - xs[i], zs[i + 4] - zs[i]);
    return atan2(sin(a - b), cos(a - b)) / 4;
  });
  const curve = smooth(bank, 6);
  bank = curve.map((k, i) => {
    const wall = walls.find(([a, b]) => i >= a && i <= b);
    return clamp(
      k * (wall ? 190 : 74),
      -(wall?.[2] ?? 0.66),
      wall?.[2] ?? 0.66,
    );
  });
  bank = smooth(bank, 16, (i) => 1).map((b, i) => {
    const h = clamp(min(i - 60, last - 60 - i) / 70);
    return b * ease(h);
  });

  // One frame per metre of road surface, including steep grades.
  const pts = [],
    lean = [],
    bend = [],
    at = [];
  let total = 0;
  for (let i = 1; i <= last; i++)
    total += hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1], zs[i] - zs[i - 1]);
  // Spread the remainder, so the last frame meets the ground road exactly.
  const spacing = total / round(total);
  let travelled = 0,
    next = 0;
  for (let i = 0; i <= last; i++) {
    const step = i
      ? hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1], zs[i] - zs[i - 1])
      : 0;
    while (next <= travelled + step + 1e-6) {
      const t = step ? (next - travelled) / step : 0,
        j = max(0, i - 1);
      const mix = (a) => a[j] + (a[i] - a[j]) * t;
      pts.push(new Vector3(mix(xs), mix(ys), mix(zs)));
      lean.push(mix(bank));
      bend.push(mix(curve));
      next += spacing;
    }
    travelled += step;
    at[i] = pts.length - 1;
  }
  const features = marks.map((m) => ({
    ...m,
    start: at[m.d],
    end: m.end === undefined ? at[m.d] : at[m.end],
  }));
  const axes = [];
  const up = new Vector3(0, 1, 0);
  // Later loops first, so the earlier stations keep their index.
  const width = 23;
  for (const m of features.filter((f) => f.type === "loop").reverse()) {
    const s = m.start,
      centre = pts[s].clone();
    const f = pts[s + 3]
      .clone()
      .sub(pts[s - 3])
      .setY(0)
      .normalize();
    const right = f.clone().cross(up);
    const drift = width * m.turns * m.side;
    if (m.turns > 1) {
      for (let j = 0; j <= 118; j++)
        for (const sign of j ? [-1, 1] : [1])
          pts[s + sign * j].addScaledVector(
            right,
            (j ? sign : 0) * 0.5 * drift * ease(1 - j / 119),
          );
    } else {
      // A single ring steps sideways. Its partner steps back.
      const pair = features.filter((o) => o.type === "loop");
      const other = pair[pair.indexOf(m) + (m === pair[0] ? 1 : -1)];
      m.first = m === pair[0];
      if (m.first)
        for (let j = s + 1; j < other.shifted; j++)
          pts[j].addScaledVector(right, drift);
    }
    for (let j = -48; j <= 48; j++) {
      const p = pts[s + j];
      p.y += (centre.y - p.y) * ease(clamp(1 - abs(j) / 49));
    }
    const count = round(2 * PI * m.radius * m.turns);
    const origin = pts[s].clone();
    if (m.turns > 1) origin.addScaledVector(right, -0.5 * drift);
    // The second ring of a pair starts on the outer line and returns.
    const base = origin;
    if (m.turns === 1 && !m.first) base.addScaledVector(right, -drift);
    base.y = centre.y;
    const ring = Array.from({ length: count + 1 }, (_, j) => {
      const t = j / count,
        a = t * 2 * PI * m.turns;
      // Ease the sideways step within each turn; the middle stays pitched.
      const shift = m.turns > 1 ? t + (ease(t) - t) * 0.35 : ease(t);
      return base
        .clone()
        .addScaledVector(f, m.radius * sin(a))
        .addScaledVector(up, m.radius * (1 - cos(a)))
        .addScaledVector(right, drift * shift);
    });
    pts.splice(s, 1, ...ring);
    lean.splice(s, 1, ...ring.map(() => 0));
    bend.splice(s, 1, ...ring.map(() => 0));
    m.shifted = s;
    m.end = s + count;
    m.right = right;
    for (const o of features)
      if (o !== m && o.start > s) {
        o.start += count;
        o.end += count;
      }
  }
  for (const m of features) {
    if (m.type === "loop")
      for (let i = m.start - 2; i <= m.end + 2; i++) axes[i] = m.right;
    if (m.type !== "roll") continue;
    const height = 8.4,
      count = m.end - m.start;
    for (let i = 0; i <= count; i++) {
      const s = m.start + i,
        a = m.side * 2 * PI * m.turns * twist(m, i / count);
      const f = pts[min(s + 1, pts.length - 1)].clone().sub(pts[s]).normalize();
      m.dirs ??= [];
      const r = f.clone().cross(up).normalize(),
        u = r.clone().cross(f);
      m.dirs.push([r, u, a]);
    }
    for (let i = 0; i <= count; i++) {
      const [r, u, a] = m.dirs[i];
      const top = u.clone().multiplyScalar(cos(a)).addScaledVector(r, sin(a));
      pts[m.start + i].addScaledVector(u, height).addScaledVector(top, -height);
      axes[m.start + i] = r
        .clone()
        .multiplyScalar(cos(a))
        .addScaledVector(u, -sin(a));
    }
    delete m.dirs;
  }
  const lap = features.find((f) => f.type === "jump");
  return { pts, lean, bend, axes, features, jump: lap, leave, join };
}
