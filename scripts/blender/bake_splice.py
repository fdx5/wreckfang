"""Bake a one metre wide, three metre high box girder joint.

Run with blender -b -P scripts/blender/bake_splice.py. Convert splice.png to
src/steel-splice.avif in 4:4:4 without colour management. RG are tangent
normals, B contains reflectance attenuated by local ambient occlusion.
"""
import math
from pathlib import Path
import random
import runpy

import bpy


def splice():
    vertices, faces, tone, smooth = [], [], [], []

    def loft(contours, value, rounded=False):
        prev = None
        for section in contours:
            start = len(vertices)
            n = len(section)
            vertices.extend(section)
            tone.extend([value] * n)
            if prev is not None:
                for j in range(n):
                    k = (j + 1) % n
                    faces.append((prev+j, prev+k, start+k, start+j))
                    smooth.append(rounded)
            prev = start
        faces.append(tuple(range(start, start+n)))
        smooth.append(False)

    def sheet(x, y, w, h, base, thickness, bevel, value):
        def contour(inset, z):
            r = bevel - inset
            ring = []
            for i, (sx, sy) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]):
                for k in range(6):
                    angle = math.pi / 2 * (i + k / 5)
                    ring.append((x + sx * (w / 2 - bevel) + r * math.cos(angle),
                                 y + sy * (h / 2 - bevel) + r * math.sin(angle),
                                 base + z))
            return ring
        loft([contour(0, 0), contour(.08*bevel, .63*thickness),
              contour(.34*bevel, .92*thickness), contour(.71*bevel, thickness)], value, True)

    def ring(x, y, profile, n, value, phase=0):
        angles = [phase + math.tau * i / n for i in range(n)]
        loft([[(x + r*math.cos(a), y + r*math.sin(a), z) for a in angles]
              for r, z in profile], value, n > 8)

    rng = random.Random(8361)
    sheet(0, 0, 1.3, 3.5, -.05, .02, .01, .21)
    for sign in (-1, 1):
        sheet(0, sign*.84, 1.22, 1.67, -.04, .04, .015, .55)
        # Folded edges run through the gate, the cover stops short of them.
        sheet(sign*.457, 0, .075, 3.38, -.01, .031, .016, .435)
        for j in range(20):
            y = (j-9.5)*.15
            ring(.457*sign, y, [(.019, .02), (.018, .027), (.011, .035),
                                (.002, .038)], 16, .71)
    sheet(0, 0, .807, .492, -.006, .028, .024, .369)
    sheet(0, 0, .756, .44, .021, .014, .015, .54)
    for x in (-.3, -.1, .1, .3):
        for y in (-.163, -.064, .064, .163):
            ring(x, y, [(.039, .034), (.039, .039), (.036, .043), (.021, .043)], 32, .808)
            ring(x, y, [(.027, .042), (.027, .065), (.023, .069),
                        (.016, .069), (.014, .062)], 6, .885, rng.uniform(0, 1))
            ring(x, y, [(.013, .061), (.013, .073), (.01, .076)], 16, .624)
    mesh = bpy.data.meshes.new('Splice plates, edge returns and studs')
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    attr = mesh.attributes.new('mineral', 'FLOAT', 'POINT')
    attr.data.foreach_set('value', tone)
    mesh.polygons.foreach_set('use_smooth', smooth)
    return mesh


def setup(out=None):
    lib = runpy.run_path(str(Path(__file__).with_name('bake_chip.py')))
    scene = bpy.data.scenes.new('WRECKFANG | Steel splice')
    mesh = splice()
    mat = lib['data_material']()
    mat.name = 'Rolled steel and weathered fasteners'
    for node in mat.node_tree.nodes:
        if node.type == 'AMBIENT_OCCLUSION':
            node.inputs['Distance'].default_value = .095
            node.samples = 6
    mesh.materials.append(mat)
    scene.collection.objects.link(bpy.data.objects.new('Splice assembly', mesh))
    camera = bpy.data.cameras.new('Assembly gate')
    camera.type = 'ORTHO'
    camera.ortho_scale = 3
    scene.camera = bpy.data.objects.new('Survey', camera)
    scene.camera.location.z = 2
    scene.collection.objects.link(scene.camera)
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 16
    scene.cycles.use_denoising = False
    scene.cycles.max_bounces = 0
    scene.view_settings.view_transform = 'Raw'
    scene.render.resolution_x = 640
    scene.render.resolution_y = 1920
    scene.render.resolution_percentage = 100
    scene.render.dither_intensity = 0
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGB'
    scene.render.filepath = str(out or Path.cwd() / 'splice.png')
    return scene


if __name__ == '__main__':
    bpy.ops.render.render(scene=setup().name, write_still=True)
