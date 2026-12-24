# seen.py: every body whose face is in a film's picture: seconds in the picture, seconds large enough to read (a face 120 px or more tall on a phone's 1,688, turned within 75 degrees), the largest it gets, and seconds it is seen while its own voice speaks
import json,glob,collections
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'
def scan():
    for p in sorted([x for x in glob.glob(F+'run/out/*.json') if '/near-' not in x and '-first' not in x]):
        d=json.load(open(p)); yield d['ch'],d
T=collections.defaultdict(lambda: collections.defaultdict(lambda:[0,0,0,0,0,'']))
for ch,d in scan():
    for fl,f in d['films'].items():
        for s in f['samples']:
            best={}
            for h in s[3]:
                if abs(h[3])>1 or abs(h[4])>0.8: continue
                if h[0] not in best or h[2]>best[h[0]][2]: best[h[0]]=h
            for k,h in best.items():
                r=T[k][ch]; r[0]+=0.1
                if h[5]<=75:
                    if h[2]>=60: r[1]+=0.1
                    if h[2]>=120: r[2]+=0.1
                    if h[2]>=240: r[3]+=0.1
                    if h[2]>r[4]: r[4]=h[2]; r[5]=f"{fl}@{s[0]:.0f}s {h[1]}m fov{s[1]:.0f}"
if __name__=='__main__':
    rows=[(k,ch,*r) for k,c in T.items() for ch,r in c.items()]
    rows.sort(key=lambda r:-r[5]*100-r[4]); print('body, chapter: s in picture, s>=60px, s>=120px, s>=240px, largest px (where)')
    for r in rows:
        if r[6]<60: continue
        print(f"{r[0][:-4]:14} {r[1]:5} {r[2]:6.1f} {r[3]:6.1f} {r[4]:6.1f} {r[5]:6.1f}  {r[6]:4d}px  {r[7]}")
