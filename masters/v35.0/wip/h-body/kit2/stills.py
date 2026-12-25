# stills.py <name> <page> <film> <from> <step> <n> <out.jpg> [other name] : n pictures of a film from each version, one row a version, full size
import sys,json,glob,subprocess,numpy as np,cv2
a=sys.argv[1:]; n,pg,f,t0,st,N,out=a[0],a[1],a[2],float(a[3]),float(a[4]),int(a[5]),a[6]; V=[n]+a[7:]; R=[]
for v in V:
    j=None
    for q in glob.glob('/root/h-body/v/%s/%s/%s-*.json'%(v,pg,f)):
        d=json.load(open(q)); T=d['at']
        if T[0]-0.05<=t0 and T[-1]+0.05>=t0+st*(N-1): j=(q,d)
    if not j: sys.exit('no film of '+f+' '+str(t0)+' in '+v)
    c=cv2.VideoCapture(j[0][:-5]+'.mp4'); F=[]; T=np.array(j[1]['at']); want=[int(np.argmin(abs(T-(t0+st*i)))) for i in range(N)]; i=0; k=0; got={}
    while True:
        ok,im=c.read()
        if not ok: break
        if i in want: got[i]=im
        i+=1
    F=[got[w] for w in want]; R.append(np.hstack(F))
cv2.imwrite(out,np.vstack(R),[1,90]); print(out,np.vstack(R).shape)
