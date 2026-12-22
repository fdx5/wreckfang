# Decimate heavy race bodies in Blender: weld, collapse per part, keep charts.
import bpy,bmesh,sys,numpy as np
a=sys.argv[sys.argv.index('--')+1:]; d=a[0]
BUD=dict(racer=(26000,3600),formula=(34000,3200),buggy=(34000,3800),hotrod=(36000,4600))
for key in a[1:]:
    z=np.load(f'{d}/{key}.npz'); P,UV,K,A,I,N=z['P'],z['UV'],z['K'],z['A'],z['I'],z['N']
    au,ai=np.unique(np.round(A,4),axis=0,return_inverse=True); ai=ai.ravel()
    # wheel id: pivot and side
    g=np.where(A[:,0]>.5,ai*2+(P[:,0]>0),-1); gf=g[I[:,0]]; kf=K[I[:,0]]
    out=[]
    for gid in np.unique(gf):
        sel=np.where(gf==gid)[0]; tri=I[sel]; body,wheel=BUD[key]; cap=wheel if gid>=0 else body
        q,inv=np.unique(np.round(P[tri.ravel()],4),axis=0,return_inverse=True); T=inv.reshape(-1,3)
        ok=(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2]); T=T[ok]; tri=tri[ok]; sel=sel[ok]
        me=bpy.data.meshes.new('m'); me.vertices.add(len(q)); me.vertices.foreach_set('co',q.ravel().astype('f'))
        me.loops.add(T.size); me.loops.foreach_set('vertex_index',T.ravel().astype('i')); me.polygons.add(len(T)); me.polygons.foreach_set('loop_start',np.arange(0,T.size,3,dtype='i')); me.polygons.foreach_set('material_index',kf[sel].astype('i'))
        for k in range(16): me.materials.append(bpy.data.materials.new('k%d'%k))
        me.update(calc_edges=True); u=me.uv_layers.new(name='u'); u.data.foreach_set('uv',UV[tri.ravel()].ravel().astype('f')); me.validate()
        o=bpy.data.objects.new('m',me); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.objects.active=o; o.select_set(True)
        n0=len(me.polygons)
        if n0>cap:
            m=o.modifiers.new('d','DECIMATE'); m.ratio=cap/n0; m.use_collapse_triangulate=True; bpy.ops.object.modifier_apply(modifier='d')
        me=o.data; me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool)); me.set_sharp_from_angle(angle=.7)
        nl=len(me.loops); vi=np.empty(nl,'i'); me.loops.foreach_get('vertex_index',vi); co=np.empty(len(me.vertices)*3,'f'); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)
        uv=np.empty(nl*2,'f'); me.uv_layers[0].data.foreach_get('uv',uv); nn=np.empty(nl*3,'f'); me.corner_normals.foreach_get('vector',nn); mt=np.empty(len(me.polygons),'i'); me.polygons.foreach_get('material_index',mt)
        ax=A[tri[0,0]] if gid>=0 else np.zeros(3); L=np.c_[co[vi],nn.reshape(-1,3),uv.reshape(-1,2),np.repeat(mt,3),np.tile(ax,(nl,1))]
        out.append(L); print('DEC',key,gid,n0,len(mt)); bpy.data.objects.remove(o)
    L=np.concatenate(out); kk=np.c_[np.round(L[:,:3],4),np.round(L[:,3:6],2),np.round(L[:,6:8],4),L[:,8:]]
    _,ix,inv=np.unique(kk,axis=0,return_index=True,return_inverse=True); V=L[ix]
    np.savez(f'{d}/{key}.npz',P=V[:,:3].astype('f'),N=V[:,3:6].astype('f'),UV=V[:,6:8].astype('f'),K=V[:,8].astype(np.uint8),A=V[:,9:12].astype('f'),I=inv.reshape(-1,3).astype(np.uint32),rad=z['rad']); print('DEC',key,'v',len(V),'t',len(inv)//3)
