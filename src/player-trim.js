import * as T from "three";
import { rolledOutlet } from "./fitments.js";
import { exterior } from "./exterior.js";
import { gtNose } from "./road-kit.js";
import { lampUnit } from "./lens-units.js";

// Project the original race number in undeformed body coordinates. It
// bends with the door and stays under the same dirt, chips and clear coat.
export function factoryGraphics(material, kit, chart, numberMap) {
  const mapped = kit === 4 || kit === 5;
  if (!mapped && !numberMap) return;
  const before = material.onBeforeCompile,
    key = material.customProgramCacheKey();
  if (!mapped) material.addEventListener("dispose", () => numberMap.dispose());
  material.customProgramCacheKey = () =>
    key + (mapped ? "-factory-chart" : "-door-number");
  material.onBeforeCompile = (s, gl) => {
    before(s, gl);
    if (mapped) {
      s.uniforms.bodyChart = { value: chart };
      s.vertexShader =
        "attribute vec2 chartUV; varying vec2 factoryUV;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\n factoryUV=chartUV;",
        );
      s.fragmentShader =
        "uniform sampler2D bodyChart; varying vec2 factoryUV;\n" +
        s.fragmentShader.replace(
          "// The original twin bands",
          `
        vec3 printed=texture2D(bodyChart,factoryUV).rgb;
        float lightest=max(printed.r,max(printed.g,printed.b));
        float darkest=min(printed.r,min(printed.g,printed.b));
        float tintable=smoothstep(.32,.5,darkest)*(1.-smoothstep(.08,.2,lightest-darkest));
        diffuseColor.rgb=mix(printed,diffuseColor.rgb*lightest*1.35,tintable);
        // The original twin bands`,
        );
    } else {
      s.uniforms.doorBadge = { value: numberMap };
      s.uniforms.badgeCentre = {
        value: new T.Vector2(
          kit === 1 ? -0.36 : kit === 6 ? -0.28 : -0.12,
          kit === 1 ? 0.902 : kit === 7 ? 0.49 : 0.56,
        ),
      };
      s.fragmentShader =
        "uniform sampler2D doorBadge; uniform vec2 badgeCentre;\n" +
        s.fragmentShader.replace(
          // Printed over the works stripe and any decal from the shop.
          "vec2 sampleCell",
          `
        vec2 badgeUV=(panel.zy-badgeCentre)*vec2(-sign(panel.x)/.391,1./.249)+.5;
        vec2 badgeDx=dFdx(badgeUV),badgeDy=dFdy(badgeUV);
        if(abs(panel.x)>.65 && max(abs(badgeUV.x-.5),abs(badgeUV.y-.5))<.5){
          diffuseColor.rgb=textureGrad(doorBadge,badgeUV,badgeDx,badgeDy).rgb;
        }
        vec2 sampleCell`,
        );
    }
  };
}

// Refit the original working wheel assembly, including caliper, tyre lettering,
// tread, compound, drilled brake and the selected rim, on the measured hub.
export function fitWheel(w, hub) {
  const bounds = new T.Box3().setFromArray(hub.data.position);
  const radius = hub.y;
  const width = T.MathUtils.clamp(bounds.max.x - bounds.min.x, 0.22, 0.48);
  w.position.set(hub.x, radius, hub.z);
  // Measure the tyre itself. Mud blocks stand proud of the carcass, and the
  // lowest one used to disappear into the ground.
  let reach = 0;
  for (const { geometry } of w.children) {
    const p = geometry.attributes.position;
    for (let i = 0; i < p.count; i++) reach = Math.max(reach, -p.getY(i));
  }
  w.scale.set(width / 0.399, radius / reach, radius / reach);
  w.userData.radius = radius;
}

// On a chase camera the brake, spokes and lettering face away from the
// driver. The tyre and back of the hub still cast a continuous silhouette.
export function wheelVisibility(root) {
  const { wheels, mats } = root.userData;
  const faces = wheels.map((w) =>
    w.children.filter((m) => m.material !== mats.tire),
  );
  const local = new T.Vector3();
  return (camera, wrecked) => {
    local
      .copy(camera.position)
      .sub(root.position)
      .applyQuaternion(inverse.copy(root.quaternion).invert());
    for (let i = 0; i < wheels.length; i++) {
      const w = wheels[i],
        { x, z } = w.position;
      const view =
        Math.sign(x) *
        ((local.x - x) * Math.cos(w.rotation.y) +
          (local.z - z) * Math.sin(w.rotation.y));
      const visible = wrecked || view > -0.12;
      for (const m of faces[i]) m.visible = visible;
    }
  };
}
const inverse = new T.Quaternion();

// Cars that carry their own lamps keep them: round sealed beams on the
// buggy, hot rod and hatch, the factory clusters on the pickup and carrier.
// Only the two supercars wear LED strips. Positions are measured on the
// housings of each model: x, y, z, half width, half height, direction.
const housings = [
  null,
  [],
  null,
  [],
  [
    [0.438, 0.622, -1.942, 0.094, 0.094, -1],
    [0.144, 0.612, -2.018, 0.094, 0.094, -1],
    [0.72, 0.345, 2.119, 0.05, 0.05, 1, { bowl: 0.07, bezel: 0x3b4047 }],
  ],
  [
    [0.507, 0.615, -2.166, 0.112, 0.118, -1],
    [0.816, 0.543, 2.218, 0.05, 0.05, 1],
  ],
  [[0.798, 0.911, 2.41, 0.052, 0.052, 1]],
  [[0.662, 0.74, -1.95, 0.088, 0.074, -1]],
];

// Lens centres in metres on each model. A strip sweeps back along the
// fender, with a separate recessed high-intensity brake element.
const clusters = [
  [
    [0.695, 0.496, -2.119, 0.272, 0.7],
    [0.68, 0.717, 2.082, 0.397, 0.54],
  ],
  [
    [0.6, 0.815, -2.149, 0.218, 0.11],
    [0.722, 0.94, 2.238, 0.148, 0.12],
  ],
  [
    [0.603, 0.444, -1.969, 0.224, 0.74],
    [0.61, 0.68, 1.862, 0.33, 0.59],
  ],
  [
    [0.179, 0.323, -2.114, 0.152, 0.15],
    [0.155, 0.458, 2.288, 0.226, 0.06],
  ],
  [
    [0.438, 0.622, -1.96, 0.183, 0.18],
    [0.72, 0.345, 2.14, 0.164, 0.08],
  ],
  [
    [0.507, 0.615, -2.19, 0.128, 0.05],
    [0.816, 0.543, 2.24, 0.132, 0.06],
  ],
  [
    [0.798, 0.905, -2.556, 0.224, 0.12],
    [0.798, 0.911, 2.426, 0.175, 0.08],
  ],
  [
    [0.662, 0.74, -1.934, 0.207, 0.22],
    [0.755, 0.788, 1.903, 0.15, 0.29],
  ],
];

export function fitPlayerLights(root, kit, spots, tools) {
  const { shell } = root.userData;
  const { add, box, decal, number } = tools;
  const [head, tail] = clusters[kit];
  if (kit === 0) gtNose(tools);
  spots.head.set(...head.slice(0, 3));
  spots.tail.set(...tail.slice(0, 3));
  for (const lamp of root.children) {
    if (!lamp.isSpotLight) continue;
    lamp.position.set(
      Math.sign(lamp.position.x) * head[0],
      head[1],
      head[2] - 0.052,
    );
  }
  const units = housings[kit];
  if (units)
    for (const [x, y, z, rx, ry, dir, options] of units)
      for (const s of [-1, 1])
        lampUnit(tools, s * x, y, z, rx, ry, dir, {
          ...options,
          red: dir > 0,
        });
  if (kit === 3) {
    // Single seaters carry one rain light on the crash structure.
    box(0x101317, 0, 0.36, 2.44, 0.118, 0.142, 0.05, 0.012);
    for (let j = 0; j < 5; j++)
      box(
        0xff1408,
        0,
        0.312 + j * 0.024,
        2.468,
        0.084,
        0.014,
        0.01,
        0,
        "light",
      );
    spots.head.z = 9;
    spots.tail.set(0.02, 0.36, 2.44);
  }
  for (const s of units ? [] : [-1, 1]) {
    for (const [rear, [x, y, z, span, sweep]] of [head, tail].entries()) {
      if (kit === 0 && !rear) continue;
      const dir = rear ? 1 : -1;
      const at = (a, h, d) =>
        new T.Vector3(
          s * (x + a),
          y + h + (kit === 0 ? a * 0.172 : 0),
          z + dir * (d - a * sweep),
        );
      const strip = (from, to, h, r, depth, color, type = "trim") => {
        const a = at(from, h, depth),
          b = at(to, h, depth);
        const centre = a.clone().lerp(b, 0.5);
        const geometry = new T.CylinderGeometry(r, r, a.distanceTo(b), 10);
        geometry.applyQuaternion(
          new T.Quaternion().setFromUnitVectors(
            new T.Vector3(0, 1, 0),
            b.sub(a).normalize(),
          ),
        );
        add(geometry, color, ...centre.toArray(), 0, 0, 0, type);
      };
      const half = span * 0.5;
      strip(-half, half, 0, 0.054, -0.027, 0x141921);
      strip(-half, half, 0.047, 0.007, -0.014, 0x586370);
      strip(
        -half,
        half,
        0.018,
        0.012,
        0.026,
        rear ? 0xff1b11 : 0xcbeaff,
        "light",
      );
      strip(
        -half * 0.91,
        half * 0.73,
        -0.025,
        0.008,
        0.024,
        rear ? 0xee0b04 : 0xa2d5ff,
        "light",
      );
      // Edge-lit return, a stamped bezel and three recessed projector cups.
      // Reuse the lamp plane so the whole cluster follows the fender angle.
      strip(-half, half, -0.048, 0.006, -0.006, 0x394452);
      strip(-half * 0.96, half * 0.97, 0.033, 0.003, 0.017, 0x78858c);
      const end = half * 0.93;
      strip(
        end - 0.019,
        end + 0.006,
        0.002,
        0.016,
        0.032,
        rear ? 0xea3610 : 0xff8918,
        "light",
      );
      if (!rear) {
        const r = Math.min(0.021, span * 0.106);
        const yaw = -s * Math.atan(sweep);
        for (const f of [-0.62, -0.02, 0.58]) {
          const place = (radius, d, c, type = "trim") => {
            const g = new T.CylinderGeometry(
              radius * 0.84,
              radius,
              0.011,
              12,
            ).rotateX(Math.PI * 0.5);
            add(g, c, ...at(f * half, 0, d).toArray(), 0, yaw, 0, type);
          };
          place(r * 1.26, 0.031, 0x969fad);
          place(r, 0.039, 0x152235);
          place(r * 0.71, 0.047, 0xe4f6ff, "light");
        }
        continue;
      }
      const count = 7;
      for (let i = 0; i < count; i++) {
        const a = (i / count - 0.49) * span * 0.93;
        strip(
          a,
          a + (span * 0.73) / count,
          -0.003,
          0.012,
          0.031,
          0x930609,
          "light",
        );
      }
    }
  }
  // Registration plate and a recessed centre brake bar. The open
  // single seater and the buggy keep their exposed powertrain.
  if (kit !== 3 && kit !== 4) {
    const h = [0.519, 0.833, 0.316, 0, 0, 0.571, 0.919, 0.676][kit];
    const z = [2.223, 2.246, 2.082, 0, 0, 2.253, 2.409, 1.945][kit];
    const centre = kit === 1 ? 0.32 : kit === 6 ? -0.36 : 0;
    box(0x15191c, centre, h, z, 0.475, 0.17, 0.059, 0.011);
    for (const side of [-1, 1]) {
      const lamp = centre + side * 0.112;
      box(0x24292c, lamp, h + 0.076, z + 0.035, 0.098, 0.018, 0.033, 0.005);
      box(
        0xe9eff5,
        lamp,
        h + 0.067,
        z + 0.041,
        0.066,
        0.004,
        0.013,
        0,
        "trim",
        -0.32,
      );
      for (const dy of [-0.047, 0.047]) {
        const x = centre + side * 0.195;
        tools.cyl(
          0x424648,
          x,
          h + dy,
          z + 0.032,
          0.007,
          0.002,
          "z",
          "trim",
          12,
        );
        tools.cyl(0xc1bcb4, x, h + dy, z + 0.034, 0.005, 0.003, "z", "trim", 6);
      }
    }
    decal(shell, "WF " + number, 0.439, 0.135, centre, h, z + 0.031);
  }
  if (kit === 0) {
    box(0x101215, 0, 0.802, 2.177, 0.72, 0.051, 0.034);
    box(0x920909, 0, 0.803, 2.197, 0.652, 0.018, 0.01, 0, "light");
  }
}

export function fitPlayerHardware(root, kit, tools, spec, equipped) {
  const { shell, fit } = root.userData;
  exterior(kit, tools, equipped);
  const { cyl, finish, box, add } = tools;
  const carbon = 0x191d22,
    alloy = 0x858a90;
  if (kit === 3) {
    box(carbon, 0, 0.447, 2.202, 0.517, 0.098, 0.166);
  }
  if (kit === 4) {
    for (const s of [-1, 1]) {
      box(carbon, s * 0.71, 0.244, 2.074, 0.192, 0.117, 0.12);
      box(alloy, s * 0.71, 0.177, 2.046, 0.039, 0.106, 0.066);
    }
  }
  if (kit === 0) {
    // Folded rear diffuser, shadow gap, sweep along the sill and returns
    // at the wheel arches. These share the carbon weave of the mounts.
    box(carbon, 0, 0.172, 2.111, 1.11, 0.046, 0.409, 0.009, "trim", -0.14);
    box(0x08090e, 0, 0.224, 2.191, 0.96, 0.135, 0.113);
    for (const s of [-1, 1]) {
      for (const x of [0.108, 0.282, 0.458]) {
        box(carbon, s * x, 0.158, 2.18, 0.021, 0.152, 0.293, 0, "trim", -0.15);
        box(alloy, s * x, 0.157, 2.321, 0.012, 0.101, 0.005, 0, "trim", -0.15);
      }
      box(
        carbon,
        s * 0.936,
        0.094,
        0.023,
        0.115,
        0.051,
        1.81,
        0.01,
        "trim",
        0,
        s * 0.046,
      );
      box(
        0x98441b,
        s * 0.99,
        0.113,
        0.023,
        0.014,
        0.012,
        1.78,
        0,
        "trim",
        0,
        s * 0.046,
      );
      for (let i = 0; i < 3; i++)
        box(0x373e46, s * 0.307, 0.242 + i * 0.03, 2.264, 0.312, 0.009, 0.031);
    }
  }
  if (kit === 1 && !equipped.wing) {
    for (const s of [-1, 1]) {
      box(
        carbon,
        s * 0.651,
        1.24,
        1.928,
        0.063,
        0.417,
        0.104,
        0.009,
        "trim",
        0.21,
      );
      box(0x48525d, s * 0.651, 1.082, 1.894, 0.143, 0.067, 0.226, 0.012);
      cyl(alloy, s * 0.693, 1.102, 1.894, 0.016, 0.069, "x", "trim", 8);
    }
  }
  if (kit === 6) {
    cyl(carbon, 0, 0.424, 0.49, 0.112, 1.98, "x");
    for (const s of [-1, 1]) {
      box(carbon, s * 0.944, 0.911, 0.928, 0.356, 0.075, 1.942, 0.017);
      box(0x5c6166, s * 1.115, 0.927, 0.928, 0.033, 0.036, 1.925);
      for (const z of [-0.018, 1.873])
        box(0xfb6412, s * 1.122, 0.904, z, 0.04, 0.047, 0.076, 0, "light");
    }
  }
  if (!equipped.turbo) {
    const [offset, y] = spec.exhaust;
    const z = fit.exhaustZ + 0.104;
    const bore = Math.min(
      offset * 0.84,
      kit === 2 ? 0.06 : kit === 3 ? 0.067 : 0.085,
    );
    root.userData.outlet.set(offset, y, z, bore);
    for (const side of [-1, 1]) {
      add(rolledOutlet(bore), null, offset * side, y, z);
      cyl(0x06070a, offset * side, y, z - 0.086, bore * 0.85, 0.013, "z");
      const start = fit.exhaustZ - 0.43;
      cyl(
        0x34373d,
        offset * side,
        y,
        (z - 0.13 + start) * 0.5,
        bore * 0.93,
        z - 0.13 - start,
        "z",
      );
      box(
        0x212731,
        offset * side,
        y + 0.061,
        fit.exhaustZ - 0.143,
        bore * 1.58,
        0.213,
        0.107,
      );
    }
    root.userData.nozzle = z + 0.009;
  }
  finish(shell);
}
