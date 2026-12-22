import { tr } from "./language.js";

// Risk and reward for the player only: near misses, a timed launch, three
// goals per race and the fang meter they feed. Uses no race randomness, so
// the opponents drive exactly as before.
const { abs, min, max, floor } = Math;
export const fangSeconds = 6;
export const launchWindow = 0.5;
export const fangDamage = 1.25;

const goals = [
  { id: "near", label: "아찔한 통과", target: 5 },
  { id: "clean", label: "클린 코너", target: 4 },
  { id: "passes", label: "클린 추월", target: 4 },
  { id: "destroyed", label: "라이벌 격파", target: 2 },
  { id: "traffic", label: "일반 차량 격파", target: 4 },
  { id: "drift", label: "드리프트", target: 12, unit: "s" },
  { id: "chain", label: "클린 연속", target: 3 },
  { id: "fangs", label: "팽 모드 발동", target: 2 },
];
export const goalLabel = (goal) => tr(goal.label);

export function createFlair(seed = 0) {
  const flair = {
    meter: 0,
    active: 0,
    fangs: 0,
    near: 0,
    drift: 0,
    traffic: 0,
    launched: false,
    pressed: null,
    gas: false,
    boost: false,
    touchedAt: -9,
    streak: 0,
    streakUntil: 0,
    last: { clean: 0, passes: 0, destroyed: 0, traffic: 0, respawns: 0 },
    gaps: new Map(),
    goals: [],
  };
  assignGoals(flair, seed);
  return flair;
}

// Three different goals. Any integer is a valid seed.
export function assignGoals(flair, seed) {
  const pool = goals.slice();
  let n = abs(floor(seed));
  flair.goals = Array.from({ length: 3 }, () => {
    const [goal] = pool.splice(n % pool.length, 1);
    n = floor(n / 3) + 5;
    return { ...goal, value: 0, done: false };
  });
}

function charge(race, amount) {
  const { flair, player } = race;
  if (flair.active) return;
  flair.meter = min(100, flair.meter + amount);
  if (flair.meter < 100) return;
  flair.active = fangSeconds;
  flair.fangs++;
  race.message(tr("팽 모드! 니트로 무제한 · 공격력 +25%"), 1.6);
  race.emit("fang", { c: player });
}

// Take a fresh press during the last half second of the countdown.
export function readyLaunch(race, input) {
  const { flair } = race;
  const gas = !!input.gas,
    boost = !!input.boost;
  // Track both: automatic throttle holds gas, leaving nitro for the timing.
  if ((gas && !flair.gas) || (boost && !flair.boost)) flair.pressed = race.t;
  if (!gas && !boost) flair.pressed = null;
  flair.gas = gas;
  flair.boost = boost;
}

function launch(race) {
  const { flair, player } = race;
  flair.launched = true;
  if (flair.pressed === null || flair.pressed < -launchWindow) return;
  player.wreckBoost = max(player.wreckBoost, 1.1);
  race.message(tr("퍼펙트 스타트!"), 1.2);
  race.emit("overtake", { c: player });
  charge(race, 20);
}

function nearMisses(race) {
  const { flair, player: p, traffic } = race;
  const valid =
    !p.dead &&
    !p.ghost &&
    !p.off &&
    !p.flight &&
    p.v > 24 &&
    race.t - flair.touchedAt > 0.35;
  for (const c of traffic) {
    const gap = race.gap(p, c),
      before = flair.gaps.get(c);
    flair.gaps.set(c, gap);
    if (!valid || c.dead || c.ghost || c.jam) continue;
    // Ignore the wrap at the far side of the lap.
    if (!(before > 0 && gap <= 0 && before < 20)) continue;
    const room = abs(c.x - p.x) - p.halfWidth - c.halfWidth;
    if (room <= 0 || room > 1.3 || p.v - c.v < 14) continue;
    const oncoming = c.dir < 0,
      reward = (oncoming ? 14 : 7) + (room < 0.5 ? 6 : 0);
    flair.near++;
    p.boost = min(100, p.boost + reward);
    race.message(
      tr(oncoming ? "아찔한 역주행 통과" : "아찔한 통과") +
        "　+" +
        reward +
        " NITRO",
      1,
    );
    race.emit("near", { c: p, other: c, side: Math.sign(c.x - p.x) });
    charge(race, oncoming ? 17 : 9);
  }
}

function progress(race) {
  const { flair, player: p } = race;
  const values = {
    near: flair.near,
    clean: p.clean,
    passes: p.passes,
    destroyed: p.destroyed,
    traffic: flair.traffic,
    drift: flair.drift,
    chain: race.bestChain,
    fangs: flair.fangs,
  };
  for (const goal of flair.goals) {
    if (goal.done) continue;
    goal.value = min(goal.target, values[goal.id]);
    if (goal.value < goal.target) continue;
    goal.done = true;
    p.boost = 100;
    race.message(tr("미션 완료") + "　" + goalLabel(goal), 1.6);
    race.emit("goal", { c: p, goal, all: flair.goals.every((g) => g.done) });
    charge(race, 40);
  }
}

export function stepFlair(race, dt) {
  const { flair, player: p } = race;
  if (!flair.launched) launch(race);
  if (p.finish) {
    flair.active = 0;
    p.fang = false;
    return;
  }
  if (race.touched) flair.touchedAt = race.t;
  nearMisses(race);
  const { last } = flair;
  const gained = (key, value) => {
    const n = value - last[key];
    last[key] = value;
    return n;
  };
  const corners = gained("clean", p.clean),
    passes = gained("passes", p.passes),
    kills = gained("destroyed", p.destroyed),
    wrecks = gained("traffic", flair.traffic);
  if (kills > 0) {
    // Successive takedowns pay more nitro.
    if (race.t > flair.streakUntil) flair.streak = 0;
    flair.streak += kills;
    flair.streakUntil = race.t + 12;
    p.boost = min(100, p.boost + 20 * min(3, flair.streak));
    race.message(
      tr("테이크다운") + (flair.streak > 1 ? " ×" + flair.streak : ""),
      1.4,
    );
  }
  const total = corners * 14 + passes * 18 + kills * 34 + wrecks * 10;
  if (total > 0) charge(race, total);
  if (p.drift && !p.off && !p.dead) {
    flair.drift += dt;
    charge(race, dt * 7);
  }
  if (gained("respawns", p.respawns) > 0) {
    flair.meter *= 0.5;
    flair.active = 0;
  }
  if (flair.active && !p.dead) {
    flair.active = max(0, flair.active - dt);
    flair.meter = (100 * flair.active) / fangSeconds;
    p.boost = 100;
    p.surge = max(p.surge, 0.1);
  } else if (!flair.active) flair.meter = max(0, flair.meter - dt * 1.1);
  p.fang = flair.active > 0 && !p.dead;
  progress(race);
}
