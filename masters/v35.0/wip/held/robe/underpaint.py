"""underpaint.py <stem>: which points of a piece are painted as skin (tools/under.mjs --uv <stem> wrote its coordinates and its sheet): <stem>.skin, one byte a point. Skin: red over green over blue by a good share of it; a robe is white, grey or cream"""
import sys, numpy as np; from PIL import Image
st=sys.argv[1]; uv=np.fromfile(st+'.uv',np.float32).reshape(-1,2); a=np.asarray(Image.open(st+'.img').convert('RGB')).astype(np.float32)/255; h,w=a.shape[:2]
x=np.clip((uv[:,0]%1*w).astype(int),0,w-1); y=np.clip((uv[:,1]%1*h).astype(int),0,h-1); v=np.zeros((len(uv),3))
for dx in (-2,0,2):
    for dy in (-2,0,2): v+=a[np.clip(y+dy,0,h-1),np.clip(x+dx,0,w-1)]/9
mx,mn=v.max(1),v.min(1); s=((mx-mn)/np.maximum(mx,1e-3)>.27)&(v[:,0]>=v[:,1])&(v[:,1]>=v[:,2]*.95)&(mx>.3)
s.astype(np.uint8).tofile(st+'.skin'); print(len(uv),'points,',int(s.sum()),'skin')
