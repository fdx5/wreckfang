import { spans } from "./regions.js";
export function hasRail(track, i) {
  const id = track.id;
  return (
    (id === 5 && i > 86 && i < track.length - 85) ||
    (!spans[id].some(([a, b]) => i >= a && i < b) &&
      (track.at(i).dirt ||
        (i > 145 && i < track.length - 150 && Math.sin(i * 0.019) > 0.075)))
  );
}
