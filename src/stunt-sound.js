// Short, deterministic impulses plus a seamless stereo rush. Synthesise
// once at unlock. No decoding or sample generation on the landing frame.
const { PI, sin, cos, tan, exp, tanh, min, max } = Math;
const tau = 2 * PI;
const unit = (x) => max(0, min(1, x));

const smooth = (x) => unit(x) ** 2 * (3 - 2 * unit(x));

// State-variable filter, stable while its cutoff moves every sample.
function filter(rate) {
  let a = 0,
    b = 0;
  return (x, cutoff, q) => {
    const g = tan((PI * min(cutoff, rate * 0.45)) / rate);
    const high = (x - (g + 1 / q) * a - b) / (1 + g * (g + 1 / q));
    const band = g * high + a;
    a = g * high + band;
    const low = g * band + b;
    b = g * band + low;
    return { low, band: band / q };
  };
}

function afterburner(rate, ch) {
  let seed = 911 + ch * 77;
  const noise = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 2147483648 - 1;
  };
  const [lit, thump, flutter, chest, belly, air] = Array.from(
    { length: 6 },
    () => filter(rate),
  );
  return (t) => {
    const n = noise();
    const hit =
      1.1 * sin(tau * (105 * t + 5 * (1 - exp(-26 * t)))) * exp(-11 * t) +
      1.5 * thump(n, 900, 0.8).band * exp(-24 * t);
    const open = smooth(t / 0.3);
    const thrust =
      (t > 0.015 ? 1 - exp((0.015 - t) / 0.035) : 0) *
      (0.35 + 0.65 * exp(-2.3 * max(0, t - 0.12))) *
      (1 - smooth((t - 0.9) / 0.8));
    const cutoff = 380 + 1500 * open - 900 * smooth((t - 0.35) / 1.1);
    const roar =
      (1.7 * chest(n, cutoff, 0.9).band +
        1.25 * belly(n, cutoff * 0.42, 1).band) *
      (1 + 2.52 * flutter(noise(), 38, 0.7).low);
    // The wake crosses from the left ear to the right.
    const x = t - 0.24 - 0.1 * ch;
    const wake =
      (0.75 * air(n, 3600 - 1900 * smooth((t - 0.2) / 0.7), 0.6).band) /
      (1 + 22 * x * x);
    const flame = lit(
      thrust * (1.5 * roar + 0.8 * wake),
      2600 + 1600 * open - 2200 * smooth((t - 0.4) / 0.9),
      0.75,
    ).low;
    return 0.398 * (hit + 1.25 * flame);
  };
}

export function stuntBuffers(ac) {
  const rate = min(32000, ac.sampleRate);
  let seed = 73311;
  function voice(duration, fn, stereo = false, loop = false) {
    const length = Math.round(duration * rate);
    const b = ac.createBuffer(stereo ? 2 : 1, length, rate);
    const overlap = loop ? Math.round(0.086 * rate) : 0;
    for (let channel = 0; channel < b.numberOfChannels; channel++) {
      const a = b.getChannelData(channel);
      let sub = 0,
        low = 0,
        mid = 0;
      for (let i = 0; i < length + overlap; i++) {
        seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
        const n = seed / 2147483648 - 1;
        sub += 0.021 * (n - sub);
        low += 0.102 * (n - low);
        mid += 0.45 * (n - mid);
        const t = i / rate;
        const sample =
          0.94 * tanh(fn(t, sub, low - sub, mid - low, n - mid, channel));
        if (!loop) a[i] = sample * min(1, i / 24, (length - 1 - i) / 124);
        else if (i < length) a[i] = sample;
        else {
          const k = i - length;
          const mix = (PI * 0.5 * k) / overlap;
          a[k] = cos(mix) * sample + sin(mix) * a[k];
        }
      }
    }
    return b;
  }
  let jet;
  const drop = (t, low, high, k) =>
    tau * (low * t + ((high - low) * (1 - exp(-k * t))) / k);
  return {
    // Suspension extends as the tyre leaves the lip, then the wake opens.
    unload: voice(
      0.46,
      (t, b, l, m, h) =>
        0.74 * sin(drop(t, 82, 196, 30)) * exp(-21 * t) +
        (0.62 * m + 0.29 * h) * exp(-34 * t) +
        (0.29 * sin(1298 * t) + l) * exp(-17 * t) +
        (4.5 * b + 1.65 * l + 0.33 * m) * (1 - exp(-25 * t)) * exp(-7 * t),
    ),
    // Low-frequency body heave and audible frame modes for small speakers.
    strut: voice(0.68, (t, b, l, m) => {
      const phase = drop(t, 47, 135, 33);
      return (
        (1.43 * sin(phase) + 0.67 * sin(phase * 2.07) + 0.22 * sin(1332 * t)) *
          exp(-9.8 * t) +
        (5.8 * b + 2 * l) * exp(-12 * t) +
        (m * 2.9 + 0.72 * sin(2894 * t)) * exp(-53 * t)
      );
    }),
    bite: voice(0.31, (t, b, l, m, h) => {
      const chirp = sin(drop(t, 516, 1160, 16) + l * 0.85);
      return (
        (2.63 * l + 1.85 * m + 0.56 * h) * exp(-19 * t) +
        chirp * (1 - exp(-65 * t)) * exp(-18 * t) * 0.51 +
        sin(932 * t) * 0.47 * exp(-18 * t)
      );
    }),
    grit: voice(0.55, (t, b, l, m, h) => {
      const scatter = max(
        0,
        sin(354 * t + 5 * sin(97 * t)) + 0.37 * cos(720 * t),
      );
      return (
        (3.7 * l + (2.1 * m + 0.94 * h) * scatter + 3.1 * b) * exp(-8.8 * t)
      );
    }),
    rushAir: voice(
      1.24,
      (t, b, l, m, h, ch) =>
        (4.25 * b + 1.23 * l + 0.32 * m + 0.036 * h) *
        (0.82 + 0.14 * sin(14 * t + ch) + 0.08 * cos(31 * t)),
      true,
      true,
    ),
    // Acceleration gate: the burner lights with a pressure hit, then a wide
    // jet roar opens up and tears past. No pitched sweep.
    surge: voice(
      1.7,
      (t, b, l, m, h, ch) => {
        if (t === 0) jet = afterburner(rate, ch);
        return jet(t);
      },
      true,
    ),
    // The span rings after nearly two tonnes land on it.
    slab: voice(1.35, (t, b, l, m) => {
      const phase = drop(t, 31, 92, 16);
      return (
        1.7 * sin(phase) * exp(-4.4 * t) +
        0.5 * sin(tau * 61 * t) * exp(-3.1 * t) +
        0.24 * sin(tau * 173 * t) * exp(-5.2 * t) +
        (6.2 * b + 2.1 * l) * exp(-7 * t) +
        2.4 * m * exp(-44 * t)
      );
    }),
    // Wheel passage across the six-metre steel diaphragms. Two axles
    // excite the same modes a few milliseconds apart.
    girder: voice(0.39, (t, b, l, m) => {
      const strike = (x) =>
        x < 0
          ? 0
          : (0.53 * sin(492 * x) +
              0.42 * sin(977 * x) +
              0.32 * sin(1914 * x) +
              0.21 * sin(3276 * x)) *
            exp(-19 * x);
      return (
        strike(t) +
        0.69 * strike(t - 0.043) +
        (l * 2.1 + m * 1.44) * exp(-35 * t) +
        b * 3.2 * exp(-12 * t)
      );
    }),
    overTop: voice(0.84, (t, b, l, m, h, ch) => {
      const x = t - 0.114 - 0.057 * ch;
      const whoosh = 1 / (1 + 86 * x * x);
      return (
        (1 - exp(-37 * t)) *
          whoosh *
          (b * 4.7 + l * 1.49 + m * 0.64 + 0.26 * sin(drop(t, 87, 370, 7.1))) +
        0.59 * exp(-5 * t) * sin(drop(t, 52, 145, 10))
      );
    }),
  };
}

export function stuntCue(audio, name, { c, impact, dirt, mega }) {
  const now = audio.ac.currentTime;
  const mass = max(0.68, min(1.9, c.mass));
  const speed = unit(c.v / 87);
  const rate = (0.93 + 0.13 * speed) / Math.pow(mass, 0.23);
  const hit = (key, level, pitch, lag = 0, pan = 0) =>
    audio.play(key, level, pitch, false, now + lag, audio.fx, pan);
  if (name === "booster") {
    // Each gate is taken faster than the last and burns slightly harder.
    hit("surge", 0.74, 0.93 + 0.12 * speed);
    return;
  }
  if (name === "trick") {
    hit("overTop", 0.7, 1.22);
    return;
  }
  if (name === "land" && mega) hit("slab", 0.95, 1.04 / Math.pow(mass, 0.2));
  if (name === "land") {
    const load = 0.27 + 0.73 * impact;
    hit("strut", 0.93 * load, rate);
    hit(dirt ? "grit" : "bite", load * 0.61, rate * 1.03, 0.003, -0.43);
    hit("strut", 0.48 * load, 0.82 * rate, 0.034 + 0.035 * (1 - speed), 0.22);
    hit(dirt ? "grit" : "bite", load * 0.4, 0.81 * rate, 0.084, 0.51);
  } else if (name === "launch") {
    hit("unload", 0.51 + 0.28 * speed, rate);
    if (mega) {
      hit("overTop", 0.9, 0.72, 0.03);
      hit("surge", 0.5, 1.06);
    }
  } else if (name === "loop") {
    hit("girder", 0.77, rate);
    hit("unload", 0.44, rate * 0.78, 0.056);
  } else if (name === "inverted") {
    hit("overTop", 0.86, 0.84 + 0.33 * speed);
  } else if (name === "loopExit") {
    hit("strut", 0.46, rate * 0.96);
    hit("bite", 0.31, rate, 0.035);
    hit("unload", 0.34, rate * 1.19, 0.092);
  }
}

// The cue clock is track distance, including laps, so boost, braking and
// frame rate never desynchronise the steel pulses. Only one bed is active.
export function mixStunt(audio, g, rolling, now) {
  const p = g?.player,
    airborne = rolling && p.flight && !p.flight.miss;
  // Steel under the tyres: the ground loop, or any acrobatics on the deck.
  const act = p?.act?.type;
  const aloft = act === "loop" || act === "roll" || act === "invert";
  const rail = rolling && p.inLoop && (aloft || g.track.stunt?.span);
  if (!airborne && !rail) {
    if (audio.rushBed) {
      audio.rushBed.gain.setTargetAtTime(0, now, 0.025);
      audio.rushBed.src.stop(now + 0.16);
      audio.rushBed = null;
    }
    audio.lastBeam = -1;
    return;
  }
  const speed = unit(p.v / 90);
  if (!audio.rushBed) audio.rushBed = audio.play("rushAir", 0, 1, true, now);
  const bed = audio.rushBed;
  let volume, pitch;
  if (rail) {
    const st = aloft
      ? {
          start: g.track.sky.start + p.act.start,
          span: p.act.end - p.act.start,
        }
      : g.track.stunt;
    const distance = max(0, min(st.span, (p.s % g.track.length) - st.start));
    const turns = p.act?.turns ?? 1;
    const angle = (tau * turns * distance) / st.span;
    const beam = Math.floor(distance / 12);
    const force = 0.5 + 0.5 * cos(angle);
    const descent = 0.5 - 0.5 * sin(angle);
    volume = 0.12 + 0.11 * force + 0.19 * speed + 0.08 * descent;
    pitch = 0.53 + 0.55 * speed + 0.25 * descent;
    if (beam !== audio.lastBeam && beam > 0 && distance < st.span - 3) {
      audio.play(
        "girder",
        (0.08 + 0.28 * force) * (0.55 + 0.65 * speed),
        0.63 + 0.46 * speed,
        false,
        now,
        audio.fx,
        beam % 2 ? 0.52 : -0.52,
      );
    }
    audio.lastBeam = beam;
  } else {
    const descent = unit(-p.flight.vy / 19);
    volume = 0.25 + 0.29 * speed + 0.16 * descent;
    pitch = 0.7 + 0.43 * speed + 0.18 * descent;
  }
  bed.gain.setTargetAtTime(volume, now, 0.051);
  bed.src.playbackRate.setTargetAtTime(pitch, now, 0.064);
}
