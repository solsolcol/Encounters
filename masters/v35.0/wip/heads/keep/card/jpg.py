import cv2,glob,os,sys
A,B=sys.argv[1:3]
for d in sorted(glob.glob(A+'/*/')):
    o=B+'/'+os.path.basename(d.rstrip('/')); os.makedirs(o,exist_ok=True)
    for f in glob.glob(d+'*.png'): cv2.imwrite(o+'/'+os.path.basename(f)[:-4]+'.jpg',cv2.imread(f),[1,95])
