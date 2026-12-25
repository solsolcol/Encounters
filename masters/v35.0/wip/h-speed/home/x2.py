import os,shutil
X='/root/h-speed/x2/'; shutil.rmtree(X,ignore_errors=True); shutil.copytree('/root/h-speed/x1',X); os.makedirs(X+'src/faces',exist_ok=True); os.makedirs(X+'assets',exist_ok=True)
shutil.copy('/root/h-speed/n190/enc/src/faces/head.mjs',X+'src/faces/head.mjs'); shutil.copy('/root/h-speed/cuts/w55cuts.glb',X+'assets/w55cuts.glb')
def edit(p,pairs):
    s=open(X+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:100],s.count(a)); s=s.replace(a,b)
    open(X+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('src/faces/head.mjs',[
("mesh.morphTargetInfluences = undefined; mesh.morphTargetDictionary = undefined; return { mesh, n, P0, at, mv, pr, dz: new Float32Array(n), last: new Float64Array(H.n).fill(NaN) };\n",
 "mesh.morphTargetInfluences = undefined; mesh.morphTargetDictionary = undefined;\n  /* (24 Dec 2026, H-SPEED: 80,000 sums a frame for two people, half of them for a mouth nobody saw.) WORKED OUT WHEN ITS POINTS ARE ASKED FOR, and three asks only for what stands in the picture it is drawing, a mirror's or the screen's; so does whoever reads them otherwise (the motion check) */\n  const Z = { mesh, n, P0, at, mv, pr, dz: new Float32Array(n), last: new Float64Array(H.n).fill(NaN), raw: at.array, due: false }; Object.defineProperty(at, 'array', { get: () => { if (Z.due) hdMouthLay(Z); return Z.raw; }, set: (a) => { Z.raw = a; } }); return Z;\n"),
("export function hdMouthSet(Z, H) {\n  const w = H.w, L = Z.last; let same = true; for (let i = 0; i < H.n; i++) if (w[i] !== L[i]) { same = false; L[i] = w[i]; } if (same) return; const a = Z.at.array, dz = Z.dz; a.set(Z.P0); dz.fill(0);\n",
 "export function hdMouthSet(Z, H) {\n  const w = H.w, L = Z.last; let same = true; for (let i = 0; i < H.n; i++) if (w[i] !== L[i]) { same = false; L[i] = w[i]; } if (same) return; Z.due = true; Z.at.needsUpdate = true;\n}\nfunction hdMouthLay(Z) {\n  Z.due = false; const w = Z.last, a = Z.raw, dz = Z.dz; a.set(Z.P0); dz.fill(0);\n"),
("  for (let i = 0; i < Z.n; i++) a[i * 3 + 2] += dz[i]; Z.at.needsUpdate = true;\n}\n","  for (let i = 0; i < Z.n; i++) a[i * 3 + 2] += dz[i];\n}\n"),
])
edit('src/chapters/e5/e5c5.js',[
("    for (const L of Object.values(RLPLACE)) for (const p of L) rlLoad(p);      // (the hotel's real light, every place: with the chapter's other files, under the curtain)\n",
 "    for (const L of Object.values(RLPLACE)) for (const p of L) rlLoad(p);      // (the hotel's real light, every place: with the chapter's other files, under the curtain)\n    const restful = new WeakSet(), rests = (g) => { if (!g || restful.has(g)) return; restful.add(g); const go = g.updateMatrixWorld; g.updateMatrixWorld = function (f) { if (!f && !this.visible) { const s = getState(); if (s === 'cine' || s === 'play') return; } go.call(this, f); }; };\n    for (const g of [g9, g12, gL, gLin]) rests(g);\n"),
("      if (at !== pocketW || !own.visible) { pocketW = at; gL.visible = at === 'L'; g12.visible = at === '12'; g9.visible = at === '9'; }\n      /* (R125) the street itself",
 "      if (at !== pocketW || !own.visible) { pocketW = at; gL.visible = at === 'L'; g12.visible = at === '12'; g9.visible = at === '9'; own.updateMatrixWorld(); }\n      for (const P of people) if (P.group) rests(P.group);\n      /* (R125) the street itself"),
("if (gLin.visible !== sn) gLin.visible = sn; if (!MIR.busy) wetTick(_camW);","if (gLin.visible !== sn) { gLin.visible = sn; if (sn) gLin.updateMatrixWorld(); } if (!MIR.busy) wetTick(_camW);"),
])
