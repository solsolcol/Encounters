# steps.py <chapter> <who> : how far each foot goes and how often it sets off, how far the hips and the head go, how sharply (the largest change of speed in a picture), live and new
import json,glob,sys
P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people/net/'
ch,w=sys.argv[1:3]
for tag in ('live','new'):
    for f in sorted(glob.glob(P+'%s-%s*.json'%(ch,tag))):
        for film,v in json.load(open(f)).items():
            R=v.get(w); 
            if not R: continue
            Q=[r[4] if isinstance(r[4],list) else r[4:] for r in R]; T=[r[0] for r in R]; o=[]
            for i,n in ((0,'hips'),(1,'head'),(4,'handL'),(5,'handR'),(6,'footL'),(7,'footR')):
                p=[(q[3*i]/1e4,q[3*i+1]/1e4,q[3*i+2]/1e4) for q in Q]; s=0; sets=0; go=False; J=0; lv=None
                for k in range(1,len(p)):
                    if T[k]-T[k-1]>0.05: lv=None; continue
                    d=[p[k][j]-p[k-1][j] for j in range(3)]; m=sum(x*x for x in d)**.5; s+=m
                    if lv is not None: J=max(J,sum((a-b)**2 for a,b in zip(d,lv))**.5*30*100) if m<0.5 else J
                    lv=d
                    g=m*30>0.15
                    if g and not go: sets+=1
                    go=g
                o.append('%s %.1f m%s, %d'%(n,s,(' x%d'%sets) if 'foot' in n else '',J))
            print(tag,film,' | '.join(o))
