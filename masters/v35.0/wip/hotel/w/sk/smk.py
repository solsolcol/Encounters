# smk.py: the smoke's and the breath's shaders sketched on the processor (numpy), to shape them without the card. A sketch, never a check.
import numpy as np
from PIL import Image
N=32
def rng(seed):
    a=[(seed & 0xffffffff) or 1]
    def f():
        a[0]=(a[0]*1664525+1013904223)&0xffffffff; return a[0]/4294967296
    return f
def grain():
    r=rng(50877); out=np.zeros((N,N,N))      # the game's own: l[a + b*f + c*f*f], a along x, b along y, c along z; out[z][y][x]
    for f,w in ((4,.55),(8,.29),(16,.16)):
        l=np.array([r() for _ in range(f*f*f)],dtype=np.float32).reshape(f,f,f).astype(float); u=np.arange(N)*f/N; k=np.floor(u).astype(int); t=u-k; s=t*t*(3-2*t); k1=(k+1)%f
        def ax(L,axis):
            A=np.take(L,k,axis); B=np.take(L,k1,axis); sh=[1,1,1]; sh[axis]=N; return A+(B-A)*s.reshape(sh)
        out+=w*ax(ax(ax(l,0),1),2)
    return np.round(255*np.clip(.5+(out-.5)*1.9,0,1))/255
G=grain()
def n3(x,y,z):
    x=(x*N-.5)%N; y=(y*N-.5)%N; z=(z*N-.5)%N; x0=np.floor(x).astype(int)%N; y0=np.floor(y).astype(int)%N; z0=np.floor(z).astype(int)%N
    fx=x-np.floor(x); fy=y-np.floor(y); fz=z-np.floor(z); x1=(x0+1)%N; y1=(y0+1)%N; z1=(z0+1)%N
    g=lambda a,b,c:G[c,b,a]
    c00=g(x0,y0,z0)*(1-fx)+g(x1,y0,z0)*fx; c10=g(x0,y1,z0)*(1-fx)+g(x1,y1,z0)*fx; c01=g(x0,y0,z1)*(1-fx)+g(x1,y0,z1)*fx; c11=g(x0,y1,z1)*(1-fx)+g(x1,y1,z1)*fx
    return (c00*(1-fy)+c10*fy)*(1-fz)+(c01*(1-fy)+c11*fy)*fz
def ss(a,b,x):
    t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
mix=lambda a,b,t:a+(b-a)*t
sq=lambda x:x*x
def rays(eye,at,fov,W,H):
    f=np.array(at,float)-np.array(eye,float); f/=np.linalg.norm(f); s=np.cross(f,[0,1,0]); s/=np.linalg.norm(s); u=np.cross(s,f); h=np.tan(np.radians(fov)/2)
    Y,X=np.mgrid[0:H,0:W]; px=((X+.5)/W*2-1)*h*W/H; py=(1-(Y+.5)/H*2)*h
    d=f+px[...,None]*s+py[...,None]*u; return d/np.linalg.norm(d,axis=-1,keepdims=True)
