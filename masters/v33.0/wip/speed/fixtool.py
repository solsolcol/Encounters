p='/home/user/Encounters/tools/cutlists.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
# a skinned body's scale from its own largest piece, never each piece's own height
rep("for (const S of spec) { const d = await io.read(S.file), rep = [];\n",
"""for (const S of spec) { const d = await io.read(S.file), rep = [];
  let big = 0, tallIn = 1; if (S.tall) for (const n of d.getRoot().listNodes()) { const m = n.getMesh(); if (!m) continue; for (const q of m.listPrimitives()) { const a = q.getAttribute('POSITION'), c = q.getIndices(); if (!c || c.getCount() <= big) continue; big = c.getCount(); let lo = 1e9, hi = -1e9; const v = [0, 0, 0]; for (let i = 0; i < a.getCount(); i++) { a.getElement(i, v); for (const t of [v[1]]) { if (t < lo) lo = t; if (t > hi) hi = t; } } tallIn = hi - lo; } }
""")
rep("const toM = S.tall ? S.tall / (S.span || (y1 - y0)) : 0;","const toM = S.tall ? S.tall / tallIn : 0;")
# each list in an order that packs small and draws quick: the same triangles, the model's own vertex numbers
rep("prev = n; total += n;\n","""prev = n; total += n;
      { const [remap] = MeshoptEncoder.reorderMesh(idx, true, true), back = new Map(); for (let i = 0; i < remap.length; i++) if (remap[i] !== 0xffffffff) back.set(remap[i], i); for (let i = 0; i < idx.length; i++) idx[i] = back.get(idx[i]); }
""")
open(p,'w',encoding='utf-8').write(s); print('tool fixed')
