import * as T from "three";

// Per-vehicle damage in shell coordinates. Eight local marks are evaluated on
// the existing surface, including trim and panels which later break free.
const slots = 8;
export function bodyFinish(mats, noiseMap) {
  const scars = Array.from({ length: slots }, () => new T.Vector4(0, 0, 0, 0));
  const energy = Array.from({ length: slots }, () => new T.Vector2());
  let next = 0;
  const count = { value: 0 },
    grime = { value: 0 };
  const profiles = {
    flame: [0.58, 1],
    laser: [0.276, 2],
    rail: [0.294, 2],
    shell: [0.88, 1],
    rocket: [1.01, 1],
    blast: [0.96, 1],
    contact: [0.48, 3],
    pulse: [0.36, 2],
    scatter: [0.097, 0],
    twin: [0.184, 0],
    gun: [0.142, 0],
  };
  const glow = new Float32Array(4);
  function hit(p, kind, amount) {
    if (!p || kind === "burn") return;
    const [radius, type] = profiles[kind] || profiles.gun;
    const w =
      radius *
      (kind === "contact" ? T.MathUtils.clamp(amount / 20, 0.45, 1.57) : 1);
    let id = next;
    for (let i = 0; i < count.value; i++) {
      const point = scars[i];
      if (
        energy[i].y === type &&
        Math.hypot(p.x - point.x, p.y - point.y, p.z - point.z) < w * 0.44
      ) {
        id = i;
        break;
      }
    }
    if (id === next) next = (next + 1) % slots;
    scars[id].set(p.x, p.y, p.z, w);
    energy[id].set(type === 3 ? 0 : 1, type);
    count.value = Math.max(count.value, id + 1);
    if (Math.abs(p.z) > 1.69 && Math.abs(p.x) > 0.33 && p.y < 1.39) {
      const lamp = (p.z > 0 ? 2 : 0) + (p.x > 0 ? 1 : 0);
      glow[lamp] += amount;
    }
  }
  for (const [part, m] of Object.entries(mats)) {
    if (part === "tire") continue;
    const before = m.onBeforeCompile,
      key = m.customProgramCacheKey();
    m.customProgramCacheKey = () => key + "-impacts-" + part;
    m.onBeforeCompile = (s, renderer) => {
      before(s, renderer);
      Object.assign(s.uniforms, {
        scars: { value: scars },
        energy: { value: energy },
        activeMarks: count,
        grime,
        bodyMap: { value: noiseMap },
        lampHits: { value: glow },
      });
      s.vertexShader =
        "attribute vec3 skin;varying vec3 panel;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\npanel=skin;",
        );
      s.fragmentShader =
        `
       varying vec3 panel;
       uniform int activeMarks;
       uniform vec4 scars[8];
       uniform vec2 energy[8];
       uniform sampler2D bodyMap;
       uniform float grime;uniform float lampHits[4];
     ` +
        s.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
       vec2 proj=vec2(panel.x+panel.z*.72,panel.y+.19*panel.x);
       vec2 dirtSample=texture2D(bodyMap,proj*vec2(.51,.7)).rg;
       float noise=texture2D(bodyMap,proj*2.32).r;
       float spray=1.-smoothstep(.26,1.03,panel.y+.32*(dirtSample.r-.39)-.155*abs(panel.x));
       float speckle=1.-smoothstep(.17,.53,dirtSample.r*.53+noise*.47);
       float mud=grime*(spray*(.24+.61*speckle)+.18*speckle);
       outgoingLight=mix(outgoingLight,vec3(.19,.098,.047)*(.27+.82*noise),mud);
       ${part === "light" ? `if(abs(panel.z)>1.76&&abs(panel.x)>.35)outgoingLight*=1.-.985*smoothstep(9.,29.,lampHits[(panel.z>0.?2:0)+(panel.x>0.?1:0)]);` : ""}
       if(activeMarks>0){
         for(int i=0;i<8;i++){
           if(i>=activeMarks)break;
           vec4 hit=scars[i];
           vec3 delta=panel-hit.xyz;
           if(dot(delta,delta)>hit.w*hit.w*1.45)continue;
           vec2 eventInfo=energy[i];
           bool scrape=eventInfo.y>2.5;
           bool charred=eventInfo.y>.5&&eventInfo.y<1.5;
           float d=length(delta)/hit.w;
           if(scrape)d=length(delta*vec3(1.,2.6,.86))/hit.w;
           float edge=d+.19*(noise-.52)+.22*(dirtSample.r-.52);
           float core=1.-smoothstep(.13,.26,edge);
           float lip=smoothstep(.16,.27,edge)*(1.-smoothstep(.28,.43,edge));
           float soot=1.-smoothstep(.18,1.,edge);
           float sr=fract((panel.y+.046*noise)*137.);
           if(scrape){
             float scuff=soot*(.41+.56*step(.61,sr));
             outgoingLight=mix(outgoingLight,vec3(.28,.246,.182)*noise,scuff);
           }else{
             outgoingLight*=1.-soot*(charred?.94:.87);
             outgoingLight+=vec3(.26,.232,.19)*lip*noise*(charred?.079:1.);
             outgoingLight=mix(outgoingLight,vec3(.003,.002,.002),core*.91);
             outgoingLight+=vec3(2.31,.208,.009)*eventInfo.x*eventInfo.x*(charred?soot*speckle:lip+core*.23);
           }
           ${
             part === "glass"
               ? `float split=fracture(vec2(delta.x+.71*delta.z,delta.y+.23*delta.z));
           outgoingLight+=vec3(.51,.6,.71)*split;diffuseColor.a=max(diffuseColor.a,split);`
               : ""
           }
         }
       }
       #include <opaque_fragment>
     `,
        );
    };
  }
  return {
    hit,
    glow,
    reset() {
      count.value = next = grime.value = 0;
      glow.fill(0);
    },
    tick(c, dt, dirt) {
      if (dirt && !c.dead)
        grime.value = Math.min(1, grime.value + (dt * c.v) / 425);
      for (let i = 0; i < count.value; i++)
        energy[i].x = Math.max(
          0,
          energy[i].x - dt * (energy[i].y === 1 ? 1.44 : 3.12),
        );
    },
  };
}
