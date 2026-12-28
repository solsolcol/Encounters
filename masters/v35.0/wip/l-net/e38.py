import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("w,h=b['small']; X,Y=[small(d,n,w,h) for d in (A,B)]; m=min(len(X),len(Y)); R=[]; floor=0.0","K,LV=(1,min(LEVEL,0.9)) if b.get('exact') else (KA,LEVEL); w,h=b['small']; X,Y=[small(d,n,w,h) for d in (A,B)]; m=min(len(X),len(Y)); R=[]; floor=0.0")
rep("q=c>LEVEL;","q=c>LV;")
rep("; K=10\n","; KA=10\n")
rep("# recany.mjs's films (any chapter's:","# ANY CHAPTER, TO THE BIT: hsame.mjs with SMALL=3 plays its films through and keeps such small pictures of every third of a second; one build played twice is the same there to the last level, so nothing is averaged and a level asks (exact, below).\n# recany.mjs's films (any chapter's:")
rep("""    with cf.ThreadPoolExecutor(6) as ex: list(ex.map(pic,enumerate(best)))""","""    with cf.ThreadPoolExecutor(6) as ex: list(ex.map(pic,[(i,q) for i,q in enumerate(best) if all(os.path.exists(os.path.join(d,q[1]['piece']+'.mp4')) for d in (A,B))]))""")
s=s.rstrip('\n')+"""
E={}
for t,s in best:
    if meta(B,s['piece']).get('exact'): E.setdefault((meta(B,s['piece'])['key'],s['film']),[]).append('%.2f'%t)
for (k,f),T in E.items(): print('to see them at full size, in either build: node tools/gpu/hsame.mjs %s %s=%s'%(k,f.replace('ending_',''),','.join(sorted(T,key=float))))
"""
open(p,'w',encoding='utf-8').write(s); print('ok')
