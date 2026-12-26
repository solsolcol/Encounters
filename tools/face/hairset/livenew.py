import cv2,numpy as np,glob,os,sys
import mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
seg=vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(base_options=BaseOptions(model_asset_path='/home/user/mpmodels/selfie_multiclass.tflite'),output_category_mask=True)); lin=lambda v: np.where(v<=0.04045,v/12.92,((v+0.055)/1.055)**2.4)
def mask(im): c=seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(im,cv2.COLOR_BGR2RGB))).category_mask.numpy_view(); return cv2.resize(c.reshape(c.shape[0],c.shape[1]),im.shape[1::-1],interpolation=cv2.INTER_NEAREST)
for f in sorted(glob.glob(sys.argv[1]+'.d/*.png')):
    g=sys.argv[2]+'.d/'+os.path.basename(f)
    if not os.path.exists(g): continue
    A,B=cv2.imread(f),cv2.imread(g); B=cv2.resize(B,A.shape[1::-1]) if A.shape!=B.shape else B; ca,cb=mask(A),mask(B); hair=cv2.erode(((ca==1)&(cb==1)).astype(np.uint8),np.ones((7,7))).astype(bool); face=cv2.erode(((ca==3)&(cb==3)).astype(np.uint8),np.ones((7,7))).astype(bool)
    if hair.sum()<300 or face.sum()<300: print(os.path.basename(f),'too little'); continue
    for n,I in (('live',A),('new',B)):
        y=lin(I[...,::-1].astype(np.float32)/255)@np.array([.2126,.7152,.0722],np.float32); s=np.median(y[face]); h=y[hair]/s; m=cv2.medianBlur((np.clip(y/s,0,2)*127).astype(np.uint8),5).astype(float)/127; dot=((y/s-m)>0.10)&((y/s)>2.2*m+0.02)&cv2.dilate(hair.astype(np.uint8),np.ones((9,9))).astype(bool); L=lin(I[...,::-1].astype(np.float32)/255)[hair].mean(0); L/=L.mean()
        print('%-26s %-4s middle %.3f sheen %.3f brightest %.3f | black %4.1f%% | dots %.1f | rgb %.2f %.2f %.2f'%(os.path.basename(f)[:-8],n,*np.percentile(h,[50,90,99]),(h<0.004).mean()*100,dot.sum()/hair.sum()*1000,*L))
