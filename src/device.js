// iPadOS can advertise a desktop user agent and a fine pointer when paired
// with a trackpad. Screen size stays stable when the browser UI collapses.
export function isTablet({ width, height, coarse, touches, userAgent, fine }) {
  // A Windows laptop can expose both a touchscreen and a primary mouse.
  // Keep the desktop vehicle pipeline while the mouse is primary.
  if (fine && /Windows NT/.test(userAgent)) return false;
  const touchMac = touches > 0 && /Macintosh|iPad/.test(userAgent);
  return Math.min(width, height) >= 600 && (coarse || touchMac);
}

export const tablet =
  typeof window !== "undefined" &&
  isTablet({
    width: screen.width,
    height: screen.height,
    coarse: matchMedia("(any-pointer: coarse)").matches,
    fine: matchMedia("(pointer: fine)").matches,
    touches: navigator.maxTouchPoints,
    userAgent: navigator.userAgent,
  });

// Desktop Safari and other WebKit shells, never Chrome, Edge or Firefox.
export const isWebKit = (agent) =>
  /AppleWebKit/.test(agent) &&
  !/Chrome|Chromium|CriOS|FxiOS|Edg|Android/.test(agent);
export const webkit =
  typeof navigator !== "undefined" && isWebKit(navigator.userAgent || "");

// Phones and tablets race the same modelled cars as a desktop. Only the
// charts of road traffic are halved, and traffic is fetched per race.
export const handheld =
  tablet ||
  (typeof matchMedia === "function" && matchMedia("(pointer:coarse)").matches);

// Set while a course loads. Still present on the next visit only when the
// browser threw the page or its graphics context away: start lighter then.
const loadKey = "wreckfang.loading";
const store = (run) => {
  try {
    return run(sessionStorage);
  } catch {
    return null;
  }
};
// Only Safari and hand-held browsers: a desktop always keeps full quality.
export const safeMode =
  (webkit || handheld) &&
  typeof sessionStorage !== "undefined" &&
  !!store((s) => s.getItem(loadKey));
export const markLoading = () => store((s) => s.setItem(loadKey, "1"));
export const loadedSafely = () =>
  safeMode ? null : store((s) => s.removeItem(loadKey));

// Curved coachwork, wheels and turned parts use denser sections on desktop.
// The offline contact baker switches this to cover both sets.
export const tessellation = { fine: !tablet };

// Keep the player's car and the road legible even under sustained load.
// The first fallback sheds reflection captures and distant detail at the
// same resolution. Only the last two steps reduce the number of pixels.
const levels = [
  { pixels: 1152000, reach: 190, probe: 0 },
  { pixels: 1382400, reach: 218, probe: 0 },
  { pixels: 1728000, reach: 240, probe: 0 },
  { pixels: 1728000, reach: 302, probe: 18 },
  { pixels: 2160000, reach: 324, probe: 24 },
  { pixels: 2764800, reach: 360, probe: 30 },
];
export const initialLevel = 3;

export function tabletProfile(level, quality, area) {
  const profile = [
    levels[level],
    levels[0],
    levels[initialLevel],
    { pixels: 3686400, reach: 395, probe: 36 },
  ][quality];
  return {
    ...profile,
    // Even a 13-inch tablet keeps at least one sample per CSS pixel.
    pixels: Math.max(profile.pixels, Math.min(area, 1600000)),
    shadows: quality === 3,
  };
}

export function tabletGovernor() {
  let level = initialLevel;
  let slow = 0,
    belowTarget = 0,
    fast = 0,
    recovery = 0;
  let trial = 0,
    platformRate = 0;
  return {
    get level() {
      return level;
    },
    reset() {
      slow = fast = belowTarget = 0;
      trial = platformRate = 0;
    },
    // Samples are approximately one second long. A single hitch or a
    // refresh rate capped at 30 Hz must not cause a multi-step collapse.
    sample(fps, lateRatio = 0, allowPromotion = true) {
      // On high-refresh displays a good mean can hide a run of long
      // frames. Ignore isolated spikes and only shed load on repetition.
      slow = fps < 50 || lateRatio >= 0.15 ? slow + 1 : 0;
      // Some browsers present evenly at 55–57 Hz. If dropping the probe
      // made no measurable difference, restore it and keep the pixel
      // budget. Abandon this estimate immediately on genuine late frames.
      const steady = fps >= 55 && fps < 58 && lateRatio < 0.02;
      if (!steady || Math.abs(platformRate - fps) > 1) platformRate = 0;
      if (platformRate) return false;
      if (trial && (!steady || Math.abs(fps - trial) > 1)) trial = 0;
      // Sustained 50–57 FPS also needs intervention, but give short
      // bursts another sample before changing quality.
      belowTarget = fps < 58 || lateRatio >= 0.1 ? belowTarget + 1 : 0;
      fast = allowPromotion && fps >= 59.5 && lateRatio < 0.02 ? fast + 1 : 0;
      if (recovery) recovery--;
      if ((slow >= 2 || belowTarget >= 4) && level > 0) {
        if (level === initialLevel - 1 && trial && steady && allowPromotion) {
          platformRate = fps;
          level++;
        } else {
          if (level === initialLevel && steady) trial = fps;
          else trial = 0;
          level--;
        }
        recovery = 9;
      } else if (fast >= 5 && !recovery && level < levels.length - 1) {
        level++;
      } else return false;
      slow = fast = belowTarget = 0;
      return true;
    },
  };
}

// Desktop samples span two seconds. Count uneven delivery separately
// from throughput: a fast monitor can hide a series of missed frames.
// Hold recovery after a drop so busy corners don't resize HDR twice.
export function desktopGovernor() {
  const floor = 1036800,
    low = 884736,
    ceiling = 2880000;
  let pixels = ceiling,
    uneven = 0,
    strained = 0,
    slow = 0,
    fast = 0,
    stable = 0,
    hold = 0;
  return {
    get pixels() {
      return pixels;
    },
    reset() {
      uneven = strained = slow = fast = stable = hold = 0;
    },
    sample(fps, lateRatio, settled, area) {
      const previous = pixels;
      uneven = lateRatio >= 0.1 ? uneven + 1 : 0;
      // Repeated misses can cost several frames per second without
      // crossing either emergency threshold. Ignore a steady 50 Hz cap.
      strained = fps < 55 && lateRatio >= 0.06 ? strained + 1 : 0;
      slow = fps < 43 ? slow + 1 : 0;
      fast = settled && fps > 58 && lateRatio < 0.03 ? fast + 1 : 0;
      // Some browsers deliver a steady 56-58 Hz. Let those recover
      // detail too, but require a much longer run of even frames.
      stable = settled && fps >= 55.5 && lateRatio < 0.015 ? stable + 1 : 0;
      if (hold) hold--;
      if (pixels <= floor && (fps < 34 || slow >= 3)) {
        pixels = low;
      } else if (pixels > floor && (fps < 49 || uneven >= 2 || strained >= 3)) {
        const scale = fps < 35 ? 0.73 : 0.88;
        const next = Math.min(pixels, area) * scale;
        // Skip an extra resize when the next step nearly hits the floor.
        pixels = next < floor * 1.05 ? floor : next;
      } else if (!hold && (fast >= (pixels === low ? 10 : 3) || stable >= 12)) {
        pixels = pixels === low ? floor : Math.min(ceiling, pixels * 1.12);
      }
      if (previous === pixels) return false;
      if (pixels < previous) hold = 6;
      fast = stable = uneven = strained = slow = 0;
      return true;
    },
  };
}

// Keep one isolated late frame from reallocating the HDR and depth
// buffers. Yield a reflection face promptly, then resume on the normal
// credit schedule. At very low frame rates still refresh occasionally.
export function reflectionBudget() {
  let debt = 0,
    skipped = 0;
  return (rate, dt, cpu) => {
    const late = dt > 0.021 || cpu > 8;
    debt = Math.max(0, Math.min(0.42, debt + (late ? 0.12 : -dt)));
    const pause = late && skipped < 4;
    skipped = pause ? skipped + 1 : 0;
    return pause ? -1 : debt > 0.14 ? Math.min(12, rate) : rate;
  };
}
