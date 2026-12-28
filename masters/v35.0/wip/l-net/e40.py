import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
i=s.index("import sys,os,json"); s=s[:i]+"""# ANY CHAPTER, TO THE BIT: hsame.mjs with SMALL=3 plays a chapter's films through and keeps such a small picture of every third of a second (a whole chapter in a quarter of a minute once its page is open). One build played twice is the same there to the last level, so nothing is averaged and one level is asked for.
"""+s[i:]
rep("w,h=b['small']; X,Y=","K,LV=(1,min(LEVEL,0.9)) if b.get('exact') else (KA,LEVEL); w,h=b['small']; X,Y=")
rep("q=c>LEVEL;","q=c>LV;")
rep("; K=10\n","; KA=10\n")
rep("names=sorted(f[:-5] for f in os.listdir(B) if f.endswith('.json') and","names=sorted(f[:-5] for f in os.listdir(B) if f.endswith('.json') and f!='meta.json' and")
rep("g=sorted(f[:-5] for f in os.listdir(d) if f.endswith('.json') and","g=sorted(f[:-5] for f in os.listdir(d) if f.endswith('.json') and f!='meta.json' and")
rep("ex: list(ex.map(pic,enumerate(best)))","ex: list(ex.map(pic,[(i,q) for i,q in enumerate(best) if all(os.path.exists(os.path.join(d,q[1]['piece']+'.mp4')) for d in (A,B))]))")
rep("max([q for n,o,w,q in res]+[0])+0.05,LEVEL))","max([q for n,o,w,q in res]+[0])+0.05,min(LEVEL,0.9) if res and all(meta(B,r[0]).get('exact') for r in res) else LEVEL))")
s=s.rstrip('\n')+"""
E={}
for t,s in best:
    if meta(B,s['piece']).get('exact'): E.setdefault((meta(B,s['piece'])['key'],s['film']),[]).append('%.2f'%t)
for (k,f),T in E.items(): print('to see them at full size, in either build: node tools/gpu/hsame.mjs %s %s=%s'%(k,f.replace('ending_',''),','.join(sorted(T,key=float))))
"""
open(p,'w',encoding='utf-8').write(s); print('ok')
