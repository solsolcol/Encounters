import json,sys,numpy as np; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch'); from flip import load
s=open('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/scab.txt').read(); i=s.find('{"ryan"'); J=json.JSONDecoder().raw_decode(s[i:])[0]
for who,f in (('ryan','/tmp/ry.glb'),('desmond','/tmp/ds.glb')):
    r=load(f); P,T,G,names=r['face']; M=r['mouth'][0]; c=(M.min(0)+M.max(0))/2; mm=24.0/((M[:,0].max()-M[:,0].min())/2); L=(P-c)*mm; q=L[T].mean(1); z=(np.abs(q[:,0])<26)&(q[:,1]<20)&(q[:,1]>-45)&(q[:,2]>-22); t=T[z]; nrm=lambda X: np.cross(X[t[:,1]]-X[t[:,0]],X[t[:,2]]-X[t[:,0]]); n0=nrm(P); out=[]
    for row in J[who][::6]:
        w=row[3]; X=P+sum(v*G[names.index(k)] for k,v in w.items() if k in names); a=nrm(X); fr=(a[:,2]<0)&(n0[:,2]>0); ar=np.linalg.norm(a,axis=1)/2*mm*mm; out.append((row[0],round(float(ar[fr].sum()),1),q[z][fr].mean(0).round(0).tolist() if fr.any() else None))
    print(who,'worst strings:',[ (r_[0],r_[4][:120]) for r_ in J[who] if r_[4]][:4]); print('   skin turned to the back near the mouth, sq mm and where (mm from the mouth):',out)
