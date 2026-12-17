import { scenery, environment, isSurface } from "./scenery.js";
import { suppliesFX, crumple, straighten } from "./salvage.js";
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
    if (o.isInstancedMesh) o.dispose();
    if (o.geometry) geometries.add(o.geometry);
    if (o.material) materials.add(o.material);
  });
  for (const g of geometries) g.dispose();
  for (const m of materials) {
    if (m.map && !isSurface(m.map) && !Object.values(assets).includes(m.map))
      m.map.dispose();
    m.dispose();
  }
}
export class World {
  async init() {
    await Promise.all([preload(), scenery()]);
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
    this.env = environment.hdr;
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
    this.scene.environmentIntensity = 0.82;
    const sun = (this.sun = new T.DirectionalLight(0xffdcc1, 3.55));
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
      new T.HemisphereLight(0xd3e7ff, 0xbe765b, 0.74),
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
    this.showKit = kit;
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
        const [x, y] = this.project(
          new V(
            s * [0.68, 0.825, 0.686][this.showKit],
            [0.726, 1.04, 0.522][this.showKit],
            this.showKit === 2 ? -2.16 : -2.31,
          ),
        );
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
      // Fade only the car blocking the chase camera. One discard pattern across
      // all its surfaces avoids stacking translucent windows, doors and body panels.
      if (c.id) {
        const materials = new Set();
        car.traverse((o) => {
          if (o.isMesh) materials.add(o.material);
        });
        for (const m of materials) {
          const original = m.onBeforeCompile.bind(m);
          const cacheKey = m.customProgramCacheKey();
          m.customProgramCacheKey = () => cacheKey + "-occlusion";
          m.onBeforeCompile = (shader, renderer) => {
            original(shader, renderer);
            shader.fragmentShader = shader.fragmentShader.replace(
              "#include <clipping_planes_fragment>",
              `
              #include <clipping_planes_fragment>
              if(opacity<.999 && fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)))>opacity)discard;
            `,
            );
          };
        }
        car.userData.occluders = materials;
      }
      this.shadow(car);
      this.scene.add(car);
      return car;
    });
    this.cam.up.set(0, 1, 0);
    this.items = suppliesFX(this.scene, race, this.models);
    this.camX = race.player.x;
    this.pull = 0;
    this.lastV = 0;
    this.rush = 0;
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
    if (name === "activate") this.items.activate(c, e.type);
    if (name === "block") {
      this.light.color.set(0x53bcff);
      this.light.position.copy(e.impact || g.pos(c, 1.9));
      this.light.intensity = 21;
    }
    if (name === "shed") {
      const item = e.wheel ?? obj.userData.parts[e.part];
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
        .addScaledVector(frame.u, (e.wheel ? 8 : 3) + rand() * 5);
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
      for (const scar of obj.userData.scars || []) {
        scar.removeFromParent();
        scar.geometry.dispose();
        scar.material.dispose();
      }
      obj.userData.scars = [];
      straighten(obj);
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
      if (!c.id) this.shake = name === "wreck" ? 0.49 : c.hitForce * 0.235;
      else if (e.source === g.player)
        this.shake = max(this.shake, 0.113 * c.hitForce);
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
        obj.position.copy(g.pos(c, 0));
        obj.quaternion.copy(frame.q);
        obj.rotateY(-c.yaw);
        obj.updateMatrixWorld(true);
        crumple(obj, e.impact || pos, e.amount, e.part);
        if (e.amount > 15 || e.impact) {
          this.light.position.copy(e.impact || pos);
          this.light.color.set(0xff9947);
          this.light.intensity = e.amount > 14 ? 33 : 8;
        }
      } else {
        for (const w of [obj.userData.wheels[1], obj.userData.wheels[2]])
          this.event("shed", { c, wheel: w });
        this.light.color.set(0xff6015);
        this.light.position.copy(pos).addScaledVector(frame.u, 2);
        this.light.intensity = 160;
      }
      if (e.impact) {
        // The collision box is larger than the tapered body. Project the scar onto the rendered metal.
        const center = g.pos(c, c.height * 0.49);
        const dir = center.clone().sub(e.impact).normalize();
        const ray = new T.Raycaster(
          e.impact.clone().addScaledVector(dir, -0.53),
          dir,
          0,
          2.3,
        );
        const surface = ray
          .intersectObject(obj.userData.shell, true)
          .find((h) => h.object.parent.visible && h.object.visible && h.face);
        if (surface) {
          const parent = surface.object;
          const mark = new T.Mesh(
            new T.CircleGeometry(0.069 + rand() * 0.032, 8),
            new T.MeshBasicMaterial({
              color: 0x110d0a,
              side: T.DoubleSide,
              polygonOffset: true,
              polygonOffsetFactor: -2,
              polygonOffsetUnits: -1,
            }),
          );
          mark.position.copy(parent.worldToLocal(surface.point.clone()));
          mark.quaternion.setFromUnitVectors(
            new V(0, 0, 1),
            surface.face.normal,
          );
          mark.scale.x = 0.73;
          parent.add(mark);
          (obj.userData.scars ??= []).push(mark);
        }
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
      const gap = g.gap(p, c);
      obj.visible = (!c.finish || c === p) && (!c.id || abs(gap) < 200);
      if (c.id) {
        const behind = look ? gap : -gap;
        const fade =
          clamp((behind - 1.5) / 2.4) * clamp((3.6 - abs(c.x - p.x)) / 1.6);
        obj.userData.fade = fade;
        for (const material of obj.userData.occluders)
          material.opacity = 1 - 0.88 * fade;
      }
      for (const gun of Object.values(obj.userData.guns)) {
        gun.position.z += (-1.34 - gun.position.z) * clamp(dt * 16);
        gun.quaternion.slerp(identity, clamp(dt * 6));
        gun.visible = !c.dead;
      }
      const dirt = a.dirt;
      const impulse = Math.sin(18 * c.damage) * c.damage * c.hitForce;
      if (c.dead) {
        const t = 2.25 - c.dead,
          h = clamp(t / 1.18),
          bounce = Math.abs(Math.sin(h * Math.PI * 1.95)) * (1 - h) * 2.32;
        obj.position
          .addScaledVector(a.u, h * c.height + bounce)
          .addScaledVector(a.r, c.hitSide * h * 1.5);
        obj.rotateY(h * 2.63 * c.hitSide);
        obj.rotateZ(c.hitSide * h * Math.PI);
        if (t > 0.42 && !obj.userData.secondary) {
          obj.userData.secondary = true;
          this.ordnance.event("impact", {
            rocket: true,
            s: c.s,
            p: obj.position.clone().addScaledVector(a.u, 0.56),
          });
        }
      } else obj.userData.secondary = false;
      if (c.burn && !c.dead && obj.visible && rand() < dt * 29) {
        const origin = g.track.point(c.s + 1.16, c.x + 0.54, 1.08);
        this.ordnance.flame(origin, 0.241 + rand() * 0.17, a.f, c.v);
      }
      if (
        !c.dead &&
        c.parts.length > 1 &&
        obj.visible &&
        rand() < dt * 19 &&
        c.v > 19
      ) {
        const origin = g.track.point(c.s - 2.07, c.x + 0.72 * c.hitSide, 0.132);
        for (let i = 0; i < 4; i++)
          this.ordnance.chip(
            origin,
            a.f
              .clone()
              .multiplyScalar(c.v * 0.28)
              .addScaledVector(a.u, rand() * 2.6)
              .addScaledVector(a.r, rand() * 4 - 2),
            c.s - 2,
            "spark",
            0.13 + rand() * 0.26,
          );
      }
      this.skids(c);
      shell.rotation.z =
        impulse * c.hitSide * 0.45 -
        c.side * (c.kit === 1 ? 0.006 : 0.0035) +
        sin(g.t * 23 + c.id) * min(1, c.v / 28) * (dirt ? 0.009 : 0.002);
      shell.rotation.x =
        0.29 * impulse +
        (c.dead
          ? 0.06
          : c.braking
            ? -0.033
            : c.turbo
              ? 0.019
              : 0.014 * c.throttle);
      shell.position.y =
        (dirt ? 0.018 : 0.004) * sin(c.s * 1.23) * min(1, c.v / 30);
      obj.userData.wear.value = 1 - c.hp / c.maxHP;
      for (const [part, panel] of Object.entries(parts)) {
        if (panel.visible && c.wounds[part]) {
          panel.rotation.z =
            clamp(c.wounds[part] / 43) *
            (0.058 + 0.034 * Math.sin(c.s * 1.91)) *
            c.hitSide;
        }
      }
      mats.paint.color.setScalar(
        c.dead ? 0.032 : 0.61 + (0.39 * c.hp) / c.maxHP,
      );
      mats.trim.color.setScalar(
        c.dead ? 0.072 : 0.55 + (0.45 * c.hp) / c.maxHP,
      );
      mats.glass.color.setScalar(
        c.dead ? 0.05 : c.hp < c.maxHP * 0.45 ? 0.39 : 1,
      );
      mats.light.color.setScalar(c.dead ? 0.025 : 1);
      mats.paint.emissive.set(
        c.ghost ? 0x117799 : c.damage > 0.2 ? 0x641904 : 0x000000,
      );
      for (const w of wheels) {
        w.rotation.order = "YXZ";
        w.rotation.y = w.position.z < 0 ? -c.steer * 0.24 : 0;
        w.rotation.x = -c.s / w.position.y;
      }
      if (c.dead && Math.random() < dt * 30)
        this.spark(g.pos(c, 1.2), new V(0, 3, 0), "smoke", 1.5, 3.4);
      if (c.off && rand() < dt * 38)
        this.spark(g.pos(c, 0.35), new V(0, 2, 0), "dust", 0.72, 2.51);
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
    this.items.update(dt);
    this.land.line(g);
    const intro = clamp((-g.t - 0.2) / 3.4);
    const speed = clamp(p.v / 84),
      shakeSize = shake ? this.shake + speed * (f.dirt ? 0.032 : 0.006) : 0;
    const thrust = clamp((p.v - this.lastV) / max(0.008, dt) / 20, -1, 1);
    this.lastV = p.v;
    this.pull += (thrust - this.pull) * clamp(dt * 6);
    this.rush += (speed * speed - this.rush) * clamp(dt * 4.5);
    this.camX += (p.x - this.camX) * min(1, dt * 7);
    const back = look ? -1 : 1;
    this.follow =
      7.99 +
      (p.dead ? 2.5 : 0) +
      (p.kit === 1 ? 0.55 : 0) -
      0.67 * this.rush +
      0.38 * this.pull +
      (p.turbo ? 0.41 : 0) +
      intro * 7 +
      clamp(1.32 - camera.aspect) * 4;
    const head =
      (p.kit === 1 ? 4.24 : 3.42) -
      0.53 * this.rush -
      0.14 * this.pull +
      intro * 5.21 +
      0.28 * speed +
      (p.dead ? 1.35 : 0);
    const origin = track.point(
      p.s - this.follow * back,
      clamp(this.camX * 0.6 + p.x * 0.4, -7.22, 7.22),
      head,
    );
    const target = track.point(
      p.s + back * (11 + 5 * speed),
      p.x * 0.874 + p.side * 0.082,
      0.72 - 0.21 * speed,
    );
    origin.addScaledVector(f.r, -intro * 4.38);
    camera.position
      .copy(origin)
      .add(new V((rand() - 0.5) * shakeSize, (rand() - 0.5) * shakeSize, 0));
    camera.up.lerp(f.u, clamp(dt * 7 + 0.01));
    camera.lookAt(target);
    camera.rotateZ(
      -p.side * 0.0032 +
        (shake ? p.hitSide * p.damage * p.hitForce * 0.093 : 0),
    );
    camera.fov +=
      (51 +
        17 * this.rush +
        2.2 * this.pull +
        (p.turbo ? 8 : 0) +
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
    this.sun.position.copy(this.sun.target.position).add(new V(53, 31, -54));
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
    for (const b of g.bullets) {
      if (b.rocket && b.p.distanceToSquared(camera.position) < 6400) {
        for (let j = 0; j < 3; j++)
          this.spark(
            b.p.clone().addScaledVector(b.d, -0.9 - (j * dt * b.speed) / 3),
            new V(0, 1.1, 0),
            "rocket",
            0.39,
            0.71 + rand() * 0.38,
          );
      }
    }
    this.ordnance.render(dt);
    this.post(
      this.scene,
      camera,
      p.turbo ? 1.36 : this.rush * 1.23,
      p.damage * 3.1 * p.hitForce,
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
      if (!obj.visible || car.dead || obj.userData.fade > 0.28) continue;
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
          new V(
            [0.66, 0.898, 0.744][car.kit] * s,
            [0.749, 1.06, 0.73][car.kit],
            2.319,
          ).applyMatrix4(obj.matrixWorld),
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
            new V(
              [0.67, 0.626, 0.16][car.kit] * s,
              [0.28, 0.46, 0.504][car.kit],
              2.42,
            ).applyMatrix4(obj.matrixWorld),
          );
          const [x1, y1] = this.project(
            new V(
              [0.67, 0.626, 0.16][car.kit] * s,
              [0.2, 0.37, 0.395][car.kit],
              3.35 + rand() * 0.75,
            ).applyMatrix4(obj.matrixWorld),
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
            : fx.kind === "tire" || fx.kind === "rocket"
              ? "#ddd8cd"
              : "#2a2526",
          (0.49 - 0.46 * a) *
            (fx.kind === "smoke" ? 1 : fx.kind === "tire" ? 0.28 : 0.54),
        );
      }
      c.globalAlpha = 1;
    }
    this.fx = this.fx.filter((f) => f.age < f.duration);
    if (p.turbo || p.v > 56) {
      c.strokeStyle = p.turbo ? "#fff3ce48" : "#fff3ce20";
      c.lineWidth = 2;
      for (let i = 0; i < (p.turbo ? 37 : 16); i++) {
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
