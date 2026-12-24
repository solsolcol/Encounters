# shapes.py <who> <npz of a drawn neutral-ish face> : how far each of our eleven shapes moves the points a viewer reads, in mm, at full weight
import sys, numpy as np; T='/home/user/Encounters/tools/face'; sys.path.insert(0,T); import facedraw as FD
H0='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-state/meas'
who,npz=sys.argv[1],sys.argv[2]; h=FD.Head(H0+'/dump-'+who); f=h.P['face']; lx=f['m'][:,FD.MORPHS.index('lookX'),0]; k=np.abs(lx)>0.92*np.abs(lx).max(); e=f['pos'][k]*h.SC; C=np.array([e[:,0].mean(), e[:,1].mean()-0.028, e[:,2].mean()])
d=np.load(npz); P=d['P'][0]; K=2.1; W,H=524,656
V=(f['pos']*h.SC-C)*1000; N=f['nor']; pts={'inner brow R':107,'inner brow L':336,'mid brow R':105,'mid brow L':334,'outer brow R':70,'outer brow L':300,'between brows':9,'upper lid R':159,'lower lid R':145,'cheek apple R':205,'cheek apple L':425,'under eye R':119,'nostril R':129,'nose tip':1,'upper lip':0,'lower lip':17,'lip corner R':61,'lip corner L':291,'chin':152,'jaw side R':172}
print(who,'face verts',len(V),'size mm',np.ptp(V,0).round())
nm=FD.MORPHS; print('point'.ljust(15)+' '.join(n[:6].rjust(6) for n in nm))
for n,i in pts.items():
    x=(P[i,0]-W/2)/K; y=-(P[i,1]-H/2)/K; dist=np.hypot(V[:,0]-x,V[:,1]-y)-0.02*np.clip(V[:,2],-50,60); c=np.argsort(np.hypot(V[:,0]-x,V[:,1]-y))[:40]; c=c[np.argsort(-V[c,2])][:12]
    m=f['m'][c]*h.SC*1000; print(n.ljust(15)+' '.join(('%.1f'%np.linalg.norm(m[:,j].mean(0))).rjust(6) for j in range(11))+'   vert '+' '.join(('%+.1f'%m[:,j,1].mean()) for j in (1,2,3,5,6,7)))
print('moved by no shape at all (points of the front of the face):', round(100*float((np.abs(f['m']).max(axis=(1,2))*h.SC*1000<0.05)[V[:,2]>-40].mean())),'%')
