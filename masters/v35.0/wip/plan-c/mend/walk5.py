# ch5 ending D, 8.5 to 12.6 s: where he stands from the lens's axis (degrees, right is plus) and how far, for a lens path and a turn
import math
sm=lambda k:(lambda q:q*q*(3-2*q))(min(1,max(0,k)))
def he(t):
    if t<8.5: return (0.18,-0.55)
    if t<10.6: k=sm((t-8.5)/2.1); return (0.18+0.02*k,-0.55+0.70*k)
    k=sm((t-10.6)/2.4); return (0.2-2.55*k,0.15-1.9*k)
bear=lambda a,b: math.degrees(math.atan2(b[0]-a[0],-(b[1]-a[1])))
def run(name,P,Y,half):
    # P: [(t0,t1,A,B)], Y: [(t0,t1,a,b)] in degrees right of -z
    out=[]; bad=0
    for i in range(42):
        t=8.5+i*0.1; p=None
        for t0,t1,A,B in P:
            if t>=t0 or p is None: k=sm((t-t0)/(t1-t0)); p=(A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k)
        y=None
        for t0,t1,a,b in Y:
            if t>=t0 or y is None: y=a+(b-a)*sm((t-t0)/(t1-t0))
        h=he(t); d=math.dist(p,h); off=bear(p,h)-y; w=math.degrees(math.atan2(0.30,d)); hd=math.degrees(math.atan2(0.14,d))
        whole=abs(off)+hd<half; out_=abs(off)-w>half; s='whole' if whole else 'out' if out_ else 'CUT'; bad+=s=='CUT'; out.append(f'{t:.1f} {p[0]:.2f},{p[1]:.2f} off {off:.0f} at {d:.2f} {s}')
    print(name,'cut in',bad,'of 42'); print('   '+' | '.join(out[::4]))
def lens(N,BACK,YB,tm,shift=0,new=True):
    W=(0.18+0.27*N,0.5+1.05*N); A=(-1.45+0.55*N,-0.55+0.60*N); f=lambda a,b:bear(a,b)
    yt=f(W,(0.98,-0.27))-math.degrees(0.195*N)-shift; ya=f(A,(-2.85,-2.15))-math.degrees(0.078*N)
    if not new: return [(8.5,12.5,W,A)],[(8.5,12.5,yt,ya)]
    return [(8.5,tm,W,BACK),(tm,12.5,BACK,A)],[(8.5,tm,yt,YB),(tm,12.5,YB,ya)]
if __name__=='__main__':
    P,Y=lens(0,None,None,0,0,False); print('desk today yaw',Y); run('desktop as it is now',P,Y,52)
    P,Y=lens(1,None,None,0,0,False); print('phone yaw',Y); run('phone as it is now',P,Y,18.5)
    for tm in (10.4,10.6,10.8):
        for B in ((-0.25,1.25),(-0.1,1.35),(0.1,1.45),(0.3,1.5)):
            for yb in (24,16,8): 
                P,Y=lens(0,B,yb,tm,4.3); run(f'desk tm {tm} back {B} yaw {yb}',P,Y,52)
