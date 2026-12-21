import * as T from "three";

// Keep the hub in the distant wheel silhouette, even on side views.
function rollingWheel() {
  const section = [
    [0, -0.2, 0x434346],
    [0.27, -0.2, 0x353539],
    [0.31, -0.19, 0x858589],
    [0.33, -0.18, 0x202023],
    [0.41, -0.17, 0x202023],
    [0.44, -0.11, 0x202023],
  ];
  for (let i = section.length - 1; i >= 0; i--) {
    const [radius, x, color] = section[i];
    section.push([radius, -x, color]);
  }
  const geo = new T.LatheGeometry(
    section.map(([r, x]) => new T.Vector2(r, x)),
    14,
  ).rotateZ(Math.PI / 2);
  const count = geo.attributes.position.count;
  const colors = new T.BufferAttribute(new Float32Array(3 * count), 3);
  const palette = section.map(([, , rgb]) => new T.Color(rgb));
  for (let i = 0; i < count; i++) {
    const { r, g, b } = palette[i % palette.length];
    colors.setXYZ(i, r, g, b);
  }
  return geo.setAttribute("color", colors);
}

// Collapse sub-pixel bevels in body space, while retaining corner normals,
// paint and UV seams. Cluster positions are shared by all adjacent faces.
function compactPanels(geometry, cell) {
  const { skin } = geometry.attributes;
  const clusters = new Map();
  const ids = new Int32Array(skin.count);
  const positions = [];
  for (let i = 0; i < skin.count; i++) {
    const x = skin.getX(i),
      y = skin.getY(i),
      z = skin.getZ(i);
    const key =
      (Math.round(x / cell) * 1024 + Math.round(y / cell)) * 1024 +
      Math.round(z / cell);
    let id = clusters.get(key);
    if (id === undefined) {
      id = positions.length;
      positions.push([x, y, z, 1]);
      clusters.set(key, id);
    } else {
      const v = positions[id];
      v[0] += x;
      v[1] += y;
      v[2] += z;
      v[3]++;
    }
    ids[i] = id;
  }
  const keep = [];
  for (let i = 0; i < ids.length; i += 3) {
    const a = ids[i],
      b = ids[i + 1],
      c = ids[i + 2];
    if (a !== b && b !== c && c !== a) keep.push(i, i + 1, i + 2);
  }
  for (const [name, attr] of Object.entries(geometry.attributes)) {
    const n = attr.itemSize;
    const buffer = new Float32Array(keep.length * n);
    for (let i = 0; i < keep.length; i++) {
      if (name === "skin") {
        const v = positions[ids[keep[i]]];
        for (let j = 0; j < 3; j++) buffer[3 * i + j] = v[j] / v[3];
      } else {
        for (let j = 0; j < n; j++)
          buffer[n * i + j] = attr.array[n * keep[i] + j];
      }
    }
    geometry.setAttribute(name, new T.BufferAttribute(buffer, n));
  }
}

// At roughly 45 pixels across individual fasteners and panel pivots are no
// longer legible. Reuse the lit car materials, lamp state and damage uniforms
// and keep the original hierarchy for collisions and part detachment.
export function trafficBody(car, reflect = false) {
  const { shell, mats, wheels } = car.userData;
  const rims = new T.InstancedMesh(rollingWheel(), mats.tire, wheels.length);
  rims.receiveShadow = rims.castShadow = true;
  rims.visible = false;
  rims.instanceMatrix.setUsage(T.DynamicDrawUsage);
  car.add(rims);
  car.userData.updateRims = () => {
    if (!rims.visible) return;
    for (let i = 0; i < wheels.length; i++) {
      wheels[i].updateMatrix();
      rims.setMatrixAt(i, wheels[i].matrix);
    }
    rims.instanceMatrix.needsUpdate = true;
  };
  let small = false,
    skyline = false;
  const group = new T.Group();
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3();
  for (const material of [mats.paint, mats.trim, mats.glass, mats.light]) {
    const sources = [];
    let count = 0;
    shell.traverse((mesh) => {
      if (
        mesh.material !== material ||
        !mesh.geometry.attributes.skin ||
        mesh.parent.name === "muzzle" ||
        mesh.parent.name === "barrel"
      )
        return;
      const attrs = mesh.geometry.attributes;
      const keep = [];
      for (let i = 0; i < attrs.skin.count; i += 3) {
        if (material === mats.trim) {
          a.fromBufferAttribute(attrs.skin, i);
          b.fromBufferAttribute(attrs.skin, i + 1).sub(a);
          c.fromBufferAttribute(attrs.skin, i + 2).sub(a);
          if (b.cross(c).lengthSq() < 0.000004) continue;
        }
        keep.push(i);
      }
      if (keep.length) sources.push({ attrs, keep });
      count += 3 * keep.length;
    });
    if (!count) continue;
    const g = new T.BufferGeometry();
    for (const key of ["skin", "normal", "color", "uv"]) {
      const input = sources[0].attrs[key];
      if (!input) continue;
      const width = input.itemSize;
      const data = new Float32Array(count * width);
      let offset = 0;
      for (const { attrs, keep } of sources) {
        const array = attrs[key].array;
        for (const i of keep) {
          const start = i * width;
          for (let k = 0; k < 3 * width; k++) data[offset++] = array[start + k];
        }
      }
      g.setAttribute(key, new T.BufferAttribute(data, width));
    }
    compactPanels(
      g,
      material === mats.trim ? 0.057 : material === mats.light ? 0.021 : 0.043,
    );
    if (!g.attributes.skin.count) continue;
    g.setAttribute("position", g.attributes.skin);
    const mesh = new T.Mesh(g, material);
    // Beyond ~50 m a whole car is only a few dozen pixels wide.
    // Preserve brake lamps and windows, weld subpixel metal and paint
    // into a second closed silhouette using the existing body charts.
    if (material === mats.trim || material === mats.paint) {
      const far = new T.BufferGeometry();
      for (const [key, attr] of Object.entries(g.attributes))
        if (key !== "position") far.setAttribute(key, attr);
      compactPanels(far, material === mats.trim ? 0.144 : 0.106);
      far.setAttribute("position", far.attributes.skin);
      if (far.attributes.position.count) mesh.userData.lod = { near: g, far };
    }
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  // Render a nearby rival into the player's cube camera using its existing
  // low-detail panels. A dedicated unlit material cannot sample the same
  // cube map that is currently attached to the framebuffer.
  const reflection = new T.Group();
  if (reflect) {
    const paint = new T.MeshBasicMaterial({
      vertexColors: true,
      side: T.DoubleSide,
    });
    paint.onBeforeCompile = (s) => {
      s.vertexShader =
        "varying float skyFacing;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          `
        #include <begin_vertex>
        skyFacing=.53+.47*abs(normalize(mat3(modelMatrix)*normal).y);
      `,
        );
      s.fragmentShader =
        "varying float skyFacing;\n" +
        s.fragmentShader.replace(
          "#include <color_fragment>",
          `
        #include <color_fragment>
        diffuseColor.rgb*=skyFacing;
      `,
        );
    };
    for (const part of group.children) {
      const g = part.userData.lod?.far ?? part.geometry;
      const panel = new T.Mesh(g, paint);
      panel.layers.set(2);
      reflection.add(panel);
    }
    reflection.name = "reflected-rival";
    reflection.visible = false;
    car.add(reflection);
  }
  group.name = "distant-body";
  group.visible = false;
  car.add(group);
  return (distance, intact, wrecked = false) => {
    if (reflect) {
      reflection.visible = intact && !wrecked && distance < 38;
      if (reflection.visible) {
        reflection.position.copy(shell.position);
        reflection.quaternion.copy(shell.quaternion);
      }
    }
    const simplify = !wrecked && distance > (small ? 26 : 31);
    if (small !== simplify) {
      small = simplify;
      rims.visible = small;
      for (const wheel of wheels) wheel.visible = !small;
    }
    const far = intact && distance > (group.visible ? 46 : 52);
    group.visible = far;
    shell.visible = !far;
    if (far) {
      const distant = distance > (skyline ? 126 : 147);
      if (distant !== skyline) {
        skyline = distant;
        for (const mesh of group.children) {
          const lod = mesh.userData.lod;
          if (lod) mesh.geometry = skyline ? lod.far : lod.near;
        }
      }
      group.position.copy(shell.position);
      group.quaternion.copy(shell.quaternion);
    }
  };
}
