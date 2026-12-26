import { horizonAO } from "./horizon-ao.js";
import * as T from "three";
import { grain } from "./crisp.js";
import { screenDoor } from "./motion.js";
import { wheelHistory, wheelShader } from "./wheel-motion.js";

// Eight centred subpixel locations. Store linear colour and view distance
// together, leaving the current road-water mask on the original surface.
const offsets = [
  [1, -3],
  [-1, 3],
  [5, 1],
  [-3, -5],
  [-5, 5],
  [-7, -1],
  [3, 7],
  [7, -7],
];
// Share the same rigid-body reprojection between TAA and the shutter.
// First reject a sphere in view space. The chassis box then excludes
// ground between the tyres, even on the banked suspended circuit.
// Reserve room for all seven competitors and the four nearest road vehicles.
// The shader budget stays fixed even with eighteen cars on the ground route.
const movingSlots = 11;
export const rivalShader = `
  uniform int movingCount;
  uniform vec3 movingCentre[${movingSlots}];
  uniform vec4 movingExtent[${movingSlots}];
  uniform vec3 movingMin,movingMax;
  uniform mat4 movingSpace[${movingSlots}],movingClip[${movingSlots}];
  vec4 reprojectCars(vec3 view,vec4 background){
    if(movingCount==0 || any(lessThan(view,movingMin)) || any(greaterThan(view,movingMax)))return background;
    for(int i=0;i<${movingSlots};i++){
      if(i>=movingCount)break;
      vec3 delta=view-movingCentre[i];
      vec4 box=movingExtent[i];
      if(dot(delta,delta)>box.w)continue;
      vec4 p=movingSpace[i]*vec4(view,1.);
      if(all(lessThan(abs(p.xyz-vec3(0.,box.y+.08,0.)),box.xyz)))
        return movingClip[i]*p;
    }
    return background;
  }
`;

export function rivalHistory() {
  const slots = (create) => Array.from({ length: movingSlots }, create);
  const centres = slots(() => new T.Vector3());
  const extents = slots(() => new T.Vector4());
  const spaces = slots(() => new T.Matrix4()),
    clips = slots(() => new T.Matrix4());
  const count = { value: 0 };
  const lower = new T.Vector3(),
    upper = new T.Vector3();
  const point = new T.Vector3(),
    centre = new T.Vector3();
  const history = new WeakMap();
  const nearby = [];
  let frame = 0;
  function track(model, camera, previous, continuous, c) {
    const pose = (model.userData.shell || model).matrixWorld;
    let record = history.get(model);
    if (!record) {
      record = { last: new T.Matrix4(), frame: -1 };
      history.set(model, record);
    }
    if (continuous && record.frame === frame - 1 && count.value < movingSlots) {
      const width = c ? c.halfWidth + 0.12 : 1.28;
      const height = c ? c.height * 0.5 : 1.14;
      const length = c ? c.halfLength + 0.09 : 2.95;
      const radius = c ? Math.hypot(width, height, length) : 3.5;
      const gap = point
        .setFromMatrixPosition(pose)
        .distanceToSquared(centre.setFromMatrixPosition(record.last));
      centre
        .set(0, height + 0.08, 0)
        .applyMatrix4(pose)
        .applyMatrix4(camera.matrixWorldInverse);
      // Reject respawns. The same pose drives both passes, even when a
      // nearer car replaces a bus in the compact uniform arrays.
      if (gap < 144 && centre.z < radius && centre.z > -109) {
        const j = count.value++;
        centres[j].copy(centre);
        extents[j].set(width, height, length, radius * radius);
        lower.min(point.copy(centre).addScalar(-radius));
        upper.max(point.copy(centre).addScalar(radius));
        spaces[j].copy(pose).invert().multiply(camera.matrixWorld);
        clips[j].multiplyMatrices(previous, record.last);
      }
    }
    record.frame = frame;
    record.last.copy(pose);
  }
  return {
    uniforms: {
      movingCount: count,
      movingMin: { value: lower },
      movingMax: { value: upper },
      movingCentre: { value: centres },
      movingExtent: { value: extents },
      movingSpace: { value: spaces },
      movingClip: { value: clips },
    },
    update(models, camera, previous, continuous, fleet) {
      frame++;
      count.value = 0;
      lower.setScalar(1e6);
      upper.setScalar(-1e6);
      for (let i = 1; i < (models?.length ?? 0); i++) {
        const model = models[i];
        if (model?.visible && !(model.userData.fade > 0.25))
          track(model, camera, previous, continuous);
      }
      if (!fleet) return;
      nearby.length = 0;
      for (const vehicle of fleet) {
        const { root, car } = vehicle;
        if (!root.visible || car.material.opacity < 0.75) continue;
        point
          .setFromMatrixPosition(car.matrixWorld)
          .applyMatrix4(camera.matrixWorldInverse);
        if (point.z > 7 || point.z < -109) continue;
        // Insertion by depth for the small visible subset. Keep histories
        // for the overflow too so crossing the limit never swaps identities.
        let i = nearby.length;
        while (i && nearby[i - 1].depth > -point.z) {
          nearby[i] = nearby[i - 1];
          i--;
        }
        vehicle.depth = -point.z;
        nearby[i] = vehicle;
      }
      for (const { car, c } of nearby)
        track(car, camera, previous, continuous, c);
      nearby.length = 0;
    },
  };
}

export function temporalResolve(input, rivals = rivalHistory()) {
  const hubs = wheelHistory();
  const buffers = Array.from(
    { length: 2 },
    () =>
      new T.WebGLRenderTarget(1, 1, {
        type: T.HalfFloatType,
        depthBuffer: false,
        minFilter: T.LinearFilter,
        magFilter: T.LinearFilter,
      }),
  );
  const previous = new T.Matrix4(),
    lastModel = new T.Matrix4(),
    lastCamera = new T.Matrix4();
  const projection = new T.Matrix4(),
    inverse = new T.Matrix4();
  const position = new T.Vector3(),
    lastPosition = new T.Vector3();
  const scene = new T.Scene();
  const uniforms = {
    ...rivals.uniforms,
    ...hubs.uniforms,
    currentFrame: { value: input.texture },
    previousFrame: { value: null },
    depthMap: { value: input.depthTexture },
    sliceAxis: { value: new T.Vector2() },
    sunView: { value: new T.Vector4() },
    texel: { value: new T.Vector2() },
    invProjection: { value: new T.Matrix4() },
    previousClip: { value: new T.Matrix4() },
    carSpace: { value: new T.Matrix4() },
    previousCar: { value: new T.Matrix4() },
    validHistory: { value: false },
    jitter: { value: new T.Vector2() },
    screenDoor,
  };
  const mat = new T.ShaderMaterial({
    uniforms,
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
     varying vec2 v;
     uniform vec2 texel;
     uniform mat4 invProjection,previousClip,carSpace,previousCar;
     uniform bool validHistory;
     uniform float screenDoor;
     uniform sampler2D currentFrame,previousFrame,depthMap;
     ${wheelShader}
     ${horizonAO}
     ${rivalShader}
     uniform vec2 jitter;
     // Luminance-weighted YCoCg. The clip box follows edges in brightness
     // rather than the red, green and blue axes, so it stays tight.
     vec3 pack(vec3 c){c/=1.+dot(c,vec3(.25,.5,.25));return vec3(dot(c,vec3(.25,.5,.25)),.5*(c.r-c.b),dot(c,vec3(-.25,.5,-.25)));}
     vec3 unpack(vec3 c){float t=c.x-c.z;vec3 rgb=max(vec3(0.),vec3(t+c.y,c.x+c.z,t-c.y));return rgb/max(.001,1.-dot(rgb,vec3(.25,.5,.25)));}
     // Bicubic history. Bilinear reads blur a moving road a little more on
     // every frame until only sharpening halos are left.
     vec3 cubicHistory(vec2 uv){
       vec2 q=uv/texel-.5,f=fract(q),tc=(floor(q)+.5)*texel;
       vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f);
       vec2 w=w1+w2,mid=tc+w2/w*texel,lo=tc-texel,hi=tc+2.*texel;
       vec4 sum=vec4(textureLod(previousFrame,vec2(mid.x,lo.y),0.).rgb,1.)*(w.x*w0.y)
         +vec4(textureLod(previousFrame,vec2(lo.x,mid.y),0.).rgb,1.)*(w0.x*w.y)
         +vec4(textureLod(previousFrame,mid,0.).rgb,1.)*(w.x*w.y)
         +vec4(textureLod(previousFrame,vec2(hi.x,mid.y),0.).rgb,1.)*(w3.x*w.y)
         +vec4(textureLod(previousFrame,vec2(mid.x,hi.y),0.).rgb,1.)*(w.x*w3.y);
       return max(vec3(0.),sum.rgb/sum.a);
     }
     vec3 viewPoint(vec2 uv,float d){vec4 q=invProjection*vec4(2.*uv-1.,2.*d-1.,1.);return q.xyz/q.w;}
     void main(){
       float d=texture2D(depthMap,v).r;
       vec3 p=viewPoint(v,d);
       vec4 sampleNow=texture2D(currentFrame,v);
       vec3 raw=max(vec3(0.),sampleNow.rgb);
       int wheel=int(round(sampleNow.a))-2;
       bool rotating=wheel>=0 && wheel<6 && abs(sampleNow.a-round(sampleNow.a))<.05;
       if(rotating)raw=rollingExposure(raw,p,wheel,sampleNow.a);
       if(screenDoor>.5&&-p.z<14.){
         // Only pixels whose neighbourhood alternates between the near car
         // and the scene behind it belong to the mask.
         vec3 sum=vec3(0.);
         float total=0.,holes=0.;
         for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
           vec2 q=v+texel*vec2(i,j);
           float z=texture2D(depthMap,q).r;
           holes+=step(.06*(1.-d),abs(z-d));
           float w=exp(-.3*float(i*i+j*j));
           sum+=w*min(texture2D(currentFrame,q).rgb,vec3(8.));total+=w;
         }
         raw=mix(raw,sum/total,smoothstep(.5,3.,holes));
       }
       // The horizon plane and velocity dilation use the same cross.
       vec4 depths=vec4(textureLod(depthMap,v+vec2(texel.x,0.),0.).r,
                        textureLod(depthMap,v-vec2(texel.x,0.),0.).r,
                        textureLod(depthMap,v+vec2(0.,texel.y),0.).r,
                        textureLod(depthMap,v-vec2(0.,texel.y),0.).r);
       vec3 bounce;
       vec3 shade=occlusion(p,raw,depths,bounce);
       gl_FragColor=vec4(raw*shade+bounce,-p.z);
       if(!validHistory)return;
       // Read the neighbourhood once: colour bounds, the nearest surface and
       // the reconstruction of this frame around the unjittered centre.
       vec3 mean=vec3(0.),square=vec3(0.),lo=vec3(9.),hi=vec3(-9.),now=vec3(0.);
       float total=0.,nearest=d;
       vec2 lead=vec2(0.);
       for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
         vec2 o=vec2(i,j);
         vec3 c=i==0&&j==0?raw:max(vec3(0.),textureLod(currentFrame,v+o*texel,0.).rgb);
         c=pack(c*shade+bounce);
         mean+=c;square+=c*c;lo=min(lo,c);hi=max(hi,c);
         vec2 r=o+jitter;
         float w=exp(-2.29*dot(r,r));
         now+=c*w;total+=w;
         float z=i==0?(j==0?d:(j==1?depths.z:depths.w)):j==0?(i==1?depths.x:depths.y):textureLod(depthMap,v+o*texel,0.).r;
         if(z<nearest){nearest=z;lead=o;}
       }
       now/=total;
       // Only the centre sample has had its shutter integrated. Unfiltered
       // neighbours otherwise stamp sharp spokes back onto fast wheels.
       float shutter=0.;
       if(rotating){
         shutter=smoothstep(.035,.26,sweepAngle[wheel]);
         now=mix(now,pack(raw*shade+bounce),.91*shutter);
       }
       // Edges travel with the surface in front, not the scenery behind it.
       vec2 at=v+lead*texel;
       vec3 front=viewPoint(at,nearest);
       vec4 prior=previousClip*vec4(front,1.);
       // Reproject the player's sprung shell, including roll and pitch.
       // Reject the exposed road below the car and the surrounding air.
       vec3 body=(carSpace*vec4(front,1.)).xyz;
       bool car=all(lessThan(abs(body-vec3(0.,1.19,0.)),vec3(1.33,1.14,3.19)));
       if(rotating){
         prior=hubClip[wheel]*(hubSpace[wheel]*vec4(p,1.));
         at=v;
       }
       else if(car) prior=previousCar*vec4(body,1.);
       else prior=reprojectCars(front,prior);
       gl_FragColor=vec4(max(vec3(0.),unpack(now)),-front.z);
       vec2 travel=.5+.5*prior.xy/max(prior.w,.001)-at;
       vec2 old=v+travel;
       if(prior.w<.15||any(greaterThan(abs(old-.5),vec2(.4999))))return;
       float motion=length(travel/texel);
       // The stored distance is dilated as well. A surface that was hidden
       // reads nearer in the last frame than its own reprojection.
       float gap=prior.w-textureLod(previousFrame,old,0.).a;
       float trust=1.-smoothstep(.12+prior.w*.03,.5+prior.w*.12,gap);
       trust=max(trust,.9*(1.-smoothstep(.09,.69,motion)));
       if(trust<.001)return;
       vec3 past=pack(cubicHistory(old));
       mean/=9.;
       vec3 spread=sqrt(max(vec3(0.),square/9.-mean*mean));
       float still=1.-smoothstep(.4,4.,motion);
       // Clip to the variance of the neighbourhood, within its true range.
       // A still view may keep all of that range for thin rails and twigs.
       vec3 extent=min(spread*mix(1.15,2.6,still),max(hi-mean,mean-lo))+.0015+.012*still;
       vec3 ratio=abs((past-mean)/extent);
       float clip=max(1.,max(max(ratio.x,ratio.y),ratio.z));
       past=mean+(past-mean)/clip;
       float keep=mix(.875,.94,still)*trust*mix(1.,.72,smoothstep(1.5,6.,clip));
       keep*=1.-.66*shutter;
       gl_FragColor.rgb=max(vec3(0.),unpack(mix(now,past,keep)));
     }`,
  });
  scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  let frame = 0,
    lastWorld = null;
  function render(
    gl,
    world,
    camera,
    quad,
    car,
    dt,
    models,
    sun,
    energy = 0,
    fleet,
  ) {
    const { width, height } = input;
    if (width !== buffers[0].width || height !== buffers[0].height) {
      for (const target of buffers) target.setSize(width, height);
      uniforms.texel.value.set(1 / width, 1 / height);
      lastWorld = null;
    }
    position.setFromMatrixPosition(camera.matrixWorld);
    const continuous =
      lastWorld === world.id &&
      dt > 0 &&
      dt < 0.1 &&
      camera.matrixWorld.elements[8] * lastCamera.elements[8] +
        camera.matrixWorld.elements[9] * lastCamera.elements[9] +
        camera.matrixWorld.elements[10] * lastCamera.elements[10] >
        0.91 &&
      position.distanceToSquared(lastPosition) < 81;
    const phase = dt > 0 ? frame % 8 : 0;
    const [jx, jy] = offsets[phase];
    // The raster moves by minus half this clip-space offset, in pixels.
    uniforms.jitter.value.set(jx, jy).multiplyScalar(dt > 0 ? 1 / 16 : 0);
    const angle = (Math.PI / 16) * (((phase * 3) % 8) + 0.5);
    uniforms.sliceAxis.value.set(Math.cos(angle), Math.sin(angle));
    projection.copy(camera.projectionMatrix);
    inverse.copy(camera.projectionMatrixInverse);
    try {
      if (dt > 0) {
        camera.projectionMatrix.elements[8] += jx / (width * 8);
        camera.projectionMatrix.elements[9] += jy / (height * 8);
        camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      }
      gl.setRenderTarget(input);
      grain.value = dt > 0 ? 1 + (frame % 64) : 0;
      gl.render(world, camera);
      grain.value = 0;
      uniforms.validHistory.value = continuous;
      rivals.update(models, camera, previous, continuous, fleet);
      hubs.update(car, camera, previous, continuous, dt);
      uniforms.previousFrame.value = buffers[1 - (frame & 1)].texture;
      // Accumulate around the unjittered pixel centre, including when
      // the camera is still. Only the scene raster uses the offset.
      uniforms.invProjection.value.copy(inverse);
      const light = uniforms.sunView.value;
      if (sun)
        light
          .set(sun.x, sun.y, sun.z, 0)
          .applyMatrix4(camera.matrixWorldInverse)
          .normalize();
      light.w = sun ? Math.min(1, Math.max(0, energy * 0.29)) : 0;
      uniforms.previousClip.value.multiplyMatrices(
        previous,
        camera.matrixWorld,
      );
      uniforms.previousCar.value.multiplyMatrices(previous, lastModel);
      const body = car.userData.shell || car;
      uniforms.carSpace.value
        .copy(body.matrixWorld)
        .invert()
        .multiply(camera.matrixWorld);
      const output = buffers[frame & 1];
      gl.setRenderTarget(output);
      gl.render(scene, quad);
      screenDoor.value = 0;
      previous.multiplyMatrices(projection, camera.matrixWorldInverse);
      lastCamera.copy(camera.matrixWorld);
      lastPosition.copy(position);
      lastModel.copy(body.matrixWorld);
      lastWorld = world.id;
      frame++;
      return output.texture;
    } finally {
      grain.value = 0;
      camera.projectionMatrix.copy(projection);
      camera.projectionMatrixInverse.copy(inverse);
    }
  }
  render.reset = () => {
    lastWorld = null;
  };
  return render;
}
