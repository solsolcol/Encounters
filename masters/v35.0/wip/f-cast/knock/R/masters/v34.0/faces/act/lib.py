# lib.py: what everything here shares: a recording opened, its face in millimetres on the kit's own head, its head's turns, its talk and its silences
import numpy as np, json, os, re, sys, glob
from scipy.ndimage import gaussian_filter1d, median_filter
HERE=os.environ.get('ACT_WORK') or os.getcwd()            # THE WORK FOLDER, make.sh's: beat/ and out/sh/ (the recordings' numbers: get.py, shoulders.py), person-*.json, talk95-*.json, marks/ and heads.json of the shipped heads, rows-lips.json, out/. (It was one session's own temporary folder, written out in seven files: gone with it, nobody's performance could have been made again)
RIG=os.environ.get('FACERIG_DATA') or '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/knock/R/masters/v34.0/faces/rig'; HERO=os.environ.get('HERO_DROP') or HERE+'/hero'      # ict/ict.npz (../rig/README.md); and the new head of Cheryl that was dropped (R200), for the drawings of strip3, ham and doll2 alone
Z=np.load(RIG+'/ict/ict.npz'); NEU=Z['neutral'].astype(np.float64); EXP=Z['exp']; EN=[str(x) for x in Z['expN']]; EI={n:i for i,n in enumerate(EN)}
LM68=[1225,1888,1052,367,1719,1722,2199,1447,966,3661,4390,3927,3924,2608,3272,4088,3443,268,493,1914,2044,1401,3615,4240,4114,2734,2509,978,4527,4942,4857,1140,2075,1147,4269,3360,1507,1542,1537,1528,1518,1511,3742,3751,3756,3721,3725,3732,5708,5695,2081,0,4275,6200,6213,6346,6461,5518,5957,5841,5702,5711,5533,6216,6207,6470,5517,5966]
MM=88/np.linalg.norm(NEU[LM68[36]]-NEU[LM68[45]])          # the units Until Dawn was read in: outer eye corners 88 mm apart
def ict(n):
    m=re.match(r'(.*)(Left|Right)$',n)
    if n in('browInnerUp','cheekPuff'): return [n+'_L',n+'_R']
    if m and m[1] not in('jaw','mouth'): return [m[1]+('_L' if m[2]=='Left' else '_R')]
    return [n]
def mover(names,lm,ax):                                          # how far one mark goes along one axis, a unit of each named shape, mm
    v=np.zeros(len(names))
    for i,n in enumerate(names):
        for k in ict(n):
            if k in EI: v[i]+=EXP[EI[k]][LM68[lm],ax]*MM
    return v
# (LM68: 17..21 one brow outer to inner, 22..26 the other inner to outer; 36..41, 42..47 the eyes; 48 54 the corners; the kit's own left is at +x)
RD=lambda e:np.radians(e)
def eul(E):                                                     # (n,3) x y z in degrees, turned in that order
    x,y,z=RD(E[:,0]),RD(E[:,1]),RD(E[:,2]); cx,sx,cy,sy,cz,sz=np.cos(x),np.sin(x),np.cos(y),np.sin(y),np.cos(z),np.sin(z); n=len(E); X=np.zeros((n,3,3)); Y=X.copy(); Q=X.copy()
    X[:,0,0]=1;X[:,1,1]=cx;X[:,1,2]=-sx;X[:,2,1]=sx;X[:,2,2]=cx; Y[:,1,1]=1;Y[:,0,0]=cy;Y[:,0,2]=sy;Y[:,2,0]=-sy;Y[:,2,2]=cy; Q[:,2,2]=1;Q[:,0,0]=cz;Q[:,0,1]=-sz;Q[:,1,0]=sz;Q[:,1,1]=cz
    return X@Y@Q
def ang(R):                                                     # as pitch (down +), yaw (to their left +), roll: the engine's own order, turn then nod then tilt
    p=np.arcsin(np.clip(-R[:,1,2],-1,1)); y=np.arctan2(R[:,0,2],R[:,2,2]); r=np.arctan2(R[:,1,0],R[:,1,1]); return np.degrees(np.stack([p,y,r],1))
CLOCK=json.load(open(HERE+'/out/clock.json')) if os.path.exists(HERE+'/out/clock.json') else {}
def clock(n,live,whole):                                         # [frames a second, how far the face runs behind the body, s]
    if n in CLOCK: return CLOCK[n]
    p='_'.join(n.split('_')[:2]); q=[v[1] for k,v in CLOCK.items() if k.startswith(p)]; return [60 if live<.6*whole else 120, float(np.median(q)) if q else 1.0]
class Rec:
    def __init__(s,f):
        s.f=f; s.n=os.path.basename(f)[:-4]; D=np.load(f); s.names=[str(x) for x in D['names']]; s.W=D['w'].astype(np.float32)/65535; s.t=D['t'].astype(np.float64); s.lo=D['lo'].astype(np.float32); s.f0=D['f0'].astype(np.float32); s.vo=D['vo'].astype(np.float32); g=json.loads(str(D['words'])); s.words=[tuple(x) for x in g.get('words',[])]; s.phones=[tuple(x) for x in g.get('phones',[])]
        s.dur=float(min(s.t[-1],len(s.lo)/100)); s.T=np.arange(0,s.dur,1/60)                      # one clock: sixty a second from the recording's start
        j=np.clip(np.searchsorted(s.t,s.T),0,len(s.t)-1); s.W=s.W[j]
        s.H=None
        if len(D['h'])>100 and D['ft']>0:
            # THE BODY OF THE SAME MOMENT. The body's file does not run on the face's clock: its frames a second are not always what its header says (three of Reamey's: 60, where it says 24), and the face comes 0.0 to 1.4 s behind it, a recording at a time (body/clock8.py, by how the eyes hold the room while the head turns: one sharp meeting in every file);
            # and the two are each other's mirror (all three performers: the eyes go to the side the head then comes FROM). So the body is read at its own rate, that much earlier, its left and right changed over (24 Dec 2026: until then every head's turn was a second early, and Reamey's long talks two and a half times too slow)
            H=D['h'].astype(np.float64); live=int(np.flatnonzero(np.abs(np.diff(H,axis=0)).max(1)>0)[-1])+2; H=H[:live]; fps,lag=clock(s.n,live,len(D['h'])); x=np.clip((s.T-lag)*fps,0,len(H)-1.001); i=x.astype(int); k=(x-i)[:,None]; at=lambda A:A[i]*(1-k)+A[i+1]*k; un=lambda A:np.degrees(np.unwrap(np.radians(A),axis=0))
            m=np.array([1.,-1.,-1.]); s.H=at(un(ang(eul(H[:,18:21])@eul(H[:,21:24])@eul(H[:,24:27]))))*m; s.C=at(un(ang(eul(H[:,3:6])@eul(H[:,6:9])@eul(H[:,9:12])@eul(H[:,12:15])@eul(H[:,15:18]))))*m      # the head on the chest; the chest in the room
            hy=np.radians(gaussian_filter1d(un(ang(eul(H[:,3:6])))[:,1],fps*.5)); s.P=at(np.stack([H[:,0]*np.cos(hy)-H[:,2]*np.sin(hy),H[:,1],H[:,0]*np.sin(hy)+H[:,2]*np.cos(hy)],1))*[-1.,1.,1.]      # the hips, cm: to their left, up, forward
            g=HERE+'/out/sh/'+s.n+'.npz'; s.S=None
            if os.path.exists(g):                                # the two collar bones' rise, degrees: (their left, their right)
                Q=np.load(g)['s'].astype(np.float64)[:live]; up=lambda e,d:np.degrees(np.arcsin(np.clip((eul(e)@np.array([d,0.,0.]))[:,1],-1,1))); s.S=at(np.stack([up(Q[:,:3],-1.),up(Q[:,3:],1.)],1))
        s.talk=np.zeros(len(s.T),bool)
        for a,b,c in s.words:
            if c.strip(): s.talk[int(a*60):int(b*60)+1]=True
    def g(s,n): return s.W[:,s.names.index(n)]
    def lr(s,n): return 0.5*(s.g(n+'Left')+s.g(n+'Right'))
def closed(b,k):                                                 # runs of True at least k long
    d=np.diff(np.concatenate([[0],b.astype(int),[0]])); a=np.flatnonzero(d==1); e=np.flatnonzero(d==-1); return [(x,y) for x,y in zip(a,e) if y-x>=k]
