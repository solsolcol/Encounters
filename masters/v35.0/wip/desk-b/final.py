# final.py : the parcel as it is handed over = hold-whole4.diff + every file of add/ + the manual's row, over the project's newest commit. python3 -I final.py
import os,re,shutil,subprocess
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/'; R='/home/user/Encounters'; W=D+'w/'
shutil.rmtree(W,ignore_errors=True); os.makedirs(W+'a/docs'); os.makedirs(W+'b/docs')
s=subprocess.run(['git','-C',R,'show','HEAD:docs/WORKFLOW.md'],capture_output=True,text=True).stdout; open(W+'a/docs/WORKFLOW.md','w',encoding='utf-8').write(s)
a="| what a frame costs, before and after a change |"; assert s.count(a)==1; row="| the pictures a chapter draws itself as it is built (signs, shops' stock, papers, walls): a quicker way of drawing one, the same points? | `CH=e4c1 ENC_DIST=<a build> OUT=<a.txt> node tools/probes/canvasprint.mjs`, the same for the other build, then `diff <(sort a.txt) <(sort b.txt)` | half a minute a build |\n"
open(W+'b/docs/WORKFLOW.md','w',encoding='utf-8').write(s if 'canvasprint.mjs' in s else s.replace(a,row+a))
# (the seams' row by its words, not by its place: the table grows every hour)
w=open(D+'hold-whole4.diff',encoding='utf-8',errors='surrogateescape').read(); seg=re.search(r'^diff --git a/docs/SEAMS\.md .*?(?=^diff --git )',w,re.M|re.S)[0]; w=w.replace(seg,''); new=[l[1:]+'\n' for l in seg.split('\n') if l.startswith('+|')]; assert len(new)==1
s=subprocess.run(['git','-C',R,'show','HEAD:docs/SEAMS.md'],capture_output=True,text=True).stdout; open(W+'a/docs/SEAMS.md','w',encoding='utf-8').write(s); L=s.split('\n'); i=[k for k,l in enumerate(L) if l.startswith('| `render.curtainRest` |')]; assert len(i)==1 and 'ctx.cullBySphere(root, x, y, z, r, seen)' not in s
open(W+'b/docs/SEAMS.md','w',encoding='utf-8').write('\n'.join(L[:i[0]+1])+'\n'+new[0]+'\n'.join(L[i[0]+1:]))
for d,_,F in os.walk(D+'add'):
    for f in F:
        p=os.path.relpath(os.path.join(d,f),D+'add'); os.makedirs(os.path.dirname(W+'b/'+p),exist_ok=True); shutil.copyfile(os.path.join(d,f),W+'b/'+p)
        r=subprocess.run(['git','-C',R,'show','HEAD:'+p],capture_output=True)
        if r.returncode==0: os.makedirs(os.path.dirname(W+'a/'+p),exist_ok=True); open(W+'a/'+p,'wb').write(r.stdout)
r=subprocess.run(['git','diff','--no-index','--no-color','--src-prefix=a/','--dst-prefix=b/','a','b'],capture_output=True,text=True,cwd=W).stdout
r=re.sub(r'^diff --git a/(?:a|b)/(\S+) b/(?:a|b)/(\S+)',r'diff --git a/\1 b/\2',r,flags=re.M); r=re.sub(r'^--- a/a/',r'--- a/',r,flags=re.M); r=re.sub(r'^\+\+\+ b/b/',r'+++ b/',r,flags=re.M)
open(D+'out/older-loading.diff','w',encoding='utf-8',errors='surrogateescape').write(w+r); shutil.rmtree(W)
print(subprocess.run(['git','-C',R,'apply','--check',D+'out/older-loading.diff'],capture_output=True,text=True).stderr[:400] or 'LAYS', len(w+r)); print(' '.join(re.findall(r'^\+\+\+ b/(\S+)',r,re.M)))
