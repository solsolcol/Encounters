import sys
R=sys.argv[1]
def edit(f,pairs):
    p=R+'/'+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(f,'ok')
edit('net.mjs',[
 ("export function told(key, D, rules = [], words = 60) { const G = new Map(); let no = 0, yes = 0; for (const d of D) {",
  "/* (25 Dec 2026, PLAN-B's \"flake\": two films had been broken by a line laid one place too far; the game said so itself, \"walkRound is not defined\", and that stood last, past the words anybody read) THE GAME'S OWN ERROR IS TOLD FIRST, whatever the number of words */\nexport function told(key, D, rules = [], words = 60) { const G = new Map(), BROKE = []; let no = 0, yes = 0; for (const d of D) {"),
 ("yes++; continue; } no++; if (!G.has(d.seg)) G.set(d.seg, []); G.get(d.seg).push(d); } const L = []; let shown = 0;",
  "yes++; continue; } no++; if (d.kind === 'error') { BROKE.push(`${key} · ITS OWN CODE BREAKS, which it did not (read this first: all the rest may come of it) · ${d.say}`); continue; } if (!G.has(d.seg)) G.set(d.seg, []); G.get(d.seg).push(d); } const L = [...BROKE]; let shown = 0;"),
 ("'a fault that was not there: ' + cut(e, 260)","cut(e, 260)")])
