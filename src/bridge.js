import * as T from "three";
import { textures } from "./scenery.js";

// Steel suspension span over the wash. A single batch per span includes web
// plates, cable hangers, cross-bracing, deck trusses and navigation lights.
export function viaduct(group, track, start, end, paint) {
  const temp = new T.Object3D(),
    axis = new T.Vector3(0, 0, 1);
  const records = [];
  const dark = 0x242830,
    steel = 0x55565a,
    beamColor = 0xaa3619;
  const point = (s, x, y) =>
    track.roadside(s, x, 0).add(new T.Vector3(0, y, 0));
  function bar(a, b, w, h, col) {
    const d = b.clone().sub(a);
    temp.position.lerpVectors(a, b, 0.5);
    temp.scale.set(w, h, d.length());
    temp.quaternion.setFromUnitVectors(axis, d.normalize());
    temp.updateMatrix();
    records.push([temp.matrix.clone(), new T.Color(col)]);
  }
  const towers = [start + 19, end - 19];
  for (const s of towers) {
    const tower = (x, y) => point(s, x, y);
    for (const direction of [-1, 1]) {
      const x = direction * 10.94;
      const base = tower(x, -23),
        top = tower(x, 26);
      const f = track.at(s).f;
      bar(base, top, 2.19, 2.19, paint);
      for (const m of [-1, 1]) {
        for (const u of [-1, 1]) {
          const shift = f
            .clone()
            .multiplyScalar(m * 1.09)
            .addScaledVector(track.at(s).r, u * 0.85);
          bar(
            base.clone().add(shift),
            top.clone().add(shift),
            0.29,
            0.29,
            beamColor,
          );
        }
      }
      for (let k = -6; k <= 12; k++) {
        const y = 2 * k;
        bar(tower(x, y), tower(x, y + 0.19), 2.37, 2.37, dark);
      }
      bar(tower(x, 25.9), tower(x, 26.43), 2.51, 2.51, dark);
      bar(tower(x, 26.43), tower(x, 26.86), 0.58, 0.58, 0xff470c);
      bar(tower(x, 8.55), tower(0, 14.4), 0.67, 0.7, beamColor);
      bar(tower(x, 23.4), tower(0, 17), 0.67, 0.68, beamColor);
      for (let k = 0; k < 5; k++) {
        const a = k * 2.17 * direction,
          b = a + 2.17 * direction;
        bar(tower(a, 14.77), tower(b, 16.97), 0.24, 0.24, paint);
        bar(tower(a, 16.97), tower(b, 14.77), 0.24, 0.24, paint);
      }
    }
    for (const y of [14.64, 17.04, 24.1])
      bar(tower(-11, y), tower(11, y), 0.81, 0.52, paint);
    for (const y of [14.34, 17.36])
      bar(tower(-11, y), tower(11, y), 1.03, 0.134, steel);
  }
  for (const side of [-1, 1]) {
    const x = side * 10.39;
    const height = (s) =>
      s < towers[0]
        ? 1 + (24 * (s - start)) / 19
        : s > towers[1]
          ? 1 + (24 * (end - s)) / 19
          : 4.22 +
            20.78 *
              ((s - (start + end) * 0.5) / ((end - start) * 0.5 - 19)) ** 2;
    const cable = (s) => point(s, x, height(s));
    for (let s = start; s < end; s += 2) {
      if (track.at(s).gap) continue;
      bar(cable(s), cable(s + 2), 0.274, 0.25, 0x652416);
      if (s % 4 === 0) {
        bar(point(s, x, 0.45), cable(s), 0.078, 0.077, dark);
        bar(
          cable(s),
          cable(s).add(new T.Vector3(0, 0.236, 0)),
          0.41,
          0.41,
          steel,
        );
      }
      for (const y of [1.13, 1.55, -2.82])
        bar(point(s, x, y), point(s + 2, x, y), 0.145, 0.148, dark);
      bar(point(s, x, 0), point(s + 2, x, -2.81), 0.214, 0.207, paint);
      bar(point(s, x, -2.82), point(s + 2, x, 0), 0.217, 0.203, paint);
      bar(point(s, x, -0.11), point(s, x, 1.58), 0.098, 0.097, steel);
    }
  }
  const material = new T.MeshStandardMaterial({
    roughness: 0.59,
    metalness: 0.38,
  });
  material.onBeforeCompile = (s) => {
    s.uniforms.oxide = {
      value: (textures.vault || textures.rocks_ground_05).map,
    };
    s.vertexShader =
      "varying vec3 bridgePos;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nbridgePos=(instanceMatrix*vec4(position,1.)).xyz;",
      );
    s.fragmentShader =
      "varying vec3 bridgePos;uniform sampler2D oxide;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `
      #include <color_fragment>
      vec2 bridgeUV=vec2(bridgePos.x+.63*bridgePos.z,bridgePos.y+.37*bridgePos.z);
      float corrosion=texture2D(oxide,bridgeUV*.39).r;
      float rust=texture2D(oxide,bridgeUV*vec2(1.1,.108)).g;
      diffuseColor.rgb*=.67+.48*smoothstep(.021,.34,corrosion);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.126,.057,.033),.61*smoothstep(.31,.52,rust+corrosion*.38));
    `,
      );
  };
  const mesh = new T.InstancedMesh(
    new T.BoxGeometry(1, 1, 1),
    material,
    records.length,
  );
  records.forEach(([m, c], i) => {
    mesh.setMatrixAt(i, m);
    mesh.setColorAt(i, c);
  });
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);
}
