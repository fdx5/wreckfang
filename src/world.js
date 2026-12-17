import { pit } from "./pit.js";
import * as T from "three";
import { vehicle } from "./car.js";
import { assets, buildCircuit, preload } from "./land.js";
import { clamp, wrap } from "./race.js";
import { Ordnance } from "./ordnance.js";
import { finishPass, tyreMarks } from "./finish.js";
const V = T.Vector3,
  rand = Math.random,
  { sin, cos, abs, min, max } = Math;
const identity = new T.Quaternion();
function dispose(scene) {
  const geometries = new Set(),
    materials = new Set();
  scene.traverse((o) => {
    if (o.geometry) geometries.add(o.geometry);
    if (o.material) materials.add(o.material);
  });
  for (const g of geometries) g.dispose();
  for (const m of materials) {
    if (m.map && !Object.values(assets).includes(m.map)) m.map.dispose();
    m.dispose();
  }
}
export class World {
  async init() {
    await preload();
    this.gl = new T.WebGLRenderer({
      canvas: document.querySelector("#ground"),
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    this.gl.shadowMap.enabled = true;
    this.gl.shadowMap.type = T.PCFShadowMap;
    this.post = finishPass(this.gl);
    this.cam = new T.PerspectiveCamera(56, 1, 0.15, 900);
    this.overlay = document.querySelector("#actors");
    this.ctx = this.overlay.getContext("2d");
    this.env = assets.panorama.clone();
    this.env.mapping = T.EquirectangularReflectionMapping;
    this.env.needsUpdate = true;
    this.orbit = 2.57;
    this.lift = 0.28;
    this.free = 0;
    this.fx = [];
    this.bits = [];
    this.shake = 0;
    this.resize(2073600);
  }
  resize(budget) {
    const scale = min(
      devicePixelRatio,
      Math.sqrt(budget / (innerWidth * innerHeight)),
    );
    this.w = Math.floor(innerWidth * scale);
    this.h = Math.floor(innerHeight * scale);
    this.gl.setSize(this.w, this.h, false);
    this.cam.aspect = this.w / this.h;
    this.cam.updateProjectionMatrix();
    this.overlay.width = this.w;
    this.overlay.height = this.h;
    this.gl.shadowMap.enabled = budget > 920000;
  }
  clear() {
    this.floor?.getRenderTarget().dispose();
    this.floor = null;
    if (this.scene) dispose(this.scene);
    this.sun?.shadow.dispose();
    this.fx = [];
    this.bits = [];
    this.shake = 0;
    this.scene = new T.Scene();
    this.scene.environment = this.env;
    this.scene.environmentIntensity = 1.04;
    const sun = (this.sun = new T.DirectionalLight(0xffe6c3, 2.32));
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, {
      left: -32,
      right: 32,
      top: 32,
      bottom: -32,
      near: 1,
      far: 160,
    });
    sun.shadow.bias = -0.00032;
    sun.shadow.normalBias = 0.025;
    sun.shadow.radius = 2;
    this.scene.add(
      sun,
      sun.target,
      new T.HemisphereLight(0xfff6f0, 0xb28867, 1.25),
    );
    this.ctx.clearRect(0, 0, this.w, this.h);
  }
  garage(kit, col) {
    if (!this.inGarage) {
      this.clear();
      this.inGarage = true;
      this.floor = pit(this.scene, this.sun);
      this.intro = 0;
      this.orbit = 2.23;
      this.lift = 0.23;
      this.cam.up.set(0, 1, 0);
    }
    if (this.model) {
      this.scene.remove(this.model);
      dispose(this.model);
    }
    this.model = vehicle(kit, 0, col, assets.wearplate);
    this.scene.add(this.model);
    this.shadow(this.model);
  }
  shadow(obj) {
    const shadow = new T.Mesh(
      new T.PlaneGeometry(3.34, 6.2),
      new T.MeshBasicMaterial({
        map: assets.shadow,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
      }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.057;
    obj.add(shadow);
  }
  showroom(dt, home = false) {
    this.intro += dt;
    const portrait = this.cam.aspect < 1;
    const t = this.intro,
      k = Math.exp(-t * 2.25);
    if (!home && !this.drag) this.orbit += dt * 0.22;
    const a = home ? 2.36 + 0.238 * sin(t * 0.32) - 0.49 * k : this.orbit;
    const d = home
      ? (portrait
          ? 5.2 / this.cam.aspect
          : Math.max(7.05, 10.29 / this.cam.aspect)) -
        0.42 * k
      : portrait
        ? 5.4 / this.cam.aspect
        : Math.max(7.22, 10.52 / this.cam.aspect);
    this.cam.position.set(
      d * sin(a),
      home ? 1.37 + 0.46 * cos(t * 0.45) + 0.6 * k : 0.73 + this.lift * d,
      d * cos(a),
    );
    this.cam.lookAt(0, 0.73, 0);
    this.cam.fov = portrait ? 55 : home ? 39 : 42;
    this.cam.setViewOffset(
      this.w,
      this.h,
      portrait ? 0 : -this.w * 0.144,
      portrait ? this.h * (home ? 0.115 : 0.26) : 0,
      this.w,
      this.h,
    );
    this.model.userData.shell.position.y = 0.002 * sin(t * 31);
    this.cam.updateProjectionMatrix();
    this.gl.render(this.scene, this.cam);
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    if (cos(a) < -0.14) {
      ctx.globalCompositeOperation = "lighter";
      for (const s of [-1, 1]) {
        const [x, y] = this.project(new V(s * 0.68, 0.726, -2.31));
        const rad = (this.h * 1.06) / d;
        const grad = ctx.createRadialGradient(x, y, 1, x, y, rad);
        grad.addColorStop(0, "#fffed9");
        grad.addColorStop(0.17, "#ffa34397");
        grad.addColorStop(0.4, "#ff922735");
        grad.addColorStop(1, "#ff761000");
        ctx.globalAlpha = clamp(-cos(a) * 1.5 - 0.2) * clamp((t - 0.25) * 6);
        ctx.fillStyle = grad;
        ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(2.8, 0.046);
        ctx.translate(-x, -y);
        ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }
  }
  start(race, col) {
    this.clear();
    this.inGarage = false;
    this.model = null;
    this.race = race;
    const track = race.track;
    this.land = buildCircuit(this.scene, track);
    this.skids = tyreMarks(this.scene, track);
    if (track.id > 0) {
      this.scene.environmentIntensity = 0.86;
      this.sun.color.set(track.id === 2 ? 0xff9a74 : 0xffc278);
      this.sun.intensity = track.id === 2 ? 1.48 : 2.15;
    }
    this.ordnance = new Ordnance(this.scene, race);
    this.cam.clearViewOffset();
    this.cam.fov = 52 + max(0, 1 - this.cam.aspect) * 18;
    this.models = race.cars.map((c) => {
      const car = vehicle(
        c.kit,
        c.id,
        c.id ? (col === c.id ? 0 : c.id) : col,
        assets.wearplate,
      );
      this.shadow(car);
      this.scene.add(car);
      return car;
    });
    this.cam.up.set(0, 1, 0);
    this.camX = race.player.x;
    this.effectsTime = 0;
    this.light = new T.PointLight(0xff6a10, 0, 18, 1.65);
    this.scene.add(this.light);
    this.draw(0, false);
  }
  spark(pos, v, kind, duration, size) {
    if (this.fx.length > 420) return;
    this.fx.push({
      pos: pos.clone(),
      v,
      kind,
      duration,
      size,
      age: 0,
      seed: rand(),
    });
  }
  event(name, e) {
    this.ordnance.event(name, e);
    const g = this.race,
      c = e.c;
    if (!c && name !== "shot") return;
    const obj = this.models[c?.id ?? e.owner.id];
    if (name === "shed") {
      const item = obj.userData.parts[e.part];
      if (!item || !item.visible) return;
      item.visible = false;
      const part = item.clone();
      part.visible = true;
      obj.updateMatrixWorld(true);
      item.getWorldPosition(part.position);
      item.getWorldQuaternion(part.quaternion);
      this.scene.add(part);
      const frame = g.track.at(c.s),
        side =
          e.part === "left"
            ? -1
            : e.part === "right"
              ? 1
              : rand() > 0.5
                ? 1
                : -1;
      const v = frame.f
        .clone()
        .multiplyScalar(c.v * 0.74)
        .addScaledVector(frame.r, side * (2 + rand() * 4))
        .addScaledVector(frame.u, 3 + rand() * 5);
      this.bits.push({
        part,
        v,
        s: c.s,
        age: 0,
        spin: new V(rand() * 8 - 4, side * 5, rand() * 7 - 3),
      });
      return;
    }
    if (name === "respawn") {
      for (const scar of obj.children.filter(
        (child) => child.name === "scar",
      )) {
        obj.remove(scar);
        scar.geometry.dispose();
        scar.material.dispose();
      }
      for (const p of Object.values(obj.userData.parts)) p.visible = true;
      return;
    }
    if (name === "shot") {
      if (!e.rocket) {
        const gun = obj.userData.guns[e.side];
        gun.position.z = -1.218;
        gun.quaternion
          .copy(obj.quaternion)
          .invert()
          .multiply(
            new T.Quaternion().setFromUnitVectors(new V(0, 0, -1), e.d),
          );
      }
      if (!e.owner.id) this.shake = max(this.shake, e.rocket ? 0.145 : 0.051);
      return;
    }
    const pos = g.pos(c);
    if (name === "hit" || name === "wreck") {
      if (!c.id) this.shake = name === "wreck" ? 0.33 : 0.158;
      const frame = g.track.at(c.s);
      if (name === "hit") {
        pos.addScaledVector(
          frame.r,
          e.part === "left" ? -1 : e.part === "right" ? 1 : 0,
        );
        pos.addScaledVector(
          frame.f,
          e.part === "front" ? 2 : e.part === "rear" ? -2 : 0,
        );
      } else {
        this.light.position.copy(pos).addScaledVector(frame.u, 2);
        this.light.intensity = 160;
      }
      if (e.impact) {
        const hit = obj.worldToLocal(e.impact.clone());
        const mark = new T.Mesh(
          new T.SphereGeometry(0.084, 7, 5),
          new T.MeshBasicMaterial({ color: 0x090808 }),
        );
        mark.name = "scar";
        mark.position.copy(hit);
        obj.add(mark);
      }
    }
  }
  finish(t) {
    const g = this.race,
      c = g.player,
      f = g.track.at(c.s),
      obj = this.models[0];
    const center = g.pos(c, 0.72),
      angle = t * 0.92 + 0.47;
    this.cam.position
      .copy(center)
      .addScaledVector(f.r, (c.x < 0 ? 1 : -1) * Math.sin(angle) * 6)
      .addScaledVector(f.f, Math.cos(angle) * 6)
      .addScaledVector(f.u, 1.23 + t * 0.28);
    this.cam.fov = 42;
    this.cam.updateProjectionMatrix();
    this.cam.lookAt(center);
    this.ctx.clearRect(0, 0, this.w, this.h);
    this.gl.render(this.scene, this.cam);
  }
  direction(u, v, rocket = false) {
    const c = this.race.player;
    const ray = new T.Raycaster();
    ray.setFromCamera({ x: u * 2 - 1, y: 1 - v * 2 }, this.cam);
    const muzzle = this.race.muzzle(c, rocket ? 0 : c.barrel);
    // Zero the two barrels against the track, without reading any opponent coordinates.
    const r = ray.ray,
      track = this.race.track;
    let s = c.s;
    for (let d = this.follow + 3; d <= this.follow + 105; d += 1) {
      const point = r.at(d, new V());
      const f = track.at(s);
      const offset = point.clone().sub(f.p);
      s += offset.dot(f.f);
      if (offset.dot(f.u) < 0.91) return point.sub(muzzle).normalize();
    }
    return r
      .at(this.follow + 85, new V())
      .sub(muzzle)
      .normalize();
  }
  draw(dt, shake, look = false) {
    const g = this.race,
      track = g.track,
      p = g.player;
    const f = track.at(p.s),
      pos = g.pos(p, 0),
      camera = this.cam;
    this.shake *= Math.exp(-9 * dt);
    this.light.intensity *= Math.exp(-5 * dt);
    for (const c of g.cars) {
      const obj = this.models[c.id],
        { wheels, shell, mats, parts } = obj.userData;
      const a = track.at(c.s);
      obj.position.copy(g.pos(c, 0));
      obj.quaternion.copy(a.q);
      obj.rotateY(-c.yaw);
      obj.visible = (!c.finish || c === p) && (!c.id || abs(g.gap(p, c)) < 200);
      for (const gun of Object.values(obj.userData.guns)) {
        gun.position.z += (-1.34 - gun.position.z) * clamp(dt * 16);
        gun.quaternion.slerp(identity, clamp(dt * 6));
        gun.visible = !c.dead;
      }
      const dirt = a.dirt;
      this.skids(c);
      shell.rotation.z =
        -c.side * 0.003 +
        sin(g.t * 23 + c.id) * min(1, c.v / 28) * (dirt ? 0.009 : 0.002);
      shell.rotation.x = c.dead
        ? 0.06
        : c.braking
          ? -0.033
          : c.turbo
            ? 0.019
            : 0;
      shell.position.y =
        (dirt ? 0.018 : 0.004) * sin(c.s * 1.23) * min(1, c.v / 30);
      mats.paint.color.setScalar(
        c.dead ? 0.032 : 0.61 + (0.39 * c.hp) / c.maxHP,
      );
      mats.trim.color.setScalar(c.dead ? 0.072 : 1);
      mats.light.color.setScalar(c.dead ? 0.025 : 1);
      mats.paint.emissive.set(
        c.ghost ? 0x117799 : c.damage > 0.18 ? 0x942508 : 0x000000,
      );
      for (const w of wheels) {
        w.rotation.order = "YXZ";
        w.rotation.y = w.position.z < 0 ? -c.steer * 0.24 : 0;
        w.rotation.x = -c.s / 0.44;
      }
      if (c.dead && Math.random() < 0.55)
        this.spark(g.pos(c, 1.2), new V(0, 3, 0), "smoke", 1.5, 3.4);
      if (!obj.visible || (p.dead && c === p)) continue;
      if (!c.dead && c.hp < c.maxHP * 0.45 && rand() < dt * 16)
        this.spark(g.pos(c, 1.28), new V(0, 2, 0), "smoke", 1, 1.46);
      if (
        (dirt || c.drift || (g.t < 0.62 && g.t > 0)) &&
        c.v > 4 &&
        obj.position.distanceToSquared(pos) < 6400
      ) {
        for (const side of [-1, 1]) {
          if (rand() > dt * 35) continue;
          this.spark(
            track.point(c.s - 1.85, c.x + side * 0.93, 0.34),
            new V(side * 1.3, 1.3, 0),
            dirt ? "dust" : "tire",
            0.78,
            1.45 + rand(),
          );
        }
      }
    }
    const intro = clamp((-g.t - 0.2) / 3.4);
    const speed = clamp(p.v / 96),
      shakeSize = shake ? this.shake + speed * (f.dirt ? 0.032 : 0.006) : 0;
    this.camX += (p.x - this.camX) * min(1, dt * 7);
    const back = look ? -1 : 1;
    this.follow =
      7.72 + 0.8 * speed + intro * 7 + clamp(1.32 - camera.aspect) * 4;
    const head = 3.35 + intro * 5.21 + 0.28 * speed + (p.dead ? 1.35 : 0);
    const origin = track.point(
      p.s - this.follow * back,
      this.camX * 0.6 + p.x * 0.4,
      head,
    );
    const target = track.point(p.s + back * (11 + 5 * speed), p.x * 0.81, 0.72);
    origin.addScaledVector(f.r, -intro * 4.38);
    camera.position
      .copy(origin)
      .add(new V((rand() - 0.5) * shakeSize, (rand() - 0.5) * shakeSize, 0));
    camera.up.lerp(f.u, clamp(dt * 7 + 0.01));
    camera.lookAt(target);
    camera.rotateZ(-p.side * 0.0025);
    camera.fov +=
      (52 +
        8 * speed +
        (p.turbo ? 6 : 0) +
        max(0, 1 - camera.aspect) * 18 -
        camera.fov) *
      clamp(dt * 6);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    this.land.sky.position.copy(camera.position);
    if (p.lap === g.laps && !this.land.final) {
      this.land.final = true;
      this.land.panels[4].map.dispose();
      this.land.panels[4].map = this.land.panels[3].map;
    }
    this.sun.target.position.copy(pos).addScaledVector(f.f, 12);
    this.sun.position.copy(this.sun.target.position).add(new V(44, 49, -25));
    for (const { group, first } of this.land.chunks) {
      const d =
        wrap(first - p.s + track.length / 2, track.length) - track.length / 2;
      group.visible = look ? d > -520 && d < 90 : d > -156 && d < 490;
    }
    for (const bit of this.bits) {
      bit.age += dt;
      bit.v.y -= dt * 17;
      bit.v.multiplyScalar(Math.exp(-0.47 * dt));
      bit.part.position.addScaledVector(bit.v, dt);
      const frame = track.at(bit.s);
      bit.s += bit.v.dot(frame.f) * dt;
      const dist = bit.part.position
        .clone()
        .sub(track.point(bit.s))
        .dot(frame.u);
      if (dist < 0.24 && bit.v.dot(frame.u) < 0) {
        bit.v.addScaledVector(frame.u, -bit.v.dot(frame.u) * 1.38);
        bit.part.position.addScaledVector(frame.u, 0.24 - dist);
        bit.spin.multiplyScalar(0.73);
      }
      bit.part.rotateX(bit.spin.x * dt);
      bit.part.rotateY(bit.spin.y * dt);
      bit.part.rotateZ(bit.spin.z * dt);
      if (bit.age > 3.1) this.scene.remove(bit.part);
    }
    this.bits = this.bits.filter((b) => b.age <= 3.1);
    this.ordnance.render(dt);
    this.post(
      this.scene,
      camera,
      p.turbo ? 1.23 : speed ** 2 * 0.84,
      p.damage * 3,
      this.gl.shadowMap.enabled,
    );
    this.effects(dt, look);
  }
  project(point) {
    const v = point.clone().project(this.cam);
    return [(v.x + 1) * 0.5 * this.w, (1 - v.y) * 0.5 * this.h, v.z];
  }
  effects(dt, look) {
    const c = this.ctx,
      w = this.w,
      h = this.h,
      g = this.race,
      p = g.player;
    const focal = (h * 0.5) / Math.tan((this.cam.fov * Math.PI) / 360);
    c.clearRect(0, 0, w, h);
    const glow = (x, y, size, col, opacity) => {
      const grad = c.createRadialGradient(x, y, 0, x, y, size);
      grad.addColorStop(0, col);
      grad.addColorStop(1, col + "00");
      c.globalAlpha = opacity;
      c.fillStyle = grad;
      c.fillRect(x - size, y - size, 2 * size, 2 * size);
      c.globalAlpha = 1;
    };
    for (const car of g.cars) {
      const obj = this.models[car.id];
      if (!obj.visible || car.dead) continue;
      const point = obj.position;
      const dist = point.distanceTo(this.cam.position);
      if (dist > 95 || (car.id && abs(g.gap(p, car)) > 95)) continue;
      const scale = focal / dist;
      const [x, y, z] = this.project(g.pos(car, 2.08));
      if (z > 1 || z < 0) continue;
      if (car.id && dist > 10 && dist < 47 && g.t > 0 && abs(car.x - p.x) < 9) {
        c.save();
        const size = clamp(scale * 0.42, (10 * h) / 720, (15 * h) / 720);
        c.font = "italic bold " + size + 'px "Barlow Condensed", Arial';
        c.textAlign = "center";
        c.shadowColor = "#000";
        c.shadowBlur = 4;
        c.fillStyle = car.ghost ? "#77efff" : "#fff";
        c.fillText(car.name, x, y);
        c.fillStyle = "#11191ad1";
        c.fillRect(x - 1.48 * size, y + 4, 2.96 * size, 3);
        c.fillStyle = car.hp > 38 ? "#ffad4a" : "#ff391f";
        c.fillRect(
          x - 1.48 * size,
          y + 4,
          (2.96 * size * car.hp) / car.maxHP,
          3,
        );
        c.restore();
      }
      if (look) continue;
      for (const s of [-1, 1]) {
        let [a, b] = this.project(
          new V(0.66 * s, 0.749, 2.319).applyMatrix4(obj.matrixWorld),
        );
        c.globalCompositeOperation = "lighter";
        glow(
          a,
          b,
          scale * (car.braking ? 0.71 : 0.41),
          "#ff2208",
          car.braking ? 0.8 : 0.45,
        );
        if (car.turbo) {
          const [x0, y0] = this.project(
            new V(0.67 * s, 0.28, 2.42).applyMatrix4(obj.matrixWorld),
          );
          const [x1, y1] = this.project(
            new V(0.67 * s, 0.2, 3.35 + rand() * 0.75).applyMatrix4(
              obj.matrixWorld,
            ),
          );
          glow(x0, y0, scale * 0.63, "#169bff", 0.9);
          c.fillStyle = "#83ebff";
          c.beginPath();
          c.moveTo(x0 - 0.119 * scale, y0);
          c.lineTo(x1, y1);
          c.lineTo(x0 + 0.119 * scale, y0);
          c.fill();
        }
        c.globalCompositeOperation = "source-over";
      }
    }
    for (const fx of this.fx) {
      fx.age += dt;
      const a = clamp(fx.age / fx.duration);
      fx.pos.addScaledVector(fx.v, dt);
      const [x, y, z] = this.project(fx.pos);
      if (z > 1 || z < 0) continue;
      const scale = focal / max(2, this.cam.position.distanceTo(fx.pos));
      const size = fx.size * scale;
      {
        glow(
          x,
          y,
          size * (a + 0.18),
          fx.kind === "dust"
            ? "#cc8c4e"
            : fx.kind === "tire"
              ? "#ddd8cd"
              : "#2a2526",
          (0.49 - 0.46 * a) *
            (fx.kind === "smoke" ? 1 : fx.kind === "tire" ? 0.28 : 0.54),
        );
      }
      c.globalAlpha = 1;
    }
    this.fx = this.fx.filter((f) => f.age < f.duration);
    if (p.turbo) {
      c.strokeStyle = "#fff3ce4a";
      c.lineWidth = 2;
      for (let i = 0; i < 38; i++) {
        let angle = i * 2.45,
          t = 0.39 + ((i * 0.215 + g.t * 2) % 1) * 0.31;
        c.beginPath();
        c.moveTo(w * (0.5 + cos(angle) * t), h * (0.45 + sin(angle) * t));
        c.lineTo(
          w * (0.5 + cos(angle) * t * 1.35),
          h * (0.45 + sin(angle) * t * 1.35),
        );
        c.stroke();
      }
    }
  }
}
