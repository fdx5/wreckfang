import * as T from "three";

// Capture the static circuit before the cars are added or chunks culled.
// The overhead map stores height in metres (-48 .. 143.25), so its filtered
// mip levels measure how much higher the surroundings are than the surface.
export function bakeSkylight(gl, scene, sun, compact = false) {
  const size = compact ? 512 : 1024;
  const center = new T.Vector3(298, 20, -123);
  const height = new T.WebGLRenderTarget(size, size, {
    format: T.RedFormat,
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  });
  const depth = new T.DepthTexture(size * 3, size * 1.5, T.UnsignedShortType);
  depth.compareFunction = T.LessEqualCompare;
  depth.minFilter = depth.magFilter = T.LinearFilter;
  const shadow = new T.WebGLRenderTarget(size * 3, size * 1.5, {
    format: T.RedFormat,
    depthTexture: depth,
  });
  const plan = new T.OrthographicCamera(-512, 512, 512, -512, 1, 320);
  plan.up.set(0, 0, -1);
  plan.position.copy(center).add(new T.Vector3(0, 200, 0));
  plan.lookAt(center);
  const light = new T.OrthographicCamera(-576, 576, 312, -312, 1, 1600);
  light.position.copy(center).addScaledVector(sun, 800);
  light.lookAt(center);
  const originals = [];
  const materials = new Map();
  function proxy(map) {
    if (!materials.has(map)) {
      materials.set(
        map,
        new T.ShaderMaterial({
          side: T.DoubleSide,
          uniforms: { leaves: { value: map } },
          defines: map ? { CUTOUT: 1 } : {},
          vertexShader: `
          varying float altitude;
          varying vec2 chart;
          void main(){
            vec4 p=vec4(position,1.);
            #ifdef USE_INSTANCING
              p=instanceMatrix*p;
            #endif
            p=modelMatrix*p;
            altitude=(p.y+48.)/191.25;
            chart=uv;
            gl_Position=projectionMatrix*viewMatrix*p;
          }`,
          fragmentShader: `
          uniform sampler2D leaves;
          varying float altitude;
          varying vec2 chart;
          void main(){
            #ifdef CUTOUT
              if(texture2D(leaves,chart).a<.28)discard;
            #endif
            gl_FragColor=vec4(altitude,0.,0.,1.);
          }`,
        }),
      );
    }
    return materials.get(map);
  }
  const oldTarget = gl.getRenderTarget();
  const updates = gl.shadowMap.autoUpdate;
  const clear = gl.getClearColor(new T.Color());
  const alpha = gl.getClearAlpha();
  const dispose = () => {
    shadow.dispose();
    height.dispose();
  };
  try {
    scene.traverseVisible((o) => {
      if (!o.material) return;
      const m = o.material;
      originals.push([o, m, o.geometry]);
      if (
        !o.isMesh ||
        o.userData.movingScenery ||
        m.isShaderMaterial ||
        m.transparent ||
        o.name === "grass" ||
        o.name === "fern" ||
        o.name === "loose-gravel"
      ) {
        o.visible = false;
        return;
      }
      o.material = proxy(m.alphaTest ? m.map : null);
      if (o.userData.lod) o.geometry = o.userData.lod.far;
    });
    gl.shadowMap.autoUpdate = false;
    gl.setClearColor(0, 1);
    gl.setRenderTarget(height);
    gl.render(scene, plan);
    gl.setRenderTarget(shadow);
    gl.render(scene, light);
    return {
      height: height.texture,
      shadow: depth,
      matrix: new T.Matrix4().multiplyMatrices(
        light.projectionMatrix,
        light.matrixWorldInverse,
      ),
      dispose,
    };
  } catch (e) {
    dispose();
    throw e;
  } finally {
    gl.setRenderTarget(oldTarget);
    gl.setClearColor(clear, alpha);
    gl.shadowMap.autoUpdate = updates;
    for (const [o, material, geometry] of originals) {
      o.visible = true;
      o.material = material;
      o.geometry = geometry;
    }
    for (const m of materials.values()) m.dispose();
  }
}
