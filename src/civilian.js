import { contactPlane, separateObstacle } from "./motion.js";
import { tablet } from "./device.js";

// Length, width across the sills and height of the modelled desktop bodies.
// Contact boxes and gunfire follow the vehicle that is actually drawn.
const bodies = {
  Metro: [4.04, 1.71, 1.52],
  Linea: [4.55, 1.74, 1.5],
  Crest: [5.18, 1.96, 1.45],
  Comet: [4.42, 1.92, 1.38],
  Parcel: [4.88, 1.86, 1.32],
  "City Cab": [4.98, 1.8, 1.5],
  Kite: [3.82, 1.75, 1.53],
  Volt: [4.42, 1.74, 1.35],
  Veloce: [4.6, 2.08, 1.17],
  Aria: [4.6, 2.08, 1.17],
  Sprint: [4.82, 1.9, 1.42],
  Meteor: [4.6, 2.08, 1.17],
  Atlas: [4.32, 1.75, 1.53],
  Nomad: [4.32, 1.75, 1.53],
  Ranger: [4.42, 1.81, 1.88],
  Summit: [4.42, 1.81, 1.88],
  Trail: [4.92, 1.9, 1.92],
  Field: [5, 1.8, 1.94],
  Voyager: [5.1, 2, 2.14],
  Transit: [5.1, 2, 2.14],
  Shuttle: [6.9, 2.13, 2.3],
  "City 32": [11.4, 2.5, 2.82],
  Horizon: [11.9, 2.48, 3.49],
  Aggregate: [7.9, 2.6, 3.12],
  Batch: [7.9, 2.6, 3.81],
  Freight: [6.3, 2.42, 2.98],
  Fuel: [8.64, 2.6, 3.65],
  Recovery: [6.6, 2.44, 2.92],
  Rescue: [5.7, 2.2, 2.53],
  Lift: [6.6, 2.5, 2.68],
};
function measured(name, length, width, height) {
  if (!tablet) [length, width, height] = bodies[name];
  return { length, width, height };
}

// Dimensions in metres. Last two columns locate the roof ends along the
// wheelbase as fractions of the full length, measured from the nose.
export const fleet = [
  ["Metro", "hatch", 3.67, 1.68, 1.49, 0xffca35, 0.34, 0.84],
  ["Linea", "sedan", 4.55, 1.82, 1.44, 0xb6c8d9, 0.39, 0.69],
  ["Crest", "sedan", 5.12, 1.94, 1.51, 0x253144, 0.36, 0.73],
  ["Comet", "fastback", 4.81, 1.89, 1.4, 0x90383d, 0.37, 0.64],
  ["Parcel", "wagon", 4.74, 1.86, 1.53, 0x558b92, 0.35, 0.88],
  ["City Cab", "taxi", 4.68, 1.83, 1.48, 0xffab0b, 0.37, 0.7],
  ["Kite", "hatch", 4.15, 1.79, 1.42, 0x2471ba, 0.36, 0.78],
  ["Volt", "fastback", 4.38, 1.86, 1.48, 0xe2e2de, 0.32, 0.68],
  ["Veloce", "gt", 4.57, 1.99, 1.22, 0xe33721, 0.38, 0.61],
  ["Aria", "coupe", 4.33, 1.86, 1.29, 0xf2bd31, 0.43, 0.66],
  ["Sprint", "roadster", 3.94, 1.8, 1.23, 0x247166, 0.45, 0.64],
  ["Meteor", "gt", 4.89, 2, 1.32, 0x494783, 0.42, 0.68],
  ["Atlas", "suv", 4.93, 1.98, 1.86, 0xe0ded5, 0.34, 0.9],
  ["Nomad", "cross", 4.41, 1.86, 1.65, 0xba5021, 0.36, 0.76],
  ["Ranger", "offroad", 4.2, 1.93, 1.91, 0x777a48, 0.33, 0.91],
  ["Summit", "suv", 5.21, 2.03, 1.89, 0x28393c, 0.33, 0.86],
  ["Trail", "pickup", 5.44, 2.03, 1.89, 0x9d232c, 0.33, 0.59],
  ["Field", "pickup", 5.06, 1.92, 1.78, 0xb3bdc1, 0.34, 0.49],
  ["Voyager", "mpv", 4.96, 1.9, 1.8, 0x38577a, 0.27, 0.88],
  ["Transit", "van", 5.76, 2.07, 2.55, 0xe7e6dd, 0.22, 0.95],
  ["Shuttle", "minibus", 6.34, 2.13, 2.73, 0xeda12a, 0.2, 0.94],
  ["City 32", "bus", 10.82, 2.48, 3.12, 0x158888],
  ["Horizon", "coach", 11.88, 2.52, 3.55, 0x3365ad],
  ["Aggregate", "dump", 7.83, 2.52, 3.32, 0xf39815],
  ["Batch", "mixer", 8.65, 2.52, 3.72, 0xe9e6d9],
  ["Freight", "box", 7.26, 2.41, 3.4, 0x285799],
  ["Fuel", "tank", 8.78, 2.51, 3.35, 0xb83922],
  ["Recovery", "flatbed", 7.44, 2.4, 2.68, 0xe8aa20],
  ["Rescue", "fire", 8.36, 2.48, 3.15, 0xc12f24],
  ["Lift", "crane", 8.14, 2.51, 3.58, 0xe18b15],
].map(
  ([name, style, length, width, height, color, roofStart, roofEnd], index) => ({
    name,
    style,
    ...measured(name, length, width, height),
    color,
    roofStart,
    roofEnd,
    index,
    heavy: roofStart === undefined,
  }),
);

const { abs, min, max, sign } = Math;
const bound = (n, a, b) => min(b, max(a, n));
export const trafficCount = 18;
const wreckSeconds = 1.5;

function laneX(c, frame) {
  const width = 9.3 + frame.widthDelta - abs(frame.works) * 0.5;
  return -frame.works * 0.5 + c.dir * width * (c.outer ? 0.68 : 0.28);
}

// Keep traffic off the approach, ramp, broken deck, landing and loop.
// The simulation continues along the hidden section so spacing is preserved.
function visibility(track, s) {
  const st = track.stunt;
  if (track.sky) {
    // Slow traffic stays on the ground: it leaves before the ramp and joins
    // again well past the point where the suspended course touches down.
    const { start, end } = track.sky;
    const near = min(abs(s - start), abs(s - end));
    if (s > start && s < end) return 0;
    if (near < 230) return bound((near - 130) / 60, 0, 1);
  }
  if (!st) return 1;
  return bound(
    max(st.start - 78 - s, s - st.start - (st.span || st.gap) - 77) / 36,
    0,
    1,
  );
}

// Lanes are circular queues around the ground circuit alone.
const lapOf = (track) => track.length - (track.sky?.length ?? 0);
const toLane = (track, s) =>
  track.sky && s >= track.sky.end ? s - track.sky.length : s;
const fromLane = (track, s) => {
  s = (s + lapOf(track)) % lapOf(track);
  return track.sky && s >= track.sky.start ? s + track.sky.length : s;
};

export function createTraffic(race, unreinforcedHP) {
  const { track, player } = race;
  const seed = race.random();
  const offset = Math.floor(seed * fleet.length);
  const cars = Array.from({ length: trafficCount }, (_, i) => {
    const spec = fleet[(offset + i * 7) % fleet.length];
    const dir = i % 2 ? -1 : 1;
    const outer = !!(i & 2);
    const s = fromLane(
      track,
      119 +
        ((lapOf(track) - 270) *
          (i + 0.5 + 0.29 * Math.sin(i * 83 + track.id + seed * 6.28))) /
          trafficCount,
    );
    const top = player.top * 0.5,
      maxHP = unreinforcedHP * 0.175;
    const cruise = top * (outer ? 0.67 : 0.89);
    const alpha = visibility(track, s);
    const c = {
      spec,
      id: i + race.cars.length,
      name: spec.name,
      dir,
      outer,
      top,
      maxHP,
      hp: maxHP,
      halfLength: spec.length * 0.5,
      halfWidth: spec.width * 0.5,
      height: spec.height,
      mass: spec.heavy ? 2.15 : spec.height > 1.6 ? 1.28 : 0.92,
      s,
      cruise,
      v: dir * cruise,
      x: 0,
      side: 0,
      air: 0,
      yaw: dir < 0 ? Math.PI : 0,
      alpha,
      ghost: alpha === 0,
      dead: 0,
      jam: 0,
      shield: 0,
      braking: false,
      gear: 3,
      roll: 0,
      spin: 0,
      damage: 0,
    };
    c.x = laneX(c, track.at(s));
    return c;
  });
  // Each lane is a circular queue. Cars never voluntarily switch queues.
  for (const car of cars) {
    const lane = cars.filter((c) => c.dir === car.dir && c.outer === car.outer);
    car.ahead =
      lane[(lane.indexOf(car) + car.dir + lane.length) % lane.length].id -
      race.cars.length;
    car.spacing = lapOf(track) / lane.length;
  }
  return cars;
}

export function trafficHit(
  race,
  c,
  amount,
  part,
  source,
  impact,
  kind,
  projectile,
) {
  c.hp = max(0, c.hp - amount);
  c.damage = 0.28;
  race.emit("hit", {
    c,
    amount,
    part,
    source,
    impact,
    kind,
    pulseIndex: projectile?.pulseIndex,
    special: projectile?.special,
  });
  if (!c.hp) {
    c.dead = 2.4;
    c.v *= 0.25;
    // Credit only the driver who landed the final hit, including splash damage.
    const rewarded =
      !!source &&
      race.cars[source.id] === source &&
      !source.dead &&
      !source.finish;
    if (rewarded && source === race.player && race.flair) race.flair.traffic++;
    if (rewarded)
      source.wreckBoost = min(
        2 * wreckSeconds,
        source.wreckBoost + wreckSeconds,
      );
    race.emit("wreck", { c, source, rewarded, kind });
  }
}

function move(race, c, dt) {
  const { track } = race;
  const ahead = race.traffic[c.ahead];
  c.damage = max(0, c.damage - dt);
  c.jam = max(0, c.jam - dt);
  if (c.dead) {
    c.v *= Math.exp(-3 * dt);
    c.side *= Math.exp(-4.5 * dt);
    c.dead = max(0, c.dead - dt);
    if (!c.dead) {
      // Follow the queue invisibly until there is room to return to play.
      c.rejoining = true;
      c.v = c.dir * c.cruise;
      c.side = c.roll = c.jam = 0;
    }
  } else {
    const lap = lapOf(track);
    const gap =
      (c.dir * (toLane(track, ahead.s) - toLane(track, c.s)) + lap) % lap;
    const curve = abs(track.at(c.s + 21 * c.dir).k);
    const target =
      min(
        c.top,
        Math.sqrt(17 / max(0.001, curve)),
        max(0, c.cruise + (gap - c.spacing) * 0.043),
        max(0, (gap - 12) * 0.72),
      ) * (c.jam ? 0.5 : 1);
    const speed = abs(c.v);
    c.braking = speed > target + 1;
    c.v =
      c.dir *
      bound(target, max(0, speed - 12 * dt), min(c.top, speed + 5 * dt));
    c.gear = 1 + Math.floor(abs(c.v) / 13);
    const lane = laneX(c, track.at(c.s + c.v * 0.21));
    c.side += ((lane - c.x) * 31 - 10 * c.side) * dt;
  }
  c.s = fromLane(track, toLane(track, c.s) + c.v * dt);
  const frame = track.at(c.s);
  c.x = bound(
    c.x + c.side * dt,
    -9.2 - frame.widthDelta - min(0, frame.works) + c.halfWidth,
    9.2 + frame.widthDelta - max(0, frame.works) - c.halfWidth,
  );
  c.yaw =
    (c.dir < 0 ? Math.PI : 0) +
    bound(Math.atan2(c.side * c.dir, max(12, abs(c.v))), -0.29, 0.29);
  c.spin += abs(c.v) * dt;
  c.roll +=
    (bound(frame.k * c.v * c.v * 0.0018, -0.06, 0.06) * c.dir - c.roll) *
    min(1, dt * 6);
  // Never fade a vehicle in on top of a racer. Once visible it remains
  // solid throughout the approach fade, even at partial opacity.
  const alpha = visibility(track, c.s);
  c.alpha =
    c.ghost &&
    alpha > 0 &&
    race.cars.some((a) => !a.finish && abs(race.gap(a, c)) < (a.id ? 12 : 36))
      ? 0
      : alpha;
  if (c.rejoining) {
    if (race.cars.some((a) => abs(race.gap(a, c)) < (a.id ? 45 : 225)))
      c.alpha = 0;
    else {
      c.rejoining = false;
      c.hp = c.maxHP;
    }
  }
  c.ghost = c.alpha === 0;
}

// Steering response from the time to contact, including oncoming vehicles.
export function avoidTraffic(race, car, lane) {
  let soon = 1.55 + race.difficulty * 0.12;
  for (const c of race.traffic) {
    if (c.dead || c.ghost) continue;
    const gap = race.gap(car, c);
    if (gap < 0 || gap > 135 || car.v <= c.v) continue;
    const eta = max(0, gap - c.halfLength - 2.32) / (car.v - c.v);
    const room = car.halfWidth + c.halfWidth + 0.84;
    if (eta >= soon || (abs(c.x - car.x) > room && abs(c.x - lane) > room))
      continue;
    soon = eta;
    lane = c.x - sign(c.x) * room;
  }
  return lane;
}

export function stepTraffic(race, dt) {
  for (const c of race.traffic) move(race, c, dt);
  for (const a of race.cars) {
    if (a.finish || a.dead || a.flight) continue;
    for (const b of race.traffic) {
      if (b.ghost) continue;
      const dz = race.gap(a, b);
      if (abs(dz) > b.halfLength + 3) continue;
      const dx = b.x - a.x;
      const plane = contactPlane(a, b, dx, dz);
      if (!plane) continue;
      if (!a.id) race.touched = true;
      const { nx, nz } = plane;
      const closing = (a.v - b.v) * nz + (a.side - b.side) * nx;
      const lateral = abs(nx) > abs(nz);
      const side = lateral ? sign(nx) : sign(dx) || -b.dir;
      separateObstacle(race.track, a, b, plane);
      if (b.dead) {
        // Sweep the wreck aside while preserving the successful ram's boost.
        if (!lateral && abs(b.side) < 5)
          b.side = (abs(b.x) > 5 ? -sign(b.x) : side) * 8;
        continue;
      }
      const key = a.id + ":" + b.id;
      if (closing < 1.5 || race.t < (race.contacts.get(key) || 0)) continue;
      race.contacts.set(key, race.t + 0.85);
      // Deflect both bodies on head-on contact to avoid pinning a racer
      // against a vehicle travelling in the opposite direction.
      const kick = min(10, closing * 0.36);
      a.side -= (side * kick) / a.mass;
      a.tailRate += side * kick * 0.12;
      b.side += (side * kick * 1.45) / b.mass;
      b.v *= lateral ? 0.92 : 0.46;
      a.invalid = true;
      if (a.ghost) continue;
      const damage = min(39, max(2, Math.round(closing * 0.62)));
      const part = lateral
        ? side > 0
          ? "right"
          : "left"
        : nz > 0
          ? "front"
          : "rear";
      const other = lateral
        ? side * b.dir > 0
          ? "left"
          : "right"
        : nz * b.dir > 0
          ? "rear"
          : "front";
      race.hit(
        a,
        Math.ceil(damage * Math.sqrt(b.mass / a.mass) * (a.turbo ? 0.48 : 1)),
        part,
        b,
      );
      race.hit(
        b,
        Math.ceil(damage * 1.6 * Math.sqrt(a.mass / b.mass)),
        other,
        a,
      );
      // A successful ram still costs HP and deflects the racer, but keeps
      // forward momentum so the reward accelerates out of the impact.
      if (!b.dead || a.dead)
        a.v -= min(a.v * 0.53, (max(0, nz) * closing * 0.34 * b.mass) / a.mass);
      if (a.dead) break;
    }
  }
}
