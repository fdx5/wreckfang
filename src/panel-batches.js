import * as T from "three";

// Adjacent triangles from the coachbuilder often share two corners. Weld
// only exact matches, including normal, baked colour and livery coordinates.
// A short look-back avoids a per-vertex string key or per-car hash table.
function indexCorners(geometry, count, compact) {
  const attrs = Object.values(geometry.attributes);
  const order = new Uint32Array(count);
  const x = geometry.attributes.skin.array;
  let used = 0;
  for (let i = 0; i < count; i++) {
    let index = used;
    match: for (let j = used - 1; j >= Math.max(0, used - 8); j--) {
      if (x[3 * i] !== x[3 * j]) continue;
      for (const { array, itemSize } of attrs) {
        for (let k = 0; k < itemSize; k++)
          if (array[i * itemSize + k] !== array[j * itemSize + k])
            continue match;
      }
      index = j;
      break;
    }
    if (index === used) {
      for (const { array, itemSize } of attrs) {
        for (let k = 0; k < itemSize; k++)
          array[used * itemSize + k] = array[i * itemSize + k];
      }
      used++;
    }
    order[i] = index;
  }
  for (const [name, attr] of Object.entries(geometry.attributes)) {
    // Mobile keeps the same seams, position and UV precision. Store the
    // unit normals in signed normalized shorts after exact welding.
    if (compact && name === "normal") {
      const packed = new Int16Array(used * attr.itemSize);
      for (let i = 0; i < packed.length; i++)
        packed[i] = Math.round(T.MathUtils.clamp(attr.array[i], -1, 1) * 32767);
      geometry.setAttribute(
        name,
        new T.BufferAttribute(packed, attr.itemSize, true),
      );
      continue;
    }
    geometry.setAttribute(
      name,
      new T.BufferAttribute(
        attr.array.slice(0, used * attr.itemSize),
        attr.itemSize,
      ),
    );
  }
  return used < 65535 ? new Uint16Array(order) : order;
}

// Factory skin is the original position in sprung-body space. Use it for
// both attributes while a panel is straight. Keep the physical meshes for
// ray tests, dents and thrown debris, including their original local pivots.
export function batchPanels(car, compact = false) {
  const { shell, parts } = car.userData;
  const groups = new Map();
  for (const part of Object.values(parts)) {
    for (const mesh of part.children) {
      if (
        !mesh.isMesh ||
        !mesh.geometry.attributes.skin ||
        (mesh.geometry.index && !mesh.geometry.attributes.motor) ||
        part.scale.x !== 1 ||
        part.scale.y !== 1 ||
        part.scale.z !== 1
      )
        continue;
      const key = mesh.material;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(mesh);
    }
  }
  const batches = new T.Group();
  batches.name = "factory-panels";
  shell.add(batches);
  const updates = [];
  for (const [material, meshes] of groups) {
    if (meshes.length < 2) continue;
    const indexed = !!meshes[0].geometry.index;
    if (meshes.some((m) => !!m.geometry.index !== indexed)) continue;
    let count = 0,
      corners = 0;
    const spans = meshes.map((mesh) => {
      const start = corners,
        vertex = count;
      const position = mesh.geometry.attributes.position;
      count += position.count;
      corners += mesh.geometry.index?.count ?? position.count;
      return {
        mesh,
        vertex,
        start,
        end: corners,
        mask: mesh.layers.mask,
        position,
        version: position.version,
        joined: null,
      };
    });
    const geometry = new T.BufferGeometry();
    for (const [name, attr] of Object.entries(meshes[0].geometry.attributes)) {
      if (name === "position") continue;
      const data = new attr.array.constructor(count * attr.itemSize);
      for (const { mesh, vertex } of spans)
        data.set(mesh.geometry.attributes[name].array, vertex * attr.itemSize);
      geometry.setAttribute(
        name,
        new T.BufferAttribute(data, attr.itemSize, attr.normalized),
      );
    }
    // The imported panels already share corners. Offset their indices,
    // keeping packed chart UVs and baked occlusion in the source format.
    let order;
    if (indexed) {
      order =
        count < 65535 ? new Uint16Array(corners) : new Uint32Array(corners);
      for (const { mesh, vertex, start } of spans) {
        const src = mesh.geometry.index.array;
        for (let i = 0; i < src.length; i++) order[start + i] = vertex + src[i];
      }
    } else order = indexCorners(geometry, count, compact);
    geometry.setAttribute("position", geometry.attributes.skin);
    const indices = order.slice();
    geometry.setIndex(
      new T.BufferAttribute(indices, 1).setUsage(T.DynamicDrawUsage),
    );
    const merged = new T.Mesh(geometry, material);
    merged.userData.impactProxy = false;
    merged.castShadow = meshes[0].castShadow;
    merged.receiveShadow = meshes[0].receiveShadow;
    batches.add(merged);
    updates.push((reset) => {
      let changed = false;
      for (const span of spans) {
        const { mesh, position } = span;
        const panel = mesh.parent;
        if (reset) span.version = position.version;
        const joined =
          panel.visible &&
          mesh.visible &&
          panel.quaternion.w === 1 &&
          position.version === span.version;
        if (joined === span.joined) continue;
        span.joined = joined;
        // Ghosting the source by layer leaves it visible to impactPoint.
        mesh.layers.mask = joined ? 0 : span.mask;
        changed = true;
      }
      if (!changed) return;
      let n = 0;
      for (const { joined, start, end } of spans) {
        if (!joined) continue;
        indices.set(order.subarray(start, end), n);
        n += end - start;
      }
      geometry.setDrawRange(0, n);
      geometry.index.needsUpdate = true;
      merged.visible = n > 0;
    });
  }
  return (reset = false) => {
    for (const update of updates) update(reset);
  };
}
