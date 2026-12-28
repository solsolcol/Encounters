P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/edits/'
def ed(f,L):
    s=open(P+f,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    open(P+f,'w',encoding='utf-8').write(s)
ed('e4c4-light.py',[
("sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\\\nvarying vec3 vFamW;","sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\\\\nvarying vec3 vFamW;"),
("uniform vec2 uFamY;')\n          .replace('#include <lights_fragment_maps>', ","uniform vec2 uFamY;'),\n          '#include <lights_fragment_maps>', "),
])
ed('e4c4-walls.py',[
("sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\\\nvarying vec3 vRooW;","sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\\\\nvarying vec3 vRooW;"),
("uniform vec4 uRoB;')\n          .replace('#include <lights_fragment_maps>', ","uniform vec4 uRoB;'),\n          '#include <lights_fragment_maps>', "),
])
ed('e4c5-room.py',[
("sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\\\nvarying vec3 vColW;').replace('#include <lights_fragment_end>', ","sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\\\\nvarying vec3 vColW;'), '#include <lights_fragment_end>', "),
# (4) the pieces' shade, and the case's, once everything has been put where this picture has it
("(Y, \"        if (X.things) X.things(t, E, me);\\n\", \"        if (X.things) X.things(t, E, me);\\n        PIECES5.shade.frame(!gathered);\\n\"),\n",
 "(Y, \"        if (tc >= 0) caseAt5(RITE_AT.bag[0] - 0.36, RITE_AT.bag[1] - 0.04, 0.3);\\n\", \"        if (tc >= 0) caseAt5(RITE_AT.bag[0] - 0.36, RITE_AT.bag[1] - 0.04, 0.3);\\n        PIECES5.shade.frame(!gathered);      // (once this picture's case stands where the last shot has it)\\n\"),\n(Y, \"        PIECES5.set(true); threeAt5(0); if (casePos0.x !== null) caseAt5(casePos0.x, casePos0.z, casePos0.ry); }\", \"        PIECES5.set(true); threeAt5(0); if (casePos0.x !== null) caseAt5(casePos0.x, casePos0.z, casePos0.ry); PIECES5.shade.frame(true); }\"),\n"),
])
# (3) the room's shade painted a column and a row at a time
s=open(P+'e4c5-room.py',encoding='utf-8').read()
i=s.index("      /* (`f` gives how dark at a place of the wall, 0 to 1;"); j=s.index("      const lay = (w, h, col, f, a, b, c, d, add) => { const [cv, x] = canvas(w, h), I = x.createImageData(w, h), D = I.data;"); k=s.index("        x.putImageData(I, 0, 0); const m = new THREE.MeshBasicMaterial({ map: tex(done(THREE, cv, false)), transparent: true, depthWrite: false, side: THREE.DoubleSide",j)
s=s[:i]+"""      /* (`cols` and `rows` give what a place of the wall takes from how far along it is and from how high it is, once a column and once a row; `f` puts the two together, 0 to 1 how dark; laid as a picture of a shade's own colour, its last step broken up by chance so that no band is seen on a white wall. Asked dot by dot it was
         half a second of the wait before the chapter begins) */
      const lay = (w, h, col, cols, rows, f, a, b, c, d, add) => { const [cv, x] = canvas(w, h), I = x.createImageData(w, h), D = I.data, CO = Array.from({ length: w }, (_, i) => cols((i + 0.5) / w)), RO = Array.from({ length: h }, (_, j) => rows(1 - (j + 0.5) / h));
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const n = (j * w + i) * 4, k = f(CO[i], RO[j]); D[n] = col[0]; D[n + 1] = col[1]; D[n + 2] = col[2]; D[n + 3] = Math.max(0, Math.min(255, k * 255 + r() - 0.5)); }
"""+s[k:]
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:160]); s=s.replace(a,b)
rep("lay(256, 144, SH, (u, v) => { const z = R.z0 + u * L, y = v * H; return 0.13 + 0.20 * ex(z - R.z0, 0.5) + 0.20 * ex(R.z1 - z, 0.5) + up(y) + 0.10 * (1 - g2(z - at[2], 1.7)); },",
    "lay(256, 144, SH, (u) => { const z = R.z0 + u * L; return 0.13 + 0.20 * ex(z - R.z0, 0.5) + 0.20 * ex(R.z1 - z, 0.5) + 0.10 * (1 - g2(z - at[2], 1.7)); }, (v) => up(v * H), sum,")
rep("const side = (x, y) => 0.10 + 0.24 * (R.x1 - x) / X + 0.12 * ex(x - R.x0, 0.5) + 0.10 * ex(R.x1 - x, 0.35) + up(y);","const side = (x) => 0.10 + 0.24 * (R.x1 - x) / X + 0.12 * ex(x - R.x0, 0.5) + 0.10 * ex(R.x1 - x, 0.35);")
rep("lay(256, 144, SH, (u, v) => { const x = R.x1 - u * X, y = v * H, dx = Math.abs(x - R.cx) - 0.46; const px = x - (R.cx - 0.52), py = y - 0.86; return side(x, y) + 0.24 * (dx < 0 ? 1 : ex(dx, 0.07)) * (y < 1.56 ? ex(1.56 - y, 0.16) : 0) + 0.15 * g2(Math.hypot(px / 0.42, Math.max(0, Math.abs(py) - 0.22) / 0.42), 1.0); },",
    "lay(256, 144, SH, (u) => { const x = R.x1 - u * X, dx = Math.abs(x - R.cx) - 0.46; return [side(x), dx < 0 ? 1 : ex(dx, 0.07), g2(x - (R.cx - 0.52), 0.42)]; }, (v) => { const y = v * H; return [up(y), y < 1.56 ? ex(1.56 - y, 0.16) : 0, g2(Math.max(0, Math.abs(y - 0.86) - 0.22), 0.42)]; }, (a, b) => a[0] + b[0] + 0.24 * a[1] * b[1] + 0.15 * a[2] * b[2],")
rep("lay(256, 144, SH, (u, v) => side(R.x0 + u * X, v * H),","lay(256, 144, SH, (u) => side(R.x0 + u * X), (v) => up(v * H), sum,")
rep("lay(256, 144, SH, (u, v) => { const z = R.z1 - u * L, y = v * H; return z > 238.94 && z < 241.06 && y > 0.86 && y < 2.18 ? 0 : 0.26 + 0.14 * ex(z - R.z0, 0.5) + 0.14 * ex(R.z1 - z, 0.5) + up(y); },",
    "lay(256, 144, SH, (u) => { const z = R.z1 - u * L; return [0.26 + 0.14 * ex(z - R.z0, 0.5) + 0.14 * ex(R.z1 - z, 0.5), z > 238.94 && z < 241.06]; }, (v) => { const y = v * H; return [up(y), y > 0.86 && y < 2.18]; }, (a, b) => a[1] && b[1] ? 0 : a[0] + b[0],")
rep("lay(160, 200, SH, (u, v) => { const x = R.x0 + u * X, z = R.z0 + v * L; return 0.07 + 0.17 * (R.x1 - x) / X + 0.12 * (ex(x - R.x0, 0.4) + ex(R.x1 - x, 0.3) + ex(z - R.z0, 0.4) + ex(R.z1 - z, 0.4)); },",
    "lay(160, 200, SH, (u) => { const x = R.x0 + u * X; return 0.07 + 0.17 * (R.x1 - x) / X + 0.12 * (ex(x - R.x0, 0.4) + ex(R.x1 - x, 0.3)); }, (v) => { const z = R.z0 + v * L; return 0.12 * (ex(z - R.z0, 0.4) + ex(R.z1 - z, 0.4)); }, sum,")
i=s.index("      const under = (x, z, cx, cz, hx, hz, s) =>"); j=s.index(" [R.x0, 0.002, R.z1], [R.x1, 0.002, R.z1]",i)
s=s[:i]+"""      /* (what stands on the floor: the table, his teacher's cushion, the collector's, the student's: middle, half its size, how dark) */
      const ON = [[R.cx - 0.05, R.cz, 0.62, 0.36, 0.42], [R.cx - 0.03, R.cz + 0.78, 0.30, 0.30, 0.36], [R.cx - 1.27, R.cz - 0.05, 0.31, 0.30, 0.36], [R.cx - 0.03, R.cz - 0.80, 0.30, 0.30, 0.36]];
      lay(256, 320, SH, (u) => { const x = R.x0 + u * X; return [0.05 + 0.12 * (R.x1 - x) / X + 0.13 * (ex(x - R.x0, 0.3) + ex(R.x1 - x, 0.3)), ON.map(q => q[4] * box2(x, q[0] - q[2], q[0] + q[2], 0.05))]; }, (v) => { const z = R.z1 - v * L; return [0.13 * (ex(z - R.z0, 0.3) + ex(R.z1 - z, 0.3)), ON.map(q => box2(z, q[1] - q[3], q[1] + q[3], 0.05))]; },
        (a, b) => Math.min(0.72, a[0] + b[0] + a[1][0] * b[1][0] + a[1][1] * b[1][1] + a[1][2] * b[1][2] + a[1][3] * b[1][3]),"""+s[j:]
rep("lay(256, 160, [255, 232, 196], (u, v) => { const y = 0.55 + v * 1.7, z = 239.9 + u * 2.0 - 0.30 * (y - 1.2), s = 0.022, p = box2(z, 240.42, 240.96, s) + box2(z, 241.03, 241.50, s * 1.3); return 0.34 * p * box2(y, 0.84, 1.86, s * 1.2) * (1 - 0.35 * v); },",
    "lay(256, 160, [255, 232, 196], (u) => 239.9 + u * 2.0, (v) => { const y = 0.55 + v * 1.7; return [0.30 * (y - 1.2), 0.34 * box2(y, 0.84, 1.86, 0.0264) * (1 - 0.35 * v)]; }, (a, b) => { if (b[1] < 0.0005) return 0; const z = a - b[0]; return z < 240.1 || z > 241.9 ? 0 : b[1] * (box2(z, 240.42, 240.96, 0.022) + box2(z, 241.03, 241.50, 0.0286)); },")
rep("up = (y) => 0.17 * ex(H - y, 0.34) + 0.13 * ex(y, 0.26);","up = (y) => 0.17 * ex(H - y, 0.34) + 0.13 * ex(y, 0.26), sum = (a, b) => a + b;")
open(P+'e4c5-room.py','w',encoding='utf-8').write(s); print('ok')
