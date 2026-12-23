import { Matrix4, Quaternion, Vector3 } from "three";
import { skyPath, twist } from "./skyway-path.js";
import { tr } from "./language.js";

const { abs, max, min, sin, cos, PI, exp, sign, floor } = Math;
const clamp = (x, a = 0, b = 1) => max(a, min(b, x));
const wrap = (s, n) => ((s % n) + n) % n;
const up = new Vector3(0, 1, 0);
export const acts = {
  climb: ["스카이웨이 진입", "SKYWAY ASCENT"],
  tower: ["수직 상승", "VERTICAL CLIMB"],
  jump: ["메가 점프", "MEGA JUMP"],
  dive: ["급강하", "DIVE"],
  loop: ["360° 연속 루프", "DOUBLE LOOP"],
  roll: ["코르크스크루", "CORKSCREW"],
  wall: ["횡벽 선회", "WALL RIDE"],
  sweep: ["횡 대회전", "GRAND CAROUSEL"],
  funnel: ["깔때기 소용돌이", "VORTEX"],
  invert: ["배면 주행", "UPSIDE DOWN"],
};

// The gap itself follows the arc of the slowest permitted launch. More speed
// kicks the car up harder and flattens the fall, so it rises higher and comes
// down further along the landing hill.
export const slowLaunch = 74;
export function arcOf(jump, v) {
  const speed = clamp(v, slowLaunch, 110);
  return {
    slope: jump.slope + (0.1 * (speed - slowLaunch)) / 44,
    a: jump.drop * (slowLaunch / speed) ** 0.92,
  };
}
export function flightPlan(sky, v) {
  const { jump, frames } = sky;
  const { a, slope } = arcOf(jump, v),
    lip = frames[jump.start].p;
  const apex = slope ** 2 / (4 * a);
  for (let i = jump.end; i < frames.length; i++) {
    const p = frames[i].p,
      x = Math.hypot(p.x - lip.x, p.z - lip.z);
    if (lip.y + slope * x - a * x * x <= p.y)
      return { a, slope, apex, distance: x, span: i - jump.start };
  }
  throw Error("The landing hill is too short");
}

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
  const bowls = features.filter(
    (f) => f.type === "sweep" || f.type === "funnel",
  );
  const inside = (list, i, pad = 0) =>
    list.some((f) => i >= f.start - pad && i <= f.end + pad);
  const boosters = [];
  // Launch gates: into the climb, up the hill, before the lip and each stunt.
  const gate = (s, target) =>
    boosters.push({ s: Math.round(s), target, length: 26 });
  const faces = features.filter((f) => f.type === "pitch"),
    rises = faces.filter((f) => f.up && f.end - f.start > 90);
  gate(24, 84);
  // The drive throws the car at every steep face.
  for (const f of rises) if (f.start > 150) gate(f.start - 74, 100);
  for (let s = 330; s < jump.start - 330; s += 330)
    if (
      !faces.some((f) => s > f.start - 210 && s < f.end + 60) &&
      !loops.concat(rolls).some((f) => s > f.start - 210 && s < f.end + 30)
    )
      gate(s, 88);
  // Only a floor: what the driver brings to the lip decides the flight.
  gate(jump.start - 118, 82);
  for (const f of loops.concat(rolls)) {
    if (f === loops[1] && loops.length > 1) continue;
    gate(f.start - 84, 92);
  }
  // Nothing else feeds a long spiral once the height of the jump is spent.
  for (const f of bowls)
    if (f.start > jump.end)
      for (let s = f.start + 40; s < f.end - 200; s += 380) gate(s, 92);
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
      k: loop || roll || gap ? 0 : clamp(bend[i] * 0.3, -0.0036, 0.0036),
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
  const sections = [{ type: "jump", start: jump.start, end: jump.end }];
  let from = 6;
  for (const f of faces) {
    const steepest = max(
      ...frames.slice(f.start, f.end).map((q) => abs(q.f.y)),
    );
    if (steepest < 0.7) continue;
    if (f.up) {
      if (f.start - from > 30)
        sections.push({ type: "climb", start: from, end: f.start });
      from = f.end;
    }
    sections.push({
      type: f.up ? "tower" : "dive",
      start: f.start,
      end: f.end,
      angle: Math.round((Math.asin(steepest) * 180) / PI),
      height: Math.round(abs(frames[f.end].p.y - frames[f.start].p.y)),
    });
  }
  sections.push({ type: "climb", start: from, end: jump.start - 40 });
  const lip = frames[jump.start].p,
    foot = frames[jump.end].p;
  const reach = Math.hypot(foot.x - lip.x, foot.z - lip.z);
  jump.drop = (jump.slope * reach - (foot.y - lip.y)) / (reach * reach);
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
    sections.push({
      type: f.hold ? "invert" : "roll",
      start: f.start,
      end: f.end,
      side: f.side,
      turns: f.turns,
    });
  for (const f of bowls)
    sections.push({
      type: f.type,
      start: f.start,
      end: f.end,
      dir: f.dir,
      turns: f.turns,
      down: f.type === "funnel" && f.levels[1] < f.levels[0],
    });
  let wall = null;
  for (let i = 0; i < n; i++) {
    const steep = !axes[i] && abs(lean[i]) > 0.8 && !inside(bowls, i, 40);
    if (steep && !wall) wall = { type: "wall", start: i, dir: sign(lean[i]) };
    if ((!steep || sign(lean[i]) !== wall?.dir) && wall) {
      wall.end = i;
      if (wall.end - wall.start > 40) sections.push(wall);
      wall = null;
    }
  }
  // A climb only names the stretches between the stunts along its way.
  for (const climb of sections.filter((a) => a.type === "climb")) {
    sections.splice(sections.indexOf(climb), 1);
    const stunts = sections
      .filter(
        (a) => a.type !== "climb" && a.end > climb.start && a.start < climb.end,
      )
      .sort((a, b) => a.start - b.start);
    let from = climb.start;
    for (const a of [...stunts, { start: climb.end, end: climb.end }]) {
      if (a.start - from > 30)
        sections.push({ type: "climb", start: from, end: a.start });
      from = max(from, a.end);
    }
  }
  sections.sort((a, b) => a.start - b.start);
  // Rings to thread. Slow arcs meet the low one, fast arcs the high pair.
  const rings = [
    [110, 90],
    [290, 79],
    [350, 108],
    [520, 112],
  ].map(([x, v]) => {
    const { a, slope } = arcOf(jump, v);
    let i = jump.start;
    while (Math.hypot(frames[i].p.x - lip.x, frames[i].p.z - lip.z) < x) i++;
    const y = lip.y + slope * x - a * x * x + 0.8;
    return { i, x, y, slope: slope - 2 * a * x, radius: 14.5 };
  });
  return {
    frames,
    rings,
    sections,
    boosters,
    loops,
    rolls,
    bowls,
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

// Acts which carry the car upside down.
const turning = new Set(["loop", "roll", "invert"]);
const flightTime = 0.9;
function enter(g, c, section) {
  if (c.act === section) return;
  const last = c.act;
  c.act = section;
  if (turning.has(last?.type)) {
    c.inLoop = false;
    if (c.v > 20) {
      c.boost = min(100, c.boost + 18);
      g.emit("loopExit", { c });
      if (!c.id)
        g.message(tr(acts[last.type][0]) + tr(" 통과") + "　+18 NITRO", 1.4);
    }
  }
  if (!section) return;
  if (turning.has(section.type)) g.emit("loop", { c });
  if (!c.id) {
    g.emit("act", { c, type: section.type });
    if (
      section.type !== "jump" &&
      !(section.type === "climb" && section.start > 60)
    )
      g.message(tr(acts[section.type][0]), 1.5);
  }
}

// Leaving the deck at 340 km/h runs straight into the tight bend at its foot.
// From 160 m before the end until 260 m after it, the speed may only fade.
// 0 = ordinary road, 1 = fully eased. The very first lap has no deck behind it.
export const easing = 7;
export function runOut(track, s) {
  const { sky } = track;
  if (!sky) return 0;
  const end = sky.start + sky.length;
  if (s < end - 160) return 0;
  const lap = wrap(s - end + 160, track.length) - 160;
  return clamp((lap + 160) / 60) * clamp((260 - lap) / 120);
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
  if (turning.has(stunt)) {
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
  if (m > sky.jump.start - 92 && m < sky.jump.start)
    c.v = max(slowLaunch + 2, c.v);
  else if (m < sky.jump.start) c.v = max(32, c.v);
  if (m + c.v * dt >= sky.jump.start && m < sky.jump.start) {
    const plan = flightPlan(sky, c.v);
    c.jumps = (c.jumps ?? 0) + 1;
    c.flight = {
      ...plan,
      lip: lapStart + sky.start + sky.jump.start,
      elapsed: 0,
      guided: true,
      x: 0,
      base: sky.frames[sky.jump.start].p.y,
      level: c.v / Math.hypot(1, sky.jump.slope),
      y: t.point(c.s, c.x).y,
      vy: c.v * frame.f.y,
      angle: Math.asin(frame.f.y),
      kick: clamp((c.v - slowLaunch) / 44),
      miss: false,
      spun: 0,
      ring: 0,
    };
    // Continue exactly from the lip, whatever the length of the time step.
    c.s = c.flight.lip;
    c.drift = false;
    c.scrub = c.slide = c.charge = 0;
    c.turbo = false;
    c.spinAir = 0;
    c.launcher = 0;
    g.emit("launch", { c, mega: true });
    if (!c.id)
      g.message(tr("메가 점프") + "　" + Math.round(c.v * 3.6) + " km/h", 1.6);
  }
  // Steep descents trade height for speed.
  return 15 + 30 * clamp(-frame.f.y * 1.35) - 5 * clamp(frame.f.y * 3);
}

// Free flight on the arc set by the launch speed. Stations still count along
// the deck below, so rivals, weapons and the camera share one coordinate.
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
  const past = f.x;
  f.x += f.level * dt;
  let left = f.x - past;
  while (left > 1e-6) {
    const { f: d } = t.at(c.s),
      flat = Math.hypot(d.x, d.z);
    // Up to the next frame, so both frame rates follow the same stations.
    const step = min(left / flat, floor(c.s) + 1 - c.s + 1e-7);
    c.s += step;
    left -= step * flat;
  }
  const height = f.base + f.slope * f.x - f.a * f.x * f.x;
  const deck = t.point(c.s, 0).y;
  c.air = max(0, height - deck);
  const grade = f.slope - 2 * f.a * f.x;
  f.vy = f.level * grade;
  f.y = height;
  // Level out to the slope of the hill in the last metres.
  const settle = clamp(1 - c.air / 12) * clamp((f.x - 200) / 100);
  f.angle =
    Math.atan(grade - 0.1 * f.kick * max(0, 1 - f.x / 45)) * (1 - settle) +
    Math.asin(clamp(t.at(c.s).f.y, -1, 1)) * settle;
  const ring = t.sky.rings[f.ring];
  if (ring && f.x >= ring.x) {
    f.ring++;
    if (Math.hypot(height + 0.8 - ring.y, c.x) < ring.radius - 1.5) {
      f.threaded = (f.threaded ?? 0) + 1;
      c.boost = min(100, c.boost + 8);
      g.emit("trick", { c, ring: true });
      if (!c.id) g.message(tr("링 통과") + "　+8 NITRO", 0.9);
    }
  }
  // Handbrake and a direction: a barrel roll that always completes in time.
  const remaining = (f.distance - f.x) / f.level;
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
  if (c.air > 0 || f.x < f.distance - 6) return;
  const impact = clamp(0.42 + 0.4 * f.kick - 0.12 * c.mass + 0.16, 0.3, 0.95);
  const bonus = Math.round(14 + 26 * f.kick);
  c.air = 0;
  c.spinAir = 0;
  c.flight = null;
  c.landingLoad = impact;
  c.impactTime = 0.55;
  c.side *= 0.4;
  c.boost = min(100, c.boost + bonus);
  const record = f.distance > (c.longest ?? 0) + 0.5 && c.longest;
  c.longest = max(c.longest ?? 0, f.distance);
  g.emit("land", {
    c,
    distance: f.distance,
    apex: f.apex,
    speed: 14,
    impact,
    dirt: false,
    mega: true,
  });
  if (!c.id)
    g.message(
      (record ? tr("최장 점프 ") : tr("메가 점프 ")) +
        Math.round(f.distance) +
        " m　·　↑ " +
        Math.round(f.apex) +
        " m　·　+" +
        bonus +
        " NITRO",
      2.2,
    );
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
      floor(c.flight.x) +
      " m　·　↑ " +
      max(0, Math.round(c.flight.y - c.flight.base)) +
      " m　·　" +
      (c.flight.spun || c.flight.trick
        ? tr("배럴 롤")
        : tr("드리프트 + 방향: 배럴 롤"))
    );
  if (m < 0)
    return m > -160 ? tr("스카이웨이 진입") + "　" + Math.ceil(-m) + " m" : "";
  const next = sky.sections.find(
    (a) =>
      a.start > m && a.start - m < 200 && (a.type !== "climb" || a.start < 60),
  );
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
  if (c.act?.type === "roll")
    return (
      "SCREW　" +
      floor(
        360 *
          c.act.turns *
          twist(c.act, (m - c.act.start) / (c.act.end - c.act.start)),
      ) +
      "° / " +
      360 * c.act.turns +
      "°"
    );
  if (next)
    return tr(acts[next.type][0]) + "　" + Math.ceil(next.start - m) + " m";
  if (c.act?.type === "climb" || c.act?.type === "tower")
    return (
      (c.act.angle ? c.act.angle + "°　·　" : "") +
      tr("고도") +
      "　" +
      max(0, Math.round(track.at(c.s).p.y - sky.frames[0].p.y)) +
      " m"
    );
  return "";
}
