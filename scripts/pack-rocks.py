"""Pack the 4K rock scans: python scripts/pack-rocks.py <folder with glTF downloads>"""
import os, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

names = {"crag": "namaqualand_cliff_01", "bluff": "namaqualand_cliff_02", "headland": "coastal_cliff_02"}

def pack(job):
    key, name, part = job
    out = f"src/rocks/rock-{key}-{part}.avif"
    im = Image.open(f"{sys.argv[1]}/{name}/textures/{name}_{part}_4k.jpg").convert("RGB")
    im.save(out, quality=52 if part == "diff" else 50, speed=8)
    return f"{out} {im.size} {os.path.getsize(out) >> 10} KB"

with ThreadPoolExecutor(3) as pool:
    for line in pool.map(pack, [(k, n, p) for k, n in names.items() for p in ("diff", "nor_gl")]):
        print(line)
