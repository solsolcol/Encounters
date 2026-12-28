import cv2,sys,os,glob
d=sys.argv[1]; pat=sys.argv[2] if len(sys.argv)>2 else ''
for f in sorted(glob.glob(d+'/old/page/*'+pat+'*.jpg')):
    n=f.replace('/old/','/new/')
    if not os.path.exists(n): continue
    r=[]
    for g in (f,n):
        m=cv2.imread(g,0); h,w=m.shape; bt=int(h*.12) if h>w else 0
        r+= [m[h//2-20:h//2+20,4:4+max(12,w//24)].mean(), m[bt+6:bt+6+max(12,h//60), w//2-60:w//2+60].mean(), m[h//2-60:h//2+60,w//2-60:w//2+60].mean()]
    print(os.path.basename(f)[:-4], ' old L%.1f T%.1f M%.1f' % tuple(r[:3]), ' new L%.1f T%.1f M%.1f' % tuple(r[3:]), ' <<' if abs(r[0]-r[3])>8 and min(r[0],r[3])<5 else '')
