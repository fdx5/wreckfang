import * as T from "three";

// Per-vehicle damage in shell coordinates. Eight local marks are evaluated on
// the existing surface, including trim and panels which later break free.
const slots = 8;
export function bodyFinish(mats, noiseMap) {
  const scars = Array.from({ length: slots }, () => new T.Vector4(0, 0, 0, 0));
  const energy = Array.from({ length: slots }, () => new T.Vector2());
  let next = 0;
  const count = { value: 0 },
    grime = { value: 0 },
    rain = { value: 0 },
    airflow = { value: 0 };
  const profiles = {
    flame: [0.58, 1],
    laser: [0.276, 2],
    rail: [0.369, 4],
    shell: [0.88, 1],
    rocket: [1.01, 1],
    blast: [0.96, 1],
    contact: [0.48, 3],
    pulse: [0.41, 5],
    scatter: [0.138, 0],
    twin: [0.184, 0],
    gun: [0.196, 0],
  };
  const glow = new Float32Array(4);
  function hit(p, kind, amount) {
    if (!p || kind === "burn") return;
    const [radius, type] = profiles[kind] || profiles.gun;
    const w =
      radius *
      (kind === "contact" ? T.MathUtils.clamp(amount / 20, 0.45, 1.57) : 1);
    let id = -1;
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
    if (id < 0) {
      id = next;
      next = (next + 1) % slots;
      scars[id].set(p.x, p.y, p.z, w);
    } else {
      // Repeated fire widens the existing scar instead of consuming fresh slots.
      const mark = scars[id];
      mark.w = Math.min(w * 1.62, mark.w + w * 0.12);
    }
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
        rain,
        airflow,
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
       uniform float grime,rain,airflow;uniform float lampHits[4];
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
       ${
         part === "trim" || part === "paint"
           ? `
       // The underside receives little skylight. A change of finish on the
       // rocker panels makes the surface read differently from the roof.
       float skyAccess=smoothstep(.09,.98,panel.y);
       float horizon=dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
       outgoingLight*=mix(.49,1.,skyAccess)*(.85+.19*smoothstep(-.65,.62,horizon));
       float flecks=smoothstep(.62,.94,dirtSample.r+.22*noise);
       if(rain>.01){
          float facing=max(.0,horizon);
          vec2 beadsUV=vec2(panel.x+.63*panel.z,panel.z*.68+panel.y)*55.;
          vec2 cell=floor(beadsUV);
          float size=fract(sin(dot(cell,vec2(17.31,97.13)))*9143.44);
          vec2 d=fract(beadsUV)-.5;
          float bead=(1.-smoothstep(.04,.23,length(d)))*smoothstep(.61,.93,size);
          float fade=1.-smoothstep(.4,1.3,length(fwidth(beadsUV)));
          outgoingLight*=1.-rain*(.1+.09*flecks);
          outgoingLight+=vec3(.6,.81,1.)*rain*facing*bead*fade;
       }
       `
           : ""
       }
       outgoingLight=mix(outgoingLight,vec3(.19,.098,.047)*(.27+.82*noise),mud);
       ${part === "light" ? `if(abs(panel.z)>1.76&&abs(panel.x)>.35)outgoingLight*=1.-.985*smoothstep(9.,29.,lampHits[(panel.z>0.?2:0)+(panel.x>0.?1:0)]);` : ""}
       if(activeMarks>0){
         for(int i=0;i<8;i++){
           if(i>=activeMarks)break;
           vec4 hit=scars[i];
           vec3 delta=panel-hit.xyz;
           if(dot(delta,delta)>hit.w*hit.w*1.45)continue;
           vec2 eventInfo=energy[i];
           bool scrape=eventInfo.y==3.;
           bool charred=eventInfo.y>.5&&eventInfo.y<1.5;
           float d=length(delta)/hit.w;
           if(scrape)d=length(delta*vec3(1.,2.6,.86))/hit.w;
           if(eventInfo.y==2.)d=length(delta*vec3(.83,1.93,.83))/hit.w;
           if(eventInfo.y==4.)d=length(delta*vec3(1.27,1.,1.27))/hit.w;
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
             float hot=eventInfo.x*eventInfo.x;
             vec3 heat=eventInfo.y==5.?vec3(.074,1.78,.92):vec3(2.31,.208,.009);
             if(eventInfo.y==2.||eventInfo.y==4.){
               float oxide=soot*(1.-core);
               vec3 temper=mix(vec3(.025,.042,.117),vec3(.19,.083,.032),smoothstep(.28,.74,edge));
               outgoingLight=mix(outgoingLight,temper,oxide*.69);
               heat+=vec3(.1,1.07,.39)*hot;
             }
             if(eventInfo.y==0.||eventInfo.y==4.){
               float chip=step(.46,noise)*smoothstep(.29,.38,edge)*(1.-smoothstep(.41,.73,edge));
               outgoingLight=mix(outgoingLight,vec3(.295,.261,.213),chip*.68);
             }
             outgoingLight+=heat*hot*(charred?soot*speckle:lip+core*.23);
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
    tick(c, dt, dirt, wet = false) {
      rain.value = wet ? 1 : 0;
      airflow.value = T.MathUtils.smoothstep(c.v, 5, 58);
      if (dirt && !c.dead)
        grime.value = Math.min(1, grime.value + (dt * c.v) / 425);
      for (let i = 0; i < count.value; i++)
        energy[i].x = Math.max(
          0,
          energy[i].x -
            dt * (energy[i].y === 1 ? 0.78 : energy[i].y === 2 ? 1.19 : 3.12),
        );
    },
  };
}
