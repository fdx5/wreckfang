import { horizonAO } from "./horizon-ao.js";
import * as T from "three";
import { screenDoor } from "./motion.js";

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
export function temporalResolve(input) {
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
    currentFrame: { value: input.texture },
    previousFrame: { value: null },
    depthMap: { value: input.depthTexture },
    sliceAxis: { value: new T.Vector2() },
    texel: { value: new T.Vector2() },
    invProjection: { value: new T.Matrix4() },
    previousClip: { value: new T.Matrix4() },
    carSpace: { value: new T.Matrix4() },
    previousCar: { value: new T.Matrix4() },
    validHistory: { value: false },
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
     ${horizonAO}
     vec3 compress(vec3 c){return c/(1.+dot(c,vec3(.25,.5,.25)));}
     void main(){
       float d=texture2D(depthMap,v).r;
       vec4 view=invProjection*vec4(2.*v-1.,2.*d-1.,1.);
       vec3 p=view.xyz/view.w;
       vec3 raw=max(vec3(0.),texture2D(currentFrame,v).rgb);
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
       vec3 shade=occlusion(p,raw);
       raw*=shade;
       gl_FragColor=vec4(raw,-p.z);
       if(!validHistory)return;
       vec4 prior=previousClip*vec4(p,1.);
       // Reproject the player's sprung shell, including roll and pitch.
       // Reject the exposed road below the car and the surrounding air.
       vec3 body=(carSpace*vec4(p,1.)).xyz;
       bool car=all(lessThan(abs(body-vec3(0.,1.19,0.)),vec3(1.33,1.14,3.19)));
       if(car) prior=previousCar*vec4(body,1.);
       vec2 old=.5+.5*prior.xy/max(prior.w,.001);
       if(prior.w<.15||any(greaterThan(abs(old-.5),vec2(.4999))))return;
       vec4 history=textureLod(previousFrame,old,0.);
       float gap=abs(history.a-prior.w);
       float motion=length((old-v)/texel);
       float trust=1.-smoothstep(.03+prior.w*.009,.09+prior.w*.039,gap);
       // At stationary silhouettes, changing depth is also the subpixel
       // coverage signal. Do not discard the entire AA history there.
       trust=max(trust,.82*(1.-smoothstep(.09,.69,motion)));
       if(trust<.001)return;
       vec2 x=vec2(texel.x,0.),y=vec2(0.,texel.y);
       vec3 a=compress(shade*textureLod(currentFrame,v+x,0.).rgb);
       vec3 b=compress(shade*textureLod(currentFrame,v-x,0.).rgb);
       vec3 c=compress(shade*textureLod(currentFrame,v+y,0.).rgb);
       vec3 e=compress(shade*textureLod(currentFrame,v-y,0.).rgb);
       vec3 now=compress(raw), past=compress(history.rgb);
       vec3 lo=min(now,min(min(a,b),min(c,e))),hi=max(now,max(max(a,b),max(c,e)));
       // Clip in compressed linear light. Newly exposed surfaces and
       // moving lamps must replace history rather than dragging trails.
       // Allow a sliver of fractional coverage on thin rails, lamp
       // strips and leaf tips. Keep the original tight clip in motion.
       float stable=trust*(1.-smoothstep(.5,3.5,motion));
       vec3 extent=(.5+.046*stable)*(hi-lo)+.0015;
       vec3 mid=.5*(lo+hi);
       vec3 ratio=abs((past-mid)/extent);
       float clip=max(1.,max(max(ratio.r,ratio.g),ratio.b));
       past=mid+(past-mid)/clip;
       float keep=mix(.79+.051*stable,.36,smoothstep(1.,21.,motion));
       keep*=trust*mix(1.,.28,smoothstep(1.5,4.,clip));
       vec3 mixed=mix(now,past,keep);
       gl_FragColor.rgb=max(vec3(0.),mixed/max(.001,1.-dot(mixed,vec3(.25,.5,.25))));
     }`,
  });
  scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  let frame = 0,
    lastWorld = null;
  function render(gl, world, camera, quad, car, dt) {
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
      gl.render(world, camera);
      uniforms.validHistory.value = continuous;
      uniforms.previousFrame.value = buffers[1 - (frame & 1)].texture;
      // Accumulate around the unjittered pixel centre, including when
      // the camera is still. Only the scene raster uses the offset.
      uniforms.invProjection.value.copy(inverse);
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
      camera.projectionMatrix.copy(projection);
      camera.projectionMatrixInverse.copy(inverse);
    }
  }
  render.reset = () => {
    lastWorld = null;
  };
  return render;
}
