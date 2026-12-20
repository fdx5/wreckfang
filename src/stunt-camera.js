import { MathUtils } from "three";
const { smoothstep, clamp } = MathUtils;

// Use only distance on the helix or the current ballistic state. No
// timeline can outlast a slow jump, a failed landing, or a quick boost.
export function stuntCamera(track, p, frame, point, origin, target, aspect) {
  const spec = track.stunt;
  if (!spec) return null;
  let weight, side, pull, rise, roll, zoom;
  if (p.flight && !p.flight.miss) {
    const f = p.flight;
    const closing = Math.max(0, p.v * frame.f.y - f.vy);
    const eta = Math.max(0, p.air) / Math.max(1, closing);
    const approach = closing > 0 ? smoothstep(eta, 0.044, 0.41) : 1;
    weight =
      smoothstep(f.elapsed, 0, 0.43) * approach * smoothstep(p.air, 0.14, 2.32);
    side = (spec.gap ? 1 : -1) * 4.1;
    pull = 7.28;
    rise = 2.05 + 0.44 * Math.max(0, f.vy / 14);
    roll = side * 0.016;
    zoom = -10;
  } else if (spec.span && p.inLoop) {
    const t = clamp(((p.s % track.length) - spec.start) / spec.span, 0, 1);
    weight = smoothstep(t, 0, 0.33) * (1 - smoothstep(t, 0.65, 0.97));
    side = 4.85;
    pull = 7.91;
    rise = 2.47;
    roll = 0.245 * Math.sin(Math.PI * t);
    zoom = -7.8;
  } else if (p.impactTime > 0) {
    const t = 0.4 - p.impactTime;
    const damping = p.landingLoad * Math.exp(-11 * t) * Math.sin(30 * t);
    origin.addScaledVector(frame.u, -0.41 * damping);
    target.addScaledVector(frame.u, 0.13 * damping);
    return null;
  } else return null;
  if (weight < 0.0001) return null;
  weight *= clamp(aspect * 0.93, 0.44, 1);
  const x = clamp(p.x + side, -7.32, 7.32) - p.x;
  const eye = point
    .clone()
    .addScaledVector(frame.f, -pull)
    .addScaledVector(frame.r, x)
    .addScaledVector(frame.u, rise + Math.max(0, p.height - 1.6));
  const aim = point
    .clone()
    .addScaledVector(frame.f, 1.23)
    .addScaledVector(frame.u, p.height * 0.52);
  origin.lerp(eye, weight);
  target.lerp(aim, weight);
  return { roll: roll * weight, zoom: zoom * weight };
}
