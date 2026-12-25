// Match the previous mix at -14.3 LUFS without re-encoding the files.
export const tracks = [
  {
    url: new URL("./soundtrack/nitro-overdrive-1.mp3", import.meta.url).href,
    gain: 1.059,
  },
  {
    url: new URL("./soundtrack/nitro-overdrive-2.mp3", import.meta.url).href,
    gain: 1.096,
  },
  {
    url: new URL("./soundtrack/grand-prix-eurobeat.mp3", import.meta.url).href,
    gain: 1.109,
  },
  {
    url: new URL("./soundtrack/turbo-horizon-1.mp3", import.meta.url).href,
    gain: 1.096,
  },
  {
    url: new URL("./soundtrack/turbo-horizon-2.mp3", import.meta.url).href,
    gain: 1.084,
  },
];

// Keep one media element and its unlocked Web Audio connection across races.
export function playSoundtrack(song, playlist = tracks, random = Math.random) {
  let queue = [],
    current,
    lastPlayed,
    backup;
  const failed = new Set();
  let active = false;
  function setLevel(racing) {
    active = racing;
    const level = (active ? 0.7 : 0.45) * current.gain;
    if (song.volume !== level) song.volume = level;
  }
  function load(url) {
    song.src = url;
    song.play().catch(() => {}); // A further gesture can resume blocked autoplay.
  }
  function next() {
    if (!queue.length) {
      queue = playlist.filter((t) => !failed.has(t));
      if (!queue.length) return;
      for (let i = queue.length - 1; i > 0; --i) {
        const j = Math.floor(random() * (i + 1));
        [queue[i], queue[j]] = [queue[j], queue[i]];
      }
      if (queue.length > 1 && queue[0] === lastPlayed) {
        const j = 1 + Math.floor(random() * (queue.length - 1));
        [queue[0], queue[j]] = [queue[j], queue[0]];
      }
    }
    current = queue.shift();
    setLevel(active);
    backup = current.url.replace(
      /^https:\/\/cdn\.jsdelivr\.net\/gh\/fdx5\/wreckfang@/,
      "https://raw.githubusercontent.com/fdx5/wreckfang/",
    );
    load(current.url);
  }
  song.addEventListener("ended", () => {
    lastPlayed = current;
    failed.clear();
    next();
  });
  song.addEventListener("error", () => {
    if (backup !== current.url) {
      const retry = backup;
      backup = current.url;
      load(retry);
    } else {
      failed.add(current);
      next();
    }
  });
  song.loop = false;
  song.preload = "auto";
  next();
  return setLevel;
}
