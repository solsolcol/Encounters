"""panes.py : on a wide page, second by second: every upright of his glass, the held phone's box (x 0.03..0.31, its top 0.014), and a man of height 1.72*s standing at (x, z) behind the glass: his middle, half his shoulders, the crown of his head, his knee and his feet"""
import json,re,sys
P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/'
def rd(e): return {float(m[2]):json.loads(m[3]) for l in open(f'{P}lens-desk-end{e}.txt') if (m:=re.match(r'end(\w) ([\d.]+) (\{.*)$',l))}
def pr(q,x,y,z):
    M=q['m']; d=[x-M[12],y-M[13],z-M[14]]; cx=d[0]*M[0]+d[1]*M[1]+d[2]*M[2]; cy=d[0]*M[4]+d[1]*M[5]+d[2]*M[6]; cz=d[0]*M[8]+d[1]*M[9]+d[2]*M[10]
    return None if cz>-0.05 else (cx*q['p'][0]/-cz, cy*q['p'][1]/-cz, -cz)
UP=[-4.6+1.26667*k for k in range(7)]+[-0.7,0.05,0.8]
W={'A':(20,25),'B':(43,47),'C':(37.5,41)}
def show(e,x=None,z=None,s=1.0):
    R=rd(e)
    for t in sorted(R):
        if not W[e][0]<=t<=W[e][1] or (t*2)%2: continue
        q=R[t]; u=sorted((round(p[0],2),round(a,2)) for a in UP if (p:=pr(q,300+a,1.4,2.5)) and abs(p[0])<1.0); o=''
        if x is not None:
            f,k,h=[pr(q,300+x,y*s,5-z) for y in (0,0.5,1.72)]; o=f' man {h[0]:.2f} half {0.24*s*q["p"][0]/h[2]:.2f} head {h[1]:.2f} knee {k[1]:.2f} feet {f[1]:.2f} px tall {(h[1]-f[1])*360:.0f}'
        print(e,t,'eye z %.2f x %.2f y %.2f'%(q['m'][14],q['m'][12]-300,q['m'][13]),'uprights',[f'{a}@{b}' for a,b in u],o)
if __name__=='__main__': show(sys.argv[1],*[float(v) for v in sys.argv[2:]])
