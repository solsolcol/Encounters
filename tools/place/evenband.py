"""evenband.py <chapter> <place> <sheet: '' or _1> <axis> <at> <strength>: A DARK BAND ACROSS A WALL BETWEEN TWO LAMPS' LIGHT EVENED OUT (31 Dec 2026, R386: chapter 2's wall beside the door, light above from the ceiling's lamp and light below from the bedside's, and between them at elbow height, where neither reached, a band that looked like soot). Every upright face on that plane: a dip along its height narrower than a metre is filled to <strength> of what lies above and below it. Only ever lighter
     /home/user/mpenv/bin/python tools/place/evenband.py ch2 0 '' z 2.2 0.88"""
import sys, json, gzip, numpy as np; from PIL import Image; from scipy.ndimage import grey_closing, gaussian_filter
SH='/home/user/Encounters/assets'; ch,n,h9,ax,at,k=sys.argv[1:7]; at,k=float(at),float(k); J=json.loads(gzip.decompress(open(f'{SH}/fine_{ch}.bin','rb').read())); i='xyz'.index(ax); fn=f'{SH}/film_{ch}_{n}{h9}.webp'
im=np.asarray(Image.open(fn).convert('RGBA')).copy(); c=0
for t in J[n]['things']:
    for f in t['f']:
        if abs(f[7])>.3 or abs(f[6+i])<.9 or abs(f[i]-at)>.13 or f[10]<1: continue
        x,y,w,h=(int(v) for v in f[12:16]); q=f[11]; P=im[y+2:y+h-2,x+2:x+w-2]; v=(P[...,0]/255.)**2; cl=grey_closing(v,size=(int(q*1.0)|1,1),mode='nearest'); new=np.maximum(v,gaussian_filter(k*cl,(q*.06,.6),mode='nearest')); d=new>v+1e-4; c+=int(d.any()); P[...,0]=np.where(d,np.clip(np.sqrt(np.clip(new,0,1))*255+.5,0,255),P[...,0]).astype(np.uint8)
Image.fromarray(im,'RGBA').save(fn,lossless=True,quality=70,method=4,exact=True); print(ch,n,h9,c,'faces evened')
