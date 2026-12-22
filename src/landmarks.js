import * as T from "three";
import { steelwork } from "./steel.js";

const v = (x, y, z) => new T.Vector3(x, y, z);
const both = [-1, 1],
  iron = 0x34383c,
  trim = 0xcacbc3,
  signal = 0xffbd52,
  glass = 0x214759,
  wood = 0x96643b,
  tar = 0x462d20;
export const crossings = [706, 818, 1430];

// The road is banked. Rails, buildings and cableways have an independent,
// level frame. Local +Z points back towards approaching drivers.
export function levelFrame(track, s) {
  const { p, r } = track.at(s),
    up = v(0, 1, 0),
    right = v(r.x, 0, r.z).normalize(),
    back = right.clone().cross(up);
  const basis = new T.Matrix4().makeBasis(right, up, back).setPosition(p);
  return {
    basis,
    point: (station, x, y) => v(x, y, s - station).applyMatrix4(basis),
  };
}

// Each site has one static batch. Reuse its metric UVs and the circuit's
// existing texture atlas for weathering. Mark panes and lit lenses per vertex.
function kit() {
  const { bar, tube, finish } = steelwork();
  const box = (x, y, z, w, h, d, color, kind) =>
    bar(v(x - w / 2, y, z), v(x + w / 2, y, z), d, h, color, kind);
  function build(name) {
    const mesh = finish(),
      mat = mesh.material;
    mesh.name = name;
    // Sites are outside the grid's view. Bind both the static steelwork
    // and the instanced vehicles before their first bend.
    mesh.userData.launchDraw = true;
    const colors = mesh.geometry.attributes.color,
      types = new Uint8Array(colors.count);
    for (const [i, paint] of [glass, signal, wood, tar].entries()) {
      const { r, g, b } = new T.Color(paint);
      for (let j = 0; j < colors.count; j++)
        if (
          Math.abs(colors.getX(j) - r) +
            Math.abs(colors.getY(j) - g) +
            Math.abs(colors.getZ(j) - b) <
          1e-5
        )
          types[j] = Math.min(i + 1, 3);
    }
    mesh.geometry.setAttribute("surfaceType", new T.BufferAttribute(types, 1));
    mat.normalScale.set(0.33, 0.33);
    mat.onBeforeCompile = (s) => {
      s.vertexShader =
        "attribute float surfaceType; varying float surfaceId;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nsurfaceId=surfaceType;",
        );
      s.fragmentShader =
        "varying float surfaceId;\n" +
        s.fragmentShader
          .replace("#include <map_fragment>", "")
          .replace(
            "#include <color_fragment>",
            `
 #include <color_fragment>
 bool pane=surfaceId>.5 && surfaceId<1.5;
 bool lamp=surfaceId>1.5 && surfaceId<2.5;
 bool timber=surfaceId>2.5;
 vec2 uv=timber?vMapUv*vec2(8.,.55):vMapUv;
 float patina=texture2D(map,uv).g;
 if(!pane && !lamp) diffuseColor.rgb*=clamp(.64+1.4*patina,.58,1.28);
 `,
          )
          .replace(
            "#include <roughnessmap_fragment>",
            "float roughnessFactor=pane?.105:(timber?.84:.45+.23*patina);",
          )
          .replace(
            "#include <metalnessmap_fragment>",
            "float metalnessFactor=timber?0.:(pane?.58:.24);",
          )
          .replace(
            "#include <normal_fragment_maps>",
            "if(!pane && !lamp){\n#include <normal_fragment_maps>\n}",
          )
          .replace(
            "#include <emissivemap_fragment>",
            "if(lamp)totalEmissiveRadiance=vec3(3.8,1.75,.38);",
          );
    };
    return mesh;
  }
  return { box, bar, tube, build };
}

// Keep a single conservative bound over the whole path. Instance updates
// require no geometry uploads or allocations on the render loop.
function vehicles(group, model, count, radius, place) {
  const fleet = new T.InstancedMesh(model.geometry, model.material, count);
  fleet.name = model.name;
  fleet.userData.launchDraw = true;
  fleet.receiveShadow = true;
  fleet.instanceMatrix.setUsage(T.DynamicDrawUsage);
  fleet.userData.movingScenery = true;
  fleet.boundingSphere = new T.Sphere(v(0, 14, 0), radius);
  group.add(fleet);
  const matrix = new T.Matrix4();
  const update = (t) => {
    if (!group.visible) return;
    for (let i = 0; i < count; i++) {
      place(matrix, t, i);
      fleet.setMatrixAt(i, matrix);
    }
    fleet.instanceMatrix.needsUpdate = true;
  };
  update(0);
  return { fleet, update };
}

function freight(group, id) {
  const { box, tube, build } = kit();
  box(0, 12.02, 0, 12.1, 0.36, 2.9, iron);
  box(0, 11.92, 0, 12.7, 0.23, 0.5, iron);
  box(0, 13.94, 0, 11.85, 3.46, 2.88, 0xe8e6dc, "column");
  for (const side of both) {
    for (let i = -12; i <= 12; i++)
      box(0.45 * i, 13.92, side * 1.47, 0.115, 3.22, 0.12, 0xbebcb1);
    for (const y of [12.31, 15.54])
      box(0, y, side * 1.44, 11.89, 0.18, 0.22, 0xfff9e8);
    box(-3.82, 14.55, side * 1.55, 2.72, 0.62, 0.09, trim);
    for (const x of [4.4, 4.68, 5.35])
      box(x, 14.18, side * 1.55, 0.16, 1.8, 0.08, trim);
    box(side * 5.84, 13.91, 0, 0.22, 3.51, 3.02, 0xb6b3aa);
    box(side * 4.5, 11.63, 0, 2.6, 0.4, 2.18, iron);
    for (const axle of [3.8, 5.2])
      for (const wheel of both)
        tube(
          [
            v(side * axle, 11.43, wheel * 0.67),
            v(side * axle, 11.43, wheel * 1.02),
          ],
          0.46,
          0x242323,
          8,
        );
  }
  const { fleet, update } = vehicles(
    group,
    build("container-wagons"),
    6,
    46,
    (m, t, i) => {
      const distance = T.MathUtils.euclideanModulo(
        i * 12.7 + t * (id === 1 ? -11 : 9.75),
        76.2,
      );
      m.makeTranslation(distance - 38.1, 0, 0);
    },
  );
  for (const [i, paint] of [
    0xb94023, 0x21677a, 0xe0a133, 0x904531, 0x35546a, 0xbaa07e,
  ].entries())
    fleet.setColorAt(i, new T.Color(paint));
  return update;
}

function lift(group, slope) {
  const { bar, box, tube, build } = kit();
  const cable = (x) => 15.2 + slope * x + 0.004 * x * x;
  for (const side of both) {
    const x = 23 * side,
      y = cable(x);
    box(x, y - 24, 0, 1.08, 46, 1.23, 0x596168, "column");
    box(x, y - 26, 0, 2.13, 33, 2.3, 0x797f83, "column");
    box(x, y - 9.49, 0, 2.42, 0.36, 2.45, trim);
    for (let j = 2; j < 10; j += 2) box(x, y - j, 0, 1.19, 0.16, 1.38, iron);
    box(x, y - 0.84, 0, 1.4, 0.48, 6.6, iron);
    box(x, y - 0.54, 0, 1.51, 0.15, 6.7, trim);
    box(x, y - 0.08, 0, 0.3, 0.78, 0.3, signal);
    for (const sign of both) {
      bar(v(x, y - 4, 0), v(x, y - 0.91, sign * 2.84), 0.24, 0.28, iron);
      box(x, y - 0.36, sign * 2.3, 3.4, 0.28, 0.42, iron);
      for (let i = -2; i <= 2; i++)
        tube(
          [
            v(x + 0.65 * i, y - 0.16, sign * 2.3 - 0.19),
            v(x + 0.65 * i, y - 0.16, sign * 2.3 + 0.19),
          ],
          0.19,
          0x676564,
          8,
        );
    }
    const end = side * 39,
      h = cable(end);
    // The machinery deck rests on paired, braced piers sunk below the ice.
    box(end, h - 5.94, 0, 9.62, 0.85, 9.51, iron);
    box(end, h - 5.51, 0, 9.76, 0.17, 9.63, trim);
    for (const sign of both) {
      const foot = end + sign * 2.98;
      box(foot, h - 28, 0, 1.54, 44, 7.38, 0x838687, "column");
      for (let k = 0; k < 4; k++) {
        const top = h - 6.1 - k * 5.23;
        bar(
          v(foot, top, 0),
          v(end - sign * 2.98, top - 5.23, 0),
          0.55,
          0.48,
          iron,
        );
        box(foot, top - 4.98, 0, 1.78, 0.48, 7.69, 0x515e66);
      }
      // Recessed lift bays, lintels and bullwheel guards.
      box(end - side * 4.32, h - 2.21, sign * 2.3, 0.16, 5.44, 3.52, 0x182129);
      box(end - side * 4.44, h - 0.48, sign * 3.98, 0.39, 1.06, 0.29, signal);
    }
    box(end, h - 2.55, 0, 8.6, 6.1, 8.8, 0x8a3428, "column");
    box(end, h + 0.64, 0, 9.42, 0.58, 9.35, 0xedf7ff, "column");
    for (const face of both) {
      box(end, h - 2.1, face * 4.45, 7.91, 1.96, 0.2, glass);
      for (let k = -3; k <= 3; k++)
        box(end + k * 1.25, h - 2.1, face * 4.59, 0.09, 2.12, 0.12, trim);
      box(end, h - 3.17, face * 4.52, 8.54, 0.25, 0.41, trim);
      box(end, h - 4.74, face * 4.94, 9.15, 0.19, 1.33, iron);
      box(end, h - 3.78, face * 5.51, 9.12, 0.082, 0.083, iron);
      for (let k = -4; k <= 4; k++)
        box(end + k * 1.11, h - 4.22, face * 5.51, 0.068, 0.99, 0.068, iron);
    }
    tube(
      Array.from({ length: 41 }, (_, i) =>
        v(i * 2 - 40, cable(i * 2 - 40), side * 2.3),
      ),
      0.08,
      iron,
    );
  }
  group.add(build("cableway"));
  const car = kit(),
    red = 0xe32e14;
  car.box(0, -1, 0, 0.17, 2, 0.24, iron);
  car.box(0, -0.05, 0, 1.31, 0.32, 0.36, iron);
  car.box(0, -3.03, 0, 3.06, 2.64, 2.25, glass, "column");
  car.box(0, -3.99, 0, 3.28, 1.09, 2.46, red, "column");
  car.box(0, -3.51, 0, 3.32, 0.13, 2.48, trim);
  car.box(0, -1.81, 0, 3.3, 0.37, 2.49, red, "column");
  car.box(0, -1.59, 0, 3.12, 0.14, 2.32, trim);
  for (const side of both) {
    for (const x of [-1.47, -0.54, 0.54, 1.47])
      car.box(x, -2.7, side * 1.12, 0.09, 1.62, 0.1, iron);
    car.box(0, -3.03, side * 1.16, 0.068, 2.05, 0.08, iron);
    car.box(0, -4.55, side * 0.86, 2.85, 0.12, 0.21, iron);
  }
  return vehicles(group, car.build("gondolas"), 4, 43, (m, t, i) => {
    const dir = i % 2 ? 1 : -1,
      x =
        dir *
        (((t * 4.6 + Math.floor(i / 2) * 39 + (slope > 0 ? 29 : 15)) % 78) -
          39);
    m.makeTranslation(x, cable(x), dir * 2.3);
  }).update;
}

function lookout(group, x) {
  const { box, bar, build } = kit();
  const point = (i, y, j) =>
    v(x + i * (3.43 - 0.088 * y), y, j * (3.43 - 0.088 * y));
  for (const sign of both) {
    for (const end of both) {
      bar(point(sign, -12, end), point(sign, 14, end), 0.48, 0.48, tar);
      for (let y = -2; y < 14; y += 4) {
        bar(point(sign, y, end), point(sign, y + 4, -end), 0.18, 0.22, wood);
        bar(point(sign, y, end), point(-sign, y + 4, end), 0.18, 0.22, wood);
        bar(point(sign, y, end), point(-sign, y, end), 0.26, 0.32, tar);
      }
    }
    for (const h of [14.64, 15.18]) {
      box(x, h, sign * 3.72, 7.55, 0.12, 0.12, wood);
      box(x + sign * 3.72, h, 0, 0.12, 0.12, 7.55, wood);
    }
    for (let k = -3; k <= 3; k++) {
      const a = k * 1.21;
      box(x + a, 14.62, sign * 3.72, 0.1, 1.17, 0.1, tar);
      box(x + sign * 3.72, 14.62, a, 0.1, 1.17, 0.1, tar);
    }
    for (let k = -2; k <= 2; k++) {
      box(x + k * 1.22, 16.19, sign * 2.42, 0.13, 2.19, 0.13, wood);
      box(x + sign * 2.42, 16.19, k * 1.22, 0.13, 2.19, 0.13, wood);
    }
    bar(v(x, 18.75, 0), v(x + sign * 3.63, 17.29, 0), 7.22, 0.29, 0x393d39);
  }
  for (let i = 0; i < 4; i++) {
    const dir = i % 2 ? 1 : -1;
    for (let j = 0; j < 16; j++)
      box(
        x + dir * (j * 0.23 - 1.72),
        i * 4 + j * 0.25 - 1.88,
        dir * 0.72,
        0.31,
        0.13,
        1.36,
        wood,
      );
    bar(
      v(x - dir * 1.95, i * 4 - 2.24, dir * 0.72),
      v(x + dir * 1.95, i * 4 + 1.81, dir * 0.72),
      0.22,
      0.25,
      tar,
    );
    box(x + dir * 1.96, i * 4 + 1.97, 0, 0.6, 0.18, 3, tar);
  }
  box(x, 14, 0, 7.75, 0.4, 7.75, wood);
  box(x, 14.73, 0, 5.07, 1.14, 5.07, tar);
  box(x, 16.22, 0, 4.81, 1.95, 4.81, glass);
  box(x, 17.26, 0, 5.61, 0.32, 5.61, wood);
  box(x, 20.26, 0, 0.14, 4.81, 0.14, iron);
  box(x, 22.71, 0, 0.28, 0.41, 0.28, signal);
  for (const y of [21.15, 21.94]) box(x, y, 0, 1.65, 0.09, 0.1, iron);
  group.add(build("fire-lookout"));
}

function lighthouse(group, x) {
  const { bar, tube, box, build } = kit();
  const ring = (y, r, a) => v(x + r * Math.cos(a), y, r * Math.sin(a));
  const drum = (y, h, r, color) =>
    tube([v(x, y, 0), v(x, y + h, 0)], r, color, 24);
  drum(-14, 16, 8.6, 0x776e62);
  drum(1.61, 0.41, 8.92, 0xbab3a1);
  box(x, 1.95, 0, 12.2, 0.21, 12.2, 0xc5c0af);
  drum(2, 1.31, 4.52, 0x574e47);
  for (let i = 0; i < 6; i++) {
    const y = 3.25 + i * 3.62;
    drum(y, 3.64, 4.1 - i * 0.35, i % 2 ? 0xbe3624 : 0xfff9dc);
    drum(y - 0.09, 0.19, 4.17 - i * 0.35, 0xd6c5ae);
    for (let j = 0; j < 4; j++) {
      const a = ((j + i * 0.5) * Math.PI) / 2;
      bar(
        ring(y + 1.04, 4.08 - i * 0.35, a),
        ring(y + 2.6, 4.08 - i * 0.35, a),
        0.54,
        0.54,
        iron,
      );
    }
  }
  drum(24.96, 0.68, 3.7, iron);
  drum(25.61, 0.44, 2.09, 0x9c2418);
  drum(26, 2.61, 1.53, signal);
  drum(28.52, 0.27, 2.31, iron);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    bar(ring(25.6, 3.49, a), ring(26.88, 3.49, a), 0.1, 0.1, trim);
    bar(ring(25.71, 1.84, a), ring(28.59, 1.84, a), 0.14, 0.14, iron);
    bar(ring(28.75, 2.16, a), v(x, 30.54, 0), 0.88, 0.21, 0x913322);
    bar(ring(2, 8.31, a), ring(2.79, 8.31, a), 0.35, 0.35, iron);
  }
  for (const y of [26.18, 26.86])
    tube(
      Array.from({ length: 33 }, (_, i) => ring(y, 3.49, (i * Math.PI) / 16)),
      0.068,
      trim,
      6,
    );
  drum(30, 1.93, 0.14, iron);
  box(x, 31.92, 0, 0.28, 0.29, 0.28, signal);
  group.add(build("harbour-light"));
}

export function landmarks(scene, track, chunks) {
  const motion = [];
  const site = (s, build) => {
    const group = new T.Group();
    group.name = "track-landmark";
    group.matrixAutoUpdate = false;
    group.matrix.copy(levelFrame(track, s).basis);
    group.matrixWorldNeedsUpdate = true;
    const update = build(group);
    if (update) motion.push(update);
    chunks.push({ first: s, group });
    scene.add(group);
  };
  const id = track.id;
  if (id < 3) site(crossings[id], (g) => freight(g, id));
  if (id === 3) {
    site(1108, (g) => lift(g, 0.112));
    site(1633, (g) => lift(g, -0.148));
  }
  if (id === 4) {
    site(818, (g) => lookout(g, -16));
    site(1944, (g) => lookout(g, 17));
  }
  if (id === 5) site(932, (g) => lighthouse(g, -34));
  return (t) => {
    for (const update of motion) update(t);
  };
}
