import sys
import os
R=os.environ.get('BASE','/home/user/Encounters/'); O='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/t/'
def ed(f,pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(O+f,'w',encoding='utf-8').write(s); print(f,len(pairs))
ed('src/chapters/chtest.js',[
("  /* v29.0 · the eighty-first seam: a film that ASKS for the pressure",
"""  /* v35.0 · the hundred-and-eleventh seam, `filmLife`: a film with a shot that stands, a cut, and a shot that moves, for a hand to be laid on. The chapter itself declares none: the check does, and takes it away again */
  const fiLife = (c, s, api) => {
    const { camTo, yawTo, pitchTo, step } = api, A = { x: 0.4, y: 1.6, z: 1.2 }, B = { x: -1.6, y: 1.5, z: 0.4 }, D = { x: -1.0, y: 1.5, z: 0.1 };
    camTo(0, 0.02, A, A); yawTo(0, 0.02, 0, 0); pitchTo(0, 0.02, -0.05, -0.05);
    camTo(1.8, 1.82, B, B); yawTo(1.8, 1.82, 1.1, 1.1);
    camTo(1.9, 3.6, B, D); yawTo(1.9, 3.6, 1.1, 0.9);
    step(4.4, () => {});
  };

  /* v29.0 · the eighty-first seam: a film that ASKS for the pressure"""),
("lay: fiLay, press: fiPress },","lay: fiLay, press: fiPress, life: fiLife },"),
])
ed('fixturetest.mjs',[
("""K.farSeam = await p.evaluate(() => {
""","""/* v35.0 · A HAND ON A FILM'S CAMERA (the hundred-and-eleventh seam, `filmLife`; R244) — the fixture's film `life` (a shot that stands, a cut, a shot that moves) stopped at the same moments four times over: with nothing declared, with an empty declaration and with one that names another film, the lens as
   the picture is drawn IS the lens as the film put it, to the last bit, and nothing is ever laid; declared, the film's own lens is still the very same, the picture is drawn a little beside it (never a degree, never five centimetres), held perfectly still where it says so, on its own to the last bit the moment the picture is
   drawn, and the same to the last bit when the film is played again; the cut is found; and in play afterwards nothing is left */
{ const lifeProof = await p.evaluate(async () => {
    const E = window.__enc, C = window.__CHAPTERS__.chtest, cam = E.camera, T = E.stage.three, R = { absent: {}, laid: {} }, raw = E.renderer.render, seen = []; const had = 'filmLife' in C;
    const frames = (n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), until = async (f, ms = 60000) => { const t = performance.now(); while (!f() && performance.now() - t < ms) await frames(1); return !!f(); };
    E.renderer.render = function (s, c) { if (s === E.scene && c === cam && !this.getRenderTarget()) seen.push(Array.from(c.matrixWorld.elements)); return raw.apply(this, arguments); };
    const own = () => { cam.updateWorldMatrix(true, false); return Array.from(cam.matrixWorld.elements); }, same = (a, b) => !!a && !!b && a.every((v, i) => v === b[i]);
    const AT = [0.6, 1.05, 1.6, 2.4, 3.2], run = async (life) => { if (life === undefined) delete C.filmLife; else C.filmLife = life; const n0 = E.life().lays; if (!(await until(() => E.getState() === 'play')) || !E.kit.film('life')) return null; await until(() => E.getState() === 'cine'); const o = [];
      for (const t of AT) { E.cine.seek(t); await frames(4); o.push({ t, drawn: seen[seen.length - 1], own: own(), auto: cam.matrixWorldAutoUpdate, n: E.life().n }); } const lays = E.life().lays - n0; E.cine.skip(); await until(() => E.getState() === 'play'); await frames(3); return { o, lays, after: same(seen[seen.length - 1], own()) && E.life().laid === false && cam.matrixWorldAutoUpdate === true }; };
    try {
      R.absent.notDeclared = !had; const a = await run(undefined), b = await run({}), c = await run({ probe: { hand: 2 } }), D = { life: { hand: 1.7, breath: 1, still: [[0.95, 1.2]] } }, d = await run(D), e = await run(D), z = await run({ '*': 1, life: 0 });
      for (const [k, q] of [['none', a], ['empty', b], ['another', c], ['leftOut', z]]) R.absent[k] = !!q && q.lays === 0 && q.after && q.o.every((x, i) => same(x.drawn, x.own) && same(x.own, a.o[i].own));
      const off = d.o.map(x => [Math.hypot(x.drawn[12] - x.own[12], x.drawn[13] - x.own[13], x.drawn[14] - x.own[14]), Math.acos(Math.min(1, x.drawn[8] * x.own[8] + x.drawn[9] * x.own[9] + x.drawn[10] * x.own[10])) * 180 / Math.PI]);
      R.laid._off = off.map(q => q.map(v => +v.toFixed(4))); R.laid.filmUntouched = d.o.every((x, i) => same(x.own, a.o[i].own)); R.laid.beside = [0, 2, 3, 4].every(i => !same(d.o[i].drawn, d.o[i].own) && off[i][0] < 0.05 && off[i][1] < 1 && off[i][0] + off[i][1] > 1e-4);
      R.laid.heldStill = same(d.o[1].drawn, d.o[1].own); R.laid.takenOff = d.lays > 0 && d.after && d.o.every(x => x.auto === true); R.laid.again = !!e && e.o.every((x, i) => same(x.drawn, d.o[i].drawn)); R.laid.cut = d.o[2].n === d.o[0].n && d.o[3].n > d.o[2].n;
      /* somebody with a head: their eyes brought to their place in the picture, and a picture whose eyes stand there already left as it was made; and a close picture of them added over the film's own shot, its lens its own, the film's lens back to the last bit after every picture */
      const bones = ['Hips', 'Spine2', 'Head'].map(n => { const b = new T.Bone(); b.name = n; return b; }); bones[0].position.y = 1; bones[1].position.y = 0.4; bones[2].position.y = 0.14; bones[0].add(bones[1]); bones[1].add(bones[2]); const g = new T.BoxGeometry(0.16, 0.22, 0.2, 4, 6, 4); g.translate(0, 1.65, 0.02); const n = g.attributes.position.count;
      g.setAttribute('skinIndex', new T.Uint16BufferAttribute(new Array(n * 4).fill(0).map((_, i) => (i % 4 ? 0 : 2)), 4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(new Array(n * 4).fill(0).map((_, i) => (i % 4 ? 0 : 1)), 4)); const body = new T.SkinnedMesh(g, new T.MeshBasicMaterial()), who = new T.Group(); body.add(bones[0]); who.add(body); who.updateMatrixWorld(true); body.bind(new T.Skeleton(bones)); body.frustumCulled = false; who.position.set(0.45, 0, -0.3); E.scene.add(who);
      const fovs = []; const was = E.renderer.render; E.renderer.render = function (s, c) { if (s === E.scene && c === cam && !this.getRenderTarget()) fovs.push(c.fov); return was.apply(this, arguments); };
      try { const pr = Array.from(cam.projectionMatrix.elements), f0 = cam.fov, b0 = await run({ life: { place: 12 } }), b1 = await run({ life: { cut: [[1.0, 1.5, { size: 0.3 }]] } }); who.position.y = 0.16; const b2 = await run({ life: { place: 12 } }), at = b1.o[1].drawn, eye = [0.45, 1.65, -0.22]; R.added = { _at: at.slice(12, 15).map(v => +v.toFixed(2)), _fov: Math.min(...fovs), placed: !same(b0.o[0].drawn, b0.o[0].own) && b0.o.every((x, i) => same(x.own, a.o[i].own)) && b0.after, leftAlone: same(b2.o[0].drawn, b2.o[0].own), theirs: b1.o.every((x, i) => same(x.own, a.o[i].own)), only: same(b1.o[0].drawn, b1.o[0].own) && same(b1.o[2].drawn, b1.o[2].own), near: Math.abs(Math.hypot(at[12] - eye[0], at[13] - eye[1], at[14] - eye[2]) - 1.3) < 0.2, longer: Math.min(...fovs) < 45 && Math.min(...fovs) > 20,
        givenBack: b1.after && cam.fov === f0 && Array.from(cam.projectionMatrix.elements).every((v, i) => v === pr[i]) }; } finally { E.scene.remove(who); g.dispose(); E.renderer.render = was; }
    } finally { E.renderer.render = raw; if (!had) delete C.filmLife; }
    return R; }).catch(e => ({ threw: String(e && e.message || e) }));
  const good = (q) => !!q && Object.entries(q).every(([k, v]) => k[0] === '_' || v === true); K.lifeAbsent = good(lifeProof.absent); K.lifeLaid = good(lifeProof.laid); K.lifeAdded = good(lifeProof.added); if (!(K.lifeAbsent && K.lifeLaid && K.lifeAdded)) console.log('life proof parts:', JSON.stringify(lifeProof)); }
K.farSeam = await p.evaluate(() => {
"""),
("})().catch(e => { console.log('gradeSeam threw', e.message); return false; });\n",
"""})().catch(e => { console.log('gradeSeam threw', e.message); return false; });
/* v35.0 · A FILM'S OWN LOOK, AND ITS FOCUS (the hundred-and-eleventh seam's other half, riding the ninety-fourth and ninety-fifth) — a chapter with no look of its own whose film `phone` asks for one: play is not graded before it, the film is, with the soft focus on what it named; a second after the film nothing of either is left;
   and a film that is not named is drawn as it always was */
K.lifeLook = await p.evaluate(async () => {
  const E = window.__enc, C = window.__CHAPTERS__.chtest, had = C.render, R = {}, frames = (n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), until = async (f, ms = 60000) => { const t = performance.now(); while (!f() && performance.now() - t < ms) await frames(1); return !!f(); };
  if (had) { C.render = Object.assign({}, had); delete C.render.grade; } E.kitReset(); if (E.cine.active()) E.cine.skip(); await until(() => E.getState() === 'play'); await frames(3);
  C.filmLife = { phone: { look: { name: 'lamps', k: 0.5 }, focus: [[0, { on: 0.3, k: 1, blur: 4 }]] } };
  try { await frames(3); R.playPlain = E.grade().decl === false; R.on = E.kit.film('phone') === true; await until(() => E.getState() === 'cine'); E.cine.seek(1.2); await until(() => { const g = E.grade(); return g.decl && !g.easing; }); await frames(3); const g = E.grade(), f = E.focus();
    R.look = g.decl === true && g.live === true && Math.abs(g.cur.contrast - 0.3265 / 2) < 1e-6 && Math.abs(g.cur.sat - 1) < 1e-9; R.focus = f.live === true && Math.abs(f.dist - 0.3) < 1e-3; E.cine.skip(); await until(() => E.getState() === 'play'); R.gone = await until(() => E.grade().decl === false, 8000); await frames(2); R.focusGone = E.focus().live === false;
    const n = E.grade().drawn; R.other = E.kit.film('titles') === true; await until(() => E.getState() === 'cine'); E.cine.seek(0.5); await frames(4); R.otherPlain = E.grade().decl === false && E.grade().drawn === n; E.cine.skip(); await until(() => E.getState() === 'play');
  } finally { delete C.filmLife; C.render = had; E.kitReset(); }
  const ok = Object.values(R).every(v => v === true); if (!ok) console.warn('life look parts ' + JSON.stringify(R)); window.__lifeLook = R; return ok; }).catch(e => { console.log('lifeLook threw', e.message); return false; });
if (K.lifeLook !== true) console.log('life look parts:', JSON.stringify(await p.evaluate(() => window.__lifeLook || null).catch(() => null)));
"""),
])

row = open(R+'docs/SEAMS.md',encoding='utf-8').read().split('\n'); i=[k for k,l in enumerate(row) if l.startswith('| `ctx.faces` |')]; assert len(i)==1
new = """| `filmLife` (and a stage's `filmHead(name)`, `filmCut(name, how)`) | v35.0 (R244: "a camera guy feel and natural camera shake"; the hundred-and-eleventh seam): THE FINALE'S CAMERA FOR A FILM WRITTEN WITHOUT IT. `filmLife: { '*': {...}, intro, endA to endD, <a key of films>, closing, play }`; for each film any of: `hand` (an operator's hand; a number alone is this), `breath`, `float`, `walk` (his steps under a shot that is his eyes on foot), `soft` (a lens that sets off or stops between two frames carried, not slid), `focus` (on whoever is near the middle, or a list of what from when), `keep`, `place` (the eyes of whoever it looks at brought to about where the finale puts them: turned only, no further than that asks, and never seen to move), `cut` ([[from, to, { on, size, side }]]: a close picture added over the film's own shot, the film running on under it; `on` a name the stage's filmHead knows, or the place [x, y, z] of somebody's eyes), `look` (the ninety-fourth seam's look by name and part, for this film alone; never over Spirit Vision), `still`, `blows`, `at` (other numbers from a moment on). Every word and number: the head of `src/films/over.mjs`; the arithmetic is the finale's own (`hand.mjs`), the looks by name `looks.mjs`, everybody's eyes read off their own bodies `heads.mjs`. Laid on the lens after the frame is worked out, only while its picture is drawn, and taken off to the last bit: no film, save, mark, tap or minigame ever sees it. It finds the cuts itself; it lets go while a minigame is open. fixturetest lifeAbsent, lifeLaid, lifeAdded, lifeLook; tools/lens/walk.mjs (a chapter's every film in Node, the lens as drawn), eyes.py, jolts.py, sway.py | — (nothing laid, looked for or drawn: the same to the last bit) |"""
row.insert(i[0]+1,new); open(O+'docs/SEAMS.md','w',encoding='utf-8').write('\n'.join(row)); print('docs/SEAMS.md 1')
