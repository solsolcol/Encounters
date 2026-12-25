import json,re,sys,math
P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/'
def rd(scr,e):
    R={}
    for l in open(f'{P}lens-{scr}-end{e}.txt'):
        m=re.match(r'end(\w) ([\d.]+) (\{.*)$',l)
        if m: R[float(m[2])]=json.loads(m[3])
    return R
def proj(q,x,y,z):
    M=q['m']; d=[x-M[12],y-M[13],z-M[14]]
    cx=d[0]*M[0]+d[1]*M[1]+d[2]*M[2]; cy=d[0]*M[4]+d[1]*M[5]+d[2]*M[6]; cz=d[0]*M[8]+d[1]*M[9]+d[2]*M[10]
    if cz>-0.05: return None
    return (cx*q['p'][0]/-cz, cy*q['p'][1]/-cz, -cz)
scr,e,xs,zs=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]); R=rd(scr,e)
for t in sorted(R):
    q=R[t]; f=proj(q,300+xs,0,5-zs); h=proj(q,300+xs,1.72,5-zs)
    fr=[proj(q,295.4+1.26667*k,1.4,2.5) for k in range(7)]; fr=[round(p[0],2) for p in fr if p and abs(p[0])<1.2]
    ph=q.get('ph'); pb=None
    if isinstance(ph,list): pb=[round(min(p[0] for p in ph),2),round(max(p[0] for p in ph),2),round(min(p[1] for p in ph),2),round(max(p[1] for p in ph),2)]
    w=0.27*q['p'][0]/f[2] if f else 0
    print(t,'feet',f and (round(f[0],2),round(f[1],2)),'head',h and (round(h[0],2),round(h[1],2)),'half',round(w,2),'tall %.2f'%((h[1]-f[1])/2) if f and h else '','frames',fr,'phone',pb)
