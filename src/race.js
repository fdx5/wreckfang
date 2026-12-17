import { Vector3 as V, CatmullRomCurve3, Quaternion, Matrix4 } from "three";
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(x, b));
export const wrap = (s, n) => ((s % n) + n) % n;
const { sin, cos, abs, sign, min, max } = Math;
export const tracks = [
  [
    "레드록 패스",
    "RED ROCK",
    [
      [0, 0, 0],
      [0, 1, -118],
      [8, 4, -209],
      [105, 18, -274],
      [140, 26, -362],
      [265, 41, -410],
      [408, 34, -345],
      [400, 17, -190],
      [520, 8, -108],
      [634, -8, 45],
      [546, -16, 222],
      [360, -10, 176],
      [266, 5, 95],
      [181, 13, 200],
      [46, 7, 158],
      [0, 1, 83],
    ],
    [
      [0.245, 0.48],
      [0.69, 0.79],
    ],
  ],
  [
    "아이언 밸리",
    "IRON VALLEY",
    [
      [0, 0, 0],
      [0, 0, -180],
      [-89, 9, -292],
      [-54, 21, -420],
      [120, 29, -460],
      [208, 12, -325],
      [344, -2, -270],
      [453, 12, -378],
      [570, 21, -277],
      [553, 8, -95],
      [465, -9, 73],
      [292, -18, 155],
      [170, -9, 88],
      [45, 0, 164],
      [0, 1, 93],
    ],
    [
      [0.12, 0.27],
      [0.43, 0.66],
      [0.78, 0.89],
    ],
  ],
  [
    "스톰 리지",
    "STORM RIDGE",
    [
      [0, 0, 0],
      [0, 3, -152],
      [57, 11, -254],
      [188, 37, -330],
      [247, 55, -487],
      [401, 49, -535],
      [481, 24, -378],
      [603, 13, -270],
      [531, -5, -140],
      [365, 6, -128],
      [297, 17, -32],
      [450, 26, 92],
      [403, 10, 240],
      [209, -9, 265],
      [53, -3, 181],
      [0, 0, 83],
    ],
    [
      [0.16, 0.45],
      [0.59, 0.78],
    ],
  ],
];
export const kits = [
  ["바이퍼 GT", "머슬카  •  드리프트 특화", 76, 12.8, 1, 108],
  ["바하 V8", "픽업  •  비포장과 충각에 강함", 70, 12.3, 0.9, 149],
  ["팬텀 RS", "스포츠카  •  가속과 최고속", 81, 14.1, 1.08, 88],
];
export const paint = [
  0x243447, 0xe74718, 0xfbb416, 0x167ccc, 0x28b090, 0xe5e7d7, 0xae274b,
  0x7841b0,
];
const names = ["YOU", "KNOX", "RAVEN", "AXEL", "NOVA", "COBRA", "VICE", "JUNO"];
export const time = (t) =>
  Number.isFinite(t) && t > 0
    ? Math.floor(Math.round(t * 100) / 6000) +
      ":" +
      ((Math.round(t * 100) % 6000) / 100).toFixed(2).padStart(5, "0")
    : "--:--.--";
const up = new V(0, 1, 0);
export class Circuit {
  constructor(id) {
    this.id = id;
    const line = new CatmullRomCurve3(
      tracks[id][2].map((p) => new V(...p)),
      true,
    );
    line.arcLengthDivisions = 4096;
    const n = (this.length = Math.round(line.getLength()));
    const pts = line.getSpacedPoints(n);
    const sample = (s) => pts[wrap(s, n)];
    const tangent = (s) =>
      new V().subVectors(sample(s + 2), sample(s - 2)).normalize();
    this.frames = pts.slice(0, n).map((p, i) => {
      const f = tangent(i),
        r = f.clone().cross(up).normalize();
      let k =
        tangent(i + 6)
          .sub(tangent(i - 6))
          .dot(r) / 12;
      const dirt = tracks[id][3].some(([a, b]) => i / n > a && i / n < b);
      const bank = clamp(-k * 8, -0.145, 0.145);
      r.y = bank;
      r.normalize();
      const u = r.clone().cross(f).normalize();
      return {
        p,
        r,
        u,
        f,
        k,
        dirt,
        q: new Quaternion().setFromRotationMatrix(
          new Matrix4().makeBasis(r, u, f.clone().negate()),
        ),
      };
    });
    // Choose separated curvature maxima, shared by signs, racing line and AI braking.
    this.turns = [];
    for (let j = 0; j < n; j++) {
      const k = this.frames[j].k;
      if (abs(k) < 0.0085) continue;
      if (
        [-30, -19, -8, -1, 1, 8, 19, 30].every(
          (d) => abs(this.at(j + d).k) <= abs(k),
        ) &&
        !this.turns.some((turn) => j - turn.s < 68)
      )
        this.turns.push({
          s: j,
          dir: sign(k),
          curve: abs(k),
          dirt: this.at(j).dirt,
        });
    }
  }
  at(s) {
    return this.frames[wrap(Math.floor(s), this.length)];
  }
  point(s, x = 0, h = 0) {
    const a = this.at(s),
      b = this.at(s + 1);
    return a.p
      .clone()
      .lerp(b.p, s - Math.floor(s))
      .addScaledVector(a.r, x)
      .addScaledVector(a.u, h);
  }
}
function driver(i, kit, random) {
  const [, , top, accel, grip, maxHP] = kits[kit];
  const x = i % 2 ? -2.35 : 2.35;
  return {
    id: i,
    name: names[i],
    kit,
    top,
    accel,
    grip,
    maxHP,
    mass: [1, 1.42, 0.86][kit],
    height: [1.46, 2.11, 1.24][kit],
    item: i ? null : "shield",
    guard: 0,
    shield: 0,
    jam: 0,
    deflect: 0,
    slide: 0,
    throttle: 0,
    charge: 0,
    kick: 0,
    gear: 1,
    shift: 0,
    hitSide: 0,
    hitForce: 0,
    wounds: {},
    burn: 0,
    destroyed: 0,
    clean: 0,
    off: false,
    invalid: false,
    wallHits: 0,
    hp: maxHP,
    s: -3 - (7 - i) * 4.25,
    x,
    v: 0,
    side: 0,
    yaw: 0,
    steer: 0,
    lane: x,
    decision: 0,
    skill: 0.885 + random() * 0.063,
    boost: 100,
    turbo: false,
    draft: false,
    lock: 0,
    gun: i ? 2 + random() * 5 : 0,
    rocket: 0,
    heat: 0,
    hot: false,
    barrel: 1,
    burst: 0,
    cooldown: 0,
    dead: 0,
    ghost: 0,
    parts: [],
    damage: 0,
    braking: false,
    drift: false,
    lap: 1,
    splits: [],
    split: 0,
    finish: null,
    respawns: 0,
  };
}
export class Race {
  constructor(
    course,
    kit = 0,
    emit = () => {},
    random = Math.random,
    laps = 3,
  ) {
    this.track = course;
    this.emit = emit;
    this.random = random;
    this.laps = laps;
    this.goal = laps * course.length;
    this.t = -3.6;
    this.cars = names.map((_, i) => driver(i, i ? i % 3 : kit, random));
    this.player = this.cars[0];
    this.bullets = [];
    this.trails = [];
    this.results = [];
    this.notice = "";
    this.toast = 0;
    this.contacts = new Map();
    this.pads = Array.from({ length: 8 }, (_, i) =>
      [-1, 1].map((side, j) => ({
        s: Math.round(course.length * (0.067 + i * 0.12)),
        x: side * (i % 2 ? 4.7 : 3.1),
        type: ["shield", "repair", "emp"][(i + j + course.id) % 3],
        ready: 0,
      })),
    ).flat();
  }
  get speed() {
    return this.player.v * 3.6;
  }
  get order() {
    return this.cars
      .slice()
      .sort((a, b) =>
        a.finish || b.finish
          ? (a.finish ?? Infinity) - (b.finish ?? Infinity)
          : b.s - a.s,
      );
  }
  get rank() {
    return this.order.indexOf(this.player) + 1;
  }
  gap(a, b) {
    const n = this.track.length;
    return wrap(b.s - a.s + n / 2, n) - n / 2;
  }
  message(str, duration = 1.35) {
    this.notice = str;
    this.toast = duration;
  }
  pos(c, h = 0.84) {
    return this.track.point(c.s, c.x, h);
  }
  corner(c) {
    const turn =
      this.track.turns.find((t) => t.s >= wrap(c.s - 24, this.track.length)) ||
      this.track.turns[0];
    if (!turn) return null;
    const distance = wrap(turn.s - c.s + 24, this.track.length) - 24;
    const speed = min(
      c.top,
      Math.sqrt(
        (42 * c.grip * (turn.dirt ? [0.76, 1.02, 0.66][c.kit] : 1)) /
          turn.curve,
      ),
    );
    const brakeDist =
      max(
        0,
        (c.v ** 2 - speed ** 2) /
          (61 * c.grip * (this.track.at(c.s).dirt ? 0.8 : 1)),
      ) +
      c.v * 0.21;
    return {
      ...turn,
      distance,
      speed,
      brake: distance > -5 && c.v > speed + 2 && distance < brakeDist,
    };
  }
  tryItem(c) {
    if (!c.item || c.dead || c.finish || this.t < 0 || c.ghost || c.jam)
      return false;
    const type = c.item;
    if (type === "shield") {
      if (c.shield > 0) return false;
      c.shield = 62;
      c.guard = 5;
    } else if (type === "repair") {
      if (c.hp >= c.maxHP && !c.heat) return false;
      c.hp = min(c.maxHP, c.hp + 42);
      c.heat = 0;
      c.hot = false;
      c.burn = 0;
    } else {
      for (const rival of this.cars) {
        if (
          rival === c ||
          rival.dead ||
          rival.finish ||
          rival.ghost ||
          this.pos(rival).distanceToSquared(this.pos(c)) > 22 ** 2
        )
          continue;
        if (rival.shield) this.absorb(rival, 32, c, null);
        else {
          rival.jam = 2;
          rival.v *= 0.82;
          rival.turbo = false;
          this.emit("jam", { c: rival });
        }
      }
    }
    c.item = null;
    this.emit("activate", { c, type });
    if (!c.id)
      this.message(
        { shield: "실드 전개", repair: "긴급 수리", emp: "EMP 방전" }[type],
        0.79,
      );
    return true;
  }
  absorb(c, amount, source, impact) {
    const blocked = min(amount, c.shield);
    c.shield -= blocked;
    c.deflect = 0.26;
    if (!c.shield) c.guard = 0;
    this.emit("block", { c, source, amount: blocked, impact });
    return amount - blocked;
  }
  collect(c, before) {
    for (const pad of this.pads) {
      const pass = pad.s + this.track.length * (c.lap - 1);
      if (
        before > pass ||
        c.s < pass ||
        abs(c.x - pad.x) > 1.92 ||
        pad.ready > this.t ||
        c.item ||
        c.ghost
      )
        continue;
      pad.ready = this.t + 1.65;
      c.item = pad.type;
      this.emit("pickup", { c, type: c.item });
      if (!c.id)
        this.message(
          { shield: "실드 획득", repair: "긴급 수리 획득", emp: "EMP 획득" }[
            c.item
          ],
          0.8,
        );
    }
  }
  hit(c, amount, part, source, impact = null) {
    if (c.dead || c.ghost || c.finish) return;
    if (c.shield) amount = this.absorb(c, amount, source, impact);
    if (!amount) return false;
    c.wounds[part] = (c.wounds[part] || 0) + amount;
    c.hitSide =
      part === "left"
        ? 1
        : part === "right"
          ? -1
          : (source?.x ?? 0) > c.x
            ? -1
            : 1;
    c.hitForce = clamp(amount / 30, 0.22, 1.25);
    c.hp = max(0, c.hp - amount);
    if (c.hp < c.maxHP * 0.28) c.burn = 1;
    if (impact) c.side += (c.hitSide * min(5, amount * 0.098)) / c.mass;
    if (c.hp === 0) c.side = 0;
    c.damage = 0.28;
    this.emit("hit", { c, source, amount, part, impact });
    const fraction = c.hp / c.maxHP;
    const count =
      fraction <= 0
        ? 6
        : fraction < 0.26
          ? 3
          : fraction < 0.53
            ? 2
            : fraction < 0.81
              ? 1
              : 0;
    const near = {
      rear: ["wing", "rear"],
      front: ["hood", "front"],
      left: ["front", "rear"],
      right: ["front", "rear"],
      hood: ["front", "wing"],
    };
    const order = new Set([
      part,
      ...(near[part] || []),
      "rear",
      "left",
      "right",
      "front",
      "hood",
      "wing",
    ]);
    for (const p of order) {
      if (c.parts.length >= count) break;
      if (!c.parts.includes(p)) {
        c.parts.push(p);
        this.emit("shed", { c, part: p });
      }
    }
    if (!c.hp) {
      if (source) source.destroyed++;
      c.invalid = true;
      c.dead = 2.25;
      c.v *= 0.32;
      c.side = 0;
      c.turbo = false;
      c.drift = false;
      this.emit("wreck", { c });
    }
  }
  // A trigger pull creates one ballistic round in world space. No target search or steering.
  muzzle(c, side) {
    const frame = this.track.at(c.s);
    return this.pos(c, side ? [1.21, 1.473, 1.033][c.kit] : 1.12)
      .addScaledVector(frame.f, 2.35 * cos(c.yaw) - side * 1.016 * sin(c.yaw))
      .addScaledVector(frame.r, side * 1.016 * cos(c.yaw) + 2.35 * sin(c.yaw));
  }
  fire(c, direction, rocket = false) {
    if (
      this.t < 0 ||
      (rocket ? c.rocket > 0 : c.gun > 0 || c.hot) ||
      c.dead ||
      c.ghost ||
      c.jam ||
      c.finish
    )
      return false;
    const frame = this.track.at(c.s);
    const d = direction.clone().normalize();
    if (d.dot(frame.f) < 0.42) return false;
    const side = rocket ? 0 : c.barrel;
    const p = this.muzzle(c, side);
    if (rocket) c.rocket = 5.5;
    else {
      c.barrel *= -1;
      c.heat = clamp(c.heat + 0.091);
      if (c.heat >= 1) c.hot = true;
      const spread = 0.0015 + c.heat ** 2 * 0.021;
      d.addScaledVector(frame.r, (this.random() - 0.5) * spread)
        .addScaledVector(frame.u, (this.random() - 0.5) * spread)
        .normalize();
      c.gun = 0.093;
    }
    const bullet = {
      owner: c,
      p,
      d,
      speed: (rocket ? 97 : 188) + c.v * 0.7,
      age: 0,
      rocket,
      side,
      s: c.s + 2.35,
    };
    this.bullets.push(bullet);
    this.emit("shot", bullet);
    return true;
  }
  projectiles(dt) {
    this.trails = this.trails.filter((t) => (t.age += dt) < 0.035);
    for (const b of this.bullets) {
      b.age += dt;
      const before = b.p.clone();
      b.p = b.p.clone().addScaledVector(b.d, dt * b.speed);
      if (!b.rocket && this.trails.length < 100)
        this.trails.push({ from: before, to: b.p, age: 0 });
      const road = this.track.at(b.s);
      b.s += dt * b.speed * b.d.dot(road.f);
      const local = b.p.clone().sub(this.track.point(b.s));
      const y = local.dot(road.u);
      if (y < 0.02 || (abs(local.dot(road.r)) > 9.3 && y < 0.9)) {
        this.emit("impact", b);
        b.age = 2;
        continue;
      }
      for (const c of this.cars) {
        if (c === b.owner || c.dead || c.finish || c.ghost) continue;
        const frame = this.track.at(c.s),
          center = this.pos(c, (c.height + 0.08) / 2);
        if (b.p.distanceToSquared(center) > 20) continue;
        const delta = b.p.clone().sub(center),
          start = before.clone().sub(center);
        const right = frame.r
          .clone()
          .multiplyScalar(cos(c.yaw))
          .addScaledVector(frame.f, -sin(c.yaw));
        const forward = frame.f
          .clone()
          .multiplyScalar(cos(c.yaw))
          .addScaledVector(frame.r, sin(c.yaw));
        let lo = 0,
          hi = 1,
          part = "rear";
        for (const [axis, w, minus, plus] of [
          [forward, 2.28, "rear", "front"],
          [right, 1.04, "left", "right"],
          [frame.u, (c.height - 0.08) / 2, "rear", "hood"],
        ]) {
          const x = start.dot(axis),
            v = delta.dot(axis) - x;
          if (abs(v) < 1e-8) {
            if (abs(x) > w) hi = -1;
            continue;
          }
          const t0 = (-w - x) / v,
            t1 = (w - x) / v;
          if (min(t0, t1) > lo) {
            lo = min(t0, t1);
            part = v > 0 ? minus : plus;
          }
          hi = min(hi, max(t0, t1));
        }
        if (lo <= hi) {
          b.p.lerp(before, 1 - lo);
          b.age = 2;
          const guarded = c.shield > 0;
          this.hit(
            c,
            b.rocket ? 44 : b.owner.id ? 4 : 6,
            part,
            b.owner,
            b.p.clone(),
          );
          if (b.rocket) this.emit("impact", b);
          if (!guarded) c.v *= b.rocket ? 0.916 : 0.998;
          break;
        }
      }
    }
    this.bullets = this.bullets.filter((b) => b.age < (b.rocket ? 1.5 : 0.82));
  }
  brain(c, dt) {
    const frame = this.track.at(c.s);
    let lead = null,
      gap = 100;
    for (const a of this.cars) {
      if (a === c || a.dead || a.ghost || a.finish) continue;
      const d = this.gap(c, a);
      if (d > 2 && d < gap && abs(a.x - c.x) < 4.5) {
        gap = d;
        lead = a;
      }
    }
    if (
      c.item &&
      ((c.item === "repair" && c.hp < c.maxHP * 0.72) ||
        (c.item === "shield" && (c.damage || c.hp < c.maxHP * 0.61)) ||
        (c.item === "emp" && gap < 18))
    )
      this.tryItem(c);
    c.decision -= dt;
    if (c.decision <= 0) {
      c.decision = 0.55 + this.random() * 0.62;
      const corner = this.track.at(c.s + 35).k;
      let lane =
        clamp(corner * 310, -4.8, 4.8) + sin(c.id * 4 + c.s * 0.011) * 2.7;
      if (lead && gap < 21)
        lane = lead.x + (lead.x > 0 ? -1 : 1) * (2.5 + this.random() * 1.7);
      const pad =
        !c.item &&
        this.pads.find(
          (p) =>
            p.ready <= this.t &&
            wrap(p.s - c.s, this.track.length) < 51 &&
            abs(p.x - c.x) < 5,
        );
      c.lane = pad && gap > 14 ? pad.x : clamp(lane, -6.6, 6.6);
    }
    if (lead && gap < 67 && !c.gun && gap > 5 && abs(lead.x - c.x) < 3.8) {
      const flight = gap / (188 + c.v * 0.7 - lead.v);
      const aim = this.track.point(
        lead.s + lead.v * flight,
        lead.x +
          lead.side * flight +
          (this.random() - 0.5) * (0.8 + gap * 0.076),
        0.74 + (this.random() - 0.5) * 0.82,
      );
      if (!c.burst) c.burst = 3 + Math.floor(this.random() * 4);
      const heavy =
        this.t > 16 &&
        gap < 33 &&
        gap > 9 &&
        !c.rocket &&
        this.random() < 0.026;
      if (heavy) {
        this.fire(c, aim.sub(this.muzzle(c, 0)), true);
        c.rocket = 13;
      } else this.fire(c, aim.sub(this.muzzle(c, c.barrel)));
      if (!--c.burst) c.gun = 3.25 + this.random() * 4.9;
    }
    const curve = max(
      abs(frame.k),
      abs(this.track.at(c.s + 24).k),
      abs(this.track.at(c.s + 50).k) * 0.85,
    );
    const chase = clamp((this.player.s - c.s) / 98, -1, 1);
    const pace = c.skill + 0.065 + chase * 0.11;
    const turn = this.corner(c);
    const limit =
      turn && turn.distance < 145
        ? Math.sqrt(turn.speed ** 2 + max(0, turn.distance - 18) * 46)
        : c.top;
    const goal =
      min(
        limit,
        min(c.top, Math.sqrt((frame.dirt ? 32 : 45) / max(curve, 0.0001))) *
          (frame.dirt ? 0.91 : 1),
      ) * pace;
    const steer = clamp(
      (c.lane - c.x) * 0.21 -
        c.side * 0.04 +
        (frame.k * c.v * c.v) / (49 * c.grip * (frame.dirt ? 0.78 : 1)),
      -1,
      1,
    );
    return {
      chase,
      gas: c.v < goal + 1,
      brake: c.v > goal + 4,
      steer,
      boost:
        curve < 0.007 &&
        !turn?.brake &&
        this.t > 3 + c.id * 0.65 &&
        c.boost > (c.turbo ? 5 : chase > 0.2 ? 30 : 68) &&
        (!frame.dirt || chase > 0.45),
    };
  }
  advance(c, dt, input) {
    if (c.finish) return;
    const track = this.track,
      frame = track.at(c.s);
    c.damage = max(0, c.damage - dt);
    if (c.dead) {
      c.dead = max(0, c.dead - dt);
      c.v *= Math.exp(-dt * 2);
      if (!c.dead) {
        c.respawns++;
        c.heat = 0;
        c.hot = false;
        c.hp = c.maxHP;
        c.parts = [];
        c.wounds = {};
        c.burn = c.jam = c.kick = c.slide = c.charge = c.shield = c.guard = 0;
        c.item = "shield";
        c.ghost = 2.7;
        c.gun = 1;
        c.v = 24;
        c.x = clamp(c.x, -5, 5);
        c.yaw = c.side = c.steer = 0;
        this.emit("respawn", { c });
      }
      return;
    }
    for (const key of ["guard", "deflect", "jam", "kick", "shift"])
      c[key] = max(0, c[key] - dt);
    if (!c.guard) c.shield = 0;
    c.ghost = max(0, c.ghost - dt);
    c.gun = max(0, c.gun - dt);
    c.lock = max(0, c.lock - dt);
    c.cooldown = max(0, c.cooldown - dt);
    c.rocket = max(0, c.rocket - dt);
    c.heat = max(0, c.heat - dt * (c.hot ? 0.48 : 0.27));
    if (c.heat < 0.14) c.hot = false;
    const control = c.id ? this.brain(c, dt) : input;
    const steer = control.steer ?? +!!control.right - +!!control.left;
    const dirt = frame.dirt;
    const grip =
      c.grip * (dirt ? [0.76, 1.02, 0.66][c.kit] : 1) * (c.off ? 0.76 : 1);
    const steering = clamp(steer, -1, 1);
    c.steer +=
      (steering - c.steer) *
      min(1, dt * (steering ? [11, 8.7, 13][c.kit] : 18));
    c.throttle += (+!!control.gas - c.throttle) * min(1, dt * 10);
    const gear = clamp(1 + Math.floor(c.v / 13), 1, 6);
    if (gear !== c.gear && !c.shift) {
      c.shift = 0.19;
      this.emit("shift", { c, up: gear > c.gear });
      c.gear = gear;
    }
    const sliding = c.drift;
    c.braking = !!control.brake;
    c.drift =
      abs(c.steer) > 0.3 &&
      c.v > 23 &&
      (c.braking || !!control.drift || (dirt && abs(c.side) > 7));
    if (c.drift && control.drift)
      c.charge = min(1, c.charge + dt * (c.kit === 0 ? 1.34 : 1));
    else if (!control.drift) {
      if (sliding && c.charge > 0.52 && !c.jam && c.v > 21) {
        c.kick = 0.42 + c.charge * 0.53;
        c.boost = min(100, c.boost + 9);
        this.emit("kick", { c });
      }
      c.charge = 0;
    }
    const draft = this.cars.some(
      (a) =>
        a !== c &&
        !a.dead &&
        !a.finish &&
        abs(c.x - a.x) < 1.9 &&
        this.gap(c, a) > 4 &&
        this.gap(c, a) < 25,
    );
    c.draft = draft;
    const boost =
      !c.jam &&
      (c.kick > 0 || (!!control.boost && !c.lock && c.boost > 0)) &&
      c.v > 9 &&
      !c.braking;
    if (boost && !c.turbo) this.emit("boost", { c });
    c.turbo = boost;
    c.boost = clamp(
      c.boost +
        dt * (boost ? (c.kick ? 0 : -32) : c.drift ? 14 : draft ? 11 : 2.2),
      0,
      100,
    );
    if (c.boost === 0) c.lock = 2.5;
    const pace = 1 + Math.max(0, control.chase || 0) * 0.065;
    const top =
      pace * c.top * (dirt ? [0.86, 0.99, 0.803][c.kit] : 1) +
      (draft ? 4.5 : 0) +
      (boost ? 19 : 0);
    const accel = c.braking
      ? -34 * grip
      : boost
        ? c.kick > 0
          ? 31
          : 22
        : control.gas
          ? c.accel * pace * pace * (1 - 0.62 * (c.v / top) ** 2)
          : -5.5;
    c.v = clamp(
      c.v +
        dt *
          (accel -
            8 * frame.f.y -
            abs(c.steer) * 1.4 -
            (c.drift ? 2 : 0) -
            max(0, c.v - top) * 2),
      0,
      max(top, c.v - 7 * dt),
    );
    const force = frame.k * c.v * c.v;
    // Lateral acceleration in track coordinates. Grip limits turn-in while v²/R keeps increasing.
    const gripLimit = 50 * grip * min(1, c.v / 14) * (c.drift ? 1.075 : 1);
    const steeringForce = c.steer * gripLimit;
    const slip = clamp(
      (abs(force) - gripLimit) / max(12, gripLimit * 0.76),
      0,
      1,
    );
    c.slide = max(c.slide - dt * 0.76, slip);
    const lateral =
      steeringForce * (1 - 0.39 * c.slide) - clamp(force, -148, 148);
    const damping =
      (c.drift ? 2.68 : abs(steering) < 0.02 ? 3.89 : 3.5) *
      (1 - 0.64 * c.slide);
    c.side = clamp(c.side + dt * (lateral - damping * c.side), -27, 27);
    if (c.slide > 0.1)
      c.v *= Math.exp(-dt * c.slide * (control.drift && c.drift ? 0.94 : 1.88));
    c.x += dt * c.side;
    c.off = abs(c.x) > 7.45;
    if (c.off) {
      c.v *= Math.exp(-dt * (c.kit === 1 ? 0.32 : 0.64));
      c.invalid = true;
      c.charge = 0;
    }
    if (c.drift && abs(force) > gripLimit * 0.65) c.v = max(0, c.v - dt * 6);

    c.yaw +=
      (clamp(
        (c.side / max(20, c.v)) * 0.74 + c.steer * (c.drift ? 0.26 : 0.04),
        -0.45,
        0.45,
      ) -
        c.yaw) *
      min(1, dt * 9);
    if (abs(c.x) > 8.16) {
      const strength = abs(c.side);
      c.side = -sign(c.x) * max(4.8, strength * 0.49);
      c.x = sign(c.x) * 7.98;
      c.invalid = true;
      if (!c.cooldown && c.v > 5) {
        c.cooldown = 0.65;
        c.v *= clamp(0.84 - strength * 0.009, 0.57, 0.84);
        c.wallHits++;
        c.kick = 0;
        this.hit(
          c,
          Math.round(3 + strength * 0.58),
          c.x > 0 ? "right" : "left",
          null,
        );
      }
      c.v *= Math.exp(-dt * 0.67);
    }
    if (c.dead) return;
    const before = c.s;
    c.s += (dt * c.v * cos(c.yaw * 0.8)) / clamp(1 - frame.k * c.x, 0.8, 1.2);
    if (!c.item) this.collect(c, before);
    if (!c.id) {
      const turn = this.corner(c);
      if (turn) {
        const line = turn.s + (c.lap - 1) * track.length;
        if (before < line - 58 && c.s >= line - 58) c.invalid = c.off;
        if (before < line && c.s >= line)
          c.apex =
            abs(c.x) < 5.6 &&
            abs(c.steer) > 0.16 &&
            c.steer * turn.dir > 0 &&
            c.v > turn.speed * 0.57 &&
            c.v < turn.speed * 1.19;
        if (before < line + 21 && c.s >= line + 21 && c.apex && !c.invalid) {
          c.clean++;
          c.kick = max(c.kick, 0.91);
          c.boost = min(100, c.boost + 17);
          this.message("CLEAN CORNER　+17 NITRO", 1.25);
          this.emit("clean", { c });
        }
      }
    }
    if (c.s >= c.lap * track.length) {
      const t =
        this.t - (dt * (c.s - c.lap * track.length)) / max(0.001, c.s - before);
      c.splits.push(t - c.split);
      c.split = t;
      if (c.lap >= this.laps) {
        c.finish = t;
        this.results.push(c);
        this.emit("finish", { c });
      } else {
        c.lap++;
        if (!c.id) {
          this.message(
            "LAP " +
              c.lap +
              "  /  " +
              this.laps +
              "    " +
              time(c.splits.at(-1)),
            2,
          );
          this.emit("lap", { c });
        }
      }
    }
  }
  bump(a, b) {
    if (a.finish || b.finish || a.ghost || b.ghost || a.dead || b.dead) return;
    const dz = this.gap(a, b),
      dx = b.x - a.x;
    if (abs(dz) >= 4.65 || abs(dx) >= 2.12) return;
    const side = 2.12 - abs(dx) < 4.65 - abs(dz);
    const dir = sign(side ? dx : dz) || 1;
    const rel = dir * (side ? a.side - b.side : a.v - b.v);
    if (side) {
      const split = (2.13 - abs(dx)) * 0.5 * dir;
      a.x -= split;
      b.x += split;
      const push = dir * clamp(rel * 0.65 + 1.4, 0, 13);
      a.side -= push / a.mass;
      b.side += push / b.mass;
    } else {
      const rear = dir > 0 ? a : b,
        front = dir > 0 ? b : a;
      rear.s -= 4.66 - abs(dz);
      if (rel > 0) {
        rear.v = max(0, rear.v - (rel * 0.78) / Math.sqrt(rear.mass));
        front.v += rel * 0.26;
      }
    }
    const key = a.id * 8 + b.id;
    if (rel < 1.9 || this.t < (this.contacts.get(key) || 0)) return;
    this.contacts.set(key, this.t + 0.55);
    const damage = clamp(Math.round(rel * 1.09), 3, 37);
    const ap = side ? (dir > 0 ? "right" : "left") : dir > 0 ? "front" : "rear";
    const bp = side ? (dir > 0 ? "left" : "right") : dir > 0 ? "rear" : "front";
    this.hit(
      a,
      Math.round(damage * Math.sqrt(b.mass / a.mass) * (a.turbo ? 0.48 : 1)),
      ap,
      b,
    );
    this.hit(
      b,
      Math.round(damage * Math.sqrt(a.mass / b.mass) * (b.turbo ? 0.48 : 1)),
      bp,
      a,
    );
  }
  step(dt, input = {}) {
    const last = this.t;
    this.t += dt;
    if (last < 0 && Math.floor(last) !== Math.floor(this.t))
      this.emit("count", max(0, Math.ceil(-this.t)));
    if (this.t < 0) return;
    this.toast = max(0, this.toast - dt);
    for (const c of this.cars) this.advance(c, dt, input);
    for (let i = 0; i < 8; i++)
      for (let j = i + 1; j < 8; j++) this.bump(this.cars[i], this.cars[j]);
    this.projectiles(dt);
    this.results.sort((a, b) => a.finish - b.finish);
  }
}
