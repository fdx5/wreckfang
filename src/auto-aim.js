import { arsenal, missile } from "./race.js";

// Touch players steer with one thumb and shoot with the other, so the sight
// follows the nearest car by itself. Mouse and keyboard aiming never use this.
export const lockRange = 120;

// Where a shot fired now meets the target. Uses the same travel-time estimate
// as the projectile sweep, including the target's own speed along the road.
export function leadPoint(game, target, weapon, side = 0) {
  const c = game.player,
    from = game.muzzle(c, side);
  const speed =
    weapon.kind === "flame" ? weapon.speed : weapon.speed + c.v * 0.79;
  const instant = weapon.kind === "rail" || weapon.kind === "laser";
  let eta = 0,
    point;
  for (let i = 0; i < 3; i++) {
    point = game.track.point(
      target.s + eta * target.v,
      target.x + eta * target.side,
      (target.height + 0.08) / 2,
    );
    point.y += target.air || 0;
    if (instant) break;
    eta = point.distanceTo(from) / speed;
  }
  return point;
}

export function currentWeapon(game, rocket = false) {
  const c = game.player;
  if (rocket) return missile;
  return c.special?.selected ? c.special.weapon : arsenal[c.weapon];
}

// Nearest car ahead with a clear line of fire. The present target is kept
// until another one is clearly closer, so the sight does not flicker.
export function nearestTarget(game, previous = null, visible = () => true) {
  const c = game.player;
  if (c.dead || c.finish || c.ghost || c.jam || game.t < 0) return null;
  const weapon = currentWeapon(game),
    range = Math.min(lockRange, Math.max(weapon.range, c.rockets ? 90 : 45));
  const forward = game.track.at(c.s).f;
  const rows = [];
  for (const target of game.vehicles) {
    if (target === c || target.dead || target.finish || target.ghost) continue;
    const gap = game.gap(c, target);
    if (gap < 3 || gap > range) continue;
    const point = leadPoint(game, target, weapon);
    if (!visible(point)) continue;
    const direction = point.clone().sub(game.muzzle(c, 0)).normalize();
    if (direction.dot(forward) < 0.5) continue;
    rows.push({
      target,
      point,
      score: gap * (target === previous ? 0.72 : 1),
    });
  }
  rows.sort((a, b) => a.score - b.score);
  // Rockets reach past every primary weapon; use them as the sight line.
  for (const { target } of rows.slice(0, 4)) {
    const aim = leadPoint(game, target, missile);
    if (game.sight(aim.sub(game.muzzle(c, 0)), true)) return target;
  }
  return null;
}
