# edges.py <today's walk> <mine> <w/h>: WHOSE HEAD STANDS NEARER THE PICTURE'S SIDE THAN A TWENTIETH OF ITS WIDTH, and nearer than today: film by film, stretch by stretch (a face of 7 hundredths of the height or more)
import sys,json,math
A,B=json.load(open(sys.argv[1])),json.load(open(sys.argv[2])); asp=float(sys.argv[3]); W=0.105
def heads(r):
    m=r[3] or r[2]; th=math.tan(r[1]*math.pi/360); tw=th*asp; out={}
    for q in (r[5][10] if r[5] and len(r[5])>10 else []):
        d=[q[1]-m[12],q[2]-m[13],q[3]-m[14]]; z=-(d[0]*m[8]+d[1]*m[9]+d[2]*m[10])
        if z<0.25: continue
        x=(d[0]*m[0]+d[1]*m[1]+d[2]*m[2])/z/tw; y=(d[0]*m[4]+d[1]*m[5]+d[2]*m[6])/z/th; half=W*q[4]/z/tw; size=0.19*q[4]/(2*z*th*0.78); face=q[5]*m[8]+q[6]*m[9]+q[7]*m[10]
        out[q[0]]=(1-(abs(x)+half),x,y,size,face)
    return out
n=0
for k,FB in B['films'].items():
    FA=A['films'].get(k); 
    if not FA: print(k,'not in today\'s'); continue
    RA={round(r[0]*30):r for r in FA['rows']}; run={}
    def tell(i,v):
        global n
        if v[1]-v[0]>=0.3: n+=1; print('%-6s %6.2f to %6.2f  head %-6s %-5s %.3f of the half width from the side (today %s), size %.2f%s'%(k,v[0],v[1],i,'left' if v[3]<0 else 'right',v[2],'%.3f'%v[4] if v[4] is not None else 'out',v[5],'' if v[6]>-0.2 else ', from behind'))
    ids={}
    for r in FB['rows']:
        t=r[0]; hb=heads(r); ra=RA.get(round(t*30)) or RA.get(round(t*30)-1) or RA.get(round(t*30)+1); ha=heads(ra) if ra else {}
        la=sorted(ha.values(),key=lambda q:-q[3]); 
        for i,q in hb.items():
            near=q[0]<0.1 and q[0]>-0.75*2*0.105 and abs(q[2])<0.8 and q[3]>=0.07 and abs(q[1])<1
            # the same person today: the head whose size and height are nearest
            c=min(la,key=lambda z: abs(z[1]-q[1])+abs(z[2]-q[2])+3*abs(z[3]-q[3])) if la else None; mt=c[0] if c and abs(c[1]-q[1])+abs(c[2]-q[2])<0.5 else None
            if near and (mt is None or q[0]<mt-0.02):
                v=run.get(i)
                if v and t-v[1]<0.2:
                    v[1]=t
                    if q[0]<v[2]: v[2],v[3],v[4],v[5],v[6]=q[0],q[1],mt,q[3],q[4]
                else:
                    if v: tell(i,v)
                    run[i]=[t,t,q[0],q[1],mt,q[3],q[4]]
    for i,v in run.items(): tell(i,v)
print(n,'stretches')
