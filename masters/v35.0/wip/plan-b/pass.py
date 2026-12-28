# pass.py : HOW A FACE STANDS IN THE PICTURE, chapter by chapter, from the farm's frames: of the seconds a face is large enough to be read (its head 14 % of the picture's height or more) and turned to the lens,
# how high its eyes stand (0 = the top of the visible picture, between the bars; 50 = the middle), how much is empty over the hair, how many seconds it looks straight down the lens (the head within 12 degrees), how many it stands dead in the middle
import json,os,sys,statistics as st
P=os.path.dirname(os.path.abspath(__file__))+'/'; BAR=.78
def one(ch,v):
    f=P+'fr/%s-%s.json'%(ch,v)
    if not os.path.exists(f): return None
    M=json.load(open(f)); E=[];H=[];strt=mid=n=0; per={}
    for name,m in M.items():
        by={}
        for h in m['heads']:
            if h[4]>=.14 and h[6]<60 and abs(h[2])<.95 and abs(h[3])<BAR: by.setdefault(h[0],[]).append(h)
        a=[0,0,0]
        for t,L in by.items():
            h=max(L,key=lambda q:q[4]); eye=(BAR-(h[3]+0.02*h[4]))/(2*BAR)*100; top=(BAR-(h[3]+h[4]))/(2*BAR)*100
            E.append(eye); H.append(top); n+=.2; a[0]+=.2
            if h[6]<12: strt+=.2; a[1]+=.2
            if abs(h[2])<.12*(1 if m['aspect']<1 else .6): mid+=.2; a[2]+=.2
        if a[0]>0: per[name]=[round(x,1) for x in a]
    return dict(n=n,eye=st.median(E) if E else 0,top=st.median(H) if H else 0,strt=strt,mid=mid,per=per)
if __name__=='__main__':
    print('| chapter | page | a readable face, s | eyes stand at (% down) | empty over the hair, % | looks straight down the lens, s | dead in the middle, s |'); print('|---|---|---|---|---|---|---|'); print('| **the finale**, for scale | phone | 409 | 37 | 18 | 72 (17 %) | 135 (33 %) |\n| **the finale** | desktop | 452 | 33 | 8 | 82 (18 %) | 210 (47 %) |')
    for ch in sys.argv[1:] or ['e5c5','e5c4','e5c3','e5c2','e5c1','e4c5','e4c4','e4c3','e4c2','e4c1']:
        for v in ('390x844','1280x720'):
            r=one(ch,v)
            if r: print('| %s | %s | %.0f | %.0f | %.0f | %.0f (%.0f %%) | %.0f (%.0f %%) |'%(ch,'phone' if v[0]=='3' else 'desktop',r['n'],r['eye'],r['top'],r['strt'],100*r['strt']/max(r['n'],.1),r['mid'],100*r['mid']/max(r['n'],.1)))
