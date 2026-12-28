"""seam.py: does the skin of the neck, where HEADS' faces end, stand where it stood? For each full body: the points of the skin nearest the face's lower edge (within 4 mm) and all the skin of the throat over the neck's joint, today's ties against the new, in the talk and the rest"""
import sys; sys.path.insert(0,'.'); import glb,numpy as np
from scipy.spatial import cKDTree
S='/tmp/claude-0/s/917798009212/scratchpad/ag/body/'; NEW=(sys.argv[1] if len(sys.argv)>1 else 'cloth2')+'/'
for f,k,tk in [('p53lilyh','p54lily',['Idle_3','Talk_with_Right_Hand_Open','Walking']),('p54ryanh','p54ryan',['Idle_4','Stand_and_Chat','Listening_Gesture']),('p54meilingh','p54meiling',['Hands_Pockets','Talk_with_Right_Hand_Open','Walking']),('p53desmondh','p54desmond',['Hands_Pockets','Talk_with_Hands_Open','Walking']),('p54bennyh','p54benny',['Hands_Pockets','Talk_with_Hands_Open','Walking']),('p54roseh','p54rose',['Idle_3','Talk_with_Right_Hand_Open','Walking']),('p54jasonh','p54jason',['Long_Breathe_and_Look_Around','Talk_with_Hands_Open','Walking'])]:
    N=glb.load(S+'arms2/'+k+'.glb'); A=glb.load(S+'tree/assets/'+f+'.glb'); B=glb.load(S+NEW+f+'.glb'); Bn,G=glb.pose(A); X=glb.skin(A,Bn); e=np.load('edge-'+f+'f.npy'); T=cKDTree(X); d,i=T.query(e); near=np.unique(i[d<.004])
    out=[]
    for t in tk:
        D=glb.dur(N,t); m=np.zeros(len(near))
        for u in range(6):
            M4,_=glb.pose(N,t,D*(u+.5)/6); a=glb.skin(A,M4); b=glb.skin(B,M4); m=np.maximum(m,np.linalg.norm(a[near]-b[near],axis=1)*1000)
        out.append(f'{t} {np.median(m):.2f}/{np.quantile(m,.95):.2f}/{m.max():.2f}')
    w=np.nonzero(np.abs(A['w']-B['w']).max(1)+(A['j']!=B['j']).any(1)>0)[0]; ny=G[A['joints'].index('neck')][:3,3]; hit=np.intersect1d(near,w); print(f, 'edge points',len(e),'skin points at the edge',len(near),'of which with new ties',len(hit),'| moved mm (middle/95/most):',' · '.join(out)); 
    if len(hit): h=X[hit]; print('      where: y over the neck joint %.1f..%.1f cm, x %.1f..%.1f, z from the joint %.1f..%.1f'%tuple(np.array([(h[:,1]-ny[1]).min(),(h[:,1]-ny[1]).max(),h[:,0].min(),h[:,0].max(),(h[:,2]-ny[2]).min(),(h[:,2]-ny[2]).max()])*100))
