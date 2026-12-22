"""Pack the Blender bough atlases for the runtime.

python scripts/pack-trees.py <bake folder> [names]
Writes tree-*.avif (colour with alpha), tree-*-n.avif (tile normals) and
tree-*.bin (interleaved position, normal, uv, shade plus index lists).
"""
import json, os, sys
from concurrent.futures import ThreadPoolExecutor
import cv2, numpy as np
from PIL import Image

src = sys.argv[1]
names = sys.argv[2:] or ["firb", "maple", "island", "jacaranda", "karee", "lucida"]
STRIP = 1024

def read(path):
    return np.asarray(Image.open(path).convert("RGBA"), np.float32) / 255

def bleed(rgb, alpha):
    # Extend leaf colour under transparent texels so mipmaps have no dark rims.
    total, weight = rgb * alpha[..., None], alpha.copy()
    for s in (2, 6, 20, 80):
        a = cv2.GaussianBlur(alpha, (0, 0), s)
        c = cv2.GaussianBlur(rgb * alpha[..., None], (0, 0), s)
        miss = weight < 0.02
        total[miss], weight[miss] = c[miss], a[miss]
    fill = total / np.maximum(weight, 1e-4)[..., None]
    return np.where(alpha[..., None] > 0.02, rgb, np.clip(fill, 0, 1))

def pack(name):
    d = np.load(f"{src}/{name}.npz")
    color, normal, ao = (read(f"{src}/{name}-{k}.png") for k in ("color", "normal", "ao"))
    h, w = color.shape[:2]
    alpha = color[..., 3]
    ao = cv2.resize(ao[..., 0], (w, h), interpolation=cv2.INTER_LINEAR)
    rgb = color[..., :3] * (0.42 + 0.58 * np.clip(ao * 1.15, 0, 1))[..., None]
    rgb, nrm = bleed(rgb, alpha), bleed(normal[..., :3], alpha)
    parts = [np.c_[d["pos"], d["nor"], d["uv"], d["shade"]]]
    near, far = [d["near"]], [d["far"]]
    if "trunk" in d:
        # Boles share the draw call. Their bark occupies a strip under the tiles.
        diff, bump = (np.asarray(Image.open(os.path.join(src, "..", str(p))).convert("RGB"), np.float32) / 255 for p in d["bark"])
        tile = lambda t: cv2.resize(t, (STRIP, STRIP), interpolation=cv2.INTER_AREA)
        reps = -(-w // STRIP)
        rgb = np.concatenate([rgb, np.concatenate([tile(diff)] * reps, 1)[:, :w]])
        nrm = np.concatenate([nrm, np.concatenate([tile(bump)] * reps, 1)[:, :w]])
        alpha = np.concatenate([alpha, np.ones((STRIP, w), np.float32)])
        H = h + STRIP
        parts[0][:, 7] = (parts[0][:, 7] * h + STRIP) / H
        # The atlas image runs top down while v runs upwards.
        base = len(parts[0])
        for key, into in (("trunk", near), ("stem", far)):
            v = d[key]
            u = v[:, 6] % 1.0001 if v[:, 6].max() > 1.01 else v[:, 6]
            t = v[:, 7] % 1.0001 if v[:, 7].max() > 1.01 else v[:, 7]
            uv = np.c_[np.clip(u, 0.002, 0.998) * STRIP / w, (1 - np.clip(t, 0.002, 0.998)) * STRIP / H]
            parts.append(np.c_[v[:, :3], v[:, 3:6], uv, np.full(len(v), 0.8)])
            into.append(d[key + "_i"] + base)
            base += len(v)
    verts = np.concatenate(parts).astype("<f4")
    size = float(verts[:, 1].max())
    near, far = np.concatenate(near).astype("<u2"), np.concatenate(far).astype("<u2")
    head = json.dumps(dict(vertices=len(verts), near=len(near), far=len(far), height=size)).encode()
    head += b" " * (-(len(head) + 4) % 4)
    with open(f"src/nature/tree-{name}.bin", "wb") as f:
        f.write(np.uint32(len(head)).tobytes() + head + verts.tobytes() + near.tobytes() + far.tobytes())
    to8 = lambda a: (np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)
    rgba = np.dstack([to8(rgb), to8(alpha)])
    Image.fromarray(rgba).save(f"src/nature/tree-{name}.avif", quality=62, speed=8)
    small = cv2.resize(nrm, None, fx=0.5, fy=0.5, interpolation=cv2.INTER_AREA)
    Image.fromarray(to8(small)).save(f"src/nature/tree-{name}-n.avif", quality=58, speed=8)
    kb = [os.path.getsize(f"src/nature/tree-{name}{s}") >> 10 for s in (".avif", "-n.avif", ".bin")]
    return f"{name}: {rgba.shape} verts {len(verts)} near {len(near)//3} far {len(far)//3} height {size:.2f} KB {kb} mean {rgb[alpha>.5].mean(0).round(3)}"

with ThreadPoolExecutor(3) as pool:
    for line in pool.map(pack, names):
        print(line)
