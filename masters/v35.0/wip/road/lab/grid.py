# grid.py <out> <folder> <p|d> <set,set,..> [names] : a moment's sets side by side at full size, a jpeg a moment
import cv2,sys,os,glob,numpy as np
o,f,k,S=sys.argv[1:5]; S=S.split(','); W=sys.argv[5].split(',') if len(sys.argv)>5 else sorted({os.path.basename(q).split('@')[0] for q in glob.glob(f'{f}/*.{k}.jpg')}); os.makedirs(o,exist_ok=True)
for n in W:
    I=[cv2.imread(f'{f}/{n}@{s}.{k}.jpg') for s in S]; I=[q for q in I if q is not None]
    if not I: continue
    for q,s in zip(I,S): cv2.putText(q,s,(12,34),0,0.9,(255,255,255),2,cv2.LINE_AA)
    g=np.full((I[0].shape[0],8,3),255,np.uint8) if k=='p' else np.full((8,I[0].shape[1],3),255,np.uint8); r=[]
    for q in I: r+=[g,q]
    cv2.imwrite(f'{o}/{n}.{k}.jpg',(np.hstack if k=='p' else np.vstack)(r[1:]),[1,90])
