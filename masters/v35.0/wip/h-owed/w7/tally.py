# w7/tally.py <folder> : what the ways and endings lists say, gathered by kind of difference, over all the chapters (so that a trifle is named once and the real ones are left standing)
import re,sys,glob,collections
D=sys.argv[1]; T=collections.defaultdict(lambda: collections.defaultdict(list)); cur=None; ch=None; ok=collections.Counter(); bad=collections.Counter()
for f in sorted(glob.glob(D+'/every_way__*.txt')):
    if 'machine' in f: continue
    for l in open(f,errors='replace'):
        l=l.rstrip('\n')
        m=re.match(r'\s*(?:\d+s\s+)?(NOT|same|SAME|ok)\s+(\S+)\s*(.*)',l)
        if m:
            cur=m.group(2)+' '+m.group(3)[:60]; ch=m.group(2)
            (bad if m.group(1)=='NOT' else ok)[ch]+=1; continue
        if cur and l.startswith('        '):
            k=l.strip(); g=re.sub(r'\d[\d.]*','#',k); g=re.sub(r'"[^"]{12,}"','"…"',g); T[g[:110]][ch].append((cur[:46],k[:160]))
print('same',dict(ok)); print('not',dict(bad))
for g,c in sorted(T.items(), key=lambda x:-sum(len(v) for v in x[1].values()))[:int(sys.argv[2]) if len(sys.argv)>2 else 70]:
    n=sum(len(v) for v in c.values()); print('%4d in %2d · %s · %s'%(n,len(c),g,' '.join(sorted(c))[:90]))
