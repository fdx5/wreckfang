import * as T from "three";

// One 3D atlas for rigid bolt-ons. Its long axis follows the barrel or the
// span of the wing. Store surface samples only, leaving actual holes open.
const width = 128,
  height = 32,
  depth = 40;
const bytes = width * height * depth * 4;

function* bake(group, data, local) {
  data.fill(0);
  const bounds = new T.Box3(),
    meshes = [];
  group.updateWorldMatrix(true, true);
  const inverse = group.matrixWorld.clone().invert();
  group.traverseVisible((mesh) => {
    if (!mesh.isMesh) return;
    const geo = mesh.geometry;
    if (!geo.boundingBox) geo.computeBoundingBox();
    const transform = new T.Matrix4().multiplyMatrices(
      inverse,
      mesh.matrixWorld,
    );
    bounds.union(geo.boundingBox.clone().applyMatrix4(transform));
    meshes.push({ geo, transform });
  });
  if (bounds.isEmpty()) return false;
  const size = bounds
    .getSize(new T.Vector3())
    .max(new T.Vector3(0.01, 0.01, 0.01));
  const swap = size.z > size.x;
  const scale = new T.Vector3(
    swap ? depth : width,
    height,
    swap ? width : depth,
  );
  // Leave two empty cells around each mesh for trilinear interpolation.
  const dimensions = scale.clone();
  scale.subScalar(4).divide(dimensions);
  scale.divide(size);
  const center = bounds.getCenter(new T.Vector3()).multiply(scale);
  local.makeScale(scale.x, scale.y, scale.z);
  local.setPosition(0.5 - center.x, 0.5 - center.y, 0.5 - center.z);
  if (swap)
    local.premultiply(
      new T.Matrix4().set(0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1),
    );
  const grid = new T.Matrix4().makeScale(width, height, depth).multiply(local);
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3();
  const left = new T.Vector3(),
    right = new T.Vector3(),
    p = new T.Vector3();
  for (const { geo, transform } of meshes) {
    transform.premultiply(grid);
    const { position, color } = geo.attributes;
    const index = geo.index?.array;
    for (let i = 0; i < (index?.length ?? position.count); i += 3) {
      if (i && i % 384 === 0) yield;
      const first = index ? index[i] : i;
      a.fromBufferAttribute(position, first).applyMatrix4(transform);
      b.fromBufferAttribute(
        position,
        index ? index[i + 1] : i + 1,
      ).applyMatrix4(transform);
      c.fromBufferAttribute(
        position,
        index ? index[i + 2] : i + 2,
      ).applyMatrix4(transform);
      const r = color ? color.getX(first) : 0.08;
      const g = color ? color.getY(first) : 0.08;
      const blue = color ? color.getZ(first) : 0.08;
      // Sample across the shortest edge to bound work on long trim strips.
      const ab = a.distanceTo(b),
        ac = a.distanceTo(c),
        bc = b.distanceTo(c);
      const v = Math.min(ab, ac, bc);
      const apex = v === bc ? a : v === ab ? c : b;
      const u0 = apex === a ? b : a,
        u1 = apex === c ? b : c;
      const steps = Math.max(1, Math.ceil(1.25 * Math.max(ab, ac, bc)));
      for (let j = 0; j <= steps; j++) {
        const t = j / steps;
        left.lerpVectors(apex, u0, t);
        right.lerpVectors(apex, u1, t);
        const n = Math.max(1, Math.ceil(1.25 * t * v));
        for (let k = 0; k <= n; k++) {
          p.lerpVectors(left, right, k / n);
          const at =
            4 *
            (Math.floor(p.x) +
              width * (Math.floor(p.y) + height * Math.floor(p.z)));
          data[at] = Math.min(255, 255 * r);
          data[at + 1] = Math.min(255, 255 * g);
          data[at + 2] = Math.min(255, 255 * blue);
          data[at + 3] = 255;
        }
      }
    }
  }
  return true;
}

export function equipmentMirror(model) {
  const data = new Uint8Array(3 * bytes);
  const texture = new T.Data3DTexture(data, width, height, 3 * depth);
  texture.minFilter = T.LinearFilter;
  texture.magFilter = T.LinearFilter;
  const transforms = Array.from({ length: 3 }, () => new T.Matrix4());
  const slots = transforms.map(() => ({
    local: new T.Matrix4(),
    next: new T.Matrix4(),
  }));
  const { guns, parts, shell } = model.userData;
  function update(initial = false) {
    let deadline;
    for (let i = 0; i < 3; i++) {
      const group = i === 2 ? parts.wing : guns[i ? 1 : -1];
      const slot = slots[i],
        matrix = transforms[i];
      let parent = group;
      while (parent && parent !== shell && parent.visible)
        parent = parent.parent;
      if (!group || parent !== shell) {
        matrix.elements[15] = 0;
        continue;
      }
      const tip = i === 2 ? null : group.getObjectByName("muzzle");
      if (slot.group !== group || slot.tip !== tip) {
        if (slot.group !== group) slot.valid = false;
        slot.group = group;
        slot.tip = tip;
        slot.buffer ??= new Uint8Array(bytes);
        slot.job = bake(group, slot.buffer, slot.next);
      }
      // Keep the previous complete surface during a weapon change.
      // Replacing the iterator also cancels any superseded bake.
      if (slot.job) {
        deadline ??= initial ? Infinity : performance.now() + 1.25;
        while (performance.now() < deadline) {
          const step = slot.job.next();
          if (!step.done) continue;
          slot.valid = step.value;
          slot.local.copy(slot.next);
          data.set(slot.buffer, i * bytes);
          texture.needsUpdate = true;
          slot.job = null;
          break;
        }
      }
      if (!slot.valid) {
        matrix.elements[15] = 0;
        continue;
      }
      group.updateWorldMatrix(true, false);
      matrix.copy(group.matrixWorld).invert().premultiply(slot.local);
    }
  }
  update(true);
  return {
    uniforms: {
      wfFittings: { value: texture },
      wfPartSpace: { value: transforms },
    },
    update,
    dispose: () => texture.dispose(),
  };
}

export const fittingsGLSL = `
uniform highp sampler3D wfFittings;
uniform mat4 wfPartSpace[3];
vec4 wfMirror(vec3 start, vec3 ray, float blur) {
  vec4 hit=vec4(0.);
  float closest=3.6;
  for(int part=0;part<3;part++){
    mat4 frame=wfPartSpace[part];
    if(frame[3].w<.5) continue;
    vec3 o=(frame*vec4(start,1.)).xyz;
    vec3 d=mat3(frame)*ray;
    vec3 inv=mix(vec3(-1.),vec3(1.),greaterThanEqual(d,vec3(0.)))/max(abs(d),vec3(.00001));
    vec3 p=-o*inv, q=(1.-o)*inv;
    vec3 lo=min(p,q), hi=max(p,q);
    float enter=max(lo.x,max(lo.y,lo.z));
    float leave=min(closest,min(hi.x,min(hi.y,hi.z)));
    // Exclude the reflecting part itself.
    if(enter<.003 || enter>=leave) continue;
    vec3 cells=abs(d)*vec3(${width}.,${height}.,${depth}.);
    float stride=max(.78/max(cells.x,max(cells.y,cells.z)),(leave-enter)/40.);
    for(int i=0;i<40;i++){
      float t=enter+(float(i)+.5)*stride;
      if(t>=leave) break;
      vec3 uv=o+d*t;
      uv.z=(uv.z+float(part))/3.;
      vec4 surface=textureLod(wfFittings,uv,0.);
      if(surface.a>.16){
        if(t>closest && surface.a<=hit.a) break;
        closest=t;
        hit=vec4(surface.rgb/surface.a,smoothstep(.16,.59,surface.a)*(1.-smoothstep(1.4,3.6,t)));
        if(surface.a>.58) break;
        // Continue through a partially covered leading edge.
        leave=min(leave,t+stride*1.1);
      }
    }
  }
  hit.a*=.94-.37*clamp(blur,0.,1.);
  return hit;
}
`;
