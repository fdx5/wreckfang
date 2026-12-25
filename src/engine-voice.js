/**
 * Five cam-synchronous loops per car. The bank layout and cam frequencies
 * are shared with scripts/sound/build-engines.py. Keep the ranges in RPM
 * here so changing gearing never requires changing the recordings.
 */
const motors = [
  // family, idle, mid, high, limit, inertia, intake Hz, compressor, relief, overrun
  ["crossplane", 840, 3120, 6240, 6950, 0.056, 365, 0, 0, 0.95],
  ["pickup", 720, 2400, 4800, 5380, 0.087, 249, 0, 0, 0.4],
  ["flatplane", 1080, 4080, 7800, 8660, 0.036, 764, 1.0, 0.85, 0.67],
  ["formula", 2040, 6600, 12720, 14900, 0.022, 1220, 0, 0, 0.35],
  ["triple", 1320, 3960, 8040, 9050, 0.039, 598, 0, 0, 0.68],
  ["blower", 960, 3000, 5760, 6690, 0.069, 407, 0.62, 0, 1.34],
  ["diesel", 600, 1440, 2400, 2660, 0.128, 202, 0.87, 0.38, 0],
  ["boxer", 960, 3600, 6720, 7850, 0.045, 476, 1.1, 1, 1.22],
];
export const profiles = motors.map(
  ([
    family,
    idle,
    mid,
    high,
    limit,
    inertia,
    intake,
    compressor,
    relief,
    overrun,
  ]) => ({
    family,
    idle,
    mid,
    high,
    limit,
    inertia,
    intake,
    compressor,
    relief,
    overrun,
  }),
);
const urls = [
  new URL("./engine/bank-0.mp3", import.meta.url).href,
  new URL("./engine/bank-1.mp3", import.meta.url).href,
  new URL("./engine/bank-2.mp3", import.meta.url).href,
  new URL("./engine/bank-3.mp3", import.meta.url).href,
  new URL("./engine/bank-4.mp3", import.meta.url).href,
  new URL("./engine/bank-5.mp3", import.meta.url).href,
  new URL("./engine/bank-6.mp3", import.meta.url).href,
  new URL("./engine/bank-7.mp3", import.meta.url).href,
  new URL("./engine/tyres.mp3", import.meta.url).href,
];
const sat = (x) => Math.max(0, Math.min(1, x));
const approach = (a, b, dt, time) => a + (b - a) * -Math.expm1(-dt / time);
const equal = (x) => Math.sin(1.57079633 * sat(x));

// Leave the original drivetrain available while fetching and on decode
// failure. A bad bank cannot disable another car, UI sounds or music.
export function prepareEngines(audio, load) {
  audio.banks = [];
  return Promise.all(
    urls.map(async (url, id) => {
      try {
        const b = await audio.ac.decodeAudioData(await load(url));
        const n = id === 8 ? 3 : 5;
        if (b.duration < n * 2.2 - 0.065) return;
        // Some decoders preserve MP3 encoder delay. Both ends of each
        // loop have a 100 ms wrap guard for that case.
        const pad = b.duration - n * 2.2 > 0.025 ? 0.033 : 0;
        audio.banks[id] = Array.from({ length: n }, (_, i) => {
          const section = audio.ac.createBuffer(
            1,
            2 * b.sampleRate,
            b.sampleRate,
          );
          const start = Math.round((0.1 + 2.2 * i + pad) * b.sampleRate);
          const x = section.getChannelData(0);
          x.set(b.getChannelData(0).subarray(start, start + x.length));
          // Remove any residual codec mismatch without dipping to zero.
          const edge = x[0] - x[x.length - 1];
          for (let j = 0; j < 48; j++)
            x[x.length - 1 - j] += edge * (1 - j / 48) ** 2;
          return section;
        });
      } catch {
        /* Keep the previous motor and road beds. */
      }
    }),
  );
}

export function demand(car, profile, time, blip = 0) {
  const { idle, limit } = profile;
  const load = car.braking ? 0 : car.throttle;
  const rev = sat((car.rev - 0.115) / 0.885);
  const floating = car.flight
    ? load * 0.17 * (1 - Math.exp(-car.flight.elapsed * 9))
    : 0;
  const landing =
    car.impactTime > 0
      ? 0.067 * car.landingLoad * Math.exp(-12 * (0.4 - car.impactTime))
      : 0;
  // Downshift rev matching rises briefly above the new shaft speed.
  const throttle = time < 0 ? 0.19 + 0.08 * Math.sin(8 * time) : rev;
  const tach = sat(throttle + floating - landing + 0.067 * blip);
  return idle + (limit - idle) * tach;
}

function voiceNode(ac, buffer, to, now) {
  const src = ac.createBufferSource(),
    amp = ac.createGain();
  src.buffer = buffer;
  src.loop = true;
  amp.gain.value = 0;
  src.connect(amp);
  amp.connect(to);
  src.start(now);
  return { src, amp: amp.gain };
}
function set(node, volume, rate, now, slew = 0.027) {
  node.amp.setTargetAtTime(volume, now, slew);
  node.src.playbackRate.setTargetAtTime(
    Math.max(0.26, Math.min(2.4, rate)),
    now,
    0.013,
  );
}
function retire(nodes, now) {
  for (const n of nodes) {
    n.amp.setTargetAtTime(0, now, 0.032);
    n.src.stop(now + 0.19);
  }
}
function ignition(audio, p, now) {
  const ac = audio.ac,
    profile = profiles[p.kit];
  const exhaust = ac.createBiquadFilter();
  exhaust.type = "lowpass";
  exhaust.Q.value = -2;
  exhaust.frequency.value = 4200;
  const inlet = ac.createBiquadFilter();
  inlet.type = "peaking";
  inlet.Q.value = 1.35;
  inlet.frequency.value = profile.intake;
  exhaust.connect(inlet);
  inlet.connect(audio.fx);
  const layers = audio.banks[p.kit].map((b) => voiceNode(ac, b, exhaust, now));
  // Narrow compressor whine with a breath of broadband air, separate
  // from crank speed. The belt-driven blower follows RPM directly.
  if (profile.compressor) {
    const air = ac.createBiquadFilter();
    air.type = "bandpass";
    air.Q.value = 4.3;
    air.connect(audio.fx);
    const hiss = voiceNode(ac, audio.buffers.jet, air, now);
    const whine = ac.createOscillator(),
      amp = ac.createGain();
    whine.type = "sine";
    amp.gain.value = 0;
    whine.connect(amp);
    amp.connect(audio.fx);
    whine.start(now);
    layers.push(hiss, { src: whine, amp: amp.gain, air });
  }
  return {
    kit: p.kit,
    profile,
    layers,
    exhaust,
    inlet,
    rpm: demand(p, profile, 0),
    pressure: 0,
    load: 0,
    previous: now,
    release: now + 0.21,
  };
}

export function mixEngine(audio, p, time, now) {
  const available = p && audio.banks?.[p.kit];
  if (audio.voice && (!available || audio.voice.kit !== p.kit)) {
    retire(audio.voice.layers, now);
    audio.voice = null;
  }
  if (!available) return false;
  const voice = (audio.voice ??= ignition(audio, p, now));
  const { profile: m, layers: l } = voice;
  const dt = Math.min(0.12, Math.max(0, now - voice.previous));
  voice.previous = now;
  const throttle = p.braking ? 0 : p.throttle;
  const shift = p.shift / 0.19;
  const blip = shift > 0 && !p.upswing ? Math.sin(shift * Math.PI) : 0;
  const cut = shift > 0 && p.upswing ? Math.sin(shift * Math.PI) ** 1.2 : 0;
  const rev = demand(p, m, time, blip);
  voice.rpm = approach(
    voice.rpm,
    rev,
    dt,
    p.shift ? 0.021 : m.inertia * (rev > voice.rpm ? 1 : 1.48),
  );
  const match =
    m.family === "diesel" ? 0.09 : m.family === "formula" ? 0.48 : 0.265;
  const demandLevel = time < 0 ? 0.4 : Math.max(throttle, blip * match);
  voice.load = approach(
    voice.load,
    demandLevel,
    dt,
    demandLevel > voice.load ? 0.037 : 0.058,
  );
  voice.pressure = approach(
    voice.pressure,
    voice.load * sat(voice.rpm / m.mid - 0.22),
    dt,
    voice.load > 0.4 ? 0.32 : 0.18,
  );
  const rpm =
    voice.rpm *
    (1 +
      0.0034 * Math.sin(45 * now) +
      0.012 * Math.sin(23 * now) * sat(2 - voice.rpm / m.idle));
  const normalized = sat((rpm - m.idle) / (m.limit - m.idle));
  const pull = voice.load * (1 - 0.78 * cut);
  const take = sat((rpm - m.idle * 1.05) / (m.mid * 0.82 - m.idle));
  const high = sat((rpm - m.mid * 0.99) / (m.high * 0.89 - m.mid * 0.99));
  const trim = [0.82, 0.87, 0.75, 0.59, 0.73, 0.82, 0.82, 0.78][p.kit];
  const factor = equal(take) * (1 - 0.25 * cut) * trim;
  const power =
    (0.46 + 0.29 * normalized + 0.09 * p.thrust) * equal(pull) * factor;
  const braking =
    equal(1 - pull) *
    factor *
    (p.braking ? 0.49 : 0.429) *
    (m.family === "diesel" ? 1.12 : 1);
  set(l[0], (0.38 + 0.15 * pull) * equal(1 - take), rpm / m.idle, now);
  set(l[1], power * equal(1 - high), rpm / m.mid, now);
  set(l[2], power * equal(high), rpm / m.high, now);
  set(l[3], braking * equal(1 - high), rpm / m.mid, now);
  set(l[4], braking * equal(high), rpm / m.high, now);
  voice.exhaust.frequency.setTargetAtTime(
    1150 + 1950 * normalized + pull * (3300 + 1.44 * m.intake) + blip * 1510,
    now,
    0.036,
  );
  voice.inlet.frequency.setTargetAtTime(
    m.intake * (0.64 + 0.6 * normalized),
    now,
    0.041,
  );
  voice.inlet.gain.setTargetAtTime(0.8 + 2.1 * pull, now, 0.047);
  if (m.compressor) {
    const belt = m.family === "blower";
    const spool = belt ? normalized : voice.pressure;
    const hz = belt
      ? 310 + rpm * 0.175
      : m.family === "diesel"
        ? 432 + 920 * spool
        : 940 + 1490 * spool;
    const loud = m.compressor * spool * (0.52 + 0.48 * pull);
    set(l[5], 0.112 * loud, 0.64 + 0.51 * spool, now);
    l[6].air.frequency.setTargetAtTime(hz * 1.38, now, 0.061);
    l[6].src.frequency.setTargetAtTime(hz + 4 * Math.sin(79 * now), now, 0.039);
    l[6].amp.setTargetAtTime((belt ? 0.023 : 0.012) * loud, now, 0.039);
  }
  // Release hysteresis follows pedal position. A gear change with the
  // pedal still down must not trigger a second wastegate or afterfire.
  if (throttle > 0.67) voice.armed = true;
  else if (throttle < 0.24 && voice.armed) {
    voice.armed = false;
    if (normalized > 0.28 && now > voice.release) {
      voice.release = now + 0.36;
      if (m.relief) {
        const air = audio.play(
          "jet",
          0.245 * m.relief * voice.pressure,
          1.34,
          false,
          now,
        );
        air.src.playbackRate.exponentialRampToValueAtTime(0.41, now + 0.22);
        air.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
        air.src.stop(now + 0.33);
      }
      if (m.overrun) {
        const strength = normalized * m.overrun;
        audio.play(
          "crackle",
          0.136 * strength,
          0.68 + 0.39 * normalized,
          false,
          now + 0.048,
          audio.fx,
          -0.2,
        );
        if (strength > 0.56)
          audio.play(
            "bark",
            0.086 * strength,
            0.64 + 0.12 * normalized,
            false,
            now + 0.13,
            audio.fx,
            0.15,
          );
      }
    }
  }
  return true;
}

export function mixTyres(audio, p, zone, dirt, now) {
  const bank = audio.banks?.[8];
  if (!bank) return;
  if (
    p &&
    zone === 2 &&
    audio.ac.createStereoPanner &&
    (audio.sprayLeft || audio.sprayRight || audio.spray)
  ) {
    // Keep a single pair of decorrelated returns even on a full grid.
    audio.spray ??= [-0.82, 0.82].map((side) => {
      const pan = audio.ac.createStereoPanner();
      pan.pan.value = side;
      pan.connect(audio.fx);
      const filter = audio.ac.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 680;
      filter.Q.value = -3;
      filter.connect(pan);
      return voiceNode(audio.ac, bank[1], filter, now);
    });
    const rate = 1.05 + 0.38 * sat(p.v / 83);
    set(audio.spray[0], 0.32 * audio.sprayLeft, rate, now, 0.084);
    set(audio.spray[1], 0.32 * audio.sprayRight, rate * 1.087, now, 0.084);
  } else if (audio.spray) {
    retire(audio.spray, now);
    audio.spray = null;
  }
  if (!p) {
    if (audio.tyres) retire(audio.tyres, now);
    audio.tyres = null;
    return;
  }
  const [skid, rain, dry] = (audio.tyres ??= bank.map((b) =>
    voiceNode(audio.ac, b, audio.fx, now),
  ));
  const v = sat(p.v / 83);
  const surface = p.flight || dirt ? 0 : Math.sqrt(v);
  const wet = zone === 2;
  set(
    skid,
    surface * sat((p.scrub - 0.09) * 1.3) ** 1.25 * (wet ? 0.13 : 0.24),
    0.74 + 0.19 * v + 0.11 * p.scrub,
    now,
    0.049,
  );
  set(rain, wet ? 0.222 * surface * (0.52 + v) : 0, 0.72 + 0.34 * v, now, 0.12);
  set(
    dry,
    surface * (wet ? 0.054 : zone === 3 ? 0.062 : 0.104),
    0.63 + 0.62 * v,
    now,
    0.078,
  );
}
