import * as T from "three";

// At roughly 45 pixels across individual fasteners and panel pivots are no
// longer legible. Reuse the lit car materials, lamp state and damage uniforms
// and keep the original hierarchy for collisions and part detachment.
export function trafficBody(car) {
  const { shell, mats } = car.userData;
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
    g.setAttribute("position", g.attributes.skin);
    const mesh = new T.Mesh(g, material);
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  group.name = "distant-body";
  group.visible = false;
  car.add(group);
  return (distance, intact) => {
    const far = intact && distance > (group.visible ? 46 : 52);
    group.visible = far;
    shell.visible = !far;
    if (far) {
      group.position.copy(shell.position);
      group.quaternion.copy(shell.quaternion);
    }
  };
}
