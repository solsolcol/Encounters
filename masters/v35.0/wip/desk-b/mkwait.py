# docs/WORKFLOW.md one row, tools/probes/startwait.mjs (H-LOAD's) as a diff on the tip: python3 -I mkwait.py <out>
import sys, subprocess, os, shutil
S = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/'; D = S + 'ag/desk-b/'
show = lambda f: subprocess.run(['git', '-C', '/home/user/Encounters', 'show', 'HEAD:' + f], capture_output=True, text=True, check=True).stdout
t = show('docs/WORKFLOW.md'); i = t.index('\n| what a frame costs, before and after a change |') + 1
row = ("| HOW LONG A PLAYER WAITS FOR A CHAPTER | `CH=e4c1 FROM=e3c5 SLOW=4 ENC_DIST=<a build> OUT=<dir> node tools/probes/startwait.mjs` on the rented machine (`SLOW=4`: the page's own work at a mid phone's speed; `SAVE=<phase>`: Continue; `NEWGAME=1`). "
       "THE NUMBER THAT COUNTS IS THE ONE FROM THE CHAPTER BEFORE (`FROM`): a page opened fresh at `?ch=` has made most of the chapter behind its title and tells a fifth of the wait (e4c1: 5.6 s fresh, 33.8 s from e3c5, one build, one machine, 25 Dec 2026). A browser WITHOUT a graphics chip (GitHub's machines) waits for the chip's work in the page's own time: never its seconds. By function: `tools/probes/loadprof.mjs` (`WHOLE=1`) | under a minute each |\n")
t2 = t[:i] + row + t[i:]
p = open(S + 'ag/h-load/kit/startwait.mjs', encoding='utf-8').read(); assert p.count("from './testlib.mjs'") == 1; p = p.replace("from './testlib.mjs'", "from '../../testlib.mjs'")
w = D + 't/wt'; shutil.rmtree(w, ignore_errors=True); os.makedirs(w + '/a/docs'); os.makedirs(w + '/b/docs'); os.makedirs(w + '/b/tools/probes')
open(w + '/a/docs/WORKFLOW.md', 'w', encoding='utf-8').write(t); open(w + '/b/docs/WORKFLOW.md', 'w', encoding='utf-8').write(t2); open(w + '/b/tools/probes/startwait.mjs', 'w', encoding='utf-8').write(p)
r = subprocess.run(['git', 'diff', '--no-index', '--no-prefix', 'a', 'b'], cwd=w, capture_output=True, text=True).stdout
open(sys.argv[1], 'w', encoding='utf-8').write(r); print(len(r), 'letters')
