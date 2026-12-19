import contacts from "./contact-data.js";
import { tint } from "./contact.js";
import { coachwork, competition } from "./coachwork.js";
import { muzzleKit } from "./barrels.js";
import { bodyFinish } from "./impact.js";
import { lamps, optics } from "./lamps.js";
import { cockpit, coatGlass, glazingPatch } from "./glazing.js";
import { special } from "./fleet.js";
import { builds } from "./race.js";
import { phantom } from "./phantom.js";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { livery, accessories } from "./custom.js";
import { finishAt, byId } from "./catalog.js";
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
) {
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
  let arrays = {};
  function add(geo, col, x, y, z, rx = 0, ry = 0, rz = 0, type = "trim") {
    let g = geo.index ? geo.toNonIndexed() : geo;
    g.rotateX(rx);
    g.rotateY(ry);
    g.rotateZ(rz);
    g.translate(x, y, z);
    const a = new Float32Array(g.attributes.position.count * 3),
      rgb = new T.Color(col);
    for (let i = 0; i < a.length; i += 3) rgb.toArray(a, i);
    g.setAttribute("color", new T.BufferAttribute(a, 3));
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
        ? new RoundedBoxGeometry(w, h, d, type === "paint" && !id ? 3 : 1, rad)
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
      new T.CylinderGeometry(r, r, d, id ? Math.min(14, sides) : sides),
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
    const g = new T.CylinderGeometry(r, r, dir.length(), 8);
    g.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        dir.normalize(),
      ),
    );
    add(g, col, ...center.toArray());
  }
  const number = String([27, 16, 88, 31, 7, 44, 63, 92][id]).padStart(2, "0");
  function decal(parent, text, w, h, x, y, z, angle = 0) {
    const map = texture(256, 112, (c) => {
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
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshStandardMaterial({
        map,
        metalness: 0.14,
        roughness: 0.4,
        emissiveMap: map,
        emissive: 0x989898,
      }),
    );
    m.position.set(x, y, z);
    m.rotation.y = angle;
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
    decal,
    face,
  };
  if ([0, 1, 7].includes(kit)) coachwork(kit, id, tools);
  else {
    if (kit === 2) phantom(tools);
    else special(kit, tools);
    competition(kit, id, tools);
    optics(kit, tools);
  }
  cockpit(kit, { box, beam, add, finish, shell });
  const guns = {};
  for (const s of [-1, 1]) {
    const x = s * spec.mount[0];
    // Recoiling receiver and a vented muzzle brake above each front fender.
    box(carbon, x, 1.085, -1.382, 0.188, 0.178, 0.47, 0.028);
    box(0x29313b, x, 1.207, -1.393, 0.226, 0.196, 0.68, 0.032);
    box(steel, x, 1.3, -1.375, 0.133, 0.034, 0.503, 0.009);
    for (let j = 0; j < 5; j++)
      box(dark, x, 1.315, -1.43 + 0.06 * j, 0.15, 0.026, 0.03);
    box(accent, x + s * 0.114, 1.24, -1.361, 0.009, 0.044, 0.359);
    for (let j = 0; j < 4; j++) {
      cyl(
        steel,
        x + 0.112 * s,
        1.209,
        -1.59 + j * 0.132,
        0.016,
        0.026,
        "x",
        "trim",
        6,
      );
      box(
        carbon,
        x + 0.116 * s,
        1.156,
        -1.582 + j * 0.121,
        0.014,
        0.042,
        0.072,
        0.004,
      );
    }
    box(steel, x, 1.213, -1.049, 0.176, 0.132, 0.021, 0.014);
    box(carbon, x, 1.213, -1.034, 0.092, 0.064, 0.016, 0.008);
    box(0xff410b, x, 1.217, -1.024, 0.066, 0.018, 0.009, 0, "light");
    const gun = (guns[s] = finish(new T.Group(), x, 1.21, -1.34));
    gun.name = "barrel";
    gun.position.y = spec.mount[1];
    gun.scale.set(kit === 2 ? 0.71 : 1, kit === 2 ? 0.65 : 1, spec.mount[2]);
    gun.position.z = -2.35 + spec.mount[2];
    gun.userData.home = gun.position.z;
    shell.add(gun);
  }
  const tire = byId[equipped.tire]?.level || 0;
  const tireColor = [0xefe7c8, 0x65ddfa, 0xffc427, 0xff4840, 0xb994ff][tire];
  // Independent wheels, drilled rotors, recessed rims and spoke faces.
  for (let x of [-0.945, 0.945])
    for (let z of kit === 6
      ? [-1.593, 0.56, spec.axle]
      : [-spec.axle, spec.axle]) {
      const s = Math.sign(x);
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
          id ? 22 : 44,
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
      if (!id && !tire)
        for (let i = 0; i < 4; i++)
          cyl(0x08090b, -0.124 + i * 0.081, 0, 0, 0.44, 0.01, "x", "tire", 36);
      cyl(0x434346, 0.181 * s, 0, 0, 0.334, 0.019);
      cyl(dark, 0.196 * s, 0, 0, 0.308, 0.018);
      cyl(0x686363, 0.199 * s, 0, 0, 0.245, 0.013);
      if (!id)
        for (const r of [0.127, 0.169, 0.202, 0.235, 0.245])
          add(
            new T.TorusGeometry(r, 0.002, 4, 36),
            0x303034,
            s * 0.207,
            0,
            0,
            0,
            half,
          );
      cyl(dark, s * 0.209, 0, 0, 0.124, 0.012);
      add(
        new T.TorusGeometry(0.299, 0.013, 6, 40),
        dark,
        0.216 * s,
        0,
        0,
        0,
        half,
      );
      add(
        new T.TorusGeometry(0.351, 0.008, 6, 42),
        0x343437,
        0.178 * s,
        0,
        0,
        0,
        half,
      );
      if (!id)
        for (let j = 0; j < 32; j++) {
          let a = (j * Math.PI) / 16;
          cyl(
            dark,
            0.206 * s,
            0.222 * Math.sin(a),
            0.222 * Math.cos(a),
            0.009,
            0.012,
            "x",
            "trim",
            5,
          );
        }
      add(
        new T.TorusGeometry(0.317, 0.014, 6, 40),
        0x858889,
        0.212 * s,
        0,
        0,
        0,
        half,
      );
      add(
        new T.TorusGeometry(0.379, 0.013, 6, 38),
        0x0d0e10,
        0.172 * s,
        0,
        0,
        0,
        half,
      );
      const spokes = [5, 7, 6, 15, 6, 5, 8, 12][kit];
      const rimColor = [
        0x60646a, 0x433e38, 0xa48662, 0x20242c, 0xe1a431, 0xb0aba5, 0x6b675b,
        0xe7e5d3,
      ][kit];
      const offroad = [1, 4, 6].includes(kit);
      for (let i = 0; i < spokes; i++) {
        const a = (i * 2 * Math.PI) / spokes;
        const reach = offroad ? 0.165 : 0.178;
        const thickness = offroad
          ? 0.088
          : kit === 5
            ? 0.069
            : kit === 0
              ? 0.054
              : 0.026;
        for (const d of kit === 2 || kit === 0 ? [1, -1] : [1]) {
          const angle = a + d * (kit === 2 ? 0.133 : 0.058);
          box(
            rimColor,
            0.21 * s,
            reach * Math.cos(angle),
            reach * Math.sin(angle),
            0.041,
            0.254,
            thickness,
            id ? 0 : 0.008,
            "trim",
            angle + d * 0.174,
          );
        }
      }
      if (offroad) {
        cyl(0x343336, 0.216 * s, 0, 0, 0.163, 0.056);
        add(
          new T.TorusGeometry(0.29, 0.022, 6, 36),
          rimColor,
          0.223 * s,
          0,
          0,
          0,
          half,
        );
      }
      cyl(steel, 0.226 * s, 0, 0, 0.081, 0.048);
      cyl(accent, 0.25 * s, 0, 0, 0.052, 0.016);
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
          new T.TorusGeometry(0.392, 0.011, 6, 56),
          tireColor,
          s * 0.178,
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
      if (offroad && !tire)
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
      if (!id) {
        const sidewall = texture(384, 384, (c) => {
          c.translate(192, 192);
          c.fillStyle = "#" + tireColor.toString(16).padStart(6, "0");
          c.font = "bold 22px Arial";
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
              c.rotate((i - word.length / 2) * 0.082);
              c.fillText(word[i], 0, -153);
              c.restore();
            }
            c.restore();
            c.rotate(Math.PI);
          }
        });
        const branding = new T.Mesh(
          new T.PlaneGeometry(0.879, 0.879),
          new T.MeshBasicMaterial({ map: sidewall, alphaTest: 0.4 }),
        );
        branding.position.x = 0.185 * s;
        branding.rotation.y = s * half;
        w.add(branding);
      }
      root.add(w);
      wheels.push(w);
    }
  mats.tire.onBeforeCompile = (s) => {
    s.uniforms.compound = { value: tire };
    s.vertexShader =
      "varying vec3 tyre;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n tyre=position;",
      );
    s.fragmentShader =
      "uniform int compound; varying vec3 tyre;\n" +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
     #include <color_fragment>
     float tread=smoothstep(.391,.423,length(tyre.yz));
     float tile=atan(tyre.y,tyre.z)*10.186+abs(tyre.x)*3.8;
     float groove=1.-smoothstep(.021,.115,abs(fract(tile)-.5));
     float line=1.-smoothstep(.023,.094,abs(fract(tyre.x*14.)-.5));
     if(compound==1) groove=max(groove,1.-smoothstep(.055,.12,abs(fract(tile*2.)-.5)));
     if(compound==2){line=1.-smoothstep(.005,.014,abs(abs(tyre.x)-.078));groove*=smoothstep(.08,.12,abs(tyre.x));}
     if(compound==3){line=1.-smoothstep(.012,.021,abs(tyre.x));groove*=.35;}
     if(compound==4){line=1.-smoothstep(.003,.009,abs(abs(tyre.x)-.113));groove=0.;}
     float treadMask=1.-smoothstep(.16,.65,fwidth(tile));
     float sipes=mix(.12,groove,treadMask);
     float channels=max(line,sipes)*tread;
     float sideRing=length(tyre.yz);
     float rib=1.-smoothstep(.001,.004+fwidth(sideRing),abs(sideRing-.383));
     diffuseColor.rgb*=(1.17+.39*tread-1.04*channels+.22*rib);
    `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.72+.17*channels-.11*rib+.06*tread,.49,.94);
      `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
      #include <normal_fragment_maps>
      vec3 tx=dFdx(-vViewPosition),ty=dFdy(-vViewPosition);
      vec3 aRubber=cross(ty,normal),bRubber=cross(normal,tx);
      float relief=.0016*rib-.0048*channels*treadMask;
      float detRubber=dot(tx,aRubber);
      normal=normalize(normal-sign(detRubber)*(dFdx(relief)*aRubber+dFdy(relief)*bRubber)/max(abs(detRubber),1.e-7));
      `,
        );
  };
  if (kit === 6) sculptCab(shell);
  // Keep the load-bearing frame attached when the outer bumper and hatch tear away.
  // Merge it with the existing trim mesh so it costs no extra draw calls.
  const truck = [1, 4, 5, 6].includes(kit);
  const zEnd = [2.35, 2.31, 2.29, 2.11, 2.06, 2.12, 2.34, 2.17][kit];
  const ride = truck ? 0.366 : 0.212;
  const graphite = 0x232a30;
  const [tipX, tipY] = spec.exhaust;
  // The crash bar and finned cooler remain visible through a torn-off tail.
  if ([0, 1, 2, 7].includes(kit)) {
    const h = spec.rear[1] - 0.083;
    box(0x17191e, 0, h, zEnd - 0.29, 1.32, 0.39, 0.173, 0.033);
    for (let i = -4; i <= 4; i++)
      box(
        i % 2 ? 0x616771 : 0x454954,
        0,
        h + i * 0.034,
        zEnd - 0.197,
        1.27,
        0.014,
        0.018,
      );
    for (const s of [-1, 1]) {
      box(steel, s * 0.567, h, zEnd - 0.185, 0.034, 0.396, 0.033);
      beam(
        [s * 0.71, h - 0.217, zEnd - 0.15],
        [s * 0.27, h + 0.171, zEnd - 0.152],
        0.025,
        0x444b54,
      );
      cyl(
        0x9f4924,
        s * 0.693,
        h + 0.102,
        zEnd - 0.208,
        0.042,
        0.181,
        "y",
        "trim",
        10,
      );
    }
  }
  for (const side of [-1, 1]) {
    const x = (truck ? 0.514 : 0.45) * side;
    box(graphite, x, ride, -0.04, 0.145, 0.14, 4.14);
    beam([x, ride, 1.07], [-x, ride, 0.12], 0.039, steel);
    beam([x, ride, spec.axle], [0.28 * side, ride + 0.15, zEnd], 0.063, steel);
    beam(
      [side * spec.width, spec.rim, spec.axle],
      [x, ride, spec.axle - 0.46],
      0.045,
      graphite,
    );
    const ex = side * tipX;
    const bore = kit === 3 ? 0.066 : truck ? 0.102 : 0.086;
    beam(
      [x * 0.76, ride + 0.08, 1.15],
      [ex, tipY, zEnd - 0.18],
      bore * 0.79,
      0x695745,
    );
    cyl(steel, ex, tipY, zEnd - 0.12, bore, 0.47, "z");
    cyl(0x3c3742, ex, tipY, zEnd + 0.076, bore * 1.101, 0.12, "z");
    cyl(chrome, ex, tipY, zEnd + 0.129, bore * 1.12, 0.022, "z");
    // Recessed inner sleeve with a heat-stained rolled titanium lip.
    cyl(0x090808, ex, tipY, zEnd + 0.142, bore * 0.921, 0.009, "z");
    if (!id) {
      add(
        new T.TorusGeometry(bore * 1.015, bore * 0.111, 8, 32),
        truck ? 0x96724e : 0x607593,
        ex,
        tipY,
        zEnd + 0.155,
      );
      add(
        new T.TorusGeometry(bore * 0.79, bore * 0.051, 6, 32),
        0x62503d,
        ex,
        tipY,
        zEnd + 0.149,
      );
      for (let j = 0; j < 12; j++) {
        const a = (j * Math.PI) / 6;
        cyl(
          0x292322,
          ex + bore * 0.66 * Math.cos(a),
          tipY + bore * 0.66 * Math.sin(a),
          zEnd + 0.148,
          bore * 0.047,
          0.004,
          "z",
          "trim",
          5,
        );
      }
    }
    if (truck) {
      const sx = side * 0.68;
      cyl(0x9b5b24, sx, 0.57, spec.axle + 0.14, 0.051, 0.51, "y");
      for (let j = 0; j < (id ? 4 : 7); j++)
        add(
          new T.TorusGeometry(0.084, 0.014, 4, 10),
          accent,
          sx,
          0.43 + j * (id ? 0.08 : 0.044),
          spec.axle + 0.14,
          half,
        );
      beam([sx, 0.4, spec.axle], [x, 0.72, zEnd - 0.04], 0.043, steel);
      box(graphite, side * 0.94, 0.412, spec.axle + 0.53, 0.327, 0.51, 0.047);
      box(0x9a4e31, side * 0.94, 0.228, spec.axle + 0.559, 0.306, 0.035, 0.013);
    } else {
      for (let j = 0; j < 3; j++) {
        const dx = side * (0.18 + 0.215 * j);
        box(
          0x10151c,
          dx,
          0.185,
          zEnd - 0.16,
          0.024,
          0.14,
          0.59,
          0,
          "trim",
          -0.12,
          side * 0.082,
        );
        box(steel, dx, 0.199, zEnd + 0.125, 0.023, 0.106, 0.009);
      }
    }
  }
  for (const z of [-spec.axle, 0, spec.axle]) {
    box(graphite, 0, ride + 0.044, z, 1.3, 0.12, 0.12);
    if (z) cyl(0x38383b, 0, spec.rim, z, 0.069, 1.84, "x");
  }
  if (truck) {
    cyl(0x373433, 0, 0.46, spec.axle, 0.179, 0.32, "z");
    cyl(steel, 0, 0.46, spec.axle + 0.16, 0.137, 0.023, "z");
    for (let i = 0; i < 8; i++)
      cyl(
        dark,
        0.11 * Math.sin(i * 0.785),
        0.46 + 0.11 * Math.cos(i * 0.785),
        spec.axle + 0.176,
        0.016,
        0.029,
        "z",
        "trim",
        6,
      );
  }
  box(carbon, 0, ride + 0.18, zEnd - 0.09, 1.52, 0.13, 0.09);
  for (let i = -4; i <= 4; i++)
    cyl(
      steel,
      i * 0.161,
      ride + 0.18,
      zEnd - 0.035,
      0.024,
      0.022,
      "z",
      "trim",
      6,
    );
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
  const damage = { value: 0 };
  coatGlass(mats.glass, kit, damage);
  // Project the trim pattern from the undeformed chassis position. Skip
  // sub-pixel weave on distant rivals and use the same paint pass in the pit.
  if (!id && wear)
    mats.trim.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader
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
      vec3 crease=vec3(sign(skin.x)*.042,bend*.092,.027)*haunch;
      vWorldCurve=mat3(modelMatrix)*(vec3(skin.x*(.069+.117*roll*belt),.033*roll*belt,skin.z*.034)+crease);`,
        );
      shader.fragmentShader =
        "varying vec3 vWorldCurve;\n" + shader.fragmentShader;
      shader.fragmentShader =
        "uniform float damage;\n" +
        shader.fragmentShader.replace(
          "#include <color_fragment>",
          `
 #include <color_fragment>
 // Keep the automotive colour underneath a distinct, much smoother clear layer.
 vec2 sampleCell=floor(vMapUv*1237.);
 float flake=fract(52.982*fract(dot(sampleCell,vec2(.06711,.00584))));
 float detailFade=1.-smoothstep(.003,.009,length(fwidth(vMapUv)));
 float patina=texture2D(map,vMapUv*1.65).r;
 float stain=texture2D(map,vMapUv*.68+.22).g;
 float chips=1.-smoothstep(.07,.38,patina-.59*damage);
 float exposed=chips*smoothstep(.11,.51,damage);
 diffuseColor.rgb*=.966+(.11*flake-.053)*detailFade;
 diffuseColor.rgb+=vec3(.036,.023,.016)*smoothstep(.85,1.,flake)*detailFade;
 float ash=damage*smoothstep(.31,.91,1.-patina)*.8;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.023,.014,.011),ash);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.092,.073,.063)*stain,exposed*.92);
 diffuseColor.rgb+=vec3(.27,.21,.16)*smoothstep(.785,.88,stain)*chips*damage;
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
        vec3 bent=mat3(viewMatrix)*vWorldCurve;
        clearcoatNormal=normalize(clearcoatNormal+vec3(peel*.015,0.)*detailFade+bent);
        normal=normalize(normal+bent*.74);
        // Angle-dependent pigment under the clear coat. Break up highlights
        // at flake scale only inside the camera's sampling limit.
        float grazingCoat=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
        float intactCoat=1.-max(exposed,ash);
        // Dark pigment at face-on angles, cooler reflected light on the shoulder.
        diffuseColor.rgb*=mix(vec3(.92,.92,.93),vec3(.84,1.06,1.36),grazingCoat*intactCoat);
        diffuseColor.rgb*=1.+.085*polishBand-.16*(1.-polishBand);
        float sparkle=smoothstep(.92,1.,flake)*detailFade*intactCoat;
        normal=normalize(normal+vec3(peel*vec2(.13,-.16),.04)*sparkle);
        #endif
      `,
        );
    };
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
        group: new T.Group(),
      });
      tip.name = "muzzle";
      for (const mesh of tip.children) {
        const skin = mesh.geometry.attributes.skin;
        for (let i = 0; i < skin.count; i++)
          skin.setXYZ(
            i,
            skin.getX(i) + gun.position.x,
            skin.getY(i) + gun.position.y,
            skin.getZ(i) * gun.scale.z + gun.position.z,
          );
      }
      gun.add(tip);
    }
    current = weapon;
  }
  root.userData = { guns, parts, wheels, shell, mats, wear: damage, equip };
  lamps(root, kit, id === 0);
  if (!id && wear) livery(mats.paint, colorIndex, equipped);
  root.userData.finish = bodyFinish(mats, wear);
  tint(shell, mats, contacts[kit]?.[id ? 1 : 0]);
  equip(spec.weapon);
  if (!id || Object.keys(equipped).length)
    accessories(root, spec, equipped, kit);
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
