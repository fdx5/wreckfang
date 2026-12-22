"""Convert Poly Haven .hdr skies to compact HDR panoramas for the dome.

python scripts/bake-sky.py <folder with .hdr files>
Rows span -4..90 degrees of elevation and the sun sits in the centre column.
Texels hold sqrt(c / (1 + c)), which keeps highlights in eight bits.
"""
import os, sys
from concurrent.futures import ThreadPoolExecutor
os.environ["OPENCV_IO_ENABLE_OPENEXR"] = "1"
import cv2, numpy as np
from PIL import Image

W, H, LOW = 6144, 1536, -4.0
# file, course sun elevation, mean radiance near the horizon, keep the sun disc
SKIES = [
    ("qwantani_late_afternoon", 15.5, 0.60, True),
    ("kloppenheim_07", None, 0.50, False),
    ("overcast_soil", None, 0.40, False),
    ("kloofendal_38d_partly_cloudy", 30.8, 0.66, True),
    ("kloofendal_28d_misty", 23.7, 0.62, True),
    ("kloofendal_48d_partly_cloudy", 30.0, 0.62, True),
]

def convert(id):
    name, elevation, level, disc = SKIES[id]
    src = cv2.imread(f"{sys.argv[1]}/{name}.hdr", cv2.IMREAD_UNCHANGED)[:, :, ::-1]
    h, w = src.shape[:2]
    luma = cv2.GaussianBlur(src @ np.array([0.2126, 0.7152, 0.0722], np.float32), (0, 0), w / 700)
    y, x = np.unravel_index(luma[: h // 2].argmax(), luma[: h // 2].shape)
    source = 90 - 180 * (y + 0.5) / h
    e = LOW + (90 - LOW) * (np.arange(H)[::-1] + 0.5) / H
    if elevation:
        # Move the photographed sun to the course light without a kink.
        e = np.where(e > 0, np.interp(e, [0, elevation, 90], [0, source, 90]), e)
        e = np.r_[e[:1], cv2.GaussianBlur(e[None].astype(np.float32), (0, 0), 40)[0][1:]] if abs(source - elevation) > 2 else e
    rows = (90 - e) / 180 * h - 0.5
    cols = ((np.arange(W) + 0.5) / W - 0.5) * w + x
    mx, my = np.meshgrid(cols.astype(np.float32) % w, rows.astype(np.float32))
    pad = np.concatenate([src, src[:, :8]], 1)
    out = cv2.remap(pad, mx, my, cv2.INTER_AREA if w > W else cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    out = np.maximum(out, 0)
    band = out[int(H * 0.5) : int(H * 0.93)] @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    out *= level / np.median(band)
    code = np.sqrt(np.minimum(out, 40) / (1 + np.minimum(out, 40)))
    rng = np.random.default_rng(id)
    code = code * 255 + rng.random(code.shape, np.float32) - 0.5
    img = Image.fromarray(np.clip(code.round(), 0, 255).astype(np.uint8))
    path = f"src/nature/sky-{id}.avif"
    img.save(path, quality=90, speed=5, subsampling="4:4:4")
    return f"{name}: sun {source:.1f} deg, {os.path.getsize(path) >> 10} KB, zenith {out[:200].mean((0, 1)).round(2)}, horizon {out[-200:-90].mean((0, 1)).round(2)}"

with ThreadPoolExecutor(3) as pool:
    for line in pool.map(convert, range(6)):
        print(line)
