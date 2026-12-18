import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { byId, finishAt } from "./catalog.js";
import { sockets } from "./special.js";

// Paint and graphics share the factory panel coordinates. Wounds, grime
// and chipped edges therefore stay on top of the artwork after a crash.
export function livery(mat, index, kit) {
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
  mat.customProgramCacheKey = () => key + "-livery";
  mat.onBeforeCompile = (s, r) => {
    compile(s, r);
    s.uniforms.paintMode = { value: mode };
    s.uniforms.tailHue = { value: new T.Color(finish?.end || 0xffffff) };
    s.uniforms.graphic = { value: byId[kit.decal]?.level || 0 };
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
    // Keep the automotive`,
      );
  };
}

export function accessories(root, spec, equip) {
  const { shell, wheels } = root.userData;
  const level = (slot) => byId[equip[slot]]?.level || 0;
  const batch = new Map(),
    coal = 0x131d26,
    metal = 0x687680,
    amber = 0xff6617;
  const box = (x, y, z, w, h, d, c, angle = 0) =>
    piece(new T.BoxGeometry(w, h, d).rotateZ(angle), x, y, z, c);
  function piece(g, x, y, z, c, glow = false) {
    g.translate(x, y, z);
    const color = new T.Color(c),
      arr = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < arr.length; i += 3) color.toArray(arr, i);
    g.setAttribute("color", new T.BufferAttribute(arr, 3));
    if (!batch.has(glow)) batch.set(glow, []);
    batch.get(glow).push(g);
  }
  const cylinder = (x, y, z, r, d, c, lit = false) =>
    piece(
      new T.CylinderGeometry(r, r, d, 20).rotateX(Math.PI / 2),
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
          ? new T.MeshBasicMaterial({ vertexColors: true })
          : new T.MeshStandardMaterial({
              vertexColors: true,
              metalness: 0.66,
              roughness: 0.26,
            }),
      );
      m.castShadow = !lit;
      m.receiveShadow = true;
      parent.add(m);
      geos.forEach((g) => g.dispose());
    }
    batch.clear();
  }
  const bumper = level("bumper"),
    wing = level("wing"),
    rim = level("rim"),
    neon = level("neon");
  if (bumper) {
    for (const side of [-1, 1]) {
      const z = side * 2.38;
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
      if (bumper >= 4) box(0, 0.74, z, 1.68, 0.063, 0.097, metal);
    }
  }
  if (wing) {
    const h = spec.height * 0.8 + 0.24 + wing * 0.058;
    for (const side of [-1, 1]) {
      box(side * 0.61, h * 0.72, 1.76, 0.056, h * 0.56, 0.21, coal);
      box(
        side * (0.94 + wing * 0.045),
        h,
        1.76,
        0.045,
        0.19 + wing * 0.025,
        0.52,
        amber,
      );
    }
    box(0, h, 1.76, 1.9 + wing * 0.09, 0.075, 0.42, coal);
    if (wing > 3) box(0, h - 0.119, 1.8, 1.99, 0.045, 0.25, metal);
  }
  if (rim || level("tire"))
    for (const w of wheels) {
      const color = [
        metal,
        0xcad2e1,
        0xffb22f,
        0xf26324,
        0x1e89ff,
        0xdc1646,
        0xfdf9ff,
      ][rim];
      const side = Math.sign(w.position.x);
      if (rim) {
        const hoop = new T.Mesh(
          new T.TorusGeometry(0.31, 0.024, 8, 40),
          new T.MeshStandardMaterial({
            color,
            metalness: 0.57,
            roughness: 0.25,
          }),
        );
        hoop.rotation.y = Math.PI / 2;
        hoop.position.x = 0.191 * side;
        w.add(hoop);
      }
      if (level("tire")) w.scale.x *= 1 + 0.035 * level("tire");
    }
  if (neon) {
    const color = [
      0, 0x50ceff, 0xff770a, 0x924aff, 0x84ff00, 0xff1154, 0x00ffbe,
    ][neon];
    for (const side of [-1, 1])
      piece(
        new T.BoxGeometry(0.053, 0.045, 2.75),
        side * 0.946,
        0.245,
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
  rig.scale.x = 1 / spec.breadth;
  root.add(rig);
  box(0, h - 0.23, 0, 1.53, 0.105, 1.02, coal);
  for (const s of [-1, 1]) {
    box(s * 0.495, h - 0.395, 0, 0.14, 0.39, 0.8, metal);
    box(s * 0.665, h - 0.17, 0, 0.076, 0.054, 1.01, amber);
  }
  if (id === "avenger") {
    cylinder(0, h, 0.25, 0.28, 1.05, coal);
    for (const z of [-0.23, 0.04, 0.53, 0.78])
      cylinder(0, h, z, 0.29, 0.051, metal);
    cylinder(0, h, 0.823, 0.215, 0.05, amber);
    cylinder(0, h, 0.86, 0.133, 0.05, coal);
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
      cylinder(x, y, -0.93, 0.052, 1.38, metal);
      cylinder(x, y, -1.621, 0.039, 0.006, 0x020408);
    }
    for (const z of [-1.48, -0.94, -0.45]) cylinder(0, 0, z, 0.224, 0.09, coal);
    bake(rotor);
  } else
    for (const [x, y, z] of sockets(spec.height, id)) {
      const missile = id === "swarm",
        r = missile ? 0.17 : 0.19;
      box(x, y, -0.018, r * 2.05, 0.39, 1.37, coal);
      for (let i = 0; i < 5; i++)
        box(x, y, 0.61 - i * 0.195, r * 2.11, 0.408, 0.045, metal);
      cylinder(x, y, 0.69, r, 0.065, metal);
      cylinder(x, y, 0.735, r * 0.74, 0.04, missile ? amber : 0x36fafa, true);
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
        for (let i = 0; i < 4; i++)
          cylinder(x, y, -0.86 - i * 0.099, 0.14, 0.043, 0x25faff, true);
      }
    }
  bake(rig);
  root.userData.accessories = (c, dt) => {
    rig.visible = !c.dead;
    if (c.special?.active) rotor.rotation.z += dt * 31;
  };
}
