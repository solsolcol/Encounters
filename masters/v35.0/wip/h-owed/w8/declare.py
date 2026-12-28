# w8/declare.py <keys...> · `playUnder: true` declared in each chapter, in its part AND in its file (one line each, after `episode: n,`) -> hand/32-play-under-declared.diff
import subprocess, sys, difflib, hashlib, json, re
R='/home/user/Encounters'; K='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed'
def show(p): return subprocess.run(['git','-C',R,'show','HEAD:'+p],capture_output=True,text=True,check=True).stdout
def ls(d): return subprocess.run(['git','-C',R,'ls-tree','--name-only','HEAD',d+'/'],capture_output=True,text=True,check=True).stdout.split()
V={'e4c2':'v25.0','e4c3':'v26.0','e4c4':'v27.0','e4c5':'v28.0','e5c1':'v29.0','e5c2':'v30.0','e5c3':'v31.0','e5c4':'v32.0'}
LINE='    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)\n'
def put(s):
    m=re.findall(r'^    episode: \d,.*\n',s,re.M); assert len(m)==1,len(m); assert 'playUnder' not in s; return s.replace(m[0],m[0]+LINE)
def diff(p,a,b):
    L=list(difflib.unified_diff(a.splitlines(True),b.splitlines(True),'a/'+p,'b/'+p)); return f'diff --git a/{p} b/{p}\n'+''.join(l if l.endswith('\n') else l+'\n\\ No newline at end of file\n' for l in L)
def trains(c):      # (episode 5 chapter 2: the night's trains are decoded with `close` and `safe`; continued into a later phase, the first of them went by without a sound)
    for a in ("      tug: ['u52creak', 'u52yank',","      sit: ['u52tap', 'u52glass',","      ask: ['u52moto', 'u52bus',"):
        assert c.count(a)==1,a; c=c.replace(a,a.replace("['","['u52mrtin', 'u52mrtout', '",1))
    return c
# (what a saved phase says on its first frame is unpacked under the card: seam 118's warmPhase, beside applyPhase in the stage)
PH={'e5c1':'room','e5c2':'close','e5c3':'room','e5c4':'in'}
def warmth(k,c):
    a='      setPhase, applyPhase, onVision,\n' if k=='e4c5' else '      setPhase, applyPhase,\n'
    if c.count(a)!=1: a=[l for l in c.splitlines(True) if l.startswith('      setPhase, applyPhase,')]; assert len(a)==1,(k,a); a=a[0]
    w="      warmPhase: (p) => { if (/^fight/.test(p || '') && warmSounds) warmSounds(FS_WARM.concat(FIGHT.LINES)); },      // (under Continue's card: seam 118)\n" if k=='e4c5' else f"      warmPhase: (p) => warm(String(p || '{PH[k]}').split(':')[0]),      // (under Continue's card: seam 118)\n"
    return c.replace(a,a+w)
out=''
for k in sys.argv[1:]:
    d=f'masters/{V[k]}' if k in V else f'masters/up/{k}'; parts=[p for p in ls(d+'/parts') if p.endswith('.js') and re.search(r'^    episode: \d,',show(p),re.M)]; assert len(parts)==1,(k,parts)
    f=f'src/chapters/{k}.js' if k.startswith('ch') else f'src/chapters/{k[:2]}/{k}.js'; a=show(parts[0]); out+=diff(parts[0],a,put(a)); more=(lambda c: warmth(k,trains(c))) if k=='e5c2' else (lambda c: warmth(k,c)) if k in PH or k=='e4c5' else (lambda c:c); f0=show(f); f1=more(put(f0)); out+=diff(f,f0,f1)
    if k in PH or k=='e4c5': c0=show(d+'/parts/d_play.js'); out+=diff(d+'/parts/d_play.js',c0,warmth(k,c0))
    if k=='e5c2': c0=show(d+'/parts/c_play.js'); out+=diff(d+'/parts/c_play.js',c0,trains(c0))
    j0=show(d+'/chapter.json'); J=json.loads(j0); A=J.get('ahead'); s0,s1=[hashlib.sha1(x.encode()).hexdigest() for x in (f0,f1)]
    if A:      # (something of it is set aside: the two sums in its chapter.json, of the file as it is live and of what its parts make)
        import os; made=open(K+f'/w8/made-{k}.js',encoding='utf-8').read(); m1=hashlib.sha1(more(put(made)).encode()).hexdigest(); assert s0.startswith(A['file'][:12]) and hashlib.sha1(made.encode()).hexdigest().startswith(A['made'][:12]),(k,A['file'],s0)
        j1=j0.replace(A['file'],s1[:len(A['file'])]).replace(A['made'],m1[:len(A['made'])]); assert j1!=j0; out+=diff(d+'/chapter.json',j0,j1)
    else: assert s0[:12] not in j0, (k,'its sum stands in chapter.json')
    print(k,parts[0].split('/')[-1],'its file',s0[:12],'->',s1[:12],'(set aside: '+A['why'][:60]+')' if A else '')
q=K+'/hand/32-play-under-declared.diff'; open(q,'w').write(out); print(len(out),hashlib.sha1(out.encode()).hexdigest()[:12],subprocess.run(['git','-C',R,'apply','--check',q],capture_output=True,text=True).stderr.strip() or 'applies')
