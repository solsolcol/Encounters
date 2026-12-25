# episode 5 chapter 3: his own line ends as he gets into the lift -> hand/25-e5c3-his-line-ends-at-the-lift.diff (parts and the generated file, on the tip)
import subprocess, pathlib, os
R='/home/user/Encounters'; K=pathlib.Path('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed'); T=K/'w6'/'t53'
A="      backStop();\n      film('lift', () => { liftBegin(); });\n"
B="      backStop();\n      back.want = null; lineQ.length = 0; cutLine();      // (25 Dec 2026, played by real taps: in the lift within a second of the third blow, his \"...\" of play ran on for a second under this film's first line, which is his too: the engine's own law, v6.6, a film ends what play was saying)\n      film('lift', () => { liftBegin(); });\n"
out=''
for f in ('masters/v31.0/parts/c_play.js','src/chapters/e5/e5c3.js'):
    s=subprocess.run(['git','show','HEAD:'+f],cwd=R,capture_output=True,text=True).stdout; assert s.count(A)==1,(f,s.count(A))
    for d,x in (('a',s),('b',s.replace(A,B))): (T/d/f).parent.mkdir(parents=True,exist_ok=True); (T/d/f).write_text(x,encoding='utf-8')
    out+=subprocess.run(['git','diff','--no-index','--no-prefix','a/'+f,'b/'+f],cwd=T,capture_output=True,text=True).stdout
(K/'hand'/'25-e5c3-his-line-ends-at-the-lift.diff').write_text(out,encoding='utf-8'); print(len(out)); print(subprocess.run(['git','apply','--check',str(K/'hand'/'25-e5c3-his-line-ends-at-the-lift.diff')],cwd=R,capture_output=True,text=True).stderr or 'applies')
