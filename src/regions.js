import * as T from "three";
import { textures } from "./scenery.js";
const { sin, cos, abs } = Math;
const noise = (i) => abs(sin(i * 31.223 + 4.72) * 47813.7) % 1;
export const spans = [
  [[222, 326]],
  [[1000, 1152]],
  [[110, 246]],
  [[1320, 1454]],
  [],
  [
    [162, 328],
    [684, 872],
    [1240, 1412],
    [2016, 2172],
  ],
];
import { caves } from "./race.js";
export function region(scene, track) {
  const ice = track.id === 3,
    sea = track.id === 5;
  const clock = { value: 0 };
  // A separate sea level lets the road rise over the water at the bridges.
  if (ice || sea) {
    const water = new T.Mesh(
      new T.PlaneGeometry(3200, 3200),
      new T.ShaderMaterial({
        uniforms: {
          t: clock,
          ripple: { value: textures.gravel.normalMap },
          polar: { value: ice ? 1 : 0 },
        },
        vertexShader: `varying vec3 pos;void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
        fragmentShader: `varying vec3 pos;uniform float t,polar;uniform sampler2D ripple;
      void main(){
        vec2 q=pos.xz;
        vec3 eye=normalize(cameraPosition-pos);
        vec2 n=texture2D(ripple,q*vec2(.037,.12)+t*.013).rg+texture2D(ripple,q*vec2(.08,.023)-t*.008).gr-1.;
        float wave=sin(.54*q.x+.27*q.y+t*1.3+2.*n.x);
        vec3 normal=normalize(vec3(n.x*.51+.035*wave,1.,n.y*.47+.033*wave));
        float glint=pow(max(0.,dot(reflect(-eye,normal),normalize(vec3(-.64,.46,-.44)))),90.);
        float far=smoothstep(32.,296.,distance(pos,cameraPosition));
        vec3 color=mix(vec3(.009,.51,.56),vec3(.007,.22,.46),far);
        color=mix(color,vec3(.023,.16,.26),polar);
        color*=.93+.42*n.y+.11*wave;
        color+=vec3(1.,.93,.76)*glint*4.;
        color=mix(color,vec3(.53,.79,.91),.36*pow(1.-max(0.,dot(normal,eye)),5.)+.37*far);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`,
      }),
    );
    water.rotation.x = -Math.PI / 2;
    water.position.set(270, ice ? -8 : -3, -120);
    water.layers.enable(2);
    scene.add(water);
  }
  let snow;
  if (ice) {
    const geo = new T.BufferGeometry();
    const points = Float32Array.from(
      { length: 3700 * 3 },
      (_, i) => noise(i) * 54 - 27,
    );
    geo.setAttribute("position", new T.BufferAttribute(points, 3));
    snow = new T.Points(
      geo,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { t: clock },
        vertexShader: `uniform float t;varying float alpha;
      void main(){vec3 p=position+vec3(t*2.,-t*3.1,0.);
        vec3 d=mod(p-cameraPosition+27.,54.)-27.;
        vec4 v=viewMatrix*vec4(cameraPosition+d,1.);
        alpha=.78*smoothstep(1.2,4.,-v.z)*(1.-smoothstep(17.,26.,length(d)));
        gl_PointSize=clamp(17./max(1.,-v.z),1.,3.);
        gl_Position=projectionMatrix*v;}`,
        fragmentShader: `varying float alpha;void main(){gl_FragColor=vec4(.95,1.,1.,alpha*(1.-smoothstep(.18,.5,length(gl_PointCoord-.5))));}`,
      }),
    );
    snow.frustumCulled = false;
    scene.add(snow);
  }
  return clock;
}
// A rough vault built between successive road frames, with a faceted outer portal.
export function cavern(i, p, quad, rock, glow, plain, slab) {
  const pair = caves.find(([a, b]) => i >= a && i < b);
  if (!pair) return;
  const [start, end] = pair;
  const section = (s, n, lift = 0) => {
    const a = (n * Math.PI) / 18;
    const r =
      11.8 + noise(s * 73 + n) * 1.21 + 0.69 * cos(s * 0.43 + n * 2.1) + lift;
    return p(
      s,
      r * cos(a),
      -0.48 + r * sin(a) * (0.77 + 0.07 * sin(0.129 * s)),
    );
  };
  for (let n = 0; n < 18; n++) {
    quad(
      rock,
      section(i, n),
      section(i + 1, n),
      section(i + 1, n + 1),
      section(i, n + 1),
      [i * 0.17, n * 0.34, (i + 1) * 0.17, (n + 1) * 0.34],
    );
    if (i === start || i === end - 1) {
      const s = i === start ? i : i + 1;
      quad(
        rock,
        section(s, n),
        section(s, n + 1),
        section(s, n + 1, 10),
        section(s, n, 10),
        [n * 0.21, 0, (n + 1) * 0.21, 1.3],
      );
    }
    if (n > 2 && n < 16 && noise(i + n * 110) > 0.82) {
      const point = section(i, n, -0.5 - 1.85 * noise(i * 31 + n));
      quad(rock, section(i, n), section(i + 1, n), point, section(i, n + 1));
    }
  }
  for (const side of [-1, 1]) {
    const x = side * 8.87;
    if (i % 9 === 0) {
      slab(i, x, 0.02, 0.11, 1.41, 0.14, 0x332e28);
      quad(
        glow,
        p(i - 0.09, x - 0.12, 1.15),
        p(i - 0.09, x + 0.12, 1.15),
        p(i - 0.09, x + 0.12, 1.46),
        p(i - 0.09, x - 0.12, 1.46),
        undefined,
        0xffac49,
      );
    }
    if (i % 4 !== 0)
      quad(
        glow,
        p(i, x, 0.15),
        p(i + 1, x, 0.15),
        p(i + 1, x, 0.217),
        p(i, x, 0.217),
        undefined,
        0x45b6c9,
      );
  }
}
// Layer irregular ice shelves on the same scanned surfaces, varying slope
// and spacing. Caps accumulate on upward facing ledges in the material.
export function glacier(i, side, rocks) {
  const n = i + side * 171;
  if (i % 8 === 0 && sin(n * 0.017) > -0.49) {
    const w = 1.58 + 1.38 * noise(n + 12);
    rocks.add(
      noise(n) > 0.61 ? "bluff" : "crag",
      i,
      side * (14.4 + w * 2.8),
      -5.2,
      -side * 1.58 + 0.51 * (noise(n + 4) - 0.5),
      w,
      2.4 + 2.67 * noise(n * 21),
      w,
    );
  }
  if (i % 6 === 0)
    rocks.add(
      "granite",
      i,
      side * (12.9 + noise(n) * 5),
      -1.33,
      6 * noise(n + 4),
      1.62,
      1.5 + 2.4 * noise(n + 10),
      1.38,
    );
}
export function coast(i, side, p, quad, mat) {
  // Curved palm trunks and folded fronds. Keep the seaward side open.
  const n = i + side * 361;
  if (n % 23 === 0 && (side > 0 || noise(n) > 0.58)) {
    const h = 6.8 + noise(n + 3) * 5.2,
      x = side * (12.2 + noise(n) * 3.7);
    const at = (v, j) =>
      p(i + v * v * 1.23, x + side * v * v * 1.04 + j, h * v - 1);
    for (let k = 0; k < 8; k++) {
      const t = k / 8,
        u = t + 0.125;
      const r = 0.28 - 0.14 * t;
      quad(
        mat,
        at(t, -r),
        at(t, r),
        at(u, r - 0.018),
        at(u, 0.018 - r),
        undefined,
        k % 2 ? 0x775130 : 0x90663b,
      );
      const shift = (trackSide) =>
        at(trackSide, 0).addScaledVector(new T.Vector3(1, 0, 1), r);
      quad(mat, at(t, -r), shift(t), shift(u), at(u, -r), undefined, 0x53391f);
    }
    const crown = at(1, 0);
    for (let j = 0; j < 14; j++) {
      const a = j * 2.4 + n;
      const len = 3.1 + 1.9 * noise(n + j);
      const tip = (t, b) =>
        crown
          .clone()
          .add(
            new T.Vector3(
              len * t * cos(a) - b * sin(a),
              t * (2.4 + 2 * sin(j * 71)) - 4.1 * t * t - abs(b) * 0.38,
              len * t * sin(a) + b * cos(a),
            ),
          );
      for (let k = 0; k < 6; k++) {
        const t = k / 6,
          u = t + 0.166;
        for (const d of [-1, 1]) {
          const w = 0.48 * sin(0.34 + 2.73 * t) * d;
          quad(
            mat,
            tip(t, 0),
            tip(u, 0),
            tip(u + 0.052, w * 0.84),
            tip(t + 0.08, w),
            undefined,
            [0x588338, 0x2c6935, 0x8eaa38, 0x387442][j % 4],
          );
        }
      }
    }
  }
  if (side < 0 && i % 187 === 0) {
    const boat = (s, x, h) => {
      const a = p(i + s, -65 + x, 0);
      a.y = h - 3;
      return a;
    };
    for (let j = 0; j < 4; j++) {
      const a = boat(-4, j - 2, 0.15),
        b = boat(4, j - 2, 0.15);
      quad(
        mat,
        a,
        b,
        boat(3, j - 2, 1),
        boat(-3, j - 2, 1),
        undefined,
        0xfef6ef,
      );
    }
    quad(
      mat,
      boat(-0.2, 0, 1),
      boat(-0.2, 0, 12),
      boat(-4, -2, 1),
      boat(-4, -2, 1),
      undefined,
      0xfffcde,
    );
    quad(
      mat,
      boat(0.2, 0, 1),
      boat(0.2, 0, 10),
      boat(4, 2, 1),
      boat(4, 2, 1),
      undefined,
      0xff5a21,
    );
  }
}
