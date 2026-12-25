"""Blender 5.2: blender -b -P scripts/blender/bake_rail.py

Metre-scale repeating 3 x 1 m roadside steel cassette. The front faces
positive Z. Bake tangent XY in red/green and unlit material ID x AO in
blue. Convert the raw PNG to AVIF with 4:4:4 chroma before shipping.
"""
from pathlib import Path
from math import sin, cos, pi
import random
import runpy
import bpy


def panel():
    verts, faces, values, normals = [], [], [], []

    def quad(a, b, c, d, smooth=False):
        faces.append((a, b, c, d))
        normals.append(smooth)

    def rib(x, y, z, halfwidth, halfheight, depth, radius, material):
        # Four rounded corners per contour. Rolled edges take highlights
        # over several millimetres even on the back of a locking plate.
        previous = None
        for inset, high in [(0, 0), (.1, .49), (.46, .86), (1, 1)]:
            start = len(verts)
            r = radius*(1-.81*inset)
            for i, (sx, sy) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
                for j in range(7):
                    t = pi/2*(i+j/6)
                    verts.append((x+sx*(halfwidth-radius)+cos(t)*r,
                                  y+sy*(halfheight-radius)+sin(t)*r,z+high*depth))
                    values.append(material)
            if previous is not None:
                for j in range(28):
                    k = (j+1)%28
                    quad(previous+j,previous+k,start+k,start+j,True)
            previous = start
        faces.append(tuple(range(start,start+28)))
        normals.append(False)

    def ring(x, y, z, sections, n=40, value=.80, angle=0):
        base = len(verts)
        for i,(r, height) in enumerate(sections):
            for j in range(n):
                t = 2*pi*j/n+angle
                verts.append((x+r*cos(t),y+r*sin(t),z+height))
                values.append(value)
            if i:
                start=base+(i-1)*n
                for j in range(n):
                    k=(j+1)%n
                    quad(start+j,start+k,start+n+k,start+n+j,n>8)
        faces.append(tuple(range(len(verts)-n,len(verts))))
        normals.append(False)

    rib(0,0,-.046,1.68,.64,.045,.025,.68)
    for section in (-1.5,1.5):
        # Three wide folded corrugations, rolled upper and lower edges.
        for y in (-.075,.075,.24):
            rib(section,y,-.009,1.463,.067,.031,.043,.69)
        for y in (-.367,.363):
            rib(section,y,-.012,1.492,.033,.04,.029,.49)
        rib(section,-.253,-.012,1.48,.089,.027,.026,.59)
        for slot in range(-6,7):
            x=section+slot*.221
            rib(x,-.258,.012,.081,.021,.008,.018,.40)
            rib(x,-.260,.019,.074,.013,.003,.011,.135)
    rib(0,0,-.007,.097,.436,.047,.021,.235)
    rib(0,0,.039,.066,.407,.017,.014,.412)
    for y in (-.251,.19):
        ring(0,y,.054,[(.048,0),(.048,.003),(.044,.010),(.03,.010)],value=.91)
        ring(0,y,.059,[(.034,0),(.034,.021),(.027,.027),(.013,.027),(.012,.019)],6,.96,y*4)
    rng=random.Random(601)
    for sign in [-1,1]:
        for k in range(1,7):
            x=sign*(.24*k-.08)
            for y in (-.368,.363):
                ring(x,y,.026,[(.011,0),(.010,.006),(.004,.010)],14,.89)
        for j in range(97):
            # Raised weld puddles along the mounting shoe.
            ring(sign*(.091+rng.uniform(-.002,.002)),j*.0086-.412,-.002,
                 [(.009,0),(.007,.007),(.004,.010)],10,.49)
    mesh = bpy.data.meshes.new('Rolled rail and fasteners')
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    attr=mesh.attributes.new('mineral','FLOAT','POINT')
    attr.data.foreach_set('value',values)
    for f, smooth in zip(mesh.polygons,normals):
        f.use_smooth=smooth
    return mesh


def setup(out=None):
    scene=bpy.data.scenes.new('WRECKFANG | Formed steel')
    lib=runpy.run_path(str(Path(__file__).with_name('bake_chip.py')))
    mat=lib['data_material']()
    mat.name='Panel normal and 85 mm contact occlusion'
    for node in mat.node_tree.nodes:
        if node.type=='AMBIENT_OCCLUSION':
            node.inputs['Distance'].default_value=.085
            node.samples=6
    mesh=panel()
    mesh.materials.append(mat)
    scene.collection.objects.link(bpy.data.objects.new('Three metre module',mesh))
    camera=bpy.data.cameras.new('Sheet gate')
    camera.type='ORTHO'
    camera.ortho_scale=3
    scene.camera=bpy.data.objects.new('Survey',camera)
    scene.camera.location.z=2
    scene.collection.objects.link(scene.camera)
    scene.render.engine='CYCLES'
    scene.cycles.samples=24
    scene.cycles.use_denoising=False
    scene.cycles.max_bounces=0
    scene.view_settings.view_transform='Raw'
    scene.render.resolution_x=2304
    scene.render.resolution_y=768
    scene.render.resolution_percentage=100
    scene.render.dither_intensity=0
    scene.render.image_settings.file_format='PNG'
    scene.render.image_settings.color_mode='RGB'
    scene.render.filepath=str(out or Path.cwd()/'rail.png')
    return scene


if __name__=='__main__':
    bpy.ops.render.render(scene=setup().name,write_still=True)
