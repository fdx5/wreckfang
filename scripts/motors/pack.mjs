// pack.mjs npzJsonDir out keys...  (raw arrays written by raw.py)
import { readFileSync as rd, writeFileSync as wr } from "node:fs";
import { MeshoptSimplifier as M, MeshoptEncoder as E } from "meshoptimizer";
await M.ready;
await E.ready;
const [d, out, ...keys] = process.argv.slice(2);
for (const k of keys) {
  const b = rd(`${d}/${k}.raw`);
  const ab = b.buffer.slice(b.byteOffset, b.byteOffset + b.length);
  const [n, t, na] = new Uint32Array(ab, 0, 3);
  const rad = new Float32Array(ab, 12, 1)[0];
  let o = 16;
  const F = (c) => {
    const a = new Float32Array(ab, o, n * c);
    o += 4 * n * c;
    return a;
  };
  const P = F(3),
    N = F(3),
    UV = F(2),
    K = F(1),
    W = F(1),
    AO = F(1);
  const ax = new Float32Array(ab, o, na * 3);
  o += na * 12;
  const I = new Uint32Array(ab, o, t * 3);
  const near = [],
    glass = [];
  for (let i = 0; i < I.length; i += 3)
    (K[I[i]] === 2 ? glass : near).push(I[i], I[i + 1], I[i + 2]);
  const attr = new Float32Array(n * 6);
  for (let i = 0; i < n; i++)
    attr.set(
      [
        N[3 * i],
        N[3 * i + 1],
        N[3 * i + 2],
        UV[2 * i] * 4,
        UV[2 * i + 1] * 4,
        K[i] * 3,
      ],
      i * 6,
    );
  const race = ["racer", "formula", "buggy", "hotrod"].includes(k);
  const cap = (race ? 60000 : 26000) * 3;
  let hi = new Uint32Array(near);
  if (hi.length > cap) {
    hi = M.simplifyWithAttributes(
      hi,
      P,
      3,
      attr,
      6,
      [0.5, 0.5, 0.5, 0.6, 0.6, 1],
      null,
      cap,
      0.004,
      [],
    )[0];
    for (let e = 0.006; race && hi.length > cap * 1.05 && e < 0.08; e *= 1.5) {
      hi = M.simplifyWithAttributes(
        hi,
        P,
        3,
        attr,
        6,
        [0.2, 0.2, 0.2, 0.25, 0.25, 1],
        null,
        cap,
        e,
        ["Prune"],
      )[0];
    }
  }
  // Far silhouette: weld positions so seams may collapse, leave the hidden
  // cabin out, then pick for each corner the source vertex that agrees with
  // the surface kind and the facing of the new triangle.
  const map = new Map(),
    wid = new Uint32Array(n),
    wp = [],
    cand = [];
  for (let i = 0; i < n; i++) {
    const key =
      Math.round(P[3 * i] * 250) +
      "," +
      Math.round(P[3 * i + 1] * 250) +
      "," +
      Math.round(P[3 * i + 2] * 250);
    let j = map.get(key);
    if (j === undefined) {
      j = cand.length;
      map.set(key, j);
      wp.push(P[3 * i], P[3 * i + 1], P[3 * i + 2]);
      cand.push([]);
    }
    wid[i] = j;
    cand[j].push(i);
  }
  const outer = [];
  for (let i = 0; i < I.length; i += 3) {
    const [x, y, z] = [I[i], I[i + 1], I[i + 2]];
    if (K[x] !== 2 && K[x] !== 0 && (AO[x] + AO[y] + AO[z]) / 3 < 0.17)
      continue;
    const a = wid[x],
      b = wid[y],
      c = wid[z];
    if (a !== b && b !== c && c !== a) outer.push(a, b, c);
  }
  const wpos = new Float32Array(wp);
  let how = "weld";
  let fw = M.simplify(
    new Uint32Array(outer),
    wpos,
    3,
    Math.min(outer.length, 4500),
    0.04,
    [],
  )[0];
  for (let e = 0.08; fw.length > 6000 && e < 0.7; e *= 1.6) {
    fw = M.simplify(new Uint32Array(fw), wpos, 3, 4500, e, [])[0];
    how = "e" + e.toFixed(2);
  }
  const far = [];
  const order = [0, 10, 2, 6, 5, 4, 9];
  for (let i = 0; i < fw.length; i += 3) {
    const v = [fw[i], fw[i + 1], fw[i + 2]],
      q = v.map((j) => wpos.subarray(3 * j, 3 * j + 3));
    const e = [0, 1, 2].map((c) => q[1][c] - q[0][c]),
      f = [0, 1, 2].map((c) => q[2][c] - q[0][c]);
    const m = [
      e[1] * f[2] - e[2] * f[1],
      e[2] * f[0] - e[0] * f[2],
      e[0] * f[1] - e[1] * f[0],
    ];
    const kind =
      order.find((k0) => v.every((j) => cand[j].some((c) => K[c] === k0))) ??
      order.find(
        (k0) => v.filter((j) => cand[j].some((c) => K[c] === k0)).length > 1,
      );
    for (const j of v) {
      let best = cand[j][0],
        s = -1e9;
      for (const c of cand[j]) {
        const w =
          (K[c] === kind ? 1e3 : 0) +
          (N[3 * c] * m[0] + N[3 * c + 1] * m[1] + N[3 * c + 2] * m[2]) /
            (Math.hypot(...m) + 1e-9);
        if (w > s) {
          s = w;
          best = c;
        }
      }
      far.push(best);
    }
  }
  const idx = new Uint32Array([...hi, ...glass, ...far]);
  const [remap, u] = M.compactMesh(idx);
  const pos = new Int16Array(u * 4),
    mis = new Int8Array(u * 4),
    uv = new Uint16Array(u * 2);
  const mx = 7;
  for (let i = 0; i < n; i++) {
    const j = remap[i];
    if (j === 0xffffffff) continue;
    for (let c = 0; c < 3; c++) {
      pos[4 * j + c] = Math.round((P[3 * i + c] / mx) * 32767);
      mis[4 * j + c] = Math.round(N[3 * i + c] * 127);
    }
    pos[4 * j + 3] =
      K[i] * 256 + Math.round(Math.min(1, Math.max(0, AO[i])) * 255);
    mis[4 * j + 3] = W[i];
    uv[2 * j] = Math.round(UV[2 * i] * 65535);
    uv[2 * j + 1] = Math.round(UV[2 * i + 1] * 65535);
  }
  const wide = u > 65535;
  const ix = wide ? idx : new Uint16Array(idx);
  const head = new Uint32Array(8);
  head.set([
    0x54454c46,
    u,
    hi.length,
    glass.length,
    far.length,
    na,
    wide ? 1 : 0,
  ]);
  new Float32Array(head.buffer)[7] = rad;
  const bufs = [head, ax, pos, mis, uv, ix].map((a) =>
    Buffer.from(a.buffer, a.byteOffset, a.byteLength),
  );
  const f = Buffer.concat(bufs);
  wr(`${out}/fleet-${k}.bin`, f);
  console.log(
    k,
    "v",
    u,
    "near",
    hi.length / 3,
    "glass",
    glass.length / 3,
    "far",
    far.length / 3,
    how,
    ((f.length / 1024) | 0) + "K",
  );
}
