# hread.py <log> : every version's hair against the face, with the hair's own place told by two versions whose light on the hair is known (c020, c035): never by a guess from the picture
import re,json,base64,cv2,numpy as np,sys,os
import mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
seg=vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(base_options=BaseOptions(model_asset_path='/home/user/mpmodels/selfie_multiclass.tflite'),output_category_mask=True))
lin=lambda v: np.where(v<=0.04045,v/12.92,((v+0.055)/1.055)**2.4); s=open(sys.argv[1],errors='replace').read(); D=sys.argv[1]+'.d'; os.makedirs(D,exist_ok=True)
names=re.findall(r'(\w+-\d+\.\d+) \n',s)
for k,m in enumerate(re.finditer(r'missed: (.*?) JSON',s)):
    try: j=json.JSONDecoder().raw_decode(s[m.end():])[0]
    except Exception: break
    print('=====',names[k],m[1][:80])
    for i in range(len(j['c020'])):
        I={}; ref=None
        for v in j:
            im=cv2.imdecode(np.frombuffer(base64.b64decode(j[v][i].split(',')[1]),np.uint8),1); cv2.imwrite('%s/%s-%d-%s.png'%(D,names[k],i,v),im)
            if ref is None: ref=im.shape[:2]
            I[v]=cv2.resize(im,ref[::-1]) if im.shape[:2]!=ref else im
        Y={v:lin(a[...,::-1].astype(np.float32)/255)@np.array([.2126,.7152,.0722],np.float32) for v,a in I.items()}; B={v:cv2.GaussianBlur(y,(0,0),1.0) for v,y in Y.items()}; g=B['c035']-B['c020']; r_=B['c035']/np.maximum(B['c020'],1e-5); c0=(r_>1.6)&(r_<4)&(g>0.003); md=np.median(g[c0]) if c0.any() else 1; hair=c0&(g>0.5*md)&(g<1.8*md); hair=cv2.erode(hair.astype(np.uint8),np.ones((5,5))).astype(bool)
        c=seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(I['c035'],cv2.COLOR_BGR2RGB))).category_mask.numpy_view(); c=cv2.resize(c.reshape(c.shape[0],c.shape[1]),ref[::-1],interpolation=cv2.INTER_NEAREST); face=cv2.erode(((c==3)&~hair).astype(np.uint8),np.ones((5,5))).astype(bool)
        if hair.sum()<150 or face.sum()<150: print('  head',i,'not enough of it:',int(hair.sum()),int(face.sum())); continue
        fw=np.ptp(np.nonzero(face.any(0))[0]); sk=np.median(Y['c020'][face]); s0=max(0.6,fw/260); print('  head %d: hair %d px, face %d px wide, on screen %.3f'%(i,hair.sum(),fw,sk))
        for v in j:
            if v in ('c020','c035'): continue
            y=Y[v]; h=y[hair]/sk; f=cv2.GaussianBlur(y,(0,0),s0)-cv2.GaussianBlur(y,(0,0),s0*4); loc=cv2.GaussianBlur(y,(0,0),s0*4)+0.01*sk; rel=np.percentile((np.abs(f)/loc)[hair],[50,90]); L3=lin(I[v][...,::-1].astype(np.float32)/255)[hair].mean(0); L3/=L3.mean()
            hw=cv2.dilate(hair.astype(np.uint8),np.ones((9,9))).astype(bool)&~face; y8=(np.clip(y/sk,0,2)*127).astype(np.uint8); med=cv2.medianBlur(y8,5).astype(float)/127; dot=((y/sk-med)>0.10)&((y/sk)>2.2*med+0.02)&hw; edge=hw&~cv2.erode(hair.astype(np.uint8),np.ones((7,7))).astype(bool); dots='| dots in 1000: %.1f all, %.1f along the edge'%(dot.sum()/max(1,hw.sum())*1000,(dot&edge).sum()/max(1,edge.sum())*1000)
            print('    %-8s of the face: a tenth under %.3f middle %.3f sheen %.3f brightest %.3f | strands %.2f %.2f | black %4.1f%% | rgb %.2f %.2f %.2f'%((v,)+tuple(np.percentile(h,[10,50,90,99]))+tuple(rel)+((h<0.004).mean()*100,)+tuple(L3))); ys=np.nonzero(hair)[0]; t1,t2=np.percentile(ys,[33,67]); yy=np.arange(hair.shape[0])[:,None]*np.ones((1,hair.shape[1])); print('             top third %.3f, middle %.3f, bottom third %.3f '%tuple(np.median((y/sk)[hair&q]) for q in (yy<t1,(yy>=t1)&(yy<t2),yy>=t2))+dots)
