import re
M='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/motion/'
A="    glide   someone going over the ground with their feet not going\n"
A2=A+"    pace    someone going faster than they walk: her 1.0 m/s, him 1.55 (R93: her brisk walk came back by itself when a film's clock asked it of her, and nothing was looking)\n"
B="  for (const w of who) { for (let k = 1; k < R.length; k++) { const a = R[k - 1].P[w], b = R[k].P[w]; if (!a || !b || R[k].cut || R[k].cab) continue; let d = b.g[2] - a.g[2];"
B2=("  /* (R93, 23 Dec 2026: \"cheryl's walking animations is very robotic and fast\". Mended in build 153, undone by build 155's own rule, live for a day in nine of her eleven walks after the opening: found by reading the code,\n"
    "     because no check read how fast anyone goes. The ground gone over in a second with no cut in it. A moment that means her to hurry is named in allow.json) */\n"
    "  { const PACE = OPT.pace || { cheryl: 1.0, zavier: 1.55 };\n"
    "    for (const w of who) { if (!PACE[w]) continue; for (let k = FPS; k < R.length; k++) { const a = R[k - FPS].P[w], c = R[k].P[w]; if (!a || !c) continue; let bad = false; for (let j = k - FPS; j <= k; j++) if (R[j].cab || !R[j].P[w] || (j > k - FPS && R[j].cut)) { bad = true; break; } if (bad) continue;\n"
    "      const el = R[k].t - R[k - FPS].t; if (el < 0.5) continue; const v = Math.hypot(c.g[0] - a.g[0], c.g[1] - a.g[1]) / el; if (v > PACE[w]) fault('pace', w, R[k].t, v, 'm/s, faster than their own walk'); } } }\n")
for f in ('tools/filmcheck/page.js','ptools/tools/filmcheck/page.js'):
    s=open(M+f,encoding='utf-8').read()
    assert s.count(A)==1,(f,s.count(A)); assert s.count(B)==1,(f,s.count(B))
    s=s.replace(A,A2).replace(B,B2+B); open(M+f,'w',encoding='utf-8').write(s)
# light mode for the runner: the block of my private copy, laid in the repository's own version
P=open(M+'tools/filmcheck/filmcheck.mjs',encoding='utf-8').read(); i=P.index("/* (23 Dec 2026) THE CHECK DRAWS NOTHING"); j=P.index("await p.route(",i); block=P[i:j]
R=open(M+'ptools/tools/filmcheck/filmcheck.mjs',encoding='utf-8').read(); k="await p.route(new RegExp('/assets/' + CH"; assert R.count(k)==1; R=R.replace(k,block+k); open(M+'ptools/tools/filmcheck/filmcheck.mjs','w',encoding='utf-8').write(R)
