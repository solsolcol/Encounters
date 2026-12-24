import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from common import *
_z=np.load(F+'/ict/ict.npz'); NEU=_z['neutral'].astype(np.float64); QUAD=_z['quads']; QUADT=_z['quadsT']; VT=_z['vt']; EXP=_z['exp']; ENAME=[str(x) for x in _z['expN']]; IDM=_z['idm']; EI={n:i for i,n in enumerate(ENAME)}
LM68=[1225,1888,1052,367,1719,1722,2199,1447,966,3661,4390,3927,3924,2608,3272,4088,3443,268,493,1914,2044,1401,3615,4240,4114,2734,2509,978,4527,4942,4857,1140,2075,1147,4269,3360,1507,1542,1537,1528,1518,1511,3742,3751,3756,3721,3725,3732,5708,5695,2081,0,4275,6200,6213,6346,6461,5518,5957,5841,5702,5711,5533,6216,6207,6470,5517,5966]
# THE KIT PUT RIGHT, AND WHAT THE 52 LACK, once, on the template: every head gets it by the same transfer.
# Its mouthShrugUpper lifts the upper lip 5.3 mm by itself; in Apple's set that name only ever follows a raised chin (Melinda Ozel, "ARKit to FACS cheat sheet", read 24 Dec 2026: "mouthShrugUpper is CONTINGENT ON mouthShrugLower"; "If you are using the ICT-FaceKit, they have
# misappropriated mouthShrugUpper as upper lip raiser and have mistranslated the actual upper lip raiser shapes, mouthUpperUp_L & mouthUpperUp_R as nasolabial furrow deepener"). So the raise of the upper lip (AU10) is made of both, a side at a time; the shrug is held to the chin's in shapes.py drive().
_sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); EXP=EXP.astype(np.float32); _lf=_sm(-0.7,0.7,NEU[:,0]); _su=EXP[EI['mouthShrugUpper']]
for _n,_w in (('mouthUpperUp_L',_lf),('mouthUpperUp_R',1-_lf)): EXP[EI[_n]]=(0.70*EXP[EI[_n]]+0.55*_w[:,None]*_su).astype(np.float32)
for _n in ('mouthDimple_L','mouthDimple_R'): EXP[EI[_n]]=(0.58*EXP[EI[_n]]).astype(np.float32)      # (the kit pulls the corner eleven millimetres; past six the skin beside it creases like paper)
def _nostril(sd):                                    # AU38, the wing of the nose out and a little up: a fright's breath, anger, a sob held in
    i=LM68[35 if sd=='L' else 31]; o=1 if sd=='L' else -1; c=NEU[i]+np.array([0.22*o,0.12,-0.10]); g=np.exp(-(((NEU-c)/np.array([0.42,0.50,0.75]))**2).sum(1)); g=np.where((NEU[:,0]*o>0.12),g,0)*_sm(0.12,0.45,NEU[:,0]*o); return (g[:,None]*np.array([0.30*o,0.075,0.03])).astype(np.float32)
EXP=np.concatenate([EXP,np.stack([_nostril('L'),_nostril('R')])]); ENAME=ENAME+['nostrilWide_L','nostrilWide_R']; EI={n:i for i,n in enumerate(ENAME)}
RNG=dict(face=(0,9409),head=(9409,11248),socket=(11248,13294),eyeSL=(13294,13678),eyeSR=(13678,14062),gums=(14062,17039),teeth=(17039,21451),ballL=(21451,23021),ballR=(23021,24591),lacL=(24591,24795),lacR=(24795,24999),blendL=(24999,25023),blendR=(25023,25047),occL=(25047,25199),occR=(25199,25351),lashL=(25351,26035),lashR=(26035,26719))
def tris(Q):
    a=Q[:,[0,1,2]]; k=Q[:,3]>=0; return np.vstack([a,Q[k][:,[0,2,3]]])
def part(*names):                                    # triangles of the named pieces
    ok=np.zeros(len(NEU),bool)
    for n in names: a,b=RNG[n]; ok[a:b]=True
    k=np.where(QUAD>=0,ok[QUAD],True).all(1); return tris(QUAD[k])      # (every corner in the pieces named: some faces join the skin to the socket)
def vnor(V,T):
    n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); N=np.zeros_like(V)
    for k in range(3): np.add.at(N,T[:,k],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
def draw(V,T,col,yaw,C,hw,K,asp=1.32,pitch=0,ss=2,key=(0.35,0.45,0.85),amb=0.42,smooth=True,bg=(0.10,0.12,0.16)):    # V metres; col per vertex or one colour (linear); K px a mm
    K=K*ss; W=4*int(round(hw*K/2)); H=4*int(round(hw*K*asp/2)); a,c=np.radians(yaw),np.radians(pitch)
    Rm=np.array([[1,0,0],[0,np.cos(c),-np.sin(c)],[0,np.sin(c),np.cos(c)]])@np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]])
    Q=((V-C)@Rm.T*1000).astype(np.float32); Z=np.full(W*H,-1e9,np.float32); TI=np.full(W*H,-1,np.int32); l0=np.zeros(W*H,np.float32); l1=l0.copy(); t=np.ascontiguousarray(T.astype(np.int32))
    FD.L_.ras(W,H,len(t),t,(Q[:,0]*K+W/2).astype(np.float32),(-Q[:,1]*K+H/2).astype(np.float32),np.ascontiguousarray(Q[:,2]),Z,TI,l0,l1,0)
    im=np.zeros((W*H,3),np.float32)+np.array(bg,np.float32); q=np.flatnonzero(TI>=0); tr=t[TI[q]]; A,B=l0[q][:,None],l1[q][:,None]; mix=lambda M:M[tr[:,0]]*A+M[tr[:,1]]*B+M[tr[:,2]]*(1-A-B)
    N=vnor(V,T); n=mix(N) if smooth else np.cross(V[tr[:,1]]-V[tr[:,0]],V[tr[:,2]]-V[tr[:,0]]); n=n@Rm.T; n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9); kk=np.array(key,float); kk/=np.linalg.norm(kk)
    cl=mix(col) if np.ndim(col)==2 else np.broadcast_to(np.asarray(col,float),(len(q),3)); im[q]=np.clip(cl*(amb+(1.6-amb)*np.clip(n@kk,0,1))[:,None],0,1)**(1/2.2)
    return im.reshape(H//ss,ss,W//ss,ss,3).mean((1,3)), dict(Z=Z.reshape(H,W),T=TI.reshape(H,W),K=K)
def save(im,p): 
    from PIL import Image; Image.fromarray((np.clip(im,0,1)*255).astype(np.uint8)).save(p)
