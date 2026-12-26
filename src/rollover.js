import * as T from "three";

// Sample remaining solid parts once after detachment. Exclude the launcher,
// factory duplicates, smoke cards, glass flares and any detached wheel.
// Store sections, not transformed vertices, for the short tumble.
export function wreckProfile(obj, c) {
  const { shell, mats, wheels } = obj.userData;
  const sections = [];
  obj.updateWorldMatrix(true, true);
  const inverse = obj.matrixWorld.clone().invert(),
    matrix = new T.Matrix4();
  const box = new T.Box3();
  shell.traverseVisible((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.parent.name === "factory-panels")
      return;
    if (
      o.material !== mats.paint &&
      o.material !== mats.trim &&
      o.material !== mats.glass
    )
      return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    box
      .copy(o.geometry.boundingBox)
      .applyMatrix4(matrix.multiplyMatrices(inverse, o.matrixWorld));
    if (box.isEmpty()) return;
    const y = Math.min(box.max.y, c.height * 1.05);
    if (y < 0.08) return;
    // AABB corners overestimate the support of a curved greenhouse.
    // Above the belt line taper the upper edge toward the roof pillars.
    const x = Math.min(
      Math.max(Math.abs(box.min.x), Math.abs(box.max.x)),
      c.halfWidth + 0.15,
    );
    const left = Math.max(-x, box.min.x),
      right = Math.min(x, box.max.x);
    if (left > right) return;
    const shoulder = Math.min(y, c.height * 0.61);
    const high = Math.max(0.62, x * 0.71);
    sections.push(
      [left, shoulder],
      [right, shoulder],
      [Math.max(left, -high), y],
      [Math.min(right, high), y],
    );
  });
  for (const w of wheels) {
    if (!w.visible) continue;
    const radius = w.userData.radius || w.position.y;
    const outside = w.position.x + Math.sign(w.position.x) * 0.13;
    sections.push(
      [outside, radius],
      [w.position.x, 0],
      [w.position.x, 2 * radius],
    );
  }
  if (!sections.length)
    sections.push(
      [0, 0],
      [-c.halfWidth, c.height * 0.49],
      [c.halfWidth, c.height * 0.49],
      [0, c.height],
    );
  return sections;
}

export function groundWreck(obj, c) {
  const data = obj.userData,
    contact = data.contactShadow;
  const w = c.wreck,
    angle = c.hitSide * w.roll * Math.PI;
  const sn = Math.sin(angle),
    cs = Math.cos(angle);
  const sections = (data.rollProfile ??= wreckProfile(obj, c));
  let support = 0;
  for (const [x, y] of sections) support = Math.max(support, -sn * x - cs * y);
  const bounce = Math.max(0, w.air - c.air);
  // Keep the centre of the rotating car over the physics position.
  const dx = sn * c.height * 0.46;
  const lift = support + bounce;
  obj.translateX(dx);
  obj.translateY(lift);
  obj.rotateZ(angle);
  // The contact card is a child of the rolling car. Apply the inverse
  // transform so its plane stays parallel to the bank, even upside down.
  const rest = (contact.userData.rest ??= 0.057);
  const h = lift - rest;
  contact.position.set(-cs * dx - sn * h, sn * dx - cs * h, 0);
  contact.rotation.set(-Math.PI / 2, 0, -angle, "ZXY");
  contact.userData.tumble.set(w.roll, bounce);
}

export function plantShadow(obj, heave) {
  const data = obj.userData,
    contact = data.contactShadow;
  if (data.rollProfile) {
    data.rollProfile = null;
    data.impactPhase = 0;
    contact.rotation.set(-Math.PI / 2, 0, 0, "XYZ");
    contact.userData.tumble.set(0, 0);
  }
  contact.position.set(
    0,
    (contact.userData.rest ??= contact.position.y) - heave,
    0,
  );
}

// One burst for each actual contact, including when a slow frame skips
// the instant of impact. Never emit onto a bridge below a flying wreck.
export function scrape(obj, c, track, ordnance, wake) {
  const data = obj.userData,
    w = c.wreck;
  const phase = w.roll >= 0.975 ? 2 : w.roll >= 1 / 1.95 ? 1 : 0;
  if (phase <= (data.impactPhase || 0)) return;
  data.impactPhase = phase;
  if (!obj.visible || c.flight || c.air > 0.12 || w.air > 0.29) return;
  const f = track.at(w.s);
  if (f.gap) return;
  const snow = track.id === 3 && !f.sky;
  const earth = f.dirt && !f.sky;
  const wet = track.id === 2;
  const p = track.point(w.s, w.x, 0.089);
  // The edge that touched first trails the angular motion of the body.
  const side = c.hitSide;
  const out = f.r
    .clone()
    .multiplyScalar(side * Math.cos(w.yaw))
    .addScaledVector(f.f, -side * Math.sin(w.yaw));
  const along = f.f
    .clone()
    .multiplyScalar(Math.cos(w.yaw))
    .addScaledVector(f.r, Math.sin(w.yaw));
  if (snow || wet || earth) {
    for (let j = -1; j <= 1; j++) {
      wake.puff(
        p.clone().addScaledVector(along, 0.94 * j),
        out
          .clone()
          .multiplyScalar(-1.58)
          .addScaledVector(f.u, 1.31)
          .addScaledVector(along, j * 2.3),
        phase === 1 ? 1.42 : 1.12,
        wet ? 0.19 : 0.35,
        snow ? 0xe3eeff : wet ? 0xadc0ce : 0xbc9571,
        wet ? 0.38 : 0.52,
      );
    }
  }
  const count = snow || earth ? 0 : wet ? 7 : phase === 1 ? 19 : 12;
  for (let j = 0; j < count; j++) {
    const seed = (j * 0.61803 + phase * 0.29) % 1;
    const tangent = 2 * seed - 1;
    const v = along
      .clone()
      .multiplyScalar(tangent * (7.58 + 3.5 * Math.cos(j * 4.1)))
      .addScaledVector(out, -1.76 - 3.6 * Math.sin(j * 1.73))
      .addScaledVector(f.u, 0.52 + 1.81 * (0.5 + 0.5 * Math.cos(j * 3.72)));
    ordnance.chip(
      p.clone().addScaledVector(along, tangent * 1.42),
      v,
      w.s,
      "spark",
      0.16 + 0.24 * seed,
      undefined,
      seed,
    );
  }
}
