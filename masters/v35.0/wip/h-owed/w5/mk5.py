# the parcels: 20 the three small things (shell, two parts, the generated chapter), 21 chapter 1 takes its burner's light with it; and the farm's patch of both with the exam's tools
import subprocess,difflib,sys,hashlib
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/'; R='/home/user/Encounters'
show=lambda f: subprocess.run(['git','-C',R,'show','HEAD:'+f],capture_output=True,text=True,check=True).stdout
src=open(S+'w5/mend.py',encoding='utf-8').read(); T={}
def rep(p,a,b,n=1):
    if p not in T: T[p]=[show(p)]*2
    assert T[p][1].count(a)==n,(p,T[p][1].count(a),a[:70]); T[p][1]=T[p][1].replace(a,b)
body=src[src.index('# (a)'):src.index("print('mended')")]
exec(body,{'rep':rep}); G='src/chapters/e5/e5c5.js'
exec(body[body.index('# (b)'):].replace("'masters/v33.0/parts/c_play.js'","'"+G+"'").replace("'masters/v33.0/parts/c_cast.js'","'"+G+"'"),{'rep':rep})
print('generated chapter', hashlib.sha1(T[G][1].encode()).hexdigest()[:12])
def diff(f): 
    a,b=T[f]; d=''.join(difflib.unified_diff(a.splitlines(1),b.splitlines(1),'a/'+f,'b/'+f)); return f'diff --git a/{f} b/{f}\n'+d
d20=''.join(diff(f) for f in T); open(S+'hand/20-three-small-things.diff','w',encoding='utf-8').write(d20); done=set(T)
exec(open(S+'w5/burner.py',encoding='utf-8').read(),{'rep':rep}) if len(sys.argv)<2 else None
d21=''.join(diff(f) for f in T if f not in done); open(S+'hand/21-the-burner-goes-with-its-chapter.diff','w',encoding='utf-8').write(d21)
t=open(S+'exam/exam-tools.patch',encoding='utf-8').read(); t+='' if t.endswith('\n') else '\n'; open(S+'exam/exam-and-20-21.patch','w',encoding='utf-8').write(t+d20+d21); print(len(d20),len(d21),len(t))
