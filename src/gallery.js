// Recessed rockfall galleries on the ridge road. Interpolate each short span
// along the same banked centreline as the wheels.
export function gallery(i, p, slab, quad, mat, lens, wall) {
  const t = i % 610;
  const portal = t === 0 || t === 71;
  const at = (j, x, h) => p(i + j, x, h);
  const rail = (x, y, u, v, color, material = mat) =>
    quad(
      material,
      at(0, x, y),
      at(1, x, y),
      at(1, u, v),
      at(0, u, v),
      [i * 0.2, y * 0.18, (i + 1) * 0.2, v * 0.18],
      color,
    );
  for (const s of [-1, 1]) {
    const profile = [
      [9.65, 0],
      [9.65, 4.24],
      [9.25, 5.41],
      [8.15, 6.61],
      [6.1, 7.39],
      [3, 7.84],
      [0, 8],
    ];
    for (let j = 1; j < profile.length; j++) {
      const [x, h] = profile[j - 1],
        [u, v] = profile[j];
      const rib = i % 6 === 0 || portal;
      rail(s * x, h, s * u, v, rib ? 0x323238 : 0x685f56);
      if (rib) {
        const a = i % 610 === 71 ? 1 : 0;
        quad(
          mat,
          at(a, x * s, h),
          at(a, u * s, v),
          at(a, u * s * 0.97, v * 0.96),
          at(a, x * s * 0.97, h * 0.96),
          undefined,
          0x292932,
        );
        rail(s * x * 0.97, h * 0.96, s * u * 0.97, v * 0.96, 0x494346);
      }
      if (portal) {
        const a = t === 0 ? 0 : 1;
        const front = t === 0 ? -0.16 : 1.16;
        quad(
          mat,
          at(front, x * s, h),
          at(front, u * s, v),
          at(front, u * s * 1.083, v * 1.08),
          at(front, x * s * 1.083, h * 1.08),
          undefined,
          0x454348,
        );
        quad(
          lens,
          at(front * 1.01, x * s * 1.017, h * 1.017),
          at(front * 1.01, u * s * 1.017, v * 1.017),
          at(front * 1.01, u * s * 1.024, v * 1.024),
          at(front * 1.01, x * s * 1.024, h * 1.024),
          undefined,
          0xff8926,
        );
        quad(
          wall,
          at(a, x * s, h),
          at(a, u * s, v),
          at(a, u * s * 1.53, v * 1.68),
          at(a, x * s * 1.53, h * 1.68),
          [
            x * 0.19,
            h * 0.19,
            u * 0.19,
            v * 0.19,
            u * 1.53 * 0.19,
            v * 1.68 * 0.19,
            x * 1.53 * 0.19,
            h * 1.68 * 0.19,
          ],
        );
      }
    }
    for (let j = 0; j < 4; j++)
      rail(9.26 * s, 3.03 + j * 0.15, 9.26 * s, 3.12 + j * 0.15, 0x362d2b);
    rail(9.29 * s, 1.42, 9.29 * s, 1.61, 0xc49151);
    rail(9.29 * s, 1.62, 9.29 * s, 1.74, 0xded3a1);
    rail(5.87 * s, 6.98, 5.87 * s, 7.17, 0x17191c);
    if (i % 6 < 4) rail(5.53 * s, 6.97, 5.88 * s, 6.91, 0xf8e6bf, lens);
    if (i % 6 === 0) {
      slab(i, 9.21 * s, 1.28, 0.19, 0.81, 0.25, 0x151618);
      quad(
        lens,
        at(-0.135, 9.08 * s, 1.45),
        at(-0.135, 9.29 * s, 1.45),
        at(-0.135, 9.29 * s, 1.97),
        at(-0.135, 9.08 * s, 1.97),
        undefined,
        0xff7e24,
      );
      slab(i, 9.47 * s, 0.14, 0.46, 4.01, 0.41, 0x373538);
    }
    if (portal) {
      const a = t === 0 ? -0.38 : 1.38;
      slab(i + a, 10.65 * s, -0.61, 2.3, 7.41, 0.99, 0x55505a);
      slab(i + a, 10 * s, 0.21, 0.74, 4.22, 1.16, 0x231e1e);
      for (let j = 0; j < 6; j++)
        slab(i + a, 10 * s, 0.24 + j * 0.71, 0.751, 0.341, 1.18, 0xf49115);
    }
  }
}
