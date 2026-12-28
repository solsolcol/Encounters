import json,numpy as np,cv2
J=json.load(open('/tmp/ryuv/r.json')); im=cv2.imread('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/ryansheet.png'); lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
S=lin(im/255.0)@np.array([.0722,.7152,.2126]); H=im.shape[0]
G=[np.fromfile('/tmp/ryuv/r.%s.pos'%q['nm'],np.float32).reshape(-1,3) for q in J]; al=np.vstack(G); K=1.76/np.ptp(al[:,1]); lo=al[:,1].min(); TOP=1.76
for q in J:
    if q['mat'] in ('mouth','lid'): continue
    P=np.fromfile('/tmp/ryuv/r.%s.pos'%q['nm'],np.float32).reshape(-1,3); U=np.fromfile('/tmp/ryuv/r.%s.uv'%q['nm'],np.float32).reshape(-1,2); X=(P-[0,lo,0])*K; T=np.fromfile('/tmp/ryuv/r.%s.idx'%q['nm'],np.uint32).reshape(-1,3)
    print(q['nm'],q['mat'],q['N'],X.min(0).round(3),X.max(0).round(3)); c=X[T].mean(1); u=U[T].mean(1)%1; y=S[(u[:,1]*H).astype(int)%H,(u[:,0]*H).astype(int)%H]
    top=TOP
    for a in np.arange(0,0.20,0.01):
        m=(c[:,1]<top-a)&(c[:,1]>=top-a-0.01)&(c[:,2]>c[:,2].max()-0.09)&(y<0.05)
        if m.sum()>20: print('  %.2f under the top: %6d, luminance 10%% %.4f  middle %.4f  90%% %.4f'%(a,m.sum(),*np.quantile(y[m],[.1,.5,.9])))
