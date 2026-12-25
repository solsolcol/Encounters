# mkjudge.py <name> <seed> <picture ...|=picture for a control> : a blind judge's folder <name>/ (pairNN.jpg, A and B by lot, BRIEF.md) and its key <name>-key/key.json. A pair's file holds the NEW one first (left on a phone, above on a desktop)
import sys,os,json,random,cv2,numpy as np
W=os.path.dirname(os.path.abspath(__file__)); name,seed,items=sys.argv[1],int(sys.argv[2]),sys.argv[3:]; R=random.Random(seed); R.shuffle(items); D=W+'/'+name; K=D+'-key'; [os.makedirs(d,exist_ok=True) for d in (D,K)]; key={}
def bar(w,t): b=np.zeros((46,w,3),np.uint8)+26; cv2.putText(b,t,(14,35),cv2.FONT_HERSHEY_SIMPLEX,1.1,(90,220,250),3,cv2.LINE_AA); return b
for i,f in enumerate(items,1):
    ctl=f.startswith('='); f=f.lstrip('='); a=cv2.imread(W+'/'+f+'.jpg'); n=f.split('/')[-1]; ph=n.startswith('ph')
    new,was=(a[:,:780],a[:,790:1570]) if ph else (a[:1080],a[1090:2170])
    if ctl: was=new.copy()
    first=R.random()<0.5; A,B=(new,was) if first else (was,new)
    if not ph: A,B=[x[80:1000] for x in (A,B)]      # (the film's own bars, black, cut to a strip: the picture stays every pixel of itself)
    A,B=np.vstack([bar(A.shape[1],'A'),A]),np.vstack([bar(B.shape[1],'B'),B]); g=np.zeros((A.shape[0],10,3),np.uint8)+70
    out=np.hstack([A,g,B]) if ph else np.vstack([A,B]); cv2.imwrite('%s/pair%02d.jpg'%(D,i),out,[cv2.IMWRITE_JPEG_QUALITY,93]); key['pair%02d'%i]={'moment':n,'A':'new' if first else 'was','B':'was' if first else 'new','control':ctl}
json.dump(key,open(K+'/key.json','w'),indent=1); print(len(items),'pairs in',D)
