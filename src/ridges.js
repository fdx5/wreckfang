import * as T from "three";
import { textures } from "./scenery.js";

// A stationary middle distance between the nearby scans and the distant sky.
// Two concentric ridges share a draw call. Vary the rock strata in world space
// and fade detail before hitting the far plane.
export function ridges(scene, id, sun) {
  const positions = [],
    indices = [],
    uv = [];
  const alpine = id === 2 || id === 3 || id === 4;
  const count = 896;
  const profile = [
    [-134, -103],
    [-83, -43],
    [-56, -17],
    [-48, 0.14],
    [-35, 0.32],
    [-28, 0.44],
    [-25, 0.53],
    [-18, 0.61],
    [-13, 0.73],
    [-6, 0.86],
    [0, 1],
    [36, 1],
  ];
  for (let tier = 0; tier < 2; tier++) {
    for (let i = 0; i <= count; i++) {
      const a = (i * 2 * Math.PI) / count;
      const wave = (n) => Math.sin(n * a + n * 3.1 * tier + id);
      const r =
        648 +
        tier * 104 +
        wave(5) * 23 +
        wave(8) * 21 +
        wave(47) * 4 +
        wave(131) * 2;
      const m = wave(8) + wave(13) * 0.55 + wave(19) * 0.37;
      const spur = Math.abs(
        wave(37) + 0.53 * wave(64) + 0.34 * wave(91) + 0.21 * wave(213),
      );
      const sea = id === 5;
      const high =
        id === 5
          ? Math.max(
              -37,
              83 * Math.tanh(m * 1.5) - 23 + wave(47) * 8.37 - 11 * spur,
            )
          : alpine
            ? (id === 3 ? 143 : 113) + 53 * m + wave(72) * 9 - 25 * spur
            : 51 + 51 * Math.tanh(m * 2.6) + wave(29) * 4 - spur * 6;
      const height =
        (high + tier * (id === 5 ? 4 : 32) + wave(187) * 1.75) *
        (id === 1 ? 0.41 : 1);
      for (let j = 0; j < profile.length; j++) {
        const [o, h] = profile[j];
        // Fluted rock buttresses under the desert cap, broader glacial valleys elsewhere.
        const apron = Math.max(0, 1 - Math.abs(h - 0.44) * 1.78);
        const d =
          r +
          o -
          (alpine || sea ? 38 : 0) * (1 - Math.max(0, h)) +
          wave(11 + j * 3) * (j < 5 ? 5 : 1.2) -
          apron * (8 * spur + 5 * wave(113));
        const y =
          j < 3 ? h : h * height + wave(43 + j * 3) * 1.58 - apron * spur * 4;
        const k = positions.length / 3,
          n = profile.length;
        positions.push(298 + d * Math.cos(a), y, -123 + d * Math.sin(a));
        uv.push((i * 81) / count, y * 0.019 + o * 0.015);
        if (i && j) indices.push(k - 1 - n, k - n, k, k - 1 - n, k, k - 1);
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mat = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      rock: { value: (textures.vault || textures.rocks_ground_05).map },
      hue: {
        value: new T.Color(
          [0xa05939, 0x854936, 0x334653, 0x9fc7e2, 0x456452, 0x267457][id],
        ),
      },
      haze: { value: scene.fog.color },
      zone: { value: id },
      lightAxis: { value: sun },
    },
    vertexShader: `
 varying vec2 coord;
 varying vec3 world,n;
 void main(){
 coord=uv;world=position;n=normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
    fragmentShader: `
 varying vec2 coord;
 varying vec3 world,n;
 uniform sampler2D rock;
 uniform vec3 hue,haze,lightAxis;uniform float zone;
 void main(){
  float d=distance(cameraPosition,world);
  float grain=texture2D(rock,coord).r;
  float bands=texture2D(rock,coord*vec2(.37,2.1)+.068*grain).r*3.-.38;
  vec3 facet=normalize(n)*(gl_FrontFacing?1.:-1.);
  float sun=dot(facet,lightAxis);
  vec3 face=hue*(.34+.46*sun+grain*1.57+.23*bands);
  if(zone==3.){
     vec2 rockUV=vec2(coord.x*1.86+world.y*.007,world.y*.0142);
     float valley=texture2D(rock,rockUV*vec2(1.,.52)).r;
     float fractures=texture2D(rock,rockUV*vec2(3.4,1.41)+valley*.16).g;
     float apron=1.-smoothstep(13.,96.,world.y);
     float deposit=smoothstep(.34,.69,.21*abs(n.y)+valley*.89+fractures*.49+.61*apron);
     face=mix(vec3(.07,.105,.16)*(.59+1.66*grain),vec3(.69,.82,.93),deposit)*(.59+fractures*.54+sun*.18);
  }else if(zone==5.){
     face=mix(vec3(.24,.21,.16),vec3(.035,.146,.075),smoothstep(-1.,6.,world.y+grain*3.))*(grain*1.4+.65+sun*.32);
  }
  // A second, anisotropic scale breaks up repeated strata and deepens gullies.
  vec2 veinUV=coord*vec2(.71,2.18)+vec2(.05,.14)*grain;
  vec2 cuts=texture2D(rock,veinUV).rg;
  float shelf=smoothstep(.24,.6,abs(n.y)+.26*cuts.y);
  float exposure=clamp(grain+cuts.x*.77+sun*.26,.0,1.);
  face*=.66+.59*exposure+.14*shelf;
  if(zone==0.||zone==1.){
    float seam=sin(world.y*.32+cuts.y*1.72+coord.x*.382);
    face*=mix(vec3(.67,.57,.49),vec3(1.36,1.18,1.01),smoothstep(-.84,.83,seam));
    face+=vec3(.19,.09,.032)*shelf;
  }
  if(zone==2.||zone==4.){
    float treeline=1.-smoothstep(24.,126.,world.y+grain*26.);
    face=mix(face,vec3(.035,.125,.074)*(.33+exposure*1.9),treeline*shelf);
  }
  float mass=texture2D(rock,world.xz*.014+world.y*.008).g;
  float crags=texture2D(rock,vec2(coord.x*3.4,world.y*.021+cuts.g*.3)).r;
  float folds=smoothstep(.14,.53,crags*.77+mass*.6+cuts.r*.49);
  face*=mix(.61,1.44,folds);
  if(zone==5.)face=mix(face,vec3(.105,.087,.065)*(.61+folds),.83*(1.-smoothstep(.09,.49,shelf+mass*.46)));
  float distanceFog=smoothstep(139.,798.,d);
  float sunward=pow(max(0.,dot(normalize(world-cameraPosition),lightAxis)),6.);
  float rim=smoothstep(.21,.84,sun+.31*(cuts.x-.32));
  vec3 key=mix(vec3(1.26,1.03,.76),vec3(1.,1.12,1.18),step(1.5,zone));
  face*=mix(vec3(.46,.56,.71),key*1.31,rim);
  if(zone==5.){
    float surf=1.-smoothstep(-3.,1.6,world.y+cuts.y*2.);
    face=mix(face,vec3(.74,.83,.78),.63*surf);
  }
  float dust=1.-smoothstep(-44.,62.,world.y);
  float weight=clamp(.113+.143*dust+.37*distanceFog,.11,.74);
  vec3 lit=mix(face,haze*(.56+.24*distanceFog),weight*(zone==3.?.84:1.));
  lit+=haze*sunward*(.12+.27*distanceFog);
  float altitude=smoothstep(4.,97.,world.y-cameraPosition.y);
  vec3 lowerHaze=haze*mix(vec3(.93,.94,.98),vec3(.39,.47,.57),altitude);
  if(zone==2.) {
     float deck=smoothstep(.05,.22,normalize(world-cameraPosition).y);
     lowerHaze*=mix(vec3(.88,.92,.97),vec3(.24,.33,.45),deck);
     lit=mix(lit,face*vec3(.64,.82,1.1)+lowerHaze*.26,.65*deck);
  }
  lit=mix(lit,lowerHaze,smoothstep(559.,888.,d)*(.93-.28*altitude));
  gl_FragColor=vec4(lit,1.);
  #include <colorspace_fragment>
 }`,
  });
  const ridge = new T.Mesh(geometry, mat);
  ridge.layers.enable(2);
  ridge.matrixAutoUpdate = false;
  scene.add(ridge);
}
