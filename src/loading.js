// The bar fills with the work that has finished, then creeps towards the next
// step. Animating only the transform keeps it moving while the main thread
// builds the scene.
export function loadBar(track) {
  const fill = track?.firstElementChild;
  let reached = 0;
  return (done, next = done, seconds = 6) => {
    if (!fill?.isConnected) return;
    const now = new DOMMatrixReadOnly(getComputedStyle(fill).transform).a;
    // Never run backwards, even when a cached step ends before the creep.
    reached = Math.max(reached, now, done);
    for (const running of fill.getAnimations()) running.cancel();
    fill.style.animation = "none";
    const scale = (x) => `scaleX(${x})`;
    const catchUp = 250;
    const duration = catchUp + seconds * 1000;
    fill.animate(
      [
        { transform: scale(now), easing: "ease-out" },
        {
          transform: scale(reached),
          offset: catchUp / duration,
          easing: "cubic-bezier(0.1, 0.6, 0.3, 1)",
        },
        { transform: scale(Math.max(reached, next)) },
      ],
      { duration, fill: "forwards" },
    );
    track.setAttribute("aria-valuenow", Math.round(reached * 100));
  };
}

// Advances an equal share for each task, in whichever order they finish.
export function countLoads(step, from, to, tasks) {
  const share = (to - from) / tasks.length;
  let done = 0;
  const show = () =>
    step(from + share * done, Math.min(to, from + share * (done + 0.85)));
  show();
  return Promise.all(
    tasks.map((task) =>
      Promise.resolve(task).then((value) => {
        done++;
        show();
        return value;
      }),
    ),
  );
}
