# mend41.py <folder>/ : hidden things at rest: its row (docs/SEAMS.md) and its proof (fixturetest.mjs)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('docs/SEAMS.md',[
("| `filmLife` (and a stage's",
 "| `render.restHidden` | v35.0 (R157, R239: what a frame costs a phone in the older chapters; the hundred-and-sixteenth seam): WHAT IS HIDDEN IS NOT GONE THROUGH. Before every drawing the engine looks at the place of every thing in the scene, shown or not, and that is a fifth to a third of what a frame costs the page; of an older chapter's things 12 to 81 in a hundred are hidden (other scenes' people and their bones, a film's own set). `true`: while a film or play runs they are left alone, and each is gone through again in the very drawing it is shown in, even where a lens shows it only as it draws (tools/patchthree.mjs). Whoever asks where a hidden thing stands is still told rightly: by its own functions, by a box laid round it, by a ray sent at it (what stands for a tap is often hidden), and a shown body whose bones hang in a hidden one has them. Only a hidden thing's `matrixWorld` read straight, without asking for it first, is as old as its last walk: a chapter that declares it proves with the net that nobody lives by one (`TRUTH=<a folder> node tools/net/net.mjs check <key>` also holds every shown thing's place to its own numbers, at every drawing). All twenty-four older chapters were stepped so on 25 Dec 2026: 0 of 528 million places wrong. `false`: never, whatever is asked of all. `?opt=restHidden:0` goes through everything, `?opt=restAll:1` asks it of every chapter that has not said `false` | — (everything is gone through, as ever) |\n| `filmLife` (and a stage's"),
])
edit('fixturetest.mjs',[
("/* v33.0 (R109 of episode 5 chapter 5) · A STAGE'S COMING SHOTS, DRAWN UNDER THE CURTAIN (the hundred-and-seventh seam)",
 """/* v35.0 (25 Dec 2026, H-SPEED; R157, R239) · WHAT IS HIDDEN IS NOT GONE THROUGH (the hundred-and-sixteenth seam, `render: { restHidden }`): the fixture declares none, and a hidden thing's place is worked out in every frame as ever. Asked for (?opt=restAll:1): a thing moved inside a hidden one is left
   where it was by the frame's own walk, and told rightly when asked by its own function, by a box round it, by a ray, by a walk of its own, and as the bone of a skin that is shown; shown again it stands where it was moved to, and so it does where the drawing itself shows it, after the frame's walk (as the finale's mirrors do); and with the word gone every hidden thing is gone through again */
{ const rest = await p.evaluate(async () => {
  const E = window.__enc, T = E.stage.three, S = E.scene, O = E.opt, was = O.restAll, own = [], X = (o) => o.matrixWorld.elements[12], raf = () => new Promise(r => requestAnimationFrame(r)), drawn = async (n) => { const f = E.renderer.info.render.frame + n, t = performance.now(); while (E.renderer.info.render.frame < f && performance.now() - t < 30000) await raf(); };
  const o = { said: E.restFor(window.__CHAPTERS__.chtest) === null && E.restFor(null) === null && E.restFor({ render: {} }) === null && E.restFor({ render: { restHidden: true } }) === true && E.restFor({ render: { restHidden: false } }) === false && E.resting() === false };
  const out = new T.Group(), hid = new T.Group(), at = new T.Group(), g = new T.BoxGeometry(0.2, 0.2, 0.2), q = new T.MeshBasicMaterial(), m = new T.Mesh(g, q), bone = new T.Bone(); own.push(g, q); at.add(m, bone); hid.add(at); out.add(hid); out.position.y = -50; S.add(out);
  const sg = new T.BoxGeometry(0.1, 0.1, 0.1), n = sg.attributes.position.count, w = new Float32Array(n * 4); for (let i = 0; i < n; i++) w[i * 4] = 1; sg.setAttribute('skinIndex', new T.Uint16BufferAttribute(new Uint16Array(n * 4), 4)); sg.setAttribute('skinWeight', new T.BufferAttribute(w, 4)); own.push(sg); const sk = new T.Skeleton([bone], [new T.Matrix4()]);
  try { hid.visible = false; at.position.x = 1; await drawn(6); o.asEver = X(m) === 1;
    O.restAll = true; await drawn(6); o.rests = E.resting() === true; at.position.x = 2; await drawn(6); o.left = X(m) === 1;
    o.function = m.getWorldPosition(new T.Vector3()).x === 2; at.position.x = 3; o.box = Math.abs(new T.Box3().setFromObject(m).min.x - 2.9) < 1e-6;
    at.position.x = 4; o.ray = new T.Raycaster(new T.Vector3(4, -49, 0), new T.Vector3(0, -1, 0)).intersectObject(out, true).length > 0; at.position.x = 5; m.updateMatrixWorld(); o.walk = X(m) === 5;
    at.position.x = 6; sk.update(); o.bone = X(bone) === 6; at.position.x = 7; hid.visible = true; await drawn(6); o.shown = X(m) === 7;
    hid.visible = false; await drawn(6); at.position.x = 9; m.frustumCulled = false; let during = null; const sb = S.onBeforeRender; m.onBeforeRender = () => { if (during === null) during = X(m); }; S.onBeforeRender = function (...a) { hid.visible = true; return sb.apply(this, a); };      // (shown by the drawing itself, when the frame's walk is over)
    try { await drawn(6); } finally { S.onBeforeRender = sb; delete m.onBeforeRender; } o.drawn = during === 9;
    hid.visible = false; O.restAll = was; await drawn(6); at.position.x = 8; await drawn(6); o.again = E.resting() === false && X(m) === 8; return Object.values(o).every(v => v === true) ? true : o; }
  finally { O.restAll = was; S.remove(out); sk.dispose(); for (const d of own) d.dispose(); }
}).catch(e => String(e && e.message || e)); K.restSeam = rest === true; if (!K.restSeam) console.log('rest seam:', JSON.stringify(rest)); }
/* v33.0 (R109 of episode 5 chapter 5) · A STAGE'S COMING SHOTS, DRAWN UNDER THE CURTAIN (the hundred-and-seventh seam)"""),
])
