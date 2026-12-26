import { rolledOutlet, rackMount, aeroBrackets } from "./fitments.js";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { byId, finishAt, startNumber } from "./catalog.js";
import { illustrated, drawVinyl } from "./vinyl-art.js";
import { sockets } from "./special.js";
import { roadKit } from "./road-kit.js";
import { roofModule } from "./roof-module.js";
import { machined } from "./machined.js";
import {
  casting,
  hardwareMaterial,
  lensMaterial,
  aerofoil,
  inkChart,
  workshopSheet,
} from "./hardware.js";

// Door centre, print height, shoulder width and half-length in metres.
const printFit = [
  [0.62, 0.78, 0.82, 2.38],
  [0.88, 1.1, 0.79, 2.39],
  [0.58, 0.81, 0.8, 2.44],
  [0.49, 0.73, 0.52, 2.3],
  [0.63, 0.86, 0.57, 2.23],
  [0.71, 0.97, 0.65, 2.34],
  [1.29, 1.98, 0.89, 2.57],
  [0.61, 0.88, 0.78, 2.1],
];
const printed = `
    // Read both charts with continuous derivatives. Switching UVs at
    // the shoulder before sampling would bleed distant mips across it.
    float sideV=(printFit.x-panel.y)/printFit.y;
    vec2 flank=vec2(768.+750.*zed/printFit.w,850.+300.*clamp(sideV,-.54,.54));
    vec2 top=vec2(768.+300.*zed,320.-300.*panel.x);
    vec4 flankInk=texture2D(vinylMap,flank/vec2(1536.,1024.));
    vec4 roofInk=texture2D(vinylMap,clamp(top,vec2(1.),vec2(1535.,640.))/vec2(1536.,1024.));
    float wrap=smoothstep(printFit.z-.06,printFit.z+.04,lateral);
    float door=wrap*(1.-smoothstep(.45,.54,abs(sideV)));
    vec3 deckColor=mix(diffuseColor.rgb,roofInk.rgb,roofInk.a);
    vec3 doorColor=mix(diffuseColor.rgb,flankInk.rgb,flankInk.a);
    diffuseColor.rgb=mix(deckColor,doorColor,door);
    // Fold a smaller copy of the side art around the two bumper
    // corners. Use the undeformed surface to keep paint on loose parts.
    vec3 area=abs(cross(dFdx(panel),dFdy(panel)));
    float rear=smoothstep(1.42,1.84,zed)*smoothstep(.27,.51,lateral);
    rear*=smoothstep(.34,.85,area.z/max(.000000001,length(area)));
    vec2 tail=vec2(18.+1500.*clamp((1.11-lateral)/.86,0.,1.),850.+300.*clamp(sideV*1.34+.08,-.54,.54));
    vec4 tailInk=texture2D(vinylMap,tail/vec2(1536.,1024.));
    diffuseColor.rgb=mix(diffuseColor.rgb,tailInk.rgb,rear*tailInk.a);
`;
const patterns = `
    if(graphic>0){
     float m=0.,x=panel.x;
     vec2 uv=vec2(zed,lateral>.78?panel.y:x);
     if(graphic==1)m=step(.5,fract((floor(uv.x*5.)+floor(uv.y*5.))*.5))*step(.44,band)*step(band,1.2);
     if(graphic==2)m=smoothstep(.115,.125,lateral)*(1.-smoothstep(.34,.35,lateral));
     if(graphic==3)m=step(band,.83+.14*sin(zed*5.+x)+.075*cos(zed*13.))*step(.4,band);
     if(graphic==4)m=step(.91,max(fract(uv.x*4.),fract(uv.y*4.)));
     if(graphic==5)m=step(.48,fract((zed+band*.84)*3.))*step(abs(zed-.28+band*.6),.66);
     if(graphic==6){vec2 q=uv*6.;q.x+=mod(floor(q.y),2.)*.5;m=step(.35,length(fract(q)-.5))*step(zed,.52);}
     if(graphic==7){vec2 q=vec2(mod(uv.x+.48,.96)-.48,uv.y-.82);m=step(length(q),.22+.095*cos(5.*atan(q.y,q.x))); }
     if(graphic==8)m=step(.77,fract(4.*uv.y+sin(uv.x*3.)));
     if(graphic==9)m=step(.68,fract(zed*1.85+lateral*.75+.18*sin(band*6.+zed*5.)));
     if(graphic==10)m=step(abs(zed+.98),.3)+step(abs(zed-1.3),.14);
     vec3 ink=dot(diffuseColor.rgb,vec3(.21,.71,.08))>.37?vec3(.009,.015,.024):vec3(.99,.86,.61);
     diffuseColor.rgb=mix(diffuseColor.rgb,ink,m*.92);
    }
`;

// Paint and graphics share the factory panel coordinates. Wounds, grime
// and chipped edges therefore stay on top of the artwork after a crash.
export function livery(mat, index, kit, body = 0) {
  const finish = index >= 8 ? finishAt(index) : null;
  const mode = finish?.mode || 0;
  mat.metalness =
    mode === 3 ? 0.94 : mode === 5 ? 0.69 : mode === 4 ? 0.38 : mat.metalness;
  mat.roughness =
    mode === 3 ? 0.133 : mode === 1 ? 0.18 : mode === 4 ? 0.275 : mat.roughness;
  if (mode >= 4) {
    mat.iridescence = mode === 5 ? 0.87 : 0.33;
    mat.iridescenceIOR = 1.55;
  }
  const compile = mat.onBeforeCompile,
    key = mat.customProgramCacheKey();
  const graphic = byId[kit.decal]?.level || 0;
  let vinyl;
  if (illustrated(graphic)) {
    const canvas = document.createElement("canvas");
    drawVinyl(canvas, graphic, body);
    vinyl = new T.CanvasTexture(canvas);
    vinyl.colorSpace = T.SRGBColorSpace;
    vinyl.anisotropy = 4;
    vinyl.flipY = false;
    mat.addEventListener("dispose", () => vinyl.dispose());
  }
  mat.customProgramCacheKey = () => key + (vinyl ? "-vinyl" : "-livery");
  mat.onBeforeCompile = (s, r) => {
    compile(s, r);
    s.uniforms.paintMode = { value: mode };
    s.uniforms.tailHue = { value: new T.Color(finish?.end || 0xffffff) };
    s.uniforms.graphic = { value: graphic };
    if (vinyl) {
      s.uniforms.vinylMap = { value: vinyl };
      s.uniforms.printFit = { value: new T.Vector4(...printFit[body]) };
      s.fragmentShader =
        "uniform sampler2D vinylMap; uniform vec4 printFit;\n" +
        s.fragmentShader;
    }
    s.fragmentShader =
      "uniform int paintMode,graphic; uniform vec3 tailHue;\n" +
      s.fragmentShader.replace(
        "// Keep the automotive",
        `
    float lateral=abs(panel.x);
    float zed=panel.z,band=panel.y+.09*zed;
    float facing=1.-abs(dot(normalize(vViewPosition),normalize(vNormal)));
    if(paintMode==2)diffuseColor.rgb=mix(diffuseColor.rgb,tailHue,smoothstep(-1.82,1.72,zed)*.96);
    if(paintMode==3)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.91,1.),.38);
    if(paintMode>=4)diffuseColor.rgb=mix(diffuseColor.rgb,tailHue,pow(facing,paintMode==4?2.6:1.25)*.95);
    ${vinyl ? printed : patterns}
    // Keep the automotive`,
      );
  };
}

// Shared by the shop and the live player car. Static upgrades use the same
// batched meshes as the rest of the kit. Only the coilovers need moving pivots.
function performanceParts(
  root,
  spec,
  kit,
  level,
  { box, cylinder, piece, bake, detailed },
) {
  const { wheels, shell, fit } = root.userData;
  const spring = level("spring"),
    engine = level("engine"),
    armor = level("armor"),
    turbo = level("turbo");
  const black = 0x111820,
    alloy = 0x9daab6,
    steel = 0x4d5d68;
  if (spring) {
    const coils = [],
      anchors = [];
    const enamel = [0, 0xffbb0c, 0xfa3432, 0x16deff][spring];
    root.userData.damping = 1 - spring * 0.11;
    const axis = new T.Vector3(0, 1, 0),
      delta = new T.Vector3();
    for (const wheel of wheels) {
      const { x, y, z } = wheel.position,
        side = Math.sign(x);
      const middle = kit === 6 && z > 0 && z < 1;
      const edge =
        side *
        (fit
          ? Math.max(fit.side + 0.007, Math.abs(x) + 0.026)
          : Math.max(
              Math.abs(x) + 0.115,
              [1.083, 1.11, 1.09, 0.94, 0.93, 0.93, 1.04, 1.09][kit],
            ));
      const inward = middle ? -1 : -Math.sign(z);
      const reach = kit === 6 && z > 1 ? 0.58 : y + (fit ? 0.035 : 0.1);
      const foot = new T.Vector3(edge, y * 0.64, z + inward * reach);
      const head = new T.Vector3(
        edge - 0.076 * side,
        fit ? Math.min(fit.sill + 0.136, y * 1.8 + 0.086) : y * 1.8 + 0.086,
        z + inward * (reach + 0.17),
      );
      const length = head.distanceTo(foot);
      // Tie the lower perch to the hub and the upper clevis to the sill.
      anchors.push({ edge, side, head });
      const unit = new T.Group();
      unit.name = "coilover";
      if (fit && detailed) unit.scale.x = unit.scale.z = 0.625;
      box(-0.16 * side, 0.032, 0, 0.39, 0.072, 0.11, steel);
      box(-0.32 * side, 0.036, -inward * 0.115, 0.082, 0.075, 0.32, black);
      const tube = (r, h, y, color) =>
        piece(new T.CylinderGeometry(r, r, h, 12), 0, y, 0, color);
      tube(0.041, length * 0.92, length * 0.5, alloy);
      tube(0.058, length * 0.4, length * 0.24, steel);
      for (const t of [0.055, 0.22, 0.83, 0.95])
        tube(0.083, 0.036, length * t, t === 0.22 ? enamel : black);
      const turns = 5 + spring,
        points = [];
      for (let j = 0; j <= turns * 10; j++) {
        const a = (j * Math.PI) / 5;
        points.push(
          new T.Vector3(
            0.068 * Math.cos(a),
            length * (0.24 + (0.57 * j) / (turns * 10)),
            0.068 * Math.sin(a),
          ),
        );
      }
      piece(
        new T.TubeGeometry(
          new T.CatmullRomCurve3(points),
          turns * 10,
          0.014 + spring * 0.001,
          5,
          false,
        ),
        0,
        0,
        0,
        enamel,
      );
      bake(unit);
      root.add(unit);
      coils.push({ unit, wheel, head, foot, length, y });
    }
    // These positions are already in chassis space. Adding them to the
    // suspension batch applies the wheel offset and rotation twice.
    for (const { edge, side, head } of anchors) {
      box(edge - side * 0.245, head.y, head.z, 0.57, 0.1, 0.17, black);
      box(edge, head.y, head.z, 0.055, 0.074, 0.095, alloy);
    }
    root.userData.updateSprings = (dead) => {
      for (const { unit, wheel, head, foot, length, y } of coils) {
        unit.visible = !dead && wheel.visible;
        unit.position.copy(foot);
        unit.position.y += wheel.position.y - y;
        delta
          .copy(head)
          .applyQuaternion(shell.quaternion)
          .add(shell.position)
          .sub(unit.position);
        unit.scale.y = delta.length() / length;
        unit.quaternion.setFromUnitVectors(axis, delta.normalize());
      }
    };
    root.userData.updateSprings(false);
  }
  if (engine) {
    const h =
      root.userData.fit?.hood ??
      [0.972, 1.29, 0.737, 0.559, 0.83, 1.265, 2.709, 1.02][kit];
    const width = kit === 3 ? 0.35 : 0.45 + engine * 0.087;
    const rise = 0.07 + engine * 0.047;
    const color = [0, alloy, 0xe78f20, 0xda2825, 0x3685ef][engine];
    // The cab-over truck uses a roof intake in place of a bonnet scoop.
    box(0, h - 0.043, -1.6, width + 0.055, 0.18, 0.62, black);
    box(0, h + rise * 0.5, -1.58, width, rise, 0.51, steel);
    if (detailed) {
      // A rolled lip projects past the dark intake. The perforated face
      // uses the common hardware batch rather than a translucent screen.
      const lip = casting(width + 0.052, 0.049, 0.583);
      const p = lip.attributes.position;
      for (let j = 0; j < p.count; j++) {
        const back = p.getZ(j) + 0.292;
        p.setX(j, p.getX(j) * (1 - 0.25 * back));
        p.setY(j, p.getY(j) - 0.059 * back);
      }
      lip.computeVertexNormals();
      piece(lip, 0, h + rise + 0.015, -1.59, color);
      piece(
        new T.BoxGeometry(width - 0.03, rise * 0.73, 0.024),
        0,
        h + rise * 0.55,
        -1.842,
        0x353f48,
        false,
        "grille",
      );
      box(0, h + 0.013, -1.852, width + 0.006, 0.027, 0.069, black);
    } else {
      box(0, h + rise, -1.58, width + 0.035, 0.04, 0.55, color);
      box(
        0,
        h + rise * 0.55,
        -1.842,
        width - 0.03,
        rise * 0.73,
        0.025,
        0x04070b,
      );
    }
    for (let j = 0; j < engine + 1; j++)
      box(
        0,
        h + rise + (detailed ? 0.024 + j * 0.005 : 0.026),
        -1.385 - j * 0.09,
        width * 0.82,
        0.026,
        0.038,
        black,
      );
    for (const side of [-1, 1]) {
      box(
        side * width * 0.46,
        h + rise * 0.51,
        -1.856,
        0.022,
        rise,
        0.032,
        alloy,
      );
      if (engine >= 3) {
        const x = side * width * 0.237;
        cylinder(x, h + rise * 0.53, -1.861, width * 0.115, 0.077, alloy);
        cylinder(x, h + rise * 0.53, -1.902, width * 0.089, 0.014, black);
      }
    }
  }
  for (const side of [-1, 1]) {
    if (armor) {
      const x =
        side *
        (root.userData.fit?.side ??
          [1, 1.034, 1, 0.755, 0.731, 0.811, 0.884, 0.981][kit]);
      const y =
        fit?.sill ?? [0.6, 0.765, 0.546, 0.464, 0.52, 0.611, 0.714, 0.62][kit];
      const d =
        kit === 6 ? 1.16 : Math.min(1.48, 2 * (spec.axle - spec.rim - 0.38));
      const z = kit === 6 ? -0.54 : 0;
      const panel = [0, 0xabbac2, 0x546675, 0x292e38][armor];
      box(x - side * 0.12, y, z, 0.35, 0.3, d, black);
      for (let i = 0; i < armor; i++) {
        const at = z - d / 2 + ((i + 0.5) * d) / armor;
        if (detailed)
          piece(
            casting(0.083, 0.28 + 0.04 * armor, d / armor - 0.027),
            x + side * 0.066,
            y,
            at,
            panel,
            false,
            i === Math.floor(armor / 2) ? "armor" : undefined,
          );
        else
          box(
            x + side * 0.066,
            y,
            at,
            0.083,
            0.28 + 0.04 * armor,
            d / armor - 0.027,
            panel,
          );
        box(
          x + side * 0.11,
          y - 0.075,
          at,
          0.018,
          0.029,
          d / armor - 0.077,
          0xf89521,
        );
        if (detailed) {
          // Recessed hex fittings and a rolled dark seal on every plate.
          for (const sign of [-1, 1]) {
            const center = at + sign * ((0.5 * d) / armor - 0.061);
            piece(
              new T.CylinderGeometry(0.031, 0.031, 0.012, 8).rotateZ(
                Math.PI / 2,
              ),
              x + side * 0.111,
              y + 0.108,
              center,
              0x10161b,
            );
            piece(
              new T.CylinderGeometry(0.021, 0.021, 0.018, 6).rotateZ(
                Math.PI / 2,
              ),
              x + side * 0.115,
              y + 0.108,
              center,
              0x9eaaad,
            );
          }
          const span = d / armor - 0.099;
          box(x + side * 0.109, y - 0.028, at, 0.012, 0.016, span, 0x101215);
          box(x + side * 0.111, y - 0.02, at, 0.012, 0.005, span, 0x626e7c);
          if (i !== Math.floor(armor / 2))
            piece(
              new T.BoxGeometry(0.013, 0.069, span),
              x + side * 0.109,
              y + 0.038,
              at,
              0x49545f,
              false,
              "grille",
            );
        } else
          for (const sign of [-1, 1])
            box(
              x + side * 0.114,
              y + 0.09,
              at + sign * ((d / armor) * 0.5 - 0.058),
              0.026,
              0.037,
              0.037,
              alloy,
            );
      }
    }
    if (turbo) {
      const [offset, y] = spec.exhaust,
        x = side * offset;
      const r = Math.min(offset * 0.94, 0.119 + 0.016 * turbo),
        socket = fit ? fit.exhaustZ - 0.144 : 2.19,
        z = fit
          ? Math.max(
              fit.exhaustZ + 0.142 + 0.033 * turbo,
              level("bumper") ? fit.tail + 0.269 : 0,
            )
          : 2.5 + 0.055 * turbo;
      root.userData.bore = r;
      root.userData.nozzle = z + 0.012;
      const color = [0, 0xff8816, 0x2dbeff, 0x8f58ff][turbo];
      if (detailed) {
        // A hollow, heat-stained lip with the emitter deep inside the pipe.
        piece(rolledOutlet(r), x, y, z, null);
        const length = z - 0.148 - socket;
        cylinder(x, y, socket + length / 2, r * 0.97, length, black);
        cylinder(x, y, z - 0.128, r * 0.84, 0.014, color, true);
        cylinder(x, y, z - 0.115, r * 0.61, 0.021, 0x090b0f);
        continue;
      }
      cylinder(x, y, (socket + z) / 2, r, z - socket, black);
      for (let i = 0; i <= turbo; i++)
        cylinder(
          x,
          y,
          z - 0.084 - i * 0.055,
          r * 1.06,
          0.025,
          i % 2 ? steel : alloy,
        );
      cylinder(x, y, z - 0.026, r * 1.08, 0.052, alloy);
      cylinder(x, y, z + 0.002, r * 0.89, 0.008, color, true);
      cylinder(x, y, z + 0.009, r * 0.69, 0.006, 0x040710);
    }
  }
}

export function accessories(
  root,
  spec,
  equip,
  kit,
  detailed = true,
  probe = null,
) {
  const { shell, wheels, fit } = root.userData;
  const level = (slot) => byId[equip[slot]]?.level || 0;
  let fittings, emitters;
  const batch = new Map(),
    coal = 0x131d26,
    metal = 0x687680,
    amber = 0xff6617;
  const box = (x, y, z, w, h, d, c, angle = 0) =>
    piece(
      (detailed && Math.min(w, h, d) > 0.04
        ? casting(w, h, d)
        : new T.BoxGeometry(w, h, d)
      ).rotateZ(angle),
      x,
      y,
      z,
      c,
    );
  function piece(g, x, y, z, c, glow = false, region) {
    if (detailed && !glow) inkChart(g, region);
    g.translate(x, y, z);
    if (c !== null) {
      const color = new T.Color(c),
        arr = new Float32Array(g.attributes.position.count * 3);
      for (let i = 0; i < arr.length; i += 3) color.toArray(arr, i);
      g.setAttribute("color", new T.BufferAttribute(arr, 3));
    }
    if (!batch.has(glow)) batch.set(glow, []);
    batch.get(glow).push(g);
  }
  const cylinder = (x, y, z, r, d, c, lit = false) =>
    piece(
      new T.CylinderGeometry(
        r,
        r,
        d,
        detailed ? (r < 0.039 ? 6 : r < 0.125 ? 12 : 20) : r < 0.125 ? 7 : 10,
      ).rotateX(Math.PI / 2),
      x,
      y,
      z,
      c,
      lit,
    );
  function bake(parent) {
    for (const [lit, geos] of batch) {
      const m = new T.Mesh(
        mergeGeometries(geos),
        lit
          ? (emitters ??= detailed
              ? lensMaterial()
              : new T.MeshBasicMaterial({ vertexColors: true }))
          : detailed
            ? (fittings ??= probe
                ? machined(
                    hardwareMaterial(workshopSheet(startNumber(equip))),
                    probe,
                  )
                : hardwareMaterial(workshopSheet(startNumber(equip))))
            : new T.MeshStandardMaterial({
                vertexColors: true,
                metalness: 0.61,
                roughness: 0.34,
              }),
      );
      m.name = lit ? "equipment-lights" : "equipment";
      m.castShadow = !lit;
      m.receiveShadow = true;
      parent.add(m);
      geos.forEach((g) => g.dispose());
    }
    batch.clear();
  }
  // Reuse the opaque and lamp batches for recesses, bolts and radiator fins.
  function fasteners(x, y, z, r, n) {
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * Math.PI) / n;
      cylinder(
        x + r * Math.cos(a),
        y + r * Math.sin(a),
        z,
        0.015,
        0.016,
        0xb8c3c7,
      );
    }
  }
  if (fit && detailed) {
    const tools = { box, cylinder, piece, bake, detailed };
    performanceParts(
      root,
      spec,
      kit,
      (k) => (k === "spring" ? level(k) : 0),
      tools,
    );
    roadKit(root, spec, kit, level, tools);
    if (equip.special) roofModule(root, kit, equip.special, tools);
    return;
  }
  performanceParts(root, spec, kit, level, {
    box,
    cylinder,
    piece,
    bake,
    detailed,
  });
  const bumper = level("bumper"),
    wing = level("wing"),
    neon = level("neon");
  if (bumper) {
    for (const side of [-1, 1]) {
      const z = fit
        ? side < 0
          ? fit.nose - 0.062
          : fit.tail + 0.062
        : side * 2.38;
      const batchStart = batch.get(false)?.length ?? 0;
      box(0, 0.44, z, 2.12, 0.12 + 0.012 * bumper, 0.18, coal);
      box(
        0,
        0.49,
        z + side * 0.096,
        1.95,
        0.034,
        0.018,
        bumper % 2 ? amber : metal,
      );
      for (const s of [-1, 1]) {
        box(s * 0.78, 0.44, z - side * 0.28, 0.11, 0.135, 0.59, coal);
        box(
          s * 0.74,
          0.55,
          z,
          0.106,
          0.28 + 0.032 * bumper,
          0.17,
          metal,
          s * 0.032 * bumper,
        );
        for (let i = 0; i < bumper; i++)
          box(
            s * (0.12 + 0.075 * i),
            0.42,
            z + side * 0.098,
            0.033,
            0.145,
            0.02,
            amber,
            0.38,
          );
      }
      if (detailed) {
        for (const sideX of [-1, 1]) {
          piece(
            new T.BoxGeometry(0.21, 0.081, 0.015),
            sideX * 0.606,
            0.421,
            z + side * 0.093,
            0x566169,
            false,
            "grille",
          );
          box(
            sideX * 0.606,
            0.369,
            z + side * 0.095,
            0.23,
            0.013,
            0.028,
            0x939b9c,
          );
          box(
            sideX * 0.929,
            0.44,
            z,
            0.22,
            0.17,
            0.21,
            0x405363,
            sideX * 0.088,
          );
          for (const x of [0.895, 0.968])
            cylinder(x * sideX, 0.44, z + side * 0.108, 0.019, 0.018, 0xbccace);
        }
        if (side > 0) {
          for (const x of [-0.56, -0.31, 0, 0.31, 0.56])
            piece(
              new T.BoxGeometry(0.027, 0.119, 0.44).rotateX(-0.18),
              x,
              0.325,
              z - 0.07,
              0x232833,
            );
        }
      }
      if (bumper >= 4) box(0, 0.74, z, 1.68, 0.063, 0.097, metal);
      if (fit)
        for (const g of batch.get(false).slice(batchStart)) {
          g.scale(Math.max(0.79, fit.side), 1, 1);
          g.translate(0, fit.bumperY - 0.44, 0);
        }
    }
  }
  if (wing) {
    const mount = root.userData.parts.wing;
    const replace = mount && [0, 1, 2, 3, 7].includes(kit);
    const h = fit
      ? fit.deck + 0.23 + wing * 0.059
      : Math.max(
          spec.height * 0.8 + 0.24 + wing * 0.058,
          replace ? mount.position.y + 0.04 : 0,
        );
    const z = fit?.wingZ ?? (replace ? mount.position.z : 1.76);
    const span = 1.9 + wing * 0.09;
    if (!detailed && replace) {
      // Keep the factory silhouette in the opponent's reduced mesh.
      mount.scale.x = span / 2;
    } else {
      if (replace) {
        bake(shell);
        for (const m of mount.children) m.geometry?.dispose();
        mount.clear();
        mount.position.set(0, h, z);
        mount.scale.setScalar(1);
      }
      for (const s of [-1, 1]) {
        const reach = fit ? h - fit.deck + 0.105 : kit === 7 ? 0.29 : h * 0.51;
        piece(
          casting(0.058, reach, 0.164).rotateX(0.18),
          s * 0.614,
          h - 0.47 * reach,
          z - 0.052,
          coal,
        );
        piece(
          casting(0.042, reach * 0.77, 0.069).rotateX(-0.27),
          s * 0.615,
          h - 0.44 * reach,
          z + 0.04,
          metal,
        );
        if (detailed) aeroBrackets(s * 0.614, h, z, { piece, box });
        else box(s * 0.614, h - 0.056, z, 0.126, 0.05, 0.271, 0x646f79);
        const x = s * (span * 0.5 - 0.012);
        const blade = casting(0.047, 0.193 + 0.019 * wing, 0.483);
        const pts = blade.attributes.position;
        for (let i = 0; i < pts.count; i++) {
          const y = pts.getY(i),
            q = pts.getZ(i);
          pts.setY(i, y + q * 0.24);
          pts.setZ(i, q + 0.37 * y);
        }
        blade.computeVertexNormals();
        piece(blade, x, h + 0.036, z + 0.026, 0x252c35);
        for (let j = -1; j <= 1; j++)
          piece(
            new T.BoxGeometry(0.007, 0.129, 0.046).rotateX(0.56),
            x + s * 0.024,
            h + 0.036 + j * 0.018,
            z + 0.026 + j * 0.078,
            j === 1 ? 0xe1d8c0 : amber,
          );
        for (const k of [-1, 1]) {
          const q = k * 0.176;
          piece(
            new T.CylinderGeometry(0.017, 0.017, 0.014, 6).rotateZ(Math.PI / 2),
            x + s * 0.024,
            h + 0.039 + 0.23 * q,
            z + 0.025 + q,
            0xb7bdc1,
          );
        }
      }
      piece(
        aerofoil(span, 0.415, 0.062, 0.063),
        0,
        h,
        z,
        0x181f29,
        false,
        "wing",
      );
      if (wing > 3)
        piece(
          aerofoil(span, 0.17, 0.03, 0.078),
          0,
          h + 0.076,
          z + 0.138,
          0x37434c,
        );
      if (replace) {
        bake(mount);
        for (const mesh of mount.children) mesh.geometry.translate(0, -h, -z);
      }
    }
  }
  if (level("tire"))
    for (const w of wheels) w.scale.x *= 1 + 0.035 * level("tire");
  if (neon) {
    const color = [
      0, 0x50ceff, 0xff770a, 0x924aff, 0x84ff00, 0xff1154, 0x00ffbe,
    ][neon];
    for (const side of [-1, 1])
      piece(
        new T.BoxGeometry(0.053, 0.045, 2.75),
        side * (fit ? fit.side - 0.012 : 0.946),
        fit ? Math.max(0.128, fit.sill - 0.286) : 0.245,
        0,
        color,
        true,
      );
    const glow = new T.Mesh(
      new T.PlaneGeometry(4.3, 6.8),
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        uniforms: { ink: { value: new T.Color(color) } },
        vertexShader:
          "varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader:
          "varying vec2 v;uniform vec3 ink;void main(){vec2 d=abs(v-.5)*2.;gl_FragColor=vec4(ink,.72*(1.-smoothstep(.3,.99,length(d*vec2(1.,.98)))));}",
      }),
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = 0.077;
    root.add(glow);
  }
  bake(shell);
  if (!equip.special) return;
  const id = equip.special,
    rig = new T.Group(),
    rotor = new T.Group(),
    h = spec.height + 0.32;
  rig.scale.x = fit ? 1 : 1 / spec.breadth;
  root.add(rig);
  // Keep projectile sockets at their original height and bridge the
  // remaining gap to the fitted roof with a load-bearing rack.
  if (fit) {
    const foot = fit.roof - 0.065,
      top = h - 0.232;
    if (top > foot)
      for (const s of [-1, 1]) {
        box(s * 0.455, foot, 0.01, 0.218, 0.143, 0.908, coal);
        for (const z of [-0.31, 0.31]) {
          box(
            s * 0.455,
            (top + foot) * 0.5,
            z,
            0.108,
            top - foot,
            0.128,
            metal,
          );
          box(s * 0.455, foot + 0.061, z, 0.169, 0.067, 0.188, amber);
        }
      }
  }
  if (detailed) rackMount(h, id, { box, piece, cylinder });
  box(0, h - 0.23, 0, 1.53, 0.105, 1.02, coal);
  for (const s of [-1, 1]) {
    box(s * 0.495, h - 0.395, 0, 0.14, 0.39, 0.8, metal);
    if (!detailed) box(s * 0.665, h - 0.17, 0, 0.076, 0.054, 1.01, amber);
  }
  if (id === "avenger") {
    cylinder(0, h, 0.25, 0.28, 1.05, coal);
    for (const z of [-0.23, 0.04, 0.53, 0.78])
      cylinder(0, h, z, 0.29, 0.051, metal);
    cylinder(0, h, 0.823, 0.215, 0.05, amber);
    cylinder(0, h, 0.86, 0.133, 0.05, coal);
    if (detailed) {
      cylinder(0, h, 0.888, 0.112, 0.018, metal);
      cylinder(0, h, 0.901, 0.087, 0.015, 0x080d0e);
      cylinder(0, h, 0.911, 0.044, 0.015, 0xa3acb2);
      fasteners(0, h, 0.851, 0.177, 10);
      for (const s of [-1, 1]) {
        box(0.39 * s, h, 0.67, 0.239, 0.369, 0.057, coal);
        for (let j = -2; j <= 2; j++)
          box(0.39 * s, h + j * 0.052, 0.704, 0.194, 0.019, 0.025, 0x8b959a);
        piece(
          new T.BoxGeometry(0.234, 0.034, 0.207),
          0.39 * s,
          h + 0.238,
          0.319,
          0x435664,
          false,
          "warning",
        );
        cylinder(0.39 * s, h - 0.139, 0.705, 0.023, 0.02, amber, true);
      }
    }
    for (const s of [-1, 1]) {
      box(0.39 * s, h, 0.3, 0.29, 0.42, 0.71, metal);
      for (let i = 0; i < 6; i++)
        box(0.39 * s, h, 0.06 + i * 0.09, 0.303, 0.438, 0.031, coal);
    }
    bake(rig);
    rotor.position.y = h;
    rig.add(rotor);
    for (let j = 0; j < 7; j++) {
      const a = (j * Math.PI * 2) / 7,
        x = Math.cos(a) * 0.162,
        y = Math.sin(a) * 0.162;
      cylinder(x, y, -0.93, 0.052, 1.38, 0x54616f);
      cylinder(x, y, -1.621, 0.039, 0.006, 0x020408);
      if (detailed) {
        cylinder(x, y, -1.593, 0.059, 0.039, 0x958776);
        cylinder(x, y, -1.572, 0.061, 0.015, 0x303744);
      }
    }
    for (const z of [-1.48, -0.94, -0.45]) {
      cylinder(0, 0, z, 0.224, 0.09, coal);
      if (detailed)
        piece(
          new T.CylinderGeometry(0.226, 0.226, 0.021, 20, 1, true).rotateX(
            Math.PI / 2,
          ),
          0,
          0,
          z - 0.024,
          0xb28b64,
        );
    }
    bake(rotor);
  } else
    for (const [x, y, z] of sockets(spec.height, id)) {
      const missile = id === "swarm",
        r = missile ? 0.17 : 0.19;
      box(x, y, -0.018, r * 2.05, 0.39, 1.37, coal);
      for (let i = 0; i < 5; i++)
        box(x, y, 0.61 - i * 0.195, r * 2.11, 0.408, 0.045, metal);
      cylinder(x, y, 0.69, r, 0.065, metal);
      cylinder(
        x,
        y,
        0.735,
        r * 0.74,
        0.04,
        missile ? 0xf16012 : 0x28b4d9,
        true,
      );
      if (detailed) {
        // Recess the optics behind a physical bezel. The illuminated
        // aperture remains visible around the cooler central assembly.
        fasteners(x, y, 0.729, r * 0.869, 8);
        cylinder(x, y, 0.758, r * 0.6, 0.021, coal);
        cylinder(x, y, 0.774, r * 0.42, 0.022, missile ? 0x7a3215 : 0x205365);
        cylinder(
          x,
          y,
          0.791,
          r * 0.27,
          0.018,
          missile ? 0xffab45 : 0x91ffff,
          true,
        );
        for (const s of [-1, 1]) {
          box(
            x + s * r * 0.75,
            y + 0.202,
            -0.029,
            0.029,
            0.043,
            1.17,
            0x8a9ba2,
          );
          for (let i = 0; i < 5; i++)
            box(
              x + s * r * 1.043,
              y - 0.035,
              -0.535 + i * 0.076,
              0.023,
              0.16,
              0.036,
              0x5b6870,
              0.0,
            );
        }
        box(x, y + 0.205, -0.021, r * 0.93, 0.034, 1.18, 0x353f4b);
        piece(
          new T.BoxGeometry(r * 1.21, 0.015, 0.124),
          x,
          y + 0.229,
          0.31,
          0x424c5b,
          false,
          "warning",
        );
        box(
          x,
          y + 0.225,
          -0.27,
          0.036,
          0.012,
          0.42,
          missile ? amber : 0x29d2d8,
        );
        cylinder(x, y, z - 0.007, r * 0.41, 0.023, 0x141c23);
        cylinder(
          x,
          y,
          z - 0.02,
          r * 0.235,
          0.01,
          missile ? 0xc73a1c : 0xd4ffff,
          true,
        );
      }
      cylinder(x, y, -0.72, r, 0.14, metal);
      cylinder(x, y, -0.8, r * 0.87, 0.08, coal);
      cylinder(
        x,
        y,
        z + 0.04,
        r * 0.55,
        0.08,
        missile ? 0xff4a23 : 0x7fffff,
        true,
      );
      if (!missile) {
        cylinder(x, y, -0.985, 0.112, 0.47, metal);
        for (let i = 0; i < 4; i++) {
          const at = -0.86 - i * 0.099;
          cylinder(x, y, at, 0.14, detailed ? 0.018 : 0.043, 0x36c6ff, true);
          if (detailed) cylinder(x, y, at + 0.028, 0.146, 0.032, 0x374655);
        }
      }
    }
  bake(rig);
  if (!detailed) {
    // A distant roof rack is a few pixels high. Retain the individual
    // tubes and their silhouette in one draw without motor or LED passes.
    const far = new T.Group();
    far.scale.copy(rig.scale);
    far.visible = false;
    root.add(far);
    box(0, h - 0.24, 0, 1.48, 0.15, 0.97, coal);
    if (id === "avenger") {
      box(0, h, 0.22, 0.95, 0.48, 1.09, metal);
      cylinder(0, h, -0.92, 0.207, 1.39, coal);
    } else {
      for (const [x, y, z] of sockets(spec.height, id)) {
        box(x, y, 0, 0.34, 0.39, 1.36, coal);
        cylinder(x, y, z * 0.5, 0.125, -z, metal);
      }
    }
    bake(far);
    root.userData.rackDetail = (distance, dead) => {
      const reduced = distance > (far.visible ? 78 : 94);
      rig.visible = !dead && !reduced;
      far.visible = !dead && reduced;
    };
  }
  root.userData.accessories = (c, dt) => {
    rig.visible = !c.dead;
    if (c.special?.active) rotor.rotation.z += dt * 31;
  };
}
