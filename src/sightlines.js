import * as T from "three";

// Static batches often span both sides of a bend. Keep one draw, but only
// upload a new prefix when the visible set actually changes. The immutable
// source also keeps instance colours paired with their transforms.
export function staticBatch(mesh) {
  const matrix = new T.Matrix4(),
    sphere = new T.Sphere();
  const geometry = mesh.userData.lod?.near || mesh.geometry;
  if (!geometry.boundingSphere) geometry.computeBoundingSphere();
  if (!geometry.boundingBox) geometry.computeBoundingBox();
  const boxes = [],
    count = mesh.count,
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
    // Non-uniformly scaled cliffs and long factory walls have very loose
    // spheres. Bound all eight corners once, including both mesh levels.
    boxes.push(
      geometry.boundingBox
        .clone()
        .applyMatrix4(matrix)
        .applyMatrix4(mesh.matrixWorld)
        .expandByScalar(2),
    );
  }
  return (frustum, eye, keep, capture) => {
    let written = 0,
      first = count,
      last = -1;
    for (let i = 0; i < count; i++) {
      const bound = bounds[i];
      if (
        !frustum.intersectsBox(boxes[i]) &&
        !capture?.intersectsBox(boxes[i]) &&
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
      (mesh.name.startsWith("site-") ||
        [
          "district",
          "outcrop",
          "evergreen",
          "timber",
          "fern",
          "grass",
        ].includes(mesh.name))
    ) {
      batches.push([mesh, staticBatch(mesh)]);
    }
  });
  const face = new T.Frustum();
  return (camera, shadows, probe) => {
    // At most one cube face is captured this frame. Use the union of
    // the two frusta so both passes share one instance buffer upload.
    const capture = probe?.isCamera
      ? face.setFromProjectionMatrix(
          matrix.multiplyMatrices(
            probe.projectionMatrix,
            probe.matrixWorldInverse,
          ),
        )
      : null;
    matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(matrix);
    for (const patch of horizon) {
      // Trim hidden rings without splitting the batch or uploading indices.
      // A reflection face and the main camera share the contiguous range.
      const { rangeCells, bandStarts } = patch.userData;
      let first = rangeCells.length,
        last = -1,
        visible = false,
        reflected = false;
      for (let i = 0; i < rangeCells.length; i++) {
        const main = inSkyline(rangeCells[i], frustum.planes);
        const cube =
          probe === true ||
          (capture && inSkyline(rangeCells[i], capture.planes));
        if (!main && !cube) continue;
        if (main) visible = true;
        if (cube) reflected = true;
        first = Math.min(i, first);
        last = i;
      }
      if (visible) patch.layers.enable(0);
      else patch.layers.disable(0);
      if (reflected) patch.layers.enable(2);
      else if (capture) patch.layers.disable(2);
      if (bandStarts && last >= 0)
        patch.geometry.setDrawRange(
          bandStarts[first],
          bandStarts[last + 1] - bandStarts[first],
        );
    }
    for (const [mesh, update] of batches) {
      if (!mesh.parent.visible || !mesh.visible) continue;
      // Keep nearby off-camera sun casters, even between captures.
      const keep =
        probe === true && mesh.layers.isEnabled(2)
          ? 143
          : shadows && mesh.name !== "district"
            ? 103
            : 0;
      update(
        frustum,
        camera.position,
        keep,
        mesh.layers.isEnabled(2) ? capture : null,
      );
    }
  };
}
