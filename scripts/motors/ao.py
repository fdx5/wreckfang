import bpy,sys,numpy as np,math
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:]; d=a[0]; prev=a[1]=='p'
import os
for key in a[2:]:
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
    z=np.load(f'{d}/{key}.npz'); P,N,UV,K,I=z['P'],z['N'],z['UV'],z['K'],z['I']
    B=np.c_[P[:,0],-P[:,2],P[:,1]]; Nb=np.c_[N[:,0],-N[:,2],N[:,1]]   # y-up -> z-up
    me=bpy.data.meshes.new(key); me.vertices.add(len(B)); me.vertices.foreach_set('co',B.ravel().astype('f'))
    me.loops.add(I.size); me.loops.foreach_set('vertex_index',I.ravel().astype('i')); me.polygons.add(len(I)); me.polygons.foreach_set('loop_start',np.arange(0,I.size,3,dtype='i')); me.polygons.foreach_set('material_index',np.isin(K[I[:,0]],(2,)).astype('i'))
    me.update(calc_edges=True); me.normals_split_custom_set_from_vertices(Nb.tolist())
    u=me.uv_layers.new(name='u'); q=UV[I.ravel()]; u.data.foreach_set('uv',np.c_[q[:,0],1-q[:,1]].ravel().astype('f'))
    o=bpy.data.objects.new(key,me); sc.collection.objects.link(o)
    try:
        cp=bpy.context.preferences.addons['cycles'].preferences; cp.compute_device_type='OPTIX'; cp.get_devices(); [setattr(x,'use',x.type!='CPU') for x in cp.devices]
    except Exception as e: print(e)
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']
    bpy.ops.mesh.primitive_plane_add(size=60); pl=bpy.context.object
    m=bpy.data.materials.new('m'); m.use_nodes=True; nt=m.node_tree; bs=nt.nodes['Principled BSDF']; t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(f'{d}/{key}-c.png'); nt.links.new(t.outputs[0],bs.inputs['Base Color']); bs.inputs['Roughness'].default_value=.35
    g=bpy.data.materials.new('g'); g.use_nodes=True; g.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.02,.03,.03,1); g.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value=.35
    me.materials.append(m); me.materials.append(g)
    if not prev:
        # glass must not darken the cabin: bake on the opaque part only
        sc.render.engine='CYCLES'; sc.cycles.device='GPU'; sc.cycles.samples=48; w.light_settings.distance=1.3
        solid=o.copy(); solid.data=me.copy(); sc.collection.objects.link(solid)
        import bmesh; bm=bmesh.new(); bm.from_mesh(solid.data); bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.material_index==1],context='FACES_ONLY'); bm.to_mesh(solid.data); bm.free()
        ca=solid.data.color_attributes.new('ao','FLOAT_COLOR','POINT'); solid.data.color_attributes.active_color=ca; solid.data.color_attributes.render_color_index=0
        assert len(solid.data.vertices)==len(P)
        o.hide_render=True; bpy.ops.object.select_all(action='DESELECT'); solid.select_set(True); bpy.context.view_layer.objects.active=solid
        solid.data.normals_split_custom_set_from_vertices(Nb.tolist())
        bpy.ops.object.bake(type='AO',target='VERTEX_COLORS')
        v=np.empty(len(P)*4,'f'); ca.data.foreach_get('color',v); ao=v.reshape(-1,4)[:,0]; ao[K==2]=1
        np.save(f'{d}/{key}-ao.npy',ao); print('AO',key,ao.mean().round(3)); continue
    bg.inputs[0].default_value=(.75,.82,.95,1); bg.inputs[1].default_value=.7
    L=bpy.data.lights.new('s','SUN'); L.energy=3; l=bpy.data.objects.new('s',L); l.rotation_euler=(.7,.3,.4); sc.collection.objects.link(l)
    cd=bpy.data.cameras.new('c'); cd.lens=50; cam=bpy.data.objects.new('c',cd); sc.collection.objects.link(cam); sc.camera=cam
    sc.render.engine='BLENDER_EEVEE'; sc.eevee.taa_render_samples=8; sc.render.resolution_x=640; sc.render.resolution_y=360; sc.render.image_settings.file_format='JPEG'
    c=Vector((0,0,P[:,1].max()/2)); R=(np.ptp(P,axis=0)**2).sum()**.5/2
    for k,v in enumerate([(-.8,1.25,.35),(.8,-1.25,.35)]):
        v=Vector(v).normalized(); cam.location=c+v*R*2.7; cam.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler(); sc.render.filepath=f'{d}/{key}{k}.jpg'; bpy.ops.render.render(write_still=True)
