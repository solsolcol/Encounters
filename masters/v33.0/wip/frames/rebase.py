# rebase.py <from parts> <to folder>: my replacements laid on another copy of the parts, each one that no longer finds its string listed (never forced)
import sys,re,os,shutil
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames/'
src,dst=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/'
shutil.rmtree(dst,ignore_errors=True); shutil.copytree(src,dst); miss=0; ok=0
for fx in ('fix.py','fix2.py','fix3.py'):
    code=open(F+fx).read()
    # the tool's own `rep` is swapped for one that lists
    T={}
    def rep(f,a,b,what,n=1):
        global miss,ok
        s=T.get(f)
        if s is None: s=open(dst+f,encoding='utf-8').read()
        c=s.count(a)
        if c!=n: miss+=1; print('  MISS',fx,f,what,'found',c); T[f]=s; return
        T[f]=s.replace(a,b); ok+=1
    g={'__name__':'x','sys':type('S',(),{'argv':['x',dst]})(),'rep':rep}
    body=re.sub(r'^def rep\(.*?\n(?:    .*\n)+','',code,flags=re.M).replace('import sys\n','').replace("T={}\n","T=__T\n").replace("; T={}","; T=__T"); g['__T']=T
    exec(compile(body,fx,'exec'),g)
    for f,s in T.items(): open(dst+f,'w',encoding='utf-8').write(s)
print('laid',ok,'missed',miss)
