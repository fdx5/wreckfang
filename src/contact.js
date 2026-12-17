// Same ordered spatial weld in the offline baker and on assembly. Include
// object-space pivots so a detached door carries its corner shading with it.
export function vertices(shell, mats, visit) {
  const unique = new Map();
  let hash = 17;
  shell.traverse((m) => {
    if (m.parent.name === "muzzle") return;
    if (m.material !== mats.paint && m.material !== mats.trim) return;
    const { position: p, color } = m.geometry.attributes;
    const offset = m.parent.position,
      scale = m.parent.scale;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) * scale.x + offset.x,
        y = p.getY(i) * scale.y + offset.y,
        z = p.getZ(i) * scale.z + offset.z;
      const key =
        Math.round(x * 100) * 1048576 +
        Math.round(y * 100) * 1024 +
        Math.round(z * 100);
      let index = unique.get(key);
      if (index === undefined) {
        index = unique.size;
        unique.set(key, index);
        hash = Math.imul(hash ^ key, 16777619);
      }
      visit(index, x, y, z, color.array, 3 * i);
    }
  });
  return hash;
}

export function tint(shell, mats, record) {
  if (!record) return;
  const data = atob(record[1]);
  vertices(shell, mats, (i, x, y, z, rgb, j) => {
    if (i >= data.length * 2) return;
    const v = (data.charCodeAt(i >> 1) >> ((i & 1) * 4)) & 15;
    const k = 0.386 + (0.614 * v) / 15;
    rgb[j] *= k;
    rgb[j + 1] *= k;
    rgb[j + 2] *= k;
  });
}
