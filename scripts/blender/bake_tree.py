"""Bake a photoscanned tree into bough cards with Blender Cycles.

blender -b --factory-startup -P scripts/blender/bake_tree.py -- \
    <model folder> <glTF node> <clusters> <atlas width> <atlas height> <out> [bough bias]

Millions of leaf triangles are grouped into boughs. Every bough is laid
flat on one tile of an atlas for each of its two principal planes, keeping
its real depth, and the whole atlas is rendered in one orthographic view.
The runtime mesh samples those tiles from 3x3 grids that follow the mean
depth of the leaves, so the crown keeps its parallax and silhouette.
"""
import bpy, json, math, os, sys
import numpy as np

folder, node, K, AW, AH, out, *rest = sys.argv[sys.argv.index("--") + 1 :]
node, K, AW, AH = int(node), int(K), int(AW), int(AH)
bias = float(rest[0]) if rest else 1.0
name = os.path.basename(folder.rstrip("/\\"))
rng = np.random.default_rng(7)
doc = json.load(open(f"{folder}/{name}.gltf"))
blobs = [np.memmap(f"{folder}/{b['uri']}", np.uint8, "r") for b in doc["buffers"]]
TYPES = {5126: np.float32, 5125: np.uint32, 5123: np.uint16}
SIZE = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}


def accessor(i):
    a = doc["accessors"][i]
    v = doc["bufferViews"][a["bufferView"]]
    t, n = TYPES[a["componentType"]], SIZE[a["type"]]
    start = v.get("byteOffset", 0) + a.get("byteOffset", 0)
    raw = blobs[v["buffer"]][start : start + a["count"] * n * np.dtype(t).itemsize]
    return np.frombuffer(raw.tobytes(), t).reshape(-1, n)


def picture(index):
    tex = doc["textures"][index]
    return f"{folder}/{doc['images'][tex['source']]['uri']}"


parts = []
for p in doc["meshes"][doc["nodes"][node]["mesh"]]["primitives"]:
    mat = doc["materials"][p["material"]]
    slot = mat["pbrMetallicRoughness"]["baseColorTexture"]
    uv = accessor(p["attributes"][f"TEXCOORD_{slot.get('texCoord', 0)}"]).astype(np.float32)
    shift = slot.get("extensions", {}).get("KHR_texture_transform", {})
    uv = uv * np.array(shift.get("scale", [1, 1]), np.float32) + np.array(shift.get("offset", [0, 0]), np.float32)
    parts.append(
        dict(
            name=mat["name"],
            leaf=mat.get("alphaMode") == "BLEND",
            pos=accessor(p["attributes"]["POSITION"]),
            nor=accessor(p["attributes"]["NORMAL"]),
            uv=uv,
            tri=accessor(p["indices"]).reshape(-1, 3),
            map=picture(slot["index"]),
            bump=picture(mat["normalTexture"]["index"]),
        )
    )
# The part that reaches the ground is the bole. It stays a real mesh.
solid = [p for p in parts if not p["leaf"]]
bole = min(solid, key=lambda p: (round(float(p["pos"][:, 1].min()), 1), -np.ptp(p["pos"][:, 1])))
if len(solid) == 1 and "searsia" in name:
    bole = None  # one mesh holds every stem of a shrub
tops = [p for p in parts if p is not bole]
centers = [p["pos"][p["tri"]].mean(1) for p in tops]
leafy = np.concatenate([c for c, p in zip(centers, tops) if p["leaf"]])
pick = leafy[rng.choice(len(leafy), min(60000, len(leafy)), False)]
metric = np.array([1, bias, 1], np.float32)
means = pick[rng.choice(len(pick), K, False)]


def nearest(x):
    label = np.empty(len(x), np.int32)
    for i in range(0, len(x), 100000):
        d = ((x[i : i + 100000, None] - means[None]) * metric) ** 2
        label[i : i + 100000] = d.sum(2).argmin(1)
    return label


for _ in range(18):
    label = nearest(pick)
    for k in range(K):
        if (label == k).any():
            means[k] = pick[label == k].mean(0)
crown = leafy.mean(0)
reach = np.quantile(np.linalg.norm(pick - crown, axis=1), 0.97)
labels = [nearest(c) for c in centers]
cards = []
for k in range(K):
    pts = np.concatenate([p["pos"][p["tri"][l == k]].reshape(-1, 3) for p, l in zip(tops, labels)])
    if len(pts) < 60:
        continue
    pts = pts[rng.choice(len(pts), min(20000, len(pts)), False)]
    c = np.median(pts, 0)
    _, axes = np.linalg.eigh(np.cov((pts - c).T))
    away = c - crown
    away[1] *= 0.35
    away /= max(1e-6, np.linalg.norm(away))
    first = axes[:, 0]
    # The second plane faces the road, perpendicular to the flattest one.
    second = away - first * (away @ first)
    if np.linalg.norm(second) < 0.3:
        second = axes[:, 1]
    for level, n in enumerate((first, second / np.linalg.norm(second))):
        if n @ away < 0:
            n = -n
        up = np.array([0, 1, 0.0]) - n * n[1]
        if np.linalg.norm(up) < 0.25:
            up = away - n * (away @ n)
        if np.linalg.norm(up) < 0.05:
            up = axes[:, 2]
        up /= np.linalg.norm(up)
        right = np.cross(up, n)
        basis = np.stack([right, up, n])
        q = (pts - c) @ basis.T
        lo, hi = np.quantile(q[:, :2], 0.004, 0), np.quantile(q[:, :2], 0.996, 0)
        cards.append(dict(k=k, level=level, c=c, basis=basis, lo=lo, hi=hi))
print("cards", len(cards), "leaf triangles", len(leafy))


# Shelf-pack rectangles in metres with one texel density for the tree.
def pack(density):
    x = y = shelf = 0
    for card in sorted(cards, key=lambda c: -(c["hi"] - c["lo"])[1]):
        w, h = np.ceil((card["hi"] - card["lo"]) * density).astype(int) + 6
        if x + w > AW:
            x, y, shelf = 0, y + shelf, 0
        if w > AW or y + h > AH:
            return False
        card["rect"] = (x, y, int(w), int(h))
        x, shelf = x + w, max(shelf, h)
    return True


low, high = 4.0, 2000.0
for _ in range(24):
    mid = (low + high) / 2
    low, high = (mid, high) if pack(mid) else (low, mid)
density = low
pack(density)
print("texels per metre", round(density, 1))
owners = {}
for card in cards:
    owners.setdefault(card["k"], []).append(card)

scene = bpy.context.scene
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o)
alpha = bpy.data.images.load(os.path.abspath(f"{folder}/alpha.png"))
alpha.colorspace_settings.name = "Non-Color"
shaders = []
for p, group in zip(tops, labels):
    order = np.argsort(group, kind="stable")
    bounds = np.searchsorted(group[order], np.arange(K + 1))
    xyz, uvs, normals, relief = [], [], [], []
    for k, list_ in owners.items():
        t = p["tri"][order[bounds[k] : bounds[k + 1]]].ravel()
        if not len(t):
            continue
        for card in list_:
            q = (p["pos"][t] - card["c"]) @ card["basis"].T
            m = p["nor"][t] @ card["basis"].T
            m *= np.where(m[:, 2:] < 0, -1, 1)
            x, y, w, h = card["rect"]
            a = (q[:, :2] - card["lo"]) * density + 3
            # Drop stray twigs instead of letting them enter another tile.
            inside = ((a > 1) & (a < (w - 1, h - 1))).all(1).reshape(-1, 3).all(1).repeat(3)
            card.setdefault("depth", []).append(np.c_[a / (w, h), q[:, 2]][inside][::3])
            place = np.c_[a[:, 0] + x, a[:, 1] + y, q[:, 2] * density][inside]
            xyz.append(place.astype(np.float32))
            uvs.append(p["uv"][t][inside])
            normals.append(m[inside].astype(np.float32))
    xyz, uvs, normals = map(np.concatenate, (xyz, uvs, normals))
    n = len(xyz)
    mesh = bpy.data.meshes.new(p["name"])
    mesh.vertices.add(n)
    mesh.vertices.foreach_set("co", xyz.ravel())
    mesh.loops.add(n)
    mesh.loops.foreach_set("vertex_index", np.arange(n, dtype=np.int32))
    mesh.polygons.add(n // 3)
    mesh.polygons.foreach_set("loop_start", np.arange(0, n, 3, dtype=np.int32))
    layer = mesh.uv_layers.new(name="uv")
    flip = uvs.copy()
    flip[:, 1] = 1 - flip[:, 1]
    layer.uv.foreach_set("vector", flip.astype(np.float32).ravel())
    tone = mesh.attributes.new("tile_normal", "FLOAT_VECTOR", "POINT")
    tone.data.foreach_set("vector", (normals * 0.5 + 0.5).ravel())
    mesh.update()
    material = bpy.data.materials.new(p["name"])
    material.use_nodes = True
    tree = material.node_tree
    tree.nodes.clear()
    new, link = tree.nodes.new, tree.links.new
    image = new("ShaderNodeTexImage")
    image.image = bpy.data.images.load(os.path.abspath(p["map"]))
    emit, end = new("ShaderNodeEmission"), new("ShaderNodeOutputMaterial")
    attr = new("ShaderNodeAttribute")
    attr.attribute_name = "tile_normal"
    ao = new("ShaderNodeAmbientOcclusion")
    ao.samples, ao.inputs["Distance"].default_value = 1, 0.30 * reach * density
    if p["leaf"]:
        mask, clear, mix = new("ShaderNodeTexImage"), new("ShaderNodeBsdfTransparent"), new("ShaderNodeMixShader")
        mask.image = alpha
        link(mask.outputs["Color"], mix.inputs[0])
        link(clear.outputs[0], mix.inputs[1])
        link(emit.outputs[0], mix.inputs[2])
        link(mix.outputs[0], end.inputs[0])
    else:
        link(emit.outputs[0], end.inputs[0])
    mesh.materials.append(material)
    obj = bpy.data.objects.new(p["name"], mesh)
    scene.collection.objects.link(obj)
    shaders.append((tree, emit, {"color": image.outputs["Color"], "normal": attr.outputs["Vector"], "ao": ao.outputs["AO"]}))

camera = bpy.data.cameras.new("atlas")
camera.type, camera.ortho_scale = "ORTHO", max(AW, AH)
camera.clip_end = 1e5
eye = bpy.data.objects.new("atlas", camera)
eye.location = (AW / 2, AH / 2, 3e4)
scene.collection.objects.link(eye)
scene.camera = eye
scene.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "OPTIX"
prefs.get_devices()
for d in prefs.devices:
    d.use = d.type == "OPTIX"
scene.cycles.device = "GPU"
scene.cycles.use_denoising = False
scene.cycles.transparent_max_bounces = 48
scene.cycles.max_bounces = 0
scene.render.film_transparent = True
scene.render.resolution_x, scene.render.resolution_y = AW, AH
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.render.dither_intensity = 0
for kind, samples in (("color", 48), ("normal", 24), ("ao", 20)):
    for tree, emit, sockets in shaders:
        tree.links.new(sockets[kind], emit.inputs["Color"])
    scene.view_settings.view_transform = "Standard" if kind == "color" else "Raw"
    scene.cycles.samples = samples
    # Occlusion is smooth. Half resolution is enough and far quicker.
    scene.render.resolution_percentage = 50 if kind == "ao" else 100
    scene.render.filepath = os.path.abspath(f"{out}-{kind}.png")
    bpy.ops.render.render(write_still=True)

# Runtime mesh: 3x3 grids displaced to the mean leaf depth.
pos, nor, uv, shade, near, far = [], [], [], [], [], []
for card in cards:
    d = np.concatenate(card["depth"])
    x, y, w, h = card["rect"]
    size = card["hi"] - card["lo"]
    mean = float(np.median(d[:, 2]))
    base = len(pos)
    for j in range(3):
        for i in range(3):
            u, v = i / 2, j / 2
            weight = np.exp(-(((d[:, 0] - u) ** 2 + (d[:, 1] - v) ** 2) / 0.05))
            z = (weight @ d[:, 2] + 6 * mean) / (weight.sum() + 6)
            local = np.array([(u * w - 3) / density + card["lo"][0], (v * h - 3) / density + card["lo"][1], z])
            q = card["c"] + local @ card["basis"]
            pos.append(q)
            soft = (q - crown) * (1, 0.8, 1)
            soft = soft / max(1e-5, np.linalg.norm(soft)) + 0.7 * card["basis"][2]
            nor.append(soft / np.linalg.norm(soft))
            uv.append(((x + 0.5 + u * (w - 1)) / AW, (y + 0.5 + v * (h - 1)) / AH))
            depth = np.linalg.norm(q - crown) / reach
            shade.append(np.clip(0.28 + 0.72 * depth**1.4, 0.2, 1))
    for j in range(2):
        for i in range(2):
            a = base + j * 3 + i
            near += [a, a + 1, a + 3, a + 3, a + 1, a + 4]
    if card["level"] == 1:
        far += [base, base + 2, base + 6, base + 6, base + 2, base + 8]
data = dict(pos=np.array(pos, np.float32), nor=np.array(nor, np.float32), uv=np.array(uv, np.float32),
            shade=np.array(shade, np.float32), near=np.array(near), far=np.array(far),
            up=np.array([c["basis"][1] for c in cards for _ in range(9)], np.float32))
if bole:
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o)
    mesh = bpy.data.meshes.new("bole")
    mesh.from_pydata(bole["pos"].tolist(), [], bole["tri"].tolist())
    layer = mesh.uv_layers.new(name="uv")
    layer.uv.foreach_set("vector", bole["uv"][bole["tri"].ravel()].ravel())
    obj = bpy.data.objects.new("bole", mesh)
    scene.collection.objects.link(obj)
    bpy.context.view_layer.objects.active = obj
    for label_, count in (("trunk", 1500), ("stem", 220)):
        obj.modifiers.clear()
        weld = obj.modifiers.new("weld", "WELD")
        weld.merge_threshold = 1e-5
        m = obj.modifiers.new("reduce", "DECIMATE")
        m.ratio = min(1, count / len(bole["tri"]))
        m.use_collapse_triangulate = True
        done = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
        n = len(done.loops)
        index, normal, coords = np.empty(n, np.int32), np.empty(len(done.vertices) * 3, np.float32), np.empty(n * 2, np.float32)
        done.loops.foreach_get("vertex_index", index)
        done.vertices.foreach_get("normal", normal)
        done.uv_layers[0].uv.foreach_get("vector", coords)
        place = np.empty(len(done.vertices) * 3, np.float32)
        done.vertices.foreach_get("co", place)
        full = np.c_[place.reshape(-1, 3)[index], normal.reshape(-1, 3)[index], coords.reshape(-1, 2)]
        verts, inverse = np.unique(full.round(5), axis=0, return_inverse=True)
        data[label_], data[label_ + "_i"] = verts.astype(np.float32), inverse.ravel()
        obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh_clear()
    data["bark"] = np.array([bole["map"], bole["bump"]])
np.savez(out + ".npz", crown=crown, reach=reach, **data)
print("near", len(near) // 3, "far", len(far) // 3, "bole", len(data.get("trunk_i", [])) // 3)
