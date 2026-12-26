import { TrailHistory, lampEmitter, wingEmitter } from "./trail-history.js";
import * as T from "three";
import { liveries } from "./skyway-mesh.js";
import { turbulence } from "./fireball.js";
import { plumeVertex, plumeFragment } from "./fire-volume.js";

const V = T.Vector3;
const { max, min, floor, random: rand } = Math;
const clamp = (x) => max(0, min(1, x));
const never = -1e3;

// Stations of the flame jets, in race metres. The ramp fires towards the lip,
// the landing deck and each loop exit answer as the cars come through.
export function jetStations(track) {
  const { sky } = track;
  if (!sky) return [];
  const rows = [];
  const row = (m, reach, height) => {
    const f = sky.frames[m];
    if (!f || f.gap || f.loop || f.roll || f.u.y < 0.35) return;
    for (const side of [-1, 1])
      rows.push({ s: sky.start + m, side, reach, height });
  };
  for (let m = sky.jump.start - 96; m < sky.jump.start - 2; m += 13)
    row(m, 52, 8.5);
  for (let m = sky.jump.end + 16; m < sky.jump.end + 90; m += 18) row(m, 60, 7);
  for (const a of [...sky.loops, ...sky.rolls])
    for (const m of [10, 24, 38]) row(a.end + m, 48, 6);
  return rows;
}

// Light, fire, vapour and debris for the big moments. Every effect is
// advanced on the GPU; the CPU only writes the start of an event and the
// newest point of each trail.
export function spectacle(scene, track, noise, compact = false, spill) {
  const lamp = new T.Color(liveries[track.id].lamp);
  const clock = { value: 0 };
  const group = new T.Group();
  group.name = "spectacle";
  scene.add(group);
  const glow = (uniforms, vertexShader, fragmentShader, extra) =>
    new T.ShaderMaterial({
      uniforms: { now: clock, ...uniforms },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      forceSinglePass: true,
      blending: T.AdditiveBlending,
      ...extra,
    });
  const add = (geometry, material, name, order = 13) => {
    const mesh = new T.Mesh(geometry, material);
    mesh.name = name;
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    mesh.userData.skipProbe = true;
    mesh.userData.movingScenery = true;
    mesh.visible = false;
    group.add(mesh);
    return mesh;
  };
  const quads = (count) => {
    const g = new T.InstancedBufferGeometry();
    g.setAttribute(
      "position",
      new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0], 3),
    );
    g.setIndex([0, 1, 2, 2, 1, 3]);
    g.instanceCount = count;
    return g;
  };
  const instanced = (g, name, count, size) => {
    const a = new T.InstancedBufferAttribute(
      new Float32Array(count * size),
      size,
    );
    a.setUsage(T.DynamicDrawUsage);
    g.setAttribute(name, a);
    return a;
  };

  // Gas jets beside the rails.
  const jets = jetStations(track);
  const jetShape = quads(jets.length);
  const foot = instanced(jetShape, "foot", jets.length, 4),
    axis = instanced(jetShape, "axis", jets.length, 4),
    lit = instanced(jetShape, "lit", jets.length, 1);
  jets.forEach((jet, i) => {
    const f = track.at(jet.s);
    const p = f.p
      .clone()
      .addScaledVector(f.r, jet.side * (9.9 + (f.widthDelta || 0)))
      .addScaledVector(f.u, 0.5);
    foot.setXYZW(i, p.x, p.y, p.z, jet.height);
    // Lean outwards, away from the driving line.
    const up = f.u
      .clone()
      .addScaledVector(f.r, jet.side * 0.16)
      .normalize();
    axis.setXYZW(i, up.x, up.y, up.z, i * 0.618);
    lit.setX(i, never);
  });
  const fire = add(
    jetShape,
    glow(
      {},
      `attribute vec4 foot,axis;attribute float lit;uniform float now;
      varying vec2 c;varying float id,power,age;
      void main(){
        age=now-lit;
        power=smoothstep(0.,.07,age)*(1.-smoothstep(.75,1.35,age));
        if(power<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
        float pressure=.92+.085*sin(axis.w*17.+now*8.3)+.046*sin(axis.w*9.+now*17.);
        float rise=foot.w*(.35+.65*smoothstep(0.,.22,age))*pressure;
        vec3 side=normalize(cross(axis.xyz,cameraPosition-foot.xyz));
        vec3 p=foot.xyz+axis.xyz*position.y*rise+side*position.x*foot.w*.4;
        c=position.xy;id=axis.w;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
      `uniform float now;varying vec2 c;varying float id,power,age;
      float hash(vec2 p){p=fract(p*vec2(.1031,.1030)+id*.013);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
      float cell(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
      float billow(vec2 p){float v=0.,k=.5;for(int i=0;i<4;i++){v+=k*(1.-abs(2.*cell(p)-1.));p=p*2.03+vec2(1.7,9.2);k*=.5;}return v;}
      void main(){
        // Gas leaves the nozzle fast, slows, and rolls up into a ball.
        float y=c.y;
        float t=now*3.1+id*7.;
        vec2 q=vec2(c.x*(1.5-.45*y)+id*5.,y*(1.8+.9*y)-t);
        vec2 curl=vec2(cell(q*1.3+3.1),cell(q*1.3+17.))-.5;
        float n=billow(q+curl*1.1);
        float ball=.1+.56*pow(y,.62)*(1.-.35*smoothstep(.75,1.,y));
        float d=abs(c.x+curl.x*.55*y)/ball;
        float shape=1.-d*d*.92-smoothstep(.62,1.06,y)*1.05;
        float mass=clamp(shape*1.15+(n-.62)*(1.1+1.1*y),0.,1.);
        // Burning gas thins out towards its edge. A hard rim looks cut out.
        float cover=smoothstep(.03,.52,mass)*power*(1.-smoothstep(.86,1.,y));
        if(cover<.004)discard;
        // Temperature follows the folds: bright gas inside, soot outside.
        float folds=billow(q*2.7+curl*2.4+n);
        float heat=clamp(mass*.5+(n-.52)*1.25+(folds-.5)*.95+.12-.3*y-.2*smoothstep(.45,1.2,age),0.,1.);
        // Fine tongues stretched along the jet break up the large folds.
        float licks=billow(vec2(q.x*5.3,q.y*2.1-t*.7)+curl*3.1+folds);
        heat=clamp(heat+(licks-.55)*.42,0.,1.);
        // Red fades first as gas cools, so each channel falls at its own rate.
        vec3 tone=vec3(3.1*pow(heat,1.15),1.55*pow(heat,2.1),.52*pow(heat,3.9));
        tone+=vec3(1.7,1.35,.72)*smoothstep(.66,1.,heat)*(1.-.6*y);
        // Only the cooled crown turns to smoke, and only late in the burst.
        float soot=(1.-smoothstep(.08,.34,heat))*smoothstep(.35,.95,y)*smoothstep(.3,.9,age);
        // A narrow, fuel-rich core and a cooler rim break up the plume
        // against bright sky. Wind carries soot away as pressure drops.
        float core=exp(-d*d*5.-y*6.)*(1.-smoothstep(.52,1.14,age));
        tone+=core*vec3(3.8,3.34,2.27);
        float opacity=1.-exp(-mass*(2.4+1.9*folds));
        tone=mix(tone+vec3(.19,.022,.002),vec3(.052,.043,.039)*(.46+folds),soot);
        gl_FragColor=vec4(tone*cover*opacity,cover*opacity*mix(.87,.65,soot));
      }`,
      {
        blending: T.CustomBlending,
        blendSrc: T.OneFactor,
        blendDst: T.OneMinusSrcAlphaFactor,
      },
    ),
    "flame-jets",
  );
  let burning = never;
  if (!compact) {
    const field = turbulence();
    fire.material.uniforms.curl = { value: field };
    fire.material.vertexShader = plumeVertex;
    fire.material.fragmentShader = plumeFragment;
    fire.material.addEventListener("dispose", () => field.dispose());
  }

  // Ballistic debris: hot streaks and tumbling foil.
  const capacity = compact ? 420 : 1500;
  const bitShape = quads(capacity);
  const origin = instanced(bitShape, "origin", capacity, 4),
    push = instanced(bitShape, "push", capacity, 4),
    tone = instanced(bitShape, "tone", capacity, 4);
  for (let i = 0; i < capacity; i++) origin.setW(i, never);
  const flight = `attribute vec4 origin,push,tone;uniform float now;
    varying vec4 paint;varying vec2 c;varying float shine;
    vec3 path(float t){
      float drag=tone.w>.5?1.9:.75;
      vec3 p=origin.xyz+push.xyz*(1.-exp(-drag*t))/drag;
      p.y-=(tone.w>.5?1.7:7.4)*t*t/(1.+(tone.w>.5?.55:0.)*t);
      return p;
    }`;
  const sparks = add(
    bitShape,
    glow(
      {},
      flight +
        `void main(){
        float age=now-origin.w;
        if(age<0.||age>push.w||tone.w>.5){gl_Position=vec4(2.,2.,2.,1.);return;}
        float fade=1.-age/push.w;
        vec3 a=(viewMatrix*vec4(path(age),1.)).xyz;
        vec3 b=(viewMatrix*vec4(path(max(0.,age-.021)),1.)).xyz;
        if(a.z>-.4||b.z>-.4){gl_Position=vec4(2.,2.,2.,1.);return;}
        vec2 way=a.xy/-a.z-b.xy/-b.z;
        way=length(way)<1e-5?vec2(0.,1.):normalize(way);
        vec3 p=mix(b,a,position.y);
        p.xy+=vec2(way.y,-way.x)*position.x*max(.013,-p.z*.0011);
        c=position.xy;shine=1.;
        paint=vec4(mix(vec3(.9,.13,.01),tone.rgb,fade),fade*(.2+.8*position.y)*smoothstep(1.5,7.,-p.z));
        gl_Position=projectionMatrix*vec4(p,1.);
      }`,
      `varying vec4 paint;varying vec2 c;varying float shine;
      void main(){gl_FragColor=vec4(paint.rgb*paint.a*(1.-c.x*c.x)*5.*shine,1.);}`,
    ),
    "spark-streaks",
  );
  const foil = add(
    bitShape,
    glow(
      { sun: { value: new V(0.4, 0.8, 0.3) } },
      flight +
        `uniform vec3 sun;void main(){
        float age=now-origin.w;
        if(age<0.||age>push.w||tone.w<.5){gl_Position=vec4(2.,2.,2.,1.);return;}
        float spin=age*(5.+7.*fract(tone.w*7.3))+tone.w*40.;
        vec3 u=vec3(cos(spin),sin(spin*.7),sin(spin));
        vec3 v=normalize(cross(u,vec3(sin(spin*.31),1.,cos(spin*.23))));
        u=normalize(u);
        vec3 p=path(age);
        p+=vec3(sin(age*2.3+tone.w*30.),0.,cos(age*1.9+tone.w*50.))*.5*min(age,1.);
        vec3 eye=normalize(cameraPosition-p),n=cross(u,v);
        n*=sign(dot(n,eye));
        shine=.34+.66*max(0.,dot(n,normalize(sun)))+2.6*pow(max(0.,dot(n,normalize(sun+eye))),36.);
        p+=(u*position.x*.5+v*(position.y-.5)*.62)*.17;
        c=position.xy;paint=vec4(tone.rgb,1.-smoothstep(.8,1.,age/push.w));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
      `varying vec4 paint;varying vec2 c;varying float shine;
      void main(){gl_FragColor=vec4(paint.rgb*shine,paint.a);}`,
      { blending: T.NormalBlending },
    ),
    "foil",
    11,
  );
  let cursor = 0,
    sparkEnd = never,
    foilEnd = never,
    changed = false;
  const hot = [new T.Color(1, 0.62, 0.22), new T.Color(1, 0.84, 0.55)];
  const papers = [
    new T.Color(liveries[track.id].deck),
    new T.Color(liveries[track.id].joint),
    lamp,
    new T.Color(0xffc93a),
    new T.Color(0xf2f4f6),
  ];
  function emit(p, v, life, paper) {
    const i = cursor++ % capacity;
    const colour = (paper ? papers : hot)[
      floor(rand() * (paper ? papers.length : hot.length))
    ];
    origin.setXYZW(i, p.x, p.y, p.z, clock.value);
    push.setXYZW(i, v.x, v.y, v.z, life);
    tone.setXYZW(
      i,
      colour.r,
      colour.g,
      colour.b,
      paper ? 0.55 + rand() * 0.45 : 0,
    );
    if (paper) foilEnd = max(foilEnd, clock.value + life);
    else sparkEnd = max(sparkEnd, clock.value + life);
    changed = true;
  }

  // Travelling fronts for tricks, launches and landings.
  const fronts = 8;
  const frontShape = quads(fronts);
  const centre = instanced(frontShape, "centre", fronts, 4),
    across = instanced(frontShape, "across", fronts, 4),
    along = instanced(frontShape, "along", fronts, 4),
    tint = instanced(frontShape, "tint", fronts, 4),
    drift = instanced(frontShape, "drift", fronts, 3);
  for (let i = 0; i < fronts; i++) centre.setW(i, never);
  const rings = add(
    frontShape,
    glow(
      { grain: { value: noise } },
      `attribute vec4 centre,across,along,tint;attribute vec3 drift;uniform float now;
      varying vec2 c;varying float q,seed;varying vec4 paint;
      void main(){
        float age=now-centre.w;q=age/across.w;
        if(q<0.||q>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
        c=vec2(position.x,position.y*2.-1.);paint=tint;seed=centre.w;
        float size=along.w*(1.-pow(1.-q,2.4));
        vec3 p=centre.xyz+drift*age+(across.xyz*c.x+along.xyz*c.y)*size;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
      `uniform sampler2D grain;varying vec2 c;varying float q,seed;varying vec4 paint;
      void main(){
        float r=length(c);if(r>1.)discard;
        float turn=atan(c.y,c.x)*.1591549;
        float a=texture2D(grain,vec2(turn*3.+seed,r*.6-q*.5)).g;
        float fade=(1.-q)*(1.-q);
        float value;
        if(paint.w<.5){
          // Energy: a hard bright rim with filaments trailing inwards.
          float rim=exp(-pow((r-.93)*26.,2.));
          float haze=smoothstep(.45,.93,r)*(1.-smoothstep(.93,1.,r));
          value=rim*2.6+haze*haze*pow(a,3.)*2.4;
        }else{
          // Vapour or dust: a torn, soft annulus.
          float edge=.8+.16*(a-.5);
          value=smoothstep(edge-.42,edge,r)*(1.-smoothstep(edge,edge+.12,r))*(.25+a)*.62;
        }
        gl_FragColor=vec4(paint.rgb*value*fade,1.);
      }`,
    ),
    "pressure-fronts",
  );
  let frontCursor = 0,
    frontEnd = never;
  function front(p, a, b, size, life, colour, soft, velocity) {
    const i = frontCursor++ % fronts;
    centre.setXYZW(i, p.x, p.y, p.z, clock.value);
    across.setXYZW(i, a.x, a.y, a.z, life);
    along.setXYZW(i, b.x, b.y, b.z, size);
    tint.setXYZW(i, colour.r, colour.g, colour.b, soft ? 1 : 0);
    drift.setXYZ(i, velocity.x, velocity.y, velocity.z);
    for (const x of [centre, across, along, tint, drift]) x.needsUpdate = true;
    frontEnd = max(frontEnd, clock.value + life);
  }

  // Discharges between the drive coils and the bodywork.
  const arcs = compact ? 4 : 9,
    joints = 13;
  const arcShape = new T.InstancedBufferGeometry();
  {
    const p = [],
      index = [];
    for (let i = 0; i < joints; i++)
      p.push(-1, i / (joints - 1), 0, 1, i / (joints - 1), 0);
    for (let i = 0; i < joints - 1; i++) {
      const k = i * 2;
      index.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
    }
    arcShape.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    arcShape.setIndex(index);
    arcShape.instanceCount = arcs;
  }
  const from = instanced(arcShape, "source", arcs, 4),
    to = instanced(arcShape, "target", arcs, 3);
  const charge = { value: 0 };
  const bolts = add(
    arcShape,
    glow(
      { charge, tone: { value: lamp } },
      `attribute vec4 source;attribute vec3 target;uniform float now,charge;varying float c,live;
      float h(float x){return fract(sin(x*91.7)*4375.85)-.5;}
      vec3 bolt(float t){
        float beat=floor(now*34.)+source.w*61.;
        float k=floor(t*12.+.5);
        vec3 n=vec3(h(k+beat),h(k*1.7+beat+9.),h(k*2.3+beat+21.));
        return mix(source.xyz,target,t)+n*.19*sin(3.1416*t);
      }
      void main(){
        float t=position.y;
        vec3 a=(viewMatrix*vec4(bolt(t),1.)).xyz,b=(viewMatrix*vec4(bolt(t<.99?t+.084:t-.084),1.)).xyz;
        vec2 way=normalize(a.xy-b.xy+1e-5);
        live=charge*step(.38,h(floor(now*34.)+source.w*17.)+.75);
        if(live<.01||a.z>-.5){gl_Position=vec4(2.,2.,2.,1.);return;}
        a.xy+=vec2(way.y,-way.x)*position.x*max(.022,-a.z*.0018);
        c=position.x;gl_Position=projectionMatrix*vec4(a,1.);
      }`,
      `uniform vec3 tone;varying float c,live;
      void main(){float d=abs(c);float core=1.-smoothstep(.08,.24,d);float halo=pow(1.-d,3.);
        gl_FragColor=vec4((vec3(1.)*core*2.4+tone*halo*1.5)*live,1.);}`,
    ),
    "discharges",
  );

  // Ribbons drawn through the last positions of lamps and wing tips.
  const drivers = compact ? 1 : 8;
  const strands = drivers * 2 + 2,
    samples = compact ? 18 : 30;
  const trailShape = new T.BufferGeometry();
  const points = new Float32Array(strands * samples * 6),
    ahead = new Float32Array(strands * samples * 6),
    style = new Float32Array(strands * samples * 8);
  {
    const index = [];
    for (let s = 0; s < strands; s++)
      for (let i = 0; i < samples; i++) {
        const k = (s * samples + i) * 2;
        style[k * 4] = -1;
        style[k * 4 + 4] = 1;
        style[k * 4 + 1] = style[k * 4 + 5] = i / (samples - 1);
        style[k * 4 + 3] = style[k * 4 + 7] = s >= drivers * 2 ? 1 : 0;
        if (i < samples - 1) index.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
      }
    trailShape.setIndex(index);
  }
  const stream = (name, array, size) => {
    const a = new T.BufferAttribute(array, size).setUsage(T.DynamicDrawUsage);
    trailShape.setAttribute(name, a);
    return a;
  };
  const here = stream("position", points, 3),
    next = stream("ahead", ahead, 3),
    look = stream("style", style, 4);
  const trails = add(
    trailShape,
    glow(
      {},
      `attribute vec3 ahead;attribute vec4 style;varying float c,age,kind,power;
      void main(){
        vec3 a=(viewMatrix*vec4(position,1.)).xyz,b=(viewMatrix*vec4(ahead,1.)).xyz;
        c=style.x;age=style.y;power=style.z;kind=style.w;
        // Thin out before the lens instead of ending in a flat band.
        power*=smoothstep(1.2,5.5,-a.z);
        vec3 side=cross(b-a,a);
        side/=max(1e-5,length(side));
        float width=kind>.5?.019+.21*age:.066*(1.-.76*age);
        power*=min(1.,width/max(.001,-a.z*.0011));
        a+=side*c*max(width,-a.z*.0011);
        gl_Position=projectionMatrix*vec4(a,1.);
      }`,
      `varying float c,age,kind,power;
      void main(){
        float d=max(0.,1.-c*c);
        float fade=pow(max(0.,1.-age),2.45);
        vec3 tone;
        if(kind>.5){
          // A fine filament rolls up into a broader mist behind each tip.
          float thread=exp(-c*c*16.)*(1.-smoothstep(.04,.47,age));
          tone=vec3(.68,.78,.88)*(.28*d*d+.32*thread)*smoothstep(0.,.10,age);
        }else {
          float core=exp(-c*c*17.);
          tone=vec3(1.,.022,.007)*(.53*d*d+.89*core)*smoothstep(0.,.042,age);
        }
        gl_FragColor=vec4(tone*fade*power,1.);
      }`,
    ),
    "light-trails",
  );
  const heads = Array.from(
    { length: strands },
    (_, i) => new TrailHistory(samples, i >= drivers * 2 ? 0.31 : 0.071),
  );
  const p = new V(),
    v = new V(),
    a = new V(),
    offset = new V();
  function strand(n, tip, goal, dt, off, frame) {
    const h = heads[n];
    const first = n * samples * 2;
    if (off) {
      if (!h.fresh) {
        h.reset();
        for (let k = first; k < first + samples * 2; k++) style[k * 4 + 2] = 0;
      }
      return false;
    }
    h.push(tip, goal, dt);
    let seen = false;
    for (let i = 0; i < samples; i++) {
      const at = h.history[i],
        k = first + i * 2;
      const age = i === 0 ? 0 : (i - 1 + h.time / h.step) / (samples - 1);
      offset.copy(at);
      if (frame) {
        const dir = n % 2 ? 1 : -1;
        const roll = clock.value * 13 - age * 7 + dir * 0.52;
        offset
          .addScaledVector(frame.r, dir * age * (0.24 + 0.08 * Math.sin(roll)))
          .addScaledVector(frame.u, age * (0.14 + 0.11 * Math.cos(roll)));
      }
      for (let j = k; j < k + 2; j++) {
        here.setXYZ(j, offset.x, offset.y, offset.z);
        style[j * 4 + 1] = age;
        style[j * 4 + 2] = h.power[i];
      }
      if (h.power[i] > 0.004) seen = true;
    }
    // Use a central difference to prevent sharp twists around bends.
    for (let i = 0; i < samples; i++) {
      const k = first + 2 * i;
      const prev = i === 0 ? k : k - 2,
        after = i === samples - 1 ? k : k + 2;
      for (let axis = 0; axis < 3; axis++) {
        ahead[k * 3 + axis] = ahead[(k + 1) * 3 + axis] =
          points[k * 3 + axis] +
          (points[after * 3 + axis] - points[prev * 3 + axis]);
      }
    }
    return seen;
  }

  const spray = (c, count, spread, lift, life) => {
    const f = track.at(c.s);
    for (let i = 0; i < count; i++) {
      const side = rand() * 2 - 1;
      p.copy(track.point(c.s - 1.8 + rand() * 3.4, c.x + side * 0.95, 0.1));
      v.copy(f.f)
        .multiplyScalar(c.v * (0.5 + 0.55 * rand()))
        .addScaledVector(f.r, side * spread * (0.4 + rand()))
        .addScaledVector(f.u, lift * rand() ** 2 + 0.8);
      emit(p, v, life * (0.35 + 0.65 * rand()), false);
    }
  };
  // Foil cannons on both rails, aimed over the road ahead of the car.
  const cannon = (c, distance, count) => {
    const s = c.s + distance,
      f = track.at(s);
    for (let i = 0; i < count; i++) {
      const side = i % 2 ? 1 : -1;
      p.copy(track.point(s + rand() * 5, side * 9.4, 0.8));
      v.copy(f.u)
        .multiplyScalar(9 + 16 * rand())
        .addScaledVector(f.r, -side * (3 + 15 * rand()))
        .addScaledVector(f.f, (rand() - 0.3) * 16);
      emit(p, v, 2.2 + 1.9 * rand(), true);
    }
  };
  const pale = new T.Color(0.62, 0.7, 0.78),
    dust = new T.Color(0.7, 0.58, 0.45);

  const less = compact ? 0.4 : 1;
  return {
    // Exposed for the shader warm-up: draw everything once before the race.
    warm(on) {
      for (const mesh of group.children) mesh.visible = on;
    },
    stunt(name, { c, mega }, own) {
      const f = track.at(c.s);
      if (name === "launch" && mega) {
        spray(c, (own ? 120 : 34) * less, 5, 5, 0.95);
        if (!own) return;
        v.copy(f.f).multiplyScalar(c.v * 0.55);
        p.copy(track.point(c.s + 1, c.x, 1));
        front(p, f.r, f.u, 8.5, 0.9, pale.clone().multiplyScalar(2.2), true, v);
        front(p, f.r, f.u, 13, 1.25, pale, true, v.multiplyScalar(0.6));
      } else if (name === "land" && mega) {
        spray(c, (own ? 300 : 60) * less, 15, 11, 1.35);
        if (!own) return;
        p.copy(track.point(c.s + 2, c.x, 0.22));
        v.copy(f.f).multiplyScalar(c.v * 0.6);
        front(p, f.r, f.f, 15, 0.8, dust, true, v);
        cannon(c, 62, 260 * less);
        cannon(c, 108, 260 * less);
      } else if (name === "loopExit") {
        spray(c, (own ? 110 : 24) * less, 7, 4, 0.8);
      } else if (name === "trick" && own) {
        p.copy(track.point(c.s, c.x, c.air + 0.9));
        v.copy(f.f).multiplyScalar(c.v * 0.92);
        front(p, f.r, f.u, 6.5, 0.55, lamp, false, v);
      }
    },
    finish(c) {
      cannon(c, 34, 330 * less);
      cannon(c, 66, 330 * less);
    },
    update(race, models, sun, dt, reducedMotion = false) {
      clock.value += dt;
      const now = clock.value,
        me = race.player;
      foil.material.uniforms.sun.value.copy(sun);
      // Cars light the jets in front of them; one burn per pass.
      let ignited = false;
      for (const c of race.cars) {
        if (c.dead || race.t <= 0) continue;
        const s = c.s % track.length;
        for (let i = 0; i < jets.length; i++) {
          const lead = jets[i].s - s;
          if (lead < 0 || lead > jets[i].reach || now - lit.getX(i) < 1.6)
            continue;
          lit.setX(i, now);
          burning = now;
          ignited = true;
        }
      }
      if (ignited) lit.needsUpdate = true;
      fire.visible = now - burning < 1.4;
      // The two sides ignite together. Include the last pair behind the car.
      if (spill) {
        let count = 0;
        if (fire.visible)
          for (
            let i = 0;
            i < jets.length && count < spill.pairs.value.length;
            i += 2
          ) {
            const age = now - lit.getX(i),
              lead = jets[i].s - (me.s % track.length);
            if (age >= 1.35 || lead < -22 || lead > 156) continue;
            const strength = clamp(age / 0.085) * clamp((1.35 - age) / 0.62);
            const flicker =
              0.91 +
              0.1 * Math.sin(now * 22 + i) +
              0.066 * Math.sin(now * 38 - i);
            spill.pairs.value[count++].set(
              jets[i].s - track.sky.start,
              strength * flicker,
            );
          }
        spill.count.value = count;
      }

      // Short discharges below the sills leave the driving line clear.
      const pull = me.dead ? 0 : clamp((me.launcher || 0) / 0.4);
      charge.value = pull * 0.42;
      bolts.visible = pull > 0.02;
      if (bolts.visible) {
        const f = track.at(me.s);
        for (let i = 0; i < arcs; i++) {
          const side = i % 2 ? 1 : -1,
            q = i / arcs;
          const width = me.halfWidth ?? 0.95;
          const station = me.s - 1.86 + 2.7 * q;
          p.copy(
            track.point(station - 0.28, me.x + side * (width + 0.28), 0.05),
          );
          a.copy(track.point(station, me.x + side * width, 0.21));
          from.setXYZW(i, p.x, p.y, p.z, q + 0.13);
          to.setXYZ(i, a.x, a.y, a.z);
        }
        from.needsUpdate = to.needsUpdate = true;
        if (dt > 0 && rand() < dt * 60 * less) {
          const side = rand() < 0.5 ? -1 : 1;
          p.copy(track.point(me.s - 1.5, me.x + side * 0.9, 0.15));
          v.copy(f.f)
            .multiplyScalar(me.v * 0.6)
            .addScaledVector(f.r, side * 4 * rand())
            .addScaledVector(f.u, 3 * rand());
          emit(p, v, 0.5, false);
        }
      }

      if (dt > 0) {
        let seen = false;
        for (let k = 0; k < drivers; k++) {
          const c = race.cars[k],
            model = models[c?.id];
          if (!model) continue;
          const off = !!(reducedMotion || c.dead || !model.visible);
          const { shell, fade = 0 } = model.userData;
          (shell ?? model).updateWorldMatrix(true, false);
          const pace = clamp((c.v - 58) / 42);
          const goal =
            (1 - fade) *
            pace *
            (c.braking
              ? 1.32
              : 0.24 + 0.32 * clamp((c.launcher || 0) * 2 + c.thrust));
          for (const side of [0, 1]) {
            const watts = lampEmitter(model, c, side, p);
            if (
              strand(
                c.id * 2 + side,
                p,
                goal * watts,
                dt,
                off || watts <= 0.001,
              )
            )
              seen = true;
            if (c !== me) continue;
            const f = track.at(c.s);
            const load =
              clamp((c.v - 78) / 25) * 0.61 +
              (c.flight ? 0.75 : 0) +
              clamp(-f.f.y * 1.3) * 0.49;
            const humidity = [0.39, 0.54, 1, 0.88, 0.92, 0.73][track.id];
            const intact = wingEmitter(model, c, side, p);
            if (
              strand(
                drivers * 2 + side,
                p,
                min(1, load) * humidity,
                dt,
                off || !intact,
                f,
              )
            )
              seen = true;
          }
        }
        trails.visible = seen;
        if (seen) here.needsUpdate = next.needsUpdate = look.needsUpdate = true;
      }
      sparks.visible = now < sparkEnd;
      foil.visible = now < foilEnd;
      rings.visible = now < frontEnd;
      if (changed) {
        origin.needsUpdate = push.needsUpdate = tone.needsUpdate = true;
        changed = false;
      }
    },
  };
}
