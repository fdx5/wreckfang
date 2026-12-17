import { viaduct } from "./bridge.js";
import { stoneMaterial, terrainBatch } from "./scenery.js";
import * as T from "three";
import { texture } from "./car.js";
import { tracks } from "./race.js";
const { sin, cos, abs, floor } = Math;
const noise = (n) => abs(sin(n * 123.49 + 54) * 4724.11) % 1;
export const assets = {};
export async function preload() {
  const loader = new T.TextureLoader();
  await Promise.all(
    ["panorama", "tar", "vista", "refinery", "storm", "wearplate", "prop4"].map(
      async (key) => {
        const map = await loader.loadAsync("/" + key + ".webp");
        map.colorSpace = T.SRGBColorSpace;
        if (key === "tar") {
          map.wrapS = map.wrapT = T.RepeatWrapping;
          map.anisotropy = 8;
        }
        assets[key] = map;
      },
    ),
  );
  assets.wearplate.wrapS = assets.wearplate.wrapT = T.RepeatWrapping;
  assets.soft = texture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "white");
    g.addColorStop(0.26, "#ffffff96");
    g.addColorStop(1, "#ffffff00");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  assets.shadow = texture(256, 256, (c) => {
    c.shadowBlur = 17;
    c.shadowColor = "#000";
    c.fillStyle = "#000";
    for (let i = 0; i < 3; i++) c.fillRect(45, 37, 166, 182);
  });
}
export function signMap(text, theme = 0) {
  return texture(1024, 128, (c, w, h) => {
    c.fillStyle = theme ? "#f94c12" : "#10151b";
    c.fillRect(0, 0, w, h);
    c.fillStyle = theme ? "#15191b" : "#fff2d7";
    c.font = "italic 100px Anton,Impact";
    c.textAlign = "center";
    c.fillText(text, w / 2, 108, 702);
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 4; j++) {
        if ((i + j) % 2 === 0)
          c.fillRect(i * 32 + (i > 3 ? 768 : 0), j * 32, 32, 32);
      }
  });
}
function skyBox(map, haze) {
  const m = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { sky: { value: map }, haze: { value: haze } },
    vertexShader: `varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
    fragmentShader: `varying vec3 v;uniform sampler2D sky;uniform vec3 haze;
 void main(){vec3 d=normalize(v);float u=atan(d.x,-d.z)*.15915494+.538;
 float t=.195+asin(d.y)*.78;
 float x=.04+fract(u)*.96;
 float y=clamp(t,.005,.995);
 vec3 c=texture2D(sky,vec2(x,y)).rgb;
 if(x>.96)c=mix(c,texture2D(sky,vec2(x-.96,y)).rgb,smoothstep(.96,1.,x));
 c=mix(haze,c,smoothstep(-.025,.128,t));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
  });
  let sphere = new T.Mesh(new T.SphereGeometry(690, 48, 24), m);
  sphere.renderOrder = -10;
  return sphere;
}
export function buildCircuit(scene, track) {
  const id = track.id,
    map = assets[["panorama", "refinery", "storm"][id]];
  map.wrapS = T.RepeatWrapping;
  map.needsUpdate = true;
  scene.fog = new T.FogExp2([0xf4b97f, 0xd99252, 0xb05136][id], 0.0036);
  const sky = skyBox(map, scene.fog.color);
  scene.add(sky);
  const batch = terrainBatch(track);
  const asphalt = stoneMaterial("race", 0xfaf6f4, id === 2 ? 0.63 : 0.94, 1.67);
  asphalt.color.multiplyScalar(2.36);
  const earth = stoneMaterial(
    "rally",
    id === 2 ? 0xaaa5a1 : 0xffd3b9,
    0.92,
    1.18,
  );

  for (const mat of [asphalt, earth]) {
    mat.onBeforeCompile = (s) => {
      s.uniforms.macro = { value: assets.tar };
      s.uniforms.paved = { value: mat === asphalt ? 1 : 0 };
      s.fragmentShader =
        "uniform sampler2D macro;uniform float paved;\n" + s.fragmentShader;
      s.fragmentShader = s.fragmentShader.replace(
        "#include <roughnessmap_fragment>",
        `
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor + .14*(1.-rubber)+wear*.64-tar*.25-fill*.13,.39,1.);
      `,
      );
      s.fragmentShader = s.fragmentShader.replace(
        "#include <map_fragment>",
        `
 #include <map_fragment>
 vec2 road=vMapUv*4.;
 float drift=.49*sin(road.y*.054)+.26*sin(road.y*.17);
 float tx=abs(road.x+drift);
 float groove=abs(mod(tx,4.4)-2.2);
 float rubber=1.-smoothstep(.11,.57,abs(groove-1.02));
 float wear=texture2D(map,vMapUv*vec2(.31,.08)).r;
 float grain=texture2D(map,vMapUv*vec2(2.1,1.7)).r;
 diffuseColor.rgb*=.66+clamp(grain*13.,0.,.74);
 diffuseColor.rgb*=1.-.31*smoothstep(.15,.75,abs(sin(road.x*2.91+sin(road.y*.06)*.39)))*rubber;
 float seam=1.-smoothstep(.0,.035,abs(mod(road.x,4.1)-2.05));
 diffuseColor.rgb*=1.17+1.45*wear-rubber*.43-.18*seam;
 float aggregate=texture2D(macro,road*vec2(.14,.16)).r;
 float cuts=texture2D(macro,road*vec2(.63,.42)).r;
 float grooveFine=smoothstep(.07,.36,abs(sin((tx+.063*wear)*29.14)));
 float tire=1.-smoothstep(.075,.208,abs(groove-1.02));
 float shoulder=smoothstep(6.89,9.25,abs(road.x)+aggregate*2.);
 diffuseColor.rgb*=clamp(.47+aggregate*3.4+cuts*1.14,.46,1.66);
 diffuseColor.rgb*=1.-(.28+.2*grooveFine)*tire;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.224,.12,.074)*(.38+aggregate*2.),shoulder*.56);
 diffuseColor.rgb*=.67+.33*(1.-smoothstep(7.75,9.6,tx));
 // Resurfacing cuts and sealed edges in road coordinates, including banked bends.
 float cell=floor(road.y/19.);
 vec3 h=fract(sin(cell*vec3(2.73,8.62,1.34))*3271.1);
 vec2 q=vec2(road.x-13.*(h.x-.5),mod(road.y,19.)-5.-8.*h.y);
 q.x+=q.y*(h.y-.5)*.19;
 vec2 rect=abs(q)-vec2(.57+h.z*1.17,1.04+2.85*h.x);
 float sd=max(rect.x,rect.y)+.27*(aggregate+cuts-.32);
 float patchWeight=paved*step(.33,h.z)*(1.-smoothstep(26.,60.,length(vViewPosition)));
 float fill=(1.-smoothstep(-.018,.018,sd))*patchWeight;
 float tar=(1.-smoothstep(.017,.066,abs(sd)))*patchWeight;
 diffuseColor.rgb*=1.-.49*tar+fill*(.21*h.x-.41);
 `,
      );
    };
  }
  const plain = new T.MeshStandardMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    roughness: 0.8,
  });
  plain.onBeforeCompile = (shader) => {
    shader.uniforms.grunge = { value: assets.tar };
    shader.vertexShader =
      "varying vec3 surfacePos;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nsurfacePos=position;",
      );
    shader.fragmentShader =
      "varying vec3 surfacePos;uniform sampler2D grunge;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
 #include <color_fragment>
 float grit=texture2D(grunge,(surfacePos.xz+surfacePos.y*vec2(.86,.32))*.21).r;
 diffuseColor.rgb*=clamp(.41+grit*4.5,.41,1.01);
 `,
      );
  };
  const soft = new T.MeshBasicMaterial({
    map: assets.prop4,
    alphaTest: 0.39,
    side: T.DoubleSide,
  });
  const panels = [
    "WRECKFANG",
    "OVERDRIVE",
    tracks[id][1],
    "FINISH",
    "START",
  ].map(
    (v, i) =>
      new T.MeshStandardMaterial({
        map: signMap(v, i % 2),
        side: T.DoubleSide,
      }),
  );
  const arrow = texture(256, 128, (c) => {
    c.fillStyle = "#191612";
    c.fillRect(0, 0, 256, 128);
    c.fillStyle = "#ff9617";
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      for (const [x, y] of [
        [0, 5],
        [36, 5],
        [84, 64],
        [36, 123],
        [0, 123],
        [48, 64],
      ])
        c.lineTo(x + i * 85, y);
      c.fill();
    }
  });
  const arrows = new T.MeshBasicMaterial({ map: arrow, side: T.DoubleSide });
  const pitWall = new T.MeshStandardMaterial({
    side: T.DoubleSide,
    map: texture(2048, 2048, (c) => {
      // A 4 by 8 atlas gives each bay a number without adding draw calls.
      for (let bay = 0; bay < 32; bay++) {
        c.save();
        c.translate((bay % 4) * 512, Math.floor(bay / 4) * 256);
        c.scale(0.5, 0.5);
        c.fillStyle = "#111619";
        c.fillRect(0, 0, 1024, 512);
        for (let j = 0; j < 56; j++) {
          c.fillStyle = j % 2 ? "#262f38" : "#171e23";
          c.fillRect(0, j * 9, 1024, 8);
        }
        c.fillStyle = bay % 4 < 2 ? "#cd4119" : "#416585";
        c.fillRect(0, 66, 1024, 72);
        c.font = "italic 185px Anton";
        c.fillStyle = "#c7b697";
        c.fillText(String(bay + 1).padStart(2, "0"), 51, 352);
        c.font = "italic 72px Anton";
        c.fillText("WRECKFANG", 368, 275);
        c.fillStyle = "#e07227";
        c.fillRect(384, 312, 571, 12);
        c.fillStyle = "#151921";
        c.fillRect(0, 0, 1024, 31);
        c.fillStyle = "#fff3df";
        for (let j = 0; j < 2; j++) c.fillRect(69 + 498 * j, 9, 364, 13);
        c.restore();
      }
    }),
  });
  const rimrock = stoneMaterial(
    "granite",
    id === 0 ? 0xc88f76 : 0x8e7970,
    0.95,
    1.28,
  );
  const chunks = [];
  const mark = new T.MeshBasicMaterial({
    color: 0xffc05c,
    side: T.DoubleSide,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
  });
  const marks = [];
  for (const turn of track.turns) {
    const vertices = [];
    for (let j = -60; j <= 26; j += 5) {
      const s = turn.s + j,
        x = turn.dir * (5.85 * Math.exp(-((j / 27) ** 2)) - 2.45);
      for (const side of [-1, 1]) {
        for (const [offset, width] of [
          [1, 0],
          [0, 0.92],
          [-0.56, 0.92],
          [1, 0],
          [-0.56, 0.92],
          [0.44, 0],
        ]) {
          vertices.push(
            ...track.point(s + offset, x + side * width, 0.086).toArray(),
          );
        }
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    const mesh = new T.Mesh(geo, mark);
    scene.add(mesh);
    marks.push({ turn, mesh });
  }
  function line(race) {
    const a = race.corner(race.player);
    for (const { turn, mesh } of marks)
      mesh.visible =
        !!a && turn.s === a.s && a.distance < 139 && a.distance > -18;
    mark.color.set(
      a?.brake ? 0xff3414 : race.player.v > a?.speed + 2 ? 0xffb42c : 0x52ecbf,
    );
  }

  // Wider ribbons enclose the banked course. Chunk culling keeps distant cliffs off the GPU.
  for (let first = 0; first < track.length; first += 84) {
    const end = Math.min(first + 84, track.length),
      meshes = new Map(),
      group = new T.Group();
    chunks.push({ first, group });
    scene.add(group);
    const rocks = batch(group);
    const span = id === 0 ? [222, 326] : id === 1 ? [1000, 1152] : [110, 246];
    if (first <= span[0] && end > span[0])
      viaduct(group, track, ...span, [0xc03c1a, 0x996227, 0x4e656d][id]);
    function quad(mat, a, b, c, d, uv = [0, 0, 1, 1], col = 0xffffff) {
      if (!meshes.has(mat))
        meshes.set(mat, { pos: [], uv: [], colors: [], index: [] });
      const data = meshes.get(mat),
        k = data.pos.length / 3;
      const color = new T.Color(col);
      for (const v of [a, b, c, d]) {
        data.pos.push(v.x, v.y, v.z);
        if (mat.vertexColors) data.colors.push(color.r, color.g, color.b);
      }
      const [l, t, r, f] = uv;
      data.uv.push(l, t, r, t, r, f, l, f);
      data.index.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
    const p = (z, x, y) => track.point(z, x, y);
    function slab(s, x, y, w, h, d, col) {
      const a = s - d / 2,
        b = s + d / 2,
        l = x - w / 2,
        r = x + w / 2;
      const corners = [p(a, l, y), p(a, r, y), p(b, r, y), p(b, l, y)],
        top = [p(a, l, y + h), p(a, r, y + h), p(b, r, y + h), p(b, l, y + h)];
      for (let j = 0; j < 4; j++) {
        const k = (j + 1) % 4;
        quad(plain, corners[j], corners[k], top[k], top[j], undefined, col);
      }
      quad(plain, ...top, undefined, col);
    }
    // Keep the refinery vertical even on banked sections of the road.
    function vessel(s, x, r, h, stack) {
      const center = p(s, x, 0);
      const sides = stack ? 12 : 28;
      const at = (i, y, radius = r) => {
        const angle = (i * 2 * Math.PI) / sides;
        return new T.Vector3(
          center.x + cos(angle) * radius,
          center.y + y,
          center.z + sin(angle) * radius,
        );
      };
      function course(a, b, col, rad = r) {
        for (let m = 0; m < sides; m++)
          quad(
            plain,
            at(m, a, rad),
            at(m, b, rad),
            at(m + 1, b, rad),
            at(m + 1, a, rad),
            undefined,
            col,
          );
      }
      course(-5, 1, 0x432c27);
      if (stack) {
        for (let i = 1; i < h; i += 3) {
          course(i, i + 3, i % 2 ? 0x983c23 : 0xbfae97);
          course(i, i + 0.14, 0x422c22, r + 0.09);
        }
        course(h, h + 0.32, 0x2e2020, r + 0.1);
      } else {
        course(1, h - 3, 0x927366);
        course(h - 3, h - 1.5, 0x9c381c);
        course(h - 1.5, h, 0x967966);
        for (let y = 1; y < h; y += 2.1)
          course(y, y + 0.065, 0x594138, r + 0.05);
        for (let m = 0; m < sides; m++)
          quad(
            plain,
            at(m, h),
            at(m + 1, h),
            at(m, h, 0),
            at(m, h, 0),
            undefined,
            0x433630,
          );
      }
      const top = stack ? h - 5 : h;
      course(top - 0.22, top, 0x332524, r + 0.45);
      course(top + 0.9, top + 1, 0xe29936, r + 0.42);
      for (let m = 0; m < sides; m++)
        quad(
          plain,
          at(m, top, r + 0.42),
          at(m + 0.09, top, r + 0.42),
          at(m + 0.09, top + 1, r + 0.42),
          at(m, top + 1, r + 0.42),
          undefined,
          0x36271a,
        );
      const toward = track.at(s).p.clone().sub(center).setY(0).normalize();
      const ladder = (u, v) =>
        center
          .clone()
          .addScaledVector(toward, r + 0.19)
          .add(new T.Vector3(-toward.z * u, v, toward.x * u));
      function rail(a, b, y, z) {
        quad(
          plain,
          ladder(a, y),
          ladder(b, y),
          ladder(b, z),
          ladder(a, z),
          undefined,
          0x3a2924,
        );
      }
      for (const d of [-0.37, 0.37]) rail(d - 0.055, d + 0.055, 0, top + 1);
      for (let y = 0.2; y < top; y += 0.49) rail(-0.37, 0.37, y, y + 0.06);
    }
    for (let i = first; i < end; i++) {
      const onSpan = i >= span[0] && i < span[1];
      const { dirt, k, works } = track.at(i),
        surface = dirt ? earth : asphalt;
      const strip = (mat, l, r, y = 0, color = 0xffffff, scale = 8) =>
        quad(
          mat,
          p(i, l, y),
          p(i, r, y),
          p(i + 1, r, y),
          p(i + 1, l, y),
          [l / scale, i / scale, r / scale, (i + 1) / scale],
          color,
        );
      strip(surface, -9.45, 9.45, 0, 0xffffff, 4);
      if (works) {
        const side = Math.sign(works),
          wall = 9.3 * side - works,
          next = 9.3 * side - track.at(i + 1).works;
        const edge = (t, y, o = 0) => p(i + t, (t ? next : wall) + side * o, y);
        for (const [a, b, col] of [
          [0, 0.24, 0x393537],
          [0.24, 0.82, i % 4 < 2 ? 0xf2660f : 0xede2bf],
          [0.82, 0.91, 0x433938],
        ])
          quad(
            plain,
            edge(0, a),
            edge(1, a),
            edge(1, b),
            edge(0, b),
            undefined,
            col,
          );
        quad(
          plain,
          edge(0, 0.91),
          edge(1, 0.91),
          edge(1, 0.91, 0.51),
          edge(0, 0.91, 0.51),
          undefined,
          0x6a6765,
        );
        quad(
          plain,
          edge(0, 0.045, -0.31),
          edge(1, 0.045, -0.31),
          edge(1, 0.045, -0.47),
          edge(0, 0.045, -0.47),
          undefined,
          0xffb623,
        );
        if (i % 7 === 0) {
          slab(i, wall + side * 0.22, 0.9, 0.15, 0.64, 0.15, 0x272125);
          slab(i, wall + side * 0.22, 1.45, 0.23, 0.24, 0.24, 0xff8812);
        }
        if (i % 21 === 0 && Math.abs(works) > 0.5) {
          const x = wall + side * 0.66;
          quad(
            arrows,
            p(i, x + 0.88 * side, 1.18),
            p(i, x - 0.88 * side, 1.18),
            p(i, x - 0.88 * side, 2.37),
            p(i, x + 0.88 * side, 2.37),
          );
        }
      }
      // Break the hard asphalt/gravel seam with a feathered tongue of aggregate.
      if (!dirt) {
        for (const direction of [-1, 1])
          if (track.at(i + direction * 10).dirt) {
            let offset = 1;
            while (offset < 10 && !track.at(i + direction * offset).dirt)
              offset++;
            for (let lane = -9; lane < 9; lane++) {
              const width = 0.1 + noise(lane * 436 + 1) * 0.78;
              if (offset > 2 + noise(lane * 196 + 3) * 7) continue;
              quad(
                earth,
                p(i, lane, 0.018),
                p(i, lane + width, 0.018),
                p(i + 1, lane + width * 0.93, 0.018),
                p(i + 1, lane, 0.018),
                [lane / 4, i / 4, (lane + width) / 4, (i + 1) / 4],
              );
            }
          }
      }
      if (i >= track.length - 40 && i % 4 === 0) {
        for (let side of [-1, 1]) {
          const x = 2.35 * side;
          strip(plain, x - 1.43, x - 1.33, 0.027, 0xe9e3cc);
          strip(plain, x + 1.33, x + 1.43, 0.027, 0xe9e3cc);
          quad(
            plain,
            p(i, x - 1.43, 0.029),
            p(i, x + 1.43, 0.029),
            p(i + 0.135, x + 1.43, 0.029),
            p(i + 0.135, x - 1.43, 0.029),
            undefined,
            0xe9e3cc,
          );
        }
      }
      if (id === 2 && i > 110 && i % 610 < 72 && track.length - i > 90) {
        if (i % 4 === 0) {
          for (const side of [-1, 1]) {
            slab(i, side * 9.72, 0, 1.15, 9.6, 4.05, 0x393235);
            slab(i, side * 9.09, 2, 0.24, 1, 1, 0xfe5612);
            slab(i, side * 9.09, 0.2, 0.24, 0.16, 3.98, 0xe7b782);
          }
          slab(i, 0, 9.1, 21.1, 1.5, 4.02, 0x2f2621);
          slab(i, 0, 8.95, 18.9, 0.25, 0.37, 0x534640);
          slab(i, 0, 8.86, 4.5, 0.12, 0.31, 0xffdf87);
        }
      }
      if (i < 2)
        for (let a = -9; a < 9; a++)
          strip(plain, a, a + 1, 0.019, (a + i) % 2 ? 0xe8e0c9 : 0x15191e);
      if (!dirt && i > 2 && i % 9 < 4)
        strip(plain, -0.075, 0.075, 0.016, 0xe5ddd0);
      for (const side of [-1, 1]) {
        const x = side * 9.3;
        if (!dirt) {
          strip(plain, side * 8.13, side * 8.29, 0.018, 0xfff0ce);
          strip(plain, side * 8.35, x, 0.036, i % 6 < 3 ? 0xe83113 : 0xeee2d8);
        }
        if (!onSpan) {
          const h = (z) => 0.88 * sin(z * 0.048) + 0.44 * sin(z * 0.149) - 0.64;
          quad(
            earth,
            p(i, x, -0.07),
            p(i, side * 24, h(i)),
            p(i + 1, side * 24, h(i + 1)),
            p(i + 1, x, -0.07),
            [0, i / 8, 1.9, (i + 1) / 8],
          );
          const slope = (s, t) =>
            p(
              s,
              side * (24 + t * 29),
              h(s) -
                t * (36 + sin(s * 0.21) * 5) +
                sin(t * 3.14) * sin(s * 0.18) * 4,
            );
          for (let k = 0; k < 4; k++)
            quad(
              rimrock,
              slope(i, k / 4),
              slope(i, (k + 1) / 4),
              slope(i + 1, (k + 1) / 4),
              slope(i + 1, k / 4),
              [k * 0.6, i / 13, (k + 1) * 0.6, (i + 1) / 13],
            );
        } else {
          strip(plain, x, side * 10.83, -0.06, 0x24272a);
          if (i % 14 === 0 && side < 0)
            quad(
              plain,
              p(i, -9.4, 0.011),
              p(i, 9.4, 0.011),
              p(i + 0.156, 9.4, 0.011),
              p(i + 0.156, -9.4, 0.011),
              undefined,
              0x24272a,
            );
        }
        const wallColor = i % 16 < 8 ? (dirt ? 0xff8b0a : 0xc42810) : 0xdfd4bc;
        const wall = (bottom, top, offset, col) =>
          quad(
            plain,
            p(i, x + offset * side, bottom),
            p(i + 1, x + offset * side, bottom),
            p(i + 1, x + offset * side, top),
            p(i, x + offset * side, top),
            undefined,
            col,
          );
        wall(-0.21, 0.81, 0, wallColor);
        wall(0.025, 0.22, -0.02, 0x272526);
        wall(0.78, 0.9, -0.012, 0x8c8579);
        strip(plain, x, x + 0.42 * side, 0.88, 0x685d59);
        if (i % 5 === 0) {
          slab(i, x, 0.78, 0.17, 0.44, 0.17, 0x24272a);
          slab(i, x, 1.09, 0.19, 0.12, 0.19, 0xffba34);
        }
        if (i % 12 === 0 && Math.abs(k) > 0.006 && k * side < 0) {
          const dir = Math.sign(k);
          quad(
            arrows,
            p(i, x - 1.51 * dir, 1.34),
            p(i, x + 1.51 * dir, 1.34),
            p(i, x + 1.51 * dir, 2.88),
            p(i, x - 1.51 * dir, 2.88),
          );
          slab(i, x, 0.76, 0.13, 2, 0.13, 0x242224);
        }
        if (i % 48 === 0) {
          const z = i + 1;
          const a = x - 0.05 * side;
          quad(
            panels[(i / 48) % 3],
            p(z + (side < 0 ? 0 : 7), a, 0.09),
            p(z + (side < 0 ? 7 : 0), a, 0.09),
            p(z + (side < 0 ? 7 : 0), a, 0.83),
            p(z + (side < 0 ? 0 : 7), a, 0.83),
          );
        }
        const j = i + (side < 0 ? 371 : 0);
        // Course furniture doubles as close-range speed references.
        if (!dirt && i % 6 === 0) {
          for (const lane of [3.98, 7.76]) {
            slab(i, lane * side, 0.023, 0.104, 0.02, 0.215, 0xffdf99);
          }
        }
        if (!dirt && i % 12 < 4)
          strip(plain, side * 4.05, side * 4.125, 0.022, 0xcecdc1);
        if (i % 24 === 0) {
          const stand = side * 9.72;
          slab(i, stand, 0.14, 0.19, 3.4, 0.195, 0x37383a);
          slab(
            i,
            stand,
            2.73,
            0.224,
            0.48,
            0.25,
            id === 2 ? 0x80daff : 0xff450e,
          );
          slab(i, stand, 3.22, 0.232, 0.18, 0.27, 0xffe6a1);
        }
        if ((abs(i - span[0]) < 11 || abs(i - span[1]) < 11) && i % 6 === 0)
          rocks.add("crag", i, side * 23, -18, -side * 1.6, 2.65, 4.21, 2.7);
        if (onSpan) {
          if (i % 16 === 0)
            rocks.add(
              "bluff",
              i,
              side * (50 + noise(j) * 18),
              -34,
              -side * 1.49,
              4,
              5.8 + noise(j) * 4,
              4,
            );
          continue;
        }
        if (i < 88 || track.length - i < 86) {
          if (i % 12 === 0) {
            const face = (v, y) => p(i + v, side * 13.76, y);
            const bay =
              (side < 0 ? 0 : 16) +
              7 +
              Math.floor((i < 88 ? i : i - track.length) / 12);
            const u = (bay % 4) / 4,
              v = 1 - Math.floor(bay / 4) / 8;
            slab(i, side * 16.3, -2.3, 4.83, 10.68, 12.01, 0x292933);
            quad(
              pitWall,
              face(-5.83 * side, 0.16),
              face(5.83 * side, 0.16),
              face(5.83 * side, 5.02),
              face(-5.83 * side, 5.02),
              [u + 0.249, v - 0.124, u + 0.001, v - 0.001],
            );
            slab(i, side * 13.6, 5.14, 0.64, 0.41, 12, 0xe7430e);
            for (let k = 0; k < 5; k++) {
              slab(
                i - 4.8 + 2.4 * k,
                side * 13.84,
                5.73,
                0.23,
                1.77,
                2.25,
                k % 2 ? 0x283a4e : 0x344d5b,
              );
              slab(
                i - 4.8 + 2.4 * k,
                side * 13.64,
                7.41,
                0.17,
                0.082,
                2.2,
                0xffd082,
              );
            }
            slab(i, side * 13.2, 8.18, 1.66, 0.32, 12, 0x141e28);
            slab(i + 5.77, side * 13.01, 0, 0.77, 9.45, 0.37, 0x35383f);
            slab(i, side * 11.5, 2.51, 0.086, 0.068, 12, 0x6e6a64);
            slab(i, side * 11.5, 3.08, 0.086, 0.068, 12, 0x413d38);
            slab(i, side * 18.8, 1, 0.32, 9, 0.33, 0x3c393a);
            slab(i, side * 15, 9.3, 9, 0.29, 11.98, 0x2c323a);
            slab(i, side * 10.5, 8.95, 0.19, 0.38, 11.98, 0xc7330c);
            for (let n = -3; n <= 3; n++)
              slab(
                i + n * 1.41,
                side * 10.71,
                8.69,
                0.44,
                0.28,
                0.92,
                0xffedb3,
              );
          }
        } else if (id === 0 && i % 37 === 0 && i > 144 && abs(k) < 0.009) {
          const tx = side * 14;
          slab(i, tx, -2, 0.231, 12, 0.23, 0x4e2b15);
          for (const y of [6.8, 8.88]) {
            slab(i, tx, y, 3.46, 0.18, 0.24, 0x483125);
            for (const f of [-1, 1]) {
              const x = tx + 1.44 * f;
              slab(i, x, y + 0.1, 0.245, 0.36, 0.245, 0x242c33);
              const link = (t) =>
                p(i + 37 * t, x, y + 0.4 - Math.sin(t * Math.PI) * 1.62);
              if (
                abs(track.at(i + 37).k) < 0.009 &&
                !(i + 37 >= span[0] && i + 37 < span[1])
              )
                for (let j = 0; j < 8; j++) {
                  const l = link(j / 8),
                    r = link((j + 1) / 8);
                  quad(
                    plain,
                    l,
                    r,
                    r.clone().add(new T.Vector3(0, 0.052, 0)),
                    l.clone().add(new T.Vector3(0, 0.052, 0)),
                    undefined,
                    0x241e19,
                  );
                }
            }
          }
        } else if (id === 2 && i % 6 === 0) {
          const x = side * (13 + noise(j) * 9);
          const h = 6 + noise(j + 1) * 12;
          slab(i, x, -2, 0.49, h * 0.82, 0.49, 0x39271e);
          for (let row = 0; row < 4; row++) {
            const y = h * (0.14 + row * 0.172),
              size = h * (0.224 - row * 0.03);
            const tip = p(i, x, y + h * 0.412);
            for (let edge = 0; edge < 8; edge++) {
              const v = (n) =>
                p(
                  i + size * cos(n * 0.7854),
                  x + size * sin(n * 0.7854),
                  y + noise(i + n) * 0.83,
                );
              quad(
                plain,
                v(edge),
                v(edge + 1),
                tip,
                tip,
                undefined,
                [0x112d29, 0x1f392c, 0x234432, 0x36533d][row],
              );
            }
          }
        }
        if (i > 92 && i < track.length - 92 && i % 4 === 0) {
          const a = side * (10.8 + noise(j) * 9),
            w = 0.64 + noise(j + 3) * 1.5;
          quad(
            soft,
            p(i, a - w, -0.39),
            p(i, a + w, -0.39),
            p(i, a + w, w * 1.55),
            p(i, a - w, w * 1.55),
          );
        }
        if (i > 92 && i < track.length - 92) {
          if (i % 9 === 0 && id !== 1) {
            const far = (t, x) =>
              p(t, side * x, -14 + sin(t * 0.069) * 4 + cos(t * 0.039) * 3);
            quad(
              rimrock,
              p(i, side * 28, -24),
              p(i + 9, side * 28, -24),
              far(i + 9, 74),
              far(i, 74),
              [0, 0, 1, 3],
            );
          }
          if (j % 8 === 0) {
            const size = 0.52 + noise(j - 2) * 1.24;
            rocks.add(
              "granite",
              i,
              side * (12.6 + noise(j) * 8),
              -1.06,
              noise(j + 1) * 6.28,
              size,
              size * 1.27,
              size,
            );
          }
          if (
            id !== 1 &&
            j % 24 === 0 &&
            k * side < 0.009 &&
            (side < 0 || Math.sin(i * 0.036) > -0.29)
          ) {
            const factor = 1.16 + noise(j + 4) * 1.05;
            const key = noise(j + 85) > 0.55 ? "crag" : "bluff";
            const x = side * (11.52 + factor * 4 + noise(j - 2) * 4.1);
            rocks.add(
              key,
              i,
              x,
              -2.22,
              -side * 1.57 + (noise(j) - 0.5) * 0.37,
              factor,
              factor * (0.88 + noise(j) * 0.96),
              factor,
            );
            if (noise(j) > 0.57)
              rocks.add(
                "crag",
                i + 7,
                side * 25,
                -4.8,
                -side * 1.48,
                3.83,
                3.7 + noise(j) * 3.21,
                3.16,
              );
          }
          if (
            id !== 1 &&
            j % 91 === 0 &&
            k * side < 0.003 &&
            noise(j + 7) > 0.45
          )
            rocks.add(
              "bluff",
              i,
              side * 63,
              -10,
              -side * 1.58,
              5,
              6.6 + noise(j + 11) * 3,
              6,
            );
        }
        if (id === 1 && j % 67 === 0)
          vessel(i, side * 21, 6 + noise(j), 11 + noise(j + 1) * 7, false);
        if (id === 1 && i % 180 === 0 && i > 0) {
          slab(i, side * 10, -0.4, 0.61, 11.8, 0.62, 0x47362d);
          for (let a = 0; a < 4; a++)
            slab(
              i + a * 0.84,
              side * 5.5,
              8 + side * 0.35,
              11,
              0.68,
              0.68,
              a % 2 ? 0xb1451f : 0x624738,
            );
        }
        if (id === 1 && j % 87 === 0) vessel(i, side * 17, 1.33, 25, true);
        if (
          !dirt &&
          i % 8 === 0 &&
          (i < 144 || track.length - i < 170 || id === 1)
        ) {
          slab(i, side * 9.68, 0.82, 0.101, 2.55, 0.101, 0x1d2024);
          for (let k = 0; k < 5; k++) wallLine(k);
          function wallLine(k) {
            const y = 1.12 + k * 0.55;
            quad(
              plain,
              p(i, side * 9.65, y),
              p(i + 8, side * 9.65, y),
              p(i + 8, side * 9.65, y + 0.036),
              p(i, side * 9.65, y + 0.036),
              undefined,
              0x343637,
            );
          }
        }
        if (
          j % 32 === 0 ||
          (i % 9 === 0 && (i < 65 || track.length - i < 76))
        ) {
          const a = side * 10.4;
          slab(i, a, -0.3, 0.081, 5.1, 0.081, 0x292b2c);
          for (let step = 0; step < 4; step++) {
            let t = step / 4,
              b = t + 0.25;
            const edge = (v) => a + side * (0.75 + 0.19 * sin(v * 4 + i));
            quad(
              plain,
              p(i, a, 2 + 2.8 * t),
              p(i - 0.44, edge(t), 2 + 2.8 * t),
              p(i - 0.44, edge(b), 2 + 2.8 * b),
              p(i, a, 2 + 2.8 * b),
              undefined,
              step % 2 ? 0x101218 : 0xee4521,
            );
          }
        }
      }
      if (i === 0 || (i % 560 === 0 && track.length - i > 160)) {
        for (const s of [-1, 1]) {
          slab(i, s * 9.47, 0, 0.59, 7.7, 0.95, 0x262a2e);
          slab(i, s * 9.47, 2.1, 0.63, 2.35, 0.98, 0xe7470e);
        }
        slab(i, 0, 5.62, 19.8, 2, 1, 0x15191e);
        quad(
          panels[i === 0 ? 4 : i % 3],
          p(i - 0.54, -8, 5.69),
          p(i - 0.54, 8, 5.69),
          p(i - 0.54, 8, 7.55),
          p(i - 0.54, -8, 7.55),
        );
        for (let j = -3; j <= 3; j++)
          slab(i - 0.42, j * 2.5, 5.38, 1.7, 0.19, 0.25, 0xffeb9d);
      }
    }
    rocks.finish();
    for (const [material, data] of meshes) {
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(data.pos, 3));
      geo.setAttribute("uv", new T.Float32BufferAttribute(data.uv, 2));
      if (data.colors.length)
        geo.setAttribute("color", new T.Float32BufferAttribute(data.colors, 3));
      geo.setIndex(data.index);
      geo.computeVertexNormals();
      const mesh = new T.Mesh(geo, material);
      mesh.receiveShadow = true;
      mesh.castShadow = material === plain;
      group.add(mesh);
    }
  }
  return { sky, chunks, panels, line };
}
