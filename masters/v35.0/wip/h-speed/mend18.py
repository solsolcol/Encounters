# mend18.py <folder>/ : the seam's proof in the engine's own test and its row
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('fixturetest.mjs',[("""      && f({ render: {} }) === 160 && f({ render: { far: 0 } }) === 160 && f({ render: { far: 400 } }) === 400 && E.camera.far === 160;
}).catch(() => false);
""","""      && f({ render: {} }) === 160 && f({ render: { far: 0 } }) === 160 && f({ render: { far: 400 } }) === 400 && E.camera.far === 160;
}).catch(() => false);
/* v34.0 (24 Dec 2026, H-SPEED; R157) · WHAT STANDS NEAR IS DRAWN BEFORE WHAT STANDS BEHIND IT (the hundred-and-eleventh seam, `render: { frontFirst }`; tools/patchthree.mjs): absent 0, true 25 m, a number that many metres; the fixture declares none, and its renderer is
   asked for none. Then the library's own list, with five things whose paints were made in this order: a room's shell, a wall far off, a table, a cup, and a body with bones. The body is first always; with the seam the cup, the table, the shell, and the wall, which reaches past
   the limit, last; without it three's order; and with one thing among them painted by its turn (it keeps no depth) the whole drawing keeps three's order. The picture is the same each way, point for point */
{ const front = await p.evaluate(() => {
  const E = window.__enc, f = E.frontFor, fx = window.__CHAPTERS__.chtest, T = E.stage.three, R = E.renderer, was = R.encFront, own = [];
  const said = f(fx) === 0 && f(null) === 0 && f({}) === 0 && f({ render: {} }) === 0 && f({ render: { frontFirst: false } }) === 0 && f({ render: { frontFirst: true } }) === 25 && f({ render: { frontFirst: 60 } }) === 60 && was === 0;
  const S = new T.Scene(), C = new T.PerspectiveCamera(60, 1, 0.1, 400), rt = new T.WebGLRenderTarget(64, 64), px = () => { const a = new Uint8Array(64 * 64 * 4); R.readRenderTargetPixels(rt, 0, 0, 64, 64, a); return a; };
  const add = (name, w, x, y, z, m, K = T.Mesh) => { const g = new T.BoxGeometry(w, w, w), q = new K(g, new T.MeshBasicMaterial(m)); own.push(g, q.material); q.name = name; q.position.set(x, y, z); S.add(q); return q; };
  add('shell', 12, 0, 0, -3, { color: 0x204060, side: T.BackSide }); add('far', 40, 0, 0, -80, { color: 0x806020 }); add('table', 1, 0.3, -0.4, -3, { color: 0x604020 }); add('cup', 0.3, 0.1, 0, -2, { color: 0xe0e0e0 });
  { const b = add('body', 1.2, -0.6, 0, -4, { color: 0xa06050 }, T.SkinnedMesh), n = b.geometry.attributes.position.count, w = new Float32Array(n * 4), bone = new T.Bone(); for (let i = 0; i < n; i++) w[i * 4] = 1; b.geometry.setAttribute('skinIndex', new T.Uint16BufferAttribute(new Uint16Array(n * 4), 4)); b.geometry.setAttribute('skinWeight', new T.BufferAttribute(w, 4)); b.add(bone); S.updateMatrixWorld(true); b.bind(new T.Skeleton([bone])); }
  const wasT = R.getRenderTarget(), ask = (front) => { R.encFront = front; R.setRenderTarget(rt); R.render(S, C); const l = R.renderLists.get(S, 0).opaque.map(q => q.object.name).join(' '); return [l, px()]; }, same = (a, b) => a.every((v, i) => v === b[i]);
  try { const A = ask(0), B = ask(25), odd = add('turn', 0.2, -0.5, 0.5, -2, { color: 0x30c030, depthWrite: false }), D = ask(25); S.remove(odd); const Z = ask(undefined);
    const o = { said, people: A[0] === 'body shell far table cup', near: B[0] === 'body cup table shell far', byTurn: D[0] === 'shell far table cup body turn', back: Z[0] === A[0], picture: same(A[1], B[1]) && same(A[1], Z[1]) && new Set(A[1]).size > 6 }; return Object.values(o).every(v => v === true) ? true : { o, l: [A[0], B[0], D[0], Z[0]] };
  } finally { R.encFront = was; R.setRenderTarget(wasT); rt.dispose(); for (const q of own) q.dispose(); }
}).catch(e => String(e && e.message || e)); K.frontSeam = front === true; if (!K.frontSeam) console.log('front seam:', JSON.stringify(front)); }
""")])
s=open(R+'docs/SEAMS.md',encoding='utf-8').read(); L=s.split('\n'); i=[k for k,l in enumerate(L) if l.startswith('| `render.far` |')]; assert len(i)==1
L.insert(i[0]+1,"| `render.frontFirst` | v34.0 (R157: \"do not cause sudden stutter, pauses or performance drops\"; the hundred-and-eleventh seam): WHAT STANDS NEAR IS DRAWN BEFORE WHAT STANDS BEHIND IT. The library draws solid things in the order their paints were made, the walls first, so a point of the picture is painted 1.4 to 2.3 times over; a phone's card pays for every one. `true`: whatever ends within 25 m of the lens is drawn the nearest first (by the furthest point of its own sphere, the things of one paint together), the rest after it in the old order (far off, two faces a hand apart share one depth and the last drawn is seen: their order is left alone); a number: that many metres. Seven rules were tried over twelve chapters: 1.51 paintings a point before it, 1.19 with it. The same picture to the point wherever no two solid faces share a plane: a chapter that declares it proves it on its own shots (tools/gpu/hsame.mjs; what is left to spare: tools/gpu/q/order.js). A drawing that holds a solid thing painted by its turn (no depth kept or tested) keeps the library's order whole (tools/gpu/q/plain.js names it). PEOPLE FIRST is every chapter's, declared or not: a body with bones is drawn before the rest, and a thing may say its own place (`encFirst`; -3 asks for a picture of its own before the frame is begun). main.js `frontFor`, tools/patchthree.mjs; e5c5 declares it; fixturetest frontSeam | — (the library's own order) |")
open(R+'docs/SEAMS.md','w',encoding='utf-8').write('\n'.join(L)); print('row laid')
