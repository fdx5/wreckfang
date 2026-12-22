"""Render one scanned tree under an open sky for distant slopes.
blender -b --factory-startup -P render_impostor.py -- <folder> <node> <width> <height> <out.png>"""
import bpy, json, os, sys
import numpy as np
from mathutils import Vector
folder, node, W, H, out = sys.argv[sys.argv.index("--") + 1 :]
node, W, H = int(node), int(W), int(H)
name = os.path.basename(folder)
doc = json.load(open(f"{folder}/{name}.gltf"))
blobs = [np.memmap(f"{folder}/{b['uri']}", np.uint8, "r") for b in doc["buffers"]]
T = {5126: np.float32, 5125: np.uint32, 5123: np.uint16}
S = {"SCALAR": 1, "VEC2": 2, "VEC3": 3}
def acc(i):
    a = doc["accessors"][i]; v = doc["bufferViews"][a["bufferView"]]; t = T[a["componentType"]]; n = S[a["type"]]
    o = v.get("byteOffset", 0) + a.get("byteOffset", 0)
    return np.frombuffer(blobs[v["buffer"]][o : o + a["count"] * n * np.dtype(t).itemsize].tobytes(), t).reshape(-1, n)
scene = bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
lo, hi = np.full(3, 1e9), np.full(3, -1e9)
for p in doc["meshes"][doc["nodes"][node]["mesh"]]["primitives"]:
    mat = doc["materials"][p["material"]]; leaf = mat.get("alphaMode") == "BLEND"
    slot = mat["pbrMetallicRoughness"]["baseColorTexture"]; tr = slot.get("extensions", {}).get("KHR_texture_transform", {})
    pos = acc(p["attributes"]["POSITION"]); idx = acc(p["indices"]).ravel().astype(np.int32)
    uv = acc(p["attributes"][f"TEXCOORD_{slot.get('texCoord',0)}"]) * np.array(tr.get("scale", [1, 1])) + np.array(tr.get("offset", [0, 0]))
    lo, hi = np.minimum(lo, pos.min(0)), np.maximum(hi, pos.max(0))
    me = bpy.data.meshes.new(name); n = len(idx)
    me.vertices.add(len(pos)); me.vertices.foreach_set("co", np.c_[pos[:, 0], -pos[:, 2], pos[:, 1]].astype(np.float32).ravel())
    me.loops.add(n); me.loops.foreach_set("vertex_index", idx)
    me.polygons.add(n // 3); me.polygons.foreach_set("loop_start", np.arange(0, n, 3, dtype=np.int32))
    c = uv[idx].astype(np.float32); c[:, 1] = 1 - c[:, 1]
    me.uv_layers.new(name="uv").uv.foreach_set("vector", c.ravel()); me.update()
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); new, link = t.nodes.new, t.links.new
    tex = new("ShaderNodeTexImage"); tex.image = bpy.data.images.load(os.path.abspath(f"{folder}/{doc['images'][doc['textures'][slot['index']]['source']]['uri']}"))
    d, end = new("ShaderNodeBsdfDiffuse"), new("ShaderNodeOutputMaterial"); link(tex.outputs[0], d.inputs[0]); last = d
    if leaf:
        tl, mix, clear, cut, a = new("ShaderNodeBsdfTranslucent"), new("ShaderNodeMixShader"), new("ShaderNodeBsdfTransparent"), new("ShaderNodeMixShader"), new("ShaderNodeTexImage")
        mix.inputs[0].default_value = 0.4; link(tex.outputs[0], tl.inputs[0]); link(d.outputs[0], mix.inputs[1]); link(tl.outputs[0], mix.inputs[2])
        a.image = bpy.data.images.load(os.path.abspath(f"{folder}/alpha.png")); a.image.colorspace_settings.name = "Non-Color"
        link(a.outputs[0], cut.inputs[0]); link(clear.outputs[0], cut.inputs[1]); link(mix.outputs[0], cut.inputs[2]); last = cut
    link(last.outputs[0], end.inputs[0]); me.materials.append(m)
    o = bpy.data.objects.new(name, me); scene.collection.objects.link(o)
cam = bpy.data.cameras.new("c"); cam.type = "ORTHO"
wide, tall = float(hi[0] - lo[0]), float(hi[1]); cam.ortho_scale = max(tall * max(W / H, 1), wide * max(H / W, 1)) * 1.02
eye = bpy.data.objects.new("c", cam); scene.collection.objects.link(eye); scene.camera = eye
mid = Vector(((lo[0] + hi[0]) / 2, 0, cam.ortho_scale * (H / max(W, H)) / 2 - 0.01)); eye.location = mid + Vector((0, -80, 6)); eye.rotation_euler = (mid - eye.location).to_track_quat("-Z", "Y").to_euler(); cam.clip_end = 300
w = bpy.data.worlds.new("w"); scene.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.9, 1, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.75
s = bpy.data.lights.new("s", "SUN"); s.energy = 1.7; s.angle = 0.35; so = bpy.data.objects.new("s", s); so.rotation_euler = (0.75, 0.1, 0); scene.collection.objects.link(so)
scene.render.engine = "CYCLES"; pr = bpy.context.preferences.addons["cycles"].preferences; pr.compute_device_type = "OPTIX"; pr.get_devices()
for dv in pr.devices: dv.use = dv.type == "OPTIX"
scene.cycles.device = "GPU"; scene.cycles.samples = 64; scene.cycles.transparent_max_bounces = 32; scene.cycles.max_bounces = 3
scene.render.film_transparent = True; scene.render.resolution_x, scene.render.resolution_y = W, H; scene.view_settings.view_transform = "Standard"
scene.render.image_settings.color_mode = "RGBA"; scene.render.filepath = os.path.abspath(out); bpy.ops.render.render(write_still=True)
