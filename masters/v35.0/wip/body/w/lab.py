"""lab.py: which points of a body are skin by their paint: the face's own colours against the shirt's"""
import sys; sys.path.insert(0,'.'); import glb,inv,view,numpy as np,cv2
from slice import vcol
A='/tmp/claude-0/s/917798009212/scratchpad/ag/body/tree/assets/'
def lab(c): return cv2.cvtColor((c[None]/255).astype(np.float32),cv2.COLOR_BGR2LAB)[0].astype(float)
def skinlike(M):
    """the likelihood ratio of a point's colour: hands, forearms, neck and face as skin; the trunk and the sleeves over the elbow as cloth"""
    import soft
    inv.prep(M); X=M['X0']; J=M['joints']; ix=J.index; D=soft.dense(M); C=lab(vcol(M)); G=M['G0']; P=lambda n:G[ix(n)][:3,3]; ny=P('neck')[1]
    sk=(D[:,ix('LeftForeArm')]+D[:,ix('RightForeArm')]>.9)|((D[:,ix('Head')]+D[:,ix('headfront')]>.6)&(X[:,2]>P('Head')[2]+.03)&(X[:,1]<P('Head')[1]+.09))
    cl=(D[:,ix('Spine01')]+D[:,ix('Spine02')]>.8)&(X[:,1]<P('LeftArm')[1]-.08)
    b=lambda c:np.clip(((c-np.array([0,-60,-60]))/np.array([100,120,120])*np.array([20,30,30])).astype(int),0,np.array([19,29,29]))
    H=[np.zeros((20,30,30)) for _ in 'ab']
    for h,m in zip(H,(sk,cl)): q=b(C[m]); np.add.at(h,(q[:,0],q[:,1],q[:,2]),1)
    from scipy.ndimage import gaussian_filter
    H=[gaussian_filter(h,1.0)+1e-9*h.sum() for h in H]; H=[h/h.sum() for h in H]; q=b(C); r=np.log(H[0][q[:,0],q[:,1],q[:,2]]/H[1][q[:,0],q[:,1],q[:,2]]); return r,C
if __name__=='__main__':
    rows=[]
    for k in ['p53lilyh','p54ryanh','p54meilingh','p53desmondh','p54bennyh','p54roseh','p54jasonh']:
        M=glb.load(A+k+'.glb'); r,C=skinlike(M); t=np.stack([np.where(r>0,60,200),np.where(r>0,120,120),np.where(r>0,230,90)],1).astype(float)*np.clip(np.abs(r)/6,.45,1)[:,None]; view.shot(M,None,0,0,'neck',.3)
        row=[view.shot(M,None,0,az,'neck',.34,off=(0,-.04,0),W=440,H=440,el=el,mode='tint',tint=t) for az,el in ((0,18),(60,18),(180,25))]+[view.shot(M,None,0,60,'LeftForeArm',.30,off=(0,.10,0),W=440,H=440,mode='tint',tint=t)]; im=np.concatenate(row,1); cv2.putText(im,k,(8,20),0,.6,(255,255,255),1); rows.append(im)
    cv2.imwrite('lab.jpg',np.concatenate(rows,0),[1,90])
