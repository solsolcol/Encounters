#!/bin/bash
# mk3.sh : the morning street's mend alone, on the tip (after both.diff)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; D=$S/ag/desk-b; cd $D; rm -rf tree3; cp -r tree tree3; python3 -I - <<'P'
import os
p='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/tree3/masters/v33.0/parts/b_world.js'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s; assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
one("    function nightLit() { const inS = new Set(), out = new Set(); gL.traverse(o => { if (!o.material","    /* (24 Dec 2026, DESK B, found by every film held against the build before, second by second: ending C's morning street up to 40 levels darker, its signs lit for the night, whenever the first morning of the sitting came while the lens was in a room. The street hangs under that\n       room then, not in the lobby's world, and of its 181 paints 8 were found, once and for good: it is read wherever it hangs) */\n    function nightLit() { const inS = new Set(), out = new Set(), read = (o) => { if (!o.material")
one("m.color) (st ? inS : out).add(m); });\n","m.color) (st ? inS : out).add(m); }; gL.traverse(read); if (gLs.parent !== gL) gLs.traverse(read);\n")
open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p); print('the street read wherever it hangs')
P
ln -s /home/user/Encounters/node_modules tree3/node_modules; (cd tree3 && python3 -I masters/v33.0/assemble.py | tail -n 1 | cut -c1-160); node --check tree3/src/chapters/e5/e5c5.js; rm -f tree3/node_modules; git diff --no-index --no-color --src-prefix=a/ --dst-prefix=b/ tree tree3 | sed -E "s#(a|b)/(tree|tree3)/#\1/#g" | grep -v '^Binary files' > out/3.diff; grep "^diff --git" out/3.diff | cut -c12-90; wc -c out/3.diff
