import math; exec(open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/mend/walk5.py').read().split("if __name__")[0])
def he2(t): return he(min(t,13.0))
def sc(N,B,yb,tm,te,shift,half,show=False):
    W=(0.18+0.27*N,0.5+1.05*N); A=(-1.45+0.55*N,-0.55+0.60*N); yt=bear(W,(0.98,-0.27))-math.degrees(0.195*N)-shift; ya=bear(A,(-2.85,-2.15))-math.degrees(0.078*N)
    c=0; m=-99; dm=9; sp=0; last=None; ys=0; ly=None; out=[]
    for i in range(int((te-8.5)*10)+1):
        t=8.5+i*0.1
        if t<tm: k=sm((t-8.5)/(tm-8.5)); p=(W[0]+(B[0]-W[0])*k,W[1]+(B[1]-W[1])*k); y=yt+(yb-yt)*k
        else: k=sm((t-tm)/(te-tm)); p=(B[0]+(A[0]-B[0])*k,B[1]+(A[1]-B[1])*k); y=yb+(ya-yb)*k
        h=he2(t); d=math.dist(p,h); off=bear(p,h)-y; hd=math.degrees(math.atan2(0.13,d)); w=math.degrees(math.atan2(0.30,d)); dm=min(dm,d)
        if not (abs(off)+hd<half or abs(off)-w>half): c+=1
        m=max(m,abs(off)+hd-half)
        if last: sp=max(sp,math.dist(p,last)/0.1); ys=max(ys,abs(y-ly)/0.1)
        last=p; ly=y; out.append(f'{t:.1f}:{off:.0f}@{d:.2f}')
    if show: print(' '.join(out[::3]))
    return c,round(max(m,-6),1),round(max(0,1.05-dm),2),round(sp,2),round(ys),round(dm,2)
for N,half,shift in ((0,52,4.3),(1,18.5,0)):
    R=[]
    for te in (13.0,13.4):
        for tm in (10.2,10.4,10.6,10.8):
            for x in ((-0.3,-0.1,0.1,0.3) if N==0 else (-0.1,0.1,0.3,0.45)):
                for z in (1.2,1.35,1.5) if N==0 else (1.4,1.55,1.7):
                    for yb in range(-24,29,4): R.append((sc(N,(x,z),yb,tm,te,shift,half),te,tm,(x,z),yb))
    R.sort(key=lambda r:(r[0][0],r[0][2],r[0][1],r[0][3])); print('N',N); [print(r) for r in R[:5]]
    s,te,tm,B,yb=R[0]; sc(N,B,yb,tm,te,shift,half,True)
