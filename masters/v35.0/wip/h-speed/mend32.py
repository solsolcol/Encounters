# mend32.py <folder>/ : the engine's new word has its row and its proof (docs/SEAMS.md, fixturetest.mjs)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('src/main.js',[
("                 opt: OPT, cullInstances: (sh) => cullInstances(camera, !!sh), get camera() { return camera; }, shadowCasterSync,",
 "                 opt: OPT, cullInstances: (sh) => cullInstances(camera, !!sh), cullBySphere, cullTurns, get camera() { return camera; }, shadowCasterSync,"),
])
edit('docs/SEAMS.md',[
("| `ctx.faces` | v34.0 (build 173, R170 and R178; the hundred-and-tenth seam): THE EXPRESSION ENGINE",
 "| `ctx.cullBySphere(root, x, y, z, r, seen)` / `ctx.cullTurns()` | v35.0 (R157, R239: the older chapters' crowds on a phone; the hundred-and-fifteenth seam): WHO IS NOT IN THE PICTURE NEED NOT BE POSED. The sphere a chapter gives round a person's clone (v15: his meshes are not drawn while it is outside the lens) may carry a word of its own, `seen`: it is called at every drawing the sphere stands in the picture of (and at every shadow drawing of whoever casts one), after everything has moved and before anything is drawn. A chapter whose crowd wears the bones of a few bodies out of sight poses those there, for that moment, with the time that has gone by since; nobody in the picture is ever a drawing late. `cullTurns()` counts the drawings that have asked: where it stands still nothing is being drawn, and such a body is posed in its own tick as ever. With `?opt=poseSeen:0` it stands still and every `seen` is called at every drawing, so everybody is posed as before; the net and the motion check, which read every body, in the picture or not, set it so. Used by e4c3 (26 bodies for forty people: play 36.8 to 25.5 ms at a mid phone's speed) | — (no word given: the sphere hides and shows as it always did) |\n| `ctx.faces` | v34.0 (build 173, R170 and R178; the hundred-and-tenth seam): THE EXPRESSION ENGINE"),
])
edit('fixturetest.mjs',[
("/* v33.0 (R109 of episode 5 chapter 5) · A STAGE'S COMING SHOTS, DRAWN UNDER THE CURTAIN (the hundred-and-seventh seam)",
 """/* v35.0 (25 Dec 2026, H-SPEED; R157) · WHO IS NOT IN THE PICTURE NEED NOT BE POSED (the hundred-and-fifteenth seam, `ctx.cullBySphere(..., seen)`): two small things side by side, one whose sphere carries a word and one whose sphere carries none, before the lens, behind it, behind it
   with ?opt=poseSeen:0, and before it again: the word is called once at each drawing the thing stands in the picture of, never behind the lens unless the switch asks for everybody; both are hidden and shown exactly alike; and the drawings are counted, but while the switch asks for everybody */
{ const seen = await p.evaluate(() => {
  const E = window.__enc, T = E.stage.three, cam = E.camera, g = new T.BoxGeometry(0.2, 0.2, 0.2), m = new T.MeshBasicMaterial(), mk = () => { const q = new T.Group(); q.add(new T.Mesh(g, m)); E.scene.add(q); return q; }, a = mk(), b = mk(), V = new T.Vector3(), was = E.opt.poseSeen; let n = 0;
  E.cullBySphere(a, 0, 0, 0, 0.3, () => { n++; }); E.cullBySphere(b, 0, 0, 0, 0.3);
  const ask = (d) => { cam.updateWorldMatrix(true, false); V.set(0, 0, d).applyMatrix4(cam.matrixWorld); for (const q of [a, b]) { q.position.copy(V); q.updateMatrixWorld(true); } n = 0; const t = E.cullTurns(); E.cullInstances(false); return [n, a.children[0].layers.mask, b.children[0].layers.mask, E.cullTurns() - t].join(); };
  try { const L = [ask(-3), ask(3)]; E.opt.poseSeen = false; L.push(ask(3)); E.opt.poseSeen = was; L.push(ask(-3)); return was === true && L.join(' ') === '1,1,1,1 0,0,0,1 1,0,0,0 1,1,1,1' ? true : L.join(' '); }
  finally { E.opt.poseSeen = was; for (const q of [a, b]) E.scene.remove(q); g.dispose(); m.dispose(); E.cullInstances(false); }
}).catch(e => String(e && e.message || e)); K.seenSeam = seen === true; if (!K.seenSeam) console.log('seen seam:', JSON.stringify(seen)); }
/* v33.0 (R109 of episode 5 chapter 5) · A STAGE'S COMING SHOTS, DRAWN UNDER THE CURTAIN (the hundred-and-seventh seam)"""),
])
