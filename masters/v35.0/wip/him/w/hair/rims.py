import numpy as np, cv2, json, sys, glob
from scipy import ndimage as nd
D=sys.argv[1]; J=json.load(open(D+'/parts.json')); I=cv2.imread(glob.glob(D+'/tex0.*')[0]); H,W=I.shape[:2]
# everything any part covers on the sheet
cov=np.zeros((H,W),np.uint8)
for q in J:
    if q['base']!=0: continue
    U=np.fromfile(f"{D}/{q['k']}.uv",np.float32).reshape(-1,2); T=np.fromfile(f"{D}/{q['k']}.tri",np.uint32).reshape(-1,3); t=((U*[W,H]-0.5)[T]*16).round().astype(np.int32)
    for s in range(0,len(t),20000): cv2.fillPoly(cov,list(t[s:s+20000]),1,lineType=8,shift=4)
z=np.load(D+'/tx.npz'); L=np.zeros((H,W),np.uint8); L[z['Y'],z['X']]=z['C'].max(1); hair=np.zeros((H,W),bool); d=(z['C'].max(1)<46); hair[z['Y'][d],z['X'][d]]=1
print('covered',round(float(cov.mean()),3),'hair texels',int(hair.sum())); full=I.max(2)
for r in (1,2,4):
    near=nd.binary_dilation(hair,iterations=r)&~hair; un=near&(cov==0); on=near&(cov==1); print('within',r,'texels of hair: bare',int(un.sum()),'of them light',int((full[un]>62).sum()),'· other paint',int(on.sum()),'light',int((full[on]>62).sum()))
