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
export function region(scene, track, sun, horizon) {
  const ice = track.id === 3,
    sea = track.id === 5;
  const clock = { value: 0 };
  // A separate sea level lets the road rise over the water at the bridges.
  if (ice || sea) {
    const water = new T.Mesh(
      new T.PlaneGeometry(2200, 2200, 64, 64),
      new T.ShaderMaterial({
        uniforms: {
          t: clock,
          ripple: { value: textures.gravel.normalMap },
          polar: { value: ice ? 1 : 0 },
          sunDir: { value: sun },
          panorama: { value: horizon },
          useSky: { value: !!horizon },
        },
        vertexShader: `varying vec3 pos;uniform float polar,t;
        void main(){pos=(modelMatrix*vec4(position,1.)).xyz;
        pos.y+=(1.-polar)*(.28*sin(dot(pos.xz,vec2(.063,.041))-t)+.14*sin(dot(pos.xz,vec2(.086,-.07))-t*.74));
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
        fragmentShader: `varying vec3 pos;uniform float t,polar;uniform sampler2D ripple;
      uniform sampler2D panorama; uniform bool useSky;uniform vec3 sunDir;
      void main(){
        vec2 q=pos.xz;
        vec3 eye=normalize(cameraPosition-pos);
        vec2 n=texture2D(ripple,q*vec2(.037,.12)+t*.013).rg+texture2D(ripple,q*vec2(.08,.023)-t*.008).gr-1.;
        float swell=sin(.186*q.x+.072*q.y-t*1.29+1.2*sin(q.y*.12+t*.43));
        float wave=sin(.59*q.x+.37*q.y+t*1.73+1.46*swell+4.*n.x);
        float chop=cos(.39*q.x-1.25*q.y-t*2.04+3.7*n.y+wave);
        vec3 normal=normalize(vec3(n.x*.41+.049*wave+.022*swell,1.,n.y*.44+.053*chop+.025*swell));
        vec3 ray=reflect(-eye,normal);
        float cosine=max(0.,dot(ray,sunDir));
        float glint=.16*pow(cosine,58.)+1.7*pow(cosine,670.);
        float far=smoothstep(32.,296.,distance(pos,cameraPosition));
        vec3 color=mix(vec3(.009,.51,.56),vec3(.007,.22,.46),far);
        color=mix(color,vec3(.023,.16,.26),polar);
        float caustic=texture2D(ripple,q*.008+n*.023+t*.002).r;
        color*=.65+.63*caustic+.41*n.y+.089*wave+.086*chop;
        float foam=smoothstep(1.97,2.41,wave+.73*chop+swell*.63+n.x*1.81);
        color=mix(color,vec3(.8,.91,.98),foam*(1.-far)*.75);
        vec3 sky=vec3(.53,.79,.91);
        if(useSky){
          vec2 uv=vec2(atan(ray.x,-ray.z)*.15915494+.52,
           clamp(.228+.035*polar+asin(max(0.,ray.y))*.63662,.002,.998));
          sky=mix(sky,textureLod(panorama,uv,2.+2.*far).rgb,.72);
        }
        float fresnel=.022+.978*pow(1.-clamp(dot(normal,eye),0.,1.),5.);
        color=mix(color,sky,.67*fresnel+.16*far);
        color+=vec3(1.,.93,.76)*glint*3.;
        color=mix(color,vec3(.39,.68,.83),smoothstep(235.,805.,distance(pos,cameraPosition)));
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
  if (track.id === 2) {
    // The ends of each drop share a world-space origin. A short physical
    // exposure makes nearby rain sweep past faster than distant streaks.
    const geometry = new T.BufferGeometry();
    const positions = [],
      lengths = [];
    for (let i = 0; i < 3650; i++) {
      const x = 52 * noise(3 * i),
        y = 52 * noise(3 * i + 1),
        z = 52 * noise(3 * i + 2);
      positions.push(x, y, z, x, y, z);
      lengths.push(0, 0.064 + 0.16 * noise(i + 17));
    }
    geometry.setAttribute(
      "position",
      new T.Float32BufferAttribute(positions, 3),
    );
    geometry.setAttribute("streak", new T.Float32BufferAttribute(lengths, 1));
    const drops = new T.LineSegments(
      geometry,
      new T.ShaderMaterial({
        uniforms: {
          time: { value: clock.value },
          velocity: { value: new T.Vector3() },
          roof: { value: 0 },
        },
        transparent: true,
        depthWrite: false,
        vertexShader: `
        uniform float time,roof;uniform vec3 velocity;attribute float streak;varying float a;
        void main(){
          vec3 fall=vec3(3.1,-14.2,1.6);
          vec3 p=mod(position+fall*time-cameraPosition+26.,52.)-26.;
          float range=length(p);
          a=(1.-roof)*smoothstep(1.8,5.,range)*(1.-smoothstep(13.,25.,range))*(streak>0.?.037:.215);
          vec3 head=cameraPosition+p+streak*(fall-velocity)/14.2;
          gl_Position=projectionMatrix*viewMatrix*vec4(head,1.);
        }`,
        fragmentShader: `varying float a;void main(){gl_FragColor=vec4(.64,.77,.91,a);}`,
      }),
    );
    drops.frustumCulled = false;
    drops.userData.skipProbe = true;
    scene.add(drops);
    const u = drops.material.uniforms;
    u.time = clock;
    clock.updateWeather = (car) => {
      u.velocity.value.copy(track.at(car.s).f).multiplyScalar(car.v);
      const m = ((car.s % track.length) + track.length) % track.length;
      const d = m % 610;
      u.roof.value =
        m >= 610 && m < 2440
          ? T.MathUtils.smoothstep(d, 0, 7) *
            (1 - T.MathUtils.smoothstep(d, 65, 72))
          : 0;
    };
    return clock;
  }
  // World-space motes wrap outside the visible sphere, not in screen space.
  const [count, r, g, b, vx, vy, size, density] = [
    [1030, 1, 0.76, 0.48, 2.4, -0.27, 16, 0.46],
    [780, 1, 0.64, 0.34, 1.8, 0.74, 19, 0.57],
    null,
    [3700, 0.95, 1, 1, 2, -3.1, 17, 0.78],
    [1350, 1, 0.91, 0.54, 0.97, -0.63, 22, 0.76],
    [710, 0.82, 0.96, 1, 3.2, 0.41, 15, 0.44],
  ][track.id];
  {
    const geo = new T.BufferGeometry();
    const points = Float32Array.from(
      { length: count * 3 },
      (_, i) => noise(i) * 54 - 27,
    );
    geo.setAttribute("position", new T.BufferAttribute(points, 3));
    const motes = new T.Points(
      geo,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          t: clock,
          wind: { value: new T.Vector2(vx, vy) },
          size: { value: size },
          tint: { value: new T.Vector4(r, g, b, density) },
        },
        vertexShader: `uniform float t,size;uniform vec2 wind;varying float alpha;
      void main(){vec3 p=position+vec3(wind*t,.45*sin(.91*t+position.x));
        vec3 d=mod(p-cameraPosition+27.,54.)-27.;
        vec4 v=viewMatrix*vec4(cameraPosition+d,1.);
        alpha=smoothstep(1.2,4.,-v.z)*(1.-smoothstep(17.,26.,length(d)));
        gl_PointSize=clamp(size/max(1.,-v.z),1.,size*.24);
        gl_Position=projectionMatrix*v;}`,
        fragmentShader: `uniform vec4 tint; varying float alpha;void main(){
        vec2 d=gl_PointCoord-.5;
        gl_FragColor=vec4(tint.rgb,tint.a*alpha*(1.-smoothstep(.14,.5,length(d))));}`,
      }),
    );
    motes.frustumCulled = false;
    motes.userData.skipProbe = true;
    scene.add(motes);
  }
  return clock;
}
// Continuous cross sections share seam vertices. Keep relief frequencies
// below the sampling rate and round the portal into a flared rock lip.
export function cavern(i, p, quad, rock, glow, slab, rocks) {
  const pair = caves.find(([a, b]) => i >= a && i < b);
  if (!pair) return;
  const [start, end] = pair;
  const count = 36;
  function section(s, n, lift = 0, overhang = 0) {
    const a = (n * Math.PI) / count;
    const ridge =
      sin(s * 0.21 + 2.3 * a) +
      0.52 * cos(s * 0.43 - 5 * a) +
      0.37 * sin(7 * a + s * 0.16);
    const swell = 0.32 * sin(11 * a + s * 0.47) + 0.14 * sin(17 * a - s * 1.1);
    const r = 12.75 + 0.79 * ridge + swell + lift;
    return p(
      s + overhang,
      r * cos(a),
      -0.34 +
        r * sin(a) * (0.787 + 0.052 * sin(0.113 * s)) +
        0.29 * sin(3 * a + 0.36 * s),
    );
  }
  const rows = [i, i + 1].map((s) =>
    Array.from({ length: count + 1 }, (_, n) => section(s, n)),
  );
  for (let n = 0; n < count; n++) {
    quad(rock, rows[0][n], rows[1][n], rows[1][n + 1], rows[0][n + 1], [
      i / 5,
      n / 5,
      (i + 1) / 5,
      (n + 1) / 5,
    ]);
  }
  // Mineral flutes grow inward from the actual arch and vary in length within each cluster.
  if (noise(i * 5 + 12) < 0.103 && i > start + 2 && i < end - 3) {
    const center = 10 + noise(i) * 16;
    for (let j = 0; j < 2 + noise(i + 82) * 6; j++) {
      const u = i + j * 0.58;
      const n = center + 3.2 * (noise(i + j + 83) - 0.5);
      const origin = section(u, n);
      const axis = p(u, 0, 0).sub(origin);
      const len = Math.min(
        axis.length() * 0.225,
        0.61 + noise(i + j * 13) * 1.59,
      );
      axis.normalize();
      const girth = 0.26 + len * 0.24;
      let last;
      for (let ring = 0; ring < 5; ring++) {
        const radius = girth * [1.65, 1.14, 0.81, 0.44, 0.108][ring];
        const row = Array.from({ length: 10 }, (_, k) => {
          const angle = ((k % 9) * 2 * Math.PI) / 9;
          const w = radius * (0.83 + 0.31 * noise(i + (k % 9) * 71 + j));
          return origin
            .clone()
            .addScaledVector(axis, len * ring * 0.25 - 0.32)
            .add(new T.Vector3(w * sin(angle), 0, w * cos(angle)));
        });
        if (last)
          for (let k = 0; k < 9; k++)
            quad(rock, last[k], last[k + 1], row[k + 1], row[k], [
              u / 5 + k / 14,
              n / 5 + (ring - 1) / 11,
              u / 5 + (k + 1) / 14,
              n / 5 + ring / 11,
            ]);
        last = row;
      }
    }
  }
  if (i === start || i === end - 1) {
    const s = i === start ? start : end,
      sign = i === start ? -1 : 1;
    // Root the mouth in a stack of scanned ledges. The lowest lintel
    // starts above the truck clearance and outcrops stay outside the rails.
    for (const side of [-1, 1]) {
      for (let layer = 0; layer < 4; layer++) {
        const seed = s + side * 93 + layer * 17;
        rocks.add(
          "crag",
          s + sign * (0.75 + noise(seed) * 1.4),
          side * (13.8 + noise(seed + 8) * 2.3),
          -2.1 + layer * 3.71,
          -side * 1.56 + 0.14 * (noise(seed + 4) - 0.5),
          1.14 + noise(seed + 51) * 0.53,
          1.36 + noise(seed + 98) * 0.74,
          1.14,
        );
        rocks.add(
          "granite",
          s + sign * (2 + noise(seed + 2) * 4.6),
          side * (11.92 + noise(seed + 11) * 1.68),
          -0.59,
          noise(seed) * 6.28,
          1.31,
          1.04 + noise(seed + 23) * 1.27,
          1.07,
        );
      }
      rocks.add(
        "bluff",
        s + sign * 0.86,
        side * 10.13,
        8.66 + noise(s * side) * 0.99,
        side * 0.14,
        0.88,
        1.49,
        1.28,
      );
    }
    for (let j = -2; j <= 2; j++) {
      const seed = s + j * 71;
      rocks.add(
        "crag",
        s + sign * (1.08 + noise(seed) * 1.13),
        j * 4.47,
        8.17 + 0.96 * noise(seed + 97),
        noise(seed + 76) * 0.47,
        1.16,
        1.37 + noise(seed + 38) * 0.72,
        1.12,
      );
      rocks.add(
        "crag",
        s - sign * 1.45,
        j * 5.83,
        13.6 + noise(seed + 44) * 1.35,
        noise(seed + 11) * 0.46,
        1.93,
        1.91 + noise(seed + 29) * 0.98,
        2.12,
      );
    }
    let prev = rows[i === start ? 0 : 1];
    for (let j = 1; j <= 9; j++) {
      const offset = j / 9;
      const row = Array.from({ length: count + 1 }, (_, n) => {
        const profile = sin(n * 0.52 + s) + 0.47 * cos(n * 1.21);
        const rise = (9.5 + profile * 1.27) * offset;
        return section(
          s,
          n,
          rise,
          sign *
            ((3.3 + 0.52 * profile) * sin(offset * Math.PI) -
              2.1 * offset * offset),
        );
      });
      for (let n = 0; n < count; n++)
        quad(rock, prev[n], row[n], row[n + 1], prev[n + 1], [
          (s + sign * (j - 1)) / 5,
          n / 5,
          (s + sign * j) / 5,
          (n + 1) / 5,
        ]);
      prev = row;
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
  if (i % 8 === 0 && sin(n * 0.017) > (textures.range ? 0.19 : -0.49)) {
    const w = 1.58 + 1.38 * noise(n + 12);
    rocks.add(
      noise(n) > 0.61 ? "bluff" : "crag",
      i,
      side * (14.4 + w * 2.8),
      -5.2,
      -side * 1.58 + 0.51 * (noise(n + 4) - 0.5),
      w,
      (2.4 + 2.67 * noise(n * 21)) * (textures.range ? 0.65 : 1),
      w,
    );
  }
  if (noise(n * 4.64) < 0.178)
    rocks.add(
      "granite",
      i,
      side * (13.4 + noise(n) * 7),
      -1.33,
      6 * noise(n + 4),
      0.68 + 1.26 * noise(n + 42),
      0.79 + 3.01 * noise(n + 10),
      0.91 + 1.14 * noise(n + 2),
    );
}
export function palmLeaves(clock) {
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    roughness: 0.67,
    alphaToCoverage: true,
  });
  mat.onBeforeCompile = (s) => {
    s.uniforms.breeze = clock;
    s.vertexShader =
      "uniform float breeze; varying vec2 leafUV;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nleafUV=uv; float arc=uv.x*uv.x; transformed.x+=arc*(.17+.22*sin(1.79*breeze+position.z*.29+position.x*.47)); transformed.y+=arc*.19*sin(2.41*breeze+position.x*.89+uv.y*.5);",
      );
    s.fragmentShader =
      "varying vec2 leafUV;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `
     #include <color_fragment>
     float v=abs(leafUV.y);
     float f=(leafUV.x-.042*v)*37.+.12*sin(leafUV.x*48.);
     float seed=fract(sin(floor(f)*37.36)*8461.);
     float slit=abs(fract(f)-.5);
     float edge=smoothstep(.04,.98,v);
     float aa=clamp(fwidth(f),.003,.6);
     float fringe=1.-smoothstep(.48+.34*seed,.69+.32*seed,v);
     float mask=1.-smoothstep(.49-edge*.273-aa*.36,.49-edge*.273+aa*.36,slit);
     float leaf=mix(mask,1.-edge*.55,smoothstep(.33,.59,aa))*fringe;
     diffuseColor.a*=mix(1.,leaf,smoothstep(.08,.24,v));
     if(diffuseColor.a<.17)discard;
     diffuseColor.rgb*=.56+.45*seed+.21*mask;
     diffuseColor.rgb+=vec3(.16,.13,.022)*(1.-smoothstep(.01,.06,v));
   `,
      );
  };
  return mat;
}
export function coast(i, side, p, quad, mat, fronds) {
  // Curved palm trunks and folded fronds. Keep the seaward side open.
  const n = i + side * 361;
  if (noise(n * 17) < (side > 0 ? 0.075 : 0.033)) {
    const h = 6.8 + noise(n + 3) * 5.2,
      x = side * (12.2 + noise(n) * 3.7);
    const at = (v, j) =>
      p(i + v * v * 1.23, x + side * v * v * 1.04 + j, h * v - 1);
    const trunk = (v, j) => {
      const a = (j * Math.PI) / 4,
        r = 0.21 - 0.09 * v + 0.074 * Math.exp(-v * 16);
      return p(
        i + v * v * 1.23 + r * cos(a),
        x + side * v * v * 1.04 + r * sin(a),
        h * v - 1,
      );
    };
    for (let k = 0; k < 15; k++) {
      const t = k / 15,
        u = (k + 1) / 15;
      for (let j = 0; j < 8; j++)
        quad(
          mat,
          trunk(t, j),
          trunk(t, j + 1),
          trunk(u, j + 1),
          trunk(u, j),
          undefined,
          k % 2 ? 0x785239 : 0x86674d,
        );
    }
    const crown = at(1, 0);
    for (let j = 0; j < 21; j++) {
      const a = j * 2.4 + n;
      const len = 2.39 + 2.39 * noise(n + j);
      const tip = (t, b) =>
        crown
          .clone()
          .add(
            new T.Vector3(
              len * t * cos(a) - b * sin(a),
              t * (2.88 + 2.36 * sin(j * 71)) -
                3.91 * t * t -
                abs(b) * (0.68 + 0.21 * sin(a)),
              len * t * sin(a) + b * cos(a),
            ),
          );
      for (let k = 0; k < 6; k++) {
        const t = k / 6,
          u = (k + 1) / 6;
        for (const d of [-1, 1]) {
          const width = (v) => (0.021 + 0.413 * sin(0.12 + 2.99 * v)) * d;
          quad(
            fronds,
            tip(t, 0),
            tip(u, 0),
            tip(u + 0.058, width(u)),
            tip(t + 0.058, width(t)),
            [t, 0, u, d],
            [0x548236, 0x1d5738, 0x769a41, 0x2a623e][j % 4],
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
