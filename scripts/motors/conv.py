# conv.py <glb> <outdir> <key>: glb -> merged npz (metres, nose -z) + atlases
import sys,json,struct,io,re,os
import numpy as np
from PIL import Image
from cfg import CARS
glb_dir,out,key=sys.argv[1:4]
C=CARS[key]; f=f"{glb_dir}/{C['src']}.glb"
b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n]); BIN=b[28+n:]
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def acc(i):
    a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; dt=np.dtype(CT[a['componentType']]); c=NC[a['type']]
    o=v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride') or dt.itemsize*c
    raw=np.frombuffer(BIN,np.uint8,count=st*(a['count']-1)+dt.itemsize*c,offset=o)
    idx=np.arange(a['count'])[:,None]*st+np.arange(dt.itemsize*c)[None]
    return raw[idx].copy().view(dt).reshape(a['count'],c)
_img={}
def img(t):
    if t is None: return None
    s=J['textures'][t['index']]['source']
    if s not in _img:
        v=J['bufferViews'][J['images'][s]['bufferView']]; o=v.get('byteOffset',0)
        _img[s]=np.asarray(Image.open(io.BytesIO(BIN[o:o+v['byteLength']])).convert('RGB')).astype(np.float32)/255
    return _img[s]
def mat4(nd):
    if 'matrix' in nd: return np.array(nd['matrix'],float).reshape(4,4).T
    T=np.eye(4);T[:3,3]=nd.get('translation',[0,0,0]); x,y,z,w=nd.get('rotation',[0,0,0,1])
    R=np.eye(4);R[:3,:3]=[[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]
    return T@R@np.diag([*nd.get('scale',[1,1,1]),1])
parts=[]
def walk(i,M):
    nd=J['nodes'][i]; M=M@mat4(nd)
    if 'mesh' in nd:
        m=J['meshes'][nd['mesh']]
        for p in m['primitives']:
            mi=p.get('material',0); nm=(nd.get('name') or '')+'|'+(m.get('name') or ''); mn=J['materials'][mi].get('name','')
            if re.search(C.get('drop','$^'),nm+'|'+mn,re.I) or re.search('shadow|Plane__0',mn,re.I): continue
            A=p['attributes']; P=acc(A['POSITION']).astype(float); N=acc(A['NORMAL']).astype(float) if 'NORMAL' in A else None
            I=acc(p['indices']).astype(np.int64).reshape(-1,3) if 'indices' in p else np.arange(len(P)).reshape(-1,3)
            P=P@M[:3,:3].T+M[:3,3]
            L=np.linalg.inv(M[:3,:3]).T
            if N is None:
                N=np.zeros_like(P); fn=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); [np.add.at(N,I[:,k],fn) for k in range(3)]
            else:
                N=N@L.T
                if np.linalg.det(M[:3,:3])<0: I=I[:,::-1]
            N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12
            uv=acc(A['TEXCOORD_0']).astype(float) if 'TEXCOORD_0' in A else np.zeros((len(P),2))
            parts.append(dict(P=P,N=N,I=I,uv=uv,mat=mi,mn=mn,nm=nm))
    for c in nd.get('children',[]): walk(c,M)
for r in J['scenes'][J.get('scene',0)]['nodes']: walk(r,np.eye(4))
allP=np.concatenate([p['P'] for p in parts])
if 'clip' in C: # keep one vehicle of a set; axis,lo,hi as fractions
    ax,lo,hi=C['clip']; a0,a1=allP[:,ax].min(),allP[:,ax].max(); q=[]
    for p in parts:
        c=(p['P'][p['I']].mean(1)[:,ax]-a0)/(a1-a0); p['I']=p['I'][(c>=lo)&(c<hi)]
        if len(p['I']):
            u,inv=np.unique(p['I'],return_inverse=True); p['I']=inv.reshape(-1,3); [p.__setitem__(k,p[k][u]) for k in('P','N','uv')]; q.append(p)
    parts=q; allP=np.concatenate([p['P'] for p in parts])
if 'under' in C and all('w0' not in p for p in parts):
    # A thin clear shell floats over the painted panels. Use it only to tell
    # paint from carbon and trim on the body below, then leave it out.
    from scipy.spatial import cKDTree
    lo_,hi_=C['under']; rg=np.random.default_rng(1); pts=[]; D=np.ptp(allP,axis=0).max()
    for p in parts:
        if p['mn']==hi_:
            q=p['P'][p['I']]; ar=np.linalg.norm(np.cross(q[:,1]-q[:,0],q[:,2]-q[:,0]),axis=1); ix=rg.choice(len(q),900000,p=ar/ar.sum()); r=rg.random((900000,2)); r[r.sum(1)>1]=1-r[r.sum(1)>1]; pts.append(q[ix,0]+(q[ix,1]-q[ix,0])*r[:,:1]+(q[ix,2]-q[ix,0])*r[:,1:]); pts.append(p['P'])
    tree=cKDTree(np.concatenate(pts)); new=[]
    for p in parts:
        if p['mn']==hi_: continue
        if p['mn']==lo_ and 'wheel' not in p['nm']:
            ds=tree.query(p['P'][p['I']].mean(1))[0]/D*C['L']; print(key,'gap mm',np.round(np.percentile(ds,[5,25,50,60,75,90])*1000,1)); on=ds<C.get('gap',.006)
            for sel,mn in((on,'SHELL'),(~on,lo_)):
                if sel.any(): new.append({**p,'I':p['I'][sel],'mn':mn,'mat':p['mat'] if mn==lo_ else len(J['materials'])})
        else: new.append(p)
    J['materials'].append(dict(name='SHELL',pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.3))); parts=new
if C.get('alphaglass'):
    new=[]
    for p in parts:
        bi=J['materials'][p['mat']].get('pbrMetallicRoughness',{}).get('baseColorTexture'); q=None
        if bi and J['materials'][p['mat']].get('alphaMode')=='BLEND':
            v=J['bufferViews'][J['images'][J['textures'][bi['index']]['source']]['bufferView']]; o=v.get('byteOffset',0); al=np.asarray(Image.open(io.BytesIO(BIN[o:o+v['byteLength']])).convert('RGBA'))[...,3]
            uvc=p['uv'][p['I']].mean(1)%1; q=al[(uvc[:,1]*al.shape[0]).astype(int)%al.shape[0],(uvc[:,0]*al.shape[1]).astype(int)%al.shape[1]]<200; print(key,p['nm'],p['mn'],'clear',q.sum(),len(q))
        if q is None or not q.any(): new.append(p); continue
        if (~q).any(): new.append({**p,'I':p['I'][~q]})
        new.append({**p,'I':p['I'][q],'mn':'CLEAR','mat':len(J['materials'])})
    J['materials'].append(dict(name='CLEAR',alphaMode='BLEND')); parts=new; C.setdefault('glass','^CLEAR$')
for p in parts:
    # bring every triangle of a repeating chart into the first tile
    if p['uv'][np.unique(p['I'])].ptp(0).max()>1.02 if hasattr(np.ndarray,'ptp') else np.ptp(p['uv'][np.unique(p['I'])],axis=0).max()>1.02:
        t3=p['uv'][p['I']]; sh=np.floor(t3.min(1)+1e-3); t3=t3-sh[:,None]
        key4=np.c_[p['I'].ravel(),np.repeat(sh,3,0)]; u,ix,inv=np.unique(key4,axis=0,return_index=True,return_inverse=True)
        src=p['I'].ravel()[ix]; p['P']=p['P'][src]; p['N']=p['N'][src]; p['uv']=t3.reshape(-1,2)[ix]; p['I']=inv.reshape(-1,3)
# orientation: long horizontal axis -> z, optional flip so the nose is at -z
d=np.ptp(allP,axis=0); R=np.eye(3)
if C.get('up')=='z': R=np.array([[1,0,0],[0,0,1],[0,-1,0]],float); d=np.ptp(allP@R.T,axis=0)
if C.get('square'):
    best=min((np.prod(np.ptp(allP[::7,[0,2]]@np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]]).T,axis=0)),a) for a in np.radians(np.arange(0,90,.5)))[1]
    R=np.array([[np.cos(best),0,-np.sin(best)],[0,1,0],[np.sin(best),0,np.cos(best)]])@R; d=np.ptp(allP@R.T,axis=0)
if d[0]>d[2]: R=np.array([[0,0,1],[0,1,0],[-1,0,0]],float)@R
if C.get('flip'): R=np.diag([-1.,1,-1])@R
q=allP@R.T; s=C['L']/np.ptp(q[:,2]); c=np.array([(q[:,0].min()+q[:,0].max())/2,q[:,1].min(),(q[:,2].min()+q[:,2].max())/2])
for p in parts: p['P']=(p['P']@R.T-c)*s; p['N']=p['N']@R.T
if False: pass
if C.get('drum'):
    # Mixer drum: a lathe profile leaning back, with a welded spiral
    prof=[(0,.42),(.12,.62),(.5,.98),(1.3,1.17),(2.0,1.13),(3.1,.78),(3.75,.5),(3.9,.53),(3.9,.4),(3.4,.36)]
    from numpy import cos,sin,pi
    pr=[]; 
    for a,b0 in zip(prof[:-1],prof[1:]): pr+= [tuple(np.array(a)+(np.array(b0)-a)*f) for f in(0,.25,.5,.75)]
    pr=np.array(pr+[prof[-1]]); M=56; th=np.linspace(0,2*pi,M+1); zz=np.repeat(pr[:,0],M+1); rr=np.repeat(pr[:,1],M+1); tt=np.tile(th,len(pr)); q=np.c_[rr*cos(tt),rr*sin(tt),zz]
    dz,dr=np.gradient(pr[:,0]),np.gradient(pr[:,1]); nl=np.hypot(dz,dr); nr=np.repeat(dz/nl,M+1); nz=np.repeat(-dr/nl,M+1); nn=np.c_[nr*cos(tt),nr*sin(tt),nz]
    i=np.arange(len(pr)-1)[:,None]*(M+1)+np.arange(M); I0=np.stack([i,i+1,i+M+2,i,i+M+2,i+M+1],-1).reshape(-1,3)
    an=.19; Rx=np.array([[1,0,0],[0,cos(an),sin(an)],[0,-sin(an),cos(an)]]); org=np.array(C['drum'])
    parts.append(dict(P=q@Rx.T+org,N=nn@Rx.T,I=I0,uv=np.c_[tt/(2*pi),zz/3.9],mat=len(J['materials']),mn='DRUM',nm='drum')); J['materials'].append(dict(name='DRUM'))
    def bx(a,b0,nm='frame'):
        lo,hi=np.array(a,float),np.array(b0,float); Pq,Nq,Iq=[],[],[]
        for ax_ in range(3):
            for sg_ in(-1,1):
                o=[k for k in range(3) if k!=ax_]; base=len(Pq)
                for u,v in((0,0),(1,0),(1,1),(0,1)):
                    pt=np.zeros(3); pt[ax_]=(lo if sg_<0 else hi)[ax_]; pt[o[0]]=[lo,hi][u][o[0]]; pt[o[1]]=[lo,hi][v][o[1]]; Pq.append(pt); nq=np.zeros(3); nq[ax_]=sg_; Nq.append(nq)
                Iq+=[[base,base+1,base+2],[base,base+2,base+3]]
        parts.append(dict(P=np.array(Pq),N=np.array(Nq),I=np.array(Iq),uv=np.zeros((len(Pq),2)),mat=len(J['materials']),mn='FRAME',nm=nm))
    z0,z1=org[2],org[2]+3.8
    for sx in(-1,1):
        bx((sx*.98-.07,.95,z0+.0),(sx*.98+.07,1.12,z1)); bx((sx*.6-.06,1.05,z1-.75),(sx*.6+.06,2.05,z1-.6)); bx((sx*.45-.07,1.05,z0-.08),(sx*.45+.07,1.75,z0+.1))
    bx((-1.05,1.0,z0+.2),(1.05,1.08,z0+3.7)); bx((-.66,1.95,z1-.78),(.66,2.08,z1-.57)); bx((-.5,1.6,z0-.12),(.5,1.8,z0+.12))
    for k_ in range(12): f0=k_/12; bx((-.3,2.45-.115*k_,z1-.3+.075*k_),(.3,2.47-.115*k_+.13,z1-.24+.075*k_+.03))
    J['materials'].append(dict(name='FRAME',pbrMetallicRoughness=dict(baseColorFactor=[.05,.055,.06,1],metallicFactor=0,roughnessFactor=.5)))
# surface kinds
G=lambda k,d:re.compile(C.get(k,d),re.I)
paint=G('paint',r'^(body(_?colou?r)?|solar_body|dust_body|krmlghtbdy85_body|car_body|clearcoat)$'); lacq=G('lacq','$^'); glass=G('glass',r'glass|vitre|kaca'); lampm=G('lamp',r'light|lamp|phare'); lampn=re.compile(r'light|lamp',re.I)
wheeln=G('wheel',r'wheel(?!.*steer)|\brim|tyre|tire|tier|RIMSTOCK|stamped|rezina'); nowheel=re.compile(r'steer|spare|glass_rim|trim',re.I); tyre=re.compile(r'tyre|tire|tier|rezina|pneu',re.I)
for p in parts:
    mn,nm=p['mn'],p['nm']; blend=J['materials'][p['mat']].get('alphaMode')=='BLEND'; zc=p['P'][p['I']].mean((0,1))[2]
    k=9
    if paint.search(mn): k=0
    elif 'glass' in C and glass.search(mn): k=2
    elif lacq.search(mn): k=10
    elif lampm.search(mn) or (blend and lampn.search(nm)): k=5
    elif glass.search(mn) and (blend or C.get('solidglass')): k=2
    p['w']=bool(wheeln.search(nm+'|'+mn)) and not nowheel.search(nm+'|'+mn); p['tyre']=bool(tyre.search(mn)) or bool(re.search('tire|tyre',nm,re.I))
    if p['w']: k=4 if p['tyre'] else 9
    p['k']=k
# atlas regions, one per material
W,H=C.get('atlas',(2048,1024)); regs={}
for mi in sorted({p['mat'] for p in parts}):
    ps=[p for p in parts if p['mat']==mi]; m=J['materials'][mi]; pb=m.get('pbrMetallicRoughness',{})
    bt,mr,nt,et=img(pb.get('baseColorTexture')),img(pb.get('metallicRoughnessTexture')),img(m.get('normalTexture')),img(m.get('emissiveTexture'))
    k=ps[0]['k']; fac=np.array(pb.get('baseColorFactor',[1,1,1,1])[:3]); mf,rf=pb.get('metallicFactor',1),pb.get('roughnessFactor',1)
    if mf is None: mf=1
    if rf is None: rf=1
    sg=m.get('extensions',{}).get('KHR_materials_pbrSpecularGlossiness')
    if sg: bt=img(sg.get('diffuseTexture')); fac=np.array(sg.get('diffuseFactor',[1,1,1,1])[:3]); mr=None; mf=0; rf=.38
    if m['name']=='DRUM':
        yy,xx=np.mgrid[0:512,0:512]/512; st=(np.mod(xx+yy*2.2,.5)<.17).astype(float)[...,None]; bt=(np.array([.86,.85,.81])*(1-st)+np.array([.07,.17,.42])*st).astype(np.float32)
        gr=np.random.default_rng(3).random((32,32)); gr=np.asarray(Image.fromarray((gr*255).astype(np.uint8)).resize((512,512),3))/255.; bt=(bt*(1-.35*np.clip(yy*1.4-.75+.5*gr,0,1)[...,None])).astype(np.float32); mf,rf=0,.36; nt=mr=None
    if m['name'] in C.get('tint',{}): fac=np.array(C['tint'][m['name']])
    big=next((t for t in(bt,nt,mr) if t is not None),None)
    if k in(0,2): big=None
    if big is None:
        c=np.ones(3) if k==0 else np.clip(fac,0,1)**(1/2.2); regs[mi]=dict(solid=1,w=12,h=12,px=lambda w,h,c=c,mf=mf,rf=rf:(np.broadcast_to(c,(h,w,3)),np.broadcast_to([.5,.5,(.5 if mf>.5 else 0)+.5*np.clip(rf,.04,.98)],(h,w,3)))); continue
    uv=np.concatenate([p['uv'][np.unique(p['I'])] for p in ps]); lo=uv.min(0); hi=uv.max(0)
    fl=np.floor(lo+1e-4) if (hi-lo).max()<=1.02 else np.zeros(2); lo-=fl; hi-=fl
    for i in(0,1): hi[i]=min(hi[i],lo[i]+C.get('tile',2.2))
    hh,ww=big.shape[:2]; lo-=1.5/np.array([ww,hh]); hi+=1.5/np.array([ww,hh]); sz=(hi-lo)*[ww,hh]
    name=m['name']; sc=1.0
    if re.search('interior|engine|seat|inter',name,re.I): sc=.42
    elif re.search('tire|tyre|tier|pneu',name,re.I): sc=.5
    elif re.search('rim|wheel|stamp',name,re.I): sc=.6
    sc*=C.get('scale',{}).get(name,1)
    def px(w,h,bt=bt,mr=mr,nt=nt,et=et,fac=fac,mf=mf,rf=rf,lo=lo.copy(),hi=hi.copy(),key_g=bool(re.search(C.get('greenkey','$^'),name))):
        def sam(t):
            th,tw=t.shape[:2]; ss=4; U=lo[0]+(np.arange(w*ss)+.5)/(w*ss)*(hi[0]-lo[0]); V=lo[1]+(np.arange(h*ss)+.5)/(h*ss)*(hi[1]-lo[1])
            o=t[np.floor(V*th).astype(int)%th][:,np.floor(U*tw).astype(int)%tw]; return o.reshape(h,ss,w,ss,3).mean((1,3))
        c=sam(bt) if bt is not None else np.ones((h,w,3)); c=np.clip(c**2.2*fac,0,1)**(1/2.2)
        if et is not None: c=np.maximum(c,sam(et))
        if key_g:
            g_=np.clip((c[...,1]-c[...,0])/(c.max(-1)+.02)*7-.35,0,1)[...,None]; lum=c.mean(-1,keepdims=True); c=np.minimum(c,.56)*(1-g_)+np.clip(.62+lum*.9,0,.93)*g_
        r=sam(mr) if mr is not None else np.ones((h,w,3)); rough=np.clip(r[...,1]*rf,.04,.98); me=r[...,2]*mf
        nn=sam(nt) if nt is not None else np.broadcast_to([.5,.5,1.],(h,w,3))
        return c,np.dstack([nn[...,0],nn[...,1],(me>.5)*.5+.5*rough])
    regs[mi]=dict(solid=0,w=sz[0]*sc,h=sz[1]*sc,px=px,lo=lo.copy(),hi=hi.copy(),fl=fl)
def pack(g):
    items=sorted(((mi,r['w'] if r['solid'] else max(16,int(r['w']*g)),r['h'] if r['solid'] else max(16,int(r['h']*g))) for mi,r in regs.items()),key=lambda t:-t[2]); PAD=8; sky=np.zeros(W//4,int); pos={}
    for mi,w,h in items:
        cw=(w+PAD+3)//4; best=None
        if cw>len(sky): return None
        for x in range(0,len(sky)-cw+1):
            y=sky[x:x+cw].max()
            if best is None or y<best[0]: best=(y,x)
        y,x=best
        if y+h+PAD>H: return None
        sky[x:x+cw]=y+h+PAD; pos[mi]=(x*4+PAD//2,y+PAD//2,w,h)
    return pos
full=W
for W in ((1024,full) if full>1024 else (full,)):
    g=1.1; pos=None
    while pos is None: g*=.97; pos=pack(g)
    if g>.92: break
col=np.zeros((H,W,3)); par=np.zeros((H,W,3)); par[...]=[.5,.5,.3]
for mi,(x,y,w,h) in pos.items():
    c,q=regs[mi]['px'](w,h)
    for T,a in((col,c),(par,q)):
        T[y-4:y+h+4,x-4:x+w+4]=np.pad(np.asarray(a),((4,4),(4,4),(0,0)),mode='edge')
Ps,Ns,UV,K,Wh,Is=[],[],[],[],[],[]; base=0
for p in parts:
    x,y,w,h=pos[p['mat']]; r=regs[p['mat']]; uv=p['uv'].copy()
    if r['solid']: uv[:]=(x+w/2,y+h/2)
    else:
        # wrap each triangle's island into the captured window
        fl=np.floor(np.nanmin(uv,0)+1e-4) if False else 0
        u=uv; span=r['hi']-r['lo']; allu=np.concatenate([a['uv'][np.unique(a['I'])] for a in parts if a['mat']==p['mat']]); u=u-r['fl']; uv=(u-r['lo'])/span*[w,h]+[x,y]
    Ps.append(p['P']);Ns.append(p['N']);UV.append(uv/[W,H]);K.append(np.full(len(uv),p['k']));Wh.append(np.full(len(uv),(2 if p['tyre'] else 1) if p['w'] else 0));Is.append(p['I']+base);base+=len(uv)
P,N,UV,K,Wh,I=map(np.concatenate,(Ps,Ns,UV,K,Wh,Is))
if C.get('round'):
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    _,wd=np.unique(np.round(P,3),axis=0,return_inverse=True); wd=wd.ravel(); e=np.r_[wd[I[:,[0,1]]],wd[I[:,[1,2]]]]
    _,lab=connected_components(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(wd.max()+1,)*2),directed=False); lab=lab[wd]
    n=lab.max()+1; lo=np.full((n,3),1e9); hi=-lo; np.minimum.at(lo,lab,P); np.maximum.at(hi,lab,P); d=hi-lo; c=(lo+hi)/2
    rnd=np.where((abs(d[:,1]-d[:,2])<.09*d[:,1])&(d[:,1]>C.get('rmin',.55))&(d[:,1]<1.35)&(lo[:,1]<.2)&(d[:,0]<.75)&(d[:,0]>.08))[0]
    cand=np.where((d[:,1]>.35)&(d[:,1]<1.4)&(lo[:,1]<.35)&(abs(d[:,1]-d[:,2])<.2*d[:,1])&(d[:,0]<.8))[0]; print(key,'cand',[(np.round(c[i],2).tolist(),np.round(d[i],2).tolist()) for i in cand][:16])
    print(key,'round',[(np.round(c[i],2).tolist(),np.round(d[i],2).tolist()) for i in rnd][:14]); Wh[:]=0; Wi=np.full(len(P),-1)
    for i in rnd:
        r=d[i,1]/2; ins=(np.hypot(np.maximum(abs(lo[:,1]-c[i,1]),abs(hi[:,1]-c[i,1])),np.maximum(abs(lo[:,2]-c[i,2]),abs(hi[:,2]-c[i,2])))<r*1.42)&(lo[:,0]>lo[i,0]-.12)&(hi[:,0]<hi[i,0]+.12)&(d[:,1]<=2*r*1.01)&(abs(c[:,1]-c[i,1])<r*.3)&(abs(c[:,2]-c[i,2])<r*.3)
        Wh[ins[lab]]=1; Wh[lab==i]=2; Wi[ins[lab]|(lab==i)]=i
    if C.get('blacktyre'):
        # give plain tyres the swatch and finish of rubber
        for i in rnd: q=lab==i; rr=np.hypot(P[:,1]-c[i,1],P[:,2]-c[i,2]); K[q]=4
if 'lift' in C: C['lift'](P,N,UV,K,I)
# lamps by position
L=K==5; K[L&(P[:,2]>0)]=6
# wheels: cluster axle positions
ax=np.zeros((len(P),3))
if Wh.any():
    ty=np.where(Wh==2)[0]; ty=ty if len(ty) else np.where(Wh>0)[0]; ty=ty[P[ty,1]<C.get('wheelmax',1.2)]
    z=np.sort(P[ty,2]); cut=np.where(np.diff(z)>.12)[0]; groups=np.split(z,cut+1); groups=[g for g in groups if len(g)>30 and np.ptp(g)>.3]
    cen=[]
    for gz in groups:
        n2=max(1,round(np.ptp(gz)/ (C.get('wr',.36)*2))); 
        for j in range(n2):
            a=gz[0]+np.ptp(gz)*j/n2; e=gz[0]+np.ptp(gz)*(j+1)/n2; y=P[ty,1][(P[ty,2]>=a-1e-6)&(P[ty,2]<=e+1e-6)]; cen.append(((a+e)/2,(y.min()+y.max())/2,(np.ptp(y))/2))
    if C.get('round'): cen=sorted({(round(c[i,2],2),round(c[i,1],2),round(d[i,1]/2,3)) for i in rnd})
    print(key,'axles',[tuple(round(v,2) for v in c) for c in cen])
    tri=I[(Wh[I]>0).all(1)]; # whole primitives rotate about the closest axle
    zc=np.array([c[0] for c in cen]); near=np.abs(P[:,2:3]-zc).argmin(1); w=Wh>0
    # drop parts outside a tyre (e.g. spare carriers)
    cc=np.array(cen)[near]; ok=w&(np.hypot(P[:,2]-cc[:,0],P[:,1]-cc[:,1])<cc[:,2]*1.06)
    ax[ok]=np.c_[np.ones(ok.sum()),cc[ok,1],cc[ok,0]]; rad=np.median([c[2] for c in cen])
    if C.get('round') and 'rmin' not in C or key in('hotrod','buggy','formula'):
        ok=(Wh>0)&(Wi>=0); ax[ok]=np.c_[np.ones(ok.sum()),c[Wi[ok],1],c[Wi[ok],2]]
else: rad=.34; print(key,'NO WHEELS')
if C.get('drum'):
    q=np.concatenate([np.full(len(p['P']),p['mn']=='DRUM') for p in parts]); ax[q]=[2,C['drum'][1],C['drum'][2]]
used=np.unique(I); mp=np.zeros(len(P),int); mp[used]=np.arange(len(used)); I=mp[I]
P,N,UV,K,ax=[a[used] for a in(P,N,UV,K,ax)]
h=P[:,1].max(); low=P[(P[:,1]<h*.4)]; print(key,'L',C['L'],'W',round(np.ptp(low[:,0]),2),'Wall',round(np.ptp(P[:,0]),2),'H',round(h,2),'v',len(P),'t',len(I),'atlas',W,round(g,2),'kinds',np.unique(K[I[:,0]],return_counts=True)[1].tolist(),np.unique(K).tolist())
np.savez(f'{out}/{key}.npz',P=P.astype(np.float32),N=N.astype(np.float32),UV=UV.astype(np.float32),K=K.astype(np.uint8),A=ax.astype(np.float32),I=I.astype(np.uint32),rad=rad)
Image.fromarray((np.clip(col,0,1)*255+.5).astype(np.uint8)).save(f'{out}/{key}-c.png'); Image.fromarray((np.clip(par,0,1)*255+.5).astype(np.uint8)).save(f'{out}/{key}-p.png')
