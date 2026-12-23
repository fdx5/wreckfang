import { oceanVertex, surf, waveColour } from "./swell.js";
import { precipitation } from "./precipitation.js";
import * as T from "three";
import { textures } from "./scenery.js";
import { tablet } from "./device.js";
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
export function region(scene, track, sun, horizon, detailed = false) {
  const ice = track.id === 3,
    sea = track.id === 5;
  const clock = { value: 0 };
  // A separate sea level lets the road rise over the water at the bridges.
  if (ice || sea) {
    clock.coastline = { value: null };
    clock.traceWater = { value: false };
    const ocean = detailed && sea;
    const n = ice ? 1 : ocean ? 96 : 64;
    const water = new T.Mesh(
      new T.PlaneGeometry(2200, 2200, n, n),
      new T.ShaderMaterial({
        uniforms: {
          t: clock,
          ripple: { value: textures.gravel.normalMap },
          coastline: clock.coastline,
          traceWater: clock.traceWater,
          polar: { value: ice ? 1 : 0 },
          sunDir: { value: sun },
          panorama: { value: horizon },
          useSky: { value: !!horizon },
        },
        vertexShader: ocean
          ? oceanVertex
          : `varying vec3 pos;uniform float polar,t;
        void main(){pos=(modelMatrix*vec4(position,1.)).xyz;
        pos.y+=(1.-polar)*(.28*sin(dot(pos.xz,vec2(.063,.041))-t)+.14*sin(dot(pos.xz,vec2(.086,-.07))-t*.74));
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
        fragmentShader: `${ocean ? "varying vec2 surfaceSlope;varying float waveTop;" : ""}
        varying vec3 pos;uniform float t,polar;uniform sampler2D ripple;
      uniform sampler2D panorama,coastline; uniform bool useSky,traceWater;uniform vec3 sunDir;
      void main(){
        vec2 q=pos.xz;
        vec3 eye=normalize(cameraPosition-pos);
        vec2 n=texture2D(ripple,q*vec2(.037,.12)+t*.013).rg+texture2D(ripple,q*vec2(.08,.023)-t*.008).gr-1.;
        float swell=sin(.186*q.x+.072*q.y-t*1.29+1.2*sin(q.y*.12+t*.43));
        float wave=sin(.59*q.x+.37*q.y+t*1.73+1.46*swell+4.*n.x);
        float chop=cos(.39*q.x-1.25*q.y-t*2.04+3.7*n.y+wave);
        float dist=length(pos-cameraPosition);
        float detail=1.-smoothstep(62.,287.,dist);
        // Cross-wind ripples break up reflection bands. Attenuate their
        // normals gradually as the underlying texels become subpixel.
        vec2 capillary=texture2D(ripple,q*vec2(.27,.43)+n*.13+vec2(.063,-.029)*t).rg-.5;
        n+=capillary*(1.-smoothstep(32.,135.,dist))*.53;
        // Seen from high above, whole wave trains merge into a calm sheet.
        n*=1.-.9*smoothstep(70.,230.,dist);
        vec3 normal=normalize(vec3((n.x*.32+.049*wave)*detail+.024*swell,1.,(n.y*.27+.045*chop)*detail+.026*swell));
        normal=normalize(mix(normal,vec3(n.x*.095,1.,n.y*.085),polar));
        ${ocean ? surf : ""}
        vec3 ray=reflect(-eye,normal);
        float cosine=max(0.,dot(ray,sunDir));
        float glint=.17*pow(cosine,58.)+(1.42*detail+.28)*pow(cosine,145.+525.*detail);
        float far=smoothstep(32.,296.,dist);
        // The filtered height field locates reefs and the foot of the cliffs
        // independently of the viewer. Keep the deep channel under bridges.
        vec2 coastUV=(q-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5;
        float bed=textureLod(coastline,coastUV+n*.001,1.).r*191.25-48.;
        float shallows=smoothstep(-32.,-4.,bed)*(1.-smoothstep(.4,4.,bed));
        float reef=textureLod(coastline,coastUV,4.).r*191.25-48.;
        float lagoon=textureSize(coastline,0).x>1 ?
          max(shallows,.62*smoothstep(-46.,-9.,reef)) : .68*(1.-far);
        vec3 color=mix(vec3(.003,.057,.107),vec3(.009,.46,.329),lagoon*lagoon);
        color=mix(color,vec3(.008,.17,.28),far*.51);
        color=mix(color,vec3(.023,.16,.26),polar);
        float caustic=texture2D(ripple,q*.008+n*.023+t*.002).r;
        caustic=mix(caustic,.5,.9*smoothstep(70.,230.,dist));
        color*=.65+.63*caustic+.41*n.y+.089*wave+.086*chop;
        float foam=smoothstep(1.97,2.41,wave+.73*chop+swell*.63+n.x*1.81);
        float wash=smoothstep(-6.,-2.6,bed+.64*wave)*(1.-smoothstep(-1.8,.8,bed));
        foam=max(foam,wash*smoothstep(.21,.8,caustic+.3*chop+.21*wave));
        // Narrow breaking fronts follow the edge of the reef, rather than
        // the camera. Wind tears the retreating foam into smaller streaks.
        float breaker=1.-smoothstep(.09,.44,abs(sin(bed*.84-.97*t+1.7*caustic+.8*wave)));
        float shelf=smoothstep(-9.,-3.,bed)*(1.-smoothstep(-2.1,1.4,bed));
        float lace=smoothstep(-.19,.56,n.y+caustic*.53+.38*chop);
        foam=max(foam,shelf*breaker*(.31+.69*lace)*(1.-polar));
        float bubbles=smoothstep(-.22,.29,capillary.r+.56*capillary.g+.19*wave);
        foam*=.42+.58*bubbles;
        color*=mix(vec3(1.),vec3(.45,.84,.91),.69*shelf*(1.-polar));
        // Wind drives broken crests across the channel. Attenuate
        // unresolved wave fronts before they shimmer in the distance.
        float phase=.34*q.x+.24*q.y-1.5*t+.66*swell+.56*caustic;
        float front=1.-smoothstep(.018,.095,abs(fract(phase*.15915)-.5));
        float spray=front*smoothstep(.43,.91,caustic+.36*wave+.17*chop);
        foam=max(foam,spray*(1.-polar)*(1.-smoothstep(.27,1.9,fwidth(phase))));
        ${ocean ? waveColour : ""}
        vec3 sky=vec3(.53,.79,.91);
        if(useSky){
          vec2 uv=vec2((atan(ray.x,-ray.z)-atan(sunDir.x,-sunDir.z))*.15915494+mix(.596,.639,polar),
           clamp(.228+.035*polar+asin(max(0.,ray.y))*.63662,.002,.998));
          sky=mix(sky,textureLod(panorama,uv,2.+2.*far).rgb,.72);
        }
        // At grazing angles the opposite shore hides the reflected sky.
        // Reuse the real height field with larger footprints downrange.
        float shore=0.;
        if(polar<.5 && dist<310. && textureSize(coastline,0).x>1){
          float span=6.;
          for(int i=0;i<6;i++){
            vec2 tap=coastUV+ray.xz*vec2(1.,-1.)*span/1024.;
            if(max(abs(tap.x-.5),abs(tap.y-.5))>.49) break;
            float h=textureLod(coastline,tap,1.25+float(i)*.49).r*191.25-48.;
            float cliff=h-pos.y-max(ray.y,0.)*span;
            shore=max(shore,smoothstep(.2,2.+span*.077,cliff)*(1.-span*.004));
            span*=1.93;
          }
          shore*=1.-smoothstep(170.,310.,dist);
        }
        sky=mix(sky,vec3(.026,.072,.066)*(.84+.46*caustic),shore);
        glint*=1.-shore;
        float fresnel=.022+.978*pow(1.-clamp(dot(normal,eye),0.,1.),5.);
        color=mix(color,sky,(.72-.05*polar)*fresnel+.067*far);
        color=mix(color,vec3(.8,.91,.98),foam*(1.-far)*.82);
        color+=vec3(1.,.93,.76)*glint*3.;
        color=mix(color,vec3(.32,.58,.71),smoothstep(235.,805.,dist));
        gl_FragColor=vec4(color,1.);
        // The HDR frame has signed coverage. Reserve the negative range
        // for ocean slopes, leaving positive wet-road coverage unchanged.
        ${
          !tablet && sea
            ? `
          if(traceWater){
            vec2 tilt=clamp(floor(normal.xz*78.+16.),vec2(0.),vec2(31.));
            gl_FragColor.a=-(1.+tilt.x+32.*tilt.y)/1024.;
          }`
            : ""
        }
        #include <colorspace_fragment>
      }`,
      }),
    );
    if (ocean) water.frustumCulled = false;
    water.onBeforeRender = (renderer) => {
      const surface = renderer.getRenderTarget();
      clock.traceWater.value =
        surface?.texture.type === T.HalfFloatType &&
        !surface.isWebGLCubeRenderTarget;
    };
    water.rotation.x = -Math.PI / 2;
    water.renderOrder = 5;
    water.position.set(270, ice ? -8 : -3, -120);
    water.layers.enable(2);
    scene.add(water);
  }
  if (detailed && (ice || track.id === 2))
    return precipitation(scene, track, clock);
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
// The retaining arch projects out of the rock. Keep the lining, keystone
// and the two wing walls on the same track frame as the cave mouth.
function tunnelPortal(s, sign, p, quad, concrete, lamps) {
  const at = (x, y, z) => p(s + sign * z, x, y);
  const count = 27;
  const arc = (i, r, z) => {
    const a = (i * Math.PI) / count;
    return at((10.18 + r) * cos(a), 2.74 + (4.38 + r) * sin(a), z);
  };
  function band(i, j, r1, r2, z1, z2, col) {
    quad(
      concrete,
      arc(i, r1, z1),
      arc(j, r1, z1),
      arc(j, r2, z2),
      arc(i, r2, z2),
      undefined,
      col,
    );
  }
  for (let i = 0; i < count; i++) {
    const key = i === 13;
    const z = key ? 5.37 : 5.14 + 0.048 * noise(i + s);
    const tone = key
      ? 0xb4aba0
      : [0x77756b, 0x69665c, 0x777367, 0x858174][i % 4];
    const a = i + 0.018,
      b = i + 1 - 0.018;
    band(i, i + 1, 0, 1.95, 4.94, 4.94, 0x302e29);
    band(i, i + 1, 0, 0, 0.2, 4.94, 0x41413c);
    band(a, b, 0, 0.102, 4.94, z, tone);
    band(a, b, 0.102, 1.43, z, z, tone);
    band(a, b, 1.43, 1.54, z, 4.94, 0x5d6158);
    band(i, i + 1, 1.54, 1.54, 4.89, 5.26, 0x302c26);
    band(i, i + 1, 1.54, 1.83, 5.26, 5.26, 0x575852);
    band(i, i + 1, 1.83, 1.83, 5.26, 0.15, 0x515746);
    if (i % 4 === 1) {
      band(i + 0.11, i + 0.89, -0.086, -0.086, 3.54, 4.51, 0x161d20);
      quad(
        lamps,
        arc(i + 0.18, -0.1, 3.67),
        arc(i + 0.82, -0.1, 3.67),
        arc(i + 0.82, -0.1, 4.41),
        arc(i + 0.18, -0.1, 4.41),
        undefined,
        0xffd698,
      );
    }
  }
  for (const side of [-1, 1]) {
    const wall = (x, y, z) => at(x * side, y, z);
    for (const [base, top, depth, col] of [
      [-0.42, 0.46, 5.39, 0x484a43],
      [0.46, 2.42, 5.17, 0x79766a],
      [2.42, 2.76, 5.37, 0x54534e],
    ]) {
      quad(
        concrete,
        wall(10.18, base, depth),
        wall(12.05, base, depth),
        wall(12.05, top, depth),
        wall(10.18, top, depth),
        undefined,
        col,
      );
      quad(
        concrete,
        wall(10.18, base, 0.2),
        wall(10.18, base, depth),
        wall(10.18, top, depth),
        wall(10.18, top, 0.2),
        undefined,
        col,
      );
      quad(
        concrete,
        wall(12.05, base, depth),
        wall(15, base, 7.09),
        wall(15, top, 7.09),
        wall(12.05, top, depth),
        undefined,
        col,
      );
      quad(
        concrete,
        wall(10.18, top, 0.2),
        wall(10.18, top, depth),
        wall(12.05, top, depth),
        wall(12.05, top, 0.2),
        undefined,
        col,
      );
    }
    for (let j = 0; j < 8; j++) {
      const y = 0.51 + j * 0.197;
      quad(
        concrete,
        wall(10.26, y, 5.2),
        wall(10.87, y + 0.27, 5.2),
        wall(10.87, y + 0.467, 5.2),
        wall(10.26, y + 0.197, 5.2),
        undefined,
        j % 2 ? 0xfab52e : 0x171b1a,
      );
    }
  }
}

// Continuous cross sections share seam vertices. Keep relief frequencies
// below the sampling rate and round the portal into a flared rock lip.
// Joint planes left by blasting: stepped cells at two sizes, always outside
// the clearance of the smooth arch.
function quarried(s, w) {
  const cell = (x, y, seed) =>
    noise(Math.floor(x) * 17.3 + Math.floor(y) * 91.7 + seed);
  const step = (x, y, seed) => {
    const fx = x - Math.floor(x),
      fy = y - Math.floor(y);
    // Narrow blends keep the break between blocks crisp but closed.
    const u = Math.min(1, Math.max(0, (fx - 0.84) / 0.16)),
      v = Math.min(1, Math.max(0, (fy - 0.8) / 0.2));
    const a = cell(x, y, seed) * (1 - u) + cell(x + 1, y, seed) * u;
    const b = cell(x, y + 1, seed) * (1 - u) + cell(x + 1, y + 1, seed) * u;
    return a * (1 - v) + b * v + 0.35 * (fx * noise(seed) - fy * 0.4);
  };
  const tilt = 0.35 * w;
  return (
    0.95 * step((s + tilt) / 3.7, (w - 0.2 * s) / 2.9, 3) +
    0.34 * step((s - tilt) / 1.35, (w + 0.4 * s) / 1.1, 8)
  );
}
export function cavern(i, p, quad, rock, glow, slab, rocks, concrete) {
  const pair = caves.find(([a, b]) => i >= a && i < b);
  if (!pair) return;
  const [start, end] = pair;
  // Desktop walls break into blocks and ledges instead of smooth waves.
  const count = tablet ? 36 : 84;
  const cut = tablet ? 1 : 3;
  function section(s, n, lift = 0, overhang = 0) {
    const a = (n * Math.PI) / count;
    const ridge =
      sin(s * 0.21 + 2.3 * a) +
      0.52 * cos(s * 0.43 - 5 * a) +
      0.37 * sin(7 * a + s * 0.16);
    const swell = 0.32 * sin(11 * a + s * 0.47) + 0.14 * sin(17 * a - s * 1.1);
    const blocks = tablet ? 0 : quarried(s, a * 12.75);
    const r = 12.75 + 0.79 * ridge + swell + lift + blocks;
    return p(
      s + overhang,
      r * cos(a),
      -0.34 +
        r * sin(a) * (0.787 + 0.052 * sin(0.113 * s)) +
        0.29 * sin(3 * a + 0.36 * s),
    );
  }
  const rows = Array.from({ length: cut + 1 }, (_, k) =>
    Array.from({ length: count + 1 }, (_, n) => section(i + k / cut, n)),
  );
  // The chart keeps 36 units around the arch, whatever its tessellation.
  const around = 36 / count / 5;
  for (let k = 0; k < cut; k++)
    for (let n = 0; n < count; n++)
      quad(
        rock,
        rows[k][n],
        rows[k + 1][n],
        rows[k + 1][n + 1],
        rows[k][n + 1],
        [
          (i + k / cut) / 5,
          n * around,
          (i + (k + 1) / cut) / 5,
          (n + 1) * around,
        ],
      );
  // Mineral flutes grow inward from the actual arch and vary in length within each cluster.
  if (tablet && noise(i * 5 + 12) < 0.103 && i > start + 2 && i < end - 3) {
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
    tunnelPortal(s, sign, p, quad, concrete, glow);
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
        // Keep the unlit back of the scan out of the vault behind it.
        s + sign * (tablet ? 0.86 : 3.5),
        side * 10.13,
        8.66 + noise(s * side) * 0.99,
        side * 0.14,
        0.88,
        1.49,
        tablet ? 1.28 : 0.42,
      );
    }
    for (let j = -2; j <= 2; j++) {
      const seed = s + j * 71;
      rocks.add(
        "crag",
        s + sign * ((tablet ? 1.08 : 3.1) + noise(seed) * 1.13),
        j * 4.47,
        10.05 + 0.96 * noise(seed + 97),
        noise(seed + 76) * 0.47,
        1.42,
        0.82 + noise(seed + 38) * 0.34,
        tablet ? 1.12 : 0.5,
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
    let prev = rows[i === start ? 0 : cut];
    for (let j = 1; j <= 9; j++) {
      const offset = j / 9;
      const row = Array.from({ length: count + 1 }, (_, n) => {
        const m = (n * 36) / count;
        const profile = sin(m * 0.52 + s) + 0.47 * cos(m * 1.21);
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
          n * around,
          (s + sign * j) / 5,
          (n + 1) * around,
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
export function glacier(i, side, rocks, ground) {
  const n = i + side * 171;
  // Broad shelves run with the valley, spurs sit at oblique angles.
  // Expose the far skyline in the saddles between the two ice flows.
  const flow =
    0.59 * sin(n * 0.019) + 0.31 * cos(n * 0.049) + 0.17 * sin(n * 0.083);
  // Stagger the calving front on the two banks. Leave long, low
  // saddles between the wider shelves rather than a picket of spires.
  const cell = Math.floor((i + side * 7) / 17);
  if (
    i + side * 7 - 17 * cell === Math.floor(noise(cell + side * 901) * 10) &&
    flow > (textures.range ? -0.39 : -0.49)
  ) {
    const shelf = noise(n) > 0.27;
    const rise = Math.max(0.04, flow + 0.13);
    const width = 1.16 + 1.12 * noise(n + 12);
    const setback = (shelf ? 22 : 18) + width * 1.6 + 5.4 * noise(n - 9);
    const base = Math.min(-4.4, ground(i, setback) - 2.15);
    const wide = shelf ? 2.18 + noise(n + 23) * 1.12 : width * 1.2;
    const tall = Math.min(
      tablet ? 9 : shelf ? 3 : width * 1.6,
      (7.7 + rise * (8.9 + 9.8 * noise(n + 137)) + 3.6 * noise(n + 13)) /
        (shelf ? 7.18 : 4.96),
    );
    const key = shelf ? "bluff" : "crag";
    rocks.add(
      key,
      i,
      side * setback,
      base,
      -side * 1.57 + (shelf ? 0.33 : 0.81) * (noise(n + 4) - 0.5),
      wide,
      tall,
      width,
    );
    flank(rocks, key, i, setback, ground, side, wide, tall, width);
  }
  if (noise(n * 4.64) < 0.105) {
    const x = 13.4 + noise(n) * 7,
      height = 0.78 + (1.69 + 0.85 * flow) * noise(n + 10);
    rocks.add(
      "granite",
      i,
      side * x,
      ground(i, x) - height * 0.86,
      6 * noise(n + 4),
      0.68 + 1.26 * noise(n + 42),
      height,
      0.91 + 1.14 * noise(n + 2),
    );
  }
}
// Photoscanned cliffs along the glacier road. Overlapping scans at slightly
// different depths and turns read as one broken wall.
// A scan is a shell that faces the road. Stand another across the near end,
// turned towards oncoming cars, so the hollow side is never seen when approaching.
function flank(rocks, key, s, x, ground, side, sx, sy, sz) {
  if (tablet) return;
  const half = (key === "bluff" ? 9.9 : 4.1) * sx,
    tall = ((key === "bluff" ? 7.18 : 4.96) * sy) / 4.96;
  const at = Math.round(s - half * 0.98),
    r = noise(at + side * 37);
  rocks.add(
    "crag",
    at,
    side * (x + 0.9 * sz),
    // Root it in the bank at its own station; the verge drops away quickly.
    ground(at, x + 0.9 * sz) - 2.6,
    -side * 0.45 + 0.3 * (r - 0.5),
    1.5 * sz + 0.35 * r,
    tall * (0.86 + 0.16 * r),
    1.1 + 0.4 * r,
  );
}
export function snowCrags(s, side, mass, r, rocks, ground) {
  const count = 2 + Math.floor(2 * r(279));
  for (let j = 0; j < count; j++) {
    const k = j * 97;
    const z = s + (j - (count - 1) / 2) * 8.4 + 3 * (r(k + 5) - 0.5);
    const bluff = r(k + 9) > 0.42;
    const width = 1.15 + 0.75 * r(k + 14);
    // A scan stretched far beyond its own shape reads as pillars.
    const tall = Math.min(
      width * (bluff ? 1.5 : 1.35),
      (4.2 + mass * (7 + 9 * r(k + 21))) / (bluff ? 7.18 : 4.96),
    );
    const x = 16.4 + width * 1.5 + 3.4 * r(k + 26);
    rocks.add(
      bluff ? "bluff" : "crag",
      Math.round(z),
      side * x,
      ground(Math.round(z), Math.min(x, 20)) - 1.7,
      -side * 1.57 + 0.75 * (r(k + 33) - 0.5),
      width * 1.25,
      tall,
      width,
    );
    flank(
      rocks,
      bluff ? "bluff" : "crag",
      Math.round(z),
      x,
      ground,
      side,
      width * 1.25,
      tall,
      width,
    );
    if (r(k + 40) > 0.3)
      rocks.add(
        "granite",
        Math.round(z + 3),
        side * (13.4 + 2.4 * r(k + 41)),
        ground(Math.round(z + 3), 13.6) - 0.5,
        6.28 * r(k + 43),
        0.8 + 1.5 * r(k + 44),
        0.7 + 1.2 * r(k + 45),
        0.9 + 1.3 * r(k + 46),
      );
  }
}
export function palmLeaves(clock) {
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    roughness: 0.67,
    alphaToCoverage: true,
  });
  mat.userData.leaf = true;
  // The same draw holds the angular bark chart and the two halves of
  // each frond. Shift trunk V above two so only the leaves feel wind.
  const bark = textures.palm;
  mat.defines = { ...mat.defines, PALM_BARK: Number(!!bark) };
  mat.onBeforeCompile = (s) => {
    s.uniforms.breeze = clock;
    if (bark) s.uniforms.palmBark = { value: bark };
    s.vertexShader =
      "uniform float breeze; varying vec2 leafUV;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
        #include <begin_vertex>
        leafUV=uv;
        if(uv.y<2.){
          float arc=uv.x*uv.x;
          float gust=sin(1.79*breeze+position.z*.29+position.x*.47);
          float curl=sin(4.29*breeze+dot(position.xz,vec2(1.18,1.27)));
          transformed.x+=arc*(.17+.22*gust+.041*curl);
          transformed.y+=arc*(.15*sin(2.41*breeze+position.x*.89)+.074*curl*uv.y);
          transformed.z+=.081*arc*gust;
        }`,
      );
    s.fragmentShader =
      "varying vec2 leafUV;uniform sampler2D palmBark;\n" +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
     #include <color_fragment>
     vec2 barkSlope=vec2(0.);
     float veinFold=0.;
     #if PALM_BARK
     if(leafUV.y>2.){
       vec3 tree=texture2D(palmBark,leafUV).rgb;
       diffuseColor.rgb*=vec3(1.11,.98,.84)*tree.r*tree.r;
       barkSlope=(tree.gb-.5)*1.98;
     }else
     #endif
     {
       float v=abs(leafUV.y);
       float u=leafUV.x-.11*v*(1.-.35*v);
       float f=u*43.+.18*sin(u*42.+leafUV.y*.87)+.67*leafUV.y;
       vec2 h=fract(vec2(.1031,.1197)*floor(f));
       h+=dot(h,h.yx+33.33);
       vec2 seed=fract((h.xx+h.yy)*h.yx);
       float slit=fract(f)-.5;
       float edge=smoothstep(.05,.96,v);
       float aa=clamp(fwidth(f),.003,.7);
       float fringe=1.-smoothstep(.44+.41*seed.x,.65+.35*seed.x,v);
       float halfWidth=.493-edge*(.24+.17*seed.y);
       float mask=1.-smoothstep(halfWidth-aa*.41,halfWidth+aa*.41,abs(slit));
       float afar=smoothstep(.31,.68,aa);
       float blades=mix(mask*fringe,(1.-edge*.55)*(1.-smoothstep(.56,.98,v)),afar);
       diffuseColor.a*=mix(1.,blades,smoothstep(.05,.17,v));
       if(diffuseColor.a<.23)discard;
       veinFold=slit*(1.-afar)*smoothstep(.08,.31,v);
       float dry=mix(seed.x,.5,afar);
       diffuseColor.rgb*=.48+.46*dry+.31*leafUV.x;
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.69,1.09,.38),smoothstep(.64,1.,v+.155*dry));
       diffuseColor.rgb+=vec3(.14,.098,.022)*(1.-smoothstep(.01,.063,v));
     }
   `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
       #include <normal_fragment_maps>
       vec3 groundUp=mat3(viewMatrix)*vec3(0.,1.,0.);
       vec3 tangentPalm=cross(normal,groundUp);
       normal=normalize(normal+groundUp*(barkSlope.y+veinFold*.56)+tangentPalm*barkSlope.x);
       if(leafUV.y>2.)roughnessFactor=.91;`,
        )
        .replace(
          "#include <opaque_fragment>",
          `
       if(leafUV.y<2.){
         // Waxy leaflets transmit warm green light from the far side.
         float sunBack=max(0.,dot(directionalLights[0].direction,normalize(-vViewPosition)));
         float through=max(0.,-dot(directionalLights[0].direction,normal));
         outgoingLight+=diffuseColor.rgb*vec3(1.04,1.28,.46)*(.071+.35*through+sunBack*sunBack*.39)*(.47+.59*leafUV.x);
       }
       #include <opaque_fragment>`,
        );
  };
  return mat;
}
export function coast(i, side, p, quad, mat, fronds, ground) {
  // Curved palm trunks and folded fronds. Keep the seaward side open.
  const n = i + side * 361;
  const grove = 0.92 + 0.61 * sin(i * 0.061 + side) + 0.21 * cos(i * 0.14);
  if (noise(n * 17) < grove * (side > 0 ? 0.092 : 0.036)) {
    const h = 5.2 + noise(n + 3) * 6.3 + 1.3 * sin(i * 0.084),
      spread = 0.76 + noise(n + 19) * 0.39,
      x = side * (12.2 + noise(n) * 3.7);
    // The road rises over the beach. Root each trunk in the actual
    // cross section, and keep trunks out of the breaking surf.
    const base = ground(i, abs(x));
    if (p(i, x, base).y > -2.38) {
      const lean = 2.9 * (noise(n + 7) - 0.5),
        sway = side * (noise(n + 11) * 2.6 - 0.86);
      const axis = (v) => i + lean * v * v + 0.24 * sin(v * 5);
      const offset = (v) => x + sway * v * v + 0.33 * sin(v * 4);
      const trunk = (v, j) => {
        const a = (j * Math.PI) / 4,
          r = 0.214 - 0.113 * v + 0.19 * Math.exp(-v * 13) + 0.084 * v ** 8;
        return p(
          axis(v) + r * cos(a),
          offset(v) + r * sin(a),
          base + h * v - 0.78,
        );
      };
      const bark = !!textures.palm;
      const origin = noise(n + 57);
      const ring = (v) => Array.from({ length: 8 }, (_, j) => trunk(v, j));
      let row = ring(0);
      // Reuse ring corners, including the seam. The physical scan wraps
      // once around the trunk, and travels 2.45 m up the growth axis.
      for (let k = 0; k < 15; k++) {
        const t = k / 15,
          u = (k + 1) / 15;
        const upper = ring(u);
        for (let j = 0; j < 8; j++) {
          const right = (j + 1) % 8;
          quad(
            bark ? fronds : mat,
            row[j],
            row[right],
            upper[right],
            upper[j],
            bark
              ? [
                  origin + j / 8,
                  3 + origin + (t * h) / 2.45,
                  origin + (j + 1) / 8,
                  3 + origin + (u * h) / 2.45,
                ]
              : [-11, 0, -11, 1],
            bark
              ? k < 2
                ? 0x736552
                : k > 12
                  ? 0x9a916c
                  : 0xd9c9b5
              : k < 2
                ? 0x574132
                : k % 2
                  ? 0x865f41
                  : 0x997858,
          );
        }
        row = upper;
      }
      const crown = p(axis(1), offset(1), base + h - 0.78);
      for (let j = 0; j < 21; j++) {
        const a = j * 2.4 + n + 0.72 * noise(j + n);
        const age = j / 20;
        const len =
          spread * (2.6 + 1.9 * noise(n + j)) * (0.43 + 0.71 * sin(age * 2.75));
        const lift = 5.21 - 4.95 * age + 1.4 * (noise(n + j * 9) - 0.5);
        const tip = (t, b) =>
          crown
            .clone()
            .add(
              new T.Vector3(
                len * t * cos(a) -
                  b * sin(a) +
                  (0.6 + 0.29 * noise(n + 91)) * t * t,
                t * lift -
                  (2.75 + age * 0.86) * t * t -
                  abs(b) * (0.64 + 0.28 * sin(a)) +
                  b * 0.51 * sin(3.4 * t + a),
                len * t * sin(a) + b * cos(a),
              ),
            );
        for (let k = 0; k < 6; k++) {
          const t = k / 6,
            u = (k + 1) / 6;
          for (const d of [-1, 1]) {
            const width = (v) =>
              (0.021 +
                (0.35 + 0.15 * noise(n + j * 21)) * sin(0.112 + 2.99 * v)) *
              d;
            quad(
              fronds,
              tip(t, 0),
              tip(u, 0),
              tip(u + 0.058, width(u)),
              tip(t + 0.058, width(t)),
              [t, 0, u, d],
              j > 18
                ? 0x765530
                : [0x548236, 0x1d5738, 0x769a41, 0x2a623e][j % 4],
            );
          }
        }
      }
    }
  }
  if (side < 0 && i % 187 === 0) {
    // A rigid hull in a local water-level frame, independent of road banking.
    const origin = p(i, -65, 0);
    origin.y = -3;
    const heading = noise(i + 87) * 2.4;
    const boat = (s, x, h) =>
      new T.Vector3(
        s * cos(heading) - x * sin(heading),
        h,
        s * sin(heading) + x * cos(heading),
      ).add(origin);
    const plank = (a, b, c, d, color) =>
      quad(mat, a, b, c, d, undefined, color);
    const hull = [
      [-4, 1, 1.07],
      [-2, 1.49, 0.98],
      [0, 1.55, 0.98],
      [2, 1.17, 1.07],
      [4.7, 0.045, 1.42],
    ];
    const point = ([s, x, y], sign, t) =>
      boat(
        s * (0.86 + t * 0.14),
        sign * x * (0.57 + 0.43 * t),
        -0.37 + t * (y + 0.37),
      );
    for (let j = 1; j < hull.length; j++) {
      const a = hull[j - 1],
        b = hull[j];
      for (const d of [-1, 1]) {
        const side = (low, high, col) =>
          plank(
            point(a, d, low),
            point(b, d, low),
            point(b, d, high),
            point(a, d, high),
            col,
          );
        side(0, 0.48, 0x10263c);
        side(0.48, 0.93, 0xe2e2dc);
        side(0.93, 1, 0x8d5733);
      }
      plank(
        point(a, -1, 1),
        point(a, 1, 1),
        point(b, 1, 1),
        point(b, -1, 1),
        0xc0ac8d,
      );
    }
    const stern = hull[0];
    plank(
      point(stern, -1, 0),
      point(stern, 1, 0),
      point(stern, 1, 1),
      point(stern, -1, 1),
      0xdee0d8,
    );
    for (const d of [-1, 1]) {
      plank(
        boat(-2, d, 0.94),
        boat(1.6, d, 0.94),
        boat(0.84, d * 0.81, 1.73),
        boat(-1.8, d * 0.81, 1.73),
        0xeee6d6,
      );
      for (let j = -1; j <= 1; j++) {
        const x = j * 0.75 - 0.36;
        plank(
          boat(x - 0.31, d * 0.94, 1.27),
          boat(x + 0.31, d * 0.94, 1.27),
          boat(x + 0.27, d * 0.87, 1.58),
          boat(x - 0.29, d * 0.87, 1.58),
          0x233949,
        );
      }
    }
    plank(
      boat(-1.8, -0.81, 1.73),
      boat(-1.8, 0.81, 1.73),
      boat(0.84, 0.81, 1.73),
      boat(0.84, -0.81, 1.73),
      0xece2d4,
    );
    plank(
      boat(-0.08, 0, 1),
      boat(0.08, 0, 1),
      boat(0.06, 0, 12.3),
      boat(-0.06, 0, 12.3),
      0x363a41,
    );
    for (const d of [-1, 1]) {
      const cloth = (u, v) =>
        boat(
          d * (0.13 + u * 3.94 * (1 - 0.986 * v)),
          (0.54 * sin(u * Math.PI) - 0.96 * d * u) * (1 - v),
          2 + (d < 0 ? 10 : 8.5) * v,
        );
      for (let k = 0; k < 6; k++)
        for (let l = 0; l < 5; l++) {
          const u = k / 6,
            v = l / 5;
          plank(
            cloth(u, v),
            cloth(u + 1 / 6, v),
            cloth(u + 1 / 6, v + 0.2),
            cloth(u, v + 0.2),
            d > 0 && l === 2 ? 0xc54224 : k % 2 ? 0xfffce8 : 0xece4d6,
          );
        }
    }
  }
}
