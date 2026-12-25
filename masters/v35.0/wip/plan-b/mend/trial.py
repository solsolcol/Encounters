"""trial.py : L-TOOLS' check as it stands in his folder (ex/exact.diff), his new known lists of my seven chapters, my own meant rows: one patch of tools alone (no build), and each chapter's difference to lay on the live file there"""
import os,subprocess,shutil,sys,glob
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/'; M=S+'ag/plan-b/mend/'; R='/home/user/Encounters'; Q=M+'m7/repo'; L='/tmp/enc-farm/25063716-LTOOLSlistsg/files/'
K=sys.argv[1:] or ['e5c3','e5c1','e4c4','e4c5','e4c1','e4c3','e5c2']; sh=lambda *a,**k: subprocess.run(a,capture_output=True,text=True,**k)
if os.path.isdir('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/m7/repo'): shutil.rmtree('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/m7/repo')
os.makedirs(Q); env={**os.environ,'GIT_CEILING_DIRECTORIES':M+'m7'}; a=subprocess.run(['git','-C',R,'archive','HEAD','tools/filmcheck'],capture_output=True).stdout; subprocess.run(['tar','-x','-C',Q],input=a); G=lambda *z: sh('git','-C',Q,'-c','user.name=x','-c','user.email=x@x',*z,env=env)
G('init','-q'); G('add','-A'); G('commit','-q','-m','as it is'); r=G('apply',S+'ag/l-tools/ex/exact.diff'); print('exact.diff:',r.returncode,r.stderr[:300])
for k in K:
    for s in ('','-phone'):
        f=next((q for q in (f'{L}lists_{k}/{k}-baseline{s}.json', f'{S}ag/plan-b/farm/25063716-LTOOLSlistsg/files/lists_{k}/{k}-baseline{s}.json') if os.path.exists(q)), '')
        if f: shutil.copy(f,f'{Q}/tools/filmcheck/{k}/baseline{s}.json')
        else: print('NO LIST YET',k,s or 'desk')
    f=f'{M}lists/{k}/tools/filmcheck/{k}/allow.json'
    if os.path.exists(f): shutil.copy(f,f'{Q}/tools/filmcheck/{k}/allow.json')
    live=subprocess.run(['git','-C',R,'show',f'HEAD:src/chapters/{k[:2]}/{k}.js'],capture_output=True,check=True).stdout; open(f'{M}m7/{k}.live.js','wb').write(live); d=sh('diff','-u',f'{M}m7/{k}.live.js',f'{M}final/{k}.js').stdout; os.unlink(f'{M}m7/{k}.live.js'); open(f'{M}m7/{k}.m.diff','w',encoding='utf-8').write(d)
G('add','-A','-N','.'); d=G('diff').stdout; open(M+'m7/trial.diff','w',encoding='utf-8').write(d); print(len(d),'letters;',d.count('\n+++ b/'),'files'); shutil.rmtree('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/m7/repo')
