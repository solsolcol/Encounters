# w7/e5c2.py · episode 5 chapter 2 holds something set aside (Darren's moving face): the mend goes into its file ALONE, and the two sums of chapter.json with it (tools/assemble.py `ahead`)
import sys, json, hashlib, subprocess, difflib, re
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad'; K=S+'/ag/h-owed'; T=K+'/w7/t'; R='/home/user/Encounters'
def show(p): return subprocess.run(['git','-C',R,'show','HEAD:'+p],capture_output=True,text=True,check=True).stdout
src=open(K+'/w7/five.py').read(); ns={}; sys.argv=['x','e5c3']; exec(compile(src.split("for key in (sys.argv[1:] or ALL):")[0],'five','exec'),ns)
f0=show('src/chapters/e5/e5c2.js'); F={'c_play.js':f0,'d_play.js':f0}
rep,frame,WHY,APPLY,HAND,ARMS,HELD=[ns[k] for k in ('rep','frame','WHY','APPLY','HAND','ARMS','HELD')]
c=rep(f0,APPLY,WHY%(HAND,ARMS)); a="      if (!kit || play.busy) return;                           // a line is handing off: the order waits for it\n      let o = null, wp = null;\n"
c=rep(c,a,a.replace("play.busy) return;                         ","play.busy || UC.on) return;                ")); c=rep(c,ns['OUT0'],ns['OUT0']+ns['OUT1']); c=ns['TRAINS'](c); c=frame(c,HELD)
j0=show('masters/v30.0/chapter.json'); J=json.loads(j0); A=J['ahead']; assert hashlib.sha1(f0.encode()).hexdigest().startswith(A['file'][:12]),'the file is not what chapter.json says'
made=open(T+'/e5c2.js',encoding='utf-8').read(); n=len(A['file']); m=len(A['made']); j1=j0.replace(A['file'],hashlib.sha1(c.encode()).hexdigest()[:n]).replace(A['made'],hashlib.sha1(made.encode()).hexdigest()[:m]); assert j1!=j0
out=open(K+'/w7/five/continue-e5c2.diff').read()
for p,a,b in (('src/chapters/e5/e5c2.js',f0,c),('masters/v30.0/chapter.json',j0,j1)):
    L=list(difflib.unified_diff(a.splitlines(True),b.splitlines(True),'a/'+p,'b/'+p)); L=[l if l.endswith('\n') else l+'\n\\ No newline at end of file\n' for l in L]; out+=f'diff --git a/{p} b/{p}\n'+''.join(L)
open(S+'/accepted/continue-e5c2.diff','w').write(out); print(len(out),hashlib.sha1(out.encode()).hexdigest()[:12]); print(subprocess.run(['git','-C',R,'apply','--check',S+'/accepted/continue-e5c2.diff'],capture_output=True,text=True).stderr or 'applies')
