// All gun tips end at the simulation muzzle, 1.01 units from the recoil pivot.
// Build only the equipped pair. Receiver geometry stays in place between swaps.
export function muzzleKit(index, side, { box, cyl, finish, group }) {
  const dark = 0x10131a,
    steel = 0x626978,
    titanium = 0xadb0af,
    carbon = 0x2a2f34;
  const ring = (z, r, len, col = steel, mat = "trim", segments = 20) =>
    cyl(col, 0, 0, z, r, len, "z", mat, segments);
  const fin = (x, y, z, w, h, l, col = steel, type = "trim") =>
    box(col, x, y, z, w, h, l, 0, type);
  function bore(x, y, z, r) {
    cyl(titanium, x, y, z + 0.008, r, 0.011, "z");
    cyl(0x020304, x, y, z, r * 0.79, 0.009, "z");
  }
  ring(-0.47, 0.078, 0.186, carbon, "trim", 12);
  if (index === 0) {
    ring(-0.666, 0.052, 0.373);
    for (let i = 0; i < 4; i++) ring(-0.56 - 0.059 * i, 0.068, 0.02, carbon);
    ring(-0.897, 0.075, 0.206, carbon);
    for (let i = 0; i < 3; i++) ring(-0.812 - i * 0.069, 0.082, 0.024, dark);
    bore(0, 0, -1.01, 0.068);
  } else if (index === 1) {
    // Perforated heat shield, igniter and copper fuel feed.
    ring(-0.694, 0.098, 0.443, 0x794226);
    for (let i = 0; i < 6; i++) ring(-0.55 - 0.061 * i, 0.107, 0.032, 0x2e2520);
    ring(-0.925, 0.115, 0.132, 0x7a562d);
    ring(-0.991, 0.092, 0.018, dark);
    ring(-1, 0.049, 0.021, 0xff7615, "light");
    fin(side * 0.116, -0.059, -0.68, 0.023, 0.037, 0.641, 0xb77531);
    fin(side * 0.091, -0.052, -0.98, 0.058, 0.028, 0.02, 0xffad28, "light");
  } else if (index === 2 || index === 7) {
    const pulse = index === 7;
    const blue = pulse ? 0x994cff : 0x27ceff;
    ring(-0.698, 0.075, 0.475, dark);
    for (let i = 0; i < (pulse ? 6 : 3); i++) {
      ring(-0.556 - i * 0.064, 0.107, 0.042, steel);
      ring(-0.584 - i * 0.064, 0.104, 0.012, blue, "light");
    }
    if (!pulse)
      for (let s of [-1, 1])
        fin(s * 0.088, 0, -0.836, 0.066, 0.12, 0.278, titanium);
    ring(-0.948, 0.115, 0.094, dark, "trim", 8);
    ring(-0.998, 0.083, 0.008, blue, "light");
    ring(-1.002, 0.031, 0.011, 0xeeffff, "light");
  } else if (index === 3) {
    for (let s of [-1, 1]) {
      cyl(carbon, 0, s * 0.064, -0.746, 0.071, 0.498, "z");
      bore(0, s * 0.064, -1.009, 0.069);
    }
    fin(0, 0, -0.698, 0.159, 0.284, 0.127, 0x87522e);
    for (let j = 0; j < 4; j++)
      fin(0.083 * side, 0, -0.655 - j * 0.028, 0.021, 0.245, 0.01, dark);
  } else if (index === 4) {
    for (const s of [-1, 1]) {
      fin(0.078 * s, 0, -0.714, 0.078, 0.175, 0.56, carbon);
      fin(0.037 * s, 0, -0.71, 0.013, 0.113, 0.575, 0xac48ff, "light");
      for (let i = 0; i < 6; i++)
        fin(0.118 * s, 0, -0.583 - 0.066 * i, 0.023, 0.139, 0.021, steel);
    }
  } else if (index === 5) {
    for (let s of [-1, 1]) {
      cyl(steel, s * 0.073, 0, -0.724, 0.054, 0.557, "z");
      bore(s * 0.073, 0, -1.008, 0.058);
    }
    for (let i = 0; i < 4; i++)
      fin(0, 0, -0.51 - i * 0.133, 0.279, 0.132, 0.038, carbon);
  } else {
    ring(-0.627, 0.146, 0.356, carbon);
    ring(-0.866, 0.121, 0.23, steel);
    ring(-0.953, 0.159, 0.091, dark, "trim", 12);
    for (const z of [-0.62, -0.682, -0.92]) ring(z, 0.156, 0.021, 0xd99328);
    bore(0, 0, -1.01, 0.132);
  }
  return finish(group);
}
