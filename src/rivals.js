import { avoidTraffic } from "./civilian.js";

const { abs, min, max, sqrt } = Math;
const clamp = (x, lo, hi) => max(lo, min(hi, x));
// Sample in metres. Closely spaced samples near the nose catch the entry
// to a hairpin, while the last samples cover braking from full nitro.
const preview = [0, 6, 12, 19, 27, 36, 46, 57, 69, 83, 99, 117, 138, 162, 189];
function plan(game, c, build, lead, gap, expert) {
  const { track } = game;
  c.decision = (expert ? 0.116 : 0.166) + game.random() * 0.048;
  const skill = (c.skill - 0.885) / 0.063;
  const margin = (expert ? 0.948 : 0.894) + 0.034 * skill;
  let speed2 = Infinity,
    brake = Infinity,
    left = -6.36,
    right = 6.36;
  const horizon = clamp(c.v * 0.44, 12, 39);
  for (const distance of preview) {
    const f = track.at(c.s + distance);
    const grip = c.grip * f.traction * (f.dirt ? build.dirt : 1);
    brake = min(brake, grip * (expert ? 59 : 54));
    const entry = max(0, distance - c.v * (expert ? 0.115 : 0.158) - 3);
    speed2 = min(
      speed2,
      (50 * grip * margin) / max(abs(f.k), 0.0001) + brake * entry,
    );
    if (distance <= horizon + 10) {
      left = max(left, -6.38 - f.widthDelta - min(0, f.works));
      right = min(right, 6.38 + f.widthDelta - max(0, f.works));
    }
  }
  c.cornerPace = sqrt(speed2);
  // Close the inside of the bend without chasing the apex after it passes.
  const curve =
    track.at(c.s + horizon).k * 0.7 + track.at(c.s + horizon * 0.45).k * 0.3;
  let lane =
    clamp(curve * (expert ? 335 : 297), -4.68, 4.68) +
    Math.sin(c.id * 4 + c.s * 0.009) * 0.71;
  const pass = lead && gap < 10 + max(0, c.v - lead.v) * 1.22 + c.v * 0.09;
  if (pass) {
    const room = lead.halfWidth + c.halfWidth + 0.92;
    const centre = lead.x + clamp(lead.side * 0.24, -0.86, 0.86);
    const a = centre - room,
      b = centre + room;
    // Account for other cars running alongside. A change of side carries
    // a cost so that an overtaking car commits to the open lane.
    let costA = abs(a - c.x) + 0.55 * abs(a - c.lane) + 0.43 * abs(a - lane);
    let costB = abs(b - c.x) + 0.55 * abs(b - c.lane) + 0.43 * abs(b - lane);
    for (const other of game.cars) {
      if (
        other === c ||
        other === lead ||
        other.dead ||
        other.ghost ||
        other.finish
      )
        continue;
      const dz = game.gap(c, other);
      if (dz < -6 || dz > gap + 7) continue;
      if (abs(other.x - a) < room) costA += 12;
      if (abs(other.x - b) < room) costB += 12;
    }
    lane = b > right || (a >= left && costA < costB) ? a : b;
  } else if (!c.item && gap > 19 && abs(curve) < 0.009) {
    for (const pad of game.pads) {
      if (
        pad.type === "weapon" ||
        pad.ready > game.t ||
        (pad.type === "repair" && c.hp > c.maxHP * 0.92)
      )
        continue;
      const dz = (pad.s - (c.s % track.length) + track.length) % track.length;
      if (
        dz < 47 &&
        abs(pad.x - c.x) < min(4.5, 1.7 + dz * 0.087) &&
        abs(pad.x - lane) < 4.95
      ) {
        lane = pad.x;
        break;
      }
    }
  }
  c.leftLimit = left;
  c.rightLimit = right;
  c.lane = clamp(lane, left, right);
}
export function raceLine(game, c, frame, build, lead, gap, dt) {
  const expert = game.difficulty === 3;
  c.decision -= dt;
  if (c.decision <= 0 || c.cornerPace === undefined)
    plan(game, c, build, lead, gap, expert);
  const grip =
    c.grip *
    frame.traction *
    (frame.dirt ? build.dirt : 1) *
    (c.off ? 0.76 : 1);
  const bend = frame.k * 0.72 + game.track.at(c.s + c.v * 0.096).k * 0.28;
  const line = clamp(avoidTraffic(game, c, c.lane), c.leftLimit, c.rightLimit);
  const steer = clamp(
    (line - c.x) * 0.205 - c.side * 0.066 + (bend * c.v * c.v) / (50 * grip),
    -1,
    1,
  );
  const chase = clamp((min(game.goal, game.player.s) - c.s) / 135, 0, 1);
  const braking = c.v > c.cornerPace + (c.braking ? -0.5 : 1.1);
  const blocked =
    lead &&
    gap < 6 + max(0, c.v - lead.v) * 0.48 &&
    abs(lead.x - c.x) < c.halfWidth + lead.halfWidth + 0.22;
  const boost =
    !braking &&
    !blocked &&
    !c.off &&
    c.slide < 0.08 &&
    game.t > (expert ? 1.18 : 1.8) + c.id * 0.09 &&
    c.v > 11 &&
    c.v + (c.turbo ? 1.2 : expert ? 4 : 6) < c.cornerPace &&
    abs(steer) < (c.turbo ? 0.94 : 0.81);
  return { chase, gas: !braking, brake: braking, steer, boost };
}
