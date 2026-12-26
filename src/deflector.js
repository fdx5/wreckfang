import * as T from "three";

// Store impacts in unit-sphere coordinates. The direction is measured
// at the physics origin, even when the last draw is a frame behind.
export function deflector(geometry, sun) {
  const events = Array.from({ length: 3 }, () => new T.Vector4(0, 0, 0, -10));
  const uniforms = {
    ink: { value: new T.Color(0x42caff) },
    now: { value: 0 },
    sourceDir: { value: sun },
    jammer: { value: 0 },
    hit: { value: events },
    charge: { value: 1 },
    activation: { value: -10 },
  };
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms,
    vertexShader: `
    varying vec3 eye,face,local;
    void main(){
      vec4 point=modelViewMatrix*vec4(position,1.);
      eye=-point.xyz;
      face=normalMatrix*normal;
      local=position;
      gl_Position=projectionMatrix*point;
    }`,
    fragmentShader: `
    varying vec3 eye,face,local;
    uniform vec3 ink,sourceDir;
    uniform float now,jammer,charge,activation;
    uniform vec4 hit[3];

    // Hexagons in a wrapped chart. Damp the pole and minified cells
    // before they can alias into bright streaks on a distant car.
    float cells(vec3 p){
      vec2 stride=vec2(1.73205,1.);
      float angle=atan(p.x,p.z+1.e-6);
      vec2 uv=vec2(angle*(8.66025/3.14159265),p.y*3.9);
      vec2 a=mod(uv,stride)-.5*stride;
      vec2 b=mod(uv+.5*stride,stride)-.5*stride;
      vec2 q=abs(dot(a,a)<dot(b,b)?a:b);
      float d=.5-max(dot(q,vec2(.866025,.5)),q.y);
      float aa=clamp(length(fwidth(uv)),.014,.54);
      return (1.-smoothstep(.0,.018+aa*.45,d))*(.031/(.031+.51*aa))
        *(1.-smoothstep(.72,.98,abs(p.y)))*(1.-smoothstep(.21,.51,aa));
    }
    void main(){
      vec3 p=normalize(local);
      vec3 n=normalize(face);
      vec3 v=normalize(eye);
      vec3 light=mat3(viewMatrix)*sourceDir;
      float ndv=clamp(dot(n,v),0.,1.);
      float edge=1.-ndv;
      float fresnel=pow(edge,3.7);
      float glint=pow(max(0.,dot(reflect(-v,n),light)),50.);
      float grid=cells(p);
      float wave=0.,spark=0.,spread=0.;
      float aa=min(.16,length(fwidth(p)));
      for(int j=0;j<3;j++){
        float age=(now-hit[j].w)/.26;
        if(age>=0.&&age<1.){
          float distanceToHit=length(p-hit[j].xyz);
          float d=distanceToHit-age*(2.34-.71*age);
          float width=.029+.083*age+aa;
          float front=1.-smoothstep(.0,width,abs(d));
          float wake=1.-smoothstep(.0,width*1.36,abs(d+.133));
          float fade=(1.-age)*(1.-age*.36);
          wave+=(front+.32*wake)*fade;
          spark+=exp(-7.7*distanceToHit-5.*age);
          spread+=fade*(1.-smoothstep(.0,.33+age,distanceToHit));
        }
      }
      float sweep=(now-activation)*6.5;
      float engage=(sweep>=0.&&sweep<2.4)?1.-smoothstep(.0,.18,abs(p.y+1.15-sweep)):0.;
      float flutter=.5+.5*sin(18.*now+6.*p.y);
      float arc=jammer*(.1+.39*flutter)*(1.-smoothstep(.03,.14,abs(p.y-.7*sin(7.*now+2.*p.x))));
      float intensity=.008+.034*edge+.43*fresnel+.056*grid+.079*glint;
      intensity*=.64+.36*charge;
      intensity+=jammer*(.019+.033*flutter)+.21*engage+arc;
      intensity+=.52*wave+.15*spread+grid*(1.57*wave+.93*spread+.33*engage+.092*jammer);
      vec3 pale=mix(ink,vec3(.66,.94,1.),.24*fresnel);
      vec3 energy=pale*intensity+vec3(.38,.76,1.)*min(1.,spark*2.1+.16*wave);
      float alpha=clamp(max(max(energy.r,energy.g),energy.b),.001,1.);
      gl_FragColor=vec4(energy/alpha,alpha);
      #include <colorspace_fragment>
    }`,
  });
  const bubble = new T.Mesh(geometry, mat);
  bubble.name = "deflector";
  bubble.position.y = 0.87;
  bubble.scale.set(1.58, 1.53, 3.05);
  const local = new T.Vector3(),
    inverse = new T.Quaternion();
  let cursor = 0;
  function block(origin, impact, time) {
    if (!impact || !bubble.parent) return;
    bubble.parent.getWorldQuaternion(inverse).invert();
    local
      .subVectors(impact, origin)
      .applyQuaternion(inverse)
      .sub(bubble.position)
      .divide(bubble.scale);
    if (!Number.isFinite(local.lengthSq()) || local.lengthSq() < 1e-8) return;
    local.normalize();
    events[cursor].set(local.x, local.y, local.z, time);
    cursor = (cursor + 1) % events.length;
  }
  function reset() {
    for (const point of events) point.w = -10;
    uniforms.activation.value = -10;
  }
  function update(c, time, hidden) {
    bubble.visible = !c.dead && !hidden && !!(c.shield || c.deflect || c.jam);
    if (c.dead) {
      reset();
      return;
    }
    if (!bubble.visible) return;
    uniforms.now.value = time;
    uniforms.jammer.value = c.jam ? 1 : 0;
    uniforms.ink.value.set(c.jam ? 0xbe73ff : 0x36c8ff);
    uniforms.charge.value = c.jam ? 1 : Math.min(1, c.shield / 62);
  }
  function arm(time) {
    reset();
    uniforms.activation.value = time;
  }
  return { bubble, block, arm, update };
}

// The wave is a thin sheet parallel to the road at the moment of
// release. A narrow front and a wider tail fade independently.
export function pulseRing(geometry) {
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    uniforms: { hue: { value: new T.Color() }, life: { value: 0 } },
    vertexShader: `
      varying vec2 point;
      void main(){
        point=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 point;
      uniform float life;
      uniform vec3 hue;
      void main(){
        float radius=length(point);
        float aa=min(.09,fwidth(radius));
        float front=1.-smoothstep(.004,.018+aa,abs(radius-.956));
        float afterglow=1.-smoothstep(.0,.115,abs(radius-.87));
        float flux=.81+.19*cos(dot(point,vec2(37.,42.))+life*12.);
        float a=life*(.92*front*.019/(.019+aa*.52)+.17*afterglow)*flux;
        gl_FragColor=vec4(mix(hue,vec3(1.),front*.41),a);
        #include <colorspace_fragment>
      }`,
  });
  material.forceSinglePass = true;
  const ring = new T.Mesh(geometry, material);
  ring.name = "supply-pulse";
  return ring;
}
