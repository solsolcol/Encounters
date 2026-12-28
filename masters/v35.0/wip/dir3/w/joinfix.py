# joinfix.py him|pim : where somebody's newer whole file meets what the tip has since (build 272's faces): joined three ways in the index of w/withhim.sh, never one laid over the other
import subprocess,sys,os,re,json
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/'; H=open(D+'w/open.base').read().strip(); T6=D+'../him/t6'
def g(*a,inp=None,ok=False,cwd=None):
    r=subprocess.run(['git',*a],capture_output=True,input=inp,cwd=cwd)
    if r.returncode and not ok: sys.exit('git '+' '.join(a)[:100]+': '+r.stderr.decode()[-300:])
    return r.stdout
def put(f,b): h=g('hash-object','-w','--stdin',inp=b).decode().strip(); g('update-index','--add','--cacheinfo',f'100644,{h},{f}')
cur=lambda f: g('cat-file','blob',':'+f)
def three(ours,base,theirs,name,union=False):
    for n,v in (('a',ours),('o',base),('b',theirs)): open(D+'w/jf.'+n,'wb').write(v)
    r=subprocess.run(['git','merge-file','-p',*(['--union'] if union else []),D+'w/jf.a',D+'w/jf.o',D+'w/jf.b'],capture_output=True)
    if r.returncode: sys.exit(name+': TWO WAYS ('+str(r.returncode)+')')
    return r.stdout
if sys.argv[1]=='him':
    MB=open(D+'../him/w/base-t6.txt').read().strip(); T=os.environ['HISTREE']; e=dict(cwd=T6)
    for f in g('ls-tree','-r','--name-only',T,'--','src/faces',**e).decode().split():
        o,a,b=[g('cat-file','blob',c+':'+f,ok=True,**e) for c in (MB,H,T)]
        if a==o or a==b: continue
        if b==o: put(f,a); print(f,"the tip's"); continue
        put(f,three(a,o,b,f)); print(f,'joined')
else:
    d=open(D+'../heads2/OUT/pim.diff',encoding='utf-8',errors='surrogateescape').read()
    for f in ('docs/FACE-STANDARD.md','docs/SEAMS.md'):
        i=d.index('diff --git a/'+f); p=d[i:d.index('\ndiff --git',i)+1]; add=[l[1:] for l in p.split('\n') if l.startswith('+') and not l.startswith('+++')]; before=[l[1:] for l in p.split('\n@@')[1].split('\n')[1:] if l.startswith(' ')]
        s=cur(f).decode('utf-8','surrogateescape'); k=p.split('\n').index('+'+add[0]); prev=p.split('\n')[k-1][1:]
        if add[0] in s: print(f,'there already'); continue
        assert s.count(prev)==1,(f,s.count(prev),prev[:80]); s=s.replace(prev,prev+'\n'+'\n'.join(add)); put(f,s.encode('utf-8','surrogateescape')); print(f,len(add),'lines laid')
    f='tools/face/standard.json'; s=cur(f).decode(); i=d.index('diff --git a/'+f); p=d[i:d.index('\ndiff --git',i)+1]; j=p.index('+  "33784b376f7f21af": {'); t='\n'.join(l[1:] for l in p[j:].split('\n') if l.startswith('+')); t=t[:t.rindex('}')+1] if not t.rstrip().endswith('}') else t.rstrip()
    a=re.search(r'\n  "about": "faults of one very file[^\n]*\n',s); t=t.rstrip().rstrip(','); 
    n=t.count('{')-t.count('}'); t+='}'*max(0,n)
    line=a[0].rstrip('\n').rstrip(','); rest=s[a.end():]; s2=s[:a.start()]+line+',\n'+t+(',\n' if rest.lstrip().startswith('"') else '\n')+rest; json.loads(s2); put(f,s2.encode()); print(f,'her row laid')
