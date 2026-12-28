R='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/'
def one(p,a,b,n=1):
    s=open(R+p,encoding='utf-8').read(); assert s.count(a)==n,(p,a[:120],s.count(a)); open(R+p,'w',encoding='utf-8').write(s.replace(a,b))
M='src/main.js'
one('src/films/over.mjs',"  return { begin, lay, off, tryKey:","  return { begin, lay, off, outside: () => !!(S.D && S.D.shots && S.shot), tryKey:")
one(M,"function lifeLay() {\n  const now = performance.now() / 1000, L = CH.filmLife;\n","""/* (28 Dec 2026, DIR's ask) WHAT HE FEELS IS NOT SEEN FROM OUTSIDE HIM. The cold at the edges of his sight (kit.chill), the glow there (kit.edge) and the picture pressed in (kit.press) are his own senses; asked for in a film that is shot again, they lay over a picture of his face as well, and over one from high above him. In such a film, on any picture that is not his own eyes, they are not
   drawn, and are there again with the next that is: their own numbers go on underneath, untouched. Written as the lens is laid, in the very frame of the cut. A film with no shots of its own never comes here with anything but `false` */
let lifeOut = false;
function lifeOutSet(on) { if (on === lifeOut) return; lifeOut = on; for (const id of ['chillBlur', 'chillTint', 'edgeGlow']) { const e = document.getElementById(id); if (e) e.style.visibility = on ? 'hidden' : ''; } }
function lifeLay() { const r = lifeLaid(); lifeOutSet(!!r && state === 'cine' && LIFE.outside()); return r; }
function lifeLaid() {
  const now = performance.now() / 1000, L = CH.filmLife;
""")
one(M,"function pressLive() { return CHILL_LIVE(state) || (press.cine && state === 'cine'); }","function pressLive() { return CHILL_LIVE(state) || (press.cine && state === 'cine' && !lifeOut); }")
one(M,"function focusOff() { focus.on = false;","function focusOff() { focus.on = false;")
F='fixturetest.mjs'; s=open(R+F,encoding='utf-8').read(); i=s.index("  R.focusFront = !ft.bad"); j=s.index("\n",i)
s=s[:j+1]+"""  /* (28 Dec 2026) WHAT HE FEELS IS NOT SEEN FROM OUTSIDE HIM. The cold, the glow at the edges and the pressing-in, all asked for in this film: there while the film has no shots of its own; gone in a picture taken of the room, on the very frame; there again in his own eyes; their own numbers the same all through; and let go, all as it was */
  const ou = await p.evaluate(async () => { const E = window.__enc, K = E.kit, frs = (n) => window.__clk.frames(n), ids = ['chillBlur', 'chillTint', 'edgeGlow'], read = () => ({ shown: ids.map(id => { const e = document.getElementById(id); return !e.classList.contains('hide') && e.style.visibility !== 'hidden'; }), press: E.press().live, k: [E.press().k, E.stakes().edge.k] });
    window.__clk.hold(); K.chill(0.8, { secs: 0, cine: true }); K.press(0.8, { secs: 0, cine: true }); K.edge({ color: '255,40,30', k: 1, secs: 0.01, cine: true }); window.__clk.step(40); await frs(6); window.__clk.hold(); await frs(2);
    const C = E.chapter, had = C.filmLife, out = {}; try { out.none = read(); for (const [n, shots] of [['room', [{ t: 0, wide: [1.2, 1.5, 1.2], at: [0, 1, 0] }]], ['eyes', [{ t: 0, eyes: true }]], ['again', [{ t: 0, wide: [1.2, 1.5, 1.2], at: [0, 1, 0] }]]]) { C.filmLife = { '*': { shots } }; E.lifeAgain(); await frs(1); out[n] = read(); } } finally { if (had === undefined) delete C.filmLife; else C.filmLife = had; E.lifeAgain(); }
    await frs(2); out.after = read(); K.chill(0, { secs: 0, cine: false }); K.press(0, { secs: 0, cine: false }); K.edge(null); window.__clk.step(40); await frs(30); await window.__clk.go(); out.gone = read(); return out; }).catch((e) => ({ bad: String((e && e.message) || e).slice(0, 400) }));
  { const all = (o, v) => !!o && o.shown.every(x => x === v) && o.press === v; R.feltInside = !ou.bad && all(ou.none, true) && all(ou.room, false) && all(ou.eyes, true) && all(ou.again, false) && ou.room.k.every((k, i) => Math.abs(k - ou.none.k[i]) < 0.02) && ou.after.press === true && ou.gone.shown.every(x => !x); if (!R.feltInside) console.log('feltInside', JSON.stringify(ou)); }
"""+s[j+1:]; open(R+F,'w',encoding='utf-8').write(s)
print('laid')
