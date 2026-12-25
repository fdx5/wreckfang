import { builds } from "./race.js";
import { profiles, demand } from "./engine-voice.js";
import { spans } from "./regions.js";

// Relative velocity projected onto the line from listener to emitter.
// A car crossing the listener's plane shifts pitch smoothly through unity.
export function trafficMix(player, car, z) {
  const x = car.x - player.x;
  const distance = Math.hypot(z, x, 1.25);
  const radial =
    (z * (car.v - player.v) + x * (car.side - player.side)) / distance;
  const doppler = 343 / (343 + Math.max(-46, Math.min(46, radial)));
  const pan = (0.96 * x) / distance;
  const speed = Math.abs(car.v);
  const rpm = Math.max(0, Math.min(1, (speed - (car.gear - 1) * 13) / 13));
  const engine = car.spec
    ? car.spec.heavy
      ? 0.68
      : 0.94
    : builds[car.kit].engine;
  const pitch = (0.31 + 0.33 * rpm + 0.0045 * speed) * engine * doppler;
  const volume =
    (Math.max(0, 1 - distance / 58) ** 2 *
      (0.053 + 0.14 * Math.min(1, speed / 35)) *
      (car.shift > 0.09 ? 0.62 : car.turbo ? 1.21 : 0.85)) /
    (1 + 0.063 * distance);
  return { pan, pitch, volume, doppler };
}

// hitSide describes the impulse on the chassis. Sound radiates from
// the contact point, which lies on the opposite side of that impulse.
export function panelResponse(e, elapsed) {
  const body = e.c;
  const x = e.impactX ?? -(body.hitSide || 0);
  const edge = Math.max(-1, Math.min(1, x / (body.halfWidth || 1)));
  const pan = body.id
    ? Math.max(-0.78, Math.min(0.78, (e.lateral || 0) * 0.1 + edge * 0.11))
    : edge * 0.72;
  const mass = Math.max(0.7, Math.min(2.1, body.mass || 1));
  const base =
    e.part === "rear"
      ? 112
      : e.part === "hood"
        ? 168
        : e.part === "front"
          ? 127
          : 191;
  const frequency = (base * (1 + 0.22 * Math.abs(edge))) / Math.sqrt(mass);
  // Fast successive taps hit an already vibrating panel. Keep the
  // initial transient but reduce the following high-frequency impulse.
  const recovery = 1 - 0.55 * Math.exp(-Math.max(0, elapsed) / 0.126);
  const energy = Math.min(1, Math.sqrt((e.amount || 4) / 17));
  return { pan, frequency, energy, recovery };
}

export function enclosure(track, s, frame = track.at(s)) {
  const m = ((s % track.length) + track.length) % track.length;
  if (frame.cave) return 0.59;
  if (track.id === 2 && m >= 610 && m < 2440 && m % 610 < 72) return 0.36;
  return spans[track.id].some(([a, b]) => m >= a && m < b)
    ? 0.088
    : track.id === 4
      ? 0.124
      : 0.036;
}

// A shared band-limited reflection path for the racing mix. Never route music here.
export function reflections(ac, fx, master) {
  const send = ac.createGain(),
    wall = ac.createBiquadFilter();
  send.gain.value = 0;
  wall.type = "lowpass";
  wall.frequency.value = 3440;
  wall.Q.value = 0.31;
  fx.connect(send);
  send.connect(wall);
  const early = [];
  for (const [lag, pan, level] of [
    [0.037, -0.71, 0.56],
    [0.067, 0.78, 0.48],
    [0.121, -0.36, 0.3],
    [0.192, 0.45, 0.19],
    [0.284, -0.11, 0.118],
  ]) {
    const delay = ac.createDelay(0.32),
      gain = ac.createGain();
    delay.delayTime.value = lag;
    gain.gain.value = level;
    if (early.length < 2)
      early.push({ delay: delay.delayTime, volume: gain.gain, level });
    wall.connect(delay);
    delay.connect(gain);
    if (ac.createStereoPanner) {
      const stereo = ac.createStereoPanner();
      stereo.pan.value = pan;
      gain.connect(stereo);
      stereo.connect(master);
    } else gain.connect(master);
  }
  return { gain: send.gain, early, tone: wall.frequency };
}

// The first lateral returns travel to a wall and back. Preserve diffuse
// late reflections while shifting the early pair toward the near wall.
export function wallPath(x, side, halfWidth) {
  const distance = Math.max(1.35, halfWidth - x * side);
  return {
    lag: Math.min(0.25, (2 * distance) / 343),
    gain: Math.min(1.32, 13 / (distance + 3)),
  };
}

// The spray plume broadens and loses energy behind the leading car.
// Each shoulder of the plume is evaluated at its own lateral offset.
export function sprayPressure(z, x, speed) {
  if (z < -1 || z > 29 || speed <= 8) return 0;
  const across = x / (1.65 + 0.132 * z);
  const head = Math.min(1, (speed - 8) / 51) * Math.min(1, (z + 1) / 3);
  return (head * (1 - z / 29) ** 2) / (1 + across ** 4);
}

export function mixTraffic(audio, g, rolling, now, frame) {
  const p = g?.player;
  const room = audio.room;
  const level = rolling ? enclosure(g.track, p.s, frame) : 0;
  room.gain.setTargetAtTime(level, now, 0.103);
  if (rolling) {
    const width =
      (level > 0.4 ? 11.6 : level > 0.1 ? 14 : 19) + (frame?.widthDelta || 0);
    for (let j = 0; j < 2; j++) {
      const { lag, gain } = wallPath(p.x ?? 0, j ? 1 : -1, width);
      const tap = room.early[j];
      tap.delay.setTargetAtTime(lag, now, 0.116);
      tap.volume.setTargetAtTime(gain * tap.level, now, 0.088);
    }
    room.tone.setTargetAtTime(
      level > 0.4 ? 3850 : g.track.id === 3 ? 1620 : 2770,
      now,
      0.1,
    );
  }
  const wet = rolling && g.track.id === 2 && !frame?.dirt && !p.flight;
  audio.sprayLeft = audio.sprayRight = 0;
  for (
    let i = 1;
    i < Math.max(g?.vehicles.length || 0, audio.traffic.length);
    i++
  ) {
    const car = g?.vehicles[i];
    const z = rolling && car ? g.gap(p, car) : Infinity;
    let voice = audio.traffic[i];
    if (
      !car ||
      Math.abs(z) > 58 ||
      car.dead ||
      car.ghost ||
      (car.finish && car.runout >= 8)
    ) {
      if (voice) {
        voice.gain.setTargetAtTime(0, now, 0.042);
        voice.src.stop(now + 0.22);
        audio.traffic[i] = null;
      }
      continue;
    }
    const mix = trafficMix(p, car, z);
    if (wet && !car.flight && z > -1 && z < 29 && !g.track.at(car.s).dirt) {
      const x = car.x - p.x;
      audio.sprayLeft = Math.max(
        audio.sprayLeft,
        sprayPressure(z, x + 1.12, car.v),
      );
      audio.sprayRight = Math.max(
        audio.sprayRight,
        sprayPressure(z, x - 1.12, car.v),
      );
    }
    const bank = !car.spec && audio.banks?.[car.kit];
    const key = bank
      ? "drive" + car.kit
      : car.mass > 1.2
        ? "power"
        : i % 2
          ? "engine"
          : "rev";
    if (bank) audio.buffers[key] = bank[1];
    if (
      voice &&
      (voice.key !== key || (voice.fallback && audio.buffers[key]))
    ) {
      voice.gain.setTargetAtTime(0, now, 0.04);
      voice.src.stop(now + 0.19);
      voice = null;
    }
    if (!voice) {
      const asset = audio.buffers[key] ? key : "motor";
      const pan = audio.ac.createStereoPanner?.();
      pan?.connect(audio.fx);
      const rate = bank
        ? 1
        : { power: 1, engine: 1.82, rev: 1.78, motor: 2.15 }[asset];
      voice = audio.traffic[i] = {
        ...audio.play(asset, 0, mix.pitch * rate, true, 0, pan || audio.fx),
        rate,
        key,
        fallback: asset === "motor",
        pan,
        z,
        next: 0,
      };
    }
    voice.pan?.pan.setTargetAtTime(mix.pan, now, 0.035);
    const engine = bank && profiles[car.kit];
    const rate = engine
      ? (demand(car, engine, g.t) / engine.mid) * mix.doppler
      : mix.pitch * voice.rate;
    const gain = engine
      ? mix.volume * (0.62 + 0.45 * car.throttle)
      : mix.volume;
    voice.gain.setTargetAtTime(gain, now, 0.054);
    voice.src.playbackRate.setTargetAtTime(rate, now, 0.048);
    const rel = Math.abs(car.v - p.v);
    if (
      voice.z > 0 !== z > 0 &&
      Math.abs(voice.z - z) < 8 &&
      rel > 5 &&
      now > voice.next &&
      Math.abs(car.x - p.x) < 8
    ) {
      voice.next = now + 1.3;
      const rush = audio.play("wind", 0, 2.19, false, now, audio.fx, mix.pan);
      rush.gain.linearRampToValueAtTime(
        0.24 + Math.min(0.43, rel * 0.017),
        now + 0.051,
      );
      rush.gain.exponentialRampToValueAtTime(0.0001, now + 0.418);
      rush.src.playbackRate.exponentialRampToValueAtTime(0.76, now + 0.33);
      rush.src.stop(now + 0.44);
    }
    voice.z = z;
  }
}
