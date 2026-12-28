# edits.py : read by lay.py. Each: the old words (found exactly once) and the new
FILES = []

# WHO IS NOT IN THE PICTURE IS NOT POSED (the engine's word, and episode 4 chapter 3's crowd)
edit('src/main.js',[
("function cullBySphere(root, cx, cy, cz, radius) {\n",
"""/* v34.0 (24 Dec 2026, H-SPEED) `seen`: called for this root on every drawing it stands in the picture of, after everything that moves has moved and before anything is drawn (cullSpheres: the lens is the one the drawing will be made from). Who poses a body there instead of in his own tick poses it only while
   somebody can see it, and never a drawing late: `kit`'s own first user is episode 4 chapter 3's crowd, two dozen mixers for people behind the lens (`?opt=poseSeen:0` asks for every root, seen or not) */
function cullBySphere(root, cx, cy, cz, radius, seen) {
"""),
("masks: meshes.map(m => m.layers.mask), out: false,\n","masks: meshes.map(m => m.layers.mask), out: false, seen: typeof seen === 'function' ? seen : null,\n"),
("    if (inside) { if (u.out) sphereCullShow(root); }\n","    if (u.seen !== null && (inside || !OPT.poseSeen)) u.seen();\n    if (inside) { if (u.out) sphereCullShow(root); }\n"),
("const OPT = { ","const OPT = { poseSeen: true, "),
])
edit('masters/v26.0/parts/c_cast.js',[
("        if (P.rise) personSettle(P);\n        armsBack(P);\n        P.mixer.update(wdt * P.rate);\n",
"""        if (P.rise) personSettle(P);
        /* (v34.0, 24 Dec 2026, H-SPEED) A CROWD'S DRIVER IS POSED ONLY FOR SOMEBODY IN THE PICTURE. Its clock, its takes' weights and its place in a bow go on as ever; the bones themselves, the dearest thing in this chapter's frame (two dozen bodies, a tenth of a millisecond each on a fast machine), wait until the
           engine finds one of its members in the picture of the drawing about to be made (memberSkin: cullBySphere's `seen`), and are then laid for that very moment, with all the time that has gone by since the last. Nobody else reads a driver's bones: it stands at the world's origin and is never drawn */
        if (P.lazy) { P.owed += wdt; continue; }
        poseNow(P, wdt);
      }
    }
    function poseOwed(P) { if (!(P.owed > 0) || !P.ready || P.filmT != null) return; const w = P.owed; P.owed = 0; poseNow(P, w); }
    /* a body laid for this moment, `wdt` seconds after it was last */
    function poseNow(P, wdt) {
        armsBack(P);
        P.mixer.update(wdt * P.rate);
"""),
("        if (!P.htLate) handsTrue(P);\n      }\n    }\n","        if (!P.htLate) handsTrue(P);\n    }\n"),
("      if (ctx.cullBySphere) ctx.cullBySphere(M0.group, 0, 0.75, 0, 1.6);         // a sitter or a stander, and room for a bow\n",
 "      if (ctx.cullBySphere) { ctx.cullBySphere(M0.group, 0, 0.75, 0, 1.6, () => poseOwed(M0.D)); M0.D.lazy = !!M0.D.o.lazy; M0.D.owed = M0.D.owed || 0; }         // a sitter or a stander, and room for a bow\n"),
])
edit('masters/v26.0/parts/c_crowd.js',[
("shoulders: KNEEL_SH, phase: (0.07 +","shoulders: KNEEL_SH, lazy: true, phase: (0.07 +"),
("shoulders: KNEEL_SH, phase: (0.55 +","shoulders: KNEEL_SH, lazy: true, phase: (0.55 +"),
("{ take: 'Idle_3', centre: true, phase: 0.13 *","{ take: 'Idle_3', centre: true, lazy: true, phase: 0.13 *"),
])

# what is owed is paid before a take, a span or a film changes what the time would be added to
edit('masters/v26.0/parts/c_cast.js',[
("      if (!P.acts[name]) { console.warn(P.key + ' has no take ' + name); return false; }\n      if (restart || P.cur !== name) {",
 "      if (!P.acts[name]) { console.warn(P.key + ' has no take ' + name); return false; }\n      if (P.owed > 0) poseOwed(P);                                              // (time still owed to a crowd's driver belongs to the takes as they were: poseOwed)\n      if (restart || P.cur !== name) {"),
("      if (!P || !P.ready) return;\n      if (!P.acts[name]) { noTake(P, name); return; }\n      if (name2 && !P.acts[name2]) noTake(P, name2);",
 "      if (!P || !P.ready) return;\n      if (!P.acts[name]) { noTake(P, name); return; }\n      if (P.owed > 0) poseOwed(P);\n      if (name2 && !P.acts[name2]) noTake(P, name2);"),
])

# a crowd's driver, of which nobody reads a bone before it is drawn, has only the arm being laid worked out on the way; who is hidden, and a driver not posed again, is not walked
edit('masters/v26.0/parts/c_cast.js',[
# --- who is not walked
("P.group.visible = false; (o.parent || world).add(P.group);\n      people.push(P);\n",
 "P.group.visible = false; (o.parent || world).add(P.group);\n      people.push(P); restsUnseen(P);\n"),
("    function mkPerson(key, x, z, ry, o = {}) {\n",
 """    /* (v34.0, 24 Dec 2026, H-SPEED) WHO IS PUT AWAY IS NOT WALKED. The place of every bone in the scene is gone through on every drawing, shown or not: of this chapter's 4,650 things 2,300 are bones of people who are put away, and 1,700 a crowd's drivers'. In a film and in play a hidden person's are left alone until he is
       shown again or somebody asks for one (the engine knows by itself which places have grown old), and a driver's until it has been posed again */
    function restsUnseen(P) { const g = P.group, go = g.updateMatrixWorld; P.posed = true;
      g.updateMatrixWorld = function (all) { if (!all && (P.driver ? P.lazy && !P.posed : !this.visible)) { const st = getState(); if (st === 'play' || st === 'cine') return; } P.posed = false; go.call(this, all); }; }
    function mkPerson(key, x, z, ry, o = {}) {
"""),
("    function poseNow(P, wdt) {\n        armsBack(P);\n","    function poseNow(P, wdt) {\n        P.posed = true; armsBack(P);\n"),
("P.cur = name; P.filmT = t; armsBack(P); personSettle(P); P.mixer.update(0);\n","P.cur = name; P.filmT = t; P.posed = true; armsBack(P); personSettle(P); P.mixer.update(0);\n"),
# --- a driver's arms, and nothing else of it, worked out as they are laid
("b.quaternion.copy(M[j]).slerp(_hdQ, kk); });\n      H.bones[0].updateWorldMatrix(false, true);\n","b.quaternion.copy(M[j]).slerp(_hdQ, kk); });\n      if (!P.driver) H.bones[0].updateWorldMatrix(false, true);\n"),
("        R.up.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(R.sup);\n        R.cl.updateWorldMatrix(false, true);\n",
 "        R.up.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(R.sup);\n        if (!P.driver) R.cl.updateWorldMatrix(false, true);\n"),
("    const armBad = new Set();\n    function armHinge(a, target, pdir) {\n",
 """    const armBad = new Set();
    /* (v34.0, H-SPEED: NOBODY READS A BONE OF A CROWD'S DRIVER BEFORE IT IS DRAWN. So while its arms are laid (`lean`) only the bones from its body to the hand are worked out, once each: 25 places an arm where the whole body, the arm and its fifteen finger bones were gone through ten times over, 250. The numbers are the same to the last bit) */
    let lean = false; const _wqV = new THREE.Vector3(), _wqS = new THREE.Vector3(), worldQuat = (b, q) => { if (lean) { b.matrixWorld.decompose(_wqV, q, _wqS); return q; } return b.getWorldQuaternion(q); };
    function armDown(a, from) { if (!a.path) { a.path = []; for (let b = a.hand; b; b = b.parent) { a.path.unshift(b); if (b === a.up) break; } } let on = false; for (const b of a.path) { on = on || b === from; if (on) b.updateWorldMatrix(b === a.up && from === a.up && !a.upSet, false); } }
    function armHinge(a, target, pdir) {
"""),
("      a.up.updateWorldMatrix(true, true);\n      a.up.getWorldPosition(_ahS); a.fore.getWorldPosition(_ahE); a.hand.getWorldPosition(_ahW);\n      const la = _ahS.distanceTo(_ahE), lb = _ahE.distanceTo(_ahW);\n",
 "      if (lean) { a.upSet = false; armDown(a, a.up); _ahS.setFromMatrixPosition(a.up.matrixWorld); _ahE.setFromMatrixPosition(a.fore.matrixWorld); _ahW.setFromMatrixPosition(a.hand.matrixWorld); }\n      else { a.up.updateWorldMatrix(true, true); a.up.getWorldPosition(_ahS); a.fore.getWorldPosition(_ahE); a.hand.getWorldPosition(_ahW); }\n      const la = _ahS.distanceTo(_ahE), lb = _ahE.distanceTo(_ahW);\n"),
("_ahQ.setFromRotationMatrix(_ahM); a.up.parent.getWorldQuaternion(_ahQp); a.up.quaternion.copy(_ahQ.premultiply(_ahQp.invert()));\n      a.up.updateWorldMatrix(false, true);\n",
 "_ahQ.setFromRotationMatrix(_ahM); worldQuat(a.up.parent, _ahQp); a.up.quaternion.copy(_ahQ.premultiply(_ahQp.invert()));\n      if (!lean) a.up.updateWorldMatrix(false, true);\n"),
(".multiply(G.rest);\n      a.fore.updateWorldMatrix(false, true);\n    }\n",".multiply(G.rest);\n      if (lean) { a.upSet = true; armDown(a, a.up); } else a.fore.updateWorldMatrix(false, true);\n    }\n"),
("      if (!(share > 0.001)) return;\n      P.group.updateWorldMatrix(true, true); P.group.getWorldQuaternion(_rhQ);\n      for (const sd in RH.R) { const a = A[sd], r = RH.R[sd];\n",
 "      if (!(share > 0.001)) return;\n      lean = P.driver; if (lean) for (const sd in RH.R) if (!A[sd].hinge) lean = false;\n      if (!lean) P.group.updateWorldMatrix(true, true); P.group.getWorldQuaternion(_rhQ);\n      for (const sd in RH.R) { const a = A[sd], r = RH.R[sd];\n"),
("_hm.multiply(_hm2); _hq.setFromRotationMatrix(_hm);\n        a.hand.parent.getWorldQuaternion(_hq2); a.hand.quaternion.copy(_hq2.invert().multiply(_hq)); a.hand.updateWorldMatrix(false, true);\n        if (r.fing.length) {",
 "_hm.multiply(_hm2); _hq.setFromRotationMatrix(_hm);\n        worldQuat(a.hand.parent, _hq2); a.hand.quaternion.copy(_hq2.invert().multiply(_hq)); if (!lean) a.hand.updateWorldMatrix(false, true);\n        if (r.fing.length) {"),
("F.b.quaternion.copy(F.q).slerp(_rhT, share); }\n          a.up.updateWorldMatrix(false, true); }\n","F.b.quaternion.copy(F.q).slerp(_rhT, share); }\n          if (!lean) a.up.updateWorldMatrix(false, true); }\n"),
("          for (const F of r.fol) { if (!F.on) { F.q.copy(F.b.quaternion); F.on = true; } F.b.quaternion.copy(F.q).premultiply(_rhT); } } }\n    }\n",
 "          for (const F of r.fol) { if (!F.on) { F.q.copy(F.b.quaternion); F.on = true; } F.b.quaternion.copy(F.q).premultiply(_rhT); } } }\n      lean = false;\n    }\n"),
])

# where nothing is drawn (the net and the motion check step the game without a picture) a crowd's driver is posed in its own tick, as ever
edit('src/main.js',[
("function cullSpheres(cam, shadowFrame, frustum) {\n","let sphereTurn = 0; const cullTurns = () => (OPT.poseSeen ? sphereTurn : -1);      // how many drawings have asked who stands in them (a chapter that waits for `seen` sees by it whether anything is being drawn at all; with ?opt=poseSeen:0 it stands still, and everybody is posed in his own tick as ever)\nfunction cullSpheres(cam, shadowFrame, frustum) {\n  sphereTurn++;\n"),
("  cullBySphere,\n  loadFail, ","  cullBySphere, cullTurns,\n  loadFail, "),
])
edit('masters/v26.0/parts/c_cast.js',[
("    function peopleTick(wdt, live) {\n      for (const P of people) {\n",
 "    let turnsSeen = -1;\n    function peopleTick(wdt, live) {\n      const turns = ctx.cullTurns ? ctx.cullTurns() : -1, drawn = turns !== turnsSeen; turnsSeen = turns;      // (has anything been drawn since the last tick)\n      for (const P of people) {\n"),
("        if (P.lazy) { P.owed += wdt; continue; }\n        poseNow(P, wdt);\n",
 "        if (P.lazy && drawn) { P.owed += wdt; continue; }                      // (where nothing is drawn, as when the net or the motion check steps the game without a picture, nobody would ask for it: it is posed here, as ever)\n        const w = P.owed > 0 ? P.owed + wdt : wdt; P.owed = 0; poseNow(P, w);\n"),
])

# the net and the motion check read every body, in the picture or not: there everybody is posed
edit('tools/net/step.mjs',[
("if (E.setMuted) E.setMuted(false); if (E.sndAsked) E.sndAsked(true);\n","if (E.setMuted) E.setMuted(false); if (E.sndAsked) E.sndAsked(true);\nif (E.opt) E.opt.poseSeen = false;      // (episode 4 chapter 3's crowd is posed only while it stands in the picture; here every body is read, in the picture or not: main.js cullBySphere)\n"),
])
edit('tools/filmcheck/filmcheck.mjs',[
("await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); document.getElementById('startBtn').click(); });\n",
 "await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); if (E.opt) E.opt.poseSeen = false; document.getElementById('startBtn').click(); });       // (poseSeen: a crowd posed only while it is in the picture is posed whole here, where every body is read)\n"),
])

# the engine's new word has its row and its proof (docs/SEAMS.md, fixturetest.mjs)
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

# a driver set down again when its take changes is gone through again too
edit('masters/v26.0/parts/c_cast.js',[
("      if (!P.model) return; let ox = 0, oz = 0, oy = 0, rk = 0;\n","      if (!P.model) return; P.posed = true; let ox = 0, oz = 0, oy = 0, rk = 0;       // (posed: it is moved here, so it is gone through again: restsUnseen)\n"),
])

# a step of no length is posed as it always was
edit('masters/v26.0/parts/c_cast.js',[
("        if (P.lazy && drawn) { P.owed += wdt; continue; }                      // (where nothing is drawn, as when the net or the motion check steps the game without a picture, nobody would ask for it: it is posed here, as ever)\n",
 "        if (P.lazy && drawn && wdt > 0) { P.owed += wdt; continue; }           // (where nothing is drawn, as when the net or the motion check steps the game without a picture, nobody would ask for it: it is posed here, as ever; and so is a step of no length, which only a test makes: a head's calming, headDampLay, is laid once more in each)\n"),
])
