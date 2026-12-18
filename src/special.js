import { byId, stats } from "./catalog.js";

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
export function install(car, equipped, base) {
  const bonus = stats(equipped);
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
      target: rocket ? target : null,
      side: Math.sign(s.tips[n][0]) || 1,
    };
    g.bullets.push(b);
    g.emit("shot", b);
  }
}
export function stopSpecial(c) {
  const s = c.special;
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
