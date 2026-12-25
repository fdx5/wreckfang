import * as T from "three";

// Turn the section from the outside towards the bore. Share each ring
// between two bands so the rolled metal has a continuous specular return.
export function rolledOutlet(radius) {
  const profile = [
    [1, -0.181, 0x343e49],
    [1, -0.126, 0x695a4e],
    [1.045, -0.119, 0xbbab93],
    [1.045, -0.112, 0x8f693f],
    [1, -0.106, 0xa35e46],
    [1, -0.068, 0x76567f],
    [1, -0.035, 0x486ea4],
    [1.014, -0.019, 0x698eac],
    [1.014, -0.005, 0xb8c1bb],
    [1.004, -0.001, 0xe8e3d8],
    [0.976, 0.002, 0xfaf2dd],
    [0.947, 0.003, 0xbcb9b4],
    [0.924, 0.002, 0x928f86],
    // Recess between the rolled outer wall and the perforated sleeve.
    [0.918, -0.001, 0x313033],
    [0.917, -0.006, 0x090809],
    [0.88, -0.006, 0x141315],
    [0.864, -0.003, 0x736763],
    [0.851, -0.002, 0xbcb5ab],
    [0.838, -0.004, 0x776761],
    [0.838, -0.012, 0x605656],
    [0.834, -0.064, 0x261e22],
    [0.79, -0.138, 0x08090b],
  ];
  const g = new T.LatheGeometry(
    profile.map(([r, z]) => new T.Vector2(r * radius, z)),
    32,
  ).rotateX(Math.PI / 2);
  const color = new T.BufferAttribute(
    new Float32Array(g.attributes.position.count * 3),
    3,
  );
  const palette = profile.map(([, , c]) => new T.Color(c));
  for (let j = 0; j < color.count; j++) {
    const c = palette[j % profile.length];
    color.setXYZ(j, c.r, c.g, c.b);
  }
  return g.setAttribute("color", color);
}

// The roof shoes, plinth, cable looms and clamps are all stationary in
// the same vehicle frame. Batch them with the receiver, never the rotor.
export function rackMount(h, id, { box, piece, cylinder }) {
  const carbon = 0x17202c,
    alloy = 0x8b949a,
    rubber = 0x101319;
  for (const s of [-1, 1]) {
    const u = s * 0.49;
    box(u, h - 0.338, 0, 0.206, 0.095, 0.87, rubber);
    for (const end of [-1, 1]) {
      const z = end * 0.326;
      box(u, h - 0.299, z, 0.234, 0.062, 0.184, alloy);
      box(u, h - 0.252, z, 0.28, 0.077, 0.126, carbon);
      box(s * 0.663, h - 0.206, z, 0.077, 0.106, 0.089, alloy);
      cylinder(s * 0.66, h - 0.217, z + end * 0.052, 0.021, 0.022, 0x252b33);
    }
    box(0.66 * s, h - 0.219, 0, 0.133, 0.132, 1.094, carbon);
    box(0.661 * s, h - 0.144, 0, 0.107, 0.026, 1.047, 0x77828a);
    box(0.661 * s, h - 0.126, 0, 0.051, 0.014, 0.744, 0xe55217);
    box(0.458 * s, h - 0.172, 0, 0.555, 0.101, 0.177, 0x3c4851);
    const a = id === "avenger" ? 0.499 : id === "swarm" ? 0.278 : 0.406;
    const b = id === "avenger" ? 0.5 : 0.69;
    // Curved insulated conduits follow the rear housing into the rail.
    for (let j = 0; j < 2; j++) {
      const offset = j * 0.052;
      const path = [
        [a, 0.052 - offset, b - 0.038],
        [a + 0.018, 0.04 - offset, b + 0.074],
        [a + 0.021, -0.085 - offset, b + 0.109],
        [0.52 + offset, -0.152, 0.647],
        [0.566 + offset, -0.157, 0.474],
        [0.566 + offset, -0.18, 0.238],
      ];
      const curve = new T.CatmullRomCurve3(
        path.map(([x, y, z]) => new T.Vector3(x * s, y, z)),
      );
      piece(
        new T.TubeGeometry(curve, 13, 0.017, 6, false),
        0,
        h,
        0,
        j ? 0xb45320 : rubber,
      );
      cylinder(s * a, h + 0.052 - offset, b + 0.012, 0.026, 0.078, alloy);
    }
    box(0.591 * s, h - 0.136, 0.42, 0.109, 0.041, 0.044, alloy);
  }
  box(0, h - 0.213, 0.528, 1.24, 0.092, 0.049, 0x242c38);
  for (let j = -5; j <= 5; j++)
    box(j * 0.055, h - 0.216, 0.555, 0.028, 0.065, 0.009, 0x070a0f);
}

export function aeroBrackets(x, y, z, { piece, box }) {
  const s = Math.sign(x);
  // Folded saddle and a pair of through bolts under each foil.
  box(x, y - 0.083, z, 0.108, 0.077, 0.244, 0x28303b);
  box(x, y - 0.031, z, 0.15, 0.014, 0.288, 0xb6b6ae);
  for (const t of [-1, 1]) {
    piece(
      new T.CylinderGeometry(0.024, 0.024, 0.12, 6).rotateZ(Math.PI / 2),
      x,
      y - 0.082,
      z + t * 0.073,
      0xabb7bc,
    );
    piece(
      new T.CylinderGeometry(0.012, 0.012, 0.011, 6).rotateZ(Math.PI / 2),
      x + s * 0.06,
      y - 0.082,
      z + t * 0.073,
      0x111820,
    );
  }
}
