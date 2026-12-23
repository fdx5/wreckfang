import { tr } from "./language.js";
import { Vector3 } from "three";
const up = new Vector3(0, 1, 0);
const ease = (t) => t * t * (3 - 2 * t);
const clamp = (t) => Math.max(0, Math.min(1, t));
export const stunts = {
  0: { start: 554, gap: 0, rise: 3.1, name: "캐니언 점프" },
  1: { start: 1460, span: 216, radius: 34, name: "360° 루프" },
  5: { start: 752, gap: 26, rise: 3.4, name: "교량 점프" },
};

// Keep the grid and the original start line fixed. Splice a pitched helix
// into a straight and separate its entrance and exit by 28 metres.
export function stuntPath(id, pts) {
  const spec = stunts[id];
  if (!spec) return;
  const { start, span, radius, rise } = spec;
  if (!span) {
    for (let i = -30; i < 18; i++) {
      const w = i <= 0 ? (1 + i / 30) ** 2 : 1 - ease(i / 18);
      pts[start + i].y += rise * w;
    }
    return { ...spec };
  }
  const center = pts[start].clone();
  const forward = pts[start + 2]
    .clone()
    .sub(pts[start - 2])
    .setY(0)
    .normalize();
  const right = forward.clone().cross(up);
  for (let j = 1; j <= 113; j++) {
    for (const sign of [-1, 1]) {
      const p = pts[start + sign * j];
      p.addScaledVector(right, 14 * sign * ease(1 - j / 114));
      p.y += (center.y - p.y) * ease(clamp(1 - j / 51));
    }
  }
  const ring = Array.from({ length: span + 1 }, (_, j) => {
    const t = j / span,
      a = t * 2 * Math.PI;
    return center
      .clone()
      .addScaledVector(forward, radius * Math.sin(a))
      .addScaledVector(up, radius * (1 - Math.cos(a)))
      .addScaledVector(right, 28 * ease(t) - 14);
  });
  pts.splice(start, 1, ...ring);
  return { ...spec, right };
}
export function stuntFrame(stunt, i, f, r) {
  if (!stunt) return {};
  const { start, span, gap } = stunt;
  const d = i - start;
  if (!span)
    return {
      gap: d >= 0 && d < gap,
      ramp: d >= -30 && d < 0,
      landing: d >= gap && d < gap + 7,
    };
  const loop = d >= -2 && d <= span + 2;
  if (loop)
    r.copy(stunt.right).addScaledVector(f, -stunt.right.dot(f)).normalize();
  return { loop, deck: d >= -64 && d < span + 64 };
}
const local = (track, s) => ((s % track.length) + track.length) % track.length;
export function launch(g, c, before) {
  const t = g.track,
    st = t.stunt;
  if (!st || st.span || c.flight) return;
  const lip = st.start + t.length * Math.floor(c.s / t.length);
  if (before >= lip || c.s < lip) return;
  const grade = t.at(lip - 3).f.y;
  c.flight = {
    lip,
    elapsed: 0,
    y: t.point(lip, c.x).y,
    vy: c.v * grade,
    angle: Math.asin(grade),
    miss: false,
  };
  c.v *= Math.sqrt(1 - grade * grade);
  c.drift = false;
  c.scrub = 0;
  c.slide = 0;
  c.turbo = false;
  c.charge = 0;
  g.emit("launch", { c });
}
function reset(c) {
  c.air = 0;
  c.flight = null;
}
function fly(g, c, dt, input) {
  const t = g.track,
    f = c.flight;
  const steer = input.steer ?? +!!input.right - +!!input.left;
  // Downforce rises quadratically at nitro speeds. Keep even a boosted
  // vehicle below the next bridge crossbar and on the landing straight.
  const gravity = 25 * Math.max(1, (c.v / (t.stunt.gap ? 69 : 68)) ** 2);
  f.elapsed += dt;
  c.braking = false;
  c.thrust *= Math.exp(-dt * 5);
  c.side += (steer * 4 - c.side * 2.3) * dt;
  c.x += c.side * dt;
  c.s += dt * c.v;
  f.y += f.vy * dt - 0.5 * gravity * dt * dt;
  f.vy -= gravity * dt;
  f.angle +=
    (Math.atan2(f.vy, Math.max(16, c.v)) - f.angle) * Math.min(1, dt * 7);
  const ground = t.point(c.s, c.x).y;
  c.air = f.y - ground;
  const distance = c.s - f.lip;
  const edge = 8.16 + t.at(c.s).widthDelta - (c.halfWidth - 1.06);
  if (!f.miss && f.vy <= 0 && c.air <= 0) {
    if (distance < t.stunt.gap || Math.abs(c.x) > edge) {
      f.miss = true;
      f.stop = distance < t.stunt.gap ? f.lip + t.stunt.gap - 1 : c.s + 6;
      c.ghost = 2;
      if (!c.id) g.message(tr("착지 실패 · 진입 구간으로 복귀"), 1.4);
    } else {
      // Relative velocity at the contact patch, not distance flown.
      // A descending road takes energy out of the landing.
      const surface = t.at(c.s);
      const speed = Math.max(0, (surface.f.y * c.v - f.vy) * surface.u.y);
      const impact = clamp(((speed - 1.5) * Math.sqrt(c.mass)) / 21);
      c.landingLoad = impact;
      reset(c);
      c.impactTime = 0.4;
      c.side *= 0.42;
      c.boost = Math.min(100, c.boost + 15);
      g.emit("land", { c, distance, speed, impact, dirt: surface.dirt });
      if (!c.id)
        g.message(
          tr("착지 ") + Math.round(distance) + tr(" m　·　니트로 +15"),
          1.45,
        );
      return;
    }
  }
  if (f.miss) {
    c.s = Math.min(c.s, f.stop);
    if (c.air < -7) {
      c.s = f.lip - 54;
      c.x = 0;
      c.v = 36;
      c.side = c.steer = c.tail = c.tailRate = c.yaw = 0;
      c.ghost = 1.35;
      c.invalid = true;
      reset(c);
      g.placeRecovery(c);
      g.emit("recover", { c });
    }
  }
}
export function stuntDrive(g, c, dt, input) {
  const t = g.track,
    st = t.stunt;
  c.impactTime = Math.max(0, c.impactTime - dt);
  if (!st || t.at(c.s).sky) return false;
  if (c.flight) {
    fly(g, c, dt, input);
    return true;
  }
  if (!st.span) return false;
  const d = local(t, c.s) - st.start;
  if (d >= 0 && d < st.span) {
    if (!c.inLoop) {
      c.inLoop = true;
      c.pastCrest = false;
      g.emit("loop", { c });
    }
    if (!c.pastCrest && d >= st.span * 0.5) {
      c.pastCrest = true;
      g.emit("inverted", { c });
    }
    // Magnetic track keeps slow vehicles attached, including after a wreck.
    c.v = Math.max(36, c.v);
  } else if (c.inLoop) {
    c.inLoop = false;
    if (d >= st.span && c.pastCrest) g.emit("loopExit", { c });
    c.pastCrest = false;
    if (!c.id) g.message(tr("360° 루프 통과"), 1.3);
  }
  return false;
}
export function stuntHint(track, c) {
  const st = track.stunt;
  if (!st || c.dead || c.flight?.miss || track.at(c.s).sky) return "";
  const d = local(track, c.s) - st.start;
  if (c.flight)
    return "AIR　" + Math.max(0, Math.floor(c.s - c.flight.lip)) + " m";
  if (st.span && d >= 0 && d < st.span)
    return "LOOP　" + Math.floor((360 * d) / st.span) + "°";
  if (d >= 0 || d < -129) return "";
  return (
    tr(st.name) +
    "　" +
    Math.ceil(-d) +
    " m" +
    (st.gap ? tr("　·　140 km/h 권장") : "")
  );
}
