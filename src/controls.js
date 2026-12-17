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
  const magnitude = Math.max(0, (Math.abs(offset) - 0.08) / 0.54);
  return magnitude
    ? Math.sign(offset) * Math.min(1, (magnitude * sensitivity) / 100)
    : 0;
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
