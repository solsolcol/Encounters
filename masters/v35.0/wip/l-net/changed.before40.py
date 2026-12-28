# changed.py <films before> <films after> [<out folder>] : WHICH SECONDS OF WHICH FILMS DID THIS BUILD CHANGE, AND NOTHING ELSE? (R228, 24 Dec 2026.) Two folders of rec.mjs's films, every picture of the one against the same picture of the other, on the rented machine itself, in seconds.
# rec.mjs films on one fixed clock with one row of chances, its light settled before the first picture, and beside each film keeps every picture small (104 wide, each point the middle of 56, never compressed: <film>.rgb). Two recordings of one build then differ by the film grain alone; signed, over a third of
# a second, that is under a level of 255. Whatever is more is a change somebody made, whether anybody meant it or looked there.
# It prints a line a stretch: the film, its seconds, how much of the picture, how strongly, where. In the out folder: changed.json, the same for a program; moments.txt, the strongest changes as pairs.py wants them (a judge then sees only what changed); a picture of the strongest: before, after, where.
# ANY CHAPTER, TO THE BIT: hsame.mjs with SMALL=3 plays its films through and keeps such small pictures of every third of a second; one build played twice is the same there to the last level, so nothing is averaged and a level asks (exact, below).
# recany.mjs's films (any chapter's: <folder>/<chapter>/<film>-<phone|desk>.mp4) are read as well, the folders given the same way: the small picture is then taken out of the film itself, averaged by the same rule. Its packing moves a level or so where nothing did: LEVEL stands at 2.5 for them unless it is said.
import sys,os,json,subprocess,concurrent.futures as cf,numpy as np
A,B=sys.argv[1],sys.argv[2]; J=next((os.path.join(r,f) for r,_,F in os.walk(A) for f in sorted(F) if f.endswith('.json')),None); ANY=bool(J) and 'clock' not in json.load(open(J)) and 'key' in json.load(open(J)); OUT=sys.argv[3] if len(sys.argv)>3 else ''; LEVEL=float(os.environ.get('LEVEL','2.5' if ANY else '1.5')); CELLS=int(os.environ.get('CELLS','4')); TOP=int(os.environ.get('TOP','18')); KA=10
def meta(d,n):
    m=json.load(open(os.path.join(d,n+'.json')))
    if ANY: m.update(clock='recany '+str(m['fps']),small=[104,int(round(104*m['h']/m['w']/2))*2],film=m['key']+'-'+m['film'],**{'from':0.0})      # (its own 'from' is the phase it is played from)
    return m
def small(d,n,w,h):
    if not ANY: return np.memmap(os.path.join(d,n+'.rgb'),np.uint8,'r').reshape(-1,h,w,3)
    b=subprocess.run(['ffmpeg','-loglevel','error','-i',os.path.join(d,n+'.mp4'),'-vf','scale=%d:%d:flags=area,format=rgb24'%(w,h),'-f','rawvideo','-'],capture_output=True).stdout; return np.frombuffer(b,np.uint8)[:len(b)//(w*h*3)*(w*h*3)].reshape(-1,h,w,3)
def films(d): return {os.path.relpath(os.path.join(r,f[:-5]),d) for r,_,F in os.walk(d) for f in F if f.endswith('.json') and os.path.exists(os.path.join(r,f[:-5]+'.mp4'))} if ANY else {f[:-5] for f in os.listdir(d) if f.endswith('.json') and f!='meta.json'}
def one(n):
    a,b=meta(A,n),meta(B,n)
    if not a.get('clock') or a.get('clock')!=b.get('clock'): return n,None,'not on one clock (the list of films has changed since, or it was filmed before the clock was fixed): not compared',0
    if any(a.get(k)!=b.get(k) for k in ('small','fps','from')) or not (ANY or all(os.path.exists(os.path.join(d,n+'.rgb')) for d in (A,B))): return n,None,'not the same seconds or size: not compared',0
    K,LV=(1,min(LEVEL,0.9)) if b.get('exact') else (KA,LEVEL); w,h=b['small']; X,Y=[small(d,n,w,h) for d in (A,B)]; m=min(len(X),len(Y)); R=[]; floor=0.0
    for i in range(0,m,K):
        d=(X[i:i+K].astype(np.int16).sum(axis=0,dtype=np.int32)[...]-Y[i:min(i+K,m)].astype(np.int16).sum(axis=0,dtype=np.int32)).astype(np.float32)/min(K,m-i); c=np.abs((d[:-1,:-1]+d[1:,:-1]+d[:-1,1:]+d[1:,1:])/4).max(axis=2); q=c>LV; k=int(q.sum())
        if k>=CELLS: ys,xs=np.nonzero(q); R.append((i,k/q.size,float(c.max()),int(xs.min()),int(xs.max()),int(ys.min()),int(ys.max()),float(c[q].sum())))
        else: floor=max(floor,float(np.partition(c.ravel(),-CELLS)[-CELLS]))
    S=[]
    for r in R:
        if S and r[0]-S[-1][-1][0]<=2*K: S[-1].append(r)
        else: S.append([r])
    f=b['fps']; at=lambda i: round(b['from']+i/f,2); out=[]
    for s in S:
        t=max(s,key=lambda r:r[7]); out.append(dict(film=b['film'],piece=n,t0=at(s[0][0]),t1=at(min(m,s[-1][0]+K)),share=round(100*max(r[1] for r in s),1),level=round(max(r[2] for r in s),1),worst=at(t[0]+K//2),where=[round(100*min(r[3] for r in s)/w),round(100*(max(r[4] for r in s)+2)/w),round(100*min(r[5] for r in s)/h),round(100*(max(r[6] for r in s)+2)/h)],peaks=[(at(r[0]+K//2),round(r[7],1)) for r in s]))
    more='' if len(X)==len(Y) else '; it was %.2f s long and is %.2f'%(len(X)/f,len(Y)/f)
    return n,out,('nothing changed' if not S else '%.1f of its %.1f seconds changed'%(sum(len(s) for s in S)*K/f,m/f))+more,floor
names=sorted(films(A)&films(B))
with cf.ProcessPoolExecutor(max_workers=int(os.environ.get('JOBS','8'))) as ex: res=list(ex.map(one,names))
ALL=[s for n,o,w,q in res if o for s in o]
for n,o,w,q in res:
    print(n.ljust(16),w)
    for s in (o or [])[:30]: print('    %7.2f to %7.2f  %5.1f%% of the picture, up to %5.1f levels, the most at %.2f; across %d-%d%%, down %d-%d%%'%(s['t0'],s['t1'],s['share'],s['level'],s['worst'],*s['where']))
for d,o,w in ((A,B,'before only'),(B,A,'now only')):
    g=sorted(films(d)-films(o))
    if g: print(w+':',' '.join(g))
if not res: print('no piece of film is in both folders: not on one clock, nothing compared')
# the strongest moments, no two of one film nearer than four seconds
P=sorted(((v,t,s) for s in ALL for t,v in s['peaks']),key=lambda x:-x[0]); best=[]
for v,t,s in P:
    if len(best)<TOP and all(s['film']!=q['film'] or abs(t-u)>=4 for u,q in best): best.append((t,s))
if OUT:
    os.makedirs(OUT,exist_ok=True); json.dump(ALL,open(OUT+'/changed.json','w'),indent=1); L=[]
    for t,s in best:
        m=meta(B,s['piece']); a,z=m['from'],m['from']+m['n']/m['fps']; L.append('%s:%.1f:0.3:7\n'%(s['film'],max(a,min(t-0.9,z-1.95))))
    open(OUT+'/moments.txt','w').write(''.join(L))
    def pic(q):
        i,(t,s)=q; m=meta(B,s['piece']); u=max(0,min(t-m['from'],m['n']/m['fps']-0.1)); z='%d:%d'%(468,int(round(m['h']*468/m['w']/2))*2); g="[0:v]split[a][a2];[1:v]split[b][b2];[a2]format=gbrp[a3];[b2]format=gbrp[b3];[a3][b3]blend=all_mode=difference,scale=iw/6:-2:flags=area,lutrgb=r='min(val*8,255)':g='min(val*8,255)':b='min(val*8,255)',scale=%s:flags=neighbor[d];[a]scale=%s[x];[b]scale=%s[y];[x][y][d]hstack=inputs=3"%(z,z,z)
        subprocess.run(['ffmpeg','-loglevel','error','-y','-ss','%.3f'%u,'-i',os.path.join(A,s['piece']+'.mp4'),'-ss','%.3f'%u,'-i',os.path.join(B,s['piece']+'.mp4'),'-filter_complex',g,'-frames:v','1','-q:v','3','%s/%02d-%s-%s.jpg'%(OUT,i+1,s['film'],str(t).replace('.','_'))])
    with cf.ThreadPoolExecutor(6) as ex: list(ex.map(pic,[(i,q) for i,q in enumerate(best) if all(os.path.exists(os.path.join(d,q[1]['piece']+'.mp4')) for d in (A,B))]))
print('CHANGED: %d stretches in %d of %d pieces of film (what two recordings of one build differ by: under %.1f of the %.1f levels asked for)'%(len(ALL),sum(1 for n,o,w,q in res if o),len(res),max([q for n,o,w,q in res]+[0])+0.05,LEVEL))
E={}
for t,s in best:
    if meta(B,s['piece']).get('exact'): E.setdefault((meta(B,s['piece'])['key'],s['film']),[]).append('%.2f'%t)
for (k,f),T in E.items(): print('to see them at full size, in either build: node tools/gpu/hsame.mjs %s %s=%s'%(k,f.replace('ending_',''),','.join(sorted(T,key=float))))
