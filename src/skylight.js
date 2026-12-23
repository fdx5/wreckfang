import * as T from "three";

// Capture the static circuit before the cars are added or chunks culled.
// The overhead map stores height in metres (-48 .. 143.25), so its filtered
// mip levels measure how much higher the surroundings are than the surface.
export function bakeSkylight(gl, scene, sun, compact = false) {
  const size = compact ? 512 : 1024;
  const center = new T.Vector3(298, 20, -123);
  const height = new T.WebGLRenderTarget(size, size, {
    format: compact ? T.RedFormat : T.RGBAFormat,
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
  function proxy(source) {
    const map = source.map;
    const mask = source.alphaTest && map;
    const key = compact ? mask || null : source;
    if (!materials.has(key)) {
      materials.set(
        key,
        new T.ShaderMaterial({
          side: T.DoubleSide,
          uniforms: {
            leaves: { value: map },
            tint: { value: source.color ?? new T.Color(0.24, 0.24, 0.24) },
          },
          vertexColors: !compact && !!source.vertexColors,
          defines: {
            ...(mask ? { CUTOUT: 1 } : {}),
            ...(!compact && map ? { PIGMENT: 1 } : {}),
          },
          vertexShader: `
          varying float altitude;
          varying vec2 chart;
          varying vec3 pigment;
          uniform vec3 tint;
          void main(){
            vec4 p=vec4(position,1.);
            pigment=tint;
            #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
              pigment*=color.rgb;
            #endif
            #ifdef USE_INSTANCING_COLOR
              pigment*=instanceColor;
            #endif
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
          varying vec3 pigment;
          void main(){
            vec3 albedo=pigment;
            #if defined(PIGMENT) || defined(CUTOUT)
              vec4 sampleColor=texture2D(leaves,chart);
              albedo*=sampleColor.rgb;
            #endif
            #ifdef CUTOUT
              if(sampleColor.a<.28)discard;
            #endif
            gl_FragColor=vec4(altitude,sqrt(clamp(albedo,.012,.69)));
          }`,
        }),
      );
    }
    return materials.get(key);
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
      o.material = proxy(m);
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
      capture: height,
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
