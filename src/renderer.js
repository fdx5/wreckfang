import { clamp } from "./game.js";
import { createRoad } from "./road.js";
const $ = (id) => document.getElementById(id);
const rand = Math.random,
  sin = Math.sin,
  abs = Math.abs;
const seed = (i) => abs(sin(i * 987.46) * 548.87) % 1;
const sprites = {};
export async function load() {
  const files = ["tar", "vista", "refinery", "storm"];
  for (const [base, n] of [
    ["car", 4],
    ["fire", 4],
    ["prop", 6],
  ])
    for (let i = 0; i < n; i++) files.push(base + i);
  await Promise.all(
    files.map(async (name) => {
      const img = new Image();
      img.src = "/" + name + ".webp";
      sprites[name] = img;
      await img.decode();
    }),
  );
}
function gradient(color) {
  const el = document.createElement("canvas");
  el.width = el.height = 128;
  const c = el.getContext("2d"),
    g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, color + "ff");
  g.addColorStop(0.32, color + "82");
  g.addColorStop(1, color + "00");
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
  return el;
}
export class View {
  constructor() {
    this.canvas = $("actors");
    this.ctx = this.canvas.getContext("2d");
    this.skies = [sprites.vista, sprites.refinery, sprites.storm];
    for (const img of this.skies) {
      img.className = "sky";
      $("scene").prepend(img);
    }
    const ground = $("ground");
    const init = () => {
      try {
        this.road = createRoad(ground, sprites.tar);
      } catch (error) {
        console.warn("Switching to Canvas road rendering", error);
        this.road = null;
      }
    };
    ground.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      this.road = null;
    });
    ground.addEventListener("webglcontextrestored", init);
    init();
    this.glows = {
      sun: gradient("#ff860e"),
      red: gradient("#ff2000"),
      ice: gradient("#36dfff"),
      dust: gradient("#df9855"),
      black: gradient("#080405"),
    };
    this.fx = [];
    this.shake = 0;
    this.flash = 0;
  }
  resize(quality) {
    this.w = (innerWidth / innerHeight) * 900;
    const scale = Math.min(
      devicePixelRatio,
      Math.sqrt(quality / (innerHeight * innerWidth)),
    );
    for (const el of [this.canvas, $("ground")]) {
      el.width = Math.round(innerWidth * scale);
      el.height = Math.round(innerHeight * scale);
    }
    this.ctx.setTransform(
      this.canvas.width / this.w,
      0,
      0,
      this.canvas.height / 900,
      0,
      0,
    );
  }
  project(x, z) {
    const s = this.f / z;
    return [
      this.w / 2 + (x - this.cam + (this.bend * (z - 9) ** 2) / (z + 40)) * s,
      this.h + 4.2 * s,
      s,
    ];
  }
  glow(name, x, y, w, h = w, opacity = 1) {
    const c = this.ctx;
    c.save();
    c.globalAlpha *= clamp(opacity);
    if (name !== "black" && name !== "dust")
      c.globalCompositeOperation = "lighter";
    c.drawImage(this.glows[name], x - w / 2, y - h / 2, w, h);
    c.restore();
  }
  line(x, y, u, v, color, width = 1) {
    const c = this.ctx;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.stroke();
  }
  event(name, e) {
    const blast = name === "blast" || name === "detonate",
      gun = name === "gun";
    if (
      blast ||
      name === "metal" ||
      gun ||
      name === "repair" ||
      name === "damage" ||
      name === "ram" ||
      name === "rage"
    ) {
      const size = blast
        ? name === "detonate"
          ? e.enemy
            ? 2.35
            : 3
          : e.type === 3
            ? 12
            : 6
        : 1;
      this.fx.push({
        name,
        x: e.x,
        z: e.z,
        age: 0,
        duration: blast ? 0.85 : gun ? 0.08 : name === "metal" ? 0.14 : 0.85,
        size,
        points: e.points,
        kind: e.type,
        seed: rand(),
      });
      if (blast || name === "damage") {
        this.shake = Math.max(this.shake, name === "damage" ? 14 : size * 1.45);
        this.flash = blast ? size * 0.028 : 0.12;
      }
    }
    if (name === "boost") this.shake = 5;
  }
  wires(g) {
    const c = this.ctx;
    c.save();
    for (let sign of [-1, 1]) {
      let last;
      for (let i = Math.floor((g.d + 330) / 8); i * 8 - g.d > -100; i--) {
        const j = i + (sign < 0 ? 63 : 0);
        if (j % 12 !== 3 || (j % 17 === 2 && g.stage !== 1)) continue;
        const z = i * 8 - g.d;
        const [x, y, s] = this.project(sign * 13, Math.max(z, 3));
        if (last) {
          for (const side of [-1, 1]) {
            const u = x + side * s * 3.15,
              v = y - 8.98 * s;
            const a = last.x + side * last.s * 3.15,
              b = last.y - 8.98 * last.s;
            c.globalAlpha = clamp((280 - last.z) / 180) * 0.53;
            c.beginPath();
            c.moveTo(a, b);
            c.quadraticCurveTo(
              a + (u - a) * 0.27,
              b + (v - b) * 0.27 + last.s * 6,
              u,
              v,
            );
            c.lineWidth = 1.25;
            c.strokeStyle = "#291f1b";
            c.stroke();
          }
        }
        last = { x, y, s, z };
      }
    }
    c.restore();
  }
  scenery(g) {
    this.wires(g);
    const c = this.ctx;
    for (let i = Math.floor((g.d + 275) / 8); i * 8 - g.d > 3; i--) {
      const z = i * 8 - g.d;
      for (let sign of [-1, 1]) {
        let j = i + (sign < 0 ? 63 : 0),
          n = seed(j);
        let type =
          j % 17 === 2 && g.stage !== 1
            ? 0
            : j % 12 === 3
              ? 1
              : j % 19 === 1
                ? 2
                : j % 6 === 5 && g.stage === 1
                  ? 5
                  : n < 0.44
                    ? 3
                    : 4;
        let size = [19 + 23 * n, 13, 6, 1.5 + n * 3, 1.2 + n, 11][type];
        let offset = [
          12 + size * 0.56 + 7 * n,
          16,
          12.6,
          11 + n * 6,
          9 + n * 3,
          18,
        ][type];
        const [x, y, s] = this.project(sign * offset, z),
          w = size * s;
        if (x < -w * 0.6 || x > this.w + w * 0.6) continue;
        c.globalAlpha = clamp((275 - z) / 115) * clamp(1 - z * 0.0025);
        let base = y + w * [0.09, 0.035, 0.052, 0.09, 0.13, 0.06][type];
        this.glow("black", x - w * 0.23, y, w * 1.55, w * 0.17, 0.87);
        let height = type === 0 ? w * (0.45 + 0.69 * seed(j + 5)) : w;
        c.drawImage(
          sprites["prop" + type],
          x - w / 2,
          base - height,
          w,
          height,
        );
        c.globalAlpha = 1;
      }
    }
    for (let side of [-1, 1]) {
      for (let i = Math.floor((g.d + 120) / 6); i * 6 - g.d > 4; i--) {
        let z = i * 6 - g.d,
          [x, y, s] = this.project(side * 8.12, z);
        if (x < -30 || x > this.w + 30) continue;
        c.globalAlpha = clamp((120 - z) / 65);
        this.line(x, y, x - s * 0.66, y, "#3e221a80", s * 0.1);
        c.fillStyle = "#282422";
        c.fillRect(x - 0.08 * s, y - s, 0.16 * s, s);
        c.fillStyle = "#e0b379";
        c.fillRect(x, y - s, 0.07 * s, s);
        c.fillStyle = "#ff4c18";
        c.fillRect(x - 0.08 * s, y - s, 0.16 * s, s * 0.24);
        if (i % 14 < 8) {
          const [u, v, r] = this.project(side * 8.12, z + 6);
          for (const [offset, color, width] of [
            [0.55, "#463431", 0.3],
            [0.65, "#d0a481", 0.08],
            [0.49, "#97745a", 0.06],
          ]) {
            c.fillStyle = color;
            c.beginPath();
            c.moveTo(x, y - s * offset);
            c.lineTo(u, v - r * offset);
            c.lineTo(u, v - r * (offset - width));
            c.lineTo(x, y - s * (offset - width));
            c.fill();
          }
        }
        c.globalAlpha = 1;
      }
    }
  }
  car(g, e) {
    const c = this.ctx,
      hero = !e,
      kind = e?.type || 0;
    const [x, y, s] = this.project(e?.x ?? g.x, e?.z ?? 9);
    const w = s * [2.76, 2.48, 2.85, 4.25][kind],
      h = w * [0.746, 0.86, 0.91, 1][kind];
    this.glow("black", x - w * 0.13, y - w * 0.04, w * 1.92, w * 0.46);
    this.glow("black", x, y - w * 0.07, w * 1.31, w * 0.34);
    for (let k of [-1, 1]) {
      const a = x + w * k * 0.405;
      this.glow("dust", a, y, w * 0.51, w * 0.28, hero ? 0.24 : 0.55);
      if (hero && abs(g.v) > 5) {
        for (let n = 0; n < 5; n++) {
          const t = (n / 5 + g.t * 3.9) % 1;
          this.glow(
            "dust",
            a - t * g.v * 6 + k * 21 * t,
            y + t * 102,
            48 + t * 104,
            33 + t * 65,
            0.32 * (1 - t),
          );
        }
      }
      if (hero && g.boosting) {
        this.line(a, y, a + k * 34, y + 250, "#78e9ff99", 6);
        this.glow("ice", a, y + 40, 50, 203);
      }
    }
    c.save();
    c.translate(x, y + sin(g.d * 1.62) * w * 0.004);
    c.transform(
      1,
      hero ? 0.004 * g.v : 0,
      hero ? -g.v * 0.014 : -0.026 * sin(e.age * 4),
      1,
      0,
      0,
    );
    if (hero && g.hit > 0.65 && Math.floor(g.t * 16) % 2) c.globalAlpha = 0.62;
    c.drawImage(sprites["car" + kind], -w / 2, -h, w, h);
    if (e?.flash > 0) {
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = e.flash * 7;
      c.drawImage(sprites["car" + kind], -w / 2, -h, w, h);
    }
    c.restore();
    if (hero) {
      for (const k of [-1, 1]) {
        this.glow(
          "red",
          x + k * w * 0.318 + g.v * 1.2,
          y - h * 0.32,
          w * 0.35,
          w * 0.22,
          0.88,
        );
        if (g.boosting || g.gun > 0.082) {
          let bx = x + k * w * 0.27,
            by = y - h * 0.105;
          this.glow(
            g.boosting ? "ice" : "sun",
            bx,
            by + 10,
            82,
            g.boosting ? 160 : 60,
          );
          if (g.boosting) {
            c.fillStyle = "#c6faff";
            c.beginPath();
            c.moveTo(bx - 10, by);
            c.lineTo(bx + 10, by);
            c.lineTo(bx + k * 9, by + 40 + rand() * 68);
            c.fill();
          }
        }
      }
    } else {
      const focus = e === this.aim;
      let bw = clamp(w * 0.82, 38, 124),
        by = y - h - 16;
      if (kind !== 3) {
        c.fillStyle = "#110e0ddd";
        c.fillRect(x - bw / 2 - 2, by - 2, bw + 4, 9);
        c.fillStyle = focus ? "#ffe268" : "#ff4626";
        c.fillRect(x - bw / 2, by, bw * clamp(e.hp / e.max), 5);
      }
      if (focus) {
        for (let k of [-1, 1]) {
          const a = x + k * (w / 2 + 8);
          for (const r of [0, 1]) {
            const b = y - 5 - r * (h - 10);
            this.line(a, b, a - k * 12, b, "#ffe185", 3);
            this.line(a, b, a, b + (r ? 1 : -1) * 12, "#ffe185", 3);
          }
        }
      }
    }
  }
  warning(g, a) {
    const r = a.age / a.fuse;
    const [x, y, s] = this.project(a.x, 9);
    const [u, v, t] = this.project(a.x, 26);
    const c = this.ctx;
    c.save();
    c.fillStyle =
      "rgba(255,39,0," + (0.13 + r * 0.23 + 0.06 * sin(30 * g.t)) + ")";
    c.beginPath();
    c.moveTo(x - a.radius * s, y + 25);
    c.lineTo(u - a.radius * t, v);
    c.lineTo(u + a.radius * t, v);
    c.lineTo(x + a.radius * s, y + 25);
    c.fill();
    for (const k of [-1, 1])
      this.line(
        x + a.radius * s * k,
        y + 25,
        u + a.radius * t * k,
        v,
        "#ff522c",
        3,
      );
    c.restore();
  }
  effects(g, dt) {
    const c = this.ctx;
    for (const p of this.fx) {
      p.age += dt;
      const a = clamp(p.age / p.duration);
      const blast = p.name === "blast" || p.name === "detonate";
      const [x, y, s] = this.project(
        p.x,
        Math.max(7, p.z - (blast ? a * 9 : 0)),
      );
      const v = y - s * (blast ? 1.1 + a * 1.35 : 0.95);
      c.save();
      if (blast) {
        const w = s * p.size * (0.53 + Math.min(0.6, a * 3));
        this.glow("sun", x, v, w * 2.2, w * 1.8, (1 - a) ** 3);
        for (let i = 0; i < 4; i++) {
          const alpha =
            clamp(1 - abs(a * 3.95 - i) * 0.92) * clamp((1 - a) * 3);
          if (!alpha) continue;
          c.globalAlpha = alpha;
          c.drawImage(sprites["fire" + i], x - w * 0.5, v - w * 0.5, w, w);
        }
        c.globalAlpha = 1;
        if (p.points && p.kind !== 3) {
          const k = p.seed > 0.5 ? 1 : -1;
          c.save();
          c.translate(x + k * w * a * 0.92, v - w * a * (1 - a) * 2.9);
          c.rotate(k * a * 5.7);
          c.globalAlpha = clamp(1.18 - a * 1.4);
          c.drawImage(
            sprites["car" + p.kind],
            -w * 0.174,
            -w * 0.16,
            w * 0.348,
            w * 0.32,
          );
          c.restore();
        }
        if (p.points)
          this.caption(
            "+" + p.points.toLocaleString(),
            x,
            v - w * 0.32 - 65 * a,
            "#ffecab",
            36,
          );
      } else if (p.name === "gun") {
        for (let k of [-1, 1]) {
          const [bx, by, bs] = this.project(g.x, 9);
          let mx = bx + k * bs * 0.82 + g.v * 2.1,
            my = by - bs * 1.93;
          const tx = x + s * (p.seed - 0.5) * 1.5,
            ty = v + s * (p.seed - 0.5);
          this.line(mx, my, tx, ty, "#ffc02966", 5);
          this.line(
            mx + (tx - mx) * a * 0.68,
            my + (ty - my) * a * 0.68,
            tx,
            ty,
            "#fff8af",
            2.6,
          );
          this.glow("sun", mx, my, 110, 108, 1 - a);
          c.globalAlpha = 1 - a;
          c.globalCompositeOperation = "lighter";
          c.drawImage(sprites.fire0, mx - 35, my - 38, 70, 63);
        }
      } else if (p.name === "rage")
        this.caption("OVERDRIVE", x, v - 110 - 58 * a, "#ff6142", 38);
      else if (p.name === "ram")
        this.caption("SMASH!", x, v - 110 - 58 * a, "#fffbca", 39);
      else if (p.name === "repair")
        this.caption("REPAIR  +  BOOST", x, v - 165 - 55 * a, "#74ffcf", 30);
      if (blast || p.name === "metal" || p.name === "damage") {
        c.globalAlpha = 1 - a;
        for (let j = 0; j < (blast ? 35 : 10); j++) {
          let angle = j * 2.4 + p.seed,
            l = s * (0.2 + seed(j) * a * (blast ? 5 : 1.7));
          let dx = sin(angle) * l,
            dy = Math.cos(angle) * l + (blast ? (a * a * 3 - a * 2) * s : 0);
          this.line(
            x + dx * 0.8,
            v + dy * 0.8,
            x + dx,
            v + dy,
            j % 3 === 0 ? "#ff7c15" : "#fff7bd",
            (j % 4) + 1,
          );
          if (blast && j % 3 === 0) {
            c.fillStyle = "#321a11";
            c.fillRect(x + dx, v + dy, s * 0.1, s * 0.12);
          }
        }
      }
      c.restore();
    }
    this.fx = this.fx.filter((p) => p.age < p.duration);
  }
  caption(text, x, y, color, size) {
    const c = this.ctx;
    c.save();
    c.font = "italic " + size + "px Anton, KR";
    c.textAlign = "center";
    c.fillStyle = color;
    c.shadowColor = "#100904";
    c.shadowBlur = 6;
    c.fillText(text, x, y);
    c.restore();
  }
  draw(g, dt, shake) {
    const c = this.ctx;
    this.flash = Math.max(0, this.flash - dt * 2);
    this.shake *= Math.exp(-dt * 10);
    this.aim = g.target;
    this.f =
      900 *
      (0.984 - 0.155 * clamp((g.speed - 210) / 128)) *
      Math.min(1, this.w / 935);
    this.h = 900 * 0.388 + sin(g.d * 0.012) * 7 + (900 - this.f) * 0.19;
    this.cam = g.x * (0.72 + 0.2 * clamp(1 - this.w / 1150));
    this.bend = 0.28 * sin(g.d * 0.006) + 0.115 * sin(g.d * 0.013);
    if (this.sky !== this.skies[g.stage]) {
      this.sky = this.skies[g.stage];
      for (const img of this.skies) img.hidden = img !== this.sky;
    }
    const sw = Math.max(this.w * 1.18, 1620),
      sh = (sw * 809) / 1942;
    this.sky.style.cssText =
      "width:" +
      (sw / this.w) * 100 +
      "%;left:" +
      (((this.w - sw) / 2 + this.bend * sw * 0.16) / this.w) * 100 +
      "%;top:" +
      (this.h - sh * [0.815, 0.78, 0.839][g.stage]) / 9 +
      "%;";
    c.clearRect(0, 0, this.w, 900);
    const j = shake ? this.shake : 0;
    $("scene").style.transform =
      "translate(" + (rand() - 0.5) * j + "px," + (rand() - 0.5) * j + "px)";
    if (this.road)
      this.road(this.h / 900, this.f / 900, this.cam, this.bend, g.d, g.stage);
    else this.flat(g);
    this.scenery(g);
    if (g.stage > 0) {
      c.save();
      const dust = c.createLinearGradient(0, this.h - 240, 0, this.h + 170);
      dust.addColorStop(0, "#ff531100");
      dust.addColorStop(0.6, g.stage === 2 ? "#ac290e6b" : "#e9651a29");
      dust.addColorStop(1, "#ff540900");
      c.fillStyle = dust;
      c.fillRect(0, 0, this.w, 900);
      if (g.stage === 2) {
        c.fillStyle = "#25050c48";
        c.fillRect(0, 0, this.w, 900);
        for (let i = 1; i < 53; i++) {
          let x = ((seed(i) + g.t * 0.56) % 1) * this.w,
            y = seed(i * 3) * 900;
          this.line(x, y, x - 7, y + 2, "#ffb95393", 1.6);
        }
      }
      c.restore();
    }
    for (const a of g.bombs) this.warning(g, a);
    for (const p of g.drops) {
      const [x, y, s] = this.project(p.x, p.z),
        w = s * 1.15;
      this.glow("black", x - w * 0.2, y, w * 2.2, w * 0.46);
      this.glow("ice", x, y - w * 0.6, w * 2.7, w * 2.2, 0.75);
      c.save();
      c.translate(x, y - w * 0.045);
      c.scale(w, w);
      c.fillStyle = "#133635";
      c.fillRect(-0.58, -0.88, 1.16, 0.88);
      c.fillStyle = "#84b59b";
      c.beginPath();
      c.moveTo(-0.58, -0.88);
      c.lineTo(-0.48, -1.05);
      c.lineTo(0.48, -1.05);
      c.lineTo(0.58, -0.88);
      c.fill();
      c.fillStyle = "#256350";
      c.fillRect(-0.52, -0.77, 1.04, 0.68);
      for (const side of [-1, 1]) {
        c.fillStyle = "#101a1b";
        c.fillRect(0.43 * side - 0.055, -0.88, 0.11, 0.87);
        c.fillStyle = "#e8cc88";
        c.fillRect(0.43 * side - 0.055, -0.68, 0.11, 0.15);
      }
      c.fillStyle = "#96ffcd";
      c.fillRect(-0.28, -0.52, 0.56, 0.16);
      c.fillRect(-0.08, -0.72, 0.16, 0.56);
      c.strokeStyle = "#75ffd5";
      c.lineWidth = 0.045;
      c.strokeRect(-0.57, -0.88, 1.14, 0.88);
      c.restore();
      this.glow("ice", x, y - w * 0.5, w * 0.96, w * 0.92, 0.44);
    }
    for (const e of [...g.enemies].sort((a, b) => b.z - a.z)) this.car(g, e);
    for (const m of g.missiles)
      if (m.age >= 0) {
        let [x, y, s] = this.project(m.x, m.z);
        this.line(x, y - s, x, y + 2 * s, "#ffdf91", 6);
        this.glow("sun", x, y - s, 75, 123);
      }
    for (const a of g.bombs) {
      const r = a.age / a.fuse;
      const [x, y, s] = this.project(
        a.source * (1 - r) + a.x * r,
        a.z * (1 - r) + 9 * r,
      );
      this.glow("red", x, y - s * 1.5, 2 * s, 2 * s);
      this.caption("!", x, y - s * 1.45, "#fff3b1", 35);
    }
    if (g.over !== "lost") this.car(g);
    for (const a of g.bombs) {
      if (a.age < a.fuse * 0.44 || g.boosting || abs(a.x - g.x) > a.radius)
        continue;
      let [x, y, s] = this.project(g.x, 9);
      this.caption("⚠  회피", x, y - s * 2.38, "#ffdf9e", 25);
      break;
    }
    this.effects(g, dt);
    for (let i = 0; i < (g.boosting ? 70 : 22); i++) {
      let k = seed(i),
        x = (i % 2 ? 1 : -1) * this.w * (0.28 + 0.35 * ((k + g.d * 0.009) % 1)),
        y = seed(i + 39) * 840 - 285;
      this.line(
        this.w * 0.5 + x,
        this.h + y,
        this.w * 0.5 + x * 1.3,
        this.h + y * 1.3,
        g.boosting ? "#fff5d743" : "#ffd7a617",
        k * 3,
      );
    }
    if (this.flash) {
      c.fillStyle = "rgba(255,193,82," + this.flash + ")";
      c.fillRect(0, 0, this.w, 900);
    }
    if (g.hit > 0.65 || g.hp < 30) {
      let a = c.createRadialGradient(
        this.w / 2,
        450,
        120,
        this.w / 2,
        450,
        this.w * 0.59,
      );
      a.addColorStop(0, "#ff000000");
      a.addColorStop(
        1,
        "rgba(255,35,0," + clamp(g.hit - 0.38, 0.18, 0.8) + ")",
      );
      c.fillStyle = a;
      c.fillRect(0, 0, this.w, 900);
    }
  }
  flat(g) {
    let c = this.ctx;
    c.fillStyle = "#a86a44";
    c.fillRect(0, this.h, this.w, 900);
    for (let z = 165 - (g.d % 1); z > 3; z--) {
      let [x, y, s] = this.project(0, z),
        [u, v, r] = this.project(0, z - 1);
      c.fillStyle = "#423d39";
      c.fillRect(x - s * 7.6, y, s * 15.2, v - y + 1);
      for (let i = -2; i <= 2; i++)
        if (i % 2 === 0 || (g.d + z) % 10 < 5)
          this.line(
            x + i * s * 3.6,
            y,
            u + i * r * 3.6,
            v,
            i ? "#eed6b7" : "#ffaa40",
            s * 0.15,
          );
    }
  }
}
