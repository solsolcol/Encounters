"""laynode.py : my browserless page laid over the check AS IT IS in the tree now (never my old copy of it): nk/tools/filmcheck made again, out/nodepage.diff against the tree"""
import os,shutil,subprocess
R='/home/user/Encounters/'; P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/'; K=P+'nk/tools/filmcheck/'
if os.path.isdir(K) and not os.path.islink(P+'nk/tools/filmcheck'): shutil.rmtree('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/nk/tools/filmcheck')
shutil.copytree(R+'tools/filmcheck',K); shutil.copy(P+'mot/nodepage.mjs',K+'nodepage.mjs')
def lay(f,E):
    s=open(K+f,encoding='utf-8').read()
    for a,b in E:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    os.unlink(K+f); open(K+f,'w',encoding='utf-8').write(s)
lay('filmcheck.mjs',[
("import { byGame, lists, pageFn, playFn } from './chapter.mjs';","import { byGame, lists, pageFn, playFn } from './chapter.mjs'; import { nodePage } from './nodepage.mjs';"),
("const QUICK = !!process.env.QUICK, PAGES","""/* (25 Dec 2026, R221 to R233) LEAN=node: NO BROWSER AT ALL: each page is the built game opened in plain Node (nodepage.mjs), so nobody waits for a browser's place, on any machine; the same measures, player, tables, lists and verdict */
const INNODE = process.env.LEAN === 'node', QUICK = INNODE || !!process.env.QUICK, PAGES"""),
("F = QUICK ? await feed(","F = QUICK && !INNODE ? await feed("),
("STUB = QUICK ? fs","STUB = QUICK && !INNODE ? fs"),
("const LEAN = QUICK && process.env.LEAN,","const LEAN = QUICK && !INNODE && process.env.LEAN,"),
("const BS = BARE1 || await","const BS = INNODE ? [] : BARE1 || await"),
("const open1 = async (_, i) => { const ctx = BARE1 ?","const open1 = async (_, i) => { const ctx = INNODE ? await nodePage({ DIST, CH, hooked, phone: PHONE }) : BARE1 ?"),
("await p.goto((QUICK ? F.url : PAGE) +","await p.goto((INNODE ? '' : QUICK ? F.url : PAGE) +"),
("(BARE1 ? ', Lightpanda' :","(INNODE ? ', in Node' : BARE1 ? ', Lightpanda' :"),
("await Promise.all(BS.map(b => b.close())); if (F) F.close();","await Promise.all(BS.map(b => b.close())); if (INNODE) for (const p of P) await p.close(); if (F) F.close();")])
lay('feed.mjs',[("const MIME = { '.html'","export const MIME = { '.html'")])
s=open(K+'README.md',encoding='utf-8').read(); L=s.split('\n'); i=[k for k,l in enumerate(L) if l.startswith('SINCE V35.0 IT READS ANY CHAPTER')][0]; j=i
while L[j].strip(): j+=1
L[j:j]=['',"NO BROWSER NEEDED: `LEAN=node` before the same command opens the built game in plain Node (nodepage.mjs): the same measures, tables, lists and verdict, on any machine, nobody's browser waited for, so many chapters and both screens go side by side. Proved against the browser fault by fault, to the last digit, planted faults too (25 Dec 2026)."]
os.unlink(K+'README.md'); open(K+'README.md','w',encoding='utf-8').write('\n'.join(L))
o=''
for f in ('README.md','feed.mjs','filmcheck.mjs','nodepage.mjs'):
    p='tools/filmcheck/'+f; new=not os.path.exists(R+p)
    d=subprocess.run(['diff','-u','--label','/dev/null' if new else 'a/'+p,'--label','b/'+p,'/dev/null' if new else R+p,K+f],capture_output=True,text=True).stdout
    o+=f'diff --git a/{p} b/{p}\n'+('new file mode 100644\n' if new else '')+d
open(P+'out/nodepage.diff','w',encoding='utf-8').write(o); print('laid over the tree as it is')
r=subprocess.run(['diff','-rq',R+'tools/filmcheck',K],capture_output=True,text=True).stdout; print(r)
