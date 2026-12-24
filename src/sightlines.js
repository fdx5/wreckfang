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
  // Reuse the fixed world bounds for LOD. The chunk centre alone
  // cannot tell whether a cliff is beside the car or across a valley.
  if (mesh.name === "outcrop") mesh.userData.rockBounds = boxes;
  // Pack the camera first, then off-camera casters, then mirror-only
  // instances. A low-poly shadow child shares this same matrix buffer.
  const tail = new Uint32Array(count);
  // A pass with no exclusive instances can still have a long prefix
  // of unrelated geometry. Trim the end in-place. The camera keeps its
  // original order and rotating a probe does not repack visible trees.
  function prefix(volume, end) {
    while (end && !volume.intersectsBox(boxes[indices[end - 1]])) end--;
    return end;
  }
  let visible = count,
    casters = count;
  mesh.onBeforeShadow = () => {
    mesh.count = casters;
  };
  mesh.onAfterShadow = () => {
    mesh.count = visible;
  };
  return (frustum, eye, keep, capture, light) => {
    let written = 0,
      first = count,
      last = -1;
    function append(i) {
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
    let shadowEnd = 0,
      mirrorStart = count;
    for (let i = 0; i < count; i++) {
      const bound = bounds[i];
      if (
        frustum.intersectsBox(boxes[i]) ||
        (keep &&
          bound.center.distanceToSquared(eye) <= (keep + bound.radius) ** 2)
      )
        append(i);
      else if (light?.intersectsBox(boxes[i])) tail[shadowEnd++] = i;
      else if (capture?.intersectsBox(boxes[i])) tail[--mirrorStart] = i;
    }
    visible = written;
    for (let j = 0; j < shadowEnd; j++) append(tail[j]);
    casters = light && !shadowEnd ? prefix(light, written) : written;
    for (let j = count - 1; j >= mirrorStart; j--) append(tail[j]);
    if (last >= first) {
      upload(mesh.instanceMatrix, first, last);
      if (colors) upload(mesh.instanceColor, first, last);
    }
    mesh.count = capture
      ? mirrorStart === count
        ? prefix(capture, written)
        : written
      : visible;
    if (mesh.userData.caster) mesh.userData.caster.count = casters;
    return visible;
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
// These indexed strips are built in world coordinates along the track.
// Trim both ends against the camera and the active reflection face. A
// draw range is enough: no index upload and no extra renderer submissions.
export function stripVisibility(geometry) {
  const index = geometry.index.array,
    pos = geometry.attributes.position;
  const stride = 3 * 128,
    boxes = [],
    point = new T.Vector3();
  for (let start = 0; start < index.length; start += stride) {
    const box = new T.Box3();
    const stop = Math.min(start + stride, index.length);
    for (let j = start; j < stop; j++)
      box.expandByPoint(point.fromBufferAttribute(pos, index[j]));
    boxes.push(box.expandByScalar(0.15));
  }
  return (frustum, capture, keepAll) => {
    if (keepAll) {
      geometry.setDrawRange(0, index.length);
      return;
    }
    let a = 0,
      b = boxes.length;
    while (
      a < b &&
      !frustum.intersectsBox(boxes[a]) &&
      !capture?.intersectsBox(boxes[a])
    )
      a++;
    while (
      b > a &&
      !frustum.intersectsBox(boxes[b - 1]) &&
      !capture?.intersectsBox(boxes[b - 1])
    )
      b--;
    const start = Math.min(index.length, a * stride);
    geometry.setDrawRange(start, Math.min(b * stride, index.length) - start);
  };
}
// Stones are laid out in reverse road order and never cast shadows or
// enter reflections. Bound a few metres at once, not every pebble.
function gravelVisibility(mesh) {
  const stride = 32,
    count = mesh.count;
  const boxes = [],
    point = new T.Vector3(),
    matrix = new T.Matrix4();
  mesh.updateWorldMatrix(true, false);
  mesh.computeBoundingSphere();
  for (let i = 0; i < count; i += stride) {
    const box = new T.Box3();
    let radius = 0;
    for (let j = i; j < Math.min(i + stride, count); j++) {
      mesh.getMatrixAt(j, matrix);
      point.setFromMatrixPosition(matrix);
      box.expandByPoint(point);
      radius = Math.max(radius, matrix.getMaxScaleOnAxis());
    }
    // The gravel is a unit icosahedron before the instance transform.
    boxes.push(
      box.expandByScalar(radius + 0.25).applyMatrix4(mesh.matrixWorld),
    );
  }
  return (frustum) => {
    let end = boxes.length;
    while (end && !frustum.intersectsBox(boxes[end - 1])) end--;
    mesh.count = Math.min(count, end * stride);
  };
}

export function landscapeVisibility(scene, sun) {
  const strips = [];
  const horizon = [];
  const gravel = [];
  const batches = [],
    matrix = new T.Matrix4(),
    frustum = new T.Frustum(),
    lightVolume = new T.Frustum();
  scene.traverse((mesh) => {
    if (mesh.userData.rangeCells) horizon.push(mesh);
    if (mesh.isInstancedMesh && mesh.name === "loose-gravel")
      gravel.push([mesh, gravelVisibility(mesh)]);
    if (
      mesh.userData.hillside ||
      (mesh.userData.trackStrip && mesh.geometry.index.count > 768)
    ) {
      // The probe switches to the coarse indices after culling. Trim the
      // exact geometry that each pass will submit, even when they differ.
      const lod = mesh.userData.lod;
      const near = lod?.near || mesh.geometry,
        far = lod?.far || near;
      const full = stripVisibility(near),
        reduced = far === near ? full : stripVisibility(far);
      let shadowStart = 0,
        shadowCount = Infinity;
      if (mesh.castShadow && sun) {
        let start, count;
        mesh.onBeforeShadow = () => {
          const g = mesh.geometry;
          start = g.drawRange.start;
          count = g.drawRange.count;
          g.setDrawRange(shadowStart, shadowCount);
        };
        mesh.onAfterShadow = () => mesh.geometry.setDrawRange(start, count);
      }
      strips.push([
        mesh,
        (eye, light, all) => {
          const trim = mesh.geometry === near ? full : reduced;
          if (light) {
            trim(light, null, false);
            shadowStart = mesh.geometry.drawRange.start;
            shadowCount = mesh.geometry.drawRange.count;
          }
          trim(eye, null, all);
        },
        far,
        reduced,
      ]);
    }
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
      batches.push({ mesh, update: staticBatch(mesh), visible: mesh.count });
    }
  });
  // Each pass uses its own index window. Opposite camera directions
  // often intersect opposite ends of an 84 m batch. Store the main
  // window in place so the cube pass cannot widen it or leak its cull.
  const face = new T.Frustum(),
    windows = [],
    mirrors = [];
  let used = 0;
  function save(geometry) {
    const state = windows[used] ?? (windows[used] = {});
    used++;
    state.geometry = geometry;
    state.start = geometry.drawRange.start;
    state.count = geometry.drawRange.count;
  }
  function restore() {
    for (const batch of mirrors) batch.mesh.count = batch.visible;
    mirrors.length = 0;
    while (used) {
      const { geometry, start, count } = windows[--used];
      geometry.setDrawRange(start, count);
    }
  }
  return (camera, shadows, probe) => {
    restore();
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
    for (const [mesh, trim] of gravel) {
      if (mesh.parent.visible && mesh.visible) trim(frustum);
    }
    // Build the incoming sun volume without changing the previous shadow
    // matrix still in use by the reflection pass. Both nodes are scene roots.
    if (sun && shadows) {
      const camera = sun.shadow.camera;
      matrix
        .identity()
        .lookAt(sun.position, sun.target.position, camera.up)
        .setPosition(sun.position)
        .invert()
        .premultiply(camera.projectionMatrix);
      lightVolume.setFromProjectionMatrix(matrix);
    }
    for (const patch of horizon) {
      // Trim hidden rings independently of the active mirror direction.
      const { rangeCells, bandStarts } = patch.userData;
      let first = rangeCells.length,
        last = -1,
        cubeFirst = rangeCells.length,
        cubeLast = -1,
        visible = false,
        reflected = false;
      for (let i = 0; i < rangeCells.length; i++) {
        const main = inSkyline(rangeCells[i], frustum.planes);
        const cube =
          probe === true ||
          (capture && inSkyline(rangeCells[i], capture.planes));
        if (main || probe === true) {
          first = Math.min(i, first);
          last = i;
        }
        if (main) visible = true;
        if (cube) {
          reflected = true;
          cubeFirst = Math.min(i, cubeFirst);
          cubeLast = i;
        }
      }
      if (visible) patch.layers.enable(0);
      else patch.layers.disable(0);
      if (patch.userData.mirrorless) continue;
      if (reflected) patch.layers.enable(2);
      else if (capture) patch.layers.disable(2);
      if (bandStarts && last >= 0)
        patch.geometry.setDrawRange(
          bandStarts[first],
          bandStarts[last + 1] - bandStarts[first],
        );
      if (bandStarts && capture && reflected) {
        const bands = patch.userData.mirrorBands || bandStarts;
        const target = patch.userData.lod?.far || patch.geometry;
        save(target);
        target.setDrawRange(
          bands[cubeFirst],
          bands[cubeLast + 1] - bands[cubeFirst],
        );
      }
    }
    for (const [mesh, trim, far, reduced] of strips) {
      if (!mesh.parent.visible || !mesh.visible) continue;
      const mirror = mesh.layers.isEnabled(2);
      trim(
        frustum,
        mesh.castShadow && shadows && sun ? lightVolume : null,
        (mesh.castShadow && shadows && !sun) || (mirror && probe === true),
      );
      if (mirror && capture) {
        save(far);
        reduced(capture, null, false);
      }
    }
    for (const batch of batches) {
      const { mesh, update } = batch;
      if (!mesh.parent.visible || !mesh.visible) continue;
      // Keep nearby off-camera sun casters, even between captures.
      const keep =
        probe === true && mesh.layers.isEnabled(2)
          ? 143
          : !sun &&
              shadows &&
              mesh.name !== "district" &&
              (mesh.name !== "outcrop" ||
                mesh.castShadow ||
                mesh.userData.caster?.visible)
            ? 103
            : 0;
      const mirror = mesh.layers.isEnabled(2) ? capture : null;
      batch.visible = update(
        frustum,
        camera.position,
        keep,
        mirror,
        sun && shadows && (mesh.castShadow || mesh.userData.caster?.visible)
          ? lightVolume
          : null,
      );
      if (mirror && batch.visible !== mesh.count) mirrors.push(batch);
    }
    return capture ? restore : undefined;
  };
}
