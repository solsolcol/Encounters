import math; exec(open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/mend/walk5.py').read().split("if __name__")[0])
def score(P,Y,half):
    c=0; m=0; dm=9; last=None; sp=0
    for i in range(42):
        t=8.5+i*0.1; p=y=None
        for t0,t1,A,B in P:
            if t>=t0 or p is None: k=sm((t-t0)/(t1-t0)); p=(A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k)
        for t0,t1,a,b in Y:
            if t>=t0 or y is None: y=a+(b-a)*sm((t-t0)/(t1-t0))
        h=he(t); d=math.dist(p,h); off=bear(p,h)-y; hd=math.degrees(math.atan2(0.13,d)); w=math.degrees(math.atan2(0.30,d)); dm=min(dm,d)
        if not (abs(off)+hd<half or abs(off)-w>half): c+=1
        m=max(m,abs(off)+hd-half); 
        if last: sp=max(sp,math.dist(p,last)/0.1)
        last=p
    return c,round(m,1),round(dm,2),round(sp,2)
R=[]
for tm in (10.4,10.6,10.8,11.0,11.2):
    for x in (-0.1,0.1,0.3,0.45,0.6):
        for z in (1.4,1.55,1.7,1.9):
            for yb in range(-24,13,4):
                P,Y=lens(1,(x,z),yb,tm,0); R.append((score(P,Y,18.5),tm,(x,z),yb))
R.sort(); print('phone best:'); [print(r) for r in R[:6]]
s,tm,B,yb=R[0]; P,Y=lens(1,B,yb,tm,0); run('phone chosen',P,Y,18.5)
P,Y=lens(0,(-0.1,1.35),16,10.6,4.3); print('desk',score(P,Y,52))
