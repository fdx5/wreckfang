export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(x, b));
export const tracks = ["잿빛 협곡", "폐유전 지대", "죽음의 고개"];
export const kits = [
  ["인터셉터", "기본 장갑 · 기관포 피해량 +25%"],
  ["불워크", "최대 내구도 +50 · 조향 속도 −15%"],
  ["스팅어", "미사일 재장전 2배 · 부스트 효율 +35%"],
];
export const mods = [
  ["철갑탄", "기관포 피해량 45% 증가"],
  ["현장 수리", "최대 내구도 20 증가 및 65 회복"],
  ["다연장 포드", "미사일 한 발 추가 발사"],
];
const lanes = [-5.4, -1.8, 1.8, 5.4];
export class Game {
  constructor(kit, emit = () => {}, random = Math.random) {
    Object.assign(this, {
      emit,
      random,
      kit,
      t: 0,
      d: 0,
      x: 0,
      v: 0,
      speed: 120,
      hp: kit === 1 ? 150 : 100,
      boost: 100,
      boosting: false,
      stage: 0,
      startD: 0,
      levelT: 0,
      spawn: 0,
      pack: 0,
      wave: 0,
      gun: 0,
      cd: 0,
      hit: 0,
      lock: 0,
      streak: 0,
      combo: 0,
      kills: 0,
      score: 0,
      enemies: [],
      bombs: [],
      missiles: [],
      drops: [],
      power: kit === 0 ? 1.25 : 1,
      salvo: 1,
      over: false,
      boss: null,
      intermission: false,
    });
    this.max = this.hp;
  }
  get reload() {
    return this.kit === 2 ? 2.5 : 5;
  }
  get progress() {
    return clamp((this.d - this.startD) / 1700);
  }
  get target() {
    return this.enemies
      .filter(
        (e) =>
          e.hp > 0 &&
          e.z < 64 &&
          Math.abs(this.x - e.x) < (e.type === 3 ? 2.5 : 1.9),
      )
      .sort((a, b) => a.z - b.z)[0];
  }
  upgrade(n) {
    if (!this.intermission) return;
    if (n === 0) this.power *= 1.45;
    if (n === 1) {
      this.max += 20;
      this.hp = Math.min(this.max, this.hp + 65);
    }
    if (n === 2) this.salvo++;
    this.stage++;
    this.levelT = 0;
    this.startD = this.d;
    this.spawn = 0;
    this.wave = 0;
    this.pack = 0;
    this.intermission = false;
    this.cd = 0;
    this.boost = 100;
    this.lock = 0;
    this.boosting = false;
  }
  enemy(type, x, z) {
    const hp = [0, 6, 13, 258][type];
    const e = {
      type,
      x,
      z,
      base: x,
      hp,
      max: hp,
      age: 0,
      flash: 0,
      shot: type === 3 ? 2 : 1.6 + this.random(),
      phase: this.random() * 6,
      enraged: false,
    };
    this.enemies.push(e);
    return e;
  }
  convoy() {
    const n = this.wave++ === 0 ? 1 : Math.floor(this.random() * 4);
    const count = 2 + (this.stage > 0 && this.random() < 0.65 ? 1 : 0);
    for (let i = 0; i < count; i++) {
      const lane = (n + i * (count === 2 ? 2 : 1)) % 4;
      const first = this.wave === 1 && i === 0;
      this.enemy(
        first ? 1 : this.random() < 0.2 + this.stage * 0.18 ? 2 : 1,
        first ? 0 : lanes[lane],
        (this.wave === 1 ? 36 : 66) + i * 10,
      );
    }
    this.spawn = 3.45 - this.stage * 0.45 + this.random() * 0.65;
  }
  hurt(amount) {
    if (this.hit > 0 || this.boosting || this.over) return;
    this.hit = 1.1;
    this.hp = Math.max(0, this.hp - amount);
    this.combo = 0;
    this.speed *= 0.77;
    this.emit("damage", { x: this.x, z: 10 });
    if (!this.hp) {
      this.over = "lost";
      this.emit("blast", { x: this.x, z: 9, type: 0 });
    }
  }
  strike(e, damage) {
    if (!e || e.hp <= 0 || this.over) return;
    e.hp -= damage;
    e.flash = 0.075;
    this.emit("metal", e);
    if (e.type === 3 && !e.enraged && e.hp < e.max / 2) {
      e.enraged = true;
      e.shot = 0.55;
      this.emit("rage", e);
    }
    if (e.hp > 0) return;
    this.kills++;
    this.combo = Math.min(this.combo + 1, 8);
    this.streak = 4.8;
    e.points = [0, 150, 350, 2500][e.type] * this.combo;
    this.score += e.points;
    this.boost = Math.min(100, this.boost + 11);
    this.emit("blast", e);
    if (e.type === 3) this.over = "won";
  }
  step(dt, input) {
    if (this.over || this.intermission) return;
    this.t += dt;
    this.levelT += dt;
    for (let key of ["cd", "hit", "gun", "streak", "lock", "spawn", "pack"])
      this[key] = Math.max(0, this[key] - dt);
    if (!this.streak) this.combo = 0;
    let b = input.boost && !this.lock && this.boost > 0;
    if (b && !this.boosting) this.emit("boost");
    this.boosting = !!b;
    this.boost = clamp(
      this.boost + dt * (b ? (this.kit === 2 ? -31 : -42) : 11),
      0,
      100,
    );
    if (!this.boost) this.lock = 1.8;
    this.speed +=
      ((b ? 340 : input.brake ? 136 : 213 + this.stage * 9) - this.speed) *
      dt *
      3.6;
    this.d += (dt * this.speed) / 3.6;
    this.v +=
      ((+!!input.right - +!!input.left) * (this.kit === 1 ? 8.9 : 10.5) -
        this.v) *
      dt *
      13;
    this.x = clamp(this.x + this.v * dt, -6.45, 6.45);
    if (this.progress < 1) {
      if (!this.spawn && this.progress < 0.94) this.convoy();
      if (!this.pack && this.levelT > 7) {
        this.drops.push({ x: lanes[Math.floor(this.random() * 4)], z: 90 });
        this.pack = 9;
      }
    } else if (this.stage === 2 && !this.boss) {
      this.boss = this.enemy(3, 0, 70);
      this.emit("boss");
    } else if (this.stage < 2) {
      this.intermission = true;
      this.enemies = [];
      this.bombs = [];
      this.missiles = [];
      this.drops = [];
      this.emit("pit");
      return;
    }
    if (this.boss && !this.spawn && this.boss.age > 4) {
      this.enemy(1, this.boss.x < 0 ? 5.4 : -5.4, 55);
      this.spawn = 4.5;
    }
    const aim = this.target;
    if (aim && !this.gun) {
      this.emit("gun", aim);
      this.strike(aim, this.power);
      this.gun = 0.105;
    }
    if (input.rocket && !this.cd && this.enemies.some((e) => e.hp > 0)) {
      this.cd = this.reload;
      const targets = this.enemies
        .filter((e) => e.hp > 0)
        .sort((a, b) => Math.abs(a.x - this.x) - Math.abs(b.x - this.x));
      for (let i = 0; i < this.salvo; i++)
        this.missiles.push({
          x: this.x + (i % 2 ? 1 : -1),
          z: 10,
          target: targets[i % targets.length],
          age: -0.12 * i,
        });
      this.emit("rocket");
    }
    for (const m of this.missiles) {
      m.age += dt;
      if (m.age < 0) continue;
      if (m.target.hp <= 0 || !this.enemies.includes(m.target))
        m.target = this.enemies.find((e) => e.hp > 0);
      if (!m.target) {
        m.done = true;
        continue;
      }
      m.z += dt * 82;
      m.x += (m.target.x - m.x) * clamp(dt * 12);
      if (m.z >= m.target.z) {
        m.done = true;
        this.emit("detonate", m.target);
        for (const e of this.enemies)
          if (Math.hypot(e.x - m.target.x, e.z - m.target.z) < 8)
            this.strike(e, 14);
      }
    }
    this.missiles = this.missiles.filter((m) => !m.done);
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      e.flash -= dt;
      e.age += dt;
      e.shot -= dt;
      const boss = e.type === 3;
      e.x =
        e.base +
        Math.sin(e.age * (boss ? (e.enraged ? 1.23 : 0.94) : 1.55) + e.phase) *
          (boss ? 4.8 : 0.68);
      if (boss)
        e.z +=
          ((e.enraged ? 19 : 24) + 3 * Math.sin(e.age * 1.6) - e.z) * dt * 1.35;
      else
        e.z -=
          dt *
            (e.z > 32
              ? 20
              : 5.1 + (e.type === 1 ? 1.3 : 0) + this.stage * 0.5) +
          (this.speed - 213) * dt * 0.105;
      if (e.z < 39 && e.z > 16 && e.shot <= 0) {
        let count = boss ? (e.enraged ? 3 : 2) : 1;
        for (let i = 0; i < count; i++) {
          const offset = i === 0 ? 0 : (this.x > 0 ? -1 : 1) * i * 3.4;
          let x = clamp(this.x + offset, -6, 6);
          if (count === 3) {
            const free = e.x < 0 ? 1 : -1;
            x = free * [-5.4, -1.8, 1.8][i];
          }
          this.bombs.push({
            x,
            source: e.x,
            z: e.z,
            age: 0,
            fuse: boss ? 1.34 : 1.55,
            radius: boss ? 1.8 : 1.45,
          });
        }
        this.emit("warning");
        e.shot = boss ? (e.enraged ? 1.75 : 2.1) : 3.8;
      }
      if (!boss && e.z < 12) {
        if (Math.abs(e.x - this.x) < 2.2) {
          if (b) {
            this.strike(e, 100);
            this.emit("ram", e);
          } else {
            this.hurt(e.type === 1 ? 14 : 22);
            this.emit("blast", e);
          }
        }
        e.gone = true;
      }
    }
    this.enemies = this.enemies.filter((e) => !e.gone && e.hp > 0);
    for (const a of this.bombs) {
      a.age += dt;
      if (a.age >= a.fuse) {
        if (Math.abs(a.x - this.x) < a.radius) this.hurt(16);
        this.emit("detonate", { x: a.x, z: 10, enemy: true });
      }
    }
    this.bombs = this.bombs.filter((a) => a.age < a.fuse);
    for (const p of this.drops) {
      p.z -= (dt * this.speed) / 5.4;
      if (p.z <= 10 && Math.abs(p.x - this.x) < 1.9) {
        this.hp = Math.min(this.max, this.hp + 25);
        this.boost = 100;
        this.score += 100;
        this.emit("repair", p);
      }
    }
    this.drops = this.drops.filter((p) => p.z > 10);
  }
}
