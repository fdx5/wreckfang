import * as T from "three";

// Pressed-glass lamp in front of a parabolic bowl. The luminance of the
// filament, bowl lobes and flutes is stored per vertex, so every lamp on a
// car shares the existing emissive batch and its damage response.
export function pressedLens(rx, ry, { square = 2, crown = 0.2, red = false }) {
  const rings = 12,
    spokes = 64;
  const position = [],
    color = [],
    index = [];
  for (let j = 0; j <= rings; j++)
    for (let i = 0; i <= spokes; i++) {
      const a = (i / spokes) * Math.PI * 2,
        r = j / rings;
      const c = Math.cos(a),
        s = Math.sin(a);
      // Superellipse: 2 is round, higher powers approach a rectangle.
      const k =
        r / (Math.abs(c) ** square + Math.abs(s) ** square) ** (1 / square);
      const x = c * k,
        y = s * k;
      position.push(x * rx, y * ry, Math.min(rx, ry) * crown * (1 - r * r));
      const flute = 0.78 + 0.22 * Math.cos(i * Math.PI);
      const core = Math.exp(-((r / 0.24) ** 2));
      // A dark ring surrounds the bulb shield. The bowl returns two lobes.
      const shield = 1 - 0.72 * Math.exp(-(((r - 0.36) / 0.09) ** 2));
      const lobe = 0.13 + 0.42 * s * s * (1 - 0.5 * r);
      const seat = 1 - 0.8 * T.MathUtils.smoothstep(r, 0.86, 1);
      const v = (lobe * flute * shield + (red ? 0.55 : 1.9) * core) * seat;
      if (red) color.push(v, v * 0.014, v * 0.05);
      else color.push(v, v * 0.94, v * 0.82);
      if (i && j) {
        const w = spokes + 1,
          p = j * w + i;
        index.push(p - w - 1, p - 1, p, p - w - 1, p, p - w);
      }
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(color, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

// A lamp facing forwards (dir -1) or rearwards (dir 1), with a rolled bezel
// and, on open cars, its own spun housing.
export function lampUnit({ add }, x, y, z, rx, ry, dir, options = {}) {
  const { yaw = 0, bowl = 0, bezel = 0xb4bac0, ...lens } = options;
  const turn = (dir < 0 ? Math.PI : 0) + yaw;
  const put = (g, color, type) => add(g, color, x, y, z, 0, turn, 0, type);
  put(pressedLens(rx, ry, lens), null, "light");
  if (!lens.square || lens.square === 2) {
    const ring = new T.TorusGeometry(1, 0.085, 10, 48);
    ring.scale(rx * 1.03, ry * 1.03, Math.min(rx, ry));
    ring.deleteAttribute("uv");
    put(ring, bezel, "trim");
  }
  if (bowl) {
    const shell = new T.SphereGeometry(1, 32, 12, 0, Math.PI * 2, 0, half);
    shell.rotateX(-half).scale(rx * 1.07, ry * 1.07, bowl);
    put(shell, bezel, "trim");
  }
}
const half = Math.PI / 2;
