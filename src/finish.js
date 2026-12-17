import * as T from "three";

// Radial velocity streaks stay near the edges so the sight picture remains crisp.
export function finishPass(gl) {
  const target = new T.WebGLRenderTarget(1, 1, { samples: 2 });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mat = new T.ShaderMaterial({
    uniforms: {
      screen: { value: target.texture },
      rush: { value: 0 },
      damage: { value: 0 },
      stepUV: { value: new T.Vector2() },
    },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `varying vec2 v;
 uniform sampler2D screen;uniform float rush,damage;uniform vec2 stepUV;
 void main(){
 vec2 d=v-vec2(.5,.57);
 float radius=length(d);
 float power=smoothstep(.23,.69,radius);
 vec3 col=texture2D(screen,v).rgb;
 vec3 sum=vec3(0.);
 for(int i=1;i<=6;i++){
 vec3 tap=texture2D(screen,v-d*(power*rush*.008*float(i))).rgb;
 sum+=tap;
 }
 col=mix(col,sum/6.,min(.85,power*rush*2.));
 vec3 glare=vec3(0.);
 for(int i=0;i<6;i++){
 float a=float(i)*1.0472;
 vec2 u=vec2(cos(a),sin(a))*stepUV;
 glare+=max(vec3(0.),texture2D(screen,v+u*6.).rgb-.68);
 glare+=max(vec3(0.),texture2D(screen,v+u*14.).rgb-.7)*.5;
 }
 col+=glare*.078;
 col*=1.-.36*power;
 col+=vec3(.53,.023,.006)*damage*power;
 col=clamp(col*1.068-.007,0.,1.);
 col=mix(col,col*vec3(.93,1.06,1.21),1.-smoothstep(.0,.18,dot(col,vec3(.333))));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`,
  });
  scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  return (world, cam, rush, damage, enabled) => {
    if (!enabled) {
      gl.render(world, cam);
      return;
    }
    const { width, height } = gl.domElement;
    if (width !== target.width || height !== target.height) {
      target.setSize(width, height);
      mat.uniforms.stepUV.value.set(1 / width, 1 / height);
    }
    mat.uniforms.rush.value = rush;
    mat.uniforms.damage.value = damage;
    gl.setRenderTarget(target);
    gl.render(world, cam);
    gl.setRenderTarget(null);
    gl.render(scene, camera);
  };
}

export function tyreMarks(scene, track) {
  const max = 1250,
    points = new Float32Array(max * 18);
  const geo = new T.BufferGeometry();
  const attr = new T.BufferAttribute(points, 3).setUsage(T.DynamicDrawUsage);
  geo.setAttribute("position", attr);
  const mesh = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({
      color: 0x160f0e,
      transparent: true,
      opacity: 0.39,
      depthWrite: false,
      side: T.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    }),
  );
  mesh.frustumCulled = false;
  scene.add(mesh);
  const prev = Array(16).fill(null);
  let i = 0;
  return (c) => {
    for (const side of [-1, 1]) {
      const index = c.id * 2 + (side === 1 ? 1 : 0);
      if ((!c.drift && !(c.braking && c.v > 30)) || c.dead) {
        prev[index] = null;
        continue;
      }
      const x = c.x + side * 0.9 - c.yaw * 1.42;
      const ends = [
        track.point(c.s - 1.47, x - 0.134, 0.035),
        track.point(c.s - 1.47, x + 0.134, 0.035),
      ];
      const last = prev[index];
      if (last && last[0].distanceToSquared(ends[0]) < 14) {
        let n = 18 * i;
        for (const p of [
          last[0],
          last[1],
          ends[0],
          ends[0],
          last[1],
          ends[1],
        ]) {
          p.toArray(points, n);
          n += 3;
        }
        i = (i + 1) % max;
        attr.needsUpdate = true;
      }
      prev[index] = ends;
    }
  };
}
