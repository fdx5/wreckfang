import * as T from "three";
import { oceanVertex } from "./swell.js";
import { tablet } from "./device.js";

const { cos, sin, sqrt, min, max, PI } = Math;
const random = (n) => Math.abs(sin(n * 73.13 + 9.71) * 41758.31) % 1;

// One tile of a wind sea: many whole-number waves, so it repeats without a
// seam. RG is the slope, B the height and A the squared slope. After
// filtering, A minus the square of RG is the roughness lost to the mip level.
export const steepest = 0.55;
let chart;
export function waveChart() {
  if (chart) return chart;
  const n = 256;
  const table = Float32Array.from({ length: 1024 }, (_, i) =>
    sin((i * PI) / 512),
  );
  const sx = new Float32Array(n * n),
    sz = new Float32Array(n * n),
    height = new Float32Array(n * n);
  let energy = 0;
  for (let w = 0; w < 84; w++) {
    const k = 2 * 22 ** ((w + random(w)) / 84);
    const a = (random(w + 200) - 0.5) * 2.5 + 0.4;
    const kx = Math.round(k * cos(a)),
      kz = Math.round(k * sin(a));
    const wave = Math.hypot(kx, kz);
    if (!wave) continue;
    const slope = wave ** -0.22 * (0.35 + 0.65 * cos(a - 0.4) ** 2);
    const phase = Math.floor(random(w + 400) * 1024);
    energy += (slope * slope) / 2;
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const at = (kx * i + kz * j) * 4 + phase,
          p = j * n + i;
        const c = table[(at + 256) & 1023] * slope;
        height[p] += (table[at & 1023] * slope) / wave;
        sx[p] += (c * kx) / wave;
        sz[p] += (c * kz) / wave;
      }
  }
  // Normalise to a root mean square slope of 0.2.
  const gain = 0.2 / sqrt(energy);
  let tallest = 0;
  for (const h of height) tallest = max(tallest, Math.abs(h));
  const byte = (x) => max(0, min(255, Math.round(255 * x)));
  const data = new Uint8Array(n * n * 4);
  for (let p = 0; p < n * n; p++) {
    const x = sx[p] * gain,
      z = sz[p] * gain;
    data[p * 4] = byte(0.5 + (0.5 * x) / steepest);
    data[p * 4 + 1] = byte(0.5 + (0.5 * z) / steepest);
    data[p * 4 + 2] = byte(0.5 + (0.5 * height[p]) / tallest);
    data[p * 4 + 3] = byte((x * x + z * z) / steepest ** 2);
  }
  chart = new T.DataTexture(data, n, n);
  chart.wrapS = chart.wrapT = T.RepeatWrapping;
  chart.magFilter = T.LinearFilter;
  chart.minFilter = T.LinearMipmapLinearFilter;
  chart.generateMipmaps = true;
  chart.anisotropy = tablet ? 2 : 8;
  chart.needsUpdate = true;
  return chart;
}

// Exact squared distance to the nearest marked cell, one axis at a time.
export function distanceField(mark, n) {
  const far = 1e9,
    out = Float32Array.from(mark, (m) => (m ? 0 : far));
  const f = new Float32Array(n),
    v = new Int32Array(n),
    edge = new Float32Array(n + 1);
  const pass = (start, stride) => {
    for (let q = 0; q < n; q++) f[q] = out[start + q * stride];
    let k = 0;
    v[0] = 0;
    edge[0] = -Infinity;
    edge[1] = Infinity;
    for (let q = 1; q < n; q++) {
      let s;
      do {
        const r = v[k];
        s = (f[q] + q * q - f[r] - r * r) / (2 * q - 2 * r);
      } while (s <= edge[k] && --k >= 0);
      v[++k] = q;
      edge[k] = s;
      edge[k + 1] = Infinity;
    }
    k = 0;
    for (let q = 0; q < n; q++) {
      while (edge[k + 1] < q) k++;
      out[start + q * stride] = (q - v[k]) ** 2 + f[v[k]];
    }
  };
  for (let i = 0; i < n; i++) pass(i, n);
  for (let j = 0; j < n; j++) pass(j * n, 1);
  return out;
}

// The overhead height capture knows where the ground meets the water. Turn
// it into metres to the nearest shore, which drives depth, surf and wash.
export const shoreReach = 90;
export function shoreline(gl, capture, level, spans = []) {
  const size = capture.width,
    n = 512,
    step = size / n;
  const pixels = new Uint8Array(size * size * 4);
  const context = gl.getContext(),
    previous = gl.getRenderTarget();
  gl.setRenderTarget(capture);
  context.readPixels(
    0,
    0,
    size,
    size,
    context.RGBA,
    context.UNSIGNED_BYTE,
    pixels,
  );
  gl.setRenderTarget(previous);
  const mark = new Uint8Array(n * n);
  for (let j = 0; j < size; j++)
    for (let i = 0; i < size; i++) {
      const y = pixels[(j * size + i) * 4] * 0.75 - 48 - level;
      if (y > -0.5 && y < 2.2)
        mark[Math.floor(j / step) * n + Math.floor(i / step)] = 1;
    }
  // Decks cross open water. Their edges are not a coast.
  const cell = 1024 / n;
  for (const [x, z] of spans) {
    const u = (x - 298 + 512) / cell,
      w = (512 - (z + 123)) / cell,
      r = 13 / cell;
    for (let j = Math.ceil(w - r); j < w + r; j++)
      for (let i = Math.ceil(u - r); i < u + r; i++)
        if (
          i >= 0 &&
          j >= 0 &&
          i < n &&
          j < n &&
          (i - u) ** 2 + (j - w) ** 2 < r * r
        )
          mark[j * n + i] = 0;
  }
  const squared = distanceField(mark, n);
  const data = new Uint8Array(n * n);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      // A small tent filter removes the ridge halfway between two coasts.
      let sum = 0,
        weight = 0;
      for (let b = -2; b <= 2; b++)
        for (let a = -2; a <= 2; a++) {
          const x = i + a,
            y = j + b;
          if (x < 0 || y < 0 || x >= n || y >= n) continue;
          const w = (3 - Math.abs(a)) * (3 - Math.abs(b));
          sum += w * sqrt(squared[y * n + x]);
          weight += w;
        }
      const metres = max(0, (sum / weight) * cell - 1.5);
      data[j * n + i] = Math.round(255 * sqrt(min(1, metres / shoreReach)));
    }
  const field = new T.DataTexture(data, n, n, T.RedFormat);
  field.unpackAlignment = 1;
  field.magFilter = field.minFilter = T.LinearFilter;
  field.needsUpdate = true;
  return field;
}

const open = new T.DataTexture(new Uint8Array([255]), 1, 1, T.RedFormat);
open.needsUpdate = true;

// Colours are linear. Absorption is per metre, for the way down and back.
const kinds = {
  sea: {
    absorb: [0.27, 0.05, 0.038],
    scatter: [0.004, 0.046, 0.083],
    bed: [1.3, 1.16, 0.95],
    chop: 1,
    fetch: 1,
  },
  ice: {
    absorb: [0.42, 0.12, 0.1],
    scatter: [0.014, 0.075, 0.098],
    bed: [0.62, 0.72, 0.78],
    chop: 0.55,
    fetch: 0.8,
  },
  river: {
    absorb: [0.55, 0.33, 0.42],
    scatter: [0.032, 0.047, 0.036],
    bed: [0.75, 0.7, 0.62],
    chop: 0.62,
    fetch: 0.55,
  },
};
export function openWater({
  kind,
  sun,
  horizon,
  fog,
  clock,
  bottom,
  key,
  sky,
  tint = [1, 1, 1],
  swell = false,
  trace = null,
}) {
  const { absorb, scatter, bed, chop, fetch } = kinds[kind];
  const vector = (a) => ({ value: new T.Vector3(...a) });
  const radiance = !!horizon?.userData.hdr;
  const uniforms = {
    t: clock,
    waves: { value: waveChart() },
    shore: (clock.shore ??= { value: open }),
    bottom: { value: bottom },
    sunDir: { value: sun },
    panorama: { value: horizon },
    air: { value: fog.color },
    airDensity: { value: fog.density },
    absorb: vector(absorb),
    scatter: vector(scatter.map((x, i) => x * tint[i])),
    bed: vector(bed),
    keyLight: vector(key),
    skyLight: vector(sky),
    chop: { value: chop },
    fetch: { value: fetch },
    ...(trace ? { traceWater: trace } : {}),
  };
  return new T.ShaderMaterial({
    uniforms,
    defines: {
      ...(swell ? { SWELL: 1 } : {}),
      ...(trace ? { TRACE: 1 } : {}),
      ...(horizon ? { [radiance ? "SKY_HDR" : "SKY_PHOTO"]: 1 } : {}),
      ...(kind === "ice" ? { FLOES: 1 } : {}),
      ...(kind === "river" ? { RIVER: 1 } : {}),
      ...(tablet ? { COMPACT: 1 } : {}),
    },
    vertexShader: swell
      ? oceanVertex
      : `varying vec3 pos;void main(){
      pos=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
    fragmentShader: `
    varying vec3 pos;
    #ifdef SWELL
    varying vec2 surfaceSlope;varying float waveTop;
    #endif
    #ifdef TRACE
    uniform bool traceWater;
    #endif
    uniform float t,airDensity,chop,fetch;
    uniform sampler2D waves,shore,bottom,panorama;
    uniform vec3 sunDir,air,absorb,scatter,bed,keyLight,skyLight;
    const float S=${steepest};
    float lost;
    // Read one wave train and bank the slope variance its mip level removed.
    vec2 train(vec2 q,mat2 turn,float scale,vec2 drift,float gain){
      vec4 w=texture2D(waves,turn*q*scale+drift*t);
      vec2 s=(w.rg*2.-1.)*S;
      lost+=gain*gain*max(0.,w.a*S*S-dot(s,s));
      return (s*turn)*gain;
    }
    vec3 skyAt(vec3 d,float blur){
      d.y=max(d.y,.004);d=normalize(d);
      #if defined(SKY_HDR)
        float turn=(atan(d.x,-d.z)-atan(sunDir.x,-sunDir.z))*.15915494+.5;
        float rise=(degrees(asin(d.y))+4.)/94.;
        vec3 code=textureLod(panorama,vec2(turn,clamp(rise,.001,.999)),0.).rgb;
        code+=textureLod(panorama,vec2(turn+blur*.05,clamp(rise+blur*.12,.001,.999)),0.).rgb;
        code*=.5;code*=code;
        // The sun itself comes from the slope statistics below.
        return mix(min(code/max(vec3(.024),1.-code),vec3(2.6)),air,.4*(1.-smoothstep(0.,.07,d.y)));
      #elif defined(SKY_PHOTO)
        vec2 uv=vec2((atan(d.x,-d.z)-atan(sunDir.x,-sunDir.z))*.15915494+.6,clamp(.228+asin(d.y)*.63662,.002,.998));
        return mix(textureLod(panorama,uv,2.+3.*blur).rgb,air,.25);
      #else
        return mix(air,air*vec3(.45,.62,.85),smoothstep(0.,.6,d.y));
      #endif
    }
    #ifdef FLOES
    // Broken pack ice: distance to the nearest crack between drifting plates.
    vec3 plates(vec2 p){
      vec2 cell=floor(p),f=p-cell;vec2 near=vec2(8.);vec2 id=vec2(0.);vec2 to=vec2(0.);
      for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
        vec2 g=vec2(i,j),c=cell+g;
        vec2 r=fract(sin(vec2(dot(c,vec2(127.1,311.7)),dot(c,vec2(269.5,183.3))))*43758.5453);
        r=.5+.36*sin(t*.05+6.2831*r);
        vec2 d=g+r-f;float l=dot(d,d);
        if(l<near.x){near.y=near.x;near.x=l;id=c;to=d;}else if(l<near.y)near.y=l;
      }
      return vec3(sqrt(near.y)-sqrt(near.x),fract(sin(dot(id,vec2(41.3,289.1)))*9173.1),near.x);
    }
    #endif
    void main(){
      vec2 q=pos.xz;
      vec3 delta=cameraPosition-pos;
      float dist=length(delta);
      vec3 eye=delta/dist;
      const mat2 A=mat2(.866,.5,-.5,.866),B=mat2(.643,-.766,.766,.643),C=mat2(.98,.199,-.199,.98);
      // Gusts roughen some patches and leave others slick.
      vec4 weather=texture2D(waves,C*q*.00137+vec2(.0006,.0004)*t);
      float gust=smoothstep(.3,.72,weather.b);
      float wind=mix(.45,1.3,gust)*chop;
      lost=0.;
      vec2 tilt=train(q,B,.0094,vec2(.0071,.0043),.34*fetch*(.7+.3*gust));
      tilt+=train(q,A,.031,vec2(-.013,.017),.5*wind);
      tilt+=train(q,C,.107,vec2(.031,.021),.52*wind);
      #ifndef COMPACT
      tilt+=train(q,B,.43,vec2(-.07,.055),.4*wind);
      #else
      lost+=.0025*wind;
      #endif
      vec2 coast=(q-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5;
      float edge=max(abs(coast.x-.5),abs(coast.y-.5));
      float reach=texture2D(shore,coast+tilt*.0012).r;
      float metres=mix(reach*reach,1.,smoothstep(.47,.5,edge))*${shoreReach.toFixed(1)};
      // Waves lose their energy in the lee of the shore.
      float lee=.45+.55*smoothstep(0.,26.,metres);
      tilt*=lee;lost*=lee*lee;
      #ifdef SWELL
      tilt+=surfaceSlope*.8;
      #endif
      vec3 normal=normalize(vec3(-tilt.x,1.,-tilt.y));
      float sigma2=.0007+lost;
      float sigma=sqrt(sigma2);

      // The bed drops slowly from the beach, then falls into the channel.
      float ground=texture2D(waves,A*q*.0061).b,mottle=texture2D(waves,B*q*.023).b;
      float bay=metres*(.72+.6*ground);
      #ifdef RIVER
      float depth=.12*bay+.012*bay*bay;
      #else
      float depth=.085*bay+.0085*bay*bay;
      #endif
      vec2 bent=q-eye.xz/max(.35,eye.y)*min(depth,6.)*.25+tilt*min(depth,3.)*1.6;
      vec3 sand=texture2D(bottom,bent*.083).rgb;
      sand=mix(sand,texture2D(bottom,A*bent*.017).rgb,.45)*bed;
      // Weed and coral settle in patches where the sand is sheltered.
      float reef=smoothstep(.5,.66,ground*.55+mottle*.45)*smoothstep(.7,2.,depth);
      sand*=mix(vec3(1.),vec3(.2,.3,.26),reef);
      float lens=texture2D(waves,A*bent*.19+vec2(.03,.021)*t).b*texture2D(waves,B*bent*.23-vec2(.024,.033)*t).b;
      float caustic=1.+(smoothstep(.2,.46,lens)*1.5-.55)*exp(-depth*.3)*smoothstep(.1,.8,depth)*(1.-smoothstep(60.,170.,dist));
      float high=max(.12,sunDir.y);
      vec3 daylight=keyLight*high+skyLight;
      vec3 path=exp(-absorb*depth*(1.+.5/max(.3,eye.y)));
      vec3 column=scatter*(1.-exp(-(absorb+.06)*depth*2.2));
      vec3 color=(sand*path*caustic+column*(.86+.28*weather.b))*daylight;
      #ifdef SWELL
      // Low light shines through an unbroken crest.
      float through=pow(max(0.,dot(-eye,sunDir)),3.);
      color+=vec3(.006,.07,.055)*keyLight*smoothstep(.02,.48,waveTop)*(.22+through);
      #endif

      // Mean reflectance of a rough sea, then the sky it mirrors.
      float facing=max(.02,dot(normal,eye));
      float fresnel=.02+.98*pow(1.-facing,5.*exp(-2.69*sigma))/(1.+22.7*pow(sigma,1.5));
      vec3 ray=reflect(-eye,normal);ray.y=abs(ray.y)+sigma*.35;
      vec3 mirror=skyAt(ray,clamp(sigma*3.,0.,1.));
      #if defined(RIVER)||defined(FLOES)
      // Banks and trees around sheltered water hide the low sky.
      float skyline=metres*ray.y/max(.05,length(ray.xz));
      vec3 bankside=mirror*vec3(.2,.25,.17)+skyLight*vec3(.02,.03,.015);
      #ifdef FLOES
      bankside=mirror*vec3(.42,.47,.54);
      #endif
      mirror=mix(bankside,mirror,smoothstep(3.,17.,skyline+9.*(mottle-.5)+tilt.x*20.));
      #endif
      color=mix(color,mirror,fresnel);
      // Sun glitter from the distribution of facets the pixel cannot resolve.
      vec3 h=normalize(eye+sunDir);
      vec2 facet=-h.xz/max(h.y,.05)-tilt;
      float spread=2.*(sigma2+.0011);
      float glitter=exp(-dot(facet,facet)/spread)/(3.14159*spread*pow(max(h.y,.05),4.));
      float gloss=.02+.98*pow(1.-max(0.,dot(h,eye)),5.);
      vec3 sparkle=keyLight*3.1*gloss*glitter/(4.*max(.12,eye.y));
      color+=min(sparkle,vec3(9.))*lee;

      // Surf runs in along the shore, breaks and leaves lace behind.
      float grain=max(length(dFdx(q)),length(dFdy(q)));
      vec2 stir=q+3.*vec2(ground-.5,mottle-.5)+tilt*2.;
      float lace=.55*texture2D(waves,A*stir*.047+vec2(.006,-.004)*t).b+.45*texture2D(waves,C*stir*.163+vec2(.02,-.013)*t).b;
      float fine=texture2D(waves,B*stir*.61-vec2(.03,.02)*t).b;
      // Bubbles merge into an even veil before their pattern repeats.
      float froth=mix(smoothstep(.43,.7,.55*lace+.45*fine),.2,smoothstep(.12,.5,grain));
      float foam=0.;
      #if defined(RIVER)
      // Quiet backwaters stay clear. Only faster reaches carry broken water.
      float rush=smoothstep(.52,.68,ground*.6+weather.b*.4);
      foam=(1.-smoothstep(.2,2.2,metres+2.4*lace))*(.1+.5*rush)*froth;
      color*=mix(vec3(.55,.5,.42),vec3(1.),smoothstep(0.,3.5,metres+lace));
      color*=.82+.36*smoothstep(.3,.7,texture2D(waves,B*q*vec2(.004,.016)+vec2(.002,.011)*t).b);
      #elif defined(FLOES)
      foam=(1.-smoothstep(.1,2.2,metres+lace))*.4;
      #else
      float run=.5+.5*sin(t*.55+6.*ground);
      float wash=1.-smoothstep(.2+.9*run,1.3+2.*run,metres+2.6*(lace-.42));
      float set=metres*.42+t*.62+5.*ground+1.4*lace;
      float crest=smoothstep(.55,.97,sin(set))*smoothstep(1.6,4.5,metres)*(1.-smoothstep(9.,21.,metres+9.*mottle));
      foam=max(wash*(.12+.72*froth),crest*(.2+.8*froth)*.85);
      // Whitecaps only in the gusts, before they shrink below a pixel.
      float cap=smoothstep(.71,.86,.6*texture2D(waves,C*q*vec2(.021,.043)+vec2(.012,.008)*t).b+.4*lace)*gust;
      foam=max(foam,cap*froth*smoothstep(20.,50.,metres)*.75);
      foam=max(foam*.98,.05*smoothstep(.45,.9,gust)*smoothstep(80.,300.,dist)*froth);
      #endif
      color=mix(color,vec3(.82,.87,.88)*(keyLight*(high*.8+.12)+skyLight),clamp(foam,0.,.94));
      #ifdef FLOES
      // Pack ice gathers along the shore and thins towards open water.
      vec3 pan=plates(q*.105+tilt*.01),brash=plates(q*.43+7.);
      float cover=1.-smoothstep(5.,46.,metres-24.*(ground-.5)-14.*(mottle-.5));
      float soft=max(.03,fwidth(q.x+q.y)*.09);
      float big=smoothstep(.07,.07+soft,pan.x)*step(pan.y,cover*1.18);
      float small=smoothstep(.12,.12+soft*3.,brash.x)*step(brash.y,cover*.8-.06)*(1.-big);
      float snow=clamp(big+small*(1.-smoothstep(90.,300.,dist)),0.,1.);
      vec3 grainy=texture2D(bottom,q*.061).rgb;
      vec3 rime=mix(vec3(.4,.6,.7),vec3(.8,.85,.9),smoothstep(.09,.24,mix(brash.x,pan.x,big)))*(.72+.5*grainy.g);
      vec3 sunk=vec3(.09,.29,.34)*daylight;
      float under=smoothstep(-.05,.05,pan.x)*step(pan.y,cover*1.18);
      color=mix(color,sunk,.6*under*(1.-big));
      color=mix(color,rime*daylight*1.02,snow);
      normal=normalize(mix(normal,vec3(0.,1.,0.),snow));
      foam=max(foam,snow);
      #endif
      float haze=dist*airDensity;
      color=mix(color,air*vec3(.92,.97,1.03),(1.-exp(-haze*haze))*.72);
      gl_FragColor=vec4(max(color,vec3(0.)),1.);
      // The HDR frame has signed coverage. Reserve the negative range for
      // ocean slopes, leaving positive wet-road coverage unchanged.
      #ifdef TRACE
      if(traceWater && foam<.5){
        vec2 code=clamp(floor(normal.xz*78.+16.),vec2(0.),vec2(31.));
        gl_FragColor.a=-(1.+code.x+32.*code.y)/1024.;
      }
      #endif
      #include <colorspace_fragment>
    }`,
  });
}
