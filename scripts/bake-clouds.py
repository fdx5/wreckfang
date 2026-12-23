"""Bake the cumulus atlas used around the suspended course.

Each cell integrates a 3D density field front to back. Red holds sunlight
arriving from the left, green from the right, blue the light of the open sky.
Alpha is the coverage. The game mixes the channels for its own sun.
Usage: python scripts/bake-clouds.py src/cumulus.webp
"""
import sys
from multiprocessing import Pool

import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, zoom
from scipy.spatial import cKDTree

W, H, D = 512, 256, 176
COLS, ROWS = 2, 4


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


def cloud(seed):
    rng = np.random.default_rng(seed)
    h, w, d = H // 2, W // 2, D // 2
    y, x, z = np.meshgrid(
        (h - 1 - np.arange(h)) / h, (np.arange(w) - w / 2) / h, (np.arange(d) - d / 2) / h,
        indexing="ij",
    )
    warp = value_noise(rng, (4, 8, 5)) - 0.5
    lift = value_noise(rng, (3, 6, 4)) - 0.5
    x, z = x + 0.16 * warp, z + 0.16 * lift
    # Towers of different height on one flat condensation level.
    body = np.full(x.shape, -9.0)
    towers = rng.integers(4, 7)
    for i in range(towers):
        cx = (i / (towers - 1) - 0.5) * 1.25 + rng.normal(0, 0.05)
        cz = rng.normal(0, 0.12)
        top = (0.3 + 0.42 * rng.random()) * (1 - 0.75 * abs(cx) ** 1.6)
        wide = 0.21 + 0.13 * rng.random()
        for t in np.linspace(0, 1, 4):
            r = wide * (1.05 - 0.42 * t)
            cy = 0.17 + top * t
            q = 1 - np.sqrt((x - cx) ** 2 + ((y - cy) * 1.1) ** 2 + (z - cz) ** 2) / r
            body = np.maximum(body, q * r * 5)
    billow = 0.6 * cells_noise(rng, 5) + 0.27 * cells_noise(rng, 11) + 0.13 * cells_noise(rng, 23)
    wisp = value_noise(rng, (24, 46, 30))
    base = np.clip((y - 0.1 - 0.035 * wisp) * 16, 0, 1)
    density = np.clip(body * 1.15 + 1.55 * billow - 0.52 - 0.22 * wisp, 0, 1) * base
    density = density**0.8 * (0.65 + 0.35 * wisp)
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
    with Pool(4) as pool:
        clouds = pool.map(cloud, [100 + i * 7 for i in range(ROWS * COLS)], 1)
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
    image = Image.fromarray((np.clip(atlas, 0, 1) * 255 + 0.5).astype(np.uint8), "RGBA")
    image.save(path, quality=88, method=6, exact=True)


if __name__ == "__main__":
    main(sys.argv[1])
