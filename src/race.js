import { raceLine } from "./rivals.js";
import { createFlair, fangDamage, readyLaunch, stepFlair } from "./flair.js";
import { gearbox, traction } from "./drivetrain.js";
import { tr, labelFields } from "./language.js";
import {
  install,
  rivalParts,
  rivalFire,
  activate,
  advanceSpecial,
  applyRecoil,
  guide,
  muzzle,
  stopSpecial,
  targets,
} from "./special.js";
import {
  contactPlane,
  resolveContact,
  updateHeading,
  separateObstacle,
} from "./motion.js";
import {
  createTraffic,
  stepTraffic,
  avoidTraffic,
  trafficHit,
} from "./civilian.js";
import { Vector3 as V, CatmullRomCurve3, Quaternion, Matrix4 } from "three";
export const caves = [
  [360, 556],
  [988, 1194],
  [1680, 1898],
];
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(x, b));
const lerp = (a, b, t) => a + (b - a) * t;
export const wrap = (s, n) => ((s % n) + n) % n;
const { sin, cos, abs, sign, min, max } = Math;
export const tracks = [
  [
    "레드록 패스",
    "RED ROCK",
    [
      [0, 0, 0],
      [0, 1, -118],
      [8, 4, -209],
      [105, 18, -274],
      [140, 26, -362],
      [265, 41, -410],
      [408, 34, -345],
      [400, 17, -190],
      [520, 8, -108],
      [634, -8, 45],
      [546, -16, 222],
      [360, -10, 176],
      [266, 5, 95],
      [181, 13, 200],
      [46, 7, 158],
      [0, 1, 83],
    ],
    [
      [0.245, 0.48],
      [0.69, 0.79],
    ],
  ],
  [
    "아이언 밸리",
    "IRON VALLEY",
    [
      [0, 0, 0],
      [0, 0, -180],
      [-89, 9, -292],
      [-54, 21, -420],
      [120, 29, -460],
      [208, 12, -325],
      [344, -2, -270],
      [453, 12, -378],
      [570, 21, -277],
      [553, 8, -95],
      [465, -9, 73],
      [292, -18, 155],
      [170, -9, 88],
      [45, 0, 164],
      [0, 1, 93],
    ],
    [
      [0.12, 0.27],
      [0.43, 0.66],
      [0.78, 0.89],
    ],
  ],
  [
    "스톰 리지",
    "STORM RIDGE",
    [
      [0, 0, 0],
      [0, 3, -152],
      [57, 11, -254],
      [188, 37, -330],
      [247, 55, -487],
      [401, 49, -535],
      [481, 24, -378],
      [603, 13, -270],
      [531, -5, -140],
      [365, 6, -128],
      [297, 17, -32],
      [450, 26, 92],
      [403, 10, 240],
      [209, -9, 265],
      [53, -3, 181],
      [0, 0, 83],
    ],
    [
      [0.16, 0.45],
      [0.59, 0.78],
    ],
  ],
  [
    "프리즘 빙하",
    "PRISM ICE",
    [
      [0, 0, 0],
      [0, 2, -163],
      [-57, 11, -315],
      [28, 19, -405],
      [162, 31, -341],
      [255, 55, -424],
      [436, 64, -397],
      [520, 43, -267],
      [437, 27, -131],
      [566, 9, -39],
      [604, 0, 107],
      [468, 8, 179],
      [341, 21, 87],
      [228, 10, 141],
      [101, 4, 222],
      [4, 1, 138],
    ],
    [
      [0.112, 0.257],
      [0.35, 0.54],
      [0.66, 0.86],
    ],
  ],
  [
    "에코 동굴림",
    "ECHO WOODS",
    [
      [0, 0, 0],
      [0, 3, -157],
      [88, 12, -257],
      [137, 21, -409],
      [281, 35, -466],
      [381, 26, -323],
      [307, 10, -214],
      [394, 3, -139],
      [557, 7, -216],
      [664, 18, -104],
      [611, 33, 41],
      [462, 45, 64],
      [402, 34, 203],
      [227, 18, 203],
      [135, 12, 103],
      [38, 3, 128],
    ],
    [
      [0.08, 0.265],
      [0.357, 0.59],
      [0.72, 0.895],
    ],
  ],
  [
    "아주르 코스트",
    "AZURE COAST",
    [
      [0, 0, 0],
      [0, 1, -172],
      [24, 8, -339],
      [163, 14, -452],
      [334, 4, -412],
      [499, 0, -471],
      [618, 2, -388],
      [642, 8, -235],
      [560, 17, -133],
      [620, 24, 15],
      [564, 12, 183],
      [390, 2, 204],
      [260, 0, 113],
      [127, 1, 166],
      [13, 0, 111],
    ],
    [
      [0.185, 0.26],
      [0.382, 0.457],
      [0.735, 0.827],
    ],
  ],
];
const chassis = [
  ["바이퍼 GT", "머슬카  •  드리프트 특화", 76, 12.8, 1, 270],
  ["바하 V8", "픽업  •  비포장과 충각에 강함", 70, 12.3, 0.9, 373],
  ["팬텀 RS", "스포츠카  •  가속과 최고속", 81, 14.1, 1.08, 220],
  ["에어로 X1", "포뮬러  •  포장도로와 고속 선회", 86, 15.2, 1.18, 186],
  ["더스트 잭", "버기  •  험로와 빠른 방향 전환", 73, 14.9, 1.12, 239],
  ["헬벤트 32", "핫로드  •  직선 가속과 긴 슬라이드", 83, 16.1, 0.91, 251],
  ["골리앗 6×6", "헤비 트럭  •  중장갑과 충각", 65, 10.9, 0.85, 486],
  ["스위치 RX", "랠리 해치  •  복합 노면과 급선회", 78, 13.7, 1.15, 294],
];
// Only racers get reinforced chassis. Equipment still adds its flat HP bonus.
export const kits = chassis.map(([name, info, top, accel, grip, hp]) => [
  name,
  info,
  top,
  accel,
  grip,
  hp * 1.5,
]);
// Suspension, tyres, weapon mounts and lamps are shared between the simulation and renderer.
export const builds = [
  // mass, height, dirt grip, dirt pace, response, drift, engine, default weapon, suspension travel
  [1, 1.46, 0.76, 0.86, 11, 0.437, 1, 0, 1],
  [1.42, 2.12, 1.02, 0.99, 8.7, 0.318, 0.79, 3, 1.52],
  [0.86, 1.32, 0.66, 0.803, 13, 0.395, 1.28, 2, 0.58],
  [0.71, 1.09, 0.54, 0.763, 14.7, 0.232, 1.51, 4, 0.33],
  [0.81, 1.68, 1.13, 1.01, 15.5, 0.387, 1.16, 1, 1.91],
  [1.09, 1.62, 0.68, 0.81, 9.4, 0.495, 0.91, 5, 1.22],
  [1.85, 2.73, 0.97, 0.95, 7.2, 0.254, 0.67, 6, 1.38],
  [0.96, 1.72, 1.04, 0.983, 13.8, 0.352, 1.08, 7, 0.92],
].map(
  ([mass, height, dirt, pace, steer, angle, engine, weapon, travel], i) => ({
    mass,
    height,
    dirt,
    pace,
    steer,
    angle,
    engine,
    weapon,
    travel,
    // offset, elevation, visual length
    mount: [
      [1.016, 1.21, 1.0],
      [0.67, 1.486, 1.1],
      [0.856, 0.588, 0.43],
      [0.265, 0.493, 0.68],
      [0.527, 0.827, 0.93],
      [0.518, 1.09, 0.81],
      [0.786, 1.39, 1.05],
      [0.593, 1.108, 0.59],
    ][i],
    front: [
      [0.68, 0.726],
      [0.825, 1.04],
      [0.756, 0.684],
      [0.79, 0.26],
      [0.58, 0.692],
      [0.625, 0.756],
      [0.79, 0.932],
      [0.73, 0.88],
    ][i],
    rear: [
      [0.66, 0.749],
      [0.898, 1.06],
      [0.705, 0.73],
      [0.47, 0.59],
      [0.59, 0.761],
      [0.502, 0.72],
      [0.896, 0.987],
      [0.755, 0.904],
    ][i],
    exhaust: [
      [0.67, 0.28],
      [0.626, 0.46],
      [0.16, 0.49],
      [0.118, 0.41],
      [0.324, 0.533],
      [0.432, 0.413],
      [0.634, 0.67],
      [0.56, 0.387],
    ][i],
    axle: [1.47, 1.47, 1.47, 1.619, 1.354, 1.389, 1.837, 1.317][i],
    rim: [0.444, 0.552, 0.414, 0.407, 0.535, 0.528, 0.554, 0.413][i],
    breadth: [1, 1.072, 1.015, 1.018, 0.923, 0.958, 1.13, 0.902][i],
    width: [0.973, 0.945, 0.973, 1.028, 1.025, 0.951, 0.97, 0.906][i],
  }),
);
export const arsenal = [
  {
    name: "머신건",
    kind: "gun",
    interval: 0.093,
    heat: 0.091,
    speed: 203,
    power: 6,
    range: 150,
  },
  {
    name: "화염방사기",
    kind: "flame",
    interval: 0.074,
    heat: 0.061,
    speed: 74,
    power: 11,
    range: 15,
  },
  {
    name: "레이저포",
    kind: "laser",
    interval: 0.92,
    heat: 0.51,
    speed: 1300,
    power: 37,
    range: 130,
  },
  {
    name: "샷건",
    kind: "scatter",
    interval: 0.79,
    heat: 0.395,
    speed: 178,
    power: 5,
    range: 34,
  },
  {
    name: "레일건",
    kind: "rail",
    capacity: 2,
    spacing: 0.16,
    interval: 1.52,
    heat: 0.63,
    speed: 1600,
    power: 51,
    range: 168,
  },
  {
    name: "쌍열포",
    kind: "twin",
    interval: 0.285,
    heat: 0.158,
    speed: 159,
    power: 11,
    range: 105,
  },
  {
    name: "고폭포",
    kind: "shell",
    rounds: 3,
    spacing: 0.2,
    interval: 1.83,
    heat: 0.61,
    speed: 77,
    power: 48,
    range: 83,
  },
  {
    name: "펄스포",
    kind: "pulse",
    rounds: 3,
    spacing: 0.12,
    interval: 1.15,
    heat: 0.397,
    speed: 119,
    power: 19,
    range: 72,
  },
];
const railSpec = arsenal.find((w) => w.kind === "rail");
export const rocketCapacity = 3;
export const rocketReload = 5.5;
// One serial magazine. Another press spends a charge without restarting
// the round already in the loader. Preserve fractional time on boundaries.
export function rechargeRockets(c, dt) {
  if (!c.rocket) return;
  c.rocket -= dt;
  if (c.id) {
    c.rocket = Math.max(0, c.rocket);
    return;
  }
  while (c.rocket <= 1e-9) {
    if (++c.rockets >= rocketCapacity) {
      c.rocket = 0;
      break;
    }
    c.rocket += rocketReload;
  }
}
export const missile = { kind: "rocket", speed: 107, power: 56, range: 153 };
labelFields(tracks, [0]);
labelFields(kits, [0, 1]);
labelFields(arsenal, ["name"]);
export const paint = [
  0x243447, 0xe74718, 0xfbb416, 0x167ccc, 0x28b090, 0xe5e7d7, 0xae274b,
  0x7841b0,
];
const names = ["YOU", "KNOX", "RAVEN", "AXEL", "NOVA", "COBRA", "VICE", "JUNO"];
export const time = (t) =>
  Number.isFinite(t) && t > 0
    ? Math.floor(Math.round(t * 100) / 6000) +
      ":" +
      ((Math.round(t * 100) % 6000) / 100).toFixed(2).padStart(5, "0")
    : "--:--.--";
const up = new V(0, 1, 0);
import { stuntPath, stuntFrame, stuntDrive, launch } from "./stunts.js";
import { easing, runOut, skyDrive, skyFrames } from "./skyway.js";
export class Circuit {
  constructor(id, groundOnly = false) {
    this.id = id;
    const line = new CatmullRomCurve3(
      tracks[id][2].map((p) => new V(...p)),
      true,
    );
    line.arcLengthDivisions = 4096;
    const pts = line.getSpacedPoints(Math.round(line.getLength()));
    this.stunt = stuntPath(id, pts);
    const n = (this.length = pts.length - 1);
    const sample = (s) => pts[wrap(s, n)];
    const tangent = (s) =>
      new V().subVectors(sample(s + 2), sample(s - 2)).normalize();
    this.frames = pts.slice(0, n).map((p, i) => {
      const f = tangent(i),
        r = f.clone().cross(up).normalize();
      let k =
        tangent(i + 6)
          .sub(tangent(i - 6))
          .dot(r) / 12;
      const feature = stuntFrame(this.stunt, i, f, r);
      if (feature.loop) k = 0;
      const dirt =
        !feature.deck &&
        !feature.ramp &&
        tracks[id][3].some(([a, b]) => i / n > a && i / n < b);
      // Temporary barriers taper across the shoulder. Signed metres taken
      // from the right (+) or left (-) side of the course.
      const workStart = [1092, 624, 852, 534, 1410, 1770][id],
        meters = i - workStart;
      const taper = clamp(Math.min(meters, 187 - meters) / 49);
      const works =
        (id === 1 ? -1 : 1) * 3.46 * taper * taper * (3 - 2 * taper);
      // Signed change to each verge in metres. Keep the grid and work zones clear.
      const t = i / n;
      const open = clamp((min(i, n - i) - 64) / 64) * (1 - taper);
      const widthDelta =
        open *
        clamp(
          1.78 * cos(2 * Math.PI * (3 * t + id * 0.21 - 0.31)) +
            0.53 * sin(2 * Math.PI * 7 * t) -
            clamp(abs(k) * 37) * 0.62,
          -1.87,
          1.64,
        );
      const bank = clamp(-k * 8, -0.145, 0.145);
      if (!feature.loop) r.y = bank;
      r.normalize();
      const u = r.clone().cross(f).normalize();
      return {
        p,
        r,
        u,
        f,
        k,
        dirt,
        ...feature,
        traction: id === 3 ? (dirt ? 0.81 : 0.93) : 1,
        cave: id === 4 && caves.some(([a, b]) => i >= a && i < b),
        works,
        widthDelta,
        q: new Quaternion()
          .setFromRotationMatrix(
            new Matrix4().makeBasis(r, u, f.clone().negate()),
          )
          .normalize(),
      };
    });
    if (!groundOnly) {
      // Scenery, traffic and the baked maps keep the metres of the ground
      // circuit. The race lap adds the suspended course to it.
      this.ground = new Circuit(id, true);
      this.sky = skyFrames(id, this.frames);
      const { leave, join } = this.sky;
      this.ground.bypass = [leave, join];
      this.frames = [
        ...this.frames.slice(0, leave),
        ...this.sky.frames,
        ...this.frames.slice(join),
      ];
      this.length = this.frames.length;
    }
    // Choose separated curvature maxima, shared by signs, racing line and AI braking.
    this.turns = [];
    for (let j = 0; j < this.length; j++) {
      const k = this.frames[j].k;
      if (abs(k) < 0.0085) continue;
      if (
        [-30, -19, -8, -1, 1, 8, 19, 30].every(
          (d) => abs(this.at(j + d).k) <= abs(k),
        ) &&
        !this.turns.some((turn) => j - turn.s < 68)
      )
        this.turns.push({
          s: j,
          dir: sign(k),
          curve: abs(k),
          dirt: this.at(j).dirt,
        });
    }
  }
  at(s) {
    return this.frames[wrap(Math.floor(s), this.length)];
  }
  // Station on the ground circuit, or null up on the suspended course.
  groundAt(s) {
    if (!this.sky) return wrap(s, this.length);
    const m = wrap(s, this.length);
    const { start, end, leave, join } = this.sky;
    return m < start ? m : m < end ? null : m - end + join;
  }
  // Race distance of a ground station. The bypassed road has none.
  raceAt(g) {
    if (!this.sky) return g;
    const { end, leave, join } = this.sky;
    return g < leave ? g : g < join ? null : g - join + end;
  }
  // Only the static road cross-section stretches. Vehicles and shots use world metres.
  roadside(s, x = 0, h = 0) {
    const a = this.at(s).widthDelta,
      b = this.at(s + 1).widthDelta;
    return this.point(
      s,
      x + clamp(x / 9.3, -1, 1) * (a + (b - a) * (s - Math.floor(s))),
      h,
    );
  }
  point(s, x = 0, h = 0) {
    const a = this.at(s),
      b = this.at(s + 1);
    const fraction = s - Math.floor(s);
    // Interpolate the offset as well as the centreline. Sampling a single
    // bank frame made the camera and wheels step sideways every metre.
    return a.p
      .clone()
      .lerp(b.p, fraction)
      .addScaledVector(a.r, x * (1 - fraction))
      .addScaledVector(b.r, x * fraction)
      .addScaledVector(a.u, h * (1 - fraction))
      .addScaledVector(b.u, h * fraction);
  }
}
function levelStation(course, s) {
  while (
    ["gap", "ramp", "loop", "roll", "booster"].some((k) => course.at(s)[k])
  )
    s -= 13;
  return s;
}
function driver(i, kit, random) {
  const [, , top, accel, grip, maxHP] = kits[kit];
  const x = i % 2 ? -2.35 : 2.35;
  return {
    id: i,
    name: names[i],
    kit,
    top,
    accel,
    grip,
    maxHP,
    mass: builds[kit].mass,
    height: builds[kit].height,
    halfWidth: 1.06 * builds[kit].breadth,
    item: i ? null : "shield",
    guard: 0,
    shield: 0,
    jam: 0,
    deflect: 0,
    slide: 0,
    tail: 0,
    tailRate: 0,
    scrub: 0,
    throttle: 0,
    charge: 0,
    kick: 0,
    wreckBoost: 0,
    gear: 1,
    rev: 0.115,
    upswing: false,
    brakePressure: 0,
    shift: 0,
    hitSide: 0,
    hitForce: 0,
    air: 0,
    flight: null,
    impactTime: 0,
    inLoop: false,
    launcher: 0,
    spinAir: 0,
    act: null,
    pastCrest: false,
    landingLoad: 0,
    wounds: {},
    burn: 0,
    weapon: builds[kit].weapon,
    pickupWeapon: null,
    ignite: 0,
    incendiary: null,
    smolder: 0,
    destroyed: 0,
    clean: 0,
    passes: 0,
    surge: 0,
    off: false,
    invalid: false,
    wallHits: 0,
    hp: maxHP,
    s: -3 - (7 - i) * 4.25,
    x,
    v: 0,
    side: 0,
    yaw: 0,
    steer: 0,
    lane: x,
    decision: 0,
    skill: 0.885 + random() * 0.063,
    boost: 100,
    turbo: false,
    draft: false,
    thrust: 0,
    gun: i ? 2 + random() * 5 : 0,
    rocket: 0,
    rockets: i ? 1 : rocketCapacity,
    railCells: railSpec.capacity,
    railTimer: 0,
    heat: 0,
    hot: false,
    barrel: 1,
    pulseBurst: null,
    burst: 0,
    cooldown: 0,
    dead: 0,
    ghost: 0,
    parts: [],
    damage: 0,
    braking: false,
    drift: false,
    lap: 1,
    splits: [],
    split: 0,
    finish: null,
    respawns: 0,
  };
}
export class Race {
  constructor(
    course,
    kit = 0,
    emit = () => {},
    random = Math.random,
    laps = 3,
    equipped = {},
    difficulty = 0,
  ) {
    this.difficulty = difficulty;
    this.track = course;
    this.emit = emit;
    this.random = random;
    this.laps = laps;
    this.goal = laps * course.length;
    this.t = -3.6;
    this.cars = names.map((_, i) =>
      driver(i, i === 0 ? kit : i === kit ? 0 : i, random),
    );
    this.player = this.cars[0];
    this.nextSalvo = 0;
    if (difficulty >= 2)
      for (const c of this.cars.slice(1)) {
        c.equipped = rivalParts(c.id, difficulty);
        // Use the existing CPU machine gun damage for the rotary cannon.
        const base =
          c.equipped.special === "avenger"
            ? 4
            : arsenal[builds[c.kit].weapon].power;
        install(c, c.equipped, base);
      }
    this.equipped = equipped;
    install(this.player, equipped, arsenal[builds[kit].weapon].power);
    const bonusHP = this.player.maxHP - kits[kit][5];
    this.traffic = createTraffic(this, chassis[kit][5] + bonusHP);
    this.vehicles = this.cars.concat(this.traffic);
    this.bullets = [];
    this.trails = [];
    this.results = [];
    this.notice = "";
    this.toast = 0;
    this.contacts = new Map();
    this.passedLap = new Uint8Array(this.cars.length);
    this.tow = null;
    this.chain = 0;
    this.chainUntil = 0;
    this.bestChain = 0;
    this.flair = createFlair(course.id * 11 + kit * 5 + difficulty);
    this.pads = Array.from({ length: 8 }, (_, i) =>
      [-1, 1].map((side, j) => ({
        s: Math.round(course.length * (0.067 + i * 0.12)),
        x:
          side * (i % 2 ? 4.7 : 3.1) -
          course.at(Math.round(course.length * (0.067 + i * 0.12))).works * 0.5,
        type: ["shield", "repair", "emp"][(i + j + course.id) % 3],
        ready: 0,
      })),
    ).flat();
    // Pads sit on level road: before a jump, and clear of the acrobatics.
    for (const pad of this.pads) pad.s = levelStation(course, pad.s);
    // Separate lines from utility pickups. Each driver can take a crate once per lap.
    for (let i = 0; i < 3; i++) {
      this.pads.push({
        s: levelStation(course, Math.round(course.length * (0.104 + i * 0.36))),
        x: [0, -3, 3][i],
        type: "weapon",
        weapon: i + course.id * 3,
        taken: Array(8).fill(0),
      });
    }
  }
  crate(c, pad, lap = c.lap) {
    const own = builds[c.kit].weapon;
    const index = (pad.weapon + 3 * (lap - 1)) % (arsenal.length - 1);
    return index >= own ? index + 1 : index;
  }
  switchWeapon(c) {
    if (c.dead || c.finish || c.jam) return false;
    const own = builds[c.kit].weapon;
    if (c.special?.selected) {
      stopSpecial(c);
      c.weapon = c.pickupWeapon ?? own;
    } else if (c.weapon !== own) c.weapon = own;
    else if (c.special && !c.special.cool) c.special.selected = true;
    else if (c.pickupWeapon !== null) c.weapon = c.pickupWeapon;
    else return false;
    c.pulseBurst = null;
    return true;
  }
  get speed() {
    return this.player.v * 3.6;
  }
  get order() {
    return this.cars
      .slice()
      .sort((a, b) =>
        a.finish || b.finish
          ? (a.finish ?? Infinity) - (b.finish ?? Infinity)
          : b.s - a.s,
      );
  }
  get rank() {
    return this.order.indexOf(this.player) + 1;
  }
  gap(a, b) {
    const n = this.track.length;
    return wrap(b.s - a.s + n / 2, n) - n / 2;
  }
  message(str, duration = 1.35) {
    this.notice = str;
    this.toast = duration;
  }
  pos(c, h = 0.84) {
    const p = this.track.point(c.s, c.x, h);
    p.y += c.air;
    return p;
  }
  corner(c) {
    const turn =
      this.track.turns.find((t) => t.s >= wrap(c.s - 24, this.track.length)) ||
      this.track.turns[0];
    if (!turn) return null;
    const distance = wrap(turn.s - c.s + 24, this.track.length) - 24;
    const pace = min(
      c.top,
      Math.sqrt(
        (42 *
          c.grip *
          this.track.at(turn.s).traction *
          (turn.dirt ? builds[c.kit].dirt : 1)) /
          turn.curve,
      ),
    );
    // No call to brake for a bend that the run-out carries the car through.
    const carried = runOut(this.track, c.s + distance) > 0.5;
    const speed = carried ? max(pace, c.v) : pace;
    const brakeDist =
      max(
        0,
        (c.v ** 2 - speed ** 2) /
          (61 *
            c.grip *
            this.track.at(c.s).traction *
            (this.track.at(c.s).dirt ? 0.8 : 1)),
      ) +
      c.v * 0.21;
    return {
      ...turn,
      pace,
      distance,
      speed,
      brakeDist: c.v > speed + 2 ? brakeDist : 0,
      brake: distance > -5 && c.v > speed + 2 && distance < brakeDist,
    };
  }
  tryItem(c) {
    if (!c.item || c.dead || c.finish || this.t < 0 || c.ghost || c.jam)
      return false;
    const type = c.item;
    if (type === "shield") {
      if (c.shield > 0) return false;
      c.shield = 62;
      c.guard = 5;
    } else if (type === "repair") {
      if (c.hp >= c.maxHP && !c.heat) return false;
      c.hp = min(c.maxHP, c.hp + 42);
      c.heat = 0;
      c.hot = false;
      c.burn = c.ignite = c.smolder = 0;
      c.incendiary = null;
    } else {
      for (const rival of this.vehicles) {
        if (
          rival === c ||
          rival.dead ||
          rival.finish ||
          rival.ghost ||
          this.pos(rival).distanceToSquared(this.pos(c)) > 22 ** 2
        )
          continue;
        if (rival.shield) this.absorb(rival, 32, c, null);
        else {
          rival.jam = 2;
          rival.v *= 0.82;
          rival.turbo = false;
          this.emit("jam", { c: rival });
        }
      }
    }
    c.item = null;
    this.emit("activate", { c, type });
    if (!c.id)
      this.message(
        {
          shield: tr("실드 전개"),
          repair: tr("긴급 수리"),
          emp: tr("EMP 방전"),
        }[type],
        0.79,
      );
    return true;
  }
  absorb(c, amount, source, impact) {
    const blocked = min(amount, c.shield);
    c.shield -= blocked;
    c.deflect = 0.26;
    if (!c.shield) c.guard = 0;
    this.emit("block", { c, source, amount: blocked, impact });
    return amount - blocked;
  }
  collect(c, before) {
    for (const pad of this.pads) {
      const pass = pad.s + this.track.length * (c.lap - 1);
      if (
        before > pass ||
        c.s < pass ||
        abs(c.x - pad.x) > 2.32 ||
        c.ghost ||
        c.dead ||
        c.finish ||
        this.t < 0
      )
        continue;
      if (pad.type === "weapon") {
        if (pad.taken[c.id] === c.lap) continue;
        pad.taken[c.id] = c.lap;
        const weapon = this.crate(c, pad);
        if (weapon === c.pickupWeapon) continue;
        c.pickupWeapon = weapon;
        if (c.id || c.weapon !== builds[c.kit].weapon) c.weapon = weapon;
        this.emit("pickup", { c, type: "weapon", weapon, pad });
        if (!c.id)
          this.message(
            arsenal[weapon].name +
              (c.weapon === weapon ? tr(" 장착") : tr(" 획득")),
            1.2,
          );
        continue;
      }
      if (c.item || pad.ready > this.t) continue;
      pad.ready = this.t + 1.65;
      const perfect = abs(c.x - pad.x) < 0.72;
      if (perfect) c.boost = min(100, c.boost + 10);
      c.item = pad.type;
      this.emit("pickup", { c, type: c.item, pad });
      if (!c.id)
        this.message(
          {
            shield: tr("실드 획득"),
            repair: tr("긴급 수리 획득"),
            emp: tr("EMP 획득"),
          }[c.item] + (perfect ? tr("　·　정중앙 +10 NITRO") : ""),
          1.1,
        );
    }
  }
  hit(c, amount, part, source, impact = null, kind = "contact", projectile) {
    if (c.dead || c.ghost || c.finish) return;
    if (source?.fang) amount = Math.round(amount * fangDamage);
    if (c.spec)
      return trafficHit(
        this,
        c,
        amount,
        part,
        source,
        impact,
        kind,
        projectile,
      );
    if (c.shield) amount = this.absorb(c, amount, source, impact);
    if (!amount) return false;
    // A focused burst can strip a panel before the chassis itself is in danger.
    // Only rounds that pass the shield benefit from an exposed section.
    const breach = !!impact && c.parts.includes(part);
    if (breach) amount = Math.round(amount * 1.33);
    if (kind === "flame") {
      c.ignite = 1.45;
      c.incendiary = source;
    }
    if (kind === "burn") {
      amount = min(amount, c.hp);
    }
    c.wounds[part] = (c.wounds[part] || 0) + amount;
    c.hitSide =
      part === "left"
        ? 1
        : part === "right"
          ? -1
          : (source?.x ?? 0) > c.x
            ? -1
            : 1;
    c.hitForce = clamp(amount / 30, 0.22, 1.25);
    c.hp = max(0, c.hp - amount);
    if (c.hp < c.maxHP * 0.28) c.burn = 1;
    let impactX;
    if (impact) {
      const lateral = impact.clone().sub(this.pos(c)).dot(this.track.at(c.s).r);
      impactX = lateral;
      if (abs(lateral) > 0.17) c.hitSide = -sign(lateral);
      c.side += (c.hitSide * min(5, amount * 0.125)) / c.mass;
    }
    if (c.hp === 0) c.side = 0;
    if (kind !== "burn") c.damage = 0.28;
    this.emit("hit", {
      c,
      source,
      amount,
      part,
      impact,
      impactX,
      breach,
      kind,
      pulseIndex: projectile?.pulseIndex,
      special: projectile?.special,
    });
    if (c.hp > 0 && c.wounds[part] >= 30 && !c.parts.includes(part)) {
      c.parts.push(part);
      this.emit("shed", { c, part, source });
    }
    const fraction = c.hp / c.maxHP;
    const count =
      fraction <= 0
        ? 6
        : fraction < 0.26
          ? 3
          : fraction < 0.53
            ? 2
            : fraction < 0.81
              ? 1
              : 0;
    const near = {
      rear: ["wing", "rear"],
      front: ["hood", "front"],
      left: ["front", "rear"],
      right: ["front", "rear"],
      hood: ["front", "wing"],
    };
    const order = new Set([
      part,
      ...(near[part] || []),
      "rear",
      "left",
      "right",
      "front",
      "hood",
      "wing",
    ]);
    for (const p of order) {
      if (c.parts.length >= count) break;
      if (!c.parts.includes(p)) {
        c.parts.push(p);
        this.emit("shed", { c, part: p, source });
      }
    }
    if (!c.hp) {
      if (c.special) stopSpecial(c);
      if (source && !source.spec) source.destroyed++;
      c.invalid = true;
      c.dead = 2.25;
      // Move the wreck independently of the driver's scoring/respawn distance.
      c.wreck = {
        s: c.s,
        x: c.x,
        air: c.air,
        yaw: c.yaw,
        halfWidth: c.halfWidth,
        dead: true,
        side: 0,
        roll: 0,
        lift: 0,
      };
      c.wreckBoost = 0;
      c.v *= 0.32;
      c.side = 0;
      c.turbo = false;
      c.thrust = 0;
      c.drift = false;
      c.tail = c.tailRate = c.scrub = 0;
      this.emit("wreck", { c, source, kind });
    }
  }
  // Every round starts at the live muzzle. No target search or steering.
  muzzle(c, side) {
    const frame = this.track.at(c.s);
    const [lateral, h] = builds[c.kit].mount;
    const tip = side ? c.primaryTip : null;
    const offset = tip ? tip[0] : lateral * builds[c.kit].breadth;
    const forward = tip ? -tip[2] : 2.35;
    return this.pos(c, side ? (tip?.[1] ?? h) : 1.12)
      .addScaledVector(
        frame.f,
        forward * cos(c.yaw) - side * offset * sin(c.yaw),
      )
      .addScaledVector(
        frame.r,
        side * offset * cos(c.yaw) + forward * sin(c.yaw),
      );
  }
  socket(c, n) {
    return muzzle(this, c, n);
  }
  fire(c, direction, rocket = false) {
    if (!rocket && c.special?.selected) return activate(this, c, direction);
    if (
      this.t < 0 ||
      (rocket ? (c.id ? c.rocket > 0 : !c.rockets) : c.gun > 0 || c.hot) ||
      c.dead ||
      c.ghost ||
      c.jam ||
      c.finish
    )
      return false;
    const frame = this.track.at(c.s);
    const d = direction.clone().normalize();
    if (d.dot(frame.f) < 0.42) return false;
    const weapon = rocket ? missile : arsenal[c.weapon];
    const side = rocket ? 0 : c.barrel;
    const rail = !c.id && weapon.kind === "rail";
    if (rail && !c.railCells) return false;
    if (rocket) {
      if (!c.id) c.rockets--;
      if (!c.rocket) c.rocket = rocketReload;
    } else {
      c.barrel *= -1;
      // Precharged capacitors share the heat load of the discharge.
      c.heat = clamp(c.heat + weapon.heat / (rail ? weapon.capacity : 1));
      if (c.heat >= 1) c.hot = true;
      const spread = weapon.kind === "gun" ? 0.0015 + c.heat ** 2 * 0.018 : 0;
      d.addScaledVector(frame.r, (this.random() - 0.5) * spread)
        .addScaledVector(frame.u, (this.random() - 0.5) * spread)
        .normalize();
      if (rail) {
        c.railCells--;
        if (!c.railTimer) c.railTimer = weapon.interval;
        c.gun = c.railCells ? weapon.spacing : max(weapon.spacing, c.railTimer);
      } else c.gun = weapon.interval;
    }
    // Charge heat and cooldown only once. Store the aim in track space
    // so the following rounds travel with the bend without homing.
    if (weapon.rounds) {
      c.pulseBurst = {
        weapon,
        side,
        age: 0,
        fired: 1,
        aim: d.clone().applyQuaternion(frame.q.clone().invert()),
        disrupted: new Set(),
      };
    }
    this.launch(
      c,
      weapon,
      side,
      d,
      rocket,
      weapon.rounds ? c.pulseBurst : null,
    );
    return true;
  }
  advancePulse(c, dt) {
    const burst = c.pulseBurst;
    if (!burst) return;
    if (
      c.dead ||
      c.finish ||
      c.ghost ||
      c.jam ||
      c.special?.selected ||
      arsenal[c.weapon] !== burst.weapon
    ) {
      c.pulseBurst = null;
      return;
    }
    burst.age += dt;
    while (burst.age + 1e-9 >= burst.fired * burst.weapon.spacing) {
      const d = burst.aim.clone().applyQuaternion(this.track.at(c.s).q);
      burst.fired++;
      this.launch(c, burst.weapon, burst.side, d, false, burst);
      if (burst.fired === burst.weapon.rounds) {
        c.pulseBurst = null;
        break;
      }
    }
  }
  launch(c, weapon, side, d, rocket, burst) {
    const p = this.muzzle(c, side),
      frame = this.track.at(c.s);
    const count =
      weapon.kind === "scatter" ? 11 : weapon.kind === "twin" ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const dir = d.clone();
      if (i && weapon.kind === "scatter") {
        const a = i * 2.4 + this.random() * 0.39,
          r = 0.128 * Math.sqrt(i / count);
        dir
          .addScaledVector(frame.r, cos(a) * r)
          .addScaledVector(frame.u, sin(a) * r * 0.65)
          .normalize();
      }
      const twin = weapon.kind === "twin" && i === 1;
      const point = twin ? this.muzzle(c, -side) : p.clone();
      const bullet = {
        owner: c,
        p: point,
        d: dir,
        speed: weapon.speed + c.v * 0.79,
        age: 0,
        rocket,
        side: twin ? -side : side,
        s: c.s + 2.35,
        weapon,
        kind: weapon.kind,
        travel: 0,
      };
      if (burst) {
        bullet.pulseIndex = burst.fired - 1;
        bullet.disrupted = burst.disrupted;
      }
      this.bullets.push(bullet);
      if (!i || twin) this.emit("shot", bullet);
    }
  }
  blast(b, direct) {
    this.emit("impact", b);
    if (!b.rocket && b.kind !== "shell") return;
    for (const c of this.vehicles) {
      if (c === b.owner || c === direct || c.dead || c.ghost || c.finish)
        continue;
      const dist = this.pos(c, 0.78).distanceTo(b.p);
      if (dist >= 4.6) continue;
      const amount = Math.ceil(24 * (1 - dist / 4.6));
      this.hit(
        c,
        amount,
        c.x > b.owner.x ? "left" : "right",
        b.owner,
        b.p.clone(),
        "blast",
      );
    }
  }
  projectiles(dt) {
    this.trails = this.trails.filter((t) => (t.age += dt) < t.life);
    for (const b of this.bullets) {
      b.age += dt;
      if (b.target) guide(this, b, dt);
      // Substep precise beams as well as pellets to avoid tunnelling through a car.
      const beam = b.kind === "laser" || b.kind === "rail";
      const from = b.p.clone();
      const distance = beam
        ? b.weapon.range
        : Math.min(
            dt * b.speed,
            (b.weapon.range - b.travel) *
              (b.kind === "flame" ? b.speed / b.weapon.speed : 1),
          );
      const steps = Math.ceil(distance / 1.7);
      for (let j = 0; j < steps && !b.spent; j++)
        this.sweep(b, distance / steps);
      b.travel +=
        distance * (b.kind === "flame" ? b.weapon.speed / b.speed : 1);
      if (
        (beam ||
          b.kind === "gun" ||
          b.kind === "scatter" ||
          b.kind === "twin" ||
          b.kind === "pulse") &&
        this.trails.length < 200
      )
        this.trails.push({
          from,
          to: b.p,
          age: 0,
          socket: b.socket,
          life:
            b.special === "prism"
              ? 0.118
              : beam
                ? 0.218
                : b.kind === "scatter"
                  ? 0.058
                  : 0.074,
          kind: b.kind,
          player: !b.owner.id,
          owner: b.owner,
          side: b.side,
        });
      if (!b.spent && b.travel >= b.weapon.range - 0.001) {
        b.spent = true;
        if (b.rocket || b.kind === "shell") this.blast(b);
      }
    }
    this.bullets = this.bullets.filter((b) => !b.spent);
  }
  // Simulate only the centreline, without spending ammo, moving any car or
  // changing the firing direction. The same world sweep resolves real shots.
  sight(direction, rocket = false) {
    const c = this.player,
      special = !rocket && c.special?.selected,
      weapon = rocket
        ? missile
        : special
          ? c.special.weapon
          : arsenal[c.weapon];
    if (special && c.special.spec.id !== "avenger")
      return targets(this, c)[0] || null;
    if (
      c.dead ||
      c.finish ||
      c.ghost ||
      c.jam ||
      this.t < 0 ||
      direction.dot(this.track.at(c.s).f) < 0.42
    )
      return null;
    const originSide = rocket ? 0 : c.barrel;
    const candidates = this.vehicles.filter(
      (other) =>
        other !== c &&
        !other.dead &&
        !other.finish &&
        !other.ghost &&
        this.gap(c, other) > 0 &&
        this.gap(c, other) < weapon.range + 6,
    );
    if (!candidates.length) return null;
    for (const side of weapon.kind === "twin"
      ? [originSide, -originSide]
      : [originSide]) {
      const b = {
        p: special ? muzzle(this, c, 0) : this.muzzle(c, side),
        s: c.s + 2.35,
        d: direction.clone().normalize(),
        owner: c,
        travel: 0,
        kind: weapon.kind,
        probe: candidates,
        speed: weapon.speed + c.v * 0.79,
      };
      const factor = weapon.kind === "flame" ? weapon.speed / b.speed : 1;
      for (let a = 0; a < weapon.range && !b.spent; a += 1.55 * factor) {
        b.travel = a;
        const target = this.sweep(
          b,
          Math.min(1.55, (weapon.range - a) / factor),
        );
        if (target) return target;
      }
    }
    return null;
  }
  sweep(b, distance) {
    const before = b.p;
    b.p = before.clone().addScaledVector(b.d, distance);
    const road = this.track.at(b.s);
    b.s += distance * b.d.dot(road.f);
    const local = b.p.clone().sub(this.track.point(b.s));
    const y = local.dot(road.u);
    if (
      y < 0.02 ||
      (abs(local.dot(road.r) + road.works * 0.5) >
        9.3 + road.widthDelta - abs(road.works) * 0.5 &&
        y < 0.9)
    ) {
      if (!b.probe) this.blast(b);
      b.spent = true;
      return;
    }
    for (const c of b.probe || this.vehicles) {
      if (b.pierced?.has(c) || c === b.owner || c.dead || c.finish || c.ghost)
        continue;
      const eta =
        b.probe && b.kind !== "rail" && b.kind !== "laser"
          ? b.travel / (b.kind === "flame" ? arsenal[1].speed : b.speed)
          : 0;
      const s = c.s + eta * c.v;
      const ds = s - b.s;
      const length = this.track.length;
      if (abs(ds - Math.round(ds / length) * length) > 9) continue;
      const frame = this.track.at(s),
        center = this.track.point(s, c.x + eta * c.side, (c.height + 0.08) / 2);
      center.y += c.air;
      if (b.p.distanceToSquared(center) > (c.spec ? 80 : 20)) continue;
      const delta = b.p.clone().sub(center),
        start = before.clone().sub(center);
      const right = frame.r
        .clone()
        .multiplyScalar(cos(c.yaw))
        .addScaledVector(frame.f, -sin(c.yaw));
      const forward = frame.f
        .clone()
        .multiplyScalar(cos(c.yaw))
        .addScaledVector(frame.r, sin(c.yaw));
      let lo = 0,
        hi = 1,
        part = "rear";
      const plume = b.kind === "flame" ? Math.min(0.79, b.travel * 0.054) : 0;
      for (const [axis, w, minus, plus] of [
        [forward, c.halfLength ?? 2.28, "rear", "front"],
        [right, c.halfWidth + plume, "left", "right"],
        [frame.u, (c.height - 0.08) / 2 + plume * 0.55, "rear", "hood"],
      ]) {
        const x = start.dot(axis),
          v = delta.dot(axis) - x;
        if (abs(v) < 1e-8) {
          if (abs(x) > w) hi = -1;
          continue;
        }
        const t0 = (-w - x) / v,
          t1 = (w - x) / v;
        if (min(t0, t1) > lo) {
          lo = min(t0, t1);
          part = v > 0 ? minus : plus;
        }
        hi = min(hi, max(t0, t1));
      }
      if (lo <= hi) {
        if (b.probe) return c;
        b.p.lerp(before, 1 - lo);
        b.spent = true;
        const guarded = c.shield > 0;
        this.hit(
          c,
          b.owner.id && b.kind === "gun" && !b.special ? 4 : b.weapon.power,
          part,
          b.owner,
          b.p.clone(),
          b.kind,
          b,
        );
        // Hits deal independent armour damage, but apply just one EMP
        // and speed loss per vehicle in the same burst.
        if (!guarded && b.kind === "pulse" && !b.disrupted?.has(c)) {
          b.disrupted?.add(c);
          c.jam = Math.max(c.jam, 0.74);
          c.v *= 0.943;
          this.emit("jam", { c });
        }
        if (b.kind === "rail" && !guarded) {
          (b.pierced ??= new Set()).add(c);
          if (b.pierced.size < 3) {
            b.spent = false;
            b.p = before.clone().addScaledVector(b.d, distance);
          }
        }
        if (b.rocket || b.kind === "shell") this.blast(b, c);
        if (!guarded)
          c.v *= b.rocket ? 0.916 : b.kind === "laser" ? 0.966 : 0.998;
        break;
      }
    }
  }
  rivalAttack(c, lead, gap, dt) {
    const level = this.difficulty,
      advanced = level >= 2;
    const spread = 1 - level * 0.17;
    const special = c.special && rivalFire(this, c, lead, gap, dt);
    if (
      !special &&
      lead &&
      gap < 67 &&
      !c.gun &&
      gap > 5 &&
      abs(lead.x - c.x) < 3.8
    ) {
      // Do not spend a burst out of range. Check before rolling for a
      // rocket so holding a short-range weapon cannot reroll every tick.
      if (
        advanced &&
        (c.hot || c.jam || c.ghost || gap > arsenal[c.weapon].range + 1.7)
      )
        return;
      const heavyShot =
        advanced &&
        this.t > 16 &&
        gap > 11 &&
        gap < 37 &&
        !c.rocket &&
        !lead.shield &&
        !c.burst &&
        this.random() < (level === 3 ? 0.45 : 0.29);
      const weapon = heavyShot ? missile : arsenal[c.weapon];

      const flight = advanced
        ? (gap - 2.35) / max(42, weapon.speed + 0.79 * c.v - lead.v)
        : gap / (188 + c.v * 0.7 - lead.v);
      const aim = this.track.point(
        lead.s + lead.v * flight,
        lead.x +
          lead.side * flight +
          (this.random() - 0.5) * (0.8 + gap * 0.076) * spread,
        (advanced ? lead.height * 0.54 + lead.air : 0.74) +
          (this.random() - 0.5) * 0.82 * spread,
      );
      if (!c.burst) c.burst = 3 + Math.floor(this.random() * 4);
      const heavy = advanced
        ? heavyShot
        : this.t > 16 &&
          gap < 33 &&
          gap > 9 &&
          !c.rocket &&
          this.random() < 0.026;
      if (heavy) {
        if (this.fire(c, aim.sub(this.muzzle(c, 0)), true) || !advanced)
          c.rocket = 13;
      } else this.fire(c, aim.sub(this.muzzle(c, c.barrel)));
      if (!--c.burst) c.gun = (3.25 + this.random() * 4.9) * (1 - level * 0.12);
    }
  }
  brain(c, dt) {
    const level = this.difficulty;
    const advanced = level >= 2;
    let rear = 100;
    const frame = this.track.at(c.s);
    let lead = null,
      gap = 100;
    for (const a of this.cars) {
      if (a === c || a.dead || a.ghost || a.finish) continue;
      const d = this.gap(c, a);
      if (advanced && d < 0 && -d < rear && abs(a.x - c.x) < 5) rear = -d;
      if (d > 2 && d < gap && abs(a.x - c.x) < 4.5) {
        gap = d;
        lead = a;
      }
    }
    if (
      c.item &&
      ((c.item === "repair" && c.hp < c.maxHP * 0.72) ||
        (c.item === "shield" && (c.damage || c.hp < c.maxHP * 0.61)) ||
        (c.item === "emp" && (gap < 18 || rear < 16)) ||
        (advanced && c.item === "shield" && rear < 24 && this.t > 4) ||
        (advanced &&
          c.item === "repair" &&
          (c.burn || c.ignite || c.maxHP - c.hp >= 42)))
    )
      this.tryItem(c);
    if (!advanced) c.decision -= dt;
    if (!advanced && c.decision <= 0) {
      c.decision = (0.55 + this.random() * 0.62) * (1 - level * 0.15);
      const corner = this.track.at(c.s + 35).k;
      let lane =
        clamp(corner * 310, -4.8, 4.8) +
        sin(c.id * 4 + c.s * 0.011) * (2.7 - level * 0.34);
      if (lead && gap < 21 + level * 2)
        lane = lead.x + (lead.x > 0 ? -1 : 1) * (2.5 + this.random() * 1.7);
      const pad =
        !c.item &&
        this.pads.find(
          (p) =>
            p.type !== "weapon" &&
            p.ready <= this.t &&
            wrap(p.s - c.s, this.track.length) < 51 &&
            abs(p.x - c.x) < 5,
        );
      c.lane = pad && gap > 14 ? pad.x : clamp(lane, -6.6, 6.6);
    }
    this.rivalAttack(c, lead, gap, dt);
    if (advanced) return raceLine(this, c, frame, builds[c.kit], lead, gap, dt);
    const curve = max(
      abs(frame.k),
      abs(this.track.at(c.s + 24).k),
      abs(this.track.at(c.s + 50).k) * 0.85,
    );
    const chase = clamp((min(this.goal, this.player.s) - c.s) / 98, -1, 1);
    const pace =
      c.skill + 0.065 + chase * 0.11 + level * (0.027 - 0.02 * chase);
    const turn = this.corner(c);
    const limit =
      turn && turn.distance < 145
        ? Math.sqrt(turn.speed ** 2 + max(0, turn.distance - 18) * 46)
        : c.top;
    const goal =
      min(
        limit,
        min(
          c.top,
          Math.sqrt(
            ((frame.dirt ? 32 : 45) * frame.traction) / max(curve, 0.0001),
          ),
        ) * (frame.dirt ? 0.91 : 1),
      ) * pace;
    const laneAhead = this.track.at(c.s + 28);
    const steer = clamp(
      (clamp(
        avoidTraffic(this, c, c.lane),
        -6.6 - laneAhead.widthDelta - min(0, laneAhead.works),
        6.6 + laneAhead.widthDelta - max(0, laneAhead.works),
      ) -
        c.x) *
        0.21 -
        c.side * 0.04 +
        (frame.k * c.v * c.v) / (49 * c.grip * (frame.dirt ? 0.78 : 1)),
      -1,
      1,
    );
    return {
      chase,
      gas: frame.sky || c.v < goal + 1,
      brake: !frame.sky && c.v > goal + 4,
      steer,
      boost:
        curve < 0.007 &&
        !turn?.brake &&
        !frame.sky &&
        this.t > 3 + c.id * 0.65 &&
        c.boost > (c.turbo ? 5 : chase > 0.2 ? 30 : 68 - level * 11) &&
        (!frame.dirt || chase > 0.45),
    };
  }
  // Run out on the real circuit, preserving the interpolated finish time.
  // Use a separate driving state so no fourth lap, boost or hit can be scored.
  coast(c, dt) {
    const track = this.track,
      frame = track.at(c.s);
    const age = (c.runout += dt);
    c.turbo = c.drift = c.draft = false;
    c.thrust *= Math.exp(-dt * 5);
    c.damage = max(0, c.damage - dt);
    c.tail *= Math.exp(-dt * 4.8);
    c.scrub *= Math.exp(-dt * 6);
    c.ignite = max(0, c.ignite - dt);
    c.guard = max(0, c.guard - dt);
    if (!c.guard) c.shield = 0;
    // Lift first, then shed speed under braking. A slow finish still rolls ahead.
    const bend = max(abs(frame.k), abs(track.at(c.s + max(10, c.v * 0.82)).k));
    const target = min(36, Math.sqrt(28 / max(0.001, bend)));
    const lift = clamp((age - 0.26) / 0.94);
    c.braking = lift > 0.28 && c.v > target + 5;
    c.v += dt * clamp((target - c.v) * 0.85, -(1.8 + 13 * lift), 6);
    c.throttle += ((c.v < target ? 0.46 : 0.09) - c.throttle) * min(1, dt * 5);
    const lane = clamp(c.finishLane, -4.45, 4.45);
    c.side += dt * (8 * (lane - c.x) - 5.6 * c.side);
    const bound = 8 + frame.widthDelta - c.halfWidth + 0.98;
    c.x = clamp(c.x + c.side * dt, -bound, bound);
    c.yaw +=
      (Math.atan2(c.side, max(c.v, 12)) + c.tail - c.yaw) * min(1, dt * 9);
    c.steer +=
      (clamp(frame.k * 27 + c.side * 0.053, -1, 1) - c.steer) * min(1, dt * 6);
    c.s += (dt * c.v * cos(c.yaw * 0.8)) / clamp(1 - frame.k * c.x, 0.8, 1.2);
  }
  advance(c, dt, input) {
    if (c.pulseBurst) this.advancePulse(c, dt);
    if (c.finish) {
      if (c.runout < 10 && !this.settling) this.coast(c, dt);
      return;
    }
    const track = this.track,
      frame = track.at(c.s);
    c.damage = max(0, c.damage - dt);
    if (c.special) advanceSpecial(this, c, dt);
    if (c.dead) {
      c.dead = max(0, c.dead - dt);
      c.v *= Math.exp(-dt * 2);
      if (c.dead && c.wreck) {
        const w = c.wreck;
        const h = clamp((2.25 - c.dead) / 1.18);
        const bounce = abs(sin(h * Math.PI * 1.95)) * (1 - h) * 2.32;
        w.x += c.hitSide * 1.5 * (h - w.roll) + dt * w.side;
        w.side *= Math.exp(-dt * 4.5);
        w.roll = h;
        w.yaw = c.yaw - h * 2.63 * c.hitSide;
        w.lift = h * c.height + bounce;
        w.air = c.air + bounce;
      }
      if (!c.dead) {
        c.wreck = null;
        c.respawns++;
        c.heat = 0;
        c.railCells = railSpec.capacity;
        c.railTimer = 0;
        c.hot = false;
        c.hp = c.maxHP;
        c.brakePressure = c.throttle = 0;
        c.rev = 0.115;
        c.gear = 1;
        c.parts = [];
        c.wounds = {};
        c.incendiary = null;
        c.ignite = c.smolder = 0;
        c.surge =
          c.burn =
          c.jam =
          c.kick =
          c.slide =
          c.charge =
          c.shield =
          c.guard =
            0;
        c.item = "shield";
        c.pickupWeapon = null;
        c.weapon = builds[c.kit].weapon;
        c.ghost = 2.7;
        c.gun = 1;
        c.v = 24;
        if (c.flight) {
          c.s = c.flight.lip - 54;
          c.air = 0;
          c.flight = null;
          c.v = 36;
        }
        c.spinAir = 0;
        c.x = clamp(c.x, -5, 5);
        c.tail = c.tailRate = c.scrub = c.yaw = c.side = c.steer = 0;
        this.placeRecovery(c);
        this.emit("respawn", { c });
      }
      return;
    }
    if (c.ignite > 0) {
      c.ignite = max(0, c.ignite - dt);
      c.smolder += dt;
      if (c.smolder >= 0.31) {
        c.smolder -= 0.31;
        this.hit(c, 2, "hood", c.incendiary, null, "burn");
        if (c.dead) return;
      }
      if (!c.ignite) c.smolder = 0;
    }
    for (const key of [
      "guard",
      "deflect",
      "jam",
      "kick",
      "shift",
      "surge",
      "wreckBoost",
    ])
      c[key] = max(0, c[key] - dt);
    if (!c.guard) c.shield = 0;
    c.ghost = max(0, c.ghost - dt);
    c.gun = c.gun <= dt + 1e-9 ? 0 : c.gun - dt;

    c.cooldown = max(0, c.cooldown - dt);
    rechargeRockets(c, dt);
    if (c.railTimer) {
      c.railTimer -= dt;
      while (c.railTimer <= 1e-9) {
        if (++c.railCells >= railSpec.capacity) {
          c.railTimer = 0;
          break;
        }
        c.railTimer += railSpec.interval;
      }
    }
    c.heat = max(0, c.heat - dt * (c.hot ? 0.48 : 0.27));
    if (c.heat < 0.14) c.hot = false;
    const ease = runOut(track, c.s);
    let control = c.id ? this.brain(c, dt) : input;
    if (c.id && ease > 0.5) control = { ...control, brake: false, gas: true };
    if (c.flight) applyRecoil(c, dt);
    if (stuntDrive(this, c, dt, control)) return;
    const lift = skyDrive(this, c, dt, control);
    if (lift === true) return;
    const steer = control.steer ?? +!!control.right - +!!control.left;
    const dirt = frame.dirt;
    const grip =
      c.grip *
      frame.traction *
      (dirt ? builds[c.kit].dirt : 1) *
      (c.off ? 0.76 : 1);
    const steering = clamp(steer, -1, 1);
    // Take up the steering quickly on direction changes. Keep the chassis'
    // own response once loaded, especially during a sustained slide.
    const reversing = steering * c.steer < 0;
    const neutral = abs(steering) < 0.02;
    const load = clamp((abs(frame.k) * c.v * c.v) / 50);
    let response = builds[c.kit].steer * (1.1 + 0.19 * load);
    if (neutral) response = control.touch ? 40 : 25;
    else if (reversing) response = control.touch ? 46 : 29;
    response *= c.steeringResponse ?? 1;
    c.steer += (steering - c.steer) * -Math.expm1(-dt * response);
    c.throttle +=
      (+!!(control.gas && !control.brake) - c.throttle) * -Math.expm1(-dt * 15);
    c.brakePressure +=
      (+!!control.brake - c.brakePressure) * -Math.expm1(-dt * 26);
    const shift = gearbox(c, dt);
    if (shift) this.emit("shift", { c, up: shift > 0 });
    const sliding = c.drift;
    c.braking = !!control.brake;
    // Braking by itself never pulls the handbrake. Allow a short countersteer
    // while the rear is still out, instead of toggling sides as the keys cross.
    c.drift =
      !!control.drift &&
      c.v > (sliding ? 19 : 23) &&
      !c.off &&
      (abs(c.steer) > 0.32 || (sliding && abs(c.tail) > 0.105));
    if (c.drift) {
      c.charge = min(
        1,
        c.charge + dt * (c.kit === 0 ? 1.34 : 1) * clamp(abs(c.tail) * 4.6),
      );
    } else {
      if (
        sliding &&
        !control.drift &&
        c.charge > 0.52 &&
        !c.jam &&
        !c.off &&
        c.v > 21
      ) {
        c.kick = 0.42 + c.charge * 0.53;
        c.boost = min(100, c.boost + 9);
        this.emit("kick", { c });
      }
      c.charge = 0;
    }
    const draft = this.cars.some(
      (a) =>
        a !== c &&
        !a.dead &&
        !a.finish &&
        abs(c.x - a.x) < 1.9 &&
        this.gap(c, a) > 4 &&
        this.gap(c, a) < 25,
    );
    c.draft = draft;
    const freeBoost = c.kick > 0 || c.wreckBoost > 0;
    const boost =
      !c.jam &&
      (freeBoost ||
        (!!control.boost && (!c.id || this.difficulty >= 2 || c.boost > 0))) &&
      (c.v > 9 || c.wreckBoost > 0) &&
      !c.braking;
    if (boost && !c.turbo) this.emit("boost", { c });
    c.turbo = boost;
    c.boost = clamp(
      c.boost +
        dt * (boost ? (freeBoost ? 0 : -32) : c.drift ? 14 : draft ? 11 : 2.2),
      0,
      100,
    );
    // Emptying the reserve eases down to sustained thrust, without firing a new boost.
    const output = boost
      ? freeBoost
        ? 1
        : 0.66 + 0.34 * clamp(c.boost / 15)
      : 0;
    c.thrust += (output - c.thrust) * min(1, dt * (boost ? 14 : 9));
    const pace = 1 + Math.max(0, control.chase || 0) * 0.065;
    const surge = c.surge > 0 && control.boost;
    const top =
      pace * c.top * (dirt ? builds[c.kit].pace : 1) +
      (draft ? 4.5 : 0) +
      (boost ? (surge ? 23 : 19) * c.thrust * (c.boostScale || 1) : 0) +
      lift;
    const accel = c.braking
      ? -34 * grip * (0.82 + 0.18 * c.brakePressure)
      : boost
        ? freeBoost
          ? 31
          : (surge ? 27 : 22) * output * (c.boostScale || 1)
        : control.gas
          ? c.accel * traction(c) * pace * pace * (1 - 0.62 * (c.v / top) ** 2)
          : -(3.6 + 2.8 * Math.min(1, (c.v / c.top) ** 2)) *
            (1 - 0.34 * c.throttle);
    const drag = max(0, c.v - top) * 2;
    c.v = clamp(
      c.v +
        dt *
          (accel +
            (c.launcher > 0 && !c.braking ? 46 : 0) -
            8 * frame.f.y -
            abs(c.steer) * 1.4 -
            (c.drift ? 2 : 0) -
            lerp(drag, min(drag, easing), ease)),
      0,
      max(top, c.v - 7 * dt),
    );
    applyRecoil(c, dt);
    let force = frame.k * c.v * c.v;
    // Lateral acceleration in track coordinates. Grip limits turn-in while v²/R keeps increasing.
    const gripLimit = 50 * grip * min(1, c.v / 14) * (c.drift ? 1.075 : 1);
    const steeringForce = c.steer * gripLimit;
    // The banked foot of the deck carries most of the load.
    if (ease)
      force = lerp(
        force,
        clamp(force, -0.42 * gripLimit, 0.42 * gripLimit),
        ease,
      );
    const slip = clamp(
      (abs(force) - gripLimit) / max(12, gripLimit * 0.76),
      0,
      1,
    );
    const recovering =
      (c.braking || !control.gas) && !c.drift && abs(force) < gripLimit * 0.92;
    c.slide = max(c.slide - dt * (recovering ? 1.18 : 0.76), slip);
    const lateral =
      steeringForce * (1 - 0.39 * c.slide) - clamp(force, -148, 148);
    const correcting = steering * c.side < -0.4;
    const damping =
      (c.drift ? 2.68 : neutral ? 4.98 : correcting ? 4.46 : 3.5) *
      (1 - 0.64 * c.slide);
    c.side = clamp(c.side + dt * (lateral - damping * c.side), -27, 27);
    if (c.slide > 0.1)
      c.v *= Math.exp(-dt * c.slide * (control.drift && c.drift ? 0.94 : 1.88));
    c.x += dt * c.side;
    const edge =
      Math.max(0, sign(c.x) * frame.works) -
      frame.widthDelta +
      (c.halfWidth - 1.06);
    c.off = abs(c.x) > 7.45 - edge;
    if (c.off) {
      c.v *= Math.exp(-dt * (c.kit === 1 ? 0.32 : 0.64) * (1 - 0.9 * ease));
      c.invalid = true;
      c.charge = 0;
    }
    if (c.drift && abs(force) > gripLimit * 0.65) c.v = max(0, c.v - dt * 6);

    // A damped slip angle separates the heading of the chassis from its path.
    const driftAngle = builds[c.kit].angle;
    const desired = c.drift ? c.steer * driftAngle * clamp(c.v / 32) : 0;
    const spring = c.drift ? 10 : 12;
    c.tailRate +=
      (spring * spring * (desired - c.tail) - 1.65 * spring * c.tailRate) * dt;
    c.tail += dt * c.tailRate;
    updateHeading(c, builds[c.kit], gripLimit, dt);
    const speedFactor = clamp((c.v - 12) / 24);
    const slidingRubber = clamp((abs(c.tail) - 0.048) * 2.93);
    const limitScrub = clamp((c.slide - 0.23) * 0.82) * clamp(abs(c.side) / 9);
    c.scrub +=
      (speedFactor * max(slidingRubber, limitScrub) - c.scrub) *
      min(1, dt * 11);
    if (abs(c.x) > 8.16 - edge) {
      const strength = abs(c.side);
      c.side = -sign(c.x) * max(4.8, strength * 0.49);
      c.x = sign(c.x) * (7.98 - edge);
      c.invalid = true;
      if (!c.cooldown && c.v > 5) {
        c.cooldown = 0.65;
        // On the run-out the barrier guides the car round instead of
        // stopping it.
        c.v *= lerp(clamp(0.84 - strength * 0.009, 0.57, 0.84), 0.985, ease);
        c.wallHits++;
        c.kick = 0;
        this.hit(
          c,
          Math.round(3 + strength * 0.58),
          c.x > 0 ? "right" : "left",
          null,
        );
      }
      c.v *= Math.exp(-dt * 0.67 * (1 - 0.8 * ease));
    }
    if (c.dead) return;
    const before = c.s;
    // Only the travel direction affects distance. Turning the nose ahead
    // of the velocity vector must not charge a second steering penalty.
    const pathAngle = Math.atan2(c.side, max(16, c.v));
    c.s += (dt * c.v * cos(pathAngle)) / clamp(1 - frame.k * c.x, 0.8, 1.2);
    launch(this, c, before);
    if (!c.flight) this.collect(c, before);
    if (!c.id) {
      const turn = this.corner(c);
      if (turn) {
        const line = turn.s + (c.lap - 1) * track.length;
        if (before < line - 58 && c.s >= line - 58) c.invalid = c.off;
        if (before < line && c.s >= line)
          c.apex =
            abs(c.x) < 5.6 &&
            (!control.touch || control.turnIntent === turn.dir) &&
            abs(c.steer) > 0.16 &&
            c.steer * turn.dir > 0 &&
            c.v > turn.pace * 0.57 &&
            c.v < turn.pace * 1.19;
        if (before < line + 21 && c.s >= line + 21 && c.apex && !c.invalid) {
          c.clean++;
          c.kick = max(c.kick, 0.91);
          c.boost = min(100, c.boost + 17);
          this.message("CLEAN CORNER　+17 NITRO", 1.25);
          this.emit("clean", { c });
        }
      }
    }
    if (c.s >= c.lap * track.length) {
      const t =
        this.t - (dt * (c.s - c.lap * track.length)) / max(0.001, c.s - before);
      c.splits.push(t - c.split);
      c.split = t;
      if (c.lap >= this.laps) {
        if (c.special) stopSpecial(c);
        c.finish = t;
        c.finishLane = c.x;
        c.runout = 0;
        this.results.push(c);
        this.emit("finish", { c });
      } else {
        c.lap++;
        if (!c.id) {
          this.message(
            "LAP " +
              c.lap +
              "  /  " +
              this.laps +
              "    " +
              time(c.splits.at(-1)),
            2,
          );
          this.emit("lap", { c });
        }
      }
    }
  }
  // Follow a single car, break out of its wake, then clear its nose.
  // Use standings distance here so lapped traffic cannot grant a pass.
  pursuit(dt) {
    const p = this.player;
    const valid = (c) => !c.dead && !c.finish && !c.ghost && !c.off && c.v > 20;
    if (!valid(p) || p.jam || this.touched) {
      this.tow = null;
      return;
    }
    if (!this.tow) {
      let closest = 25;
      for (const car of this.cars) {
        const gap = car.s - p.s;
        if (
          car.id &&
          valid(car) &&
          this.passedLap[car.id] !== p.lap &&
          gap > 5 &&
          gap < closest &&
          abs(car.x - p.x) < 1.9
        ) {
          this.tow = { car, time: 0, ready: false, remaining: 2.5 };
          closest = gap;
        }
      }
    }
    if (!this.tow) return;
    const tow = this.tow,
      rival = tow.car;
    const dz = rival.s - p.s,
      dx = rival.x - p.x;
    if (!valid(rival) || dz > 27 || abs(dx) > 6.4) {
      this.tow = null;
      return;
    }
    if (!tow.ready) {
      if (dz < 4 || dz >= 25 || abs(dx) >= 1.9) {
        this.tow = null;
        return;
      }
      tow.time += dt;
      tow.ready = tow.time >= 0.4;
      return;
    }
    tow.remaining -= dt;
    if (tow.remaining <= 0) {
      this.tow = null;
      return;
    }
    if (dz > -5) return;
    this.tow = null;
    this.passedLap[rival.id] = p.lap;
    p.passes++;
    p.boost = min(100, p.boost + 25);
    p.surge = 3;
    this.message(tr("클린 추월　+25 NITRO"), 1.19);
    this.emit("overtake", { c: p, rival, side: sign(dx) });
  }
  placeRecovery(c) {
    // Search across the road only. Recovery must not change lap progress.
    const f = this.track.at(c.s);
    const edge = 8.9 + f.widthDelta - c.halfWidth;
    const start = c.x;
    const space = { ...c, halfWidth: c.halfWidth + 0.22, halfLength: 2.7 };
    for (let i = 0; i <= 60; i++) {
      const x = start + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.5;
      if (x < -edge - min(0, f.works) || x > edge - max(0, f.works)) continue;
      const blocked = this.vehicles.some((other) => {
        if (
          other === c ||
          other.finish ||
          other.flight?.miss ||
          (other.spec && other.ghost)
        )
          return false;
        const b = other.wreck || other;
        return (
          abs(b.air - c.air) < 1.46 &&
          contactPlane(space, b, b.x - x, this.gap(c, b))
        );
      });
      if (!blocked) {
        c.x = x;
        return;
      }
    }
  }
  bump(a, b) {
    if (a.finish || b.finish || a.flight?.miss || b.flight?.miss) return;
    if (a.dead || b.dead) {
      const car = a.dead ? b : a,
        wreck = (a.dead ? a : b).wreck;
      if (!wreck || car.dead || abs(car.air - wreck.air) > 1.46) return;
      const dx = wreck.x - car.x;
      const plane = contactPlane(car, wreck, dx, this.gap(car, wreck));
      if (!plane) return;
      separateObstacle(this.track, car, wreck, plane);
      if (abs(wreck.side) < 5)
        wreck.side = 8 * (abs(wreck.x) > 5 ? -sign(wreck.x) : sign(dx) || 1);
      if (!car.id) this.touched = true;
      return;
    }
    if (abs(a.air - b.air) > 1.46) return;
    const dz = this.gap(a, b),
      dx = b.x - a.x;
    const plane = contactPlane(a, b, dx, dz);
    if (!plane) return;
    if (!a.id || !b.id) this.touched = true;
    const {
      lateral: side,
      dir,
      closing: rel,
    } = resolveContact(a, b, dx, dz, plane);
    // Recovery protects both drivers from damage, not from displacement.
    if (a.ghost || b.ghost) return;
    const key = a.id * 8 + b.id;
    if (rel < 1.9 || this.t < (this.contacts.get(key) || 0)) return;
    this.contacts.set(key, this.t + 0.55);
    const damage = clamp(Math.round(rel * 1.09), 3, 37);
    const ap = side ? (dir > 0 ? "right" : "left") : dir > 0 ? "front" : "rear";
    const bp = side ? (dir > 0 ? "left" : "right") : dir > 0 ? "rear" : "front";
    this.hit(
      a,
      Math.round(damage * Math.sqrt(b.mass / a.mass) * (a.turbo ? 0.48 : 1)),
      ap,
      b,
    );
    this.hit(
      b,
      Math.round(damage * Math.sqrt(a.mass / b.mass) * (b.turbo ? 0.48 : 1)),
      bp,
      a,
    );
  }
  // Resolve late finishers without ever spending a long frame on the standings.
  settle(maxSteps = 180) {
    if (!this.settling) {
      this.settling = true;
      this.emit = () => {};
      this.timeout = this.t + 450;
    }
    for (
      let i = 0;
      i < maxSteps &&
      this.results.length < this.cars.length &&
      this.t < this.timeout;
      i++
    )
      this.step(1 / 60);
    return this.results.length === this.cars.length || this.t >= this.timeout;
  }
  // Settle after collision resolution so simultaneous contact cannot
  // earn a streak. A pass and an apex on one tick count separately.
  cleanSequence(earned, hitWall) {
    const p = this.player;
    if (p.dead || p.off || p.ghost || this.touched || hitWall || p.finish) {
      this.chain = this.chainUntil = 0;
      return;
    }
    if (this.t >= this.chainUntil) this.chain = 0;
    if (!earned) return;
    this.chain += earned;
    this.chainUntil = this.t + 8;
    this.bestChain = max(this.bestChain, this.chain);
    if (this.chain > 1) {
      const bonus = 8 * min(earned, this.chain - 1);
      p.boost = min(100, p.boost + bonus);
      this.message("CLEAN ×" + this.chain + "　+" + bonus + " NITRO", 1.35);
    }
  }
  step(dt, input = {}) {
    const last = this.t;
    this.t += dt;
    if (last < 0 && Math.floor(last) !== Math.floor(this.t))
      this.emit("count", max(0, Math.ceil(-this.t)));
    if (this.t < 0) {
      readyLaunch(this, input);
      return;
    }
    this.toast = max(0, this.toast - dt);
    this.touched = false;
    const p = this.player,
      skills = p.clean + p.passes,
      walls = p.wallHits;
    for (const c of this.cars) this.advance(c, dt, input);
    stepTraffic(this, dt);
    for (let i = 0; i < 8; i++)
      for (let j = i + 1; j < 8; j++) this.bump(this.cars[i], this.cars[j]);
    this.projectiles(dt);
    this.pursuit(dt);
    this.cleanSequence(p.clean + p.passes - skills, p.wallHits !== walls);
    stepFlair(this, dt);
    this.results.sort((a, b) => a.finish - b.finish);
  }
}
