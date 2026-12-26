import { Box3, MathUtils, Matrix4, Vector3 } from "three";

// Store a time window, not a frame count. Interpolate missing samples
// on slow frames so a 30 Hz game leaves the same trail as one at 120 Hz.
export class TrailHistory {
  constructor(count, seconds) {
    this.step = seconds / (count - 1);
    this.history = Array.from({ length: count }, () => new Vector3());
    this.power = new Float32Array(count);
    this.reset();
  }
  reset() {
    this.fresh = true;
    this.time = this.strength = 0;
    this.power.fill(0);
  }
  push(tip, goal, dt) {
    const { history, power, step } = this;
    if (this.fresh || dt > 0.16 || history[0].distanceToSquared(tip) > 400) {
      this.reset();
      for (const q of history) q.copy(tip);
      this.fresh = false;
      // A reset supplies one position, not an entire interval of light.
      this.strength = power[0] = goal * -Math.expm1(-dt * 12);
      return;
    }
    const old = this.strength;
    this.strength += (goal - old) * -Math.expm1(-dt * 12);
    const elapsed = this.time + dt;
    const steps = Math.floor(elapsed / step + 1e-7);
    this.time = Math.max(0, elapsed - steps * step);
    if (steps) {
      const last = history.length - 1;
      // Copy backwards without allocating. Slot zero always tracks the live emitter.
      for (let i = last; i >= 1; i--) {
        const age = this.time + (i - 1) * step;
        if (i > steps) {
          history[i].copy(history[i - steps]);
          power[i] = power[i - steps];
        } else {
          const t = Math.max(0, 1 - age / dt);
          history[i].lerpVectors(history[0], tip, t);
          power[i] = old + (this.strength - old) * t;
        }
      }
    }
    history[0].copy(tip);
    power[0] = this.strength;
  }
}

export function lampEmitter(model, car, side, point) {
  const { lensAnchors, finish, shell } = model.userData;
  if (lensAnchors) point.fromBufferAttribute(lensAnchors, 4 + 8 * side);
  else
    point.set(
      (side ? 1 : -1) * (car.halfWidth ?? 0.95) * 0.8,
      car.height * 0.5,
      2.18,
    );
  point.applyMatrix4((shell ?? model).matrixWorld);
  const hit = finish?.glow?.[2 + side] ?? 0;
  const watts = 1 - MathUtils.smoothstep(hit, 9, 29);
  // A single central lamp can occupy both anchor slots. Share its
  // luminance, but let the remaining one survive asymmetric damage.
  if (lensAnchors) {
    const width = Math.abs(lensAnchors.getX(12) - lensAnchors.getX(4));
    if (width < 0.18) {
      const other =
        1 - MathUtils.smoothstep(finish?.glow?.[3 - side] ?? 0, 9, 29);
      return (
        watts * (1 - 0.5 * other * (1 - MathUtils.smoothstep(width, 0, 0.18)))
      );
    }
  }
  return watts;
}

// Measure a fitted spoiler once in its own frame. This includes the
// end plates, stays valid as the suspension moves and follows upgrades.
const extents = new WeakMap();
function spanOf(wing) {
  if (extents.has(wing)) return extents.get(wing);
  const bounds = new Box3(),
    local = new Matrix4(),
    piece = new Box3();
  wing.updateWorldMatrix(true, true);
  const inverse = wing.matrixWorld.clone().invert();
  wing.traverseVisible((o) => {
    if (!o.geometry) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    local.multiplyMatrices(inverse, o.matrixWorld);
    bounds.union(piece.copy(o.geometry.boundingBox).applyMatrix4(local));
  });
  const span = bounds.isEmpty() ? null : bounds;
  extents.set(wing, span);
  return span;
}

export function wingEmitter(model, car, side, point) {
  const { parts, shell } = model.userData;
  const wing = parts?.wing;
  if (wing && !wing.visible) return false;
  const span = wing && spanOf(wing);
  if (span) {
    if (!side) wing.updateWorldMatrix(false, false);
    point
      .set(
        side ? span.max.x : span.min.x,
        span.max.y - 0.044,
        span.max.z - 0.022,
      )
      .applyMatrix4(wing.matrixWorld);
  } else {
    point
      .set(
        (side ? 1 : -1) * (car.halfWidth ?? 0.95) * 0.94,
        car.height * 0.78,
        1.96,
      )
      .applyMatrix4((shell ?? model).matrixWorld);
  }
  return true;
}
