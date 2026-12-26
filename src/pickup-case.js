import * as T from "three";

// Machine the six faces from a shared section. The gasket sits below
// the two retaining bands, with a separate bevel around the display.
export function pickupCase() {
  const rings = [
    [0.88, -0.263, 0x222732],
    [0.994, -0.217, 0x939da5],
    [1.024, -0.181, 0xd3d5d4],
    [1.024, -0.123, 0x545e6a],
    [0.988, -0.097, 0x1a202a],
    [0.989, -0.066, 0x0b0f12],
    [0.998, -0.052, 0x4f5357],
    [0.998, 0.043, 0x313b44],
    [0.987, 0.056, 0x090d13],
    [0.987, 0.096, 0x111417],
    [1.024, 0.126, 0x989a9a],
    [1.024, 0.21, 0x465667],
    [0.996, 0.246, 0xd7dbda],
    [0.959, 0.269, 0x757e8b],
    [0.952, 0.262, 0x0c1015],
    [0.899, 0.262, 0x171c23],
  ];
  const positions = [],
    colors = [];
  const metal = new T.Color();
  function tri(a, b, c, tint) {
    positions.push(...a, ...b, ...c);
    metal.setHex(tint);
    for (let i = 0; i < 3; i++) colors.push(metal.r, metal.g, metal.b);
  }
  const rim = rings.map(([r, z]) =>
    Array.from({ length: 6 }, (_, j) => {
      const angle = (Math.PI * j) / 3;
      return [Math.sin(angle) * r, Math.cos(angle) * r, z];
    }),
  );
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    tri([0, 0, rings[0][1]], rim[0][i], rim[0][j], rings[0][2]);
    for (let n = 1; n < rings.length; n++) {
      const a = rim[n - 1],
        b = rim[n],
        tint = rings[n][2];
      tri(a[i], b[i], a[j], tint);
      tri(a[j], b[i], b[j], tint);
    }
    tri([0, 0, rings.at(-1)[1]], rim.at(-1)[j], rim.at(-1)[i], rings.at(-1)[2]);
  }
  const shape = new T.BufferGeometry();
  shape.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  shape.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  shape.computeVertexNormals();
  return shape;
}

// Keep adjacent markers readable. Only retract a display on the player's
// path, without changing the projector footprint or the pickup test.
export function pickupClearance(gap, lateral) {
  const ahead = T.MathUtils.smoothstep(Math.abs(gap), 0.45, 9);
  const beside = T.MathUtils.smoothstep(Math.abs(lateral), 0.62, 2.32);
  return 1 - (1 - ahead) * (1 - beside);
}
