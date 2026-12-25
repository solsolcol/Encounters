# the finale's own lamps, alone (22), and the farm's patch of it with the exam's tools
import subprocess,difflib,hashlib,sys
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/'; R='/home/user/Encounters'
show=lambda f: subprocess.run(['git','-C',R,'show','HEAD:'+f],capture_output=True,text=True,check=True).stdout; T={}
def rep(p,a,b,n=1):
    if p not in T: T[p]=[show(p)]*2
    assert T[p][1].count(a)==n,(p,T[p][1].count(a),a[:70]); T[p][1]=T[p][1].replace(a,b)
exec(open(S+'w5/own.py',encoding='utf-8').read(),{'rep':rep})
def diff(f):
    a,b=T[f]; return f'diff --git a/{f} b/{f}\n'+''.join(difflib.unified_diff(a.splitlines(1),b.splitlines(1),'a/'+f,'b/'+f))
d=''.join(diff(f) for f in T); open(S+'hand/22-the-finales-own-lamps.diff','w',encoding='utf-8').write(d); t=open(S+'exam/exam-tools.patch',encoding='utf-8').read(); t+='' if t.endswith('\n') else '\n'; open(S+'exam/exam-and-22.patch','w',encoding='utf-8').write(t+d)
print('sha1 of the diff',hashlib.sha1(d.encode()).hexdigest(),len(d),'; the chapter',hashlib.sha1(T['src/chapters/e5/e5c5.js'][1].encode()).hexdigest()[:12]); print(subprocess.run(['git','-C',R,'rev-parse','--short','HEAD'],capture_output=True,text=True).stdout.strip())
