import sys,os,numpy as np,cv2
T_='/tmp/claude-0/s/917798009212/scratchpad/ag/heads2/t270/tools/face'; sys.path.insert(0,T_); D=sys.argv[1]; OUT=sys.argv[2]; sys.argv=['x',D,T_+'/standard.json']
import facedraw as F
h=F.Head(D); f=h.P['face']['pos']*h.SC; b=h.P['body']['pos']*h.SC; print('scale',h.SC,'face y',f[:,1].min(),f[:,1].max(),'z',f[:,2].min(),f[:,2].max(),'body y',b[:,1].min(),b[:,1].max(),'T',h.T.shape)
if os.environ.get('SHEET'): h.T=np.ascontiguousarray(cv2.imread(os.environ['SHEET'])[...,::-1]).astype(h.T.dtype)
lo=f[:,1].min(); C=np.array([0,lo-0.06,f[:,2].mean()])
for n,yaw in (('front',0),('left',40),('right',-40)):
    r=h.draw({},yaw,C,240,6,asp=0.75,mode='paint',ss=1,lash=False); im=r[0] if isinstance(r,tuple) else r; cv2.imwrite(OUT+'-'+n+'.jpg',np.asarray(im)[...,::-1],[1,92]); print(n,np.asarray(im).shape)
