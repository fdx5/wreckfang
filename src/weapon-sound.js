// Seconds in the stereo effects bank, with 48 ms of separation for codec
// padding. Cut after decoding so every cue uses the context's sample rate.
export const weaponCues = {
  twin: [0.048, 0.59],
  twinHit: [0.686, 0.47],
  scatter: [1.204, 0.83],
  scatterHit: [2.082, 0.76],
  flame: [2.89, 1.34],
  flameHit: [4.278, 1.39],
  shell0: [5.716, 0.4],
  burst0: [6.164, 0.49],
  shell1: [6.702, 0.41],
  shell2: [7.16, 1.23],
  burst2: [8.438, 1.78],
  swarm: [10.266, 0.67],
  swarmBurst0: [10.984, 0.49],
  swarmBurst2: [11.522, 1.57],
  pulse0: [13.14, 0.24],
  pulseHit0: [13.428, 0.24],
  pulse1: [13.716, 0.24],
  pulseHit1: [14.004, 0.24],
  pulse2: [14.292, 0.57],
  pulseHit2: [14.91, 0.81],
  gun0: [15.768, 0.58],
  gunHit0: [16.396, 0.29],
  gun1: [16.734, 0.28],
  gunHit1: [17.062, 0.29],
  gun2: [17.4, 0.28],
  gunHit2: [17.728, 0.55],
  gun3: [18.326, 0.28],
  gunHit3: [18.654, 0.29],
  gun4: [18.992, 0.58],
  gunHit4: [19.62, 0.29],
  gun5: [19.958, 0.28],
  gunHit5: [20.286, 0.29],
  gun6: [20.624, 0.28],
  gunHit6: [20.952, 0.29],
  gun7: [21.29, 0.58],
  gunHit7: [21.918, 0.29],
  gun8: [22.256, 0.58],
  gunHit8: [22.884, 0.55],
  rocket: [23.482, 1.84],
  rocketHit: [25.37, 2.61],
};

export function decodeCues(ac, bank) {
  if (
    bank.numberOfChannels !== 2 ||
    Object.values(weaponCues).some(
      ([start, duration]) => start + duration > bank.duration,
    )
  )
    return;
  const rate = bank.sampleRate;
  const entries = {};
  for (const [name, [offset, length]] of Object.entries(weaponCues)) {
    const start = Math.round(offset * rate);
    const sound = ac.createBuffer(2, Math.round(length * rate), rate);
    for (let channel = 0; channel < 2; channel++) {
      const dest = sound.getChannelData(channel);
      dest.set(
        bank.getChannelData(channel).subarray(start, start + dest.length),
      );
      if (name === "flame" || name === "flameHit") {
        // Crossfade the sustained part back to itself, never the ignition.
        const left = Math.round(rate * 0.32),
          right = Math.round(rate * 0.91);
        const span = Math.round(rate * 0.062);
        for (let i = 0; i < span; i++) {
          const mix = i / span;
          dest[right - span + i] =
            dest[right - span + i] * Math.sqrt(1 - mix) +
            dest[left - span + i] * Math.sqrt(mix);
        }
      }
    }
    entries["cue-" + name] = sound;
  }
  return entries;
}

// Renew one short envelope per continuous jet, including its separate
// contact sound. A missed tick, pause or destroyed vehicle releases it.
function sustain(audio, key, at, level, pan, owner = audio) {
  const jets = (audio.jets ??= new WeakMap());
  let voices = jets.get(owner);
  if (!voices) jets.set(owner, (voices = {}));
  const prev = voices[key];
  const note =
    prev && at < prev.until
      ? prev
      : audio.play("cue-" + key, 0, 1, true, at, audio.fx, pan);
  if (!note) return;
  if (note !== prev) {
    note.src.loopStart = 0.32;
    note.src.loopEnd = 0.91;
    voices[key] = note;
  }
  note.until = at + 0.14;
  note.gain.cancelScheduledValues(at);
  note.gain.setTargetAtTime(level, at, 0.006);
  note.gain.setTargetAtTime(0, note.until, 0.066);
  note.src.stop(note.until + 0.36);
}

// Each of the nine approved reports was pitched down five semitones
// offline. Trigger only one at a time to retain the actual firing cadence.
function nextReport(audio, key) {
  const index = audio[key] ?? 0;
  audio[key] = (index + 1) % 9;
  return index;
}

export function rivalShot(audio, e, dist, pan) {
  if (!audio.buffers?.["cue-twin"]) return false;
  const key = e.special || e.kind;
  if (
    ![
      "twin",
      "shell",
      "scatter",
      "flame",
      "swarm",
      "pulse",
      "gun",
      "rocket",
    ].includes(key)
  )
    return false;
  if ((key === "swarm" && e.socket) || (key === "twin" && e.side === -1))
    return true;
  const at = audio.ac.currentTime + dist / 343;
  const level = 0.23 / (1 + 0.052 * dist);
  if (key === "flame") sustain(audio, key, at, level * 0.48, pan, e.owner);
  else if (key === "gun")
    audio.play(
      "cue-gun" + nextReport(audio, "rivalReport"),
      level,
      1,
      false,
      at,
      audio.fx,
      pan,
    );
  else
    audio.play(
      "cue-" +
        key +
        (key === "shell" || key === "pulse" ? (e.pulseIndex ?? 0) : ""),
      level,
      0.965,
      false,
      at,
      audio.fx,
      pan,
    );
  return true;
}

export function weaponSound(audio, event, e, now, pitch) {
  if (!audio.buffers?.["cue-twin"]) return false;
  const play = (key, gain, pan = 0, delay = 0, rate = 1) =>
    audio.play("cue-" + key, gain, rate, false, now + delay, audio.fx, pan);
  switch (event) {
    case "gun":
      if (e?.special) return false;
      play("gun" + nextReport(audio, "gunReport"), 0.87);
      return true;
    case "rocket":
      if (e?.special) return false;
      play("rocket", 0.61);
      return true;
    case "twin":
      // Race.launch emits both sockets. The sample contains both attacks.
      if (e.side !== -1) play("twin", 0.92, 0, 0, 1 + (pitch - 1) * 0.45);
      return true;
    case "scatter":
      play("scatter", 1.16, 0, 0, 1 + (pitch - 1) * 0.36);
      return true;
    case "pulse":
      play("pulse" + (e.pulseIndex ?? 0), 0.91, 0, 0, 1 + (pitch - 1) * 0.12);
      return true;
    case "shell":
      play(
        "shell" + (e.pulseIndex ?? 2),
        1.18,
        (e.side || 0) * 0.09,
        0,
        1 + (pitch - 1) * 0.23,
      );
      return true;
    case "flame":
      sustain(audio, "flame", now, 0.59, 0);
      return true;
    case "swarm":
      play("swarm", 1.11, 0, 0, 1 + (pitch - 1) * 0.41);
      return true;
    case "strike": {
      const dist = e.distance || 0,
        delay = dist / 343;
      const pan = Math.min(
        0.78,
        Math.max(-0.78, (e.lateral || 0) * 0.1 + (e.impactX || 0) * 0.11),
      );
      const gain = 1 / (1 + dist * 0.013);
      if (e.kind === "gun" && !e.special) {
        play(
          "gunHit" + nextReport(audio, "gunContact"),
          0.67 * gain,
          pan,
          delay,
        );
        return true;
      }
      // The rocket detonation includes the impact, deformation and debris.
      if (e.kind === "rocket" && !e.special) return true;
      if (e.kind === "pulse") {
        // Use the actual round, even if an earlier shot missed or hit a shield.
        play(
          "pulseHit" + (e.pulseIndex ?? 0),
          0.7 * gain,
          pan,
          delay,
          1 + (pitch - 1) * 0.16,
        );
        return true;
      }
      if (e.kind === "flame") {
        sustain(audio, "flameHit", now + delay, 0.415 * gain, pan);
        return true;
      }
      if (e.kind !== "twin" && e.kind !== "scatter") return false;
      const hits = (audio.cueHits ??= new WeakMap());
      const last = hits.get(e.c);
      if (last?.kind === e.kind && now - last.time < 0.075) return true;
      hits.set(e.c, { time: now, kind: e.kind });
      const rate = e.part === "rear" ? 0.97 : e.part === "hood" ? 1.055 : 1;
      play(
        e.kind + "Hit",
        gain * (e.kind === "twin" ? 0.75 : 0.92),
        pan,
        delay,
        rate * (1 + (pitch - 1) * 0.36),
      );
      return true;
    }
    case "detonate": {
      const swarm = e.special === "swarm";
      const rocket = e.kind === "rocket" && !e.special;
      if (!swarm && !rocket && e.kind !== "shell") return false;
      const dist = e.dist || 0;
      if (dist > 120) return true;
      const pan = Math.max(
        -0.84,
        Math.min(0.84, (e.lateral || 0) / Math.max(6, dist * 0.38)),
      );
      // A salvo has four independently colliding missiles. Keep individual
      // arrivals but let just one carry the long debris tail at a time.
      let level = 1.27 / (1 + 0.026 * dist);
      if (rocket) {
        play("rocketHit", level, pan, dist / 343);
        return true;
      }
      let last = (e.pulseIndex ?? 2) === 2;
      if (swarm) {
        const close = now - (audio.swarmImpact ?? -1) < 0.115;
        if (close) level *= 0.23;
        else audio.swarmImpact = now;
        last = last && !close;
      }
      play(
        (swarm ? "swarmBurst" : "burst") + (last ? 2 : 0),
        level,
        pan,
        dist / 343,
        1 + (pitch - 1) * 0.28,
      );
      return true;
    }
    default:
      return false;
  }
}
