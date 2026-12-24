import * as T from "three";

const suit = 0x1b1f27,
  panel = 0x7d2417,
  webbing = 0xa8321c,
  glove = 0x0c0e11,
  shellWhite = 0xc9ccd0,
  visor = 0x05070b;

// Seat reference per car, in shell metres: hip x, y, z, the lean of the back,
// the wheel centre and an overall scale that keeps the helmet under the roof.
const seats = [
  { at: [-0.36, 0.29, 0.06], lean: 0.4, wheel: [-0.36, 0.68, -0.42], k: 0.85 },
  { at: [-0.35, 0.73, 0], lean: 0.22, wheel: [-0.35, 1.17, -0.56], k: 0.9 },
  { at: [-0.34, 0.17, 0.12], lean: 0.48, wheel: [-0.34, 0.72, -0.56], k: 0.86 },
  { at: [0, 0.29, -0.46], lean: 0.58, wheel: [0, 0.5, -0.9], k: 0.86, rim: 1 },
  // The buggy has one seat in the middle and no doors: the whole figure shows,
  // down to the boots on the pedals. fitBuggyCabin sets the seat and wheel.
  {
    at: [0, 0.6, 0],
    lean: 0.2,
    wheel: [0, 0.79, -0.42],
    k: 0.98,
    grip: 0.18,
    legs: { knee: [0.16, 0.615, -0.43], ankle: [0.165, 0.265, -0.72] },
  },
  { at: [-0.3, 0.8, 0.16], lean: 0.2, wheel: [-0.3, 1.12, -0.29], k: 0.78 },
  {
    at: [-0.45, 1.2, -0.84],
    lean: 0.16,
    wheel: [-0.45, 1.5, -1.46],
    k: 0.98,
    rim: 1,
  },
  {
    at: [-0.36, 0.7, 0.28],
    lean: 0.22,
    wheel: [-0.36, 1, -0.28],
    k: 0.9,
    rim: 1,
  },
];

const up = new T.Vector3(0, 1, 0),
  under = new T.Vector3(0, -0.044, -0.012);
function limb(a, b, r0, r1, sides) {
  const dir = b.clone().sub(a);
  const length = dir.length();
  // Rounded ends overlap at the joints, so elbows and shoulders stay closed.
  const profile = [new T.Vector2(0, -r0)];
  for (let j = 1; j <= 3; j++) {
    const t = (j / 3) * 0.5 * Math.PI;
    profile.push(new T.Vector2(r0 * Math.sin(t), -r0 * Math.cos(t)));
  }
  profile.push(new T.Vector2(0.5 * (r0 + r1) * 1.06, length * 0.45));
  for (let j = 0; j <= 3; j++) {
    const t = (j / 3) * 0.5 * Math.PI;
    profile.push(
      new T.Vector2(
        Math.max(1e-4, r1 * Math.cos(t)),
        length + r1 * Math.sin(t),
      ),
    );
  }
  return new T.LatheGeometry(profile, sides)
    .applyQuaternion(new T.Quaternion().setFromUnitVectors(up, dir.normalize()))
    .translate(a.x, a.y, a.z);
}

// A belted driver with a full-face helmet and both hands on the wheel.
// The solids join the existing trim batch, so nobody adds a draw call.
export function seatDriver(kit, { add }, fine = true) {
  const { at, lean, wheel, k, rim: ownWheel, grip, legs } = seats[kit];
  const sides = fine ? 16 : 8;
  const seat = new T.Matrix4().compose(
    new T.Vector3(...at),
    new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), lean),
    new T.Vector3(k, k, k),
  );
  // Nomex, webbing and a flat lacquered helmet scatter light. Only the visor
  // belongs with the polished trim.
  const cloth = (g, color) => add(g, color, 0, 0, 0, 0, 0, 0, "tire");
  const put = (g, color, matrix = seat) =>
    (color === visor ? add : cloth)(g.applyMatrix4(matrix), color, 0, 0, 0);
  // Chest and waist: a lathe flattened front to back, wider at the shoulders.
  const trunk = new T.LatheGeometry(
    [
      [0, -0.09],
      [0.13, -0.08],
      [0.165, 0],
      [0.15, 0.13],
      [0.175, 0.3],
      [0.2, 0.42],
      [0.16, 0.5],
      [0.075, 0.545],
      [0.06, 0.6],
      [0, 0.6],
    ].map(([x, y]) => new T.Vector2(x, y)),
    sides,
  ).scale(1, 1, 0.68);
  put(trunk, suit);
  for (const s of [-1, 1]) {
    // Harness over the shoulders to one buckle, and the lap belt.
    const strap = new T.CatmullRomCurve3(
      [
        [0.11 * s, 0.5, 0.09],
        [0.105 * s, 0.525, 0],
        [0.095 * s, 0.43, -0.142],
        [0.07 * s, 0.25, -0.132],
        [0.015 * s, 0.09, -0.125],
      ].map((p) => new T.Vector3(...p)),
    );
    put(
      new T.TubeGeometry(strap, fine ? 14 : 6, 0.014, 5).scale(1.35, 1, 1),
      webbing,
    );
    // Shoulder yokes.
    put(
      new T.SphereGeometry(0.082, sides, 8)
        .scale(1.1, 0.8, 0.95)
        .translate(0.185 * s, 0.43, 0),
      panel,
    );
  }
  put(
    new T.CylinderGeometry(0.03, 0.03, 0.016, 12)
      .rotateX(Math.PI / 2)
      .translate(0, 0.085, -0.13),
    0x9aa0a6,
  );
  // The head stays closer to upright than the reclined back.
  const neck = new T.Vector3(0, 0.6, 0).applyMatrix4(seat);
  const head = new T.Matrix4().compose(
    neck,
    new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), lean * 0.16),
    new T.Vector3(k, k, k),
  );
  const cap = (r, phi, spread, theta, height) =>
    new T.SphereGeometry(
      r,
      fine ? 28 : 14,
      fine ? 18 : 9,
      phi,
      spread,
      theta,
      height,
    )
      .scale(0.88, 1, 1.06)
      .translate(0, 0.12, -0.015);
  put(cap(0.136, 0, 2 * Math.PI, 0, Math.PI * 0.86), shellWhite, head);
  // Three's sphere starts at -x; its face towards -z is centred at 1.5 pi.
  put(cap(0.1395, Math.PI * 1.13, Math.PI * 0.74, 1.16, 0.62), visor, head);
  put(cap(0.1385, Math.PI * 1.1, Math.PI * 0.8, 1.79, 0.055), 0x22262c, head);
  for (const [s, colour] of [
    [-1, panel],
    [1, panel],
  ])
    put(
      cap(0.1378, Math.PI * (1.5 + 0.1 * s) - 0.12, 0.24, 0, 1.13),
      colour,
      head,
    );
  put(
    new T.TorusGeometry(0.088, 0.024, 7, sides)
      .rotateX(Math.PI / 2)
      .translate(0, 0.005, 0),
    0x15181c,
    head,
  );
  // Arms bend outwards from the shoulders to the rim at quarter to three.
  const rim = new T.Vector3(...wheel);
  const tilt = 0.42;
  // A monocoque leaves no room for elbows.
  const tight = kit === 3;
  const radius = grip ?? (tight ? 0.1 : 0.145);
  for (const s of [-1, 1]) {
    const shoulder = new T.Vector3(0.19 * s, 0.43, -0.01).applyMatrix4(seat);
    const hand = rim.clone().add(new T.Vector3(radius * s, 0.01, 0.02));
    const elbow = shoulder
      .clone()
      .lerp(hand, 0.5)
      .add(new T.Vector3((tight ? -0.01 : 0.075) * s, -0.085, 0.02));
    cloth(limb(shoulder, elbow, 0.057 * k, 0.045 * k, sides), suit);
    cloth(limb(elbow, hand, 0.045 * k, 0.033 * k, sides), suit);
    cloth(
      new T.SphereGeometry(0.043, sides, 8)
        .scale(0.82, 1.1, 1)
        .translate(hand.x, hand.y, hand.z),
      glove,
    );
    const hip = new T.Vector3(0.085 * s, 0, -0.03).applyMatrix4(seat);
    const knee = legs
      ? new T.Vector3(legs.knee[0] * s, legs.knee[1], legs.knee[2])
      : new T.Vector3(
          at[0] + 0.12 * s,
          at[1] + 0.13,
          Math.max(at[2] - 0.47 * k, wheel[2] + 0.08),
        );
    cloth(limb(hip, knee, 0.082 * k, 0.062 * k, sides), suit);
    if (!legs) continue;
    const round = sides / 2;
    // Shins, ankle boots and soles, with the toes up on the pedals.
    const ankle = new T.Vector3(
      legs.ankle[0] * s,
      legs.ankle[1],
      legs.ankle[2],
    );
    cloth(limb(knee, ankle, 0.06 * k, 0.043 * k, round), suit);
    const cuff = knee.clone().lerp(ankle, 0.72);
    cloth(limb(cuff, ankle, 0.053 * k, 0.05 * k, round * 0.75), glove);
    const toe = ankle.clone().add(new T.Vector3(0.012 * s, 0.03, -0.2));
    cloth(limb(ankle, toe, 0.05 * k, 0.034 * k, round), glove);
    const sole = new T.BoxGeometry(0.075, 0.018, 0.27).applyMatrix4(
      new T.Matrix4()
        .lookAt(ankle, toe, up)
        .setPosition(ankle.clone().lerp(toe, 0.42).add(under)),
    );
    cloth(sole, panel);
  }
  // Most donor cabins already have a wheel at this spot.
  if (!ownWheel) return;
  const place = new T.Matrix4()
    .makeRotationX(-tilt)
    .setPosition(rim.x, rim.y, rim.z);
  add(
    new T.TorusGeometry(radius, 0.015, 8, fine ? 36 : 18).applyMatrix4(place),
    0x0d0f12,
    0,
    0,
    0,
  );
  add(
    new T.BoxGeometry(radius * 1.9, 0.05, 0.022).applyMatrix4(place),
    0x23282e,
    0,
    0,
    0,
  );
}
