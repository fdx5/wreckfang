import * as T from "three";

// A breached armour section can still hang from its hinges. Measure the
// distance to the span of the panel, rather than just its mounting point.
export function panelFailure(panel, point, kind, wounds, lethal) {
  const { x, y, z } = panel.position;
  const side = panel.name === "right" || panel.name === "left";
  const wing = panel.name === "wing";
  const hood = panel.name === "hood";
  const dx = Math.max(0, Math.abs(point.x - x) - (side ? 0 : 0.86));
  const dz = Math.max(
    0,
    Math.abs(point.z - z) - (side ? 0.92 : hood ? 0.56 : 0.16),
  );
  const dy = Math.max(0, Math.abs(point.y - y) - (side ? 0.41 : 0.23));
  const distance = Math.hypot(dx, dy, dz);
  const blast = ["rocket", "shell", "blast"].includes(kind);
  const reach = blast ? 1.43 : kind === "contact" ? 1.05 : 0.82;
  const stress = Math.max(0, 1 - distance / (reach + 0.76));
  const drop =
    wounds >= (wing ? 32 : side ? 78 : 70) || (lethal && distance < reach);
  const bend = Math.max(Math.min(wounds / 52, 1), stress * (lethal ? 1 : 0.68));
  // Opposite doors droop in opposite directions. Bumpers pivot at the
  // surviving fastener, and bonnet and wing lift around their crossbars.
  const hand = Math.sign(side ? x : point.x || 0.01);
  const pitch = hood
    ? -0.14
    : wing
      ? 0.18
      : side
        ? -0.04 * point.z
        : 0.045 * Math.sign(z);
  panel.rotation.x += pitch * bend;
  panel.rotation.y += hand * bend * (side ? 0.095 : 0.043);
  panel.rotation.z -= hand * bend * (side ? 0.046 : hood ? 0.041 : 0.092);
  return drop;
}

// Avoid Object3D.clone serialising the factory vertex backups on impact.
// Debris lives only for the lifetime of the car's existing GPU resources.
export function debrisCopy(item) {
  const piece = item.isMesh
    ? new T.Mesh(item.geometry, item.material)
    : new T.Group();
  piece.position.copy(item.position);
  piece.quaternion.copy(item.quaternion);
  piece.scale.copy(item.scale);
  piece.castShadow = item.castShadow;
  piece.receiveShadow = item.receiveShadow;
  for (const child of item.children)
    if (child.visible) piece.add(debrisCopy(child));
  return piece;
}

export function buckleAxle(wheels, point, kind) {
  const blast = ["rocket", "shell", "blast"].includes(kind);
  let nearest = null,
    best = blast ? 2.16 : kind === "contact" ? 1.38 : 0.89;
  for (const wheel of wheels) {
    const d = point.distanceTo(wheel.position);
    if (d < best) {
      nearest = wheel;
      best = d;
    }
    const angle = Math.max(0, 1 - d / 2.85);
    wheel.userData.bend =
      Math.sign(wheel.position.x) * angle * (blast ? 0.86 : 0.61);
  }
  return nearest;
}
