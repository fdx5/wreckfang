import sys,numpy as np
from PIL import Image
S=sys.argv[1]; out=sys.argv[2]
for k in sys.argv[3:]:
    z=np.load(f'{S}/npz/{k}.npz'); ao=np.load(f'{S}/npz/{k}-ao.npy'); A=z['A']; u,inv=np.unique(np.round(A,4),axis=0,return_inverse=True); n=len(z['P'])
    with open(f'{S}/npz/{k}.raw','wb') as f:
        f.write(np.array([n,len(z['I']),len(u)],'<u4').tobytes()+np.array([z['rad']],'<f4').tobytes())
        for a in(z['P'],z['N'],z['UV'],z['K'],inv.ravel(),ao,u,): f.write(np.ascontiguousarray(a,'<f4').tobytes())
        f.write(z['I'].astype('<u4').tobytes())
    c=Image.open(f'{S}/npz/{k}-c.png'); p=Image.open(f'{S}/npz/{k}-p.png'); c.save(f'{out}/fleet-{k}-color.avif',quality=72,speed=5); p.resize((c.width*3//4,c.height*3//4),Image.LANCZOS).save(f'{out}/fleet-{k}-finish.avif',quality=66,speed=5,subsampling='4:4:4')
