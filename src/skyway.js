import { Matrix4, Quaternion, Vector3 } from "three";
import { skyPath } from "./skyway-path.js";
import { tr } from "./language.js";

const { abs, max, min, sin, cos, PI, exp, sign, floor } = Math;
const clamp = (x, a = 0, b = 1) => max(a, min(b, x));
const wrap = (s, n) => ((s % n) + n) % n;
const up = new Vector3(0, 1, 0);
const contiguous = (list) => {
  let i = 0;
  while (list[i + 1] - list[i] < 6) i++;
  return list[i];
};
export const acts = {
  climb: ["스카이웨이 진입", "SKYWAY ASCENT"],
  jump: ["메가 점프", "MEGA JUMP"],
  dive: ["급강하", "DIVE"],
  loop: ["360° 연속 루프", "DOUBLE LOOP"],
  roll: ["코르크스크루", "CORKSCREW"],
  wall: ["횡벽 선회", "WALL RIDE"],
};

// Convert the authored path to the frame format of the ground circuit, so
// cars, weapons and the camera need no second coordinate system.
export function skyFrames(id, ground) {
  const { pts, lean, bend, axes, features, jump, leave, join } = skyPath(
    id,
    ground,
  );
  const n = pts.length;
  const sample = (i) =>
    i < 0
      ? ground[max(0, leave + i)].p
      : i >= n
        ? ground[min(ground.length - 1, join + i - n + 1)].p
        : pts[i];
  const loops = features.filter((f) => f.type === "loop"),
    rolls = features.filter((f) => f.type === "roll");
  const inside = (list, i, pad = 0) =>
    list.some((f) => i >= f.start - pad && i <= f.end + pad);
  const boosters = [];
  // Launch gates: into the climb, up the hill, before the lip and each stunt.
  const gate = (s, target) =>
    boosters.push({ s: Math.round(s), target, length: 26 });
  gate(24, 84);
  for (let s = 330; s < jump.start - 330; s += 330) gate(s, 90);
  gate(jump.start - 118, 104);
  for (const f of loops.concat(rolls)) {
    if (f === loops[1] && loops.length > 1) continue;
    gate(f.start - 84, 92);
  }
  const lead = 130;
  const frames = pts.map((p, i) => {
    const f = new Vector3()
      .subVectors(sample(i + 2), sample(i - 2))
      .normalize();
    let r;
    if (axes[i])
      r = axes[i].clone().addScaledVector(f, -axes[i].dot(f)).normalize();
    else {
      r = f.clone().cross(up).normalize();
      const level = r.clone().cross(f);
      r.multiplyScalar(cos(lean[i])).addScaledVector(level, -sin(lean[i]));
      // Take over the camber of the ground road at both ends.
      const edge =
        i < 70
          ? ground[leave + i]
          : i > n - 71
            ? ground[join - n + 1 + i]
            : null;
      if (edge) {
        const t = clamp(min(i, n - 1 - i) / 70);
        const base = edge.r.clone().addScaledVector(f, -edge.r.dot(f));
        r.multiplyScalar(t * t * (3 - 2 * t)).addScaledVector(
          base.normalize(),
          1 - t * t * (3 - 2 * t),
        );
      }
      r.normalize();
    }
    const u = r.clone().cross(f).normalize();
    const loop = inside(loops, i, 2),
      roll = inside(rolls, i);
    const gap = i >= jump.start && i < jump.end;
    const booster = boosters.some((b) => i >= b.s && i < b.s + b.length);
    const blend = clamp(min(i, n - 1 - i) / 90);
    const edge = i < n / 2 ? ground[leave] : ground[join];
    return {
      p,
      r,
      u,
      f,
      // The banking carries most of the cornering load.
      k: loop || roll || gap ? 0 : bend[i] * 0.3,
      bend: bend[i],
      dirt: false,
      gap,
      ramp: i >= jump.start - 34 && i < jump.start,
      landing: i >= jump.end && i < jump.end + 9,
      loop,
      roll,
      booster,
      deck: true,
      sky: true,
      station: i,
      traction: 1,
      cave: false,
      works: 0,
      widthDelta: edge.widthDelta * (1 - blend),
      q: new Quaternion()
        .setFromRotationMatrix(
          new Matrix4().makeBasis(r, u, f.clone().negate()),
        )
        .normalize(),
    };
  });
  // Name each section once, with the metres where its shot begins and ends.
  const dive = [];
  for (let i = jump.end; i < n; i++)
    if (!axes[i] && frames[i].f.y < -0.5 && i > jump.end + 30) dive.push(i);
  const sections = [
    { type: "climb", start: 6, end: jump.start - 40 },
    { type: "jump", start: jump.start, end: jump.end },
    { type: "dive", start: dive[0] - 26, end: contiguous(dive) + 30 },
  ];
  if (loops.length)
    sections.push({
      type: "loop",
      start: loops[0].start,
      end: loops.at(-1).end,
      turns: loops.reduce((sum, l) => sum + l.turns, 0),
      rings: loops.map((l) => ({
        start: l.start,
        end: l.end,
        turns: l.turns,
        radius: l.radius,
      })),
    });
  for (const f of rolls)
    sections.push({ type: "roll", start: f.start, end: f.end });
  let wall = null;
  for (let i = 0; i < n; i++) {
    const steep = !axes[i] && abs(lean[i]) > 0.8;
    if (steep && !wall) wall = { type: "wall", start: i, dir: sign(lean[i]) };
    if ((!steep || sign(lean[i]) !== wall?.dir) && wall) {
      wall.end = i;
      if (wall.end - wall.start > 40) sections.push(wall);
      wall = null;
    }
  }
  sections.sort((a, b) => a.start - b.start);
  return {
    frames,
    sections,
    boosters,
    loops,
    rolls,
    jump,
    leave,
    join: join + 1,
    start: leave,
    end: leave + n,
    length: n,
    lead,
  };
}

// The stunt under a car, measured in metres of the suspended course.
export function skySection(track, s, ahead = 0) {
  if (!track.sky) return null;
  const m = wrap(s, track.length) - track.sky.start;
  if (m < -ahead || m > track.sky.length) return null;
  return (
    track.sky.sections.find((a) => m >= a.start - ahead && m < a.end) ?? null
  );
}

const flightTime = 0.9;
function enter(g, c, section) {
  if (c.act === section) return;
  const last = c.act;
  c.act = section;
  if (last?.type === "loop" || last?.type === "roll") {
    c.inLoop = false;
    if (c.v > 20) {
      c.boost = min(100, c.boost + 18);
      g.emit("loopExit", { c });
      if (!c.id)
        g.message(tr(acts[last.type][0]) + tr(" 통과") + "　+18 NITRO", 1.4);
    }
  }
  if (!section) return;
  if (section.type === "loop" || section.type === "roll") g.emit("loop", { c });
  if (!c.id) {
    g.emit("act", { c, type: section.type });
    if (section.type !== "jump") g.message(tr(acts[section.type][0]), 1.5);
  }
}

// Returns true while airborne, otherwise the extra speed the deck allows.
export function skyDrive(g, c, dt, input) {
  const t = g.track,
    sky = t.sky;
  c.launcher = max(0, (c.launcher ?? 0) - dt);
  if (!sky) return 0;
  const lapStart = floor(c.s / t.length) * t.length;
  const m = c.s - lapStart - sky.start;
  if (m < 0 || m >= sky.length) {
    if (c.act) enter(g, c, null);
    return 0;
  }
  const frame = t.at(c.s);
  if (c.flight) {
    glide(g, c, dt, input, lapStart + sky.start);
    return true;
  }
  enter(g, c, sky.sections.find((a) => m >= a.start && m < a.end) ?? null);
  const stunt = c.act?.type;
  if (stunt === "loop" || stunt === "roll") {
    if (!c.inLoop) {
      c.inLoop = true;
      c.pastCrest = false;
    }
    if (frame.u.y < -0.9 && !c.pastCrest) {
      c.pastCrest = true;
      g.emit("inverted", { c });
    } else if (frame.u.y > 0.5) c.pastCrest = false;
    c.v = max(46, c.v);
  }
  const gate = sky.boosters.find((b) => m >= b.s && m < b.s + b.length);
  if (gate) {
    if (c.gate !== gate) {
      c.gate = gate;
      g.emit("booster", { c });
    }
    // The magnetic drive always delivers enough speed for the next stunt,
    // also to a car that has just been recovered on the slope.
    if (!c.braking || gate.s > sky.jump.start - 140) {
      c.launcher = 0.55;
      c.v += max(0, gate.target - c.v) * (1 - exp(-dt * 5.2));
    }
  } else c.gate = null;
  // Never crawl off the lip, even with the brakes on.
  if (m > sky.jump.start - 92 && m < sky.jump.start) c.v = max(78, c.v);
  else if (m < sky.jump.start) c.v = max(32, c.v);
  if (m + c.v * dt >= sky.jump.start && m < sky.jump.start) {
    c.flight = {
      lip: lapStart + sky.start + sky.jump.start,
      elapsed: 0,
      guided: true,
      span: sky.jump.end - sky.jump.start,
      y: t.point(c.s, c.x).y,
      vy: c.v * frame.f.y,
      angle: Math.asin(frame.f.y),
      kick: clamp((c.v - 78) / 45),
      miss: false,
      spun: 0,
    };
    c.drift = false;
    c.scrub = c.slide = c.charge = 0;
    c.turbo = false;
    c.spinAir = 0;
    c.launcher = 0;
    g.emit("launch", { c, mega: true });
    if (!c.id) g.message(tr("메가 점프"), 1.6);
  }
  // Steep descents trade height for speed.
  return 15 + 30 * clamp(-frame.f.y * 1.35) - 5 * clamp(frame.f.y * 3);
}

// The centreline of the gap is the ballistic arc for the launch gate. A car
// keeps its own height above that arc, a sideways drift and a barrel roll.
function glide(g, c, dt, input, origin) {
  const t = g.track,
    f = c.flight;
  const steer = clamp(input.steer ?? +!!input.right - +!!input.left, -1, 1);
  f.elapsed += dt;
  c.braking = false;
  c.launcher = 0;
  c.thrust *= exp(-dt * 1.6);
  c.throttle += (0.35 - c.throttle) * min(1, dt * 4);
  c.steer += (steer - c.steer) * min(1, dt * 7);
  c.side += (steer * 13 - c.side * 1.9) * dt;
  c.x = clamp(c.x + c.side * dt, -6.4, 6.4);
  if (abs(c.x) === 6.4) c.side = 0;
  c.yaw += (Math.atan2(c.side, 60) - c.yaw) * min(1, dt * 6);
  c.tail *= exp(-dt * 5);
  c.tailRate = 0;
  const before = c.s;
  c.s += c.v * dt;
  const progress = clamp((c.s - f.lip) / f.span);
  c.air = (1.2 + 5.6 * f.kick) * sin(PI * progress) ** 1.5;
  const frame = t.at(c.s);
  f.vy =
    c.v * frame.f.y +
    ((1.2 + 5.6 * f.kick) * PI * cos(PI * progress) * c.v) / f.span;
  f.y = t.point(c.s, c.x).y + c.air;
  f.angle = Math.asin(clamp(frame.f.y, -1, 1));
  // Handbrake and a direction: a barrel roll that always completes in time.
  const remaining = (f.lip + f.span - c.s) / max(1, c.v);
  if (
    !f.trick &&
    input.drift &&
    abs(steer) > 0.3 &&
    remaining > flightTime + 0.35
  )
    f.trick = { dir: sign(steer), age: 0 };
  if (f.trick) {
    f.trick.age += dt;
    const q = clamp(f.trick.age / flightTime);
    c.spinAir = f.trick.dir * 2 * PI * q * q * (3 - 2 * q);
    if (q === 1) {
      f.trick = null;
      f.spun++;
      c.spinAir = 0;
      c.boost = min(100, c.boost + 15);
      g.emit("trick", { c });
      if (!c.id) g.message(tr("배럴 롤") + " ×" + f.spun + "　+15 NITRO", 1.1);
    }
  }
  if (c.s < f.lip + f.span) return;
  const impact = clamp(0.42 + 0.4 * f.kick - 0.12 * c.mass + 0.16, 0.3, 0.95);
  c.s = max(c.s, before);
  c.air = 0;
  c.spinAir = 0;
  c.flight = null;
  c.landingLoad = impact;
  c.impactTime = 0.55;
  c.side *= 0.4;
  c.boost = min(100, c.boost + 30);
  g.emit("land", {
    c,
    distance: f.span,
    speed: 14,
    impact,
    dirt: false,
    mega: true,
  });
  if (!c.id)
    g.message(tr("메가 점프 ") + Math.round(f.span) + " m　·　+30 NITRO", 1.9);
}

// The road shader, wheel marks and roadside signals work in metres of the
// ground circuit. Give them a view of the race in those coordinates; cars
// on the suspended deck leave no light or rubber on the road below.
export function groundView(race) {
  const { track } = race;
  if (!track.sky) return () => race;
  const project = (c) => Object.create(c, { s: field(), dead: field() });
  const field = () => ({ value: 0, writable: true });
  const view = Object.create(race, {
    track: { value: track.ground },
    cars: { value: race.cars.map(project) },
    traffic: { value: race.traffic.map(project) },
  });
  Object.defineProperty(view, "player", { value: view.cars[0] });
  const place = (shadow, c) => {
    const s = track.groundAt(c.s);
    shadow.s = s ?? track.sky.leave;
    shadow.dead = s === null ? 1 : c.dead;
  };
  return () => {
    race.cars.forEach((c, i) => place(view.cars[i], c));
    race.traffic.forEach((c, i) => place(view.traffic[i], c));
    return view;
  };
}

export function skyHint(track, c) {
  const sky = track.sky;
  if (!sky || c.dead) return "";
  const m = wrap(c.s, track.length) - sky.start;
  if (c.flight?.guided)
    return (
      "AIR　" +
      max(0, floor(c.s - c.flight.lip)) +
      " m　·　" +
      (c.flight.spun || c.flight.trick
        ? tr("배럴 롤")
        : tr("드리프트 + 방향: 배럴 롤"))
    );
  if (m < 0)
    return m > -160 ? tr("스카이웨이 진입") + "　" + Math.ceil(-m) + " m" : "";
  const next = sky.sections.find((a) => a.start > m && a.start - m < 200);
  if (c.act?.type === "loop") {
    const ring = c.act.rings.find((r) => m >= r.start && m < r.end);
    if (ring)
      return (
        "LOOP　" +
        floor(
          ((360 * (m - ring.start)) / (ring.end - ring.start)) * ring.turns,
        ) +
        "°"
      );
  }
  if (next)
    return tr(acts[next.type][0]) + "　" + Math.ceil(next.start - m) + " m";
  if (c.act?.type === "climb")
    return (
      tr("고도") +
      "　" +
      max(0, Math.round(track.at(c.s).p.y - sky.frames[0].p.y)) +
      " m"
    );
  return "";
}
