"""Bake the cumulus atlas used around the suspended course.

Each cell integrates a 3D density field front to back. Red holds sunlight
arriving from the left, green from the right, blue the light of the open sky.
Alpha is the coverage. The game mixes the channels for its own sun.
Usage: python scripts/bake-clouds.py src/cumulus.webp
"""
import os
import sys
from multiprocessing import Pool

import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, zoom
from scipy.spatial import cKDTree

# DRAFT=2 bakes at half size to judge the shapes.
DRAFT = int(os.environ.get("DRAFT", 1))
W, H, D = 512 // DRAFT, 320 // DRAFT, 192 // DRAFT
COLS, ROWS = 4, 4


def value_noise(rng, cells):
    grid = rng.random((cells[0] + 3, cells[1] + 3, cells[2] + 3))
    axes = [np.linspace(0.5, c + 0.5, n) for c, n in zip(cells, (H // 2, W // 2, D // 2))]
    return map_coordinates(grid, np.meshgrid(*axes, indexing="ij"), order=2)


def cells_noise(rng, density):
    """Inverted distance to scattered points: rounded billows."""
    h, w, d = H // 2, W // 2, D // 2
    size = np.array([1.0, w / h, d / h])
    n = int(density**3 * size.prod())
    points = rng.random((n, 3)) * (size + 0.4) - 0.2
    axes = [(np.arange(k) + 0.5) / h for k in (h, w, d)]
    q = np.stack(np.meshgrid(*axes, indexing="ij"), -1).reshape(-1, 3)
    dist, _ = cKDTree(points).query(q, workers=1)
    return np.clip(1 - dist.reshape(h, w, d) * density * 1.15, 0, 1)


def lobes(rng, kind):
    """Spheres (x, y, z, radius) that carry one species of cloud."""
    rows = []

    def heap(cx, cy, wide, tall, n, r0):
        # A pile of billows. Its underside is as uneven as its crown, only
        # shallower: no two lobes start from the same level.
        for _ in range(n):
            u = np.clip(rng.normal(0, 0.45), -1, 1)
            crown = (1 - abs(u) ** 1.7) * (0.55 + 0.45 * rng.random())
            v = rng.beta(1.1, 1.5) * crown
            r = r0 * (1.15 - 0.55 * v) * (0.7 + 0.6 * rng.random()) * (1 - 0.35 * abs(u))
            sag = 0.05 * rng.normal() + 0.07 * u * rng.normal()
            rows.append((cx + u * wide, cy + sag + v * tall, rng.normal(0, 0.1), r))

    if kind == "cumulus":
        heap(rng.normal(0, 0.06), 0.38, 0.5, 0.36, 34, 0.17)
        heap(rng.choice([-1, 1]) * 0.3, 0.37, 0.24, 0.14, 10, 0.12)
    elif kind == "tower":
        lean = rng.normal(0, 0.12)
        heap(0, 0.33, 0.42, 0.13, 18, 0.15)
        for i in range(5):
            t = i / 4
            heap(lean * t, 0.34 + 0.36 * t, 0.26 * (1 - 0.5 * t), 0.12, 8, 0.15 - 0.045 * t)
    elif kind == "bank":
        for i in range(5):
            x = (i / 4 - 0.5) * 1.0
            heap(x, 0.42 + rng.normal(0, 0.03), 0.22, 0.09 + 0.14 * rng.random(), 13, 0.118)
    elif kind == "puffs":
        for _ in range(4):
            heap(rng.uniform(-0.48, 0.48), rng.uniform(0.34, 0.62), 0.16, 0.12, 12, 0.095 + 0.04 * rng.random())
    else:  # shreds torn off by the wind
        tilt = rng.choice([-1, 1]) * rng.uniform(0.1, 0.3)
        for _ in range(34):
            x = rng.uniform(-0.55, 0.55)
            rows.append((x, 0.5 + tilt * x + rng.normal(0, 0.06), rng.normal(0, 0.08), rng.uniform(0.05, 0.11)))
    return rows


KINDS = ["cumulus", "bank", "tower", "puffs", "cumulus", "shreds", "bank", "cumulus",
         "puffs", "tower", "cumulus", "bank", "shreds", "cumulus", "puffs", "tower"]


def cloud(job):
    seed, kind = job
    rng = np.random.default_rng(seed)
    h, w, d = H // 2, W // 2, D // 2
    y, x, z = np.meshgrid(
        (h - 1 - np.arange(h)) / h, (np.arange(w) - w / 2) / h, (np.arange(d) - d / 2) / h,
        indexing="ij",
    )
    warp = value_noise(rng, (4, 7, 4)) - 0.5
    lift = value_noise(rng, (4, 7, 4)) - 0.5
    fold = value_noise(rng, (9, 15, 8)) - 0.5
    px, py, pz = x + 0.1 * warp, y + 0.09 * lift + 0.05 * fold, z + 0.12 * lift
    total = np.zeros(x.shape)
    for cx, cy, cz, r in lobes(rng, kind):
        q = 1 - np.sqrt((px - cx) ** 2 + ((py - cy) * 1.12) ** 2 + (pz - cz) ** 2) / r
        # A soft union: neighbours swell into one body instead of touching.
        total += np.exp(np.clip(q * np.sqrt(r) * 3.3, -6, 3) * 5)
    body = np.log(total + 1e-6) / 5
    billow = 0.6 * cells_noise(rng, 5) + 0.27 * cells_noise(rng, 11) + 0.13 * cells_noise(rng, 23)
    wisp = value_noise(rng, (24, 46, 30))
    thin = {"shreds": 0.5, "puffs": 0.15}.get(kind, 0.0)
    # Condensation thins out downwards. Frayed tufts hang below the body
    # instead of a level floor.
    under = np.clip((0.56 - y) / 0.3, 0, 1) * (0.0 if kind == "tower" else 1.0)
    fray = under * (0.24 * wisp + 0.2 * (fold + 0.5))
    billow = billow * (0.85 + 0.3 * wisp)
    density = np.clip(body * 1.15 + 1.5 * billow - 0.42 - (0.2 + thin) * wisp - fray, 0, 1)
    # Thin vapour around the billows takes the cut-out look off their rim.
    veil = np.clip(body * 0.5 + 0.5 * wisp + 0.35 * (fold + 0.5) - 0.18, 0, 1)
    density = np.maximum(density, 0.075 * veil**1.5)
    # Never let the frame of the picture cut a cloud.
    reach = np.sqrt((x / (0.5 * w / h - 0.03)) ** 4 + ((y - 0.5) / 0.47) ** 4)
    density *= np.clip((1 - reach) * 3.2, 0, 1)
    density = density**0.8 * (0.6 + 0.4 * wisp) * (1 - 0.45 * thin) * (1 - 0.35 * under)
    step = 1 / h
    sigma = 46 * step

    def shadow(dx, dy, dz, n=44, stride=2.0):
        total = np.zeros_like(density)
        grid = np.indices(density.shape).astype(np.float32)
        length = np.sqrt(dx * dx + dy * dy + dz * dz)
        for k in range(1, n, 2):
            s = k * stride / length * 0.5
            total += map_coordinates(
                density, [grid[0] - dy * s, grid[1] + dx * s, grid[2] + dz * s], order=1
            )
        depth = total * sigma * stride
        # Two lobes stand in for the many bounces inside a cloud.
        return 0.62 * np.exp(-0.62 * depth) + 0.38 * np.exp(-0.13 * depth)

    left = shadow(-0.72, 0.6, -0.42)
    right = shadow(0.72, 0.6, -0.42)
    sky = shadow(0.0, 1.0, 0.0, 30)
    powder = 1 - 0.5 * np.exp(-9 * density)
    out = np.zeros((h, w, 3))
    clear = np.ones((h, w))
    for k in range(d):
        a = 1 - np.exp(-density[:, :, k] * sigma * 1.5)
        gain = (clear * a)[..., None]
        light = np.stack([left[:, :, k], right[:, :, k], sky[:, :, k]], -1)
        out += gain * light * powder[:, :, k, None]
        clear *= 1 - a
    alpha = 1 - clear
    colour = out / np.maximum(alpha, 1e-3)[..., None]
    return colour, alpha


def main(path):
    atlas = np.zeros((ROWS * H, COLS * W, 4), np.float32)
    with Pool(8) as pool:
        clouds = pool.map(cloud, [(300 + i * 7, KINDS[i]) for i in range(ROWS * COLS)], 1)
    for i, (colour, alpha) in enumerate(clouds):
        tile = np.concatenate([colour, alpha[..., None]], -1)
        tile = zoom(tile, (2, 2, 1), order=2)
        edge = np.minimum.reduce([
            np.linspace(0, 24, W)[None, :].repeat(H, 0),
            np.linspace(24, 0, W)[None, :].repeat(H, 0),
            np.linspace(0, 14, H)[:, None].repeat(W, 1),
            np.linspace(14, 0, H)[:, None].repeat(W, 1),
        ])
        tile[..., 3] *= np.clip(edge, 0, 1)
        r, c = divmod(i, COLS)
        atlas[r * H:(r + 1) * H, c * W:(c + 1) * W] = tile
        print(i, float(alpha.max()), [round(float(v), 2) for v in colour[alpha > 0.5].mean(0)], flush=True)
    # Sixty-four even steps of coverage look smooth. Lossy alpha kept fifteen
    # and drew contour lines around every cloud.
    atlas[..., 3] = np.round(np.clip(atlas[..., 3], 0, 1) * 63) / 63
    image = Image.fromarray((np.clip(atlas, 0, 1) * 255 + 0.5).astype(np.uint8), "RGBA")
    image.save(path, quality=70, alpha_quality=100, method=6, exact=True)


if __name__ == "__main__":
    main(sys.argv[1])
