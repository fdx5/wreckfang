import * as T from "three";
import sunrise from "./sunrise.webp";
import harbor from "./harbor.webp";

// Long luminaires reflect in the clear coat without occluding the orbit camera.
export const panelLayer = 4;
function lightBank(scene) {
  const plane = new T.PlaneGeometry();
  // Photographers light a car with large diffusers: one overhead bank whose
  // edge runs along the roof and bonnet, and a tall screen on either side.
  for (const [x, y, z, w, h, color, flux] of [
    [0, 6.2, 0.4, 3.1, 8.6, 0xf2f6ff, 3.7],
    [6.6, 2.2, -1.6, 7.5, 1.5, 0xdcebff, 2.3],
    [-6.6, 2, 0.8, 7.5, 1.3, 0xffe6cd, 2.1],
    [0.8, 2.3, -7.4, 4.6, 1.1, 0xe6f0ff, 2.2],
    [-0.8, 2.3, 7.4, 4.6, 1.1, 0xffeadb, 2.1],
  ]) {
    const screen = new T.Mesh(
      plane,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          glow: { value: new T.Color(color).multiplyScalar(flux) },
        },
        vertexShader:
          "varying vec2 at;void main(){at=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        // Light falls off from the tubes in the middle to a defined frame.
        fragmentShader:
          "varying vec2 at;uniform vec3 glow;void main(){vec2 a=abs(at);vec2 frame=1.-smoothstep(vec2(.9),vec2(1.),a);gl_FragColor=vec4(glow*(1.-.45*dot(at,at)*.5),frame.x*frame.y);}",
      }),
    );
    screen.position.set(x, y, z);
    screen.scale.set(w, h, 1);
    if (!x) screen.rotation.x = Math.PI / 2;
    else screen.lookAt(0, 1, z);
    if (Math.abs(z) > 7) screen.lookAt(0, 1, 0);
    screen.layers.set(panelLayer);
    scene.add(screen);
  }
  for (const [x, y, z, w, h, color, flux] of [
    [3.6, 3.1, -0.75, 6, 0.29, 0xc7e5ff, 9],
    [3.6, 3.63, -0.75, 6, 0.062, 0xdaebff, 6],
    [-4, 2.36, 1, 5, 0.25, 0xffc387, 8],
    [-2, 4.9, -3, 4.2, 0.62, 0xbfdfff, 6],
    [0.5, 3.4, 4, 3.9, 0.19, 0xffe5cc, 7],
  ]) {
    const mat = new T.MeshBasicMaterial({ color });
    mat.color.multiplyScalar(flux);
    const panel = new T.Mesh(plane, mat);
    panel.position.set(x, y, z);
    panel.scale.set(w, h, 1);
    panel.lookAt(0, 0.8, 0);
    panel.layers.set(panelLayer);
    scene.add(panel);
  }
}

export function terrace(scene, sun, bay, ready) {
  const night = bay === 2;
  scene.background = new T.Color(night ? 0x06132e : 0xefab88);
  sun.position.set(night ? 5 : -8, night ? 6 : 4, 6);
  sun.color.set(night ? 0xb1dfff : 0xffbd77);
  sun.intensity = night ? 2.3 : 4.25;
  const fill = new T.DirectionalLight(
    night ? 0xffab72 : 0xff7736,
    night ? 2.85 : 2.8,
  );
  fill.position.set(-6, 2, -3);
  const key = new T.DirectionalLight(
    night ? 0x80ccff : 0xe0f1ff,
    night ? 2.3 : 1.95,
  );
  key.position.set(3, 5, -6);
  scene.add(fill, key);
  // Wrap the open side of the deck and mirror the return behind the camera.
  // Extra vertical UV range keeps the sky continuous on tall phone screens.
  const wall = new T.CylinderGeometry(
    25,
    25,
    96,
    96,
    32,
    true,
    night ? 0.78 : 1.59,
  );
  const uv = wall.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const height = (uv.getY(i) - 0.5) * 96;
    const v = 0.296 + (height * (night ? 2.64 : 2.98)) / 64;
    // Ease the upper sky into the zenith without stretching the top row of
    // texels into vertical streaks on portrait displays.
    const skyV = v < 0.71 ? v : 1 - 0.29 * Math.exp(-((v - 0.71) / 0.29));
    uv.setXY(i, (1 - uv.getX(i)) * 2, skyV);
  }
  const sky = new T.Mesh(
    wall,
    new T.MeshBasicMaterial({ side: T.BackSide, color: scene.background }),
  );
  lightBank(scene);
  if (night) {
    sky.material.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
      #ifdef USE_MAP
      vec3 skyline = textureLod(map,vMapUv,2.05).rgb;
      float luma=dot(skyline,vec3(.21,.72,.07));
      diffuseColor.rgb*=mix(skyline,vec3(luma),.28)*vec3(.75,.81,.9);
      #endif
      `,
      );
    };
  }
  scene.add(sky);
  const map = new T.TextureLoader().load(
    night ? harbor : sunrise,
    () => {
      if (!ready.active()) {
        map.dispose();
        return;
      }
      sky.material.map = map;
      sky.material.color.setScalar(night ? 1.04 : 1.12);
      sky.material.needsUpdate = true;
      ready.capture();
    },
    undefined,
    () => {
      if (ready.active()) ready.fallback();
    },
  );
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = T.MirroredRepeatWrapping;
  map.anisotropy = 4;

  // Low guard cables, runway markers and broken paint around the parking pad.
  const bars = [[], []];
  function bar(a, r, y, w, h, d, col, lit = false, turn = 0) {
    const b = new T.Object3D();
    b.position.set(r * Math.sin(a), y, r * Math.cos(a));
    b.rotation.y = a + turn;
    b.scale.set(w, h, d);
    b.updateMatrix();
    bars[+lit].push([b.matrix, new T.Color(col).multiplyScalar(lit ? 3 : 1)]);
  }
  const signal = night ? 0x27bfff : 0xff7d27;
  for (let i = 0; i < 48; i++) {
    const a = (i * Math.PI) / 24;
    bar(a, 12, 0.102, 1.59, 0.204, 0.32, 0x232637);
    bar(
      a,
      11.83,
      0.095,
      1.42,
      0.026,
      0.02,
      i % 4 === 0 ? 0xff5637 : signal,
      true,
    );
    if (i % 2 === 0) {
      bar(a, 12, 0.43, 0.092, 0.84, 0.112, 0x20252d);
      bar(a, 12, 0.85, 0.109, 0.042, 0.135, signal, true);
    }
    for (const y of [0.43, 0.742]) bar(a, 12, y, 1.58, 0.023, 0.025, 0x515961);
    if (night) continue;
    if (i % 12 < 4) bar(a, 3.89, 0.009, 0.45, 0.007, 0.064, 0xffbc59);
    if (i % 12 === 6)
      for (let j = -3; j <= 3; j++)
        bar(a + j * 0.038, 6, 0.009, 0.094, 0.008, 0.48, 0xc68538, false, 0.42);
  }
  for (const [lit, list] of bars.entries()) {
    const batch = new T.InstancedMesh(
      new T.BoxGeometry(),
      lit
        ? new T.MeshBasicMaterial()
        : new T.MeshStandardMaterial({ metalness: 0.48, roughness: 0.47 }),
      list.length,
    );
    list.forEach(([m, c], i) => {
      batch.setMatrixAt(i, m);
      batch.setColorAt(i, c);
    });
    scene.add(batch);
  }
}
