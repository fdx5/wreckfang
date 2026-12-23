import { labelFields } from "./language.js";
// Each physical key or pointer owns its input until that source is released.
export const bindings = {
  gas: ["가속", "KeyW"],
  brake: ["제동", "KeyS"],
  left: ["왼쪽", "KeyA"],
  right: ["오른쪽", "KeyD"],
  drift: ["드리프트", "Space"],
  boost: ["니트로", "Shift"],
  fire: ["주무기", "KeyF"],
  rocket: ["로켓", "KeyE"],
  item: ["아이템", "KeyQ"],
  look: ["후방 확인", "KeyC"],
  weapon: ["다음 무기", "KeyR"],
  center: ["조준 초기화", "KeyH"],
  aimLeft: ["조준 ←", "KeyJ"],
  aimRight: ["조준 →", "KeyL"],
  aimUp: ["조준 ↑", "KeyI"],
  aimDown: ["조준 ↓", "KeyK"],
};
labelFields(bindings, [0]);
const arrows = {
  ArrowLeft: "left",
  ArrowRight: "right",
  ArrowUp: "gas",
  ArrowDown: "brake",
};
export const defaults = () =>
  Object.fromEntries(
    Object.entries(bindings).map(([action, [, key]]) => [action, key]),
  );
export const normalizeKey = (code) =>
  /^Shift(Left|Right)$/.test(code) ? "Shift" : code;
export const label = (key) => key.replace(/^Key|^Digit/, "").toUpperCase();
export function actionFor(keys, code) {
  return (
    arrows[code] ??
    Object.keys(keys).find((a) => keys[a] === normalizeKey(code))
  );
}
const assignable = (code) =>
  /^(Key[A-Z]|Space|Shift|Digit[09]|Numpad[0-9]|Comma|Period|Slash|Semicolon|Quote|BracketLeft|BracketRight|Minus|Equal)$/.test(
    code,
  ) && code !== "KeyM";
export function restoreKeys(saved) {
  const keys = defaults();
  if (!saved) return keys;
  for (const action of Object.keys(keys)) {
    if (!assignable(saved[action])) return defaults();
    keys[action] = saved[action];
  }
  return new Set(Object.values(keys)).size === Object.keys(keys).length
    ? keys
    : defaults();
}
export function rebind(keys, action, code) {
  const key = normalizeKey(code);
  if (!assignable(key) || !Object.hasOwn(bindings, action)) return false;
  const other = actionFor(keys, key);
  if (other) keys[other] = keys[action];
  keys[action] = key;
  return true;
}
export function steerAt(x, box, sensitivity) {
  const offset = ((x - box.left) * 2) / box.width - 1;
  const magnitude = Math.max(0, (Math.abs(offset) - 0.055) / 0.49);
  return magnitude
    ? Math.sign(offset) * Math.min(1, magnitude ** (100 / sensitivity))
    : 0;
}

// Reach and handedness belong to the device, independent of the driver profile.
const layoutKey = "wreckfang.touch.v1";
export function touchLayout(saved) {
  const number = (value, min, max, fallback) =>
    Number.isFinite(value) ? Math.max(min, Math.min(value, max)) : fallback;
  return {
    size: number(saved?.size, 85, 125, 100),
    lift: number(saved?.lift, 0, 100, 0),
    right: saved?.right === true,
    dragFire: saved?.dragFire === true,
    autoAim: saved?.autoAim !== false,
  };
}
export function readTouchLayout() {
  try {
    return touchLayout(JSON.parse(localStorage.getItem(layoutKey)));
  } catch {
    return touchLayout();
  }
}
export function writeTouchLayout(layout) {
  try {
    localStorage.setItem(layoutKey, JSON.stringify(touchLayout(layout)));
  } catch {
    // Keep using the in-memory layout when storage is blocked.
  }
}

// Only cross into a pedal after moving past its rim. Sliding across a
// rocket must never trigger it. Cache the rectangles once per contact.
export function pedalAt(x, y, pedals) {
  return pedals.find(
    ({ box }) =>
      x >= box.left + 4 &&
      x <= box.right - 4 &&
      y >= box.top - 6 &&
      y <= box.bottom + 6,
  );
}

// Track vertical travel from contact, not the edge of the pad. A thumb
// resting near the top must not turn a small correction into a drift.
export function wheelInput(x, y, p, opts) {
  const dx = x - p.box.left - p.box.width / 2;
  const steer = opts.buttons
    ? Math.abs(dx) < 3
      ? 0
      : p.direction && Math.sign(dx) !== p.direction && Math.abs(dx) < 7
        ? 0
        : Math.sign(dx)
    : steerAt(x, p.box, opts.steering);
  if (steer) p.direction = Math.sign(steer);
  const up = p.y - y;
  const travel = Math.max(35, Math.min(52, (p.box.height || 84) * 0.5));
  p.drift = p.key === "drift" || up >= travel * (p.drift ? 0.47 : 1);
  const values = p.drift ? { drift: true } : {};
  // A second finger on DRIFT must not replace the first finger's steering.
  if (p.key !== "drift" || Math.abs(x - p.x) >= 10) values.steer = steer;
  return values;
}

// Run on simulation time. A tap trims the line, a hold reaches full lock.
// Assistance requests ordinary steering and brake inputs, never changes grip.
export class TouchDrive {
  reset() {
    this.direction = 0;
    this.duration = 0;
    this.braking = false;
    this.tap = 0;
    this.tapTime = 0;
    this.lastTurn = 0;
    this.turnTime = 0;
  }
  constructor() {
    this.reset();
  }
  // The down and up events of a short tap can land between two renders.
  tapDirection(dir) {
    this.tap = dir;
    this.tapTime = dir ? 0.085 : 0;
  }
  sample(game, input, opts, dt) {
    const c = game.player;
    const raw =
      input.steer ??
      (this.tapTime > 0 ? this.tap : +!!input.right - +!!input.left);
    this.tapTime = Math.max(0, this.tapTime - dt);
    const dir = Math.sign(raw);
    this.turnTime = dir ? 0.4 : Math.max(0, this.turnTime - dt);
    if (dir) this.lastTurn = dir;
    if (dir !== this.direction || !dir || c.dead) this.duration = 0;
    this.direction = dir;
    this.duration += dt;
    const gain = opts.steering / 100;
    let steer = raw;
    if (dir && !input.drift) {
      // A thumb has no feel for the lock. Build it up over half a second and
      // keep a third in reserve on straights: only a bend that needs it, a
      // long hold or catching a slide gets the full angle.
      const held = this.duration * gain;
      const here = game.track.at(c.s);
      const need = (dir * here.k * c.v ** 2) / (25 * c.grip * here.traction);
      const catching = dir * c.side < -1;
      const reserve = Math.max(need, (held - 0.6) / 0.5, catching ? 1 : 0);
      const lock = 0.64 + 0.36 * Math.max(0, Math.min(1, reserve));
      if (opts.buttons) {
        const ramp = catching ? 1 : Math.min(1, held / 0.5);
        steer *= lock * (1 - (1 - 0.3 * gain) * (1 - ramp) ** 2);
      } else steer = dir * Math.min(Math.abs(raw), lock);
    }
    const assisted = opts.assist && !input.drift && !c.dead && game.t >= 0;
    if (assisted) {
      const here = game.track.at(c.s);
      const ahead = game.track.at(c.s + c.v * 0.14);
      const curve = here.k * 0.65 + ahead.k * 0.35;
      const bend = (curve * c.v ** 2) / (50 * c.grip * here.traction);
      // Offset part of the corner load, but never fight a deliberate turn.
      if (!dir || dir * bend > 0)
        steer +=
          Math.max(-0.55, Math.min(0.55, bend * 0.64)) * (1 - Math.abs(steer));
      if (!dir) steer -= Math.max(-0.56, Math.min(0.56, c.side * 0.085));
    }
    const turn =
      assisted && opts.automatic && !input.boost && !input.brake
        ? game.corner(c)
        : null;
    this.braking =
      !!turn &&
      (turn.brake || (this.braking && turn.distance > -5 && c.v > turn.speed));
    return {
      ...input,
      touch: true,
      turnIntent: this.turnTime > 0 ? this.lastTurn : 0,
      steer: Math.max(-1, Math.min(1, steer)),
      gas: input.gas && !this.braking,
      brake: input.brake || this.braking,
    };
  }
}
// Short slow drags trim the shot. A flick can traverse the pack in one stroke.
// Use CSS pixels and pointer time, independent of render resolution and FPS.
export function aimDelta(
  dx,
  dy,
  ms,
  width,
  height,
  sensitivity,
  firing = false,
) {
  const speed = Math.hypot(dx, dy) / Math.max(5, ms);
  const u = Math.min(1, Math.max(0, (speed - 0.11) / 0.78));
  const gain =
    (((0.81 + 1.65 * u * u * (3 - 2 * u)) * sensitivity) / 100) *
    (firing ? 0.79 : 1);
  return {
    x: (dx * gain) / Math.min(width, 810),
    y: (dy * gain * 0.69) / Math.min(height, 650),
  };
}
export class Controls {
  sources = new Map();
  held = {};
  automatic = false;
  press(id, values) {
    this.sources.set(id, values);
    this.merge();
  }
  release(id) {
    if (this.sources.delete(id)) this.merge();
  }
  reset(keepGas = false) {
    for (const [id, v] of this.sources)
      if (!keepGas || !v.gas) this.sources.delete(id);
    this.merge();
  }
  merge() {
    const h = this.held;
    for (const k in h) delete h[k];
    for (const input of this.sources.values()) Object.assign(h, input);
    if (this.automatic || h.boost) h.gas = true;
    if (h.brake) {
      h.gas = false;
      h.boost = false;
    }
  }
}
