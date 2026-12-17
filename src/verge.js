import * as T from "three";
import { texture } from "./car.js";

const { sin, cos, abs } = Math;
function hash(i) {
  return abs(sin(i * 13.73 + 23.67) * 43857.343) % 1;
}
const colors = [
  "#47311f",
  "#70502c",
  "#ac7841",
  "#a29458",
  "#e0ad59",
  "#ffd689",
];

// Draw a branching spray, sagebrush, dry stems and a young pine into one atlas.
// The individual crown layers are distributed in 3D, with the gaps preserved for shadows.
function foliageAtlas() {
  return texture(1024, 1024, (c) => {
    let seed = 336;
    const random = () => hash(++seed);
    const line = (x, y, u, v, width, color) => {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(u, v);
      c.stroke();
    };
    function twig(x, y, X, Y, w, level) {
      const dx = X - x,
        dy = Y - y;
      line(x, y, X, Y, w, level > 1 ? "#392b1a" : "#273629");
      for (let s of [-1, 1]) {
        for (let j = 0; j < (level > 0 ? 10 : 19); j++) {
          const t = 0.087 + 0.89 * random(),
            a = x + t * dx,
            b = y + t * dy;
          const u = 0.22 + 0.16 * random(),
            v = s * (0.09 + 0.31 * random()) * (1.13 - 0.65 * t);
          const ex = a + dx * u - dy * v,
            ey = b + dy * u + dx * v;
          if (level > 0) twig(a, b, ex, ey, w * 0.52, level - 1);
          else
            line(
              a,
              b,
              ex,
              ey,
              1.3 + random() * 3.3,
              [
                "#233226",
                "#364834",
                "#435943",
                "#556140",
                "#758052",
                "#98a161",
              ][Math.floor(random() * 6)],
            );
        }
      }
    }
    c.save();
    c.beginPath();
    c.rect(0, 0, 512, 512);
    c.clip();
    twig(253, 514, 259, 159, 11, 2);
    for (let i = -1; i <= 1; i += 2) twig(251, 473, 254 + i * 163, 248, 6, 2);
    c.restore();
    c.save();
    c.translate(512, 0);
    c.beginPath();
    c.rect(0, 0, 512, 512);
    c.clip();
    for (let j = 0; j < 98; j++) {
      const angle = random() * 2.48 - 1.24,
        len = random() * 141 + 96;
      const x = 246 + sin(angle) * len,
        y = 503 - cos(angle) * len * 1.55;
      line(256, 512, x, y, 2.4, colors[j % 3]);
      for (let i = 0; i < 29; i++) {
        const a = random() * Math.PI * 2,
          d = random() * 49;
        const u = x + cos(a) * d,
          v = y + sin(a) * d;
        line(x, y, u, v, 1.6, colors[j % 3]);
        line(
          u,
          v,
          u + cos(a) * 17,
          v - 10 + sin(a) * 11,
          5 + random() * 5,
          ["#43442b", "#65582a", "#817937", "#868647", "#aea061", "#d0b975"][
            Math.floor(random() * 4 + (y < 271 ? 1.92 : 0))
          ],
        );
      }
    }
    c.restore();
    c.save();
    c.translate(0, 512);
    for (let j = 0; j < 390; j++) {
      const x = 50 + random() * 412,
        y = 35 + random() * 367 + abs(x - 256) * 0.52;
      const a = 256 + (x - 256) * 0.65;
      c.beginPath();
      c.moveTo(a, 512);
      c.quadraticCurveTo(a, 330, x, y);
      c.lineWidth = random() * 4.7 + 1;
      c.strokeStyle = colors[Math.floor(random() * 6)];
      c.stroke();
      if (j % 4 === 0) line(x, y, x + (x - a) * 0.17, y - 19, 4, colors[5]);
    }
    c.restore();
    c.save();
    c.translate(512, 512);
    line(258, 511, 253, 24, 9, "#31291a");
    for (let j = 0; j < 78; j++) {
      const y = 38 + j * 5.51,
        w = (0.48 + random() * 0.54) * (0.47 * y + 9);
      twig(255, y, 255 + w * (j % 2 ? 1 : -1), y - 5 + random() * 26, 4, 1);
    }
    c.restore();
  });
}
export function vegetation() {
  const mat = new T.MeshLambertMaterial({
    map: foliageAtlas(),
    alphaTest: 0.32,
    side: T.DoubleSide,
    vertexColors: true,
  });
  mat.forceSinglePass = true;
  return mat;
}

export function verge(
  track,
  group,
  first,
  end,
  span,
  leaves,
  plain,
  quad,
  slab,
) {
  const pine = track.id === 2;
  const seed = track.id * 9871;
  const card = (center, ang, width, h, tile, tint, bow = 0) => {
    const tangent = new T.Vector3(cos(ang), 0, sin(ang));
    const a = center.clone().addScaledVector(tangent, -width),
      b = center.clone().addScaledVector(tangent, width);
    const rise = new T.Vector3(-sin(ang) * bow, h, cos(ang) * bow);
    const x = (tile % 2) * 0.5,
      y = tile < 2 ? 0.5 : 0;
    quad(
      leaves,
      a,
      b,
      b.clone().add(rise),
      a.clone().add(rise),
      [x + 0.003, y + 0.003, x + 0.497, y + 0.497],
      tint,
    );
  };
  const plant = (i, x, base, w, h, tile, col) => {
    const center = track.roadside(i, x, base);
    for (let j = 0; j < 3; j++)
      card(center, j * 1.047 + hash(i) * 3, w, h, tile, col);
  };
  for (let i = first; i < end; i++) {
    if (i < 87 || i > track.length - 88 || (i >= span[0] && i < span[1]))
      continue;
    for (const side of [-1, 1]) {
      const n = i + seed + side * 1291;
      const t = track.at(i);
      if (i % 2 === 0 || t.dirt) {
        const a = hash(n) * 3;
        for (let k = 0; k < (t.dirt ? 3 : 2); k++) {
          const w = 0.33 + hash(n + 64 * k) * 0.74;
          const bush = hash(n * 43 + k) > 0.48;
          plant(
            i + k * 0.44,
            side * (9.79 + a + k * 1.22),
            -0.19,
            w,
            w * (bush ? 1.41 : 1.05),
            bush ? 1 : 2,
            pine ? 0x829f73 : 0xffdeb3,
          );
        }
      }
      if (!pine) {
        if (n % 13 === 0) {
          const w = 1.45 + hash(n) * 1.39;
          plant(
            i,
            side * (13 + hash(n + 84) * 5),
            -0.53,
            w,
            w * 1.29,
            1,
            0xffe9bc,
          );
        }
        continue;
      }
      if (i % 3 === 0)
        plant(
          i,
          side * (20 + hash(n + 89) * 5),
          -2,
          4 + hash(n) * 3,
          11 + hash(n + 838) * 16,
          3,
          0x819390,
        );
      if (n % 7 !== 0 || hash(n + 7) < 0.14) continue;
      const x = side * (13.5 + hash(n + 87) * 5.5);
      const h = 7 + hash(n) * 13;
      slab(i, x, -1.4, 0.31, h * 0.94, 0.31, 0x38281c);
      const p = track.roadside(i, x, -0.84);
      for (let level = 0; level < 15; level++) {
        const t = level / 15;
        const w = h * (0.207 - 0.161 * t) * (0.65 + 0.42 * hash(n + level));
        for (let b = 0; b < 5; b++) {
          const ang = level * 1.61 + b * 1.257 + hash(n + b) * 0.18;
          const root = p
            .clone()
            .addScaledVector(
              track.at(i).u,
              h * (0.198 + 0.78 * t + 0.06 * hash(b + level * 4)),
            );
          card(
            root,
            ang,
            w * 0.63,
            w * (t * 0.45 - 0.68 + hash(level * 53 + b) * 0.77),
            0,
            level < 4 ? 0x9eaba6 : 0xdde3c0,
            w,
          );
        }
      }
      for (let j = 0; j < 3; j++)
        card(
          p.clone().addScaledVector(t.u, h * 0.075),
          j * 1.047,
          h * 0.144,
          h * 0.96,
          3,
          0x899783,
        );
      for (let j = 0; j < 3; j++)
        card(
          p.clone().addScaledVector(t.u, h * 0.78),
          j * 1.047,
          h * 0.061,
          h * 0.27,
          3,
          0xdfeeca,
        );
    }
  }
  // Scatter gravel at the outer tyre line. A single instanced draw per chunk.
  const matrices = [],
    tints = [],
    dummy = new T.Object3D();
  for (let i = first; i < end; i++) {
    const dirt = track.at(i).dirt;
    if (!dirt && i % 3 !== 0) continue;
    for (let j = 0; j < (dirt ? 11 : 2); j++) {
      const n = i * 62 + j * 9.854;
      const x =
        (j % 2 ? 1 : -1) *
        (dirt ? 5.68 + 3.52 * hash(n) : 7.43 + 0.66 * hash(n));
      const size = dirt ? 0.023 + hash(n + 13) ** 3 * 0.127 : 0.028;
      const y = dirt ? 0.087 * T.MathUtils.smoothstep(abs(x), 6.55, 9.45) : 0;
      dummy.position.copy(track.roadside(i + hash(n + 39), x, y));
      dummy.rotation.set(0.21, hash(n + 9) * 6, 0.14);
      dummy.scale.set(size, 0.67 * size, size * 0.79);
      dummy.updateMatrix();
      matrices.push(dummy.matrix.clone());
      tints.push(
        new T.Color(pine ? 0x979186 : 0xba8860).multiplyScalar(
          0.36 + hash(n + 8),
        ),
      );
    }
  }
  const gravel = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshLambertMaterial(),
    matrices.length,
  );
  matrices.forEach((m, i) => {
    gravel.setMatrixAt(i, m);
    gravel.setColorAt(i, tints[i]);
  });
  gravel.userData.skipProbe = true;
  gravel.name = "loose-gravel";
  gravel.receiveShadow = true;
  group.add(gravel);
}
