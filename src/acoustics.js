import { builds } from "./race.js";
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

export function enclosure(track, s) {
  const m = ((s % track.length) + track.length) % track.length;
  if (track.at(s).cave) return 0.59;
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
    wall.connect(delay);
    delay.connect(gain);
    if (ac.createStereoPanner) {
      const stereo = ac.createStereoPanner();
      stereo.pan.value = pan;
      gain.connect(stereo);
      stereo.connect(master);
    } else gain.connect(master);
  }
  return send.gain;
}

export function mixTraffic(audio, g, rolling, now) {
  const p = g?.player;
  audio.room.setTargetAtTime(rolling ? enclosure(g.track, p.s) : 0, now, 0.103);
  for (
    let i = 1;
    i < Math.max(g?.vehicles.length || 0, audio.traffic.length);
    i++
  ) {
    const car = g?.vehicles[i];
    const z = rolling ? g.gap(p, car) : Infinity;
    let voice = audio.traffic[i];
    if (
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
    const key = car.mass > 1.2 ? "power" : i % 2 ? "engine" : "rev";
    if (voice?.fallback && audio.buffers[key]) {
      voice.gain.setTargetAtTime(0, now, 0.04);
      voice.src.stop(now + 0.19);
      voice = null;
    }
    if (!voice) {
      const asset = audio.buffers[key] ? key : "motor";
      const pan = audio.ac.createStereoPanner?.();
      pan?.connect(audio.fx);
      const rate = { power: 1, engine: 1.82, rev: 1.78, motor: 2.15 }[asset];
      voice = audio.traffic[i] = {
        ...audio.play(asset, 0, mix.pitch * rate, true, 0, pan || audio.fx),
        rate,
        fallback: asset === "motor",
        pan,
        z,
        next: 0,
      };
    }
    voice.pan?.pan.setTargetAtTime(mix.pan, now, 0.035);
    voice.gain.setTargetAtTime(mix.volume, now, 0.054);
    voice.src.playbackRate.setTargetAtTime(mix.pitch * voice.rate, now, 0.048);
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
