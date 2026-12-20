import * as T from "three";

// Static batches often span both sides of a bend. Keep one draw, but only
// upload a new prefix when the visible set actually changes. The immutable
// source also keeps instance colours paired with their transforms.
export function staticBatch(mesh) {
  const matrix = new T.Matrix4(),
    sphere = new T.Sphere();
  const geometry = mesh.userData.lod?.near || mesh.geometry;
  if (!geometry.boundingSphere) geometry.computeBoundingSphere();
  const count = mesh.count,
    bounds = [];
  const indices = Uint32Array.from({ length: count }, (_, i) => i);
  const matrices = mesh.instanceMatrix.array.slice(),
    colors = mesh.instanceColor?.array.slice();
  mesh.updateWorldMatrix(true, false);
  // Keep the complete bounds even if the first view sees no instances.
  mesh.computeBoundingSphere();
  for (let i = 0; i < count; i++) {
    mesh.getMatrixAt(i, matrix);
    sphere
      .copy(geometry.boundingSphere)
      .applyMatrix4(matrix)
      .applyMatrix4(mesh.matrixWorld);
    sphere.radius += 2; // animation and subpixel camera movement
    bounds.push(sphere.clone());
  }
  return (frustum, eye, keep) => {
    let written = 0,
      first = count,
      last = -1;
    for (let i = 0; i < count; i++) {
      const bound = bounds[i];
      if (
        !frustum.intersectsSphere(bound) &&
        (!keep ||
          bound.center.distanceToSquared(eye) > (keep + bound.radius) ** 2)
      )
        continue;
      if (indices[written] !== i) {
        indices[written] = i;
        first = Math.min(first, written);
        last = written;
        for (let k = 0; k < 16; k++)
          mesh.instanceMatrix.array[16 * written + k] = matrices[16 * i + k];
        if (colors)
          for (let k = 0; k < 3; k++)
            mesh.instanceColor.array[3 * written + k] = colors[3 * i + k];
      }
      written++;
    }
    if (last >= first) {
      upload(mesh.instanceMatrix, first, last);
      if (colors) upload(mesh.instanceColor, first, last);
    }
    mesh.count = written;
    if (mesh.userData.caster) mesh.userData.caster.count = written;
  };
}

// Off-screen updates may be queued until a later render. A full upload
// replaces all pending ranges if the batch was hidden for several frames.
function upload(attribute, first, last) {
  const width = attribute.itemSize;
  if (attribute.updateRanges.length >= 4) {
    attribute.clearUpdateRanges();
    attribute.addUpdateRange(0, attribute.array.length);
  } else attribute.addUpdateRange(first * width, (last - first + 1) * width);
  attribute.needsUpdate = true;
}

// Range vertices compress only depth, so the four side planes remain
// exact. The ordinary near and far planes do not apply to this pass.
export function inSkyline(box, planes) {
  for (let i = 0; i < 4; i++) {
    const { normal: n, constant } = planes[i];
    const extent =
      n.x * (n.x >= 0 ? box.max.x : box.min.x) +
      n.y * (n.y >= 0 ? box.max.y : box.min.y) +
      n.z * (n.z >= 0 ? box.max.z : box.min.z);
    if (extent + constant < 0) return false;
  }
  return true;
}
export function landscapeVisibility(scene) {
  const horizon = [];
  const batches = [],
    matrix = new T.Matrix4(),
    frustum = new T.Frustum();
  scene.traverse((mesh) => {
    if (mesh.userData.rangeCells) horizon.push(mesh);
    if (
      mesh.isInstancedMesh &&
      ["district", "outcrop", "evergreen", "timber", "fern"].includes(mesh.name)
    ) {
      batches.push([mesh, staticBatch(mesh)]);
    }
  });
  return (camera, shadows, probe) => {
    matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(matrix);
    for (const patch of horizon) {
      // Affect only the main camera. All wedges stay in the cube probe.
      let visible = false;
      for (const box of patch.userData.rangeCells)
        if (inSkyline(box, frustum.planes)) {
          visible = true;
          break;
        }
      if (visible) patch.layers.enable(0);
      else patch.layers.disable(0);
    }
    for (const [mesh, update] of batches) {
      if (!mesh.parent.visible || !mesh.visible) continue;
      // The probe sees all six directions. Keep local casters behind the
      // camera too, including those whose shadow crosses the road.
      const keep =
        probe && mesh.layers.isEnabled(2)
          ? 143
          : shadows && mesh.name !== "district"
            ? 103
            : 0;
      update(frustum, camera.position, keep);
    }
  };
}
