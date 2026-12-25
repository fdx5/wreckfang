import { playSoundtrack } from "./soundtrack.js";
import { stuntBuffers, stuntCue, mixStunt } from "./stunt-sound.js";
import { pulseBuffers } from "./pulse.js";
import { decodeCues, weaponSound } from "./weapon-sound.js";
import { reflections, mixTraffic, panelResponse } from "./acoustics.js";
import { binaryAsset } from "./assets.js";
import { builds } from "./race.js";
import {
  mixEngine,
  mixTyres,
  prepareEngines,
  profiles,
} from "./engine-voice.js";
// Pre-mixed 32 kHz one-shots. Vite versions the files with the game.
const ordnance = {
  events: new URL("./weapon-events.mp3", import.meta.url).href,
  phantom: new URL("./phantom-beam.wav", import.meta.url).href,
  siege: new URL("./goliath-siege.wav", import.meta.url).href,
  ion: new URL("./ion-contact.wav", import.meta.url).href,
};
async function loadShot(url) {
  const get = async (src) => {
    const response = await fetch(src, { signal: AbortSignal.timeout?.(12000) });
    if (!response.ok) throw Error("Shot unavailable");
    return response.arrayBuffer();
  };
  try {
    return await get(url);
  } catch (error) {
    const mirror = url.replace("cdn.jsdelivr.net", "fastly.jsdelivr.net");
    if (mirror === url) throw error;
    return get(mirror);
  }
}
const tau = Math.PI * 2;
// Reuse decoded samples across every race.
export class Audio {
  constructor(settings) {
    this.s = settings;
  }
  loadSamples() {
    this.samples ??= [
      ...Object.keys(ordnance),
      "avenger",
      "swarm",
      "prism",
      "power",
      "coast",
      "coil",
      "vent",
      "breach",
      "hammer",
      "blastwave",
      "flash",
      "boom",
      "whip",
      "engine",
      "idle",
      "rev",
      "load",
      "wreck",
      "cannon",
      "blast",
      "sub",
      "smash",
      "shards",
      "rip",
      "bark",
      "smack",
      "rupture",
      "pulse",
      "punch",
      "crackle",
      "slug",
      "report",
    ].map(async (key) => {
      try {
        if (ordnance[key]) return [key, await loadShot(ordnance[key])];
        return [key, await binaryAsset("audio/" + key + ".wav")];
      } catch {
        /* Synth layers remain playable offline. */
      }
    });
  }
  unlock() {
    // Audio may be missing, suspended or blocked by a WebView policy.
    // Input, sign-in and racing must still work without a sound graph.
    if (this.disabled) return;
    try {
      this.startAudio();
    } catch {
      this.disabled = true;
      const ac = this.ac;
      this.ac = null;
      this.song?.pause();
      ac?.close?.()?.catch(() => {});
    }
  }
  startAudio() {
    if (this.ac) {
      if (this.ac.state !== "running") this.ac.resume().catch(() => {});
      if (this.song?.paused && !this.song.error && !this.song.ended)
        this.song.play().catch(() => {});
      return;
    }
    const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Context) return;
    const ac = (this.ac = new Context());
    const limiter = ac.createDynamicsCompressor();
    limiter.threshold.value = -13;
    limiter.knee.value = 8;
    limiter.ratio.value = 5;
    limiter.attack.value = 0.004;
    limiter.release.value = 0.2;
    limiter.connect(ac.destination);
    this.master = ac.createGain();
    this.master.connect(limiter);
    this.music = ac.createGain();
    // Open a narrow space in the backing track while the exhaust is loud.
    // The music and SFX controls remain independent.
    this.pocket = ac.createBiquadFilter();
    this.pocket.type = "peaking";
    this.pocket.frequency.value = 320;
    this.pocket.Q.value = 0.74;
    this.music.connect(this.pocket);
    this.pocket.connect(this.master);
    this.fx = ac.createGain();
    // Some cannon and wreck transients contain large subsonic swings.
    // Remove them before both the compressor and the wall reflections.
    const rumble = ac.createBiquadFilter();
    rumble.type = "highpass";
    rumble.frequency.value = 24;
    rumble.Q.value = -3.01;
    this.fx.connect(rumble);
    rumble.connect(this.master);
    this.apply();
    const sample = (duration, fn) => {
      const b = ac.createBuffer(
        1,
        Math.floor(ac.sampleRate * duration),
        ac.sampleRate,
      );
      const a = b.getChannelData(0);
      let low = 0,
        mid = 0;
      for (let i = 0; i < a.length; i++) {
        const r = Math.random() * 2 - 1;
        low += (r - low) * 0.023;
        mid += (r - mid) * 0.27;
        a[i] =
          fn(i / ac.sampleRate, r, low, mid, i / a.length) *
          Math.min(1, (a.length - i) / 80);
      }
      return b;
    };
    const { exp, sin, tanh } = Math;
    this.buffers = {
      // A short ionisation chirp, descending carrier and detuned tail.
      // Integrate the exponential sweep to keep phase continuous through the drop.
      laser: sample(0.62, (t, r, l, m) => {
        const phase = tau * (156 * t + 118 * (1 - exp(-t * 13.8)));
        const attack = 1 - exp(-t * 680);
        const body = sin(phase + 0.58 * sin(phase * 2.01) * exp(-t * 15));
        const tail = sin(phase * 1.018 + 0.45 * sin(t * 68));
        const snap = sin(tau * (77 * t + 14 * (1 - exp(-t * 64))));
        return (
          attack *
          tanh(
            (body + 0.36 * tail + 0.22 * sin(phase * 1.502)) * exp(-t * 7.9) +
              0.88 * snap * exp(-t * 20) +
              0.54 * (r - m) * exp(-t * 85) +
              (m - l) * 0.36 * exp(-t * 9),
          )
        );
      }),
      // Metallic transients have inharmonic modes. Keep the tonal tail short
      // on automatic weapons so rapid hits don't mask the next shot.
      pingPlate: sample(0.37, (t, r, l, m) => {
        const a = tau * t;
        return tanh(
          (sin(908 * a) + 0.6 * sin(1722 * a) + 0.48 * sin(2751 * a)) *
            exp(-t * 25) *
            0.425 +
            (r - m) * exp(-t * 135) * 1.6 +
            sin(a * 206) * exp(-t * 33) +
            m * 2.7 * exp(-t * 37),
        );
      }),
      bolt: sample(0.32, (t, r, l, m) => {
        const pitch = tau * (84 * t + 12 * (1 - exp(-t * 51)));
        return tanh(
          sin(pitch) * 1.32 * exp(-17 * t) +
            (m - l) * exp(-t * 26) * 3.4 +
            (r - m) * exp(-t * 154),
        );
      }),
      ...pulseBuffers(ac),
      ...stuntBuffers(ac),
      torchRoar: sample(1.5, (t, r, l, m) => {
        const flutter =
          0.73 + 0.12 * sin(t * tau * 19) + 0.1 * sin(t * tau * 7);
        return tanh((l * 5.7 + 0.36 * m + 0.12 * sin(t * tau * 66)) * flutter);
      }),
      arc: sample(0.34, (t, r, l, m) => {
        const plasma = sin(
          tau * (630 * t + 29 * (1 - exp(-t * 57))) + 1.35 * m,
        );
        return (
          (1 - exp(-t * 850)) *
          tanh(
            (m - l) * 2.1 * exp(-t * 13) +
              plasma * 0.54 * exp(-t * 23) +
              (r - m) * 0.45 * exp(-t * 21),
          )
        );
      }),
      motor: sample(2, (t, r, l, m, p) => {
        const f = t * tau * 23;
        return (
          tanh(
            0.42 * sin(2 * f) +
              0.55 * sin(f * 4 + 0.3 * sin(2 * f)) +
              0.31 * sin(8 * f) +
              0.2 * sin(12 * f) +
              0.16 * sin(9 * f) +
              0.07 * sin(17 * f) +
              0.53 * m * (0.7 + sin(4 * f)) +
              0.65 * l,
          ) * Math.min(1, p * 300)
        );
      }),
      // Separate tyre pressure from the finer spray. No periodic tremolo.
      gravel: sample(
        5.71,
        (t, r, l, m, p) => (1.53 * l + 0.17 * m) * Math.min(1, p * 520),
      ),
      sand: sample(
        3.17,
        (t, r, l, m, p) => (0.68 * (m - l) + 0.08 * r) * Math.min(1, p * 340),
      ),
      // Broad friction noise, no pitched oscillator or repeating squeal.
      skid: sample(
        3.8,
        (t, r, l, m, p) =>
          (1.55 * l + 0.31 * m) *
          (0.88 + 0.07 * sin(31 * t) + 0.053 * sin(57 * t)) *
          Math.min(1, p * 40, (1 - p) * 40),
      ),
      jet: sample(
        3.6,
        (t, r, l, m, p) =>
          tanh(4.7 * l + 0.52 * m + 0.067 * r) *
          (0.84 + 0.106 * sin(38 * t) + 0.05 * sin(17 * t)) *
          Math.min(1, p * 89, (1 - p) * 89),
      ),
      wind: sample(
        3,
        (t, r, l, m, p) =>
          (l + 0.16 * m + 0.018 * r) * Math.min(1, p * 9, (1 - p) * 9),
      ),
      gun: sample(0.32, (t, r, l, m) =>
        tanh(
          2.4 * (m + r * 0.33) * exp(-27 * t) +
            sin(tau * (85 * t + 1.4 * (1 - exp(-75 * t)))) * exp(-22 * t) +
            1.35 * l * exp(-10 * t),
        ),
      ),
      metal: sample(
        0.17,
        (t, r, l, m) =>
          (r * 0.33 + m + 0.4 * sin(21317 * t) + 0.23 * sin(13441 * t)) *
          exp(-46 * t),
      ),
      blast: sample(
        2.1,
        (t, r, l, m) =>
          tanh(
            (6 * l +
              1.4 * m * exp(-6 * t) +
              r * 0.4 * exp(-14 * t) +
              0.65 *
                sin(tau * (32 * t + 2.7 * (1 - exp(-26 * t)))) *
                exp(-4 * t)) *
              exp(-2.45 * t),
          ) * Math.min(1, t * 850),
      ),
      boost: sample(
        1.4,
        (t, r, l, m) =>
          (m * 0.53 + l * 2 + sin(tau * (43 * t + 145 * t * t)) * 0.15) *
          Math.min(1, t * 12) *
          exp(-2.9 * t),
      ),
      kick: sample(0.5, (t) =>
        tanh(2 * sin(tau * (46 * t + 1.8 * (1 - exp(-42 * t)))) * exp(-9 * t)),
      ),
      snare: sample(
        0.34,
        (t, r, l, m) =>
          (r * 0.55 + m + 0.6 * sin(tau * 167 * t)) * exp(-14 * t),
      ),
      hat: sample(0.13, (t, r, l, m) => (r - m) * exp(-42 * t)),
      bass: sample(0.46, (t) => {
        const x = tau * 41.2 * t;
        return (
          tanh(
            2.4 * sin(x) +
              sin(x * 2) +
              0.6 * sin(x * 3.009) +
              0.36 * sin(x * 6.02),
          ) *
          exp(-5 * t) *
          Math.min(1, t * 170)
        );
      }),
      lead: sample(0.69, (t) => {
        const phase = tau * 329.6 * t + 0.52 * sin(30 * t);
        return (
          (sin(phase) + 0.6 * sin(2 * phase) + 0.32 * sin(phase * 0.501)) *
          exp(-5 * t) *
          Math.min(1, t * 120)
        );
      }),
      riff: sample(0.55, (t) => {
        const x = tau * 82.4 * t;
        return (
          (tanh(3 * sin(x) + sin(x * 1.5) + sin(x * 2.001)) +
            tanh(3 * sin(x * 0.995) + sin(x * 1.496) + sin(x * 2.02))) *
          0.5 *
          exp(-4.9 * t) *
          Math.min(t * 160, 1)
        );
      }),
    };
    this.buffers.shiftDog = sample(0.162, (t, r, l, m) => {
      const ring = Math.sin(tau * 128 * t) + 0.38 * Math.sin(tau * 326 * t);
      const teeth = t < 0.034 ? 0 : Math.exp(-73 * (t - 0.034));
      return Math.tanh(
        (ring + 0.57 * m) * Math.exp(-41 * t) +
          teeth * (0.6 * Math.sin(tau * 890 * t) + 1.24 * m),
      );
    });
    this.engineReady = prepareEngines(this, loadShot);
    this.wind = this.play("wind", 0, 1, true, 0, this.fx, -0.72);
    this.windRight = this.play("wind", 0, 1, true, 0, this.fx, 0.72);
    this.gravel = this.play("gravel", 0, 1, true);
    this.sandFilter = ac.createBiquadFilter();
    this.sandFilter.type = "lowpass";
    this.sandFilter.Q.value = 0.36;
    this.sandFilter.connect(this.fx);
    this.sand = this.play("sand", 0, 1, true, 0, this.sandFilter);
    this.nextSand = 0;
    this.grain = 1;
    this.tyreFilter = ac.createBiquadFilter();
    this.tyreFilter.type = "lowpass";
    this.tyreFilter.Q.value = 0.24;
    this.tyreFilter.connect(this.fx);
    this.skid = this.play("skid", 0, 1, true, 0, this.tyreFilter);
    this.room = reflections(ac, rumble, this.master);
    this.traffic = [];
    const song = (this.song = new window.Audio());
    song.crossOrigin = "anonymous";
    ac.createMediaElementSource(song).connect(this.music);
    this.setMusicLevel = playSoundtrack(song);
    this.jet = this.play("jet", 0, 1, true);
    this.torch = this.play("torchRoar", 0, 1, true);
    this.fireUntil = 0;
    this.beat = 0;
    this.next = 0;
    this.loadSamples();
    for (const load of this.samples)
      load
        .then(async (sample) => {
          if (!sample) return;
          const [name, data] = sample;
          const clip = await ac.decodeAudioData(data);
          if (name === "events")
            Object.assign(this.buffers, decodeCues(ac, clip));
          else this.buffers[name] = clip;
        })
        .catch(() => {});
  }
  apply() {
    if (!this.ac) return;
    this.master.gain.setTargetAtTime(
      this.s.mute ? 0 : 0.69,
      this.ac.currentTime,
      0.02,
    );
    this.music.gain.setTargetAtTime(
      this.s.music / 121,
      this.ac.currentTime,
      0.02,
    );
    this.fx.gain.setTargetAtTime(this.s.sfx / 100, this.ac.currentTime, 0.02);
  }
  play(key, level, pitch = 1, loop = false, when = 0, bus = this.fx, pan = 0) {
    if (!this.ac) return;
    const src = this.ac.createBufferSource(),
      gain = this.ac.createGain();
    if (!this.buffers[key]) return;
    src.buffer = this.buffers[key];
    src.loop = loop;
    src.playbackRate.value = pitch;
    gain.gain.value = level;
    src.connect(gain);
    if (pan && this.ac.createStereoPanner) {
      const stereo = this.ac.createStereoPanner();
      stereo.pan.value = pan;
      gain.connect(stereo);
      stereo.connect(bus);
    } else gain.connect(bus);
    src.start(when);
    return { src, gain: gain.gain };
  }
  preview(key) {
    this.sample?.src.stop();
    for (const shot of this.salvo ?? []) shot.src.stop();
    this.salvo = [];
    if (key === "swarm" && this.buffers?.["cue-swarm"]) {
      this.sample = null;
      for (let i = 0; i < 3; i++)
        this.salvo.push(
          this.play("cue-swarm", 1.11, 1, false, this.ac.currentTime + i / 3),
        );
      return;
    }
    this.sample = this.play(key, 0.86);
    if (this.sample) this.sample.src.stop(this.ac.currentTime + 2.5);
    this.play(
      key === "swarm" ? "slug" : key === "avenger" ? "hammer" : "flash",
      0.48,
      0.84,
    );
  }
  ping(hz, volume = 0.11, delay = 0, duration = 0.12) {
    if (!this.ac) return;
    const t = this.ac.currentTime + delay,
      o = this.ac.createOscillator(),
      g = this.ac.createGain();
    o.type = "triangle";
    o.frequency.value = hz;
    o.connect(g);
    g.connect(this.fx);
    g.gain.setValueAtTime(volume, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    o.start(t);
    o.stop(t + duration);
  }
  stunt(name, e) {
    if (this.ac) stuntCue(this, name, e);
  }
  event(k, e) {
    if (!this.ac) return;
    const now = this.ac.currentTime;
    const p = 0.914 + Math.random() * 0.166;
    if (weaponSound(this, k, e, now, p)) return;
    // Short attacks leave space for the following hit without stacking long tails.
    const tap = (key, gain, rate, delay = 0, pan = 0, len = 0.24) => {
      const start = now + delay;
      const note = this.play(key, gain, rate, false, start, this.fx, pan);
      if (!note) return;
      note.gain.setValueAtTime(gain, start + len * 0.35);
      note.gain.exponentialRampToValueAtTime(0.0001, start + len);
      note.src.stop(start + len + 0.01);
    };
    switch (k) {
      case "overtake":
        tap("vent", 0.19, 1.28, 0, e.side * 0.48, 0.34);
        this.ping(660, 0.046, 0, 0.116);
        this.ping(990, 0.049, 0.087, 0.22);
        break;
      case "shift":
        if (this.banks?.[e.c.kit]) {
          const m = profiles[e.c.kit];
          const pitch =
            (0.64 + 0.66 * Math.sqrt(m.limit / 9800)) *
            (0.94 + 0.017 * e.c.gear + 0.48 * (p - 1));
          const bite = e.up
            ? 0.125 + 0.097 * e.c.throttle
            : 0.096 + 0.061 * e.c.rev;
          tap("shiftDog", bite, pitch, 0.01, 0, 0.154);
          if (e.up && e.c.throttle > 0.5 && m.overrun)
            tap("crackle", 0.058 * m.overrun, pitch, 0.047, -0.15, 0.124);
          break;
        }
        this.blip = now + (e.up ? 0.072 : 0.179);
        if (!e.up) {
          tap("coast", 0.39, 0.77 * builds[e.c.kit].engine, 0.025, -0.06, 0.36);
          tap("smack", 0.13, 0.72);
        }
        this.play("smack", e.up ? 0.21 : 0.16, e.up ? 0.85 : 0.66);
        if (e.up && e.c.throttle > 0.5) this.play("crackle", 0.073, 1.31);
        else if (!e.up) this.play("report", 0.055, 0.86);
        break;
      case "flame":
        if (now > this.fireUntil) {
          tap("flash", 0.37, 0.7);
          tap("vent", 0.37, 0.71, 0, 0, 0.48);
          tap("bolt", 0.39, 0.45);
        }
        tap("jet", 0.14, 0.73 * p, 0, e.side * 0.18, 0.15);
        this.fireUntil = now + 0.12;
        break;
      case "laser": {
        const pitch = 1 + (p - 1) * 0.32;
        // The discharge and room response are already printed into the sample.
        if (this.buffers.phantom)
          this.play(
            "phantom",
            1.07,
            pitch,
            false,
            now,
            this.fx,
            (e.side || 0) * 0.11,
          );
        else this.play("laser", 0.94, pitch);
        break;
      }
      case "rail":
        tap(
          "railLaunch",
          1.05,
          0.995 + 0.29 * (p - 1) + e.side * 0.024,
          0,
          e.side * 0.13,
          0.81,
        );
        tap("railEcho", 0.59, 0.96, 0.056, -e.side * 0.34, 1.27);
        tap("railEcho", 0.34, 1.09, 0.129, e.side * 0.61, 1.14);
        break;
      case "pulse": {
        const stage = e.pulseIndex ?? 0,
          pan = (e.side || 0) * 0.21;
        const pitch = [1.04, 1.13, 0.91][stage] * (1 + 0.12 * (p - 1));
        tap("pulseLaunch", stage === 2 ? 0.96 : 0.85, pitch, 0, pan, 0.24);
        if (stage === 2) tap("pulseTail", 0.67, 0.94, 0.017, -pan, 0.52);
        break;
      }
      case "scatter":
        tap("report", 0.82, 0.74, 0, 0, 0.5);
        tap("cannon", 0.57, 0.94, 0.014, -0.2, 0.32);
        tap("bolt", 0.74, 0.53, 0.02, 0.16, 0.5);
        tap("breach", 0.37, 1.26, 0.29, -0.27, 0.16);
        tap("hammer", 0.41, 1.6, 0.417, -0.24, 0.13);
        break;
      case "twin":
        // Each barrel dispatches a separate shot.
        tap(
          "slug",
          0.51,
          p * 0.82,
          e.side < 0 ? 0.034 : 0,
          e.side * 0.54,
          0.29,
        );
        tap(
          "bolt",
          0.56,
          p * 0.85,
          e.side < 0 ? 0.034 : 0,
          e.side * 0.47,
          0.22,
        );
        tap("hammer", 0.18, 1.67, 0.107, -e.side * 0.3, 0.11);
        break;
      case "shell":
        if (this.buffers.siege) {
          this.play(
            "siege",
            (e.pulseIndex ?? 2) < 2 ? 0.86 : 1.11,
            0.996 + (p - 1) * 0.38,
            false,
            now,
            this.fx,
            (e.side || 0) * 0.09,
          );
          // The breech is worked once, after the last round of the salvo.
          if ((e.pulseIndex ?? 2) < 2) break;
          tap("breach", 0.29, 0.81, 0.468, -0.19, 0.32);
          tap("hammer", 0.21, 0.88, 0.657, 0.17, 0.19);
          break;
        }
        tap("cannon", 0.8, 0.64, 0, 0, 0.81);
        tap("slug", 0.77, 0.6, 0.015, 0, 0.74);
        tap("sub", 0.79, 0.75, 0, 0, 0.72);
        tap("vent", 0.23, 0.94, 0.17, 0.27, 0.51);
        if ((e.pulseIndex ?? 2) === 2) tap("breach", 0.29, 0.75, 0.41);
        break;
      case "strike": {
        const distance = e.distance || 0;
        const strikes = (this.previousStrike ??= new WeakMap());
        const panel = panelResponse(e, now - (strikes.get(e.c) ?? -1));
        const { pan, frequency, energy, recovery } = panel;
        const level = e.c.id ? 0.93 / (1 + distance * 0.013) : 1;
        const strike = (sample, gain, pitch, delay = 0, duration = 0.28) =>
          tap(
            sample,
            gain * level,
            p * pitch,
            delay + distance / 343,
            pan,
            duration,
          );
        if (e.kind === "flame") {
          if (now - this.lastScorch < 0.14) return;
          this.lastScorch = now;
          strike("crackle", 0.38, 1.46);
          strike("torchRoar", 0.29, 0.74, 0.01, 0.23);
          break;
        }
        if (e.kind === "scatter") {
          if (now - this.scatterHit < 0.075) return;
          this.scatterHit = now;
          for (let i = 0; i < 4; i++)
            tap(
              "pingPlate",
              0.29 * level,
              p * (0.69 + 0.26 * i),
              i * 0.019,
              pan + 0.18 * (i % 2 ? 1 : -1),
              0.15,
            );
          strike("smash", 0.41, 0.88);
        } else if (e.kind === "laser") {
          // Beam contact and launch may share a frame.
          strike(
            this.buffers.ion ? "ion" : "arc",
            0.76,
            1,
            e.c.id ? 0.058 : 0,
            0.37,
          );
          strike("pingPlate", 0.17, 1.54, 0.092, 0.14);
        } else if (e.kind === "rail") {
          strike("railImpact", 0.94, 0.97, e.c.id ? 0.046 : 0, 0.42);
          strike("rip", 0.41, 0.72, 0.082, 0.34);
        } else if (e.kind === "pulse") {
          strike("pulseImpact", 0.77, 0.94, 0.004, 0.22);
          strike("arc", 0.36, 1.22, 0.019, 0.18);
        } else if (
          e.kind === "shell" ||
          e.kind === "rocket" ||
          e.kind === "blast"
        ) {
          // The area explosion already has a separate low-frequency bus.
          strike("shards", 0.34, 0.91, 0.09);
          strike("rip", 0.34, 0.81, 0.03);
        } else {
          const heavy = e.kind === "twin";
          const intensity = (0.54 + 0.46 * energy) * recovery;
          const tone = Math.sqrt(frequency / 159);
          // The initial pressure and two non-harmonic sheet modes decay
          // independently. A breached panel loses its long ringing tail.
          if (!e.c.id && recovery > 0.54) {
            const stereo = this.ac.createStereoPanner?.();
            if (stereo) {
              stereo.pan.value = pan * 0.84;
              stereo.connect(this.fx);
            }
            for (const [ratio, weight, tau] of [
              [1, 0.182, 0.051],
              [2.63, 0.066, 0.029],
            ]) {
              const t = now + 0.004,
                osc = this.ac.createOscillator(),
                amp = this.ac.createGain();
              const hz = frequency * ratio * p;
              osc.frequency.setValueAtTime(hz * 1.08, t);
              osc.frequency.exponentialRampToValueAtTime(hz, t + 0.019);
              amp.gain.setValueAtTime(0, t);
              amp.gain.linearRampToValueAtTime(weight * intensity, t + 0.002);
              amp.gain.setTargetAtTime(
                0,
                t + 0.002,
                e.breach ? tau * 0.42 : tau,
              );
              osc.connect(amp);
              amp.connect(stereo || this.fx);
              osc.start(t);
              osc.stop(t + 0.36);
            }
          }
          strikes.set(e.c, now);
          strike(
            "pingPlate",
            (heavy ? 0.28 : 0.18) * intensity,
            (heavy ? 0.56 : 0.95) * tone,
            0.012,
            heavy ? 0.24 : 0.147,
          );
          strike(
            heavy ? "breach" : "hammer",
            (heavy ? 0.37 : 0.24) * intensity,
            (heavy ? 0.91 : 1.14) * tone,
            0,
            0.16,
          );
          strike(
            "smack",
            (heavy ? 0.37 : 0.26) * intensity,
            1.02 * tone,
            0.012,
            0.115,
          );
          if (!e.c.id)
            strike(
              "shiftDog",
              (heavy ? 0.31 : 0.19) * intensity,
              e.part === "rear" ? 0.61 : 0.87,
              0.016,
              0.17,
            );
        }
        if (now - (this.lastPanel ?? -1) > 0.052) {
          this.lastPanel = now;
          const heavy = e.amount >= 19;
          const pitch =
            e.part === "hood" ? 1.23 : e.part === "rear" ? 0.88 : 1.06;
          strike(
            "smash",
            heavy ? 0.46 : 0.19,
            pitch * (heavy ? 0.74 : 1.29),
            0.017,
            heavy ? 0.29 : 0.136,
          );
          if (heavy || e.breach) strike("sub", 0.36, 0.92, 0.028, 0.28);
          tap(
            "metal",
            0.11 * level,
            pitch * 1.4,
            0.064 + distance / 343,
            -pan * 0.77,
            0.12,
          );
        }
        if (e.breach) strike("shards", 0.24, 1.22, 0.09);
        break;
      }
      case "shed":
        this.play("rip", e.c.id ? 0.23 : 0.48, p * 0.82);
        this.play(
          "shards",
          e.c.id ? 0.18 : 0.37,
          p * 0.72,
          false,
          this.ac.currentTime + 0.084,
        );
        break;
      case "jam":
      case "activate":
        this.play(
          "pulse",
          e.type === "emp" ? 0.63 : 0.36,
          e.type === "emp" ? 1 : 1.73,
        );
        break;
      case "block":
        this.play("smash", 0.26, 1.73);
        this.ping(638, 0.15, 0, 0.14);
        break;
      case "pickup":
      case "clean":
        this.ping(745, 0.23);
        this.ping(1120, 0.18, 0.084);
        break;
      case "gun": {
        const pan = e.side * 0.36;
        tap(e.side > 0 ? "bark" : "punch", 0.68, p * 0.89, 0, pan, 0.179);
        tap("flash", 0.18, p * 1.33, 0, pan, 0.122);
        tap("bolt", 0.63, p * 1.17, 0, pan, 0.158);
        tap("hammer", 0.168, p * 1.91, 0.051, pan * 1.9, 0.091);
        tap("punch", 0.098, p * 0.81, 0.117, -pan, 0.17);
        break;
      }
      case "metal":
      case "damage": {
        const side = e?.part === "left" ? -1 : e?.part === "right" ? 1 : 0;
        const power = Math.min(1, (e?.amount || 5) / 32);
        const pan = side * 0.68,
          rate = p * (1.14 - 0.41 * power);
        tap("metal", 0.19 + 0.37 * power, rate, 0, pan, 0.19 + power * 0.22);
        tap("smash", 0.13 + 0.62 * power, rate * 0.81, 0.012, pan, 0.36);
        if (side)
          tap(
            "rip",
            0.12 + 0.21 * power,
            rate * 1.24,
            0.043,
            pan * 0.89,
            0.19 + 0.24 * power,
          );
        if (power > 0.29) {
          tap("sub", 0.57 * power, 0.81, 0.019, pan * 0.33, 0.33);
          tap("shards", 0.36 * power, p * 1.08, 0.094, -pan * 0.37, 0.41);
        }
        break;
      }
      case "blast":
      case "detonate": {
        const dist = e.dist || 0;
        if (dist > 120) break;
        const pan = Math.max(
          -0.84,
          Math.min(0.84, (e.lateral || 0) / Math.max(6, dist * 0.38)),
        );
        const delay = dist / 343;
        const level = 1 / (1 + 0.026 * dist);
        const wreck = k === "blast";
        const pitch =
          p * (e.tanker ? 0.64 : e.kind === "shell" ? 0.78 : wreck ? 0.89 : 1);
        const layer = (key, gain, rate, time, len, balance = pan) =>
          tap(key, gain * level, pitch * rate, delay + time, balance, len);
        layer(wreck ? "slug" : "blastwave", 0.84, 0.95, 0, 0.84);
        layer(wreck ? "blast" : "boom", 0.79, 0.93, 0.017, 1.24);
        layer("rupture", 0.66, 0.85, 0.078, 0.85);
        layer("shards", 0.54, 0.91, 0.217, 0.62, -pan * 0.45);
        if (wreck) {
          layer("sub", 0.75, 0.92, 0.03, 0.92, pan * 0.26);
          layer("wreck", 0.67, 0.91, 0.127, 1.26);
          if (e.tanker) layer("boom", 0.72, 0.91, 0.31, 1.32);
        }
        break;
      }
      case "boost":
        tap("vent", 0.59, 1.04, 0, 0, 0.46);
        tap("boom", 0.59, 1.43, 0, 0, 0.45);
        tap("jet", 0.43, 1.24, 0.065, 0, 0.68);
        break;
      case "swarm":
        this.preview("swarm");
        break;
      case "rocket":
        tap("bolt", 0.66, 0.54, 0, 0, 0.34);
        const motor = this.play("torchRoar", 0.63, 0.76);
        motor.src.playbackRate.exponentialRampToValueAtTime(2.48, now + 0.45);
        motor.gain.exponentialRampToValueAtTime(0.001, now + 0.91);
        motor.src.stop(now + 0.92);
        tap("blastwave", 0.45, 1.32, 0.015, 0, 0.31);
        tap("jet", 0.39, 1.23, 0.024, 0, 0.81);
        tap("vent", 0.46, 0.82, 0.053, 0, 0.68);
        break;
      case "warning":
        this.ping(970, 0.24);
        this.ping(720, 0.21, 0.12);
        break;
      case "repair":
      case "pit":
        [440, 660, 880].forEach((v, i) => this.ping(v, 0.23, 0.09 * i, 0.38));
        break;
      case "select":
        this.play("metal", 0.18, 0.79);
        this.ping(350, 0.18);
        this.ping(660, 0.1, 0.05);
        break;
    }
  }
  update(g, active) {
    if (!this.ac) return;
    const now = this.ac.currentTime;
    const p = g?.player;
    const rolling = active && !p.dead;
    // Each missile volley already triggers its own launch sound.
    const current =
      rolling && p.special?.active && p.special.spec.id !== "swarm"
        ? p.special.spec.id
        : null;
    if (this.specialLoop && this.specialLoop.id !== current) {
      const { src, gain, id } = this.specialLoop;
      gain.setTargetAtTime(0, now, 0.043);
      src.stop(now + 0.22);
      if (rolling) this.play(id === "avenger" ? "vent" : "coil", 0.36, 0.76);
      this.specialLoop = null;
    }
    if (current && !this.specialLoop && this.buffers[current]) {
      this.specialLoop = { id: current, ...this.play(current, 0.82, 1, true) };
      this.play(current === "avenger" ? "hammer" : "flash", 0.6, 0.78);
    }
    const airborne = rolling && !!p.flight;
    mixStunt(this, g, rolling, now);
    const frame = rolling ? g.track.at(p.s) : null;
    const dirt = !airborne && frame?.dirt;
    mixTraffic(this, g, rolling, now, frame);
    const zone = g?.track.id;
    mixTyres(this, rolling ? p : null, zone, dirt, now);
    const snow = zone === 3,
      forest = zone === 4,
      beach = zone === 5;
    const scrub = rolling && !airborne ? p.scrub : 0;
    const sandSpeed = dirt ? Math.min(1, p.v / 64) : 0;
    if (sandSpeed && now >= this.nextSand) {
      this.nextSand = now + 0.42 + Math.random() * 1.09;
      this.grain = 0.82 + Math.random() * 0.36;
    }
    this.gravel.gain.setTargetAtTime(
      (snow ? 0.017 : beach ? 0.051 : forest ? 0.113 : 0.15) *
        Math.sqrt(sandSpeed),
      now,
      airborne ? 0.023 : 0.14,
    );
    this.gravel.src.playbackRate.setTargetAtTime(
      (snow ? 0.29 : forest ? 0.46 : 0.59) +
        0.39 * sandSpeed +
        0.1 * this.grain,
      now,
      0.24,
    );
    this.sandFilter.frequency.setTargetAtTime(
      (snow
        ? 1710 + 1630 * scrub
        : beach
          ? 510 + 850 * sandSpeed
          : forest
            ? 750 + 1160 * scrub
            : 820 + 1280 * sandSpeed + 620 * scrub) * this.grain,
      now,
      0.22,
    );
    this.sand.gain.setTargetAtTime(
      sandSpeed *
        ((snow ? 0.142 : beach ? 0.126 : 0.068) + 0.086 * scrub) *
        this.grain,
      now,
      airborne ? 0.023 : 0.15,
    );
    this.sand.src.playbackRate.setTargetAtTime(
      0.52 + 0.31 * sandSpeed + 0.32 / this.grain,
      now,
      0.26,
    );
    this.tyreFilter.frequency.setTargetAtTime(540 + scrub * 765, now, 0.09);
    this.skid.gain.setTargetAtTime(
      dirt ? 0 : 0.179 * scrub ** 1.18,
      now,
      0.071,
    );
    this.skid.src.playbackRate.setTargetAtTime(
      0.68 + 0.29 * scrub + (rolling ? p.v / 420 : 0),
      now,
      0.13,
    );
    const velocity = rolling ? p.v : 0,
      speed = velocity / 85;
    const custom = mixEngine(this, rolling ? p : null, g?.t, now);
    const pocket =
      rolling && this.s.sfx > 0
        ? Math.min(1, this.s.sfx / 72) *
          (0.26 + 0.51 * p.throttle + 0.23 * p.rev)
        : 0;
    this.pocket.gain.setTargetAtTime(-4.4 * pocket, now, 0.12);
    this.pocket.frequency.setTargetAtTime(
      custom ? this.voice.profile.intake * 0.78 : 320,
      now,
      0.19,
    );
    const drive = rolling ? p.throttle * (p.braking ? 0 : 1) : 0;
    const thrust = rolling ? p.thrust : 0;
    const loop = (node, volume, rate, slew = 0.056) => {
      if (!node) return;
      node.gain.setTargetAtTime(rolling ? volume : 0, now, slew);
      node.src.playbackRate.setTargetAtTime(rate, now, slew);
    };
    // Only build the legacy loop graph if the requested bank is missing.
    // Retire its seven sources after the replacement has faded in.
    if (rolling && !custom) {
      const stage = rolling
        ? g.t < 0
          ? 0.28 + 0.18 * Math.sin(now * 9)
          : Math.max(0, (p.rev - 0.115) / 0.885)
        : 0;
      const ratio = rolling ? builds[p.kit].engine : 1;
      // Match the two V8 recordings at the same crank speed before crossfading.
      const braking = rolling && p.braking;
      const revMatch = this.blip > now ? Math.max(0, this.blip - now) : 0;
      const rpmTarget =
        ratio *
        (0.257 +
          (0.425 - 0.174 * speed) * stage +
          0.329 * speed +
          0.092 * drive +
          (airborne
            ? drive * 0.14 * (1 - Math.exp(-p.flight.elapsed * 9))
            : rolling && p.impactTime > 0
              ? -0.09 * p.landingLoad * Math.exp(-12 * (0.4 - p.impactTime))
              : 0) +
          0.057 * scrub +
          (braking ? revMatch * 0.78 : 0));
      this.spin =
        (this.spin ?? rpmTarget) +
        (rpmTarget - (this.spin ?? rpmTarget)) *
          (1 -
            Math.exp(
              -Math.min(0.1, now - (this.lastMix ?? now)) *
                (drive > 0.65 ? 20 : 9),
            ));
      this.lastMix = now;
      const pitch = this.spin;
      const clutch = airborne ? 0.58 : rolling && p.shift > 0.09 ? 0.49 : 1;
      const up = Math.min(1, speed * 6);
      const bank = (this.fallback ??= {});
      const bed = (key, level, rate, slew) =>
        loop((bank[key] ??= this.play(key, 0, rate, true)), level, rate, slew);
      bed("idle", 0.25 * (1 - up), pitch * 1.93);
      bed(
        "power",
        (0.083 + 0.38 * drive + 0.074 * thrust) * clutch * up,
        pitch,
        0.039,
      );
      bed(
        "coast",
        (braking ? 0.49 : 0.397) * (1 - drive) * up * clutch,
        pitch * 0.925,
        0.048,
      );
      bed("engine", 0.149 * (1 - 0.49 * speed), pitch * 1.82);
      bed("load", 0.148 * drive * clutch, pitch * 1.64);
      bed("rev", 0.134 * speed * (drive + 0.12), pitch * 1.78);
      bed("motor", 0.046, pitch * 2.15);
    } else if (this.fallback) {
      for (const n of Object.values(this.fallback))
        if (n) {
          n.gain.setTargetAtTime(0, now, 0.025);
          n.src.stop(now + 0.16);
        }
      this.fallback = null;
      this.spin = this.lastMix = undefined;
    }
    loop(this.jet, thrust * 0.36, 0.81 + speed * 0.58, 0.066);
    loop(
      this.torch,
      now < this.fireUntil ? 0.44 : p?.burn ? 0.119 : 0,
      0.713 + 0.028 * Math.sin(now * 15),
      0.051,
    );
    // The two mirrors shed independent vortices. Side-slip exposes the
    // windward side while drafting reduces pressure on both sides.
    const buffeting = (p?.draft ? 0.197 : 0.318) * Math.min(1.5, speed ** 2);
    const slip = Math.max(-0.41, Math.min(0.41, (p?.side || 0) / 32));
    loop(this.wind, buffeting * (1 - slip), 0.72 + speed * 0.72, 0.108);
    loop(this.windRight, buffeting * (1 + slip), 0.79 + speed * 0.69, 0.114);
    if (!custom && rolling && p.v > 27 && this.drive > 0.73 && drive <= 0.73) {
      this.play("crackle", 0.177, 0.742, false, now + 0.051);
      const release = this.play("jet", 0.189, 0.83, false, now);
      if (release) {
        release.src.playbackRate.exponentialRampToValueAtTime(
          0.37,
          now + 0.381,
        );
        release.gain.exponentialRampToValueAtTime(0.0001, now + 0.391);
        release.src.stop(now + 0.414);
      }
      this.play("bark", 0.081, 0.73, false, now + 0.145);
    }
    this.drive = drive;
    if (this.song && !this.song.error) {
      this.setMusicLevel(active);
      return;
    }
    if (document.hidden || this.s.mute || !this.s.music) return;
    if (this.next < now) this.next = now + 0.01;
    while (this.next < now + 0.09) {
      const i = this.beat++ % 64,
        j = i % 16;
      const root = [0, 0, 3, -2][Math.floor(i / 16)];
      const note = 2 ** ((root + (j === 14 ? 7 : j === 11 ? 3 : 0)) / 12);
      const hit = (k, l, p = 1) =>
        this.play(k, l, p, false, this.next, this.music);
      if ([0, 6, 8, 11].includes(j)) hit("kick", active ? 0.68 : 0.44);
      if (j % 8 === 4) hit("snare", 0.32);
      if (j % 2 === 0 || (active && j > 11))
        hit("hat", j % 4 === 2 ? 0.18 : 0.087, 1 + Math.random() * 0.14);
      if ([0, 3, 6, 8, 10, 11, 14].includes(j)) hit("bass", 0.46, note);
      if ([0, 6, 8, 14].includes(j) || (active && j % 2 === 0))
        hit("riff", active ? 0.24 : 0.12, note);
      if (active && [0, 3, 6, 10, 14].includes(j)) {
        const melody = [
          0, 7, 12, 10, 7, 0, 7, 14, 12, 10, 3, 7, 10, 12, 15, 5, 3, 2, -2, 2,
        ];
        hit(
          "lead",
          0.115,
          2 **
            (melody[Math.floor(i / 16) * 5 + [0, 3, 6, 10, 14].indexOf(j)] /
              12),
        );
      }
      this.next += 15 / (active ? 141 : 102);
    }
  }
}
