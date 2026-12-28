import json,sys
A,B=[json.loads([l for l in open(p) if l.startswith('{')][0]) for p in sys.argv[1:3]]; J=['hips','head','left hand','right hand','left foot','right foot']
for f in A:
    if isinstance(A[f],str) or isinstance(B[f],str): print(f,A[f] if isinstance(A[f],str) else '',B[f] if isinstance(B[f],str) else ''); continue
    n=0; w=(0,'',0); at=[]
    for a,b in zip(A[f],B[f]):
        if a[1] is None or b[1] is None: continue
        d=[sum((a[1+3*i+k]-b[1+3*i+k])**2 for k in range(3))**.5 for i in range(6)]; m=max(d)
        if m>0.0005: n+=1; at.append(a[0])
        if m>w[0]: w=(m,J[d.index(m)],a[0])
    seg=[]
    for t in at:
        if seg and t-seg[-1][1]<0.3: seg[-1][1]=t
        else: seg.append([t,t])
    print(f"{f}: {len(A[f])} pictures, {n} differ by over half a millimetre; worst {w[0]*100:.1f} cm ({w[1]} at {w[2]} s) in "+(' '.join(f'{a:.1f}-{b:.1f}' for a,b in seg[:10]) or 'none'))
