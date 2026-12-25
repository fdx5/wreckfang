"""Blender 5.2. Four metre cast barrier, tangent XY and occluded reflectance.

blender -b -P scripts/blender/bake_cast.py
Encode cast.png as 4:4:4 AVIF in src/cast-wall.avif, without a colour transform.
"""
from pathlib import Path
import runpy

import bpy
import numpy as np


def form():
    # One five-millimetre grid with extra geometry outside the image gate
    # so occlusion at a joint sees the adjoining pour.
    rng = np.random.default_rng(2512)
    x, y = np.meshgrid(np.arange(-412, 413) / 200, np.arange(-12, 213) / 200)
    rows, cols = x.shape
    h = rng.normal(0, .00041, x.shape)
    albedo = rng.normal(.58, .034, x.shape)

    def ramp(t):
        k = np.clip(t, 0, 1)
        return k * k * (3 - 2 * k)

    # Bevels, form panel seams, and a narrow horizontal casting flash.
    joint = np.abs(np.abs(x) - 2)
    h -= .019 * ramp((.034 - joint) / .03)
    h -= .0038 * np.exp(-((np.abs(x) - 1.48) / .005) ** 2)
    h += .0028 * np.exp(-((y - .316 + .002 * np.sin(7 * x)) / .005) ** 2)
    for u in [-1.05, 1.05]:
        for v in [.385, .765]:
            radius = np.hypot(x - u, y - v)
            h -= .012 * ramp((.043 - radius) / .018)
            h -= .023 * ramp((.021 - radius) / .009)
            albedo -= .21 * ramp((.033 - radius) / .016)

    # Broken edges and air voids left by demoulding. Local stamps keep
    # construction time independent of the resolution outside each pit.
    for k in range(2140):
        i = rng.integers(14, rows - 14)
        j = rng.integers(14, cols - 14)
        r = rng.uniform(.003, .013)
        if k < 97:
            i = rng.choice([70, 181]) + rng.integers(-3, 4)
            r = rng.uniform(.012, .042)
        patch = np.s_[i - 11:i + 12, j - 14:j + 15]
        d = np.hypot((x[patch] - x[i, j]) * rng.uniform(.55, 1.14),
                     (y[patch] - y[i, j]) * rng.uniform(.94, 1.67))
        cut = ramp(1.45 - d / r + rng.normal(0, .153, d.shape))
        h[patch] -= cut * min(.014, r * .72)
        albedo[patch] -= cut * rng.uniform(.04, .21)

    mesh = bpy.data.meshes.new('Form ties and spalled shoulders')
    vertices = np.stack((x, y - .5, h), axis=-1).astype('f')
    start = np.arange(x.size).reshape(x.shape)[:-1, :-1].ravel()
    corners = (start[:, None] + [0, 1, cols + 1, cols]).astype('i')
    mesh.vertices.add(x.size)
    mesh.vertices.foreach_set('co', vertices.ravel())
    mesh.loops.add(corners.size)
    mesh.loops.foreach_set('vertex_index', corners.ravel())
    mesh.polygons.add(len(start))
    mesh.polygons.foreach_set('loop_start', np.arange(len(start), dtype='i') * 4)
    mesh.polygons.foreach_set('use_smooth', np.ones(len(start), dtype=bool))
    mesh.update(calc_edges=True)
    attr = mesh.attributes.new('mineral', 'FLOAT', 'POINT')
    attr.data.foreach_set('value', np.clip(albedo, .12, 1).astype('f').ravel())
    return mesh


def setup(out=None):
    lib = runpy.run_path(str(Path(__file__).with_name('bake_chip.py')))
    scene = bpy.data.scenes.new('WRECKFANG | Cast wall')
    mesh = form()
    mat = lib['data_material']()
    mat.name = 'Cast concrete relief'
    for node in mat.node_tree.nodes:
        if node.type == 'AMBIENT_OCCLUSION':
            node.inputs['Distance'].default_value = .052
            node.samples = 6
    mesh.materials.append(mat)
    scene.collection.objects.link(bpy.data.objects.new('Four metre pour', mesh))
    camera = bpy.data.cameras.new('Barrier gate')
    camera.type = 'ORTHO'
    camera.ortho_scale = 4
    scene.camera = bpy.data.objects.new('Survey', camera)
    scene.camera.location.z = 2
    scene.collection.objects.link(scene.camera)
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 12
    scene.cycles.use_denoising = False
    scene.cycles.max_bounces = 0
    scene.view_settings.view_transform = 'Raw'
    scene.render.resolution_x = 2048
    scene.render.resolution_y = 512
    scene.render.resolution_percentage = 100
    scene.render.dither_intensity = 0
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGB'
    scene.render.filepath = str(out or Path.cwd() / 'cast.png')
    return scene


if __name__ == '__main__':
    bpy.ops.render.render(scene=setup().name, write_still=True)
