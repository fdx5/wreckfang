// Original cut-vinyl artwork. A crest uses a 100-unit square centred on
// the origin. Flanks run nose to tail over a 500 x 100 drawing board.
const black = "#0a0e20",
  white = "#fff9df";
function pens(c) {
  function cut(d, fill, edge, width = 2) {
    const shape = new Path2D(d);
    if (edge) {
      c.strokeStyle = edge;
      c.lineWidth = width;
      c.stroke(shape);
    }
    if (fill) {
      c.fillStyle = fill;
      c.fill(shape);
    }
  }
  function dot(x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  function blend(x, y, w, h, ...colors) {
    const g = c.createLinearGradient(x, y, w, h);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  }
  function place(x, y, w, h, turn, draw) {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.scale(w, h);
    draw();
    c.restore();
  }
  function mirror(draw) {
    for (const side of [-1, 1]) place(0, 0, side, 1, 0, draw);
  }
  function flash(x, y, r, ink = white) {
    place(x, y, r, r, 0, () =>
      cut("M0 -1L.16 -.16 1 0 .16 .16 0 1 -.16 .16 -1 0 -.16 -.16Z", ink),
    );
  }
  c.lineJoin = "round";
  c.lineCap = "round";
  return { cut, dot, blend, place, mirror, flash };
}

function inferno({ cut, blend }) {
  const fire =
    "M-5 46C-49 40 -47 0 -24 -18Q-26 0 -18 1C-24 -17 2 -28 -6 -49C20 -38 12 -16 25 -9Q29 -17 25 -26C61 9 31 45 -5 46Z";
  cut(fire, black, white, 7);
  cut(
    fire,
    blend(0, -43, 0, 42, "#ffed4a", "#ff6210", "#dc0527", "#770424"),
    black,
    3.8,
  );
  cut(
    "M-13 39Q-39 28 -29 1Q-26 16 -15 13C-21 -9 9 -15 3 -34C24 -16 4 0 24 10L32 -1Q37 39 -13 39Z",
    "#ffb600",
  );
  cut(
    "M-4 39Q-22 35 -20 20L-11 24Q-12 11 7 -6C0 16 27 11 14 32L10 19Q7 40 -4 39",
    white,
  );
  cut(
    "M-38 -15Q-42 -32 -25 -38Q-33 -32 -38 -15M33 -18L39 -31Q44 -22 33 -18",
    "#ff9b00",
    black,
    1.8,
  );
}
function wildfire({ cut, blend, dot }) {
  const flame =
    "M-4 3Q54 -7 118 27C193 61 180 -15 283 8C225 7 186 75 276 42C339 19 349 -9 453 7C382 5 364 47 298 57Q270 66 320 67C391 62 414 29 495 40C421 40 404 93 293 79C238 70 214 52 186 67Q160 88 252 87Q188 117 132 76C82 36 68 99 -4 102Z";
  // A dark keyline separates the hot edge from red and orange base coats.
  cut(
    "M0 4Q121 14 165 27L350 2 283 32 476 0 369 49 495 36 369 83 427 98 232 82 131 99 83 75 0 97Z",
    "#16102b",
  );
  cut(flame, black, white, 7);
  cut(
    flame,
    blend(49, 13, 74, 89, "#ff4922", "#ffce1d", "#ff7100", "#e91327"),
    black,
    3.4,
  );
  cut(
    "M0 14Q69 7 132 42C184 65 204 10 244 14Q202 29 213 47C224 67 263 56 312 37Q270 65 244 62Q202 45 158 64Q144 70 181 90Q151 82 120 61Q81 32 0 85Z",
    "#ffef62",
  );
  cut(
    "M0 23Q63 12 99 38Q71 25 0 65M247 55Q337 27 372 14Q334 42 247 55M288 70Q369 80 440 47Q372 85 288 70",
    white,
  );
  cut(
    "M277 31Q303 14 327 18Q303 30 277 31M398 28Q433 9 472 16Q430 16 398 28M332 91Q373 82 406 87L377 94Z",
    "#ff9b00",
    black,
    2,
  );
  for (let i = 0; i < 18; i++)
    dot(124 + i * 19, 13 + ((i * 31) % 73), (i % 3) + 1, "#ffdc3b");
}
function ghost({ cut, blend, mirror }) {
  const ice = blend(0, -44, 0, 35, "#efffff", "#23f4ff", "#0073fe", "#4513d5");
  mirror(() => {
    cut(
      "M0 47C-2 18 28 15 11 -4Q17 15 3 22C16 -10 -11 -14 4 -44Q5 -28 24 -21Q36 -20 30 -41C57 -18 42 9 29 12Q42 6 46 0Q44 28 0 47Z",
      ice,
      black,
      4,
    );
    cut(
      "M2 43Q17 19 26 18Q41 11 42 7Q35 27 2 43M19 -17Q35 2 34 -21Q42 -9 31 5Q23 5 19 -17",
      white,
    );
  });
  cut("M0 16Q-18 -4 0 -32Q16 -5 0 16", "#c6ffff", black, 2);
}
function wisp({ cut, blend, place }) {
  const arc =
    "M-4 86C88 6 142 -10 243 37C193 24 151 19 117 41Q99 58 149 52C247 43 291 -32 423 11Q349 0 298 38Q337 19 360 31Q307 31 273 66C296 28 250 78 161 81Q71 77 -4 100Z";
  cut(arc, black, "#c5ffff", 6);
  cut(
    arc,
    blend(35, 83, 390, 10, "#4812ba", "#174cff", "#08dbff", "#f7ffff"),
    black,
    3,
  );
  cut(
    "M58 66Q116 7 193 28Q141 12 84 61Q76 89 230 52Q153 85 58 66M200 47Q296 10 346 10Q291 24 257 58Q272 34 200 47",
    white,
  );
  place(503, 99, 0.5, 0.78, Math.PI, () => cut(arc, "#129bff", black, 4));
  cut("M4 12Q66 22 122 13Q72 19 9 57L53 30Z", "#64f8ff", black, 3);
}

function phoenix({ cut, mirror, blend }) {
  mirror(() => {
    cut("M0 43L7 10Q53 -8 47 -46L15 -24 2 -6Z", black, white, 3);
    cut(
      "M4 5L10 -15 46 -43 41 -27 21 -11 39 -20 31 -10 16 -3 28 -6 11 8 2 36Z",
      blend(8, 25, 16, -42, "#e5112d", "#ff7800", "#ffec67"),
      black,
      2,
    );
    cut("M11 -11L43 -39 33 -25Z", white);
    cut("M3 46L12 13 26 5 11 26 19 22Z", "#ff9624", black, 2);
  });
  cut(
    "M0 28L-11 -8 -4 -19 -14 -32 9 -26 16 -16 8 -18 4 -6 8 -1Z",
    "#ffdf56",
    black,
    3,
  );
  cut("M-1 -23L9 -22 4 -19Z", black);
}
function feathers({ cut, place, blend }) {
  for (let i = 0; i < 6; i++)
    place(10 + 18 * i, 32 + i * 11, 1 - i * 0.052, 1, 0, () => {
      cut(
        "M0 0L190 -28 134 -4 49 10Z",
        i % 2 ? "#ff4a12" : "#ffda3f",
        black,
        3,
      );
    });
  for (let i = 0; i < 6; i++)
    place(208 + i * 7, 87 - i * 6, 1 - i * 0.08, 1, 0, () => {
      cut(
        "M0 0Q94 -65 270 -56L195 -34 200 -41 72 -8Z",
        blend(0, 0, 240, -50, "#f31727", "#ff9315", "#fff884"),
        black,
        4,
      );
    });
}

function thunder({ cut, flash }) {
  cut("M-34 33L-46 0 -23 -34 22 -39 44 -11 33 24 6 38Z", "#48169d", white, 4);
  cut(
    "M-21 27L-1 0 -38 3 2 -45 31 -45 7 -14 38 -17 -20 48 -10 21Z",
    "#14eeff",
    black,
    7,
  );
  cut("M-20 -5L4 -40H20L-4 -9 23 -11 -8 30 4 2Z", white);
  flash(-35, -25, 11);
  flash(33, 26, 14);
}
function lightning({ cut, flash }) {
  cut(
    "M1 10L96 28 146 4 212 42 296 8 332 29 486 5 380 48 474 73 370 67 310 94 216 60 135 93 69 45 2 55Z",
    "#5522b4",
    black,
    6,
  );
  const bolt =
    "M9 17L142 37 127 18 242 42 202 18 339 51 312 30 490 10 359 45 392 69 252 42 296 76 174 40 196 61 123 45 32 74 99 44Z";
  cut(bolt, "#edffff", "#18caff", 7);
  cut(
    "M132 40L168 73 149 70 211 98 176 78 184 78 147 41M256 43L304 10 292 31 378 1 303 34 308 17 269 49M370 43L429 75 396 68 463 93 424 73 441 74",
    white,
  );
  for (const [x, y] of [
    [147, 42],
    [324, 44],
    [246, 51],
    [403, 24],
  ])
    flash(x, y, 14);
}

function shark({ cut, mirror, dot, blend }) {
  const steel = blend(0, -40, 0, 45, "#094477", "#24cefa", white);
  cut(
    "M0 -47Q36 -32 43 6L32 29 0 46 -32 29 -43 6Q-36 -32 0 -47Z",
    steel,
    black,
    5,
  );
  cut("M-35 3Q0 -9 35 3Q21 44 0 43Q-21 44 -35 3Z", "#c30d30", black, 3);
  mirror(() => {
    cut("M2 -37L33 -16 9 -21Z", white);
    cut("M8 -7L38 -21 31 -7 19 -4Z", black);
    dot(25, -11, 3.6, "#ff5f16");
    dot(26, -12, 1.5, white);
    cut(
      "M-1 1L31 5 24 20 21 8 15 26 10 6 6 17Z M0 39L4 25 9 34 14 27 20 31Z",
      white,
      black,
      1.4,
    );
  });
}
function jaws({ cut, place, dot, blend }) {
  cut(
    "M19 58Q105 -25 231 15Q319 29 475 2L384 29 457 27 284 62 355 76 171 92Z",
    blend(0, 5, 0, 94, "#1148ae", "#00caff", white),
    black,
    5,
  );
  cut("M45 51Q149 27 246 39Q174 128 45 51Z", "#eb1437", black, 5);
  cut("M74 51L221 44Q163 106 74 51", black);
  for (let i = 0; i < 10; i++) {
    const f = Math.sin((i * Math.PI) / 10);
    place(66 + 16 * i, 48 - 9 * f - (5 * i) / 10, 1, 0.32 + 0.7 * f, 0, () =>
      cut("M0 0L15 -1 8 25Z", white, black, 1.4),
    );
    place(69 + 15 * i, 56 + 22 * f - (7 * i) / 10, 1, 0.23 + 0.55 * f, 0, () =>
      cut("M0 0L15 -2 6 -19Z", white, black, 1.2),
    );
  }
  cut("M97 29L198 10 169 28Z", black);
  dot(161, 22, 7, "#ff3a09");
  dot(163, 20, 3, white);
  for (let i = 0; i < 4; i++)
    place(254 + i * 21, 20, 1, 1 - i * 0.09, 0, () =>
      cut("M0 0Q34 22 2 61Q11 26 0 0", black, white, 2),
    );
}

function blossom({ cut, place, dot }, dark = false) {
  for (let i = 0; i < 5; i++)
    place(0, 0, 1, 1, (i * 2 * Math.PI) / 5, () => {
      cut(
        "M0 3Q-33 -26 -10 -47L0 -39 9 -47Q32 -28 0 3Z",
        dark ? "#ed176a" : "#ff9ac6",
        "#3d1231",
        3,
      );
      cut("M-12 -26L0 -7 13 -30 0 1Z", dark ? "#ff97c6" : "#f83875");
      for (const x of [-6, 0, 6]) {
        cut("M0 1L" + x + " -19", null, white, 1.2);
        dot(x, -20, 1.9, white);
      }
    });
  dot(0, 0, 8, "#761242");
  dot(0, 0, 5, "#ffd24b");
}
function sakura(p) {
  const { cut, place } = p;
  cut(
    "M-1 91Q102 70 180 36L133 7 190 32 250 29 321 43 281 11 331 39 396 36 476 8 413 42 363 48 414 81 345 50 218 39 154 65 94 77 52 100Z",
    "#27132d",
    "#ffafcc",
    2,
  );
  for (const [x, y, r] of [
    [54, 67, 34],
    [99, 58, 17],
    [148, 38, 26],
    [197, 36, 35],
    [256, 37, 15],
    [294, 29, 27],
    [335, 50, 43],
    [384, 68, 20],
    [418, 27, 31],
    [455, 24, 13],
  ])
    place(x, y, r / 50, r / 50, x, () => blossom(p, r < 28));
  for (let i = 0; i < 32; i++)
    place(20 + ((i * 73) % 460), 7 + ((i * 43) % 85), 1, 1, i * 0.25, () =>
      cut("M-6 0Q0 -7 7 0Q0 4 -6 0", "#ffc5db", "#a81245", 0.8),
    );
}

function breaker({ cut, dot }) {
  dot(0, 0, 43, black);
  dot(0, 0, 40, "#ff6132");
  cut(
    "M-39 5Q-32 -29 -5 -21Q8 -18 9 -3Q-9 -14 -13 5Q-14 30 42 -4Q45 24 11 40Q-38 43 -39 5Z",
    "#006fc5",
    black,
    3,
  );
  cut(
    "M-39 5Q-35 -23 -14 -24Q8 -28 12 -3L6 -8 5 0 0 -5 -8 1 -5 -7 -14 -3 -21 10 -19 -1 -30 15 -28 3Z",
    white,
    black,
    2,
  );
  cut(
    "M-22 17Q-5 37 34 9Q4 53 -22 17M-10 6Q3 13 36 -6L24 6 20 3Q4 21 -10 6",
    white,
  );
  for (let i = 0; i < 9; i++)
    dot(((i * 13) % 36) - 15, -29 + ((i * 7) % 21), (i % 3) + 1, white);
}
function surf(p) {
  const { cut, dot, place } = p;
  dot(312, 42, 37, "#ff572c");
  for (let i = 0; i < 5; i++)
    place(0, i * 9, 1, 1, 0, () =>
      cut(
        "M5 44Q97 -18 171 19T319 25Q371 15 478 5Q340 27 305 49T149 34T5 44Z",
        ["#071f51", "#005acb", "#11bde5", white, "#07294a"][i],
      ),
    );
  for (const [x, y, s] of [
    [92, 45, 0.74],
    [190, 52, 0.97],
    [363, 48, 0.88],
    [429, 29, 0.47],
  ])
    place(x, y, s, s, -0.08, () => breaker(p));
}

function skull({ cut, mirror, dot, blend }) {
  const bone = blend(0, -42, 0, 37, white, "#efffeb", "#99f21a");
  cut(
    "M-9 -35L-47 -49 -38 -15 -44 -21 -29 5 -36 21 -19 26 -13 44 13 44 19 26 36 21 29 5 44 -21 38 -15 47 -49 9 -35Z",
    "#99ff0a",
    black,
    5,
  );
  cut(
    "M0 -41Q44 -42 29 -1L32 14 17 19 11 39H-11L-17 19 -32 14 -29 -1Q-44 -42 0 -41Z",
    bone,
    black,
    4,
  );
  mirror(() => {
    cut(
      "M4 3L29 -10Q25 18 10 11Z M1 8L8 22 1 19Z M10 17L30 10 13 24Z M3 43L5 26 8 43Z",
      black,
    );
    dot(17, 3, 3.8, "#9fff11");
  });
  cut("M0 -40L9 -26 3 -22 8 -13 -4 -24 3 -27 -6 -40Z", black);
}
function venom(p) {
  const { cut, dot, place } = p;
  cut(
    "M10 33L131 9 213 27 395 4 476 16 338 45 177 61 88 38Z",
    "#affd00",
    black,
    4,
  );
  for (let i = 0; i < 41; i++) {
    const x = 45 + ((73 * i) % 397),
      y = 12 + ((i * 31) % 47),
      h = 8 + ((i * 13) % 31);
    place(x, y, 1, h / 36, 0, () => {
      cut("M-9 0Q-3 2 -3 30L3 30Q2 3 10 0", "#acff09");
      dot(0, 30, 3.2, "#acff09");
    });
    dot(x + 5, 11 + ((i * 53) % 78), (i % 4) + 1, black);
  }
  place(304, 47, 1, 1, 0.1, () => skull(p));
}

function cobra({ cut, mirror, blend }) {
  cut(
    "M0 -46Q54 -40 39 2L12 37 0 46 -12 37 -39 2Q-54 -40 0 -46Z",
    blend(0, -45, 0, 43, "#bfff5e", "#04d598", "#025453"),
    black,
    6,
  );
  cut("M0 -29L28 -13 16 19 0 45 -16 19 -28 -13Z", black, "#ffe269", 2);
  mirror(() => {
    cut("M8 -33L36 -27 33 -7 24 -12Z", black);
    cut("M9 -26L30 -24 27 -15Z", "#ffce23");
    cut("M21 -28L26 -18 26 -27Z", black);
    cut("M3 0L24 -8 11 26 11 7Z", white, "#016955", 2);
    for (let i = 0; i < 3; i++)
      cut("M" + (39 - i * 6) + " " + (i * 9 - 2) + "l-9 5 -6 12Z", "#ffda3d");
  });
  cut("M0 25L3 37 10 47 0 42 -10 47 -3 37Z", "#ff243e");
}
function coils(p) {
  const { cut, place } = p;
  const snake =
    "M10 66Q115 -9 217 41T384 39Q423 18 492 17Q427 22 371 64Q303 101 198 61T10 66Z";
  cut(snake, black, "#ffd952", 7);
  cut(snake, "#069775", black, 4);
  for (let i = 0; i < 22; i++) {
    const t = i / 22,
      x = 65 + 330 * t,
      y = 48 - 20 * Math.cos((t - 0.12) * Math.PI * 1.9);
    place(x, y, 1, 1, 0.45 * Math.sin((t - 0.12) * Math.PI * 1.9), () =>
      cut("M-7 0L0 -9 7 0 0 8Z", "#063c46", "#9eff8c", 1.6),
    );
  }
  place(179, 47, 0.94, 0.94, -0.21, () => cobra(p));
}
function sunset({ cut, blend, dot, flash }) {
  dot(0, 0, 45, black);
  dot(
    0,
    0,
    41,
    blend(0, -42, 0, 32, "#fff567", "#ff6615", "#ff007f", "#6218ce"),
  );
  for (let i = 0; i < 5; i++)
    cut("M-42 " + (i * 7 - 9) + "h84v" + (1 + i * 0.8) + "h-84Z", black);
  cut("M-47 21L-19 -14 -5 0 2 -4 24 -23 47 21 4 42Z", "#1c1040", "#24feff", 2);
  cut(
    "M-42 19L-19 -12 -22 0 -15 -2 -6 15 24 -21 12 4 28 -5 39 16 25 9 2 28 -18 10Z",
    "#f82cb4",
  );
  cut("M-26 26L0 26 21 18 1 32Z", "#00f2ff");
  flash(-1, -24, 10);
  flash(-29, 15, 7);
}
function outrun(p) {
  const { cut, place, flash } = p;
  for (let i = 0; i < 5; i++)
    place(0, 18 + i * 14, 1, 1, 0, () =>
      cut(
        "M15 17L161 -7 212 8 347 -10 489 -14 339 1 210 22 161 8Z",
        ["#ffea57", "#ff751e", "#ff1883", "#9124ff", "#0fe6ff"][i],
        black,
        2,
      ),
    );
  place(306, 48, 1, 1, 0, () => sunset(p));
  for (let i = 0; i < 13; i++)
    flash(36 + ((i * 53) % 425), 10 + ((i * 29) % 80), 3 + (i % 6));
}

const artwork = [
  [inferno, wildfire],
  [ghost, wisp],
  [phoenix, feathers],
  [thunder, lightning],
  [shark, jaws],
  [blossom, sakura],
  [breaker, surf],
  [skull, venom],
  [cobra, coils],
  [sunset, outrun],
];
export const illustrated = (level) => !!artwork[level - 11];

export function drawBadge(canvas, level) {
  const p = pens(canvas.getContext("2d"));
  p.place(
    canvas.width / 2,
    canvas.height / 2,
    canvas.width / 108,
    canvas.height / 108,
    0,
    () => artwork[level - 11][0](p),
  );
}

// Hood centre, emblem length, roof centre and width in chassis metres.
// Keep the art clear of the windscreen and the open cockpits.
const layout = [
  [-1.77, 0.82, 0.16, 1.03],
  [-1.64, 0.96, 0.29, 1.25],
  [-1.79, 0.72, 0.43, 1.01],
  [-1.28, 1.18, 0.99, 0.74],
  [-1.48, 0.68, 0.3, 0.84],
  [-1.39, 1.22, 0.39, 0.98],
  [-1.84, 0.98, 0.07, 1.51],
  [-1.56, 0.62, 0.25, 1.02],
];
export function drawVinyl(canvas, level, kit) {
  const [crest, flank] = artwork[level - 11];
  const [hood, length, roof, width] = layout[kit];
  canvas.width = 1536;
  canvas.height = 1024;
  const c = canvas.getContext("2d"),
    p = pens(c);
  // Leave gutters around each projection for the lower mip levels.
  p.place(18, 700, 3, 3, 0, () => {
    c.beginPath();
    c.rect(-3, -4, 506, 108);
    c.clip();
    flank(p);
  });
  p.place(768, 320, 3, 3, 0, () => {
    for (const sign of [1, -1]) {
      c.save();
      c.translate(-250, -sign * 100);
      c.scale(1, sign * 0.47);
      c.beginPath();
      c.rect(0, 0, 500, 100);
      c.clip();
      flank(p);
      c.restore();
    }
    // The hot rod has an exposed engine. Its bonnet badge belongs on
    // the fuel deck instead. The single seater has a very narrow nose.
    if (kit !== 5)
      p.place(
        hood * 100,
        0,
        kit === 3 ? 0.4 : Math.min(width, length * 1.2),
        length,
        Math.PI / 2,
        () => crest(p),
      );
    const tail = [1.76, 1.8, 1.75, 1.79, 1.69, 1.52, 1.66, 1.56][kit];
    if (kit === 0) {
      // A pair of extractor vents leaves a narrower strip on each side.
      for (const side of [-1, 1])
        p.place(183, side * 41, 0.31, 0.63, -Math.PI / 2, () => crest(p));
    } else p.place(tail * 100, 0, 0.67, 0.56, -Math.PI / 2, () => crest(p));
    p.place(roof * 100, 0, width, width, -Math.PI / 2, () => crest(p));
  });
}
