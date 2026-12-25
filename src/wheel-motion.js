import * as T from "three";

// The HDR target reserves alpha > 1 for rolling hardware. Ordinary trim
// defaults to zero and the stationary caliper keeps its own material.
export function markWheels({ wheels, mats }) {
  for (const [index, wheel] of wheels.entries()) {
    for (const { geometry, material } of wheel.children) {
      if (material !== mats.trim && material !== mats.tire) continue;
      geometry.setAttribute(
        "hubIndex",
        new T.Uint8BufferAttribute(
          new Uint8Array(geometry.attributes.position.count).fill(index + 1),
          1,
        ),
      );
    }
  }
  for (const m of [mats.trim, mats.tire]) {
    const before = m.onBeforeCompile,
      key = m.customProgramCacheKey();
    m.defaultAttributeValues = { hubIndex: [0] };
    m.customProgramCacheKey = () => key + "-hub";
    m.onBeforeCompile = (s, gl) => {
      before.call(m, s, gl);
      s.vertexShader =
        "attribute float hubIndex; varying float hub;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\n hub=hubIndex;",
        );
      s.fragmentShader =
        "varying float hub;\n" +
        s.fragmentShader.replace(
          "#include <opaque_fragment>",
          "#include <opaque_fragment>\n if(hub>.5)gl_FragColor.a=1.+hub;",
        );
    };
  }
}

// Matrices include steering, suspension and the fitted radius. They belong
// to this renderer, so a cut or car change cannot inherit another hub.
export function wheelHistory() {
  const matrices = () => Array.from({ length: 6 }, () => new T.Matrix4());
  const last = matrices(),
    space = matrices(),
    clip = matrices(),
    current = matrices();
  const angles = new Float32Array(6);
  const known = new Int32Array(6).fill(-1);
  return {
    uniforms: {
      hubSpace: { value: space },
      hubClip: { value: clip },
      hubNow: { value: current },
      sweepAngle: { value: angles },
    },
    update(car, camera, prior, continuous, dt) {
      const wheels = car.userData.wheels;
      for (let i = 0; i < 6; i++) {
        const w = wheels?.[i];
        angles[i] = 0;
        if (!w) {
          known[i] = -1;
          continue;
        }
        space[i].copy(w.matrixWorld).invert().multiply(camera.matrixWorld);
        current[i]
          .multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
          .multiply(w.matrixWorld);
        if (continuous && known[i] === w.id) {
          clip[i].multiplyMatrices(prior, last[i]);
          // Exposure never spans more than the simulated frame.
          angles[i] = Math.min(
            1.52,
            Math.abs(w.userData.rollRate || 0) * Math.min(0.009, dt),
          );
        } else clip[i].copy(current[i]);
        last[i].copy(w.matrixWorld);
        known[i] = w.id;
      }
    },
  };
}

export const wheelShader = `
  uniform mat4 hubSpace[6],hubClip[6],hubNow[6];
  uniform float sweepAngle[6];
  // Integrate an arc in the actual wheel plane. Reject samples where the
  // ray encounters bodywork, the fixed brake, another wheel or the road.
  vec3 rollingExposure(vec3 color,vec3 point,int wheel,float tag){
    float arc=sweepAngle[wheel];
    if(arc<.012)return color;
    vec4 local=hubSpace[wheel]*vec4(point,1.);
    float travel=arc*length(local.yz)/max(.00001,-point.z*texel.y*2.*invProjection[1].y);
    if(travel<.7)return color;
    float total=1.;
    vec3 light=color;
    int count=travel<4.?2:travel<12.?4:8;
    float stepAngle=arc/float(count+1);
    float a=sin(stepAngle),b=cos(stepAngle);
    mat2 turn=mat2(b,a,-a,b);
    vec2 left=local.yz,right=left;
    for(int j=0;j<count/2;j++){
      left=turn*left;
      right=right*turn;
      for(int side=0;side<2;side++){
        vec4 clip=hubNow[wheel]*vec4(local.x,side==0?left:right,1.);
        vec2 uv=.5+.5*clip.xy/max(.001,clip.w);
        if(any(greaterThan(abs(uv-.5),vec2(.5))))continue;
        vec4 sampleColor=textureLod(currentFrame,uv,0.);
        float w=1.-smoothstep(.04,.31,abs(sampleColor.a-tag));
        light+=sampleColor.rgb*w;
        total+=w;
      }
    }
    return mix(color,light/total,smoothstep(.7,2.,travel));
  }
`;
