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
  const probe = new T.CubeCamera(0.28, 125, target);
  probe.layers.set(2);
  probe.coordinateSystem = T.WebGLCoordinateSystem;
  probe.updateCoordinateSystem();
  const simplified = [];
  for (const object of [land.sky, ...land.chunks.map((c) => c.group)])
    object.traverse((o) => {
      if (o.userData.skipProbe) return;
      o.layers.enable(2);
      if (o.userData.lod) simplified.push(o);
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
         vec3 coatN=normal;
         #ifdef USE_CLEARCOAT
            coatN=clearcoatNormal;
         #endif
         vec3 eyeVector=normalize(vViewPosition);
         vec3 screenRay=reflect(-eyeVector,coatN);
         vec3 directionWorld=inverseTransformDirection(screenRay,viewMatrix);
         float fr=pow(1.-clamp(dot(coatN,eyeVector),0.,1.),3.);
         float level=${material === glass ? ".18+1.7*wearGlass" : ".51+2.1*damage+1.6*mud"};
         vec3 probeColor=textureLod(localMap,directionWorld,level).rgb;
         probeColor=min(vec3(4.),probeColor*(.86+.34*smoothstep(.035,.43,probeColor.g)));
         ${
           material === glass
             ? `float clarity=(1.-.32*band)*(1.-.65*cracks);
                // Soft film tint deepens toward the roof seal.
                vec3 film=mix(vec3(.63,.81,.91),vec3(.35,.57,.68),smoothstep(.69,.98,height));
                outgoingLight=mix(outgoingLight,outgoingLight*.59+probeColor*film*(.39+fr*.69)*clarity,localMix);`
             : `float coat=(.106+fr*.77+.044*rain)*(1.-damage*.78)*(1.-.91*mud);
                outgoingLight=mix(outgoingLight,outgoingLight*(.95-.56*coat)+probeColor*coat,localMix);`
         }
         #include <opaque_fragment>
       `,
          );
      };
    }
  }
  let frame = 0;
  const last = new T.Vector3();
  const restore = [];
  let nextCapture = 0;
  function capture(pos, enabled, dt = 1 / 60) {
    if (!enabled) {
      weight.value = 0;
      frame = 0;
      nextCapture = 0;
      return;
    }
    // Cap reflection work independently of refresh rate. Always populate
    // the first two complete probes immediately, including on a static grid.
    if (frame >= 12) {
      nextCapture -= dt;
      if (nextCapture > 1e-5) return;
      nextCapture = Math.max(0, nextCapture + 1 / 36);
    }
    // Refresh slowly at a standstill. Keep moving foliage and clouds in the glass.
    if (frame >= 12 && pos.distanceToSquared(last) < 0.0016 && ++idle % 5 !== 0)
      return;
    last.copy(pos);
    probe.position.copy(pos);
    probe.updateMatrixWorld(true);
    const update = gl.shadowMap.autoUpdate;
    gl.shadowMap.autoUpdate = false;
    try {
      for (const mesh of simplified) {
        if (
          !mesh.parent.visible ||
          !mesh.visible ||
          mesh.geometry === mesh.userData.lod.far
        )
          continue;
        restore.push(mesh);
        mesh.geometry = mesh.userData.lod.far;
      }
      // One face per frame. Refresh the mip chain once after all six.
      const side = frame++ % 6;
      target.texture.mipmapsAutoUpdate = side === 5;
      gl.setRenderTarget(target, side);
      gl.render(scene, probe.children[side]);
      weight.value = Math.min(1, Math.max(0, frame - 5) * 0.17);
    } finally {
      for (const mesh of restore) mesh.geometry = mesh.userData.lod.near;
      restore.length = 0;
      gl.setRenderTarget(null);
      gl.shadowMap.autoUpdate = update;
    }
  }
  let idle = 0;
  return {
    capture,
    texture: target.texture,
    weight,
    dispose: () => target.dispose(),
  };
}
