# edit7.py <root> : how much of the picture a person fills as a fault of theirs happens (page.js `big`); the check and the lift desk's page end with what is still on the list and seen (known.mjs)
import sys,shutil,os
T=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))
def edit(f, pairs):
    s=open(T+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s)
edit('tools/filmcheck/page.js',[
 ("if (C.seen) same.seen += inSight(w, t); } else","if (C.seen) { same.seen += inSight(w, t); same.big = Math.max(same.big, bigOf(w, t)); } } else"),
 ("C.seen ? { seen: inSight(w, t), take:","C.seen ? { seen: inSight(w, t), big: bigOf(w, t), take:"),
 ("  /* (`seen`: every fault of a person says on how many of its steps they stood in the picture; 0: nobody can see it as the film is shot now, and somebody will the day it is shot another way) */",
  "  /* (`seen`: every fault of a person says on how many of its steps they stood in the picture; 0: nobody can see it as the film is shot now, and somebody will the day it is shot another way. `big`: how much of the picture's height they fill as it happens, the most: known.mjs puts the worst first by it) */\n  const bigOf = (w, t) => { const S = SEENAT.get(t), L = String(w).split(' and '); return !S || !L.some(n => n in S) ? 1 : +Math.max(...L.map(n => S[n] || 0)).toFixed(2); };"),
 ("S[w] = 0; for (const b of [B[w].head, B[w].hips, B[w].footL, B[w].handL, B[w].handR]) { if (!b) continue; b.getWorldPosition(SV).applyMatrix4(SM); const z = -SV.z; if (z > 0.06 && Math.abs(SV.y) < z * tn * 1.03 && Math.abs(SV.x) < z * tn * as * 1.03) { S[w] = 1; break; } } } SEENAT.set(t, S); };",
  "S[w] = 0; const E = [9, -9, 9, -9]; let hit = false; for (const b of [B[w].head, B[w].footL, B[w].hips, B[w].handL, B[w].handR]) { if (!b) continue; b.getWorldPosition(SV).applyMatrix4(SM); const z = -SV.z; if (!(z > 0.06)) continue; const x = SV.x / z / tn, y = SV.y / z / tn, h = b === B[w].head ? 0.12 / z / tn : 0; E[0] = Math.min(E[0], x); E[1] = Math.max(E[1], x); E[2] = Math.min(E[2], y - h); E[3] = Math.max(E[3], y + h); if (Math.abs(y) < 1.03 && Math.abs(x) < as * 1.03) hit = true; if (hit && b !== B[w].head) break; } if (hit) S[w] = Math.min(1, Math.max(0.02, (Math.min(1, E[3]) - Math.max(-1, E[2])) / 2, (Math.min(as, E[1]) - Math.max(-as, E[0])) / 2)); } SEENAT.set(t, S); };      // (0: not in the picture; else their extent in it, from the head to a foot, in picture heights)"),
])
edit('tools/filmcheck/filmcheck.mjs',[
 ("const clean = !fresh && !dnf && !errs","const [STILL, LINES] = tail(films.flatMap(f => ((done[f] || {}).faults || []).filter(q => REBASE ? q.state !== 'meant' : q.state === 'known').map(q => ({ film: f, ...q })))); if (!LENS && !EYES) { log(LINES[0]); for (const l of LINES.slice(1)) console.log(l); }\nconst clean = !fresh && !dnf && !errs"),
 ("meant + ' meant); asked in plain Node:","meant + ' meant)' + STILL + '; asked in plain Node:"),
 ("json written for ' + sha.slice(0, 12) :","json written for ' + sha.slice(0, 12) + STILL :"),
])
s=open(T+'tools/filmcheck/filmcheck.mjs',encoding='utf-8').read(); i=s.index("import { "); j=s.index('\n',i); s=s[:j+1]+"import { tail } from './known.mjs';\n"+s[j+1:]; open(T+'tools/filmcheck/filmcheck.mjs','w',encoding='utf-8').write(s)
edit('tools/lift.py',[
 ("'last': (V[-1] if V else '')[:170]}","'last': (V[-1] if V else '').split('; still on the list')[0][:170], 'still': [re.sub(r'^\\d+s ', '', flat(l)) for l in w.split('\\n') if re.match(r'\\s*\\d+s still on the list and seen|\\s+still   ', l)]}"),
 ("    p += ['', f'**To lay:**","    S = {m: got[m]['still'] for m in got if got[m].get('still')}\n    if S: p += ['', '**On the known lists, with the pieces on, and seen** (every line: words/, or `node tools/filmcheck/known.mjs`):'] + [x for m, w in S.items() for x in [f'- {m}: {w[0]}'] + [f'    - {re.sub(\"^still \", \"\", l)}' for l in w[1:]]]\n    p += ['', f'**To lay:**"),
])
edit('tools/filmcheck/README.md',[
 ("each still to be mended. A film read without","each still to be mended, the worst first and only what can be SEEN: `node tools/filmcheck/known.mjs [chapter]` (every run ends with the five worst of its own; all 24: docs/V35.0-KNOWN-SEEN.md, the movement lanes' order of work). A film read without"),
])
shutil.copy(H+'/known.mjs',T+'tools/filmcheck/known.mjs')
