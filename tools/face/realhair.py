import sys,glob,cv2,numpy as np,os
import mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
seg=vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(base_options=BaseOptions(model_asset_path='/home/user/mpmodels/selfie_multiclass.tflite'),output_category_mask=True))
lin=lambda v: np.where(v<=0.04045,v/12.92,((v+0.055)/1.055)**2.4); R=[]
for f in sorted(glob.glob(sys.argv[1]+'/*.jpg')):
    im=cv2.imread(f)
    if im is None: continue
    c=seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(im,cv2.COLOR_BGR2RGB))).category_mask.numpy_view(); c=c.reshape(c.shape[0],c.shape[1]); c=cv2.resize(c,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_NEAREST); hair=(c==1).astype(np.uint8); face=(c==3).astype(np.uint8); n,l,st,_=cv2.connectedComponentsWithStats(face)
    if n<2: continue
    q=1+np.argmax(st[1:,4]); fw=st[q,2]
    if fw<70 or hair.sum()<0.25*st[q,4]: continue
    e=max(1,int(fw*0.04)); el=np.ones((2*e+1,)*2,np.uint8); er=cv2.erode(hair,el).astype(bool); sk=cv2.erode((l==q).astype(np.uint8),el).astype(bool)
    if er.sum()<400 or sk.sum()<400: continue
    L3=lin(im[...,::-1].astype(np.float32)/255); Y=L3@np.array([.2126,.7152,.0722],np.float32); sm=np.median(Y[sk]); h=Y[er]/sm
    if sm<0.08 or sm>0.75 or np.median(h)>0.16: continue      # (a face in the dark or burnt out; hair that is not black)
    s0=max(0.6,fw/260); fi=cv2.GaussianBlur(Y,(0,0),s0)-cv2.GaussianBlur(Y,(0,0),s0*4); loc=cv2.GaussianBlur(Y,(0,0),s0*4)+0.01*sm; m=L3[er].mean(0); m/=m.mean(); ms=L3[sk].mean(0); ms/=ms.mean()
    R.append([os.path.basename(f)[0]=='w',sm,*np.percentile(h,[50,90,99]),*np.percentile(np.abs(fi[er])/sm,[90,99]),*np.percentile((np.abs(fi)/loc)[er],[50,90]),(h<0.004).mean(),*m,*ms,fw])
R=np.array(R,float)
for nm,m in (('women',R[:,0]==1),('men',R[:,0]==0)):
    q=R[m]; print(nm,len(q),'face px median',np.median(q[:,-1]))
    for k,t in ((1,'skin'),(2,'hair/skin median'),(3,'p90'),(4,'p99'),(5,'strands p90 of skin'),(6,'strands p99'),(7,'strands of hair round, p50'),(8,'p90'),(9,'pure black share'),(10,'hair r'),(11,'g'),(12,'b'),(13,'skin r'),(14,'g'),(15,'b')): print('  %-28s quarter %.3f  middle %.3f  three quarters %.3f'%((t,)+tuple(np.percentile(q[:,k],[25,50,75]))))
    print('  p99 over median: middle %.1f'%np.median(q[:,4]/q[:,2]),' p90 over median %.1f'%np.median(q[:,3]/q[:,2]))
