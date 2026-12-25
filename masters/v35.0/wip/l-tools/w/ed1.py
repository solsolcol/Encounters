import re,sys
R='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a)
        if n!=1: print('!!',f,n,'times:',a[:110]); sys.exit(1)
        s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok',len(pairs))
edit('tools/filmcheck/page.js',[
 ("  if (!NAME) return JSON.stringify(Object.keys(FILMS));\n",
  "  if (OPT.from) return JSON.stringify((C.from || {})[OPT.from] || null);      // (`by: 'game'`: where in play this film begins, as the table says it: play.js begin)\n  if (!NAME) return JSON.stringify(Object.keys(FILMS));\n  /* (v35.0, 25 Dec 2026) A FILM THE GAME ITSELF PLAYS (`by: 'game'`, play.js; the older chapters, whose films are written in the engine's own words): the lens is read as it was drawn, a picture nobody sees (under the full black) is not read, and only whoever is within `near` metres of the lens */\n  const GP = C.from ? window.__play : null, nigh = GP && C.near ? (P) => { const g = P.group.position, l = GP.lens; return !l || Math.hypot(g.x - l[0], g.z - l[2]) < C.near; } : () => true;\n"),
 ("L = who.map(w => CAST[w]).filter(P => !P.hidden && P.group.visible && !SEATED.test(P.cur || '', P));",
  "L = who.map(w => CAST[w]).filter(P => !P.hidden && P.group.visible && nigh(P) && !SEATED.test(P.cur || '', P));"),
 ("for (const w of who) { const P = CAST[w]; if (P.hidden || !P.group.visible) continue; const g = P.group.position; if (Math.hypot(g.x - hx, g.z - hz) > 1.6) continue;",
  "for (const w of who) { const P = CAST[w]; if (P.hidden || !P.group.visible || !nigh(P)) continue; const g = P.group.position; if (Math.hypot(g.x - hx, g.z - hz) > 1.6) continue;"),
 ("t00 = performance.now(); let X, T, CL; camera.position.set(0, 0, 0); if (C.before) C.before(NAME); [X, T, CL] = FILMS[NAME](); const A0 = window.__FCA || (window.__FCA = [F1.api || (C.api ? C.api() : null), F1.s]); X.begin(A0[0], C.view ? C.view(NAME, A0[1]) : A0[1]);",
  "t00 = GP ? GP.now() : performance.now(); let X, T, CL; if (!GP) camera.position.set(0, 0, 0); if (C.before) C.before(NAME); [X, T, CL] = FILMS[NAME](); if (GP) X.begin(); else { const A0 = window.__FCA || (window.__FCA = [F1.api || (C.api ? C.api() : null), F1.s]); X.begin(A0[0], C.view ? C.view(NAME, A0[1]) : A0[1]); }"),
 ("  for (let t = 0; t < END - 0.02; t += dt * (CL ? CL(t) : 1), i++) {\n    X.frame(t); const sg = SEG(),",
  "  const one = (t) => { X.frame(t); const sg = SEG(),"),
 ("LK.push([yaw.position.x, yaw.position.y, yaw.position.z, -Math.sin(yaw.rotation.y) * cp, Math.sin(pitch.rotation.x), -Math.cos(yaw.rotation.y) * cp, camera.fov]);",
  "LK.push(GP ? GP.lens.slice() : [yaw.position.x, yaw.position.y, yaw.position.z, -Math.sin(yaw.rotation.y) * cp, Math.sin(pitch.rotation.x), -Math.cos(yaw.rotation.y) * cp, camera.fov]); if (GP && GP.zoom) fault('lens', 'the camera', t, GP.zoom, 'degrees of its zoom in one picture, its eye and its look where they were: a jolt, no cut');"),
 ("    for (const w of who) { const P = CAST[w]; if (P.hidden || !P.group.visible) continue; P.group.updateMatrixWorld(true); const o = { g:",
  "    for (const w of who) { const P = CAST[w]; if (P.hidden || !P.group.visible || !nigh(P)) continue; if (!GP || C.planted) P.group.updateMatrixWorld(true); const o = { g:"),
 ("seatsAt(t); if (OPT.cars !== false) carsAt(t); }\n  }\n",
  "seatsAt(t); if (OPT.cars !== false) carsAt(t); }\n  };\n  const rest = () => {\n"),
 ("  return JSON.stringify({ film: NAME, secs: +END.toFixed(1), frames: R.length, ms: Math.round((performance.now() - t00) / R.length * 10) / 10,",
  "  return JSON.stringify({ film: NAME, secs: +END.toFixed(1), frames: R.length, ms: Math.round(((GP ? GP.now() : performance.now()) - t00) / R.length * 10) / 10,"),
])
s=open(R+'tools/filmcheck/page.js',encoding='utf-8').read()
assert s.rstrip().endswith("}) : undefined });\n}"), s[-80:]
i=s.rstrip().rfind('\n}')
s=s[:i]+"\n  };\n  if (GP) return (async () => { for (let t; (t = await GP.step()) != null;) { if (!GP.drawn) continue; one(t); i++; } return rest(); })();\n  for (let t = 0; t < END - 0.02; t += dt * (CL ? CL(t) : 1), i++) one(t); return rest();\n}\n"
open(R+'tools/filmcheck/page.js','w',encoding='utf-8').write(s)
