# judge.py : ten moments by lot, X and Y at their own pixels, a phone's side by side, a desktop's one over the other; the key beside the folder, never in it
import cv2,numpy as np,random,json,os,glob
W='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/'; J=W+'judge3/'; os.makedirs(J,exist_ok=True); [os.remove(f) for f in glob.glob(J+'*')]
L=[('P','open-3','the opening, the street, near the taxi'),('P','open-5','the opening, the street at night'),('P','open-6.2','the opening, the street from above'),('P','open-41','the opening, walking in, from the street'),('P','open-44','the opening, walking in, from the lobby'),('D','open-5','the opening, the street at night'),('D','open-25','the opening, the jam'),('D','open-40','the opening, the taxi has stopped'),('D','open-44','the opening, walking in, from the lobby'),('D','endD-176.5','ending D, his table')]
r=random.Random(os.urandom(8)); r.shuffle(L); flip=[i%2==0 for i in range(len(L))]; r.shuffle(flip); key={}
def lab(m,t): m=m.copy(); cv2.rectangle(m,(0,0),(58,54),(0,0,0),-1); cv2.putText(m,t,(14,42),0,1.3,(255,255,255),3,cv2.LINE_AA); return m
for i,((s,n,w),f) in enumerate(zip(L,flip),1):
    a,b=[cv2.imread(W+'pic/%s%d-%s.jpg'%({'P':'Q','D':'E'}[s],v,n)) for v in (0,1)]; a,b=[m[186:1502] if s=='P' else m[119:961] for m in (a,b)]; X,Y=(b,a) if f else (a,b); X,Y=lab(X,'X'),lab(Y,'Y')
    m=np.hstack([X,np.full((X.shape[0],16,3),128,np.uint8),Y]) if s=='P' else np.vstack([X,np.full((16,X.shape[1],3),128,np.uint8),Y])
    cv2.imwrite(J+'%02d.jpg'%i,m,[1,95]); key['%02d'%i]=dict(moment=w,name=n,screen='phone' if s=='P' else 'desktop',new='X' if f else 'Y')
open(J+'BRIEF.md','w').write("""You are shown ten pairs of still pictures from a 3D story game set in Bangkok, each pair the same moment made two ways, X and Y (side by side for a phone, one above the other for a desktop). You are not told which is newer, and nothing about them.

Open every picture, 01.jpg to 10.jpg, one at a time, at its full size. Where the two differ in a small thing (a vehicle, a person, a floor, a sign, a cup), cut that part out of both and enlarge it before you answer.

Answer pair by pair, in this order:
1. Does anything in X or in Y look unreal, unfinished, broken or in the air (a vehicle that does not sit on the road, a foot that does not stand on the floor, a face or a hand, a sign, a window, a lamp's light, a thing on a table)? In X, in Y, in both, in neither; say what and where.
2. Which one looks more like a real street or a real room, filmed: X, Y, or the same? How sure are you, 1 to 5?
Then one line a pair: <number>: X or Y or = , sureness, the reason in a few words. Last: is there anything in either version, in any pair, that a player would stop at?

Everyday words, plain and strict, short, no praise.
""")
json.dump(key,open(W+'judge3-key.json','w'),indent=1); print(len(key),'pairs in',J)
