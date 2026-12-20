import { MathUtils } from "three";

// One continuous dolly on the clear side of the staggered grid. Race time
// controls the shot even when a frame is skipped or the countdown is paused.
export function gridCamera(track, player, seconds, aspect, origin, target) {
  const t = MathUtils.clamp((seconds + 3.6) / 3.1, 0, 1);
  const pull = MathUtils.smootherstep(t, 0.32, 1);
  const arc = 2.63 * (1 - MathUtils.smootherstep(0.16 + t * 0.84, 0, 1));
  const portrait = MathUtils.clamp(1.28 - aspect, 0, 0.8);
  const height = player.height;
  const radius = 5.8 + 0.35 * (height - 1.46) + 0.48 * t;
  const side = player.x < 0 ? -1 : 1;
  const x = side * Math.min(8.54, Math.abs(player.x) + radius * Math.sin(arc));
  const dolly = track.point(
    player.s - radius * Math.cos(arc),
    x,
    height * (0.41 + 0.32 * t) + 0.06,
  );
  const aim = track.point(player.s - 0.16 * t, player.x, height * 0.49);
  origin.lerp(dolly, 1 - pull);
  target.lerp(aim, 1 - pull * pull);
  return {
    weight: 1 - pull,
    fov: 45 + 3 * t + 47 * portrait + 3 * Math.max(0, height - 1.5),
    focus: dolly.distanceTo(aim),
  };
}
