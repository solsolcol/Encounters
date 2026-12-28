import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
s=ed(s,"else { S.r0 = 1; S.rate = 1; const first = w > 0 ? 0 : 1, at = g.go && g.go[first] && g.go[first][0]; S.ph = Math.max(0, (at || 0) - 0.04 * D); } }",
"else { S.r0 = 1; S.rate = 1.9 * g.half; S.ph = lifts(g, w) * D; } }\n    /* (who comes round as they set off begins with the foot the turn opens, at once, whatever moment of its round the chapter's walk begins at; and goes on from there at the chapter's own beat) */\n    if (!S.mine && round > 0.3 && (S.on < 0.4 || ww < 0.9)) { S.mine = true; S.r0 = S.r > 0.2 ? S.r : 1; S.rate = 1.9 * g.half; S.ph = lifts(g, w) * D; }")
s=ed(s,"const want = v > 0.25 ? S.r0 * Math.max(0.8, Math.min(1.25, Math.sqrt(v / (S.r0 * pc)))) :","const q = v / (S.r0 * pc), want = v > 0.25 ? S.r0 * (q > 0.7 && q < 1.35 ? 1 : Math.max(0.8, Math.min(1.25, Math.sqrt(q)))) :")
s=ed(s,"  const byBone = (C) =>","  const lifts = (g, w) => { const f = w > 0 ? 0 : 1; return g.down && g.down[f] ? (g.down[f][1] + 0.97) % 1 : 0; };\n  const byBone = (C) =>")
s=ed(s,"S.long = v > 0.25 ? (q > 0.8 && q < 1.25 && !S.mine ? 1 : Math.min(1.35, q))","S.long = v > 0.25 ? (q > 0.7 && q < 1.35 ? 1 : Math.min(1.35, q))")
save('index.mjs',s); print('twentyfour')
