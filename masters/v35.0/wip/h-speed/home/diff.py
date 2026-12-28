# diff.py <json new> <json old> <film> [n] : self time by function, new beside old, ordered by what was added; line numbers left out of the key where the name is one of a kind
import json,sys,re
A,B=[json.load(open(f)) for f in sys.argv[1:3]]; film=sys.argv[3]; n=int(sys.argv[4]) if len(sys.argv)>4 else 40
def M(J):
    r=next(x for x in J['runs'] if x['film']==film); d={}
    for f,s,t in r.get('fn',[]):
        k=re.sub(r':\d+$','',f)
        if k.startswith('(anonymous)'): k=f
        o=d.setdefault(k,[0,0]); o[0]+=s; o[1]=max(o[1],t)
    return r,d
ra,a=M(A); rb,b=M(B); o=lambda r: sorted(r['own'])
print(film,'mean',round(sum(ra['own'])/len(ra['own']),2),'was',round(sum(rb['own'])/len(rb['own']),2),'middle',o(ra)[len(ra['own'])//2],o(rb)[len(rb['own'])//2])
ks=[k for k in set(a)|set(b) if not k.startswith('(anonymous)') and not k.startswith('(program)')]
print('   self now  was    total now  was   function'); 
for k in sorted(ks,key=lambda k:-(a.get(k,[0,0])[0]-b.get(k,[0,0])[0]))[:n]: x=a.get(k,[0,0]); y=b.get(k,[0,0]); print(f'   {x[0]:6.3f} {y[0]:6.3f}   {x[1]:6.3f} {y[1]:6.3f}   {k}')
print('   the largest totals now:'); 
for k in sorted(ks,key=lambda k:-a.get(k,[0,0])[1])[:45]: x=a.get(k,[0,0]); y=b.get(k,[0,0]); print(f'   {x[0]:6.3f} {y[0]:6.3f}   {x[1]:6.3f} {y[1]:6.3f}   {k}')
