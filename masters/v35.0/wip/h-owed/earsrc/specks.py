import sys,os,subprocess,numpy as np; sys.path.insert(0,'tools/face'); import borderpaint as bp; from scipy.spatial import cKDTree; from scipy.ndimage import label
for w,U in (('p55cherylh',830.),('p55cheryl',830.),('p55zavh',870.)):
    D=sys.argv[1]+'/s-'+w; os.makedirs(D,exist_ok=True); subprocess.run(['node','tools/face/faceraw.mjs',sys.argv[1]+'/'+w+'.out.glb',D],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); b=bp.Body(D,U); os.remove(D+'/raw.bin')
    yy,xx=np.where(b.own>=0); t=b.own[yy,xx]; m=b.C[t][:,1]>0.62; yy,xx,t=yy[m],xx[m],t[m]; e0,e1=b.b0[yy,xx][:,None],b.b1[yy,xx][:,None]; pos=(b.P[b.T[t,0]]*e0+b.P[b.T[t,1]]*e1+b.P[b.T[t,2]]*(1-e0-e1))*U; col=b.sheet[yy,xx]; L=bp.lum(col); dark=L<74; tr=cKDTree(pos); br=np.where(L>92)[0]; print(w,'texels over the shoulders',len(pos),'bright',len(br))
    td=cKDTree(pos[dark]); f=[]; r=5.0
    nb=tr.query_ball_point(pos[br],r,return_length=True); nd=td.query_ball_point(pos[br],r,return_length=True); s=nd/np.maximum(nb,1)>0.86; sp=br[s]; print('  bright texels with dark hair all round:',len(sp))
    if len(sp):
        q=pos[sp]; g=cKDTree(q); seen=np.full(len(q),-1); n=0
        for i in range(len(q)):
            if seen[i]>=0: continue
            st=[i]; seen[i]=n
            while st:
                for j in g.query_ball_point(q[st.pop()],1.6):
                    if seen[j]<0: seen[j]=n; st.append(j)
            n+=1
        for k in range(n): z=seen==k; print('   spot',k,'texels',int(z.sum()),'at',(q[z].mean(0)/U).round(3),'brightest',col[sp[z]][L[sp[z]].argmax()].astype(int),'wide',round(float(np.ptp(q[z],axis=0).max()),1),'mm') if k<40 else None
