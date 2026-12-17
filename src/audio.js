const tau = Math.PI * 2;
// Synthesise short, reusable samples once. Only the engine and wind run continuously.
export class Audio {
  constructor(settings) {
    this.s = settings;
    this.samples = [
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
        const r = await fetch("/audio/" + key + ".wav");
        if (r.ok) return [key, await r.arrayBuffer()];
      } catch {
        /* Synth layers remain playable offline. */
      }
    });
  }
  unlock() {
    if (this.ac) {
      this.ac.resume();
      return;
    }
    const ac = (this.ac = new AudioContext());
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
    this.music.connect(this.master);
    this.fx = ac.createGain();
    this.fx.connect(this.master);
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
      gravel: sample(
        2.5,
        (t, r, l, m, p) =>
          (0.6 * m + 1.24 * l + 0.09 * r) *
          (1 + 0.44 * sin(t * 52) + 0.19 * sin(t * 153)) *
          Math.min(1, p * 24, (1 - p) * 24),
      ),
      skid: sample(
        2,
        (t, r, l, m, p) =>
          (sin(tau * 671 * t + sin(54 * t) * 2) +
            0.52 * sin(tau * 1174 * t + sin(57 * t)) +
            m * 2) *
          0.26 *
          Math.min(1, p * 24, (1 - p) * 24),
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
    this.motor = this.play("motor", 0, 1, true);
    this.wind = this.play("wind", 0, 1, true);
    this.gravel = this.play("gravel", 0, 1, true);
    this.skid = this.play("skid", 0, 1, true);
    this.rivals = this.play("motor", 0, 1, true);
    this.beat = 0;
    this.next = 0;
    for (const load of this.samples)
      load
        .then(async (sample) => {
          if (!sample) return;
          const [name, data] = sample;
          this.buffers[name] = await ac.decodeAudioData(data);
          if (["engine", "idle", "rev", "load"].includes(name))
            this[name] = this.play(name, 0, 1, true);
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
  event(k, e) {
    const p = 0.89 + Math.random() * 0.21;
    switch (k) {
      case "shift":
        this.play("smack", e.up ? 0.21 : 0.16, e.up ? 0.85 : 0.66);
        if (e.up && e.c.throttle > 0.5) this.play("crackle", 0.073, 1.31);
        else if (!e.up) this.play("report", 0.055, 0.86);
        break;
      case "strike": {
        const pan = e.c.id ? -0.2 * e.c.hitSide : 0.52 * e.c.hitSide;
        this.play(
          e.amount > 15 ? "smash" : Math.random() < 0.5 ? "smack" : "rip",
          e.c.id ? 0.37 : 0.55,
          p * 1.27,
          false,
          0,
          this.fx,
          pan,
        );
        this.play(
          "metal",
          0.31,
          p * 1.23,
          false,
          this.ac.currentTime + 0.014,
          this.fx,
          pan,
        );
        if (e.amount > 19) this.play("sub", 0.43, 1.61);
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
      case "gun":
        this.play(
          e.side > 0 ? "bark" : "punch",
          0.61,
          p * 0.9,
          false,
          0,
          this.fx,
          e.side * 0.29,
        );

        this.play("gun", 0.36, p * 0.91, false, 0, this.fx, e.side * 0.28);
        if (this.buffers.cannon)
          this.play(
            "cannon",
            0.132,
            p * 1.16,
            false,
            0,
            this.fx,
            e.side * 0.19,
          );
        this.play(
          "metal",
          0.046,
          p * 1.61,
          false,
          this.ac.currentTime + 0.046,
          this.fx,
          e.side * 0.58,
        );
        break;
      case "metal":
        this.play("metal", 0.15, p);
        break;
      case "damage":
        this.play("smash", 0.71, p * 0.78);
        this.play("report", 0.36, 0.67);
        this.play("metal", 0.48, 0.5);
        this.play("blast", 0.24, 1.36);
        if (this.buffers.wreck) this.play("wreck", 0.42, 0.98);
        break;
      case "blast":
        this.play(
          "rupture",
          0.87,
          p * 0.81,
          false,
          this.ac.currentTime + 0.078,
        );
        this.play("slug", 0.72, 0.69);
        this.play("shards", 0.6, 0.75, false, this.ac.currentTime + 0.277);
        this.play("blast", 0.69, p);
        if (this.buffers.sub) this.play("sub", 0.69, p);
        if (this.buffers.wreck) this.play("wreck", 0.74, p * 0.89);
        this.play("kick", 0.34);
        break;
      case "detonate":
        this.play("crackle", 0.76, p);
        this.play("sub", 0.52, 1.43);
        this.play("blast", 0.29, 1.5 * p);
        break;
      case "boost":
      case "rocket":
        if (k === "rocket") this.play("report", 0.83, 0.76);
        this.play("boost", 0.73, k === "boost" ? 0.83 : 1.44);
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
    const rpm = active ? (g.t < 0 ? 36 + 20 * Math.sin(now * 10) : g.speed) : 0;
    const rolling = active && !p.dead;
    const dirt = rolling && g.track.at(p.s).dirt;
    const rival =
      rolling &&
      g.cars
        .slice(1)
        .filter((c) => !c.finish && !c.dead)
        .sort((a, b) => Math.abs(g.gap(p, a)) - Math.abs(g.gap(p, b)))[0];
    this.rivals.gain.setTargetAtTime(
      rival ? Math.max(0, 0.22 - Math.abs(g.gap(p, rival)) * 0.004) : 0,
      now,
      0.08,
    );
    if (rival)
      this.rivals.src.playbackRate.setTargetAtTime(
        0.95 +
          rival.v / 39 +
          Math.max(-0.4, Math.min(0.4, (rival.v - p.v) * 0.02)),
        now,
        0.14,
      );
    this.gravel.gain.setTargetAtTime(
      dirt ? Math.min(0.38, p.v * 0.006) : 0,
      now,
      0.07,
    );
    this.gravel.src.playbackRate.setTargetAtTime(0.68 + rpm / 385, now, 0.11);
    this.skid.gain.setTargetAtTime(
      rolling && (p.slide > 0.16 || p.drift || (p.braking && p.v > 32))
        ? dirt
          ? 0.057
          : 0.227
        : 0,
      now,
      0.045,
    );
    this.skid.src.playbackRate.setTargetAtTime(
      0.74 + rpm / 590 + 0.022 * Math.sin(now * 17),
      now,
      0.05,
    );
    const velocity = rolling ? p.v : 0,
      speed = velocity / 85;
    const load = rolling ? (p.braking ? 0 : p.turbo ? 1 : p.throttle) : 0;
    const stage = rolling
      ? g.t < 0
        ? 0.28 + 0.18 * Math.sin(now * 9)
        : Math.max(0, Math.min(1, (velocity - (p.gear - 1) * 13) / 13))
      : 0;
    const ratio = rolling ? [1, 0.79, 1.28][p.kit] : 1;
    const pitch =
      ratio *
      (0.78 +
        0.64 * stage +
        0.56 * speed +
        0.16 * load +
        0.019 * Math.sin(now * 17));
    const clutch = rolling && p.shift > 0.09 ? 0.49 : 1;
    const loop = (node, volume, rate, slew = 0.056) => {
      if (!node) return;
      node.gain.setTargetAtTime(rolling ? volume : 0, now, slew);
      node.src.playbackRate.setTargetAtTime(rate, now, slew);
    };
    loop(this.idle, 0.22 * Math.max(0, 1 - speed * 3), pitch * 0.81);
    loop(this.engine, (0.135 + 0.114 * load) * clutch, pitch);
    loop(this.load, (0.085 + 0.112 * load) * clutch, pitch * 1.276);
    loop(
      this.rev,
      Math.min(0.211, speed * 0.23) * (0.49 + load * 0.75),
      pitch * 1.48,
    );
    loop(this.motor, (0.085 + load * 0.142) * clutch, pitch * 1.63);
    loop(this.wind, 0.85 * speed ** 2, 0.72 + speed * 0.84, 0.108);
    if (rolling && p.v > 37) {
      const post = Math.floor(p.s / 24);
      if (this.post !== post) {
        const whoosh = this.play(
          "wind",
          0,
          2.23,
          false,
          0,
          this.fx,
          Math.sign(p.x) * 0.63,
        );
        if (whoosh) {
          whoosh.gain.linearRampToValueAtTime(speed ** 2 * 0.47, now + 0.037);
          whoosh.gain.exponentialRampToValueAtTime(0.0001, now + 0.235);
          whoosh.src.stop(now + 0.25);
        }
        this.post = post;
      }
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
