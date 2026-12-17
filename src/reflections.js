import * as T from "three";

// Local specular reflection, separate from the prefiltered HDR light used for
// diffuse illumination. Only track geometry is in layer 2. No car reflects
// itself or samples the render target currently being written.
export function trackProbe(gl, scene, land, models) {
  const target = new T.WebGLCubeRenderTarget(256, {
    type: gl.extensions.has("EXT_color_buffer_float")
      ? T.HalfFloatType
      : T.UnsignedByteType,
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  });
  const probe = new T.CubeCamera(0.28, 165, target);
  probe.layers.set(2);
  probe.coordinateSystem = T.WebGLCoordinateSystem;
  probe.updateCoordinateSystem();
  for (const object of [land.sky, ...land.chunks.map((c) => c.group)])
    object.traverse((o) => {
      if (!o.userData.skipProbe) o.layers.enable(2);
    });
  scene.traverse((o) => {
    if (o.isLight) o.layers.enable(2);
  });
  const weight = { value: 0 };
  for (const model of models) {
    const { paint, glass } = model.userData.mats;
    for (const material of [paint, glass]) {
      const original = material.onBeforeCompile,
        key = material.customProgramCacheKey();
      material.customProgramCacheKey = () =>
        key + (material === glass ? "-glass" : "-body") + "-local";
      material.onBeforeCompile = (shader, renderer) => {
        original(shader, renderer);
        shader.uniforms.localMap = { value: target.texture };
        shader.uniforms.localMix = weight;
        shader.fragmentShader =
          "uniform samplerCube localMap;uniform float localMix;\n" +
          shader.fragmentShader.replace(
            "#include <opaque_fragment>",
            `
         vec3 screenRay=reflect(-normalize(vViewPosition),normal);
         vec3 directionWorld=inverseTransformDirection(screenRay,viewMatrix);
         float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
         vec3 probeColor=textureLod(localMap,directionWorld,${material === glass ? "0.56" : "1.01"}).rgb;
         ${
           material === glass
             ? "outgoingLight=mix(outgoingLight,outgoingLight*.44+probeColor*(.31+fr*.67)*(1.-.35*band),localMix);"
             : "outgoingLight=mix(outgoingLight,outgoingLight*(.93-.48*fr)+probeColor*(.056+fr*.64)*(1.-damage*.68)*(1.-.73*mud),localMix);"
         }
         #include <opaque_fragment>
       `,
          );
      };
    }
  }
  let frame = 0;
  function capture(pos, enabled) {
    if (!enabled) {
      weight.value = 0;
      return;
    }
    probe.position.copy(pos);
    probe.updateMatrixWorld(true);
    const update = gl.shadowMap.autoUpdate;
    gl.shadowMap.autoUpdate = false;
    try {
      // One face per frame. Refresh the mip chain once after all six.
      const side = frame++ % 6;
      target.texture.mipmapsAutoUpdate = side === 5;
      gl.setRenderTarget(target, side);
      gl.render(scene, probe.children[side]);
      weight.value = Math.min(1, Math.max(0, frame - 5) * 0.17);
    } finally {
      gl.setRenderTarget(null);
      gl.shadowMap.autoUpdate = update;
    }
  }
  return { capture, dispose: () => target.dispose() };
}
