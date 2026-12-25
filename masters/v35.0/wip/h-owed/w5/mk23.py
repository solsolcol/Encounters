# 23 · the harness of the ways in: waystest.mjs, its row in runtests, and the advance leaving play as the list does
import subprocess,difflib
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/'; R='/home/user/Encounters'
show=lambda f: subprocess.run(['git','-C',R,'show','HEAD:'+f],capture_output=True,text=True,check=True).stdout; T={}
def rep(p,a,b,n=1):
    if p not in T: T[p]=[show(p)]*2
    assert T[p][1].count(a)==n,(p,T[p][1].count(a),a[:70]); T[p][1]=T[p][1].replace(a,b)
rep('src/main.js',"function advanceToNow(nxt) {\n  setChapter(nxt);\n","function advanceToNow(nxt) {\n  document.body.classList.remove('inplay');      // (25 Dec 2026, waystest.mjs: as startChapterNow, so that a film come to by the advance opens on the same page as one come to by the list)\n  setChapter(nxt);\n")
rep('runtests.mjs',"  { name: 'title',    file: 'titletest.mjs', quick: false, group: 'release',","  { name: 'ways',     file: 'waystest.mjs',  quick: false, group: 'release', why: 'a chapter is the same by every way in: its address, the list, Continue, the advance' },\n  { name: 'title',    file: 'titletest.mjs', quick: false, group: 'release',")
d=''.join(f'diff --git a/{f} b/{f}\n'+''.join(difflib.unified_diff(a.splitlines(1),b.splitlines(1),'a/'+f,'b/'+f)) for f,(a,b) in T.items())
L=open(S+'ways/waystest.mjs',encoding='utf-8').read().split('\n'); L=L[:-1] if L[-1]=='' else L
new='diff --git a/waystest.mjs b/waystest.mjs\nnew file mode 100755\n--- /dev/null\n+++ b/waystest.mjs\n@@ -0,0 +1,%d @@\n'%len(L)+''.join('+'+l+'\n' for l in L)
open(S+'hand/23-every-way-in.diff','w',encoding='utf-8').write(d+new); print(len(d),len(new))
