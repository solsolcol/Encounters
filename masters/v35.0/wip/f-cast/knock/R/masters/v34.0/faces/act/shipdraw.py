# shipdraw.py <out.jpg> <raw/new> <line>[@who][:t,t,..] ... [K HW FPS COLS YAW]: the shipped heads as the game paints them (tools/face/facelook.py: skin, lids, lashes, mouth), in the strengths the engine gave; the word under each
import os,sys,json,time,numpy as np; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/knock/R/tools/face'); sys.path.insert(0,'.'); from shipnum import rows; import facelook as FL; from PIL import Image,ImageDraw,ImageFont
ft=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15); DUMP={w:(os.environ.get('ACT_WORK') or os.getcwd())+'/dump/'+w for w in ('cheryl','zavier','clerk')}; _L={}      # (each shipped head taken apart: tools/face/facedump.mjs <head.glb> <that folder>)
E=lambda n,d:float(os.environ.get(n,d))
def look(w):
    if w not in _L: h=FL.Look(DUMP[w]); p=h.f.pos*h.SC; _L[w]=(h,np.array([np.median(p[:,0]),p[:,1].min()+0.60*np.ptp(p[:,1]),p[:,2].max()-0.06]))
    return _L[w]
def pic(w,W,H,K,HW,yaw,asp=1.26,ss=1):
    h,C=look(w); k={n:float(v) for n,v in zip(h.f.names,W) if abs(v)>1e-3}; a=np.clip(h.pic(k,yaw-H[1],C,HW,K,asp=asp,ss=ss),0,1); im=Image.fromarray((a*255).astype(np.uint8)); return im.rotate(-H[2],Image.BICUBIC,fillcolor=tuple(int(x) for x in np.array(im)[2,2])) if abs(H[2])>.4 else im      # (the head's turn and tilt; its nod is not drawn)
if __name__=='__main__':
    import act2; A={(q['k'],q['w']):q for q in rows(sys.argv[2])}; K,HW,cols,fps=E('K',2.4),E('HW',72),int(E('COLS',7)),E('FPS',3); R=[]; t0=time.time(); n=0
    for q in sys.argv[3:]:
        a,_,ts=q.partition(':'); k,_,w=a.partition('@'); w=w or act2.OF[k[:2]]; r=A[(k,w)]; T=[float(x) for x in ts.split(',')] if ts else list(np.arange(-.2,r['n']/30-1.2,1/fps)); W=act2.words(k); ims=[]
        for s in T:
            i=min(max(int(round((s+.6)*30)),0),r['n']-1); im=pic(w,r['W'][i],r['H'][i],K,HW,(20 if w!='zavier' else -20) if 'YAW' not in os.environ else E('YAW',0)); d=ImageDraw.Draw(im); d.text((4,im.size[1]-19),'%.1f %s'%(s,next((c for x,e,c in W if x<=s<e),'')),fill=(255,240,140),font=ft,stroke_width=2,stroke_fill=(0,0,0)); ims.append(im); n+=1
        d=ImageDraw.Draw(ims[0]); d.text((4,2),'%s %s %s'%(k,w if w!=act2.OF[k[:2]] else '',' '.join('%s'%x for x,l in (act2.NOTE.get(k,{}).get('f',[]) if w==act2.OF[k[:2]] else []))[:26]),fill=(255,240,140),font=ft,stroke_width=2,stroke_fill=(0,0,0)); ims=[np.array(x) for x in ims]
        while len(ims)%cols: ims.append(np.zeros_like(ims[0]))
        R.append(np.vstack([np.hstack(ims[i:i+cols]) for i in range(0,len(ims),cols)]))
    w=max(a.shape[1] for a in R); Image.fromarray(np.vstack([np.pad(a,((0,0),(0,w-a.shape[1]),(0,0))) for a in R])).save(sys.argv[1],quality=91); print(sys.argv[1],n,'pictures in %.0f s'%(time.time()-t0),sum(a.shape[0] for a in R),w)
