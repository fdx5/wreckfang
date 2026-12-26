import * as T from "three";
import { casting, aerofoil } from "./hardware.js";
import { rolledOutlet } from "./fitments.js";

const satin = 0x393f48,
  rubber = 0x090d12,
  carbon = 0x1b2430,
  nickel = 0x98a1a5,
  ceramic = 0x596470;

// Sweep a closed section across the car. Split normals at the folds,
// sharing them along the arc so the reflected horizon stays continuous.
export function sweep(start, end, section, curve, segments = 18) {
  if (start > end) [start, end] = [end, start];
  const g = new T.BufferGeometry(),
    positions = [],
    uv = [],
    idx = [];
  for (let j = 0; j < section.length; j++) {
    const k = (j + 1) % section.length;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments,
        x = T.MathUtils.lerp(start, end, t);
      const a = positions.length / 3;
      for (const p of [section[j], section[k]]) {
        positions.push(...curve(x, ...p));
        uv.push(t, p === section[j] ? 0 : 1);
      }
      if (i) idx.push(a - 2, a, a - 1, a, a + 1, a - 1);
    }
  }
  for (const x of [start, end]) {
    const a = positions.length / 3;
    for (const [v, d] of section) {
      positions.push(...curve(x, v, d));
      uv.push(0.5, 0.5);
    }
    for (let i = 2; i < section.length; i++) {
      if (x === start) idx.push(a, a + i - 1, a + i);
      else idx.push(a, a + i, a + i - 1);
    }
  }
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function strip(a, b, height, depth, curve) {
  return sweep(
    a,
    b,
    [
      [-height / 2, -depth / 2],
      [-height / 2, depth / 2],
      [height / 2, depth / 2],
      [height / 2, -depth / 2],
    ],
    curve,
  );
}

// A contoured centre intake replaces the pinched, pointed surround.
// Shoulder inlets, the bright blade and the chin follow the same sweep.
export function gtNose({ add, box, cyl, body }) {
  function band(a, b, y, z, h, d, color, mat = "trim", rise = 0) {
    const g = strip(a, b, h, d, (x, v, w) => {
      if (h > 0.15) x *= 1 + v * 0.42;
      return [x, y + v + rise * x * x, z + w + 0.296 * x * x + 0.33 * x ** 4];
    });
    add(g, color, 0, 0, 0, 0, 0, 0, mat);
  }
  band(-0.916, 0.916, 0.119, -2.291, 0.055, 0.142, carbon, "trim", 0.037);
  band(-0.896, 0.896, 0.151, -2.282, 0.021, 0.134, body, "paint", 0.039);
  band(-0.91, 0.91, 0.104, -2.357, 0.009, 0.014, 0x717986, "trim", 0.034);
  const apron = sweep(
    -0.929,
    0.929,
    [
      [0.132, -2.302],
      [0.121, -2.056],
      [0.465, -2.031],
      [0.507, -2.157],
      [0.444, -2.258],
      [0.386, -2.278],
      [0.225, -2.273],
    ],
    (x, y, z) => [x, y + 0.079 * x * x, z + 0.296 * x * x + 0.34 * x ** 4],
    38,
  );
  add(apron, body, 0, 0, 0, 0, 0, 0, "paint");
  // Shadowed louvres sit behind a thin rolled perimeter.
  band(-0.468, 0.468, 0.299, -2.292, 0.235, 0.043, rubber, "trim", 0.018);
  for (let i = 0; i < 6; i++) {
    const w = 0.417 + i * 0.012;
    band(
      -w,
      w,
      0.203 + 0.036 * i,
      -2.326,
      0.012,
      0.016,
      i === 5 ? ceramic : satin,
      "trim",
      0.018,
    );
  }
  for (const s of [-1, 1]) {
    for (let i = 1; i <= 6; i++) {
      const x = i * 0.068 * s;
      box(carbon, x, 0.296, -2.323 + 0.296 * x * x, 0.01, 0.214, 0.012);
    }
    band(
      s * 0.537,
      s * 0.857,
      0.286,
      -2.294,
      0.181,
      0.044,
      rubber,
      "trim",
      0.043,
    );
    for (let i = 0; i < 3; i++)
      band(
        s * (0.558 + 0.007 * i),
        s * (0.817 + 0.01 * i),
        0.235 + 0.053 * i,
        -2.325,
        0.018,
        0.044,
        satin,
        "trim",
        0.043,
      );
    band(
      s * 0.532,
      s * 0.87,
      0.398,
      -2.282,
      0.024,
      0.079,
      body,
      "paint",
      0.065,
    );
    band(
      s * 0.522,
      s * 0.872,
      0.456,
      -2.256,
      0.089,
      0.106,
      rubber,
      "trim",
      0.089,
    );
    band(
      s * 0.548,
      s * 0.863,
      0.473,
      -2.312,
      0.012,
      0.018,
      0xbbe2ff,
      "light",
      0.089,
    );
    band(
      s * 0.853,
      s * 0.878,
      0.449,
      -2.311,
      0.029,
      0.014,
      0xff901e,
      "light",
      0.089,
    );
    band(
      s * 0.55,
      s * 0.84,
      0.432,
      -2.311,
      0.008,
      0.02,
      0x90bbff,
      "light",
      0.089,
    );
    for (let j = 0; j < 3; j++) {
      const x = s * (0.595 + j * 0.089),
        y = 0.451 + 0.089 * x * x,
        z = -2.308 + 0.296 * x * x + 0.33 * x ** 4;
      const yaw = -Math.atan(0.592 * x + 1.32 * x ** 3);
      add(
        new T.CylinderGeometry(0.024, 0.024, 0.018, 16),
        nickel,
        x,
        y,
        z,
        Math.PI / 2,
        yaw,
      );
      add(
        new T.CylinderGeometry(0.015, 0.015, 0.009, 16),
        0xbcdfff,
        x,
        y,
        z - 0.013,
        Math.PI / 2,
        yaw,
        0,
        "light",
      );
    }
  }
  band(-0.525, 0.525, 0.429, -2.304, 0.027, 0.031, body, "paint", 0.022);
  band(-0.456, 0.456, 0.413, -2.324, 0.007, 0.012, nickel, "trim", 0.022);
  box(carbon, 0, 0.332, -2.344, 0.149, 0.066, 0.024, 0.009);
  for (const s of [-1, 1])
    box(
      0xdd4126,
      s * 0.021,
      0.332,
      -2.361,
      0.021,
      0.054,
      0.01,
      0,
      "trim",
      0,
      0,
      -s * 0.66,
    );
}

// Width, curvature of the front and rear returns, hood opening, spoiler
// pedestal, roof width factor, roof rail height and centre in body metres.
export const proportions = [
  [0.965, 0.4, 0.224, 0.604, 0.559, 0.574, 1.13, 0.11],
  [0.84, 0.165, 0.09, 0.668, 0.54, 0.68, 1.59, -0.092],
  [0.887, 0.452, 0.169, 0.53, 0.495, 0.54, 1.037, 0.14],
  [0.81, 0.322, 0.128, 0.278, 0.292, 0.44, 1.067, 0.51],
  [0.719, 0.212, 0.067, 0.392, 0.349, 0.453, 1.5, 0.18],
  [0.708, 0.286, 0.131, 0.391, 0.441, 0.489, 1.688, 0.092],
  [0.98, 0.144, 0.09, 0.663, 0.674, 0.732, 2.138, -0.35],
  [0.857, 0.286, 0.145, 0.563, 0.505, 0.56, 1.612, 0.09],
];

// Layers are built as one static batch; only the suspension, wing and
// moving parts of the roof module need separate transforms.
export function roadKit(root, spec, kit, level, tools) {
  const { piece, box, cylinder, bake } = tools;
  const { fit, shell, wheels, parts } = root.userData;
  const [width, frontCurve, backCurve, scoop, stand] = proportions[kit];
  const finish = new T.Color(fit.coat);
  const accent = finish.clone().lerp(new T.Color(0x97a2b0), 0.17);
  const front = wheels[0],
    rear = wheels[wheels.length / 2 - 1];
  const start = front.position.z + front.position.y + 0.062;
  const end =
    (kit === 6 ? wheels[1] : rear).position.z -
    (kit === 6 ? wheels[1] : rear).position.y -
    0.062;
  const length = end - start,
    middle = (start + end) / 2;
  const bumper = level("bumper"),
    armor = level("armor"),
    engine = level("engine"),
    turbo = level("turbo"),
    neon = level("neon"),
    wing = level("wing");
  const tint = [0, 0x50ceff, 0xff770a, 0x924aff, 0x84ff00, 0xff1154, 0x00ffbe][
    neon
  ];
  const trim = (geometry, c, region) =>
    piece(geometry, 0, 0, 0, c, false, region);
  if (bumper)
    for (const s of [-1, 1]) {
      const nose = s < 0,
        curve = nose ? frontCurve : backCurve;
      const edge = nose
        ? [-2.303, -2.24, -2.221, -2.307, -2.086, -2.145, -2.57, -2.036][kit]
        : [2.185, 2.248, 2.06, 2.25, 1.97, 2.164, 2.541, 1.969][kit];
      const base = nose
        ? [0.111, 0.424, 0.113, 0.105, 0.152, 0.232, 0.365, 0.188][kit]
        : [0.119, 0.273, 0.188, 0.113, 0.145, 0.253, 0.344, 0.19][kit];
      const form = (y, z) => (x, v, d) => [
        x,
        base + y + v + 0.044 * (x / width) ** 2,
        edge + s * (z - curve * (x / width) ** 2) + d,
      ];
      const depth = 0.104 + 0.018 * bumper;
      trim(
        strip(-width, width, 0.054 + 0.009 * bumper, depth, form(0, 0.012)),
        carbon,
      );
      trim(
        strip(-width, width, 0.018, depth * 0.94, form(0.041, 0.022)),
        accent,
      );
      trim(
        strip(
          -width * 0.97,
          width * 0.97,
          0.009,
          0.021,
          form(0.01, 0.009 + depth * 0.5),
        ),
        nickel,
      );
      for (const side of [-1, 1]) {
        // Sweep the end of the lip back to the chassis and stack small dive planes.
        const x = side * (width - 0.046);
        box(
          x,
          base + 0.053,
          edge - s * (curve + 0.139),
          0.112,
          0.063,
          0.435,
          carbon,
        );
        for (let j = 0; j < Math.min(nose ? 2 : 1, bumper); j++) {
          const a = width * (0.784 + 0.045 * j);
          trim(
            strip(
              a * side,
              width * side,
              0.017,
              0.123,
              form(0.048 + 0.027 * j, 0.036 - 0.038 * j),
            ),
            j ? carbon : accent,
          );
        }
        if (nose && bumper >= 2)
          piece(
            casting(0.017, 0.103, 0.224).rotateX(-0.215),
            x,
            base + 0.103,
            edge - s * (curve - 0.063),
            satin,
          );
      }
      if (!nose) {
        for (const t of [-0.46, -0.28, 0, 0.28, 0.46]) {
          if (Math.abs(Math.abs(t * width) - spec.exhaust[0]) < 0.105) continue;
          piece(
            casting(0.016, 0.094, 0.31).rotateX(-0.14),
            t * width,
            base - 0.034,
            edge + 0.016 - curve * t * t,
            carbon,
          );
        }
      }
    }
  if (engine && kit === 5) {
    for (const x of [-0.115, 0, 0.115]) {
      const radius = 0.035 + engine * 0.004;
      piece(
        new T.CylinderGeometry(radius, radius * 0.73, 0.109, 18),
        x,
        1.382,
        -1.406,
        ceramic,
      );
      piece(
        new T.CylinderGeometry(radius * 1.08, radius * 1.08, 0.021, 18),
        x,
        1.439,
        -1.406,
        nickel,
      );
      piece(
        new T.CylinderGeometry(radius * 0.825, radius * 0.825, 0.004, 18),
        x,
        1.451,
        -1.406,
        rubber,
      );
    }
  } else if (engine) {
    const reach = kit === 3 ? 0.385 : 0.57,
      rise = 0.038 + engine * 0.024;
    const z = kit === 6 ? -1.79 : -1.55,
      h = [0.757, 1.122, 0.624, 0.579, 0.626, 1.37, 1.471, 0.987][kit];
    const y = h - 0.062;
    // Sloped scoop with tapered shoulders, inset screen and side fences.
    const surface = (x, v, w) => [
      x * (1 - (0.23 * w) / reach),
      y +
        v +
        (0.17 - (0.34 * w) / reach) * rise -
        0.079 * (x / scoop) ** 2 +
        (kit === 4 ? 0.72 * w : 0),
      z + w,
    ];
    trim(
      sweep(
        -scoop * 0.53,
        scoop * 0.53,
        [
          [-0.133, -reach / 2],
          [-0.107, reach / 2],
          [0.023, reach / 2],
          [rise, -reach / 2],
        ],
        surface,
      ),
      carbon,
    );
    trim(
      strip(-scoop * 0.53, scoop * 0.53, 0.021, reach, (x, v, w) =>
        surface(x, v + rise * (0.58 - (0.84 * w) / reach), w),
      ),
      accent,
    );
    const inlet = y + rise * 0.75 - (kit === 4 ? 0.36 * reach : 0);
    piece(
      casting(scoop * 0.92, rise * 0.88, 0.032),
      0,
      inlet,
      z - reach * 0.5,
      0x34404b,
      false,
      "grille",
    );
    for (let j = 0; j < engine; j++)
      piece(
        casting(scoop * (0.72 - 0.05 * j), 0.018, 0.045).rotateX(0.2),
        0,
        y +
          rise * (0.868 - 0.104 * j) +
          0.014 +
          (kit === 4 ? 0.72 * (-0.038 + j * 0.065) : 0),
        z - 0.038 + j * 0.065,
        carbon,
      );
    for (const s of [-1, 1])
      box(
        s * scoop * 0.269,
        inlet,
        z - reach * 0.53,
        0.014,
        rise * 0.89,
        0.034,
        nickel,
      );
  }
  for (const side of [-1, 1]) {
    const x = fit.side * side,
      y = fit.sill;
    if (armor) {
      const d = length * 0.913,
        h = Math.min(0.222 + armor * 0.031, y * 0.6);
      const wrap = (g, dx, dy, dz, c, region) => {
        // Taper the skirt into both arches and roll its upper edge inwards.
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const u = (dz + p.getZ(i)) / d,
            v = (dy + p.getY(i)) / h;
          p.setX(i, p.getX(i) + side * (0.067 * u * u - 0.083 * v * v));
          p.setY(i, p.getY(i) + 0.072 * u * u + 0.045 * u);
        }
        g.computeVertexNormals();
        piece(g, x + side * dx, y + dy, middle + dz, c, false, region);
      };
      wrap(casting(0.147, h * 0.93, d), -0.049, 0, 0, rubber);
      wrap(casting(0.09, 0.049, d * 1.02), 0.031, -h * 0.493, 0, carbon);
      wrap(casting(0.034, 0.014, d * 0.99), 0.073, -h * 0.423, 0, accent);
      for (let j = 0; j < armor; j++) {
        const at = d * ((j + 0.5) / armor - 0.5),
          span = d / armor - 0.015;
        const centre = j === Math.floor(armor / 2);
        wrap(
          casting(0.054, h * 0.901, span),
          0.041,
          0,
          at,
          centre ? satin : carbon,
          centre ? "armor" : undefined,
        );
        if (!centre)
          for (let k = -1; k <= 1; k++)
            wrap(
              casting(0.019, 0.012, span * 0.77),
              0.075,
              k * 0.043,
              at,
              k === 0 ? accent : ceramic,
            );
        for (const sign of [-1, 1])
          wrap(
            new T.CylinderGeometry(0.016, 0.016, 0.014, 6).rotateZ(Math.PI / 2),
            0.072,
            0.31 * h,
            at + sign * (span * 0.5 - 0.039),
            nickel,
          );
      }
    }
    if (neon)
      piece(
        new T.BoxGeometry(0.026, 0.019, length * 0.94),
        x - side * 0.024,
        Math.max(0.107, y - 0.314),
        middle,
        tint,
        true,
      );
    if (turbo) {
      const [offset, h] = spec.exhaust,
        at = side * offset;
      const r = Math.min(
        offset * 0.78,
        ((0.068 + 0.012 * turbo) * width) / 0.89,
      );
      const z = Math.max(
        fit.exhaustZ + 0.07 + 0.02 * turbo,
        fit.tail - 0.038 - backCurve * (offset / width) ** 2,
      );
      const socket = fit.exhaustZ - 0.372;
      root.userData.bore = r;
      root.userData.nozzle = z + 0.01;
      cylinder(
        at,
        h,
        (z - 0.135 + socket) / 2,
        r * 0.964,
        z - 0.135 - socket,
        carbon,
      );
      piece(rolledOutlet(r), at, h, z, null);
      cylinder(
        at,
        h,
        z - 0.123,
        r * 0.834,
        0.019,
        [0, 0xff8816, 0x2dbeff, 0x8f58ff][turbo],
        true,
      );
      cylinder(at, h, z - 0.106, r * 0.637, 0.015, rubber);
      for (let j = 0; j < turbo; j++)
        cylinder(at, h, z - 0.086 - j * 0.019, r * 1.02, 0.007, nickel);
    }
  }
  if (neon) {
    const glow = new T.Mesh(
      new T.PlaneGeometry(width * 4.22, (fit.tail - fit.nose) * 1.2),
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        uniforms: { ink: { value: new T.Color(tint) } },
        vertexShader:
          "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader:
          "varying vec2 v;uniform vec3 ink;void main(){vec2 p=abs(v-.5)*2.;float band=1.-smoothstep(.08,.58,length(vec2(p.x-.39,p.y*.66)));gl_FragColor=vec4(ink,.63*band);}",
      }),
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = 0.063;
    root.add(glow);
  }
  for (const w of wheels) w.scale.x *= 1 + 0.018 * level("tire");
  bake(shell);
  if (wing) {
    const mount = parts.wing ?? new T.Group();
    if (!parts.wing) {
      parts.wing = mount;
      mount.name = "wing";
      shell.add(mount);
    }
    for (const m of mount.children) m.geometry?.dispose();
    mount.clear();
    mount.scale.setScalar(1);
    const h = (0.12 + 0.047 * wing) * width,
      span = width * (1.684 + 0.097 * wing);
    mount.position.set(0, fit.deck + h, fit.wingZ);
    for (const s of [-1, 1]) {
      const x = stand * s;
      piece(
        casting(0.046, h + 0.093, 0.133).rotateX(0.27),
        x,
        -h * 0.49,
        -0.046,
        carbon,
      );
      piece(
        casting(0.029, h * 0.87, 0.044).rotateX(-0.371),
        x,
        -h * 0.48,
        0.011,
        nickel,
      );
      box(x, -h, -0.087, 0.127, 0.037, 0.236, satin);
      box(x, -0.029, 0, 0.102, 0.044, 0.217, ceramic);
      const end = span * 0.5 * s;
      piece(
        casting(0.027, 0.108 + wing * 0.014, 0.324).rotateX(0.19),
        end,
        0.026,
        0.019,
        carbon,
      );
      piece(
        casting(0.011, 0.019, 0.293).rotateX(0.19),
        end + s * 0.013,
        0.065,
        0.03,
        accent,
      );
      for (const z of [-0.082, 0.095])
        piece(
          new T.CylinderGeometry(0.012, 0.012, 0.011, 6).rotateZ(Math.PI / 2),
          end + s * 0.013,
          0.02,
          z,
          nickel,
        );
    }
    piece(aerofoil(span, 0.31, 0.045, 0.045), 0, 0, 0, carbon, false, "wing");
    if (wing > 2)
      piece(aerofoil(span, 0.107, 0.024, 0.059), 0, 0.048, 0.126, accent);
    bake(mount);
  }
}
