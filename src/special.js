import { tr } from "./language.js";
import { byId, stats } from "./catalog.js";

export const recoilPercent = 10;

// Local coordinates in the same shell frame as the sockets on the model.
export function sockets(height, id) {
  const h = height + 0.32;
  if (id === "avenger") return [[0, h, -1.62]];
  if (id === "swarm")
    return [-0.73, -0.36, 0.36, 0.73].map((x) => [x, h, -0.85]);
  return [
    [-0.57, h, -1.24],
    [0.57, h, -1.24],
  ];
}
// Grid positions are stable even when the player takes a rival's chassis.
export function rivalParts(id, level) {
  if (level < 2) return {};
  const expert = level === 3;
  const kit = [
    null,
    { special: "prism", tire: "tire-2", armor: "armor-1" },
    { engine: "engine-2", wing: "wing-2" },
    { turbo: "turbo-1", tire: "tire-2" },
    { special: "swarm", bumper: "bumper-2", armor: "armor-1" },
    { armor: "armor-2", engine: "engine-1" },
    { bumper: "bumper-3", turbo: "turbo-1" },
    { special: "avenger", tire: "tire-1", engine: "engine-1" },
  ][id];
  if (!expert) return kit;
  return {
    ...kit,
    special: kit.special || (id === 5 ? "swarm" : "avenger"),
    tire: "tire-" + (id % 2 ? 4 : 3),
    engine: "engine-" + (id % 2 ? 3 : 4),
    armor: "armor-" + ((id % 3) + 1),
    turbo: "turbo-" + (id % 2 ? 2 : 3),
  };
}
// Give the target a chance to dodge or shield before committing to a burst.
// A driver can't use the stock gun while winding up or firing a special.
export function rivalFire(game, c, lead, gap, dt) {
  const s = c.special;
  if (s.active) return true;
  const expert = game.difficulty === 3;
  if (
    s.cool ||
    c.jam ||
    c.ghost ||
    game.t < 8 + 2 * c.id ||
    game.t < game.nextSalvo ||
    !lead ||
    gap < 8 ||
    gap > (expert ? 76 : 57) ||
    lead.shield ||
    c.flight
  ) {
    s.lock = 0;
    return false;
  }
  if (!s.lock || s.mark !== lead.id) {
    s.mark = lead.id;
    s.lock = expert ? 0.72 : 1.1;
    if (!lead.id)
      game.message(c.name + " · " + s.spec.name + tr(" 조준 중"), s.lock);
  }
  s.lock -= dt;
  if (s.lock > 0) return true;
  s.lock = 0;
  const t = gap / Math.max(150, s.weapon.speed + c.v * 0.79 - lead.v);
  const aim = game.track
    .point(lead.s + lead.v * t, lead.x + lead.side * t, lead.height * 0.57)
    .sub(muzzle(game, c, 0));
  s.selected = true;
  if (!activate(game, c, aim)) {
    s.selected = false;
    return false;
  }
  game.nextSalvo = game.t + (expert ? 2.1 : 3.4);
  c.gun = 1.4;
  c.burst = 0;
  return true;
}
export function install(car, equipped, base) {
  const bonus = stats(equipped);
  car.steeringResponse = bonus.response;
  car.top *= bonus.speed;
  car.grip *= bonus.grip;
  car.hp = car.maxHP += bonus.hp;
  car.boostScale = bonus.boost;
  const spec = byId[equipped.special];
  if (!spec) return;
  const gun = (car.special = {
    spec,
    selected: false,
    active: 0,
    cool: 0,
    shots: 0,
    tips: sockets(car.height, spec.id),
    weapon: {
      kind: { avenger: "gun", swarm: "rocket", prism: "laser" }[spec.id],
      power: base * spec.mult,
      range: spec.range,
      speed: spec.id === "swarm" ? 124 : 310,
    },
  });
  return gun;
}
export function muzzle(game, c, n) {
  const [x, h, z] = c.special.tips[n],
    f = game.track.at(c.s);
  const co = Math.cos(c.yaw),
    si = Math.sin(c.yaw);
  return game
    .pos(c, h)
    .addScaledVector(f.r, x * co - z * si)
    .addScaledVector(f.f, -z * co - x * si);
}
export function targets(game, c) {
  const range = c.special.spec.range;
  return game.cars
    .filter(
      (a) =>
        a !== c &&
        !a.dead &&
        !a.ghost &&
        !a.finish &&
        game.gap(c, a) > 0 &&
        game.gap(c, a) < range,
    )
    .sort(
      (a, b) =>
        game.pos(c).distanceToSquared(game.pos(a)) -
        game.pos(c).distanceToSquared(game.pos(b)),
    );
}
function volley(g, c) {
  const s = c.special,
    { spec, weapon } = s;
  const guided = spec.id !== "avenger";
  const choices = guided ? targets(g, c) : [];
  const frame = g.track.at(c.s);
  s.shots++;
  for (let n = 0; n < s.tips.length; n++) {
    const p = muzzle(g, c, n);
    const rocket = spec.id === "swarm";
    const target = rocket ? choices[n % choices.length] : choices[0];
    const d = target
      ? g
          .pos(target, target.height * 0.53)
          .sub(p)
          .normalize()
      : s.aim.clone();
    if (rocket)
      d.lerp(frame.f, 0.58)
        .addScaledVector(frame.u, 0.12)
        .addScaledVector(frame.r, s.tips[n][0] * 0.34)
        .normalize();
    const b = {
      owner: c,
      p,
      d,
      s: c.s - s.tips[n][2],
      age: 0,
      travel: 0,
      weapon,
      kind: weapon.kind,
      rocket,
      speed: weapon.speed + c.v * 0.79,
      socket: n,
      special: spec.id,
      ...(rocket && { pulseIndex: s.shots - 1 }),
      target: rocket ? target : null,
      side: Math.sign(s.tips[n][0]) || 1,
    };
    g.bullets.push(b);
    g.emit("shot", b);
  }
}
// Use one envelope per trigger pull, independent of pellet count or frame rate.
// Never undo braking or a collision. An already stationary car can still pull away.
export function applyRecoil(c, dt) {
  const kick = c.special?.recoil;
  if (!kick) return;
  kick.elapsed = Math.min(kick.duration, kick.elapsed + dt);
  const fraction = kick.elapsed / kick.duration;
  const limit = kick.speed * (1 - (recoilPercent / 100) * fraction);
  c.v = Math.min(c.v, Math.max(c.inLoop ? 36 : 0, limit));
  if (kick.elapsed >= kick.duration - 1e-8) c.special.recoil = null;
}
export function stopSpecial(c) {
  const s = c.special;
  s.lock = 0;
  s.recoil = null;
  if (s.active > 0) s.cool = 30;
  s.active = 0;
  s.selected = false;
}
export function activate(g, c, direction) {
  const s = c.special;
  if (g.t < 0 || s.active || s.cool || c.dead || c.finish || c.ghost || c.jam)
    return false;
  s.aim = direction.clone().normalize();
  if (s.spec.id === "avenger" && s.aim.dot(g.track.at(c.s).f) < 0.28)
    return false;
  s.recoil = {
    speed: Math.max(6, c.v),
    elapsed: 0,
    duration: s.spec.duration || 1,
  };
  s.active = s.spec.duration;
  s.shots = 0;
  volley(g, c);
  if (!s.active) {
    s.cool = 30;
    s.selected = false;
  }
  return true;
}
export function advanceSpecial(g, c, dt) {
  const s = c.special;
  s.cool = s.cool <= dt + 1e-8 ? 0 : s.cool - dt;
  if (!s.active) return;
  if (c.dead || c.finish || c.jam) return stopSpecial(c);
  s.active = Math.max(0, s.active - dt);
  const { duration, rate } = s.spec;
  while (
    s.shots < duration * rate &&
    s.shots / rate <= duration - s.active + 1e-8
  )
    volley(g, c);
  if (s.active < 1e-8) {
    s.cool = 30 - s.active;
    s.active = 0;
    s.selected = false;
  }
}
export function guide(g, b, dt) {
  if (b.target.dead || b.target.finish || b.target.ghost) {
    b.target = null;
    return;
  }
  const target = g.pos(b.target, b.target.height * 0.54);
  const v = g.track.at(b.target.s).f;
  const time = Math.min(0.23, target.distanceTo(b.p) / b.speed);
  target
    .addScaledVector(v, time * b.target.v)
    .sub(b.p)
    .normalize();
  b.d.lerp(target, 1 - Math.exp(-dt * 19)).normalize();
}
