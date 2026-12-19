// iPadOS can advertise a desktop user agent and a fine pointer when paired
// with a trackpad. Screen size stays stable when the browser UI collapses.
export const tablet =
  typeof window !== "undefined" &&
  (navigator.maxTouchPoints > 0 ||
    matchMedia("(any-pointer: coarse)").matches) &&
  Math.min(screen.width, screen.height) >= 600;

export function tabletBudget(pixels, fps, stable) {
  const steps = [320000, 460800, 640000, 884736];
  const i = steps.indexOf(pixels);
  if (fps < 31) return steps[Math.max(0, i - 2)];
  if (fps < 45) return steps[Math.max(0, i - 1)];
  if (stable >= 6) return steps[Math.min(3, i + 1)];
  return pixels;
}
