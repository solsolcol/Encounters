import gzip,json,glob,os,sys
T=0
for f in sorted(glob.glob('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-net/k210/*.json.gz')):
    K=json.load(gzip.open(f)); I=K['ids']; key=os.path.basename(f).split('.')[0]; segs=[(l,K['segs'][l],I) for l in K['order']]+[(l,q['segs'][l],q['ids']) for l,q in zip(K.get('alone',[]),K.get('parts',[])) if q for l in q['order'] if l in q['segs']]
    out=[]
    for l,S,J in segs:
        R=[(r[0]/10,J[r[1]],r[2]) for r in S['snd']]
        for i,(t,n,v) in enumerate(R):
            if v==-2 and not any(m==n and u!=-2 and 0<=s-t<=0.6 for s,m,u in R): out.append((l,t,n))
    T+=len(out)
    if out: print(key,len(out),'; '.join('%s %.1f s %s'%q for q in out[:7]))
print(T)
