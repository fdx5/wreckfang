// Distance to the local curvature peak, independent of the driver's speed.
// Keep both posts off the racing line and don't point across a competing turn.
export function brakingBoards(track) {
  const signs = new Map();
  let last = -1;
  for (const turn of track.turns) {
    if (turn.s < 140 || turn.s > track.length - 72) continue;
    for (const distance of [100, 50]) {
      const s = turn.s - distance;
      if (s < 96 || s <= last + 16 || signs.has(s)) continue;
      const f = track.at(s);
      if (f.works || f.loop || f.deck || f.gap || f.ramp || f.landing || f.cave)
        continue;
      if (Math.abs(f.k) > 0.0065 && f.k * turn.dir < 0) continue;
      signs.set(s, { side: -turn.dir, distance });
    }
    last = turn.s;
  }
  return signs;
}

// The top half contains three horizontal sponsor banners. The lower
// half is shared by the direction sign and two reflective metre boards.
const rect = (x, y, w, h) => [
  (x + 4) / 1024,
  1 - (y + h - 4) / 768,
  (x + w - 4) / 1024,
  1 - (y + 4) / 768,
];
export const banners = [0, 128, 256].map((y) => rect(0, y, 1024, 128));
export const direction = rect(0, 384, 640, 320);
export const markers = {
  100: rect(640, 384, 384, 192),
  50: rect(640, 576, 384, 192),
};

export function wayfinding(texture, name, trim, dark) {
  return texture(1024, 768, (c) => {
    c.textAlign = "center";
    c.textBaseline = "middle";
    const paint = (color, x, y, w, h) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };
    const cream = "#fff6e0",
      black = "#121820";
    for (const [j, label] of ["WRECKFANG", "OVERDRIVE", name].entries()) {
      c.save();
      c.translate(0, j * 128);
      const ink = j === 1 ? black : cream;
      paint(j === 1 ? "#ff7029" : j === 2 ? dark : black, 0, 0, 1024, 128);
      for (const x of [0, 832]) {
        for (let a = 0; a < 5; a++) {
          c.save();
          c.translate(x + a * 35, 0);
          c.transform(1, 0, -0.39, 1, 26, 0);
          paint(j === 2 ? trim : ink, 0, 0, 23, 128);
          c.restore();
        }
      }
      c.fillStyle = ink;
      c.font = "italic 100px Anton, Impact, sans-serif";
      c.fillText(label, 512, 69, 610);
      c.restore();
    }
    paint("#aeb0a6", 0, 384, 640, 384);
    paint(black, 10, 394, 620, 300);
    for (let j = 0; j < 3; j++) {
      c.fillStyle = "#ffb126";
      c.beginPath();
      for (const [x, y] of [
        [0, 0],
        [84, 0],
        [192, 134],
        [84, 268],
        [0, 268],
        [108, 134],
      ])
        c.lineTo(24 + j * 200 + x, 410 + y);
      c.closePath();
      c.fill();
    }
    for (const [i, metres] of [100, 50].entries()) {
      const y = 384 + i * 192;
      c.save();
      c.translate(640, y);
      paint("#aba99f", 0, 0, 384, 192);
      paint("#111318", 6, 6, 372, 180);
      paint(cream, 14, 14, 356, 164);
      const stripe = i ? "#ff4514" : "#ffb005";
      for (const x of [14, 328]) {
        paint(stripe, x, 14, 42, 164);
        for (let j = 0; j <= i; j++)
          paint(black, x, 79 + 35 * j - i * 16, 42, 28);
      }
      c.fillStyle = "#0b1016";
      c.font = "150px Anton, Impact, sans-serif";
      c.fillText(String(metres), 192, 102, 246);
      c.restore();
    }
  });
}
