import sys
p=sys.argv[1]+'hsame.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
rep("  window.__roll = async (n, dt = 1000 / 60) => { for (let k = 0; k < n; k++) {","  /* (of the frames that lead to a picture only the last five are drawn: before them the places of everything are worked out and nothing is painted, a sixth of the time) */\n  let real = null; const dry = (on) => { const R = window.__enc && window.__enc.renderer; if (!R) return; if (!real) real = R.render; R.render = on ? (s, c) => { s.updateMatrixWorld(); if (c && !c.parent) c.updateMatrixWorld(); } : real; };\n  window.__roll = async (n, dt = 1000 / 60) => { for (let k = 0; k < n; k++) { if (k === 0) dry(n > 5); if (k === n - 5) dry(false);")
open(p,'w',encoding='utf-8').write(s); print('ok')
