# judge.py : ten moments by lot, X and Y at their own pixels, a phone's side by side, a desktop's one over the other; the key beside the folder, never in it
import cv2,numpy as np,random,json,os,glob
W='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/'; J=W+'judge/'; os.makedirs(J,exist_ok=True); [os.remove(f) for f in glob.glob(J+'*')]
L=[('P','endC-150','ending C, the lobby at seven'),('P','endC-155','ending C, a bus goes by'),('P','endD-176.5','ending D, his table'),('P','endD-181.5','ending D, he looks up'),('P','open-5','the opening, the street at night'),('D','endC-150','ending C, the lobby at seven'),('D','endD-176.5','ending D, his table'),('D','endD-184','ending D, he looks up'),('D','open-25','the opening, the jam'),('D','open-44','the opening, walking in')]
r=random.Random(os.urandom(8)); r.shuffle(L); flip=[i%2==0 for i in range(len(L))]; r.shuffle(flip); key={}
def lab(m,t): m=m.copy(); cv2.rectangle(m,(0,0),(58,54),(0,0,0),-1); cv2.putText(m,t,(14,42),0,1.3,(255,255,255),3,cv2.LINE_AA); return m
for i,((s,n,w),f) in enumerate(zip(L,flip),1):
    a,b=[cv2.imread(W+'pic/%s%d-%s.jpg'%(s,v,n)) for v in (0,1)]; a,b=[m[180:1508] if s=='P' else m[115:965] for m in (a,b)]; X,Y=(b,a) if f else (a,b); X,Y=lab(X,'X'),lab(Y,'Y')
    m=np.hstack([X,np.full((X.shape[0],16,3),128,np.uint8),Y]) if s=='P' else np.vstack([X,np.full((16,X.shape[1],3),128,np.uint8),Y])
    cv2.imwrite(J+'%02d.jpg'%i,m,[1,95]); key['%02d'%i]=dict(moment=w,name=n,screen='phone' if s=='P' else 'desktop',new='X' if f else 'Y')
open(J+'BRIEF.md','w').write("""You are shown ten pairs of still pictures from a 3D story game set in Bangkok, each pair the same moment made two ways, X and Y (side by side for a phone, one above the other for a desktop). You are not told which is newer, and nothing about them.

Open every picture, 01.jpg to 10.jpg, one at a time, at its full size. Where the two differ in a small thing (a vehicle, a lamp, a sign, a cup), cut that part out of both and enlarge it before you answer.

Answer pair by pair, in this order:
1. Does anything in X or in Y look unreal, unfinished, broken or in the air (a vehicle nobody drives, a wheel, a sign that cannot be read, a thing on a table that floats, a lamp's light, a surface cut along a line)? In X, in Y, in both, in neither; say what and where.
2. Which one looks more like a real street or a real room, filmed: X, Y, or the same? How sure are you, 1 to 5?
Then one line a pair: <number>: X or Y or = , sureness, the reason in a few words. Last: is there anything in either version, in any pair, that a player would stop at?

Everyday words, plain and strict, short, no praise.
""")
json.dump(key,open(W+'judge-key.json','w'),indent=1); print(len(key),'pairs in',J)
