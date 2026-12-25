"""Blender 5.2: blender -b -P scripts/blender/bake_chip.py

Orthographic Cycles bake of a 1.6 m square of crushed stone.
RG = signed normal (OpenGL), B = mineral value with short-range occlusion.
"""

import math
import random
from pathlib import Path

import bpy


def chip_bed():
    rng = random.Random(5027)
    uniform = rng.uniform
    width = 1.6
    verts, faces, tones = [], [], []

    def scatter(count, low, high):
        for _ in range(count):
            x, y = uniform(-.8, .8), uniform(-.8, .8)
            radius = uniform(low, high)
            stretch = uniform(.36, .93)
            rise = radius * uniform(.18, .54)
            spin = uniform(0, math.tau)
            c, s = math.cos(spin), math.sin(spin)
            n = rng.randint(5, 8)
            value = uniform(.29, .84)
            # Fractured crown above a skirt sunk into the binder.
            shape = [(0, 0, rise * 1.12)]
            for j in range(n):
                a = (j + uniform(-.26, .26)) * math.tau / n
                r = radius * uniform(.72, 1.2)
                u, v = r * math.cos(a), r * stretch * math.sin(a)
                dx, dy = c*u - s*v, s*u + c*v
                k = uniform(.52, .87)
                shape.extend([(dx*k, dy*k, rise*uniform(.48, 1.09)), (dx, dy, -.001)])
            # Include neighbours beyond the camera gate for the AO rays.
            def offsets(p):
                yield p
                if abs(p) > .8 - radius*1.3 - .022:
                    yield p - math.copysign(width, p)

            for cx in offsets(x):
                for cy in offsets(y):
                    start = len(verts)
                    verts.extend((cx+u, cy+v, z) for u, v, z in shape)
                    tones.extend([value] * len(shape))
                    for j in range(n):
                        a = start + 1 + j*2
                        b = start + 1 + (j+1) % n*2
                        faces.extend([(start, a, b), (a, a+1, b+1), (a, b+1, b)])

    verts.extend([(-1, -1, 0), (1, -1, 0), (1, 1, 0), (-1, 1, 0)])
    faces.append((0, 1, 2, 3))
    tones.extend([.48]*4)
    scatter(1300, .009, .023)
    scatter(9600, .003, .009)
    scatter(17500, .0015, .004)
    mesh = bpy.data.meshes.new('Basalt and quartz')
    mesh.from_pydata(verts, [], faces)
    mesh.attributes.new('mineral', 'FLOAT', 'POINT').data.foreach_set('value', tones)
    mesh.update()
    return mesh


def data_material():
    mat = bpy.data.materials.new('Chip normal and mineral')
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    link = mat.node_tree.links.new
    geom = nodes.new('ShaderNodeNewGeometry')
    normal = nodes.new('ShaderNodeVectorMath')
    normal.operation = 'MULTIPLY_ADD'
    normal.inputs[1].default_value = (.5, .5, 0)
    normal.inputs[2].default_value = (.5, .5, 0)
    link(geom.outputs['Normal'], normal.inputs[0])
    ao = nodes.new('ShaderNodeAmbientOcclusion')
    ao.inputs['Distance'].default_value = .018
    ao.samples = 3
    tone = nodes.new('ShaderNodeAttribute')
    tone.attribute_name = 'mineral'
    shade = nodes.new('ShaderNodeMath')
    shade.operation = 'MULTIPLY'
    link(tone.outputs['Fac'], shade.inputs[0])
    link(ao.outputs['AO'], shade.inputs[1])
    pack = nodes.new('ShaderNodeCombineXYZ')
    link(shade.outputs[0], pack.inputs[2])
    add = nodes.new('ShaderNodeVectorMath')
    add.operation = 'ADD'
    link(normal.outputs[0], add.inputs[0])
    link(pack.outputs[0], add.inputs[1])
    store = nodes.new('ShaderNodeEmission')
    link(add.outputs[0], store.inputs[0])
    link(store.outputs[0], next(n for n in nodes if n.type == 'OUTPUT_MATERIAL').inputs[0])
    for n, x, y in [(geom, -880, 390), (normal, -520, 390), (ao, -1080, 90),
                    (tone, -1080, -220), (shade, -850, 10), (pack, -560, 10),
                    (add, -280, 380), (store, -30, 380)]:
        n.location = x, y
    return mat


def setup():
    scene = bpy.data.scenes.new('WRECKFANG | Crushed stone')
    mesh = chip_bed()
    mesh.materials.append(data_material())
    scene.collection.objects.link(bpy.data.objects.new('Aggregate', mesh))
    camera = bpy.data.cameras.new('Tile gate')
    camera.type = 'ORTHO'
    camera.ortho_scale = 1.6
    scene.camera = bpy.data.objects.new('Top', camera)
    scene.camera.location.z = 2
    scene.collection.objects.link(scene.camera)
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 12
    scene.cycles.use_denoising = False
    scene.cycles.use_adaptive_sampling = False
    scene.cycles.max_bounces = 0
    scene.view_settings.view_transform = 'Raw'
    scene.render.resolution_x = scene.render.resolution_y = 896
    scene.render.resolution_percentage = 100
    scene.render.dither_intensity = 0
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGB'
    scene.render.image_settings.color_depth = '8'
    scene.render.filepath = str(Path(__file__).resolve().parents[2] / 'src' / 'chip-bed.png')
    return scene


if __name__ == '__main__':
    scene = setup()
    bpy.ops.render.render(scene=scene.name, write_still=True)
