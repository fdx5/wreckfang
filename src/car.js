import { fittedRim } from "./rims.js";
import { wheelArches } from "./wheel-arch.js";
import { markWheels } from "./wheel-motion.js";
import { underframe, axleStations } from "./underframe.js";
import contacts from "./contact-data.js";
import { tint } from "./contact.js";
import { coachwork, competition } from "./coachwork.js";
import { muzzleKit, receiver } from "./barrels.js";
import { bodyFinish } from "./impact.js";
import { lamps, optics } from "./lamps.js";
import { tablet, tessellation } from "./device.js";
import { cockpit, coatGlass, glazingPatch } from "./glazing.js";
import { special } from "./fleet.js";
import { builds } from "./race.js";
import { phantom } from "./phantom.js";
import { dress } from "./bodyshell.js";
import { machined } from "./machined.js";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { livery, accessories } from "./custom.js";
import { finishAt, byId, startNumber } from "./catalog.js";
import { paint } from "./race.js";

export function texture(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const half = Math.PI / 2;
const steel = 0x737982,
  carbon = 0x12151b,
  dark = 0x060810,
  rubber = 0x161517,
  chrome = 0xc2c7cb;
// Batch rigid faces by material, maintaining independent local pivots for loose panels.
export function vehicle(
  kit,
  id = 0,
  colorIndex = id,
  wear = null,
  equipped = {},
  modelled = null,
) {
  const { fine } = tessellation;
  const root = new T.Group(),
    shell = new T.Group(),
    parts = {},
    wheels = [];
  root.add(shell);
  const body =
      colorIndex < 8
        ? paint[colorIndex]
        : new T.Color(finishAt(colorIndex).base).getHex(),
    accent = id === 0 ? 0xff5309 : 0xffb819,
    stripe = [1, 2, 4, 5].includes(colorIndex) ? carbon : 0xffecd2;
  const mats = {
    paint: new T.MeshPhysicalMaterial({
      clearcoat: 0.96,
      clearcoatRoughness: 0.083,
      map: wear,
      metalness: kit === 6 ? 0.32 : 0.48,
      roughness: kit === 6 ? 0.354 : 0.248,
      vertexColors: true,
      side: T.DoubleSide,
    }),
    trim: new T.MeshStandardMaterial({
      metalness: 0.56,
      roughness: 0.369,
      vertexColors: true,
      side: T.DoubleSide,
    }),
    glass: new T.MeshStandardMaterial({
      metalness: 0.63,
      roughness: 0.058,
      vertexColors: true,
      side: T.DoubleSide,
    }),
    tire: new T.MeshStandardMaterial({
      metalness: 0.07,
      roughness: 0.88,
      vertexColors: true,
    }),
    light: new T.MeshBasicMaterial({ vertexColors: true }),
  };
  const heat = { value: 0 };
  if (modelled && !id)
    mats.weapon = machined(mats.trim.clone(), modelled.probe, heat);
  let arrays = {};
  function add(geo, col, x, y, z, rx = 0, ry = 0, rz = 0, type = "trim") {
    let g = geo.index ? geo.toNonIndexed() : geo;
    g.rotateX(rx);
    g.rotateY(ry);
    g.rotateZ(rz);
    g.translate(x, y, z);
    if (col != null || !g.attributes.color) {
      const a = new Float32Array(g.attributes.position.count * 3),
        rgb = new T.Color(col);
      for (let i = 0; i < a.length; i += 3) rgb.toArray(a, i);
      g.setAttribute("color", new T.BufferAttribute(a, 3));
    }
    if (type === "paint") {
      const pos = g.attributes.position,
        uv = [];
      for (let i = 0; i < pos.count; i++) {
        uv.push(
          (pos.getX(i) + pos.getZ(i) * 0.62) * 0.26 + 0.5,
          (pos.getY(i) + pos.getZ(i) * 0.19) * 0.55,
        );
      }
      g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    } else g.deleteAttribute("uv");
    (arrays[type] ??= []).push(g);
  }
  function box(
    col,
    x,
    y,
    z,
    w,
    h,
    d,
    rad = 0,
    type = "trim",
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    add(
      rad
        ? new RoundedBoxGeometry(
            w,
            h,
            d,
            type === "paint" && !id ? (fine ? 5 : 3) : fine && !id ? 2 : 1,
            rad,
          )
        : new T.BoxGeometry(w, h, d),
      col,
      x,
      y,
      z,
      rx,
      ry,
      rz,
      type,
    );
  }
  function cyl(col, x, y, z, r, d, axis = "x", type = "trim", sides = 24) {
    add(
      new T.CylinderGeometry(
        r,
        r,
        d,
        fine
          ? sides < 10
            ? sides
            : Math.ceil(sides * (id ? 1 : r > 0.12 ? 2.4 : 1.4))
          : id
            ? Math.min(14, sides)
            : sides,
      ),
      col,
      x,
      y,
      z,
      axis === "z" ? half : 0,
      0,
      axis === "x" ? half : 0,
      type,
    );
  }
  function face(pts, col, type = "paint") {
    if (type === "glass" && pts.length === 4) {
      add(glazingPatch(pts), col, 0, 0, 0, 0, 0, 0, type);
      for (let j = 0; j < 4; j++)
        beam(pts[j], pts[(j + 1) % 4], 0.019, 0x10141c);
      return;
    }
    const geo = new T.BufferGeometry(),
      v = [];
    for (let i = 1; i < pts.length - 1; i++)
      v.push(...pts[0], ...pts[i], ...pts[i + 1]);
    geo.setAttribute("position", new T.Float32BufferAttribute(v, 3));
    geo.computeVertexNormals();
    add(geo, col, 0, 0, 0, 0, 0, 0, type);
  }
  function finish(group, x = 0, y = 0, z = 0) {
    for (const [type, geos] of Object.entries(arrays)) {
      const g = mergeGeometries(geos);
      if (type !== "tire")
        g.setAttribute("skin", g.attributes.position.clone());
      g.translate(-x, -y, -z);
      const m = new T.Mesh(g, mats[type]);
      m.castShadow = type !== "light" && (!id || type !== "trim");
      m.receiveShadow = true;
      group.add(m);
    }
    group.position.set(x, y, z);
    arrays = {};
    return group;
  }
  function part(name, x, y, z) {
    const g = finish(new T.Group(), x, y, z);
    g.name = name;
    shell.add(g);
    parts[name] = g;
    return g;
  }
  function beam(a, b, r, col) {
    const v = new T.Vector3(...a),
      dir = new T.Vector3(...b).sub(v),
      center = v.clone().addScaledVector(dir, 0.5);
    const g = new T.CylinderGeometry(
      r,
      r,
      dir.length(),
      fine ? (id ? 10 : 16) : 8,
    );
    g.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        dir.normalize(),
      ),
    );
    add(g, col, ...center.toArray());
  }
  const number = id
    ? String([27, 16, 88, 31, 7, 44, 63, 92][id]).padStart(2, "0")
    : startNumber(equipped);
  function plateMap(text) {
    if (text.length > 2 && !id)
      return texture(768, 240, (c) => {
        for (const [edge, colour] of [
          [0, "#8c9294"],
          [4, "#171d22"],
          [10, "#c5c5b1"],
          [14, "#101722"],
        ]) {
          c.fillStyle = colour;
          c.fillRect(edge, edge, 768 - edge * 2, 240 - edge * 2);
        }
        c.textAlign = "center";
        c.font = "bold 31px Arial";
        c.fillStyle = "#e5c892";
        c.fillText("R E D   R O C K   C O U N T Y", 384, 52, 477);
        c.fillStyle = "#c46a32";
        c.fillRect(77, 26, 54, 29);
        c.fillStyle = "#f1d8a9";
        c.fillRect(637, 26, 54, 29);
        c.font = "900 22px Arial";
        c.fillText("RR", 104, 49);
        c.fillStyle = "#28292b";
        c.fillText("WF", 664, 49);
        c.font = "900 168px Arial";
        for (const [y, colour] of [
          [207, "#020407"],
          [202, "#99958b"],
          [198, "#f8efdb"],
        ]) {
          c.fillStyle = colour;
          c.fillText(text, 384, y, 580);
        }
      });
    return texture(256, 112, (c) => {
      const badge = text.length > 2;
      c.fillStyle = badge ? "#101722" : "#ede4c7";
      c.fillRect(0, 0, 256, 112);
      c.fillStyle = badge ? "#dfc99f" : "#15171d";
      c.fillRect(0, 0, 256, 21);
      c.fillStyle = badge ? "#212121" : "#f3e6c8";
      c.font = "bold 17px Arial";
      c.textAlign = "center";
      c.fillText(
        badge ? "RED ROCK COUNTY" : "WRECKFANG    /    WORKS",
        128,
        16,
      );
      c.fillStyle = badge ? "#f9eed0" : "#16191c";
      c.font = badge ? "900 81px Arial" : "italic 900 85px Arial";
      c.fillText(text, 128, 98, 224);
      if (!badge) {
        c.fillStyle = "#f45c18";
        c.fillRect(0, 21, 19, 91);
        c.fillRect(237, 21, 19, 91);
      }
    });
  }
  function decal(parent, text, w, h, x, y, z, angle = 0) {
    const map = plateMap(text);
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshStandardMaterial({
        map,
        metalness: 0.14,
        roughness: 0.4,
        emissiveMap: map,
        emissive: text.length > 2 ? 0x323738 : 0x787878,
      }),
    );
    m.position.set(x, y, z);
    m.rotation.y = angle;
    if (!id && text.length > 2) {
      m.receiveShadow = true;
      const plate = m.material;
      plate.bumpMap = map;
      plate.bumpScale = 0.0011;
      plate.onBeforeCompile = (s) => {
        s.fragmentShader = s.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
          vec2 lampDelta=vec2((abs(vMapUv.x-.5)-.255)*3.25,1.-vMapUv.y);
          float width=.18+.32*lampDelta.y;
          float falloff=exp(-pow(abs(lampDelta.x)/width,2.))/(1.+6.*lampDelta.y*lampDelta.y);
          outgoingLight+=diffuseColor.rgb*vec3(.32,.368,.41)*falloff;
          #include <opaque_fragment>`,
        );
      };
    }
    parent.add(m);
  }
  const spec = builds[kit];
  root.scale.x = spec.breadth;
  const tools = {
    body,
    stripe,
    accent,
    add,
    box,
    cyl,
    beam,
    finish,
    part,
    shell,
    number,
    plateMap,
    decal,
    face,
  };
  // Imported bodies already have a shell, glass and a cockpit. Do not
  // build a second complete car only to discard it at the end of assembly.
  if (modelled) {
    if (!id && kit <= 1) coachwork(kit, id, tools, true);
  } else if ([0, 1, 7].includes(kit)) coachwork(kit, id, tools);
  else {
    if (kit === 2) phantom(tools);
    else special(kit, tools, !id);
    competition(kit, id, tools);
    optics(kit, tools);
  }
  if (!modelled) cockpit(kit, { box, beam, add, finish, shell });
  const guns = {};
  for (const s of [-1, 1]) {
    const x = s * spec.mount[0];
    receiver(s, !id, { add, box, cyl, fitted: !!modelled });
    const gun = (guns[s] = finish(new T.Group()));
    gun.position.x = x;
    gun.name = "barrel";
    gun.position.y = spec.mount[1];
    gun.scale.set(kit === 2 ? 0.71 : 1, kit === 2 ? 0.65 : 1, spec.mount[2]);
    gun.position.z = -2.35 + spec.mount[2];
    gun.userData.home = gun.position.z;
    shell.add(gun);
    anchorWear(gun, gun);
  }
  // Tint the actual rim lip, dished spokes and hub. No second hoop or
  // material per wheel; both follow the existing wheel LOD and pivots.
  const rimLevel = byId[equipped.rim]?.level ?? 0;
  const rimFinish = [
    null,
    0xcad2e1,
    0xffb22f,
    0xf26324,
    0x1e89ff,
    0xdc1646,
    0xfdf9ff,
  ][rimLevel];
  const tire = byId[equipped.tire]?.level || 0;
  const tireColor = [0xefe7c8, 0x65ddfa, 0xffc427, 0xff4840, 0xb994ff][tire];
  // Independent wheels, drilled rotors, recessed rims and spoke faces.
  // Keep the full wheel profile on the player. Match distant bead and rim
  // loops to the opponent tyre's 22 radial segments.
  const ring = fine ? 40 : 22;
  const rimLoop = (radius, tube, segments) =>
    new T.TorusGeometry(
      radius,
      tube,
      fine ? (id ? 5 : 8) : id ? 4 : 5,
      id ? ring : fine ? 80 : segments,
    );
  for (let x of [-0.945, 0.945])
    for (const z of axleStations(kit, spec)) {
      const s = Math.sign(x);
      if (modelled && id) {
        const pivot = new T.Group();
        pivot.position.set(x, spec.rim, z);
        root.add(pivot);
        wheels.push(pivot);
        continue;
      }
      const profile = [
        [0.276, -0.164],
        [0.366, -0.181],
        [0.4, -0.174],
        [0.428, -0.15],
        [0.439, -0.114],
        [0.442, 0],
        [0.439, 0.114],
        [0.428, 0.15],
        [0.4, 0.174],
        [0.366, 0.181],
        [0.276, 0.164],
      ];
      add(
        new T.LatheGeometry(
          profile.map((p) => new T.Vector2(...p)),
          id ? ring : fine ? 88 : 44,
        ),
        0x202023,
        0,
        0,
        0,
        0,
        0,
        half,
        "tire",
      );
      // The tyre shader already cuts the longitudinal tread channels.
      if (modelled && !id)
        add(
          new T.CircleGeometry(0.297, 28),
          0x181b21,
          -0.147 * s,
          0,
          0,
          0,
          -s * half,
          0,
          "tire",
        );
      // Keep concentric rotor wear and drill marks flush with the visible
      // disc face. No hidden side walls or back caps behind the spokes.
      cyl(modelled ? 0x2a2b2e : 0x434346, 0.181 * s, 0, 0, 0.334, 0.019);
      cyl(dark, 0.196 * s, 0, 0, 0.308, 0.018);
      cyl(modelled ? 0xa8a6a2 : 0x686363, 0.199 * s, 0, 0, 0.245, 0.013);
      if (!id)
        for (const r of [0.127, 0.169, 0.202, 0.235, 0.245])
          add(
            new T.RingGeometry(r - 0.002, r + 0.002, 36),
            modelled ? 0x77767a : 0x303034,
            s * 0.207,
            0,
            0,
            0,
            half,
          );
      cyl(dark, s * 0.209, 0, 0, 0.124, 0.012);
      add(rimLoop(0.299, 0.013, 40), dark, 0.216 * s, 0, 0, 0, half);
      add(rimLoop(0.351, 0.008, 42), 0x343437, 0.178 * s, 0, 0, 0, half);
      if (!id)
        for (let j = 0; j < 32; j++) {
          let a = (j * Math.PI) / 16;
          add(
            new T.CircleGeometry(0.009, 6),
            dark,
            0.208 * s,
            0.222 * Math.sin(a),
            0.222 * Math.cos(a),
            0,
            s * half,
          );
        }
      add(
        rimLoop(0.317, rimFinish ? 0.017 : 0.014, 40),
        rimFinish ?? 0x858889,
        (rimFinish ? 0.218 : 0.212) * s,
        0,
        0,
        0,
        half,
      );
      if (id)
        add(rimLoop(0.379, 0.013, 38), 0x0d0e10, 0.172 * s, 0, 0, 0, half);
      const spokes = [5, 7, 6, 15, 6, 5, 8, 12][kit];
      const rimColor =
        rimFinish ??
        [
          modelled ? 0x9a9ea4 : 0x60646a,
          modelled ? 0x7d7c79 : 0x433e38,
          modelled ? 0xb09a78 : 0xa48662,
          0x20242c,
          0xe1a431,
          0xb0aba5,
          0x6b675b,
          0xe7e5d3,
        ][kit];
      const offroad = [1, 4, 6].includes(kit);
      if (rimLevel) fittedRim(rimLevel, rimFinish, s, { add, cyl }, fine);
      for (let i = 0; i < spokes && !rimLevel; i++) {
        const a = (i * 2 * Math.PI) / spokes;

        const thickness = offroad
          ? 0.088
          : kit === 5
            ? 0.069
            : kit === 0
              ? 0.054
              : 0.026;
        for (const d of kit === 2 || kit === 0 ? [1, -1] : [1]) {
          const angle = a + d * (kit === 2 ? 0.133 : 0.058);
          // A dished spoke has a broad root, a narrow waist and a machined
          // bevel that catches the rim light as the wheel spins.
          const section = (r, bend, span, depth) => {
            const phi = angle + d * bend;
            return [
              [-0.5, -0.024],
              [-0.5, -0.006],
              [-0.36, 0],
              [0.36, 0],
              [0.5, -0.006],
              [0.5, -0.024],
            ].map(([w, h]) => [
              s * (depth + h),
              r * Math.cos(phi) - span * w * Math.sin(phi),
              r * Math.sin(phi) + span * w * Math.cos(phi),
            ]);
          };
          const rings = [
            section(0.063, -0.034, thickness, 0.24),
            section(0.175, 0.076, thickness * 0.62, 0.231),
            section(0.302, 0.139, thickness * 1.07, 0.244),
          ];
          for (let j = 1; j < rings.length; j++) {
            const a = rings[j - 1],
              b = rings[j];
            for (let k = 0; k < 5; k++) {
              if (id && k !== 2) continue;
              face(
                [a[k], b[k], b[k + 1], a[k + 1]],
                k === 2 ? rimColor : k === 0 || k === 4 ? carbon : chrome,
                "trim",
              );
            }
          }
        }
      }
      if (offroad && !rimLevel) {
        cyl(0x343336, 0.216 * s, 0, 0, 0.163, 0.056);
        add(rimLoop(0.29, 0.022, 36), rimColor, 0.223 * s, 0, 0, 0, half);
      }
      cyl(steel, 0.226 * s, 0, 0, 0.081, 0.048);
      cyl(rimFinish ?? accent, 0.25 * s, 0, 0, 0.052, 0.016);
      if (!id) {
        // Recessed hub socket, machined lip and valve, batched with the rim.
        cyl(steel, 0.261 * s, 0, 0, 0.038, 0.012, "x", "trim", 6);
        cyl(carbon, 0.268 * s, 0, 0, 0.024, 0.003, "x", "trim", 6);
        add(
          new T.RingGeometry(0.307, 0.314, 48),
          chrome,
          0.228 * s,
          0,
          0,
          0,
          half,
        );
        cyl(carbon, 0.241 * s, 0.273, 0.035, 0.009, 0.045, "x", "trim", 8);
        cyl(chrome, 0.265 * s, 0.273, 0.035, 0.01, 0.009, "x", "trim", 8);
      }
      for (let j = 0; j < 5; j++)
        cyl(
          chrome,
          0.251 * s,
          0.066 * Math.cos(j * 1.257),
          0.066 * Math.sin(j * 1.257),
          0.01,
          0.016,
          "x",
          "trim",
          6,
        );
      if (!id)
        for (let j = 0; j < 24; j++)
          cyl(
            offroad ? chrome : carbon,
            (offroad ? 0.251 : 0.225) * s,
            0.28 * Math.cos(j * 0.262),
            0.28 * Math.sin(j * 0.262),
            0.011,
            0.012,
            "x",
            "trim",
            6,
          );
      if (tire) {
        // Raised shoulder stripe and rotating sidewall compound marks.
        add(
          new T.TorusGeometry(0.368, 0.004, 6, 56),
          tireColor,
          s * 0.181,
          0,
          0,
          0,
          half,
        );
        for (let j = 0; j < 2; j++)
          for (let i = 0; i < tire; i++) {
            const a = j * Math.PI + 1.33 + i * 0.115;
            box(
              tireColor,
              s * 0.183,
              0.363 * Math.cos(a),
              0.363 * Math.sin(a),
              0.006,
              0.03,
              0.022,
              0,
              "trim",
              a,
            );
          }
      }
      if (offroad && !tire && fine) {
        // Moulded mud terrain blocks: staggered chevrons over the crown and
        // alternating biters wrapped onto the shoulder.
        const rows = id ? 22 : 34;
        for (let i = 0; i < rows * 2; i++) {
          const side = i % 2 ? 1 : -1,
            a = (i * Math.PI) / rows,
            long = i % 4 < 2;
          box(
            0x17181a,
            side * 0.066,
            0.439 * Math.cos(a),
            0.439 * Math.sin(a),
            0.118,
            0.03,
            0.041,
            id ? 0 : 0.006,
            "tire",
            a,
            side * 0.42,
          );
          box(
            0x151619,
            side * 0.158,
            (long ? 0.428 : 0.433) * Math.cos(a),
            (long ? 0.428 : 0.433) * Math.sin(a),
            0.062,
            long ? 0.052 : 0.036,
            0.047,
            id ? 0 : 0.006,
            "tire",
            a,
            side * -0.12,
            side * -0.34,
          );
        }
      } else if (offroad && !tire)
        for (let i = 0; i < 24; i++) {
          const a = (i * Math.PI) / 12;
          box(
            0x151619,
            0,
            0.433 * Math.cos(a),
            0.433 * Math.sin(a),
            0.374,
            0.031,
            0.073,
            0,
            "tire",
            a,
          );
        }
      const w = finish(new T.Group());
      for (const m of w.children) m.castShadow = m.material === mats.tire;
      // Calipers follow the steering knuckle; the disc rotates inside the pads.
      if (!offroad && !id) {
        const caliper = new T.Mesh(
          new RoundedBoxGeometry(0.048, 0.169, 0.079, 1, 0.014),
          new T.MeshStandardMaterial({
            color: kit === 3 ? 0xffb803 : 0xae2010,
            metalness: 0.32,
            roughness: 0.29,
          }),
        );
        caliper.position.set(0.195 * s, 0, 0.196);
        w.add(caliper);
        caliper.name = "caliper";
      }
      const radius = kit === 5 && z < 0 ? 0.371 : spec.rim;
      const thickness = [
        z > 0 ? 1.23 : 1,
        1.27,
        1.065,
        z > 0 ? 1.39 : 1.19,
        1.146,
        z > 0 ? 1.54 : 0.798,
        1.39,
        1.057,
      ][kit];
      w.scale.set(thickness, radius / 0.444, radius / 0.444);
      w.position.set(spec.width * s, radius, z);
      if (!id && !mats.tire.map) {
        // One shared print follows the curved rubber, rather than a
        // cut-out floating in front of the bead and the brake assembly.
        mats.tire.map = texture(512, 512, (c) => {
          c.translate(256, 256);
          c.fillStyle = "#" + tireColor.toString(16).padStart(6, "0");
          c.font = "bold 16px Arial";
          c.textAlign = "center";
          for (const word of [
            "W R E C K F A N G",
            [
              "R A C I N G   /   R S",
              "T O U R I N G",
              "S E M I   S L I C K",
              "C O M P O U N D",
              "U L T R A",
            ][tire],
          ]) {
            c.save();
            for (let i = 0; i < word.length; i++) {
              c.save();
              c.rotate((i - (word.length - 1) / 2) * 0.062);
              c.fillText(word[i], 0, -221);
              c.restore();
            }
            c.restore();
            c.save();
            c.rotate(Math.PI / 2);
            c.fillStyle = "#827e73";
            c.font = "bold 9px Arial";
            const mould = "ROTATION  >  WF  •  RADIAL";
            for (const ch of mould) {
              c.fillText(ch, 0, -222);
              c.rotate(0.027);
            }
            c.restore();
            c.rotate(Math.PI);
          }
        });
      }
      root.add(w);
      wheels.push(w);
    }
  // One exposed knuckle per wreck in the same batch format as the
  // suspension. Keep it outside the shell so LOD and raycasts skip it.
  cyl(0x2a2725, -0.071, 0, 0, 0.061, 0.215);
  cyl(0x524841, 0, 0, 0, 0.212, 0.034);
  cyl(0x908780, 0.018, 0, 0, 0.202, 0.008);
  cyl(0x4b4542, 0.025, 0, 0, 0.126, 0.027);
  cyl(0x82766b, 0.05, 0, 0, 0.073, 0.046);
  for (let bolt = 0; bolt < 5; bolt++) {
    const angle = bolt * Math.PI * 0.4;
    cyl(
      0x938d80,
      0.054,
      0.098 * Math.cos(angle),
      0.098 * Math.sin(angle),
      0.013,
      0.052,
      "x",
      "trim",
      6,
    );
  }
  box(0x832e17, 0.006, 0.018, 0.176, 0.094, 0.163, 0.071, 0.013);
  const knuckle = finish(new T.Group());
  knuckle.visible = false;
  root.add(knuckle);
  const tyreState = new T.Vector4(0, 1, 0, 0);
  const roadFilm = new T.Vector4(0, 0, 0, 0);
  mats.tire.onBeforeCompile = (s) => {
    s.uniforms.tyreState = { value: tyreState };
    s.uniforms.roadFilm = { value: roadFilm };
    // Slicks on the single seater, and modelled lugs on the off-road cars.
    s.uniforms.compound = {
      value: modelled && [1, 3, 4, 6].includes(kit) && !tire ? 5 : tire,
    };
    s.vertexShader =
      "varying vec3 tyre;uniform vec4 tyreState;varying float squash;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
         tyre=position;
         // Resolve gravity in the spinning wheel's transverse plane.
         // This also works on banked and inverted sections of the deck.
         vec2 down=-vec2(dot(tyreState.xyz,normalize(modelMatrix[1].xyz)),
                         dot(tyreState.xyz,normalize(modelMatrix[2].xyz)));
         float bottom=dot(tyre.yz,down);
         squash=smoothstep(.307,.43,bottom)*tyreState.w;
         transformed.x+=sign(tyre.x)*squash*.009*smoothstep(.115,.165,abs(tyre.x));
         float flatten=min(.015,max(.442-bottom,0.))*squash;
         transformed.yz+=down*flatten*smoothstep(.417,.441,length(tyre.yz));
         `,
      );
    s.fragmentShader =
      "uniform int compound; varying vec3 tyre;varying float squash;uniform vec4 roadFilm;\n" +
      s.fragmentShader
        .replace("#include <map_fragment>", "")
        .replace(
          "#include <color_fragment>",
          `
     #include <color_fragment>
     float tread=smoothstep(.391,.423,length(tyre.yz));
     float tile=atan(tyre.y,tyre.z)*10.186+abs(tyre.x)*3.8;
     float groove=1.-smoothstep(.021,.115,abs(fract(tile)-.5));
     float line=1.-smoothstep(.023,.094,abs(fract(tyre.x*14.)-.5));
     // Road tread: slanted sipes cut the shoulders, four channels circle the
     // tyre and the centre ribs stay continuous.
     if(compound==0){
       float across=abs(tyre.x);
       float slant=atan(tyre.y,tyre.z)*11.141+tyre.x*9.;
       groove=(1.-smoothstep(.03,.075+fwidth(slant),abs(fract(slant)-.5)))*smoothstep(.066,.072,across);
       groove=max(groove,.55*(1.-smoothstep(.02,.05+fwidth(slant),abs(fract(slant*2.)-.5)))*smoothstep(.02,.024,across)*(1.-smoothstep(.05,.054,across)));
       line=max(1.-smoothstep(.004,.0065,abs(across-.061)),1.-smoothstep(.003,.0055,abs(across-.014)));
     }
     if(compound==5){groove=0.;line=.12;}
     if(compound==1) groove=max(groove,1.-smoothstep(.055,.12,abs(fract(tile*2.)-.5)));
     if(compound==2){line=1.-smoothstep(.005,.014,abs(abs(tyre.x)-.078));groove*=smoothstep(.08,.12,abs(tyre.x));}
     if(compound==3){line=1.-smoothstep(.012,.021,abs(tyre.x));groove*=.35;}
     if(compound==4){line=1.-smoothstep(.003,.009,abs(abs(tyre.x)-.113));groove=0.;}
     float treadMask=1.-smoothstep(.16,.65,fwidth(tile));
     float sipes=mix(.12,groove,treadMask);
     float channels=max(line,sipes)*tread;
     float sideRing=length(tyre.yz);
     float rib=1.-smoothstep(.001,.004+fwidth(sideRing),abs(sideRing-.383));
     float mould=1.-smoothstep(.001,.003+fwidth(sideRing),abs(sideRing-.365));
     float ridges=sin(tile*18.84956)*(1.-smoothstep(.06,.19,fwidth(tile)));
     float shoulder=smoothstep(.365,.38,sideRing)*(1.-tread);
     diffuseColor.rgb*=(1.19+.39*tread-1.04*channels+.3*rib-.23*mould+.24*shoulder*ridges);
     float printRelief=0.;
     #ifdef USE_MAP
     vec2 printUv=vec2(-sign(tyre.x)*tyre.z,tyre.y)/.879+.5;
     vec4 ink=texture2D(map,printUv);
     printRelief=ink.a*smoothstep(.149,.172,abs(tyre.x))*smoothstep(.36,.382,sideRing);
     diffuseColor.rgb=mix(diffuseColor.rgb,ink.rgb*.56,printRelief);
     #endif
     // Road dust lodges in tread channels and the lower shoulder.
     float deposit=clamp((.14+.27*channels+.48*shoulder+.11*ridges)*roadFilm.a,0.,.84);
     diffuseColor.rgb=mix(diffuseColor.rgb,roadFilm.rgb,deposit);
     diffuseColor.rgb*=1.-.45*squash;
    `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.67+.17*channels-.11*rib+.06*tread-.08*shoulder*ridges,.49,.94);
      roughnessFactor=mix(roughnessFactor,.34+.23*channels,clamp(-roadFilm.a,0.,1.));
      `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
      #include <normal_fragment_maps>
      vec3 tx=dFdx(-vViewPosition),ty=dFdy(-vViewPosition);
      vec3 aRubber=cross(ty,normal),bRubber=cross(normal,tx);
      float relief=.0016*rib-.0048*channels*treadMask+.00082*printRelief;
      float detRubber=dot(tx,aRubber);
      normal=normalize(normal-sign(detRubber)*(dFdx(relief)*aRubber+dFdy(relief)*bRubber)/max(abs(detRubber),1.e-7));
      `,
        );
  };
  if (!modelled && kit === 6) sculptCab(shell);
  // Keep the load-bearing frame attached when the outer bumper and hatch tear away.
  // Merge it with the existing trim mesh so it costs no extra draw calls.
  let nozzle;
  if (!modelled) {
    nozzle = underframe(kit, id, spec, tools);
    const trim = shell.children.find((m) => m.material === mats.trim);
    if (trim) {
      const prev = trim.geometry;
      const frame = mergeGeometries(arrays.trim);
      frame.setAttribute("skin", frame.attributes.position.clone());
      trim.geometry = mergeGeometries([prev, frame]);
      prev.dispose();
      frame.dispose();
      arrays = {};
    } else finish(shell);
  }
  const damage = { value: 0 };
  const outlet = new T.Vector4(0, 0, 0, 0);
  if (modelled && !id && !equipped.decal && [0, 1, 3, 7].includes(kit))
    mats.paint.userData.worksStripe = stripe;
  coatGlass(mats.glass, kit, damage);
  // Project the trim pattern from the undeformed chassis position. Skip
  // sub-pixel weave on distant rivals and use the same paint pass in the pit.
  if (!id && wear)
    mats.trim.onBeforeCompile = (shader) => {
      shader.uniforms.outlet = { value: outlet };
      shader.fragmentShader =
        "#define WF_TAILPIPE\nuniform vec4 outlet;\n" +
        shader.fragmentShader
          .replace(
            "#include <roughnessmap_fragment>",
            `
          #include <roughnessmap_fragment>
          vec2 uvTwill=vec2(panel.x+.64*panel.z,panel.y-.58*panel.z);
          vec2 tow=vec2(uvTwill.x+uvTwill.y,uvTwill.x-uvTwill.y)*64.;
          float visibility=1.-smoothstep(.31,1.12,length(fwidth(tow)));
          float graphite=1.-smoothstep(.019,.084,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));
          vec2 thread=fract(tow);
          float crossOver=step(2.,mod(floor(tow.x)+floor(tow.y),4.));
          float strand=mix(thread.x,thread.y,crossOver);
          float rib=4.*strand*(1.-strand);
          float weave=(rib-.64)*visibility*graphite;
          float polished=(1.-graphite)*smoothstep(.14,.33,diffuseColor.g);
          // Crossed fibres flash alternately under the sky. Anodised
          // collars pick up a thin blue to straw heat band near the outlets.
          float grain=sin(uvTwill.y*628.+.7*sin(uvTwill.x*45.));
          float satin=(1.-smoothstep(.004,.018,fwidth(uvTwill.y)))*grain;
          float band=sin(panel.z*43.+panel.x*7.);
          float titanium=smoothstep(2.19,2.38,panel.z)*(1.-smoothstep(.29,.52,panel.y))*(1.-graphite);
          diffuseColor.rgb*=1.+weave*.56+.12*polished*satin;
          diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.49,.72,1.19),vec3(1.16,.89,.58),.5+.5*band),titanium);
          roughnessFactor=clamp(roughnessFactor-.132*polished-.11*weave,.17,.56);
          vec2 bore=vec2(abs(panel.x)-outlet.x,panel.y-outlet.y);
          float depthInPipe=outlet.z-panel.z;
          float footprint=length(fwidth(panel));
          if(depthInPipe>.008&&depthInPipe<.074&&abs(length(bore)-outlet.w*.835)<outlet.w*.025){
            // Stagger the punched holes. Fade to average coverage at distance.
            float row=(depthInPipe-.008)/.014;
            float column=atan(bore.y,bore.x)*4.456338+.5*mod(floor(row),2.);
            float dist=length(fract(vec2(column,row))-.5);
            float punched=mix(1.-smoothstep(.22,.35,dist),.255,smoothstep(.002,.011,footprint));
            diffuseColor.rgb*=1.-.94*punched;
            roughnessFactor+=.37*punched;
          }
        `,
          )
          .replace(
            "#include <metalnessmap_fragment>",
            `
          #include <metalnessmap_fragment>
          metalnessFactor=mix(metalnessFactor,.86,polished);
        `,
          );
    };
  if (wear)
    mats.paint.onBeforeCompile = (shader) => {
      shader.uniforms.damage = damage;
      shader.uniforms.gtPanels = { value: modelled && !id && kit === 0 };
      shader.uniforms.worksStripe = {
        value: new T.Color(mats.paint.userData.worksStripe ?? 0),
      };
      shader.vertexShader =
        "varying vec3 vWorldCurve;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          `
      #include <begin_vertex>
      // The common shell coordinates keep reflections continuous across
      // panels with different local pivots. Round the painted shoulder.
      float roll=smoothstep(.58,1.08,abs(skin.x));
      float belt=smoothstep(.64,.98,skin.y)*(1.-smoothstep(1.04,1.27,skin.y));
      float haunch=smoothstep(.68,1.83,skin.z)*smoothstep(.53,.98,abs(skin.x));
      float bend=sin(clamp((skin.y-.85)*18.,-3.14,3.14));
      // Flared shoulders and a recessed sill bend the reflected
      // skyline along the stamped belt line, even on straight panels.
      float flank=roll*(1.-smoothstep(1.65,2.32,abs(skin.z)));
      float lower=smoothstep(.26,.51,skin.y)*(1.-smoothstep(.51,.84,skin.y));
      vec3 crease=vec3(sign(skin.x)*.069,bend*.138,.049)*haunch;
      crease+=vec3(sign(skin.x)*.079*lower, .155*bend*belt-.123*lower,skin.z*.042)*flank;
      // Give the tail a convex return below the lip. Use continuous
      // body coordinates so the stripes follow the same reflection.
      float tail=smoothstep(1.9,2.37,skin.z)*smoothstep(.44,.86,skin.y);
      crease+=tail*vec3(.156*skin.x,.19*sin(clamp((skin.y-.94)*12.,-1.57,1.57)),0.);
      // The die leaves a shallow crown along each shoulder. Use shell
      // coordinates to keep it continuous across doors and rear wings.
      float ridge=skin.y-.99-.054*skin.z;
      float returnLip=exp(-ridge*ridge*42.)*smoothstep(.67,1.02,abs(skin.x));
      crease+=vec3(.053*skin.x,-.75*ridge,.019*skin.z)*returnLip;
      vWorldCurve=mat3(modelMatrix)*(vec3(skin.x*(.069+.117*roll*belt),.033*roll*belt,skin.z*.034)+crease);`,
        );
      shader.fragmentShader =
        "varying vec3 vWorldCurve;\n" + shader.fragmentShader;
      shader.fragmentShader =
        "uniform float damage; uniform vec3 worksStripe; uniform bool gtPanels;\n" +
        shader.fragmentShader.replace(
          "#include <color_fragment>",
          `
 #include <color_fragment>
 // The scratched plate belongs to worn panels. Factory enamel is even, so
 // show its scuffs only as the shell takes damage.
 vec3 scuffed=max(vec3(.05),texture2D(map,vMapUv).rgb);
 diffuseColor.rgb*=mix(vec3(.8)/scuffed,vec3(1.),smoothstep(0.,.5,damage));
 // The original twin bands follow the sprung body, even on the new
 // individual panels. An equipped decal replaces the factory graphic.
 if(worksStripe.r>0.){
   float lateralBand=abs(panel.x);
   float aa=max(.001,fwidth(lateralBand));
   float coverageBand=1.-smoothstep(.082-aa,.082+aa,abs(lateralBand-.145));
   float pin=1.-smoothstep(.004-aa,.004+aa,abs(lateralBand-.246));
   float paintMask=smoothstep(.45,.59,panel.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,worksStripe,paintMask*max(coverageBand,.71*pin));
 }
 // Keep the automotive colour underneath a distinct, much smoother clear layer.
 vec2 sampleCell=floor(vMapUv*761.);
 vec2 flakeSeed=fract(sampleCell*vec2(.1031,.11369));
 flakeSeed+=dot(flakeSeed,flakeSeed.yx+33.33);
 float flake=fract((flakeSeed.x+flakeSeed.y)*flakeSeed.x);
 float detailFade=1.-smoothstep(.00068,.0024,length(fwidth(vMapUv)));
 diffuseColor.rgb*=.966+(.05*flake-.025)*detailFade;
 if(gtPanels){
   // The bonnet shuts just inboard of the two swept fender peaks.
   float fender=abs(panel.x)-(.492+.138*(panel.z+1.51));
   float aa=max(.0012,.68*fwidth(fender));
   float closure=(1.-smoothstep(.002-aa,.003+aa,abs(fender)))*min(1.,.004/aa);
   float line=smoothstep(.505,.65,panel.y)*smoothstep(-2.12,-1.99,panel.z)*(1.-smoothstep(-1.03,-.814,panel.z));
   diffuseColor.rgb*=1.-.91*line*closure;
   float mount=length((abs(panel.xz)-vec2(.739,1.09))*vec2(5.1,3.5));
   diffuseColor.rgb*=.56+.44*smoothstep(.16,1.,mount);
 }
 // Damage is uniform for each car, so intact paint skips both reads
 // without introducing a derivative discontinuity at the chip edges.
 float exposed=0.,ash=0.;
 if(damage>0.){
   float patina=texture2D(map,vMapUv*1.65).r;
   ash=damage*smoothstep(.31,.91,1.-patina)*.16;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.023,.014,.011),ash);
   if(damage>.35){
     float stain=texture2D(map,vMapUv*.68+.22).g;
     float chips=1.-smoothstep(.02,.165,patina-.115*damage);
     exposed=.21*chips*smoothstep(.35,.97,damage);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.092,.073,.063)*stain,exposed*.92);
     diffuseColor.rgb+=vec3(.27,.21,.16)*smoothstep(.785,.88,stain)*exposed*damage;
   }
 }
 `,
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <roughnessmap_fragment>",
          `
        #include <roughnessmap_fragment>
        float polishBand=smoothstep(.25,.88,panel.y);
        roughnessFactor=clamp(roughnessFactor+.48*exposed+.09*(flake-.5)*detailFade+.07-.118*polishBand-.044*rain,.115,.93);
      `,
        )
        .replace(
          "#include <clearcoat_normal_fragment_maps>",
          `
        #include <clearcoat_normal_fragment_maps>
        #ifdef USE_CLEARCOAT
        vec2 peel=texture2D(map,vMapUv*12.).rg-.5;
        // Bind microtexture to the stamped panel. Transform surface slopes
        // through the local tangent frame so highlights turn with the car.
        vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
        vec2 ux=dFdx(vMapUv),uy=dFdy(vMapUv);
        vec3 alongY=cross(py,normal),alongX=cross(normal,px);
        vec3 tu=alongY*ux.x+alongX*uy.x;
        vec3 tv=alongY*ux.y+alongX*uy.y;
        float invSpan=inversesqrt(max(1.e-21,max(dot(tu,tu),dot(tv,tv))));
        vec3 orangePeel=(tu*peel.x+tv*peel.y)*invSpan;
        vec3 bent=mat3(viewMatrix)*vWorldCurve;
        clearcoatNormal=normalize(clearcoatNormal+orangePeel*.006+bent*.81);
        normal=normalize(normal+bent*.74);
        // Angle-dependent pigment under the clear coat. Break up highlights
        // at flake scale only inside the camera's sampling limit.
        float grazingCoat=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
        float intactCoat=1.-max(exposed,ash);
        // Dark pigment at face-on angles, cooler reflected light on the shoulder.
        diffuseColor.rgb*=mix(vec3(.92,.92,.93),vec3(.84,1.06,1.36),grazingCoat*intactCoat);
        float shoulder=smoothstep(.62,.89,abs(panel.x))*(1.-smoothstep(.81,1.32,panel.y));
        diffuseColor.rgb*=1.+.138*polishBand-.20*(1.-polishBand)-.135*shoulder;
        // Metallic flakes return light through the pigment twice. Keep
        // the tint on the base layer and let the clear layer reflect white.
        float flop=smoothstep(.06,.81,grazingCoat)*intactCoat*polishBand;
        diffuseColor.rgb*=1.-.32*flop;
        diffuseColor.rgb+=sqrt(diffuseColor.rgb)*vec3(.022,.026,.03)*flop;
        float coverage=1.-smoothstep(.33,1.62,720.*length(abs(ux)+abs(uy)));
        // A linear hash lines the flakes up in rows that read as ripples.
        vec3 grainId=fract(floor(vMapUv*720.).xyx*vec3(.1031,.103,.0973));
        grainId+=dot(grainId,grainId.yzx+33.33);
        vec2 scatter=fract((grainId.xx+grainId.yz)*grainId.zy)-.5;
        float sparkle=coverage*intactCoat*smoothstep(.015,.18,dot(scatter,scatter));
        normal=normalize(normal+invSpan*(tu*scatter.x+tv*scatter.y)*(.032*sparkle));
        roughnessFactor=clamp(roughnessFactor+.024*(1.-coverage)-.024*sparkle,.105,.96);
        // Saturated colour under a transparent top coat. Preserve white
        // decals and bare metal even on the edge facing away from the sun.
        float chroma=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
        float pigment=clamp(intactCoat*smoothstep(.02,.23,chroma),0.,1.);
        // Saturated base coats absorb stray light on both passes through
        // the binder. Keep the dielectric clear layer and vinyl neutral.
        vec3 tintRoot=sqrt(max(diffuseColor.rgb,vec3(0.)));
        diffuseColor.rgb*=mix(vec3(1.),.3+.58*tintRoot,pigment);
        roughnessFactor=mix(roughnessFactor,max(roughnessFactor,.234),pigment*.73);
        #endif
      `,
        );
    };
  // Skin coordinates stay fixed in body space while the visual assembly recoils.
  function anchorWear(group, gun) {
    gun.updateMatrix();
    for (const mesh of group.children) {
      if (mats.weapon && mesh.material === mats.trim)
        mesh.material = mats.weapon;
      mesh.geometry.attributes.skin.applyMatrix4(gun.matrix);
    }
  }
  let current = -1;
  function equip(weapon) {
    if (current === weapon) return;
    for (const side of [-1, 1]) {
      const gun = guns[side];
      const last = gun.getObjectByName("muzzle");
      if (last) {
        last.removeFromParent();
        last.traverse((node) => node.geometry?.dispose());
      }
      const tip = muzzleKit(weapon, side, {
        box,
        cyl,
        finish,
        add,
        detail: !id,
        group: new T.Group(),
      });
      tip.name = "muzzle";
      anchorWear(tip, gun);
      gun.add(tip);
    }
    current = weapon;
  }
  root.userData = {
    tyreState,
    roadFilm,
    outlet,
    heat,
    nozzle,
    knuckle,
    guns,
    parts,
    wheels,
    shell,
    mats,
    wear: damage,
    equip,
  };
  lamps(root, kit, id === 0);
  if (!id && wear) livery(mats.paint, colorIndex, equipped, kit);
  root.userData.finish = bodyFinish(mats, wear, !id, wheels);
  if (!modelled)
    tint(shell, mats, contacts[kit]?.[(fine ? 2 : 0) + (id ? 1 : 0)]);
  equip(spec.weapon);
  if (modelled)
    dress(root, modelled, {
      kit,
      player: !id,
      coat: body,
      tools,
      spec,
      equipped,
      wear,
      probe: modelled.probe,
      rim: rimFinish,
      stripe: tire ? tireColor : 0,
    });
  if (!id || Object.keys(equipped).length)
    accessories(root, spec, equipped, kit, !id, modelled?.probe);
  if (modelled && !id) wheelArches(root, kit, body);
  if (!id && !tablet) markWheels(root.userData);
  return root;
}
// Roll the roof edges and tuck the nose and tail inward. Apply in common
// body coordinates so separately detachable panels meet at the same seams.
function sculptCab(shell) {
  const v = new T.Vector3();
  shell.traverse((mesh) => {
    if (
      !mesh.isMesh ||
      mesh.geometry.type === "PlaneGeometry" ||
      mesh.parent.name === "barrel"
    )
      return;
    const { position, normal } = mesh.geometry.attributes;
    const pivot = mesh.parent.position;
    const smooth = (x, a, b) => T.MathUtils.smoothstep(x, a, b);
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).add(pivot);
      const { x, y, z } = v,
        u = Math.abs(x),
        w = Math.abs(z),
        edge = smooth(u, 0.29, 1.14);
      const arc = smooth(w, 1.55, 2.452);
      const cap = smooth(y, 1.98, 2.74);
      const bulge = Math.exp(-((w - 1.45) ** 2) / 0.19);
      const strength = 0.32;
      v.x *= 1 + strength * (0.057 * bulge - 0.047 * arc - 0.072 * cap);
      v.z -= Math.sign(z) * strength * edge * arc * (z > 0 ? 0.122 : 0.194);
      v.y +=
        strength *
        (bulge * edge * 0.064 -
          cap * u * u * 0.122 -
          (z < 0 ? 0.071 : 0.035) * arc);
      mesh.geometry.attributes.skin?.setXYZ(i, v.x, v.y, v.z);
      v.sub(pivot);
      position.setXYZ(i, v.x, v.y, v.z);
      v.fromBufferAttribute(normal, i);
      v.x +=
        strength *
        Math.sign(x) *
        (0.185 * edge * arc * Math.abs(v.z) + cap * u * 0.2 * v.y);
      v.normalize();
      normal.setXYZ(i, v.x, v.y, v.z);
    }
    mesh.geometry.computeBoundingSphere();
  });
}
