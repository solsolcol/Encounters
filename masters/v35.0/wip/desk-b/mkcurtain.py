# the one step of fixturetest.mjs written again (held against the page's own frames, never a clock), as a diff on the tip: python3 -I mkcurtain.py <out>
import sys, subprocess, os, shutil
D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/'
t = subprocess.run(['git', '-C', '/home/user/Encounters', 'show', 'HEAD:fixturetest.mjs'], capture_output=True, text=True, check=True).stdout
i = t.index("/* v35.0 (25 Dec 2026, H-LOAD) · THE ENGINE RESTS UNDER THE BLACK"); j = t.index("\n/* v35.0 (25 Dec 2026, H-SPEED; R157, R239) · WHAT IS HIDDEN", i)
new = open(D + 't/lp/curtainstep.txt', encoding='utf-8').read(); assert t[i:j].count('\n') == 7, t[i:j].count('\n')
w = D + 't/curt'; shutil.rmtree(w, ignore_errors=True); os.makedirs(w + '/a'); os.makedirs(w + '/b')
open(w + '/a/fixturetest.mjs', 'w', encoding='utf-8').write(t); open(w + '/b/fixturetest.mjs', 'w', encoding='utf-8').write(t[:i] + new + t[j:])
r = subprocess.run(['diff', '-u', 'a/fixturetest.mjs', 'b/fixturetest.mjs'], cwd=w, capture_output=True, text=True).stdout
r = '\n'.join(l.split('\t')[0] if l.startswith(('--- ', '+++ ')) else l for l in r.split('\n'))
open(sys.argv[1], 'w', encoding='utf-8').write(r); print('fixturetest.mjs: one step written again,', len(r), 'letters'); 
