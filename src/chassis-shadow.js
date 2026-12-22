import * as T from "three";

// Build one position-only caster in sprung-body coordinates. Drop tiny
// hardware inside the panel and avoid re-drawing dozens of trim batches.
// The tyre silhouette does not need to spin with the tread.
export function casterShape(car) {
  const { shell, mats, wheels } = car.userData;
  car.updateWorldMatrix(true, true);
  const inverse = shell.matrixWorld.clone().invert();
  const transform = new T.Matrix4();

  // A depth texel spans 18 mm. Collapse sub-texel edges once in body
  // space, retaining the original surface position of the first corner.
  const positions = [],
    indices = [],
    spans = [],
    grid = new Map(),
    point = new T.Vector3();
  function append(object, geometry, matrix) {
    const p = geometry.attributes.position,
      idx = geometry.index?.array;
    const count = idx ? idx.length : p.count;
    function vertex(i) {
      point.fromBufferAttribute(p, idx ? idx[i] : i).applyMatrix4(matrix);
      const key =
        (Math.round(point.x * 58) * 2048 + Math.round(point.y * 58)) * 2048 +
        Math.round(point.z * 58);
      let id = grid.get(key);
      if (id === undefined) {
        id = positions.length / 3;
        grid.set(key, id);
        positions.push(point.x, point.y, point.z);
      }
      return id;
    }
    const start = indices.length;
    for (let i = 0; i < count; i += 3) {
      const a = vertex(i),
        b = vertex(i + 1);
      if (a === b) continue;
      const c = vertex(i + 2);
      if (a !== c && b !== c) indices.push(a, b, c);
    }
    spans.push({ object, start, end: indices.length });
  }
  // Roof weapons are attached outside the sprung shell. Include the
  // opaque fittings in the same depth pass, but never the light cards.
  car.traverse((o) => {
    if (o.isMesh && o.name === "equipment")
      append(o, o.geometry, transform.multiplyMatrices(inverse, o.matrixWorld));
  });
  shell.traverse((o) => {
    if (
      o.isMesh &&
      // A factory batch duplicates the original panels for the colour
      // pass. Only the individual panels track loss and reattachment.
      o.parent.name !== "factory-panels" &&
      (o.material === mats.paint ||
        o.material === mats.trim ||
        o.material === mats.glass)
    )
      append(o, o.geometry, transform.multiplyMatrices(inverse, o.matrixWorld));
  });
  const rubber = new T.CylinderGeometry(0.438, 0.438, 0.317, 16).rotateZ(
    Math.PI / 2,
  );
  for (const wheel of wheels) {
    wheel.updateWorldMatrix(true, false);
    append(
      wheel,
      rubber,
      transform.multiplyMatrices(inverse, wheel.matrixWorld),
    );
  }
  rubber.dispose();
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  // Panel loss and repairs change only the index list. Preserve the
  // vertex buffer and VAO, even if several parts break off in a crash.
  const original = geometry.index.array.slice();
  geometry.index.setUsage(T.DynamicDrawUsage);
  geometry.userData.syncPanels = () => {
    let count = 0;
    for (const { object, start, end } of spans) {
      let parent = object;
      while (parent && parent !== car && parent.visible) parent = parent.parent;
      if (parent !== car) continue;
      geometry.index.array.set(original.subarray(start, end), count);
      count += end - start;
    }
    geometry.setDrawRange(0, count);
    geometry.index.needsUpdate = true;
  };
  geometry.userData.syncPanels();
  return geometry;
}

function receive(material, uniforms, road) {
  const before = material.onBeforeCompile,
    key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + "-chassis-sun";
  material.onBeforeCompile = (shader, gl) => {
    before(shader, gl);
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader =
      "uniform mat4 carLight;varying vec3 carTexel;\n" +
      shader.vertexShader.replace(
        "#include <project_vertex>",
        `#include <project_vertex>
      carTexel=(carLight*(modelMatrix*vec4(transformed,1.))).xyz*.5+.5;`,
      );
    shader.fragmentShader =
      `
    uniform highp sampler2DShadow carDepth;
    uniform float carShade;
    varying vec3 carTexel;
    float chassisOcclusion(float bias){
      vec3 p=carTexel;
      if(carShade<=0. || any(greaterThan(abs(p-.5),vec3(.499))))return 0.;
      p.z-=bias;
      vec2 r=vec2(.84/384.,.36/384.);
      float lit=texture(carDepth,p+vec3(r,0.))+texture(carDepth,p-vec3(r,0.))
        +texture(carDepth,p+vec3(-r.y,r.x,0.))+texture(carDepth,p+vec3(r.y,-r.x,0.));
      return (1.-.25*lit)*carShade;
    }\n` + shader.fragmentShader;
    if (road) {
      shader.fragmentShader = shader.fragmentShader.replace(
        "vec3 eye=normalize(vViewPosition);",
        `outgoingLight*=1.-vec3(.78,.73,.64)*chassisOcclusion(.001);
         vec3 eye=normalize(vViewPosition);`,
      );
    } else {
      // Shade only the direct sun. Preserve sky reflections, headlights
      // and weapon flashes even in the shadow under the wing.
      const direct =
        "getDirectionalLightInfo( directionalLight, directLight );";
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <lights_fragment_begin>",
        T.ShaderChunk.lights_fragment_begin.replace(
          direct,
          direct +
            `
          { float carFacing=abs(dot(normalize(vNormal),directLight.direction));
          directLight.color*=1.-.91*chassisOcclusion(.00063+.00158*(1.-carFacing)); }`,
        ),
      );
    }
  };
}

// Isolate the player on tablets without a full circuit shadow pass.
// Translation along the road changes only the receiver matrix. A new
// depth pass is needed when the sun moves relative to the body.
export function chassisShadow(car, road, renderer) {
  const { shell, mats } = car.userData;
  const depth = new T.DepthTexture(384, 384, T.UnsignedShortType);
  depth.compareFunction = T.LessEqualCompare;
  depth.minFilter = depth.magFilter = T.LinearFilter;
  const target = new T.WebGLRenderTarget(384, 384, {
    format: T.RedFormat,
    depthTexture: depth,
  });
  // The warmup draw also needs a valid comparison sampler, even before
  // the first frame or while a tunnel disables direct sun.
  renderer.initRenderTarget(target);
  const scene = new T.Scene(),
    sunCamera = new T.OrthographicCamera(-3.45, 3.45, 3.45, -3.45, 0.1, 25);
  const proxy = new T.Mesh(
    casterShape(car),
    new T.MeshDepthMaterial({ side: T.DoubleSide, colorWrite: false }),
  );
  scene.add(proxy);
  const uniforms = {
    carLight: { value: new T.Matrix4() },
    carDepth: { value: depth },
    carShade: { value: 0 },
  };
  const receivers = new Set([
    mats.paint,
    mats.glass,
    mats.trim,
    mats.tire,
    road,
  ]);
  car.traverse((o) => {
    if (o.isMesh && o.name === "equipment") receivers.add(o.material);
  });
  for (const mat of receivers) receive(mat, uniforms, mat === road);
  const last = new T.Vector3(),
    dir = new T.Vector3(),
    origin = new T.Vector3(0, 0.89, 0);
  const inverse = new T.Matrix4(),
    projection = new T.Matrix4();
  let version = -1,
    weapon;
  return {
    update(gl, sun, amount, state) {
      uniforms.carShade.value = amount;
      if (!amount) return false;
      shell.updateWorldMatrix(true, false);
      inverse.copy(shell.matrixWorld).invert();
      dir.copy(sun).transformDirection(inverse);
      if (state.parts.length !== version || state.weapon !== weapon) {
        if (version !== -1 && weapon !== state.weapon) {
          proxy.geometry.dispose();
          proxy.geometry = casterShape(car);
        } else proxy.geometry.userData.syncPanels();
        version = state.parts.length;
        weapon = state.weapon;
        last.setScalar(0);
      }
      const refresh = last.distanceToSquared(dir) > 0.000115;
      if (refresh) {
        sunCamera.position.copy(origin).addScaledVector(dir, 9);
        sunCamera.lookAt(origin);
        sunCamera.updateMatrixWorld(true);
        projection.multiplyMatrices(
          sunCamera.projectionMatrix,
          sunCamera.matrixWorldInverse,
        );
        const previous = gl.getRenderTarget();
        try {
          gl.setRenderTarget(target);
          gl.render(scene, sunCamera);
          last.copy(dir);
        } finally {
          gl.setRenderTarget(previous);
        }
      }
      uniforms.carLight.value.multiplyMatrices(projection, inverse);
      return refresh;
    },
    dispose() {
      proxy.geometry.dispose();
      proxy.material.dispose();
      target.dispose();
    },
  };
}
