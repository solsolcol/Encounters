#!/usr/bin/env python3
"""Episode 4 chapter 2 (e4c2.js), assembled — masters/v25.0/assemble.py

Chapters are COPIED, not bundled (v6.11): this chapter's shop is chapter 1's World S, its cast is chapter 1's people
system, its film helpers are chapter 1's. Rather than retyping ~2,400 lines by hand (and drifting from them), the
chapter is written as parts (masters/v25.0/parts/*.js) with markers

    //@@COPY a-b

each replaced by lines a..b (1-based, inclusive) of src/chapters/e4/e4c1.js exactly as they stand in the version pinned
below — then a short list of EDITS, each an exact string that must occur exactly once in the assembled text (the v14.1
rule for targeted edits: unique strings, never line ranges, never a comment appended to a line of code). The output is
src/chapters/e4/e4c2.js. Run it from the repo root:

    python3 -I masters/v25.0/assemble.py

It refuses to write if chapter 1 has changed under the pinned line numbers (its sha1), if a marker's range is bad, or if
any edit does not match exactly once.
"""
import hashlib, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
# (v29.1, R112) the lines are copied from a FROZEN copy of chapter 1 as pinned below (masters/v25.0/pinned/e4c1.js, its
# bytes exactly those of src/chapters/e4/e4c1.js at v25.5), so chapter 1 itself may change (the Phra Ngan, the yard's
# music) without moving a single copied line under this chapter: what it copies stays what it always copied
SRC1 = os.path.join(ROOT, 'masters/v25.0/pinned/e4c1.js')
OUT = os.path.join(ROOT, 'src/chapters/e4/e4c2.js')
PARTS = ['a_head.js', 'a_twins.js', 'b_build1.js', 'b_build2.js', 'b_build3.js', 'b_build4.js', 'c_tail.js']
E4C1_SHA1 = '6478290170e949336994e9544c45c8e63ce167ee'      # chapter 1 as of v25.5 (eight lines changed in place since v24.39 — the shop's three, the yard's and the street's cars — none added or removed: the line numbers hold)

OWN_CALL = r"""      /* (1 Jan 2027) what the modelled shop stands for: all that was built here but his amulets and their price cards, what lies on his counter, the carton, the flowers, the cleaner's bucket, the shutter's own moving parts */
      { const keep9 = new Set([shop.ledger, shop.pen, shop.phone && shop.phone.g, shop.curtain, shop.bar, shop.spill, shop.lapOld, props.stand]), on9 = (q) => q.position.y > 1.0455 && q.position.y < 1.4 && Math.abs(q.position.x) <= 1.5 && q.position.z > -1.9 && q.position.z < -1.2, small9 = (q) => { const g = q.geometry.parameters || {}; return q.geometry.type === 'PlaneGeometry' && g.width < 0.05 && g.height < 0.05; };
        const stay9 = (q) => keep9.has(q) || on9(q) || (q.material && q.material.visible === false) || (q.isInstancedMesh ? !((q.geometry.parameters || {}).radius < 0.01) : q.isMesh && small9(q)) || (q.isGroup && q.position.x === 1.35 && q.position.z === 0.9) || (q.isMesh && q.position.x < -4.1 && q.position.x > -4.21 && q.position.z > 7.6 && q.position.z < 7.8);
        ownShop(S0, { key: 'ph_own', old: S0.children.filter(q => !stay9(q)), state: () => ({ led: shop.ledK, ceil: props.ceilK, night: !!props.night, u: shop.u }), levels: { top: 2.4, film: 1.25, paints: { tile: [1.70, 1.62, 1.58], terr: [2.9, 2.4, 1.85], prt: [1.10, 1.05, 1.0], oak: [1.25, 1.5, 1.35], rooms: [2.05, 1.75, 1.65], nshut: 1.0, red: [0.92, 0.24, 0.28], gloss: [0.86, 0.79, 0.72], wall: [0.70, 0.72, 0.68], ceil: [1.30, 1.32, 1.36], marb: [0.64, 0.54, 0.50], stand: [0.80, 0.62, 0.74], velv: [0.62, 0.55, 0.58], white: [0.75, 0.75, 0.70] }, hush: { of: ['wall', 'ceil'], from: 1.2, to: 2.45 }, shine: 16, w: [1, 1, 1, 1], pageB: 1, pageC: 1, nb: 3.4, hours: [[0.52, 2.0, 1, 1, 1, 1.9, 1.4, 2.0, 0.022], [0.66, 2.35, 1, 1, 1, 0.5, 0.9, 1, 0.014], [0.76, 2.45, 1, 1, 1, 2.3, 1.2, 1, 0.02], [0.86, 2.45, 1, 1, 1, 1, 0.6, 1, 0.02], [1.02, 1.85, 1, 1, 1, 1, 1, 1, 0.14], [1.06, 1.6, 1, 1, 1, 1, 1, 1, 0.16], [1.10, 1.38, 1, 1, 1, 1, 1, 1, 0.19]] } }); }
"""
# (old, new): each `old` must occur exactly once in the assembled text
EDITS = [
    # (1 Jan 2027, R391, R392) HIS SHOP AS SUCH A SHOP REALLY IS: the code both chapters share (masters/up/e4c2/shop/glue.js), and its call where the shop has been built
    ("    /* ---------------------------------------------------- WORLD S \u00b7 HIS SHOP AT DAWN (O1\u2013O4, K2\u2013K3) */\n", open(os.path.join(ROOT, 'masters/up/e4c2/shop/glue.js'), encoding='utf-8').read() + "    /* ---------------------------------------------------- WORLD S \u00b7 HIS SHOP AT DAWN (O1\u2013O4, K2\u2013K3) */\n"),
    ("      shop.stockCount = [...stock.values()].reduce((a, l) => a + l.length, 0);\n", "      shop.stockCount = [...stock.values()].reduce((a, l) => a + l.length, 0);\n" + OWN_CALL),
    ("      if (props.ceil) props.ceil.color.setRGB(0.1 + 0.9 * props.ceilK, 0.1 + 0.9 * props.ceilK, 0.11 + 0.89 * props.ceilK);\n", "      if (props.ceil) props.ceil.color.setRGB(0.1 + 0.9 * props.ceilK, 0.1 + 0.9 * props.ceilK, 0.11 + 0.89 * props.ceilK);\n      if (ownHour) ownHour();      // (1 Jan 2027: the modelled shop's lamps follow these same numbers)\n"),
    # (25 Dec 2026, the older chapters' wait) THE MALL'S SHEET: its cells' edges laid for all of them at once, not the whole sheet copied four times a cell: the same points to the last
    (r"""S = 1024, G = 8, [c, x] = sized(cnv, S, S), r = rng(6151), cells = {};""", r"""S = 1024, G = 8, [c, x] = sized(cnv, S, S), r = rng(6151), cells = {}, E = [];"""),
    (r"""      x.drawImage(c, X, Y, w, 1, X, Y - G, w, G); x.drawImage(c, X, Y + h - 1, w, 1, X, Y + h, w, G);
      x.drawImage(c, X, Y - G, 1, h + 2 * G, X - G, Y - G, G, h + 2 * G); x.drawImage(c, X + w - 1, Y - G, 1, h + 2 * G, X + w, Y - G, G, h + 2 * G);
""", r"""      E.push([X, Y, w, h]);
"""),
    (r"""X += 18; } } }
    });
    return { tex: done(THREE, c, false), cells };
""", r"""X += 18; } } }
    });
    /* every cell's own edges stretched out into its gutter, for all of them at once when the last is drawn: the tops and the bottoms from one copy of the sheet, then the sides and the corners from a second. (Cell by cell, the canvas drawn onto itself, the browser copied the whole sheet
       first, four times a cell: 0.9 s before the chapter's first picture on a quick chip. The same points to the last: 25 Dec 2026, tools/probes/canvasprint.mjs) */
    { const [d, z] = sized(cnv, S, S); z.drawImage(c, 0, 0); for (const [X, Y, w, h] of E) { x.drawImage(d, X, Y, w, 1, X, Y - G, w, G); x.drawImage(d, X, Y + h - 1, w, 1, X, Y + h, w, G); }
      z.drawImage(c, 0, 0); for (const [X, Y, w, h] of E) { x.drawImage(d, X, Y - G, 1, h + 2 * G, X - G, Y - G, G, h + 2 * G); x.drawImage(d, X + w - 1, Y - G, 1, h + 2 * G, X + w, Y - G, G, h + 2 * G); } d.width = d.height = 0; }
    return { tex: done(THREE, c, false), cells };
"""),
    # (25 Dec 2026) THE SEAMS' TWINS FOUND ONCE, WHEN A FILE IS MADE, NOT AT EVERY LOADING: chapter 1's older search gives way to the finale's, with its table (parts/a_twins.js says what and why)
    ("""    const twinMends = {};
    function mendTwins(key, root) {
      let n = 0;
      root.traverse(m => {
        if (!m.isSkinnedMesh) return;
        const g = m.geometry, pa = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
        if (!pa || !si || !sw) return;
        let mine = 0;
        g.computeBoundingBox(); const bb = g.boundingBox;
        const tol = 1.5e-3 * Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z);   // ~2.5 mm on a body
        const bones = m.skeleton ? m.skeleton.bones : [], near = (a, b2) => { const A = bones[a], B = bones[b2];
          return !A || !B || A === B || A.parent === B || B.parent === A; };   // a joint's own boundary is never mended
        if (!(tol > 0)) return;
        const cell = (v) => Math.floor(v / tol), cells = new Map(), K = (a, b2, c) => a + ',' + b2 + ',' + c;
        for (let i = 0; i < pa.count; i++) {
          const k = K(cell(pa.getX(i)), cell(pa.getY(i)), cell(pa.getZ(i)));
          let c = cells.get(k); if (!c) cells.set(k, c = []); c.push(i);
        }
        const dom = (i) => { let k = 0; for (let q = 1; q < 4; q++) if (sw.getComponent(i, q) > sw.getComponent(i, k)) k = q; return si.getComponent(i, k); };
        const weightOn = (i, bone) => { let w = 0; for (let q = 0; q < 4; q++) if (si.getComponent(i, q) === bone) w += sw.getComponent(i, q); return w; };
        for (let i = 0; i < pa.count; i++) {
          const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i), cx = cell(x), cy = cell(y), cz = cell(z), tw = [];
          for (let a = -1; a <= 1; a++) for (let b2 = -1; b2 <= 1; b2++) for (let c = -1; c <= 1; c++) {
            const l = cells.get(K(cx + a, cy + b2, cz + c)); if (!l) continue;
            for (const j of l) if (j !== i && Math.hypot(pa.getX(j) - x, pa.getY(j) - y, pa.getZ(j) - z) <= tol) tw.push(j);
          }
          if (tw.length < 2) continue;
          const d0 = dom(tw[0]);
          if (!tw.every(j => dom(j) === d0) || weightOn(i, d0) > 0 || near(dom(i), d0)) continue;
          for (let q = 0; q < 4; q++) { si.setComponent(i, q, si.getComponent(tw[0], q)); sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
          n++; mine++;
        }
        if (mine) { si.needsUpdate = true; sw.needsUpdate = true; }
      });
      if (n) twinMends[key] = n;
    }
""",
     """    const FASTTWINS = !ctx.opt || ctx.opt('fastTwins');               // (the seams' twins found by whole-number cells: twinsFast; and once, when a body's file is made: a_twins.js)
    const twinMends = {}, twinFound = {}; let twinLog = null;      // (twinFound: what the search had to find in this session, for tools/twins.mjs: nothing, while the table holds every file)
    const twinPrint = (m, ...L) => { let h = 2166136261; const on = (x) => { h = Math.imul(h ^ x, 16777619); }; for (const a of L) { const A = a.array, b = new Uint8Array(A.buffer, A.byteOffset, A.byteLength), N = b.length & ~3; if (A.byteOffset & 3) for (let i = 0; i < N; i += 4) on(b[i] | b[i + 1] << 8 | b[i + 2] << 16 | b[i + 3] << 24); else { const w = new Uint32Array(A.buffer, A.byteOffset, N >> 2); for (let i = 0; i < w.length; i++) h = Math.imul(h ^ w[i], 16777619); } for (let i = N; i < b.length; i++) on(b[i]); on(a.count); } const B = m.skeleton ? m.skeleton.bones : []; for (const o of B) on(B.indexOf(o && o.parent)); return h >>> 0; };
    function mendTwins(key, root) {
      let n = 0, mk = -1;
      root.traverse(m => {
        if (!m.isSkinnedMesh) return; mk++;
        const g = m.geometry, pa = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
        if (!pa || !si || !sw) return;
        let mine = 0;
        const print = FASTTWINS ? twinPrint(m, pa, si, sw, ...(g.morphAttributes.position || [])) : 0, row = FASTTWINS && TWINS42[key] && TWINS42[key][mk];
        if (row && row[0] === print) { const b = row[1]; if (g.boundingBox === null) g.boundingBox = new THREE.Box3(); g.boundingBox.min.set(b[0], b[1], b[2]); g.boundingBox.max.set(b[3], b[4], b[5]);
          for (let a = 2; a < row.length; a += 2) for (let q = 0; q < 4; q++) { si.setComponent(row[a], q, si.getComponent(row[a + 1], q)); sw.setComponent(row[a], q, sw.getComponent(row[a + 1], q)); } const k = (row.length - 2) / 2; n += k; if (k) { si.needsUpdate = true; sw.needsUpdate = true; } return; }
        g.computeBoundingBox(); const bb = g.boundingBox;
        const tol = 1.5e-3 * Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z);   // ~2.5 mm on a body
        const bones = m.skeleton ? m.skeleton.bones : [], near = (a, b2) => { const A = bones[a], B = bones[b2];
          return !A || !B || A === B || A.parent === B || B.parent === A; };   // a joint's own boundary is never mended
        if (!(tol > 0)) return;
        twinLog = [print, [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z]]; const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1; if (fast >= 0) (twinFound[key] = twinFound[key] || {})[mk] = twinLog;
        if (fast >= 0) { n += fast; mine += fast; }
        else {
          const cell = (v) => Math.floor(v / tol), cells = new Map(), K = (a, b2, c) => a + ',' + b2 + ',' + c;
          for (let i = 0; i < pa.count; i++) {
            const k = K(cell(pa.getX(i)), cell(pa.getY(i)), cell(pa.getZ(i)));
            let c = cells.get(k); if (!c) cells.set(k, c = []); c.push(i);
          }
          const dom = (i) => { let k = 0; for (let q = 1; q < 4; q++) if (sw.getComponent(i, q) > sw.getComponent(i, k)) k = q; return si.getComponent(i, k); };
          const weightOn = (i, bone) => { let w = 0; for (let q = 0; q < 4; q++) if (si.getComponent(i, q) === bone) w += sw.getComponent(i, q); return w; };
          for (let i = 0; i < pa.count; i++) {
            const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i), cx = cell(x), cy = cell(y), cz = cell(z), tw = [];
            for (let a = -1; a <= 1; a++) for (let b2 = -1; b2 <= 1; b2++) for (let c = -1; c <= 1; c++) {
              const l = cells.get(K(cx + a, cy + b2, cz + c)); if (!l) continue;
              for (const j of l) if (j !== i && Math.hypot(pa.getX(j) - x, pa.getY(j) - y, pa.getZ(j) - z) <= tol) tw.push(j);
            }
            if (tw.length < 2) continue;
            const d0 = dom(tw[0]);
            if (!tw.every(j => dom(j) === d0) || weightOn(i, d0) > 0 || near(dom(i), d0)) continue;
            for (let q = 0; q < 4; q++) { si.setComponent(i, q, si.getComponent(tw[0], q)); sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
            n++; mine++;
          }
        }
        if (mine) { si.needsUpdate = true; sw.needsUpdate = true; }
      });
      if (n) twinMends[key] = n;
    }

    /* (v26.11, FASTTWINS: the speed-ups' third, the load's own work. The search above built a text key for every vertex and
       twenty-seven more for its neighbours' cells, on every vertex of every body file: 31 of the 96 seconds this box took
       to reach play. Here the same cells, of the same Math.floor(v / tol), are keyed by one exact whole number (the three
       cell numbers in mixed radix over the file's own range of cells, -0 the same as 0 as the text was), each cell's list
       in the vertices' own order, the neighbours visited in the same order, each position read once (the same doubles
       getX gives), the same distance test: so every vertex finds the same twins in the same order and is mended with the
       same weights. A file with a coordinate that is not a finite number takes the search above. `?opt=fastTwins:0`
       takes it always; the proof hashes every mended skin both ways (stage.twinHash)) */
    function twinsFast(pa, si, sw, tol, near) {
      const N = pa.count, X = new Float64Array(N), Y = new Float64Array(N), Z = new Float64Array(N), C = new Float64Array(3 * N);
      let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
      for (let i = 0; i < N; i++) {
        const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return -1;
        X[i] = x; Y[i] = y; Z[i] = z;
        const cx = Math.floor(x / tol), cy = Math.floor(y / tol), cz = Math.floor(z / tol);
        C[3 * i] = cx; C[3 * i + 1] = cy; C[3 * i + 2] = cz;
        if (cx < x0) x0 = cx; if (cx > x1) x1 = cx; if (cy < y0) y0 = cy; if (cy > y1) y1 = cy; if (cz < z0) z0 = cz; if (cz > z1) z1 = cz;
      }
      if (!(N > 0)) return 0;
      const sy = y1 - y0 + 3, sz = z1 - z0 + 3;
      if (!((x1 - x0 + 3) * sy * sz < 4503599627370496)) return -1;          // (2^52: every key an exact whole number)
      const key = (a, b2, c) => ((a - x0 + 1) * sy + (b2 - y0 + 1)) * sz + (c - z0 + 1);
      const cells = new Map();
      for (let i = 0; i < N; i++) { const k = key(C[3 * i], C[3 * i + 1], C[3 * i + 2]); let c = cells.get(k); if (!c) cells.set(k, c = []); c.push(i); }
      const dom = (i) => { let k = 0; for (let q = 1; q < 4; q++) if (sw.getComponent(i, q) > sw.getComponent(i, k)) k = q; return si.getComponent(i, k); };
      const weightOn = (i, bone) => { let w = 0; for (let q = 0; q < 4; q++) if (si.getComponent(i, q) === bone) w += sw.getComponent(i, q); return w; };
      /* (a neighbour's key is the vertex's own plus a fixed whole number, in the old order: a, then b2, then c, each -1 to
         1; and the distance test is decided by the squares where they are clear of tol by a millionth of a millionth,
         Math.hypot only in between, so every decision is Math.hypot's own) */
      const syz = sy * sz, OFF = [], t2 = tol * tol, t2lo = t2 * (1 - 1e-9), t2hi = t2 * (1 + 1e-9);
      for (let a = -1; a <= 1; a++) for (let b2 = -1; b2 <= 1; b2++) for (let c = -1; c <= 1; c++) OFF.push(a * syz + b2 * sz + c);
      let mine = 0; const tw = [];
      for (let i = 0; i < N; i++) {
        const x = X[i], y = Y[i], z = Z[i], kc = key(C[3 * i], C[3 * i + 1], C[3 * i + 2]); tw.length = 0;
        for (let o = 0; o < 27; o++) {
          const l = cells.get(kc + OFF[o]); if (!l) continue;
          for (const j of l) { if (j === i) continue; const dx = X[j] - x, dy = Y[j] - y, dz = Z[j] - z, q = dx * dx + dy * dy + dz * dz;
            if (q > t2hi) continue; if (q < t2lo || Math.hypot(dx, dy, dz) <= tol) tw.push(j); }
        }
        if (tw.length < 2) continue;
        const d0 = dom(tw[0]);
        if (!tw.every(j => dom(j) === d0) || weightOn(i, d0) > 0 || near(dom(i), d0)) continue;
        for (let q = 0; q < 4; q++) { si.setComponent(i, q, si.getComponent(tw[0], q)); sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        twinLog.push(i, tw[0]); mine++;
      }
      return mine;
    }
"""),
    # camAt: one world here — the stock's levels for every lens (chapter 1 asked which world the lens stood in)
    ("      if (worldOf(p[0]) === 'S' || worldOf(p[0]) === 'R') stockLod();   // (v24.22) the stock's levels for THIS frame's lens, never the last one's (v24.36: the samnak's cabinets too)\n",
     "      stockLod();                                  // (v24.22) the stock's levels for THIS frame's lens, never the last one's (v25.0: one world)\n"),
    # chapter 1's ending D's sky point: not used here
    ("    const DUSK_SKY = new THREE.Vector3();\n", ""),
    # (v25.3) gripTick is chapter 1's own again: Lersi Chin's arms are no longer bent by the drivers' solver (v25.0's
    # eased grip and v25.2's per-arm share and pole are out with it). His elbow is a hinge in every key of his takes and
    # that solver bends it out of its plane; his arms are solved in the parts (b_build3: armSolve) after gripTick has
    # kept each arm's own turns (wUp, wFore), which peopleTick gives back before the mixer runs again.
    # (v25.2) a lean laid on a take after the mixer and before the look (Lersi Chin bending to the mat), so the look turns
    # the head on the leaned body and the arms are solved from the leaned shoulders (v25.3: by the parts' bodyAfter, on
    # P.after; the edit itself is the P.preLook line further down)
    # (v25.2) his notebook: the real one (a checked picture on white, then Meshy: masters/v25.2/make.sh), turned so its
    # pages read from his side; the blue box stands in until it lands (Chad, 10 Nov: "the wallet which is just a block of
    # colour" — the notebook was the same block, found by the prop audit)
    ("        const cover = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.012, 0.31), M({ color: 0x2a3a5a, roughness: 0.6 })); cover.position.y = 0.006; bk.add(cover);\n",
     "        const cover = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.012, 0.31), M({ color: 0x2a3a5a, roughness: 0.6 })); cover.position.y = 0.006; bk.add(cover);\n"
     "        fitModel('e4notebook', bk, 0.46, 'x', Math.PI, 0).then(m => { if (!m || !alive) return; cover.visible = false; bk.userData.book = m;\n"
     "          if (bk.userData.onBook) bk.userData.onBook(m); });\n"),
    # (v25.2) a film may give the look's weight itself (P.lookK, Lersi Chin's eased looks): a head turns over a human time
    # and a seek lands on the same turn; gaze() hands the weight back to the eased one
    ("          P.lookW += (want - P.lookW) * (1 - Math.exp(-wdt * 2.4));\n",
     "          /* (v25.2) a film's own weight for the look (P.lookK), eased on its clock; else eased here on the wall clock */\n"
     "          if (P.lookK != null) P.lookW = P.lookK * want;\n"
     "          else P.lookW += (want - P.lookW) * (1 - Math.exp(-wdt * 2.4));\n"),
    ("      if (on) { P.lookAt = camera; P.neck = neck; P.lookW = 1; }\n",
     "      if (on) { P.lookAt = camera; P.neck = neck; P.lookW = 1; P.lookK = null; }\n"),
    ("          if (P.spine) { if (!P.spineWrote) P.spineWrote = new THREE.Quaternion(); P.spineWrote.copy(P.spine.quaternion); }\n",
     "          if (P.spine) { if (!P.spineWrote) P.spineWrote = new THREE.Quaternion(); P.spineWrote.copy(P.spine.quaternion); }\n"
     "          if (P.preLook) P.preLook(P);\n"),
    # the shop's ceiling lights and the ceiling itself on their own materials, off at night (shopCtl.ceiling); the
    # corridor's ceiling, its skylight and the open units' signs handed to the night (shopCtl.night)
    ("      shop.leds.push(mLed);\n",
     "      shop.leds.push(mLed);\n"
     "      /* (v25.0) the ceiling's own lights and the ceiling's glow, apart from the cases' LEDs: off after closing */\n"
     "      const mCeilLed = B({ color: 0xf6fbff }); props.ceil = mCeilLed;\n"
     "      const mCeilS = M({ color: 0xf2f0ea, roughness: 0.9, emissive: 0x4a4844 }); props.ceilS = mCeilS;\n"),
    ("      pl(SHOP.x1 - SHOP.x0, SHOP.z1 - SHOP.z0, mCeil, 0, SHOP.H, (SHOP.z0 + SHOP.z1) / 2, Math.PI / 2);\n",
     "      pl(SHOP.x1 - SHOP.x0, SHOP.z1 - SHOP.z0, mCeilS, 0, SHOP.H, (SHOP.z0 + SHOP.z1) / 2, Math.PI / 2);\n"),
    ("const d = mesh(dl, mLed, x, SHOP.H - 0.004, z);", "const d = mesh(dl, mCeilLed, x, SHOP.H - 0.004, z);"),
    ("bx(0.03, 0.012, SHOP.z1 - SHOP.z0 - 0.2, mLed,", "bx(0.03, 0.012, SHOP.z1 - SHOP.z0 - 0.2, mCeilLed,"),
    ("      { pl(COR.x1 - COR.x0, COR.z1 - COR.z0, mTer, 0, 0, (COR.z0 + COR.z1) / 2, -Math.PI / 2);\n"
     "        pl(COR.x1 - COR.x0, COR.z1 - COR.z0, mCeil, 0, COR.H, (COR.z0 + COR.z1) / 2, Math.PI / 2);\n"
     "        const sky = B({ color: 0xdfe6ec });\n",
     "      { pl(COR.x1 - COR.x0, COR.z1 - COR.z0, mTer, 0, 0, (COR.z0 + COR.z1) / 2, -Math.PI / 2);\n"
     "        pl(COR.x1 - COR.x0, COR.z1 - COR.z0, mCeil, 0, COR.H, (COR.z0 + COR.z1) / 2, Math.PI / 2);\n"
     "        const sky = B({ color: 0xdfe6ec });\n"
     "        props.corSky = sky; props.corCeil = mCeil;   // (v25.0) the corridor after closing (shopCtl.night)\n"),
    ("          if (open) mallRoom(open, cx, pz, face);\n",
     "          if (open) { mallRoom(open, cx, pz, face);\n"
     "            /* (v25.0) and its own shutter, down after closing (shopCtl.night) */\n"
     "            const ns = new THREE.Mesh(new THREE.PlaneGeometry(unitW - 0.5, 2.8), mSlat); ns.position.set(cx, 1.4, pz + face * 0.03); ns.rotation.y = face > 0 ? 0 : Math.PI;\n"
     "            ns.visible = false; S0.add(ns); props.nightShut.push(ns); }\n"),
    ("s2.position.set(cx, 3.36, pz + face * 0.012); s2.rotation.y = face > 0 ? 0 : Math.PI; S0.add(s2); }",
     "s2.position.set(cx, 3.36, pz + face * 0.012); s2.rotation.y = face > 0 ? 0 : Math.PI; S0.add(s2); props.signs.push(s2.material); }"),
    # the Grand Opening stand: inside the door, turned in, its flowers dried — the tall shape in the dark (P2) — its
    # ribbons in the air-con's draft (shopFrame); the two the well-wishers stood outside are gone, weeks on
    ("      const flowerStand = (px, pz, pry, words, seed, cols = [0xd8202a, 0xf2c030, 0xf27aa0, 0xf6f0e0, 0xe8642a]) => {\n",
     "      const flowerStand = (px, pz, pry, words, seed, cols = [0xd8202a, 0xf2c030, 0xf27aa0, 0xf6f0e0, 0xe8642a], sway = false) => {\n"),
    ("const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.06, 28), M({ color: 0x2e5a2e, roughness: 0.8 }));",
     "const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.06, 28), M({ color: sway ? 0x4a4632 : 0x2e5a2e, roughness: 0.8 }));"),
    ("          rb.position.set(x, 0.92, 0.07); rb.rotation.z = -Math.sign(x) * 0.05; g.add(rb); });\n"
     "        solids.push(hidBox(0.6, 1.6, 0.5, px, 0.8, pz, S0));\n"
     "      };\n",
     "          rb.position.set(x, 0.92, 0.07); rb.rotation.z = -Math.sign(x) * 0.05; g.add(rb);\n"
     "          if (sway) { rb.userData.rz0 = rb.rotation.z; props.ribbons.push(rb); } });\n"
     "        solids.push(hidBox(0.6, 1.6, 0.5, px, 0.8, pz, S0));\n"
     "        return g;\n"
     "      };\n"),
    ("      flowerStand(1.62, 2.45, -0.35, [['开张大吉', false, -0.29], ['GRAND OPENING', true, 0.29]], 4851);   // (v24.5, L6-5: it read GRANDOPENING)\n",
     "      /* (v25.0) weeks on: still inside his door, turned in to the shop, its flowers dried brown (nobody took it away) */\n"
     "      const DRIED = [0x7a4a2e, 0x9a6a48, 0x8a5a5a, 0xb8a080, 0x6a4a30];\n"
     "      props.stand = flowerStand(STAND.x, STAND.z, STAND.ry, [['开张大吉', false, -0.29], ['GRAND OPENING', true, 0.29]], 4851, DRIED, true);\n"),
    ("      flowerStand(1.8, 3.45, -0.12, [['生意兴隆', false, -0.29], ['财源广进', false, 0.29]], 4853, [0xf27aa0, 0xf6f0e0, 0xd8202a, 0xf2b8d0, 0xfaf6ee]);\n"
     "      flowerStand(2.65, 3.6, -0.3, [['大展鸿图', false, -0.29], ['开张志喜', false, 0.29]], 4857, [0xf2c030, 0xe8642a, 0xf6f0e0, 0xd8202a, 0xf2d870]);\n",
     "      /* (v25.0: the two outside in the corridor were cleared away by the mall weeks ago) */\n"),
    # (v25.1 F1) a dealer's 16 cm display: at 52 cm deep, every line from his eyes through the glass top passed over the
    # tray and out through the front glass, and whatever lay on the glass (his laptop, phone, notebook, the note, the
    # loupe) read as lying on the floor among the customers' stools. The tray's floor raised; the cupboard under it as
    # tall as that leaves (CUP), the glass and its frame standing on it
    ("    const DISPLAY = { floor: 0.52, rows: 5, cols: 28 };",
     "    const DISPLAY = { floor: 0.88, rows: 5, cols: 28 };"),
    # (v25.1 F2) and the cupboard built round the drinks fridge set into its back: one box covered the fridge's opening, so
    # its water, its cans and the wallet the play sends him to find were never seen (the door opened on white)
    ("        bx(W, 0.5, C.d, mGloss, 0, 0.25, C.z);                                           // the white cupboard under it\n",
     "        /* (v25.1 F1, F2) the white cupboard under it, as tall as the display leaves (CUP), built round the drinks fridge\n"
     "           set into its back: either side of it, over it and behind it (one box covered its opening) */\n"
     "        const CUP = DISPLAY.floor - 0.02;\n"
     "        { const FD = 0.45, fx0 = FRIDGE.x0, fx1 = FRIDGE.x1, fh = FRIDGE.h;\n"
     "          bx(fx0 - C.x0, CUP, C.d, mGloss, (C.x0 + fx0) / 2, CUP / 2, C.z);\n"
     "          bx(C.x1 - fx1, CUP, C.d, mGloss, (fx1 + C.x1) / 2, CUP / 2, C.z);\n"
     "          bx(fx1 - fx0, CUP - fh, C.d, mGloss, (fx0 + fx1) / 2, fh + (CUP - fh) / 2, C.z);\n"
     "          bx(fx1 - fx0, fh, C.d - FD, mGloss, (fx0 + fx1) / 2, fh / 2, BZ + FD + (C.d - FD) / 2); }\n"),
    ("        const TY = DISPLAY.floor, TH = top - 0.012 - 0.5;",
     "        const TY = DISPLAY.floor, TH = top - 0.012 - CUP;"),
    ("const gp = pl(w, TH, mGlass, x, 0.5 + TH / 2, z, 0, ry);",
     "const gp = pl(w, TH, mGlass, x, CUP + TH / 2, z, 0, ry);"),
    ("bx(0.02, TH + 0.012, 0.02, mAlu, x, 0.5 + (TH + 0.012) / 2, z);",
     "bx(0.02, TH + 0.012, 0.02, mAlu, x, CUP + (TH + 0.012) / 2, z);"),
    ("bx(W, 0.02, 0.022, mAlu, 0, 0.51, z); }",
     "bx(W, 0.02, 0.022, mAlu, 0, CUP + 0.01, z); }"),
    ("        bx(0.012, TH, 0.012, mAlu, 0, 0.5 + TH / 2, FZ);",
     "        bx(0.012, TH, 0.012, mAlu, 0, CUP + TH / 2, FZ);"),
    # (v25.1 F5) his laptop's two drawings in the shop's hands, so it can be put away for the master's visit (lapAway)
    ("old.userData.dyn = true; S0.add(old);\n",
     "old.userData.dyn = true; S0.add(old); shop.lapOld = old;\n"),
    ("            S0.add(g); old.visible = false;\n",
     "            S0.add(g); old.visible = false; shop.lapG = g;\n"),
    # (v25.1 F9) each dried flower a crumpled head, not a ball: a low sphere pressed flat toward the room, creased by a
    # pattern fixed to each point (its seams stay shut) and lit facet by facet, every head turned its own way (rf, its
    # own stream, so the layout's rr is untouched). Smooth balls read as a heap of brown marbles up close
    ("        const fg = new THREE.SphereGeometry(0.034, 8, 6), ins = fm.map(m2 => new THREE.InstancedMesh(fg, m2, n));\n",
     "        const fg = (() => { const g0 = new THREE.SphereGeometry(0.036, 9, 6), q = g0.attributes.position, v = new THREE.Vector3();\n"
     "          for (let i = 0; i < q.count; i++) { v.fromBufferAttribute(q, i);\n"
     "            const f = 0.76 + 0.24 * Math.abs(Math.sin(v.x * 211 + v.y * 97) * Math.cos(v.y * 151 - v.z * 73)) + 0.08 * Math.abs(Math.cos(Math.atan2(v.y, v.x) * 2.5));\n"
     "            q.setXYZ(i, v.x * f, v.y * f, v.z * f * 0.62); }\n"
     "          const g1 = g0.toNonIndexed(); g1.computeVertexNormals(); g0.dispose(); return g1; })(), ins = fm.map(m2 => new THREE.InstancedMesh(fg, m2, n));\n"),
    ("        const cnt = fm.map(() => 0), mm = new THREE.Matrix4(), rr = rng(seed);\n",
     "        const cnt = fm.map(() => 0), mm = new THREE.Matrix4(), rr = rng(seed), rf = rng(seed + 101), fe = new THREE.Euler();\n"),
    ("          mm.makeTranslation(Math.cos(a) * d, 1.5 + Math.sin(a) * d, 0.04 + (0.34 - d) * 0.18 + rr() * 0.02); ins[ci].setMatrixAt(cnt[ci]++, mm); }\n",
     "          mm.makeRotationFromEuler(fe.set((rf() - 0.5) * 0.9, (rf() - 0.5) * 0.9, rf() * Math.PI * 2)).setPosition(Math.cos(a) * d, 1.5 + Math.sin(a) * d, 0.04 + (0.34 - d) * 0.18 + rr() * 0.02); ins[ci].setMatrixAt(cnt[ci]++, mm); }\n"),
    # (v25.2, Chad: "why are there such badly drawn models ... You already have meshy connected, why are you not using it
    # properly") the counter's phone, the calculator and the dried stand's flowers, each a checked picture on white then
    # Meshy (masters/v25.2/make.sh); the code-built ones stand in until each lands
    ("        shop.phone = { g: ph, scr, base: ph.position.clone(), x: px, drawn: '' };\n",
     "        shop.phone = { g: ph, scr, base: ph.position.clone(), x: px, drawn: '' };\n"
     "        /* (v25.2) the phone itself, the drawn screen laid on its glass (v25.5: remade, masters/v25.5/make.sh); the box stands in\n"
     "           until it lands */\n"
     "        fitModel('e4phone', ph, 0.158, 'z', 0, 0).then(m => { if (!m || !alive) return; body.visible = false; sc.position.y = m.userData.fit.y + 0.0004; });\n"),
    # (v25.5) the phone's screen drawn at twice the sharpness (512 x 1114): it is read close now, the call on its speaker
    ("        const [pc, px] = sized(cnv, 256, 557); px.fillStyle = '#000'; px.fillRect(0, 0, 256, 557);\n",
     "        const [pc, px] = sized(cnv, 512, 1114); px.fillStyle = '#000'; px.fillRect(0, 0, 512, 1114);\n"),
    ("        bx(0.09, 0.016, 0.13, M({ color: 0x2a2a2e, roughness: 0.6 }), 0.24, top + 0.008, C.z - 0.12).rotation.y = 0.2;   // the calculator\n",
     "        const calcBox = bx(0.09, 0.016, 0.13, M({ color: 0x2a2a2e, roughness: 0.6 }), 0.24, top + 0.008, C.z - 0.12); calcBox.rotation.y = 0.2;\n"
     "        /* (v25.2) the calculator itself, its display away from him as a calculator lies for its owner; the box stands in\n"
     "           until it lands */\n"
     "        { const cg = new THREE.Group(); cg.position.set(0.24, top, C.z - 0.12); cg.rotation.y = 0.2; S0.add(cg);\n"
     "          fitModel('e4calc', cg, 0.13, 'z', Math.PI, 0).then(m => { if (!m || !alive) return; calcBox.visible = false; }); }\n"),
    ("        ins.forEach((im, i) => { im.count = cnt[i]; g.add(im); });\n",
     "        ins.forEach((im, i) => { im.count = cnt[i]; g.add(im); });\n"
     "        /* (v25.2) the dried stand's flowers a real wreath, its round on the disc (kept as its backing board: the wreath's own\n"
     "           back is open between the flowers), facing as the stand faces, its ribbons brought out over its face; the drawn\n"
     "           heads stand in until it lands */\n"
     "        if (sway) { const wg = new THREE.Group(); wg.position.set(0, 1.5, 0.05); g.add(wg);\n"
     "          fitModel('e4wreath', wg, 0.74, 'x', 0, 0).then(m => { if (!m || !alive) return; for (const im of ins) im.visible = false;\n"
     "            m.position.y -= m.userData.fit.y / 2; for (const rb of props.ribbons) rb.position.z = 0.1; }); }\n"),
    # (v35.0) HER PEOPLE'S WEIGHTS AND TURNS GO ON A SPRING, as chapter 1's now do
    (r'''    const ease = (v, to, rate, dt) => v + (to - v) * (1 - Math.exp(-dt * rate));
''',
     r'''    const ease = (v, to, rate, dt) => v + (to - v) * (1 - Math.exp(-dt * rate));
    /* (v35.0) GONE OVER TO, NOT JUMPED AT. `ease` sets off at its greatest pace, a tenth of the way in its first picture: as each line began and ended the speaker's
       head was thrown 2 to 3 cm and his hands 5 or 6, and whoever was asked to turn went round at 290 degrees a second from the first picture. A weight goes on a
       spring that never passes its mark, from the pace it had; a turn gathers its pace and is never faster than 180 degrees a second */
    const glideW = (P, k, to, rate, dt) => { const G = P.glW || (P.glW = {}), g = G[k] || (G[k] = { v: 0, x: null }); if (g.x !== P[k]) g.v = 0; if (!(dt > 0)) return (g.x = P[k]);
      const w = 2 * rate, e = Math.exp(-w * dt), d = P[k] - to, q = (g.v + w * d) * dt; g.v = (g.v - w * q) * e; return (g.x = to + (d + q) * e); };
    const turnGlide = (P, dt) => { if (P.turnTo == null) { P.turnV = 0; return; }
      const d = angTo(P.group.rotation.y, P.turnTo); P.turnV = (P.turnV || 0) + (Math.max(-3.14, Math.min(3.14, d * 3.2)) - (P.turnV || 0)) * (1 - Math.exp(-dt * 9));
      const s = P.turnV * dt; P.group.rotation.y += s * d > 0 && Math.abs(s) > Math.abs(d) ? d : s; if (Math.abs(d) < 0.01 && Math.abs(P.turnV) < 0.1) { P.turnTo = null; P.turnV = 0; } };
'''),
    (r'''        if (P.turnTo != null) { const d = angTo(P.group.rotation.y, P.turnTo); P.group.rotation.y += d * Math.min(1, wdt * 3.5); if (Math.abs(d) < 0.01) P.turnTo = null; }
''',
     r'''        turnGlide(P, wdt);
'''),
    (r'''P.sitW = ease(P.sitW, P.seated && (L.sitLo || !L.standLo) ? 1 : 0, 2.4, wdt);''',
     r'''P.sitW = glideW(P, 'sitW', P.seated && (L.sitLo || !L.standLo) ? 1 : 0, 2.4, wdt);'''),
    (r'''P.walkW = ease(P.walkW, (P.walk && !P.walk.wait) || P.filmWalk ? 1 : 0, 4.5, wdt);''',
     r'''P.walkW = glideW(P, 'walkW', (P.walk && !P.walk.wait) || P.filmWalk ? 1 : 0, 4.5, wdt);'''),
    (r'''P.talkW = ease(P.talkW, now < P.talkUntil ? (P.o.talkWeight || 1) : 0, 3.2, wdt);''',
     r'''P.talkW = glideW(P, 'talkW', now < P.talkUntil ? (P.o.talkWeight || 1) : 0, 3.2, wdt);'''),
    (r'''P.oneW = ease(P.oneW, 0, 3.0, wdt);''',
     r'''P.oneW = glideW(P, 'oneW', 0, 3.0, wdt);'''),
    (r'''P.oneW = ease(P.oneW, 1, 4.0, wdt);''',
     r'''P.oneW = glideW(P, 'oneW', 1, 4.0, wdt);'''),
    (r'''P.lookW += (want - P.lookW) * (1 - Math.exp(-wdt * 2.4));''',
     r'''P.lookW = glideW(P, 'lookW', want, 2.4, wdt);'''),
    # (v35.0) A LOOK GOES FROM ONE THING TO THE NEXT, as chapter 1's now does
    (r'''    const turnGlide = (P, dt) => {''',
     r'''    /* (v35.0) A LOOK GOES FROM ONE THING TO THE NEXT. A film's look was laid whole on the picture it was asked for in (so that a seek lands on it): his head was thrown
       round by 10 to 42 degrees in one picture as he turned to speak to the lens. It is laid whole only where the lens itself has just gone somewhere else (a cut, a seek,
       a film's first picture) or where a film turns the head itself by its own clock (`lookK`); else his head goes there, eased at both ends, over the time its angle wants */
    const LENSW = { p: new THREE.Vector3(1e9, 0, 0), q: new THREE.Quaternion(), cut: true }, _lwp = new THREE.Vector3(), _lwq = new THREE.Quaternion(), _lkd = new THREE.Vector3(), _lka = new THREE.Quaternion(), _lkb = new THREE.Quaternion();
    function lensFar() { camera.getWorldPosition(_lwp); camera.getWorldQuaternion(_lwq); return _lwp.distanceTo(LENSW.p) > 0.35 || (getState() !== 'play' && _lwq.angleTo(LENSW.q) > 0.25); }
    function lensWent() { LENSW.cut = lensFar(); LENSW.p.copy(_lwp); LENSW.q.copy(_lwq); }
    function lookTo(P, x, y, z, dt) {
      _lkd.set(x, y, z); const G = P.lookGo || (P.lookGo = { on: false, u: 0, secs: 1, from: new THREE.Vector3(), to: new THREE.Vector3() });
      if (LENSW.cut || P.lookK != null || !(P.lookW > 0.03)) { G.on = false; G.to.copy(_lkd); P.lookDir.copy(_lkd); return; }
      if (G.to.lengthSq() > 0.5 && G.to.angleTo(_lkd) > Math.max(0.07, 3.2 * dt)) { G.from.copy(P.lookDir); G.on = true; G.u = 0; G.secs = 0.3 + 0.5 * P.lookDir.angleTo(_lkd); }
      G.to.copy(_lkd); if (!G.on) { P.lookDir.copy(_lkd); return; }
      G.u = Math.min(1, G.u + dt / G.secs); _lka.setFromUnitVectors(G.from, _lkd); P.lookDir.copy(G.from).applyQuaternion(_lkb.identity().slerp(_lka, G.u * G.u * (3 - 2 * G.u))); if (G.u >= 1) G.on = false;
    }
    const turnGlide = (P, dt) => {'''),
    (r'''P.lookDir.set(Math.sin(yy) * Math.cos(pp), Math.sin(pp), Math.cos(yy) * Math.cos(pp));''',
     r'''lookTo(P, Math.sin(yy) * Math.cos(pp), Math.sin(pp), Math.cos(yy) * Math.cos(pp), wdt);'''),
    (r'''P.lookW = glideW(P, 'lookW', want, 2.4, wdt);''',
     r'''{ if (P.lookHold && want > 0 && LENSW.cut) P.lookW = 1; else P.lookW = glideW(P, 'lookW', want, P.lookHold ? 5 : 2.4, wdt); }
          P.lookHold = false;'''),
    (r'''    function peopleTick(now, wdt) {
''',
     r'''    function peopleTick(now, wdt) {
      lensWent();
'''),
    (r'''P.neck = neck; P.lookW = 1;''',
     r'''P.neck = neck; P.lookHold = true;'''),
    # (v35.0) his own eyes ride his steps at a stroll too (at 0.8 metres a second they rose by half a centimetre: a glide)
    ("ground(a[0], a[1]) + 1.62 + 0.012 * k * (1 - Math.cos(ph)) / 2",
     "ground(a[0], a[1]) + 1.62 + 0.012 * k * (2 - k) * (1 - Math.cos(ph)) / 2"),
]


def main():
    src = open(SRC1, 'rb').read()
    sha = hashlib.sha1(src).hexdigest()
    if sha != E4C1_SHA1:
        sys.exit(f'e4c1.js has changed ({sha}): the COPY line numbers are for {E4C1_SHA1} — re-pin them before assembling')
    lines1 = src.decode('utf-8').split('\n')
    out, copied = [], 0
    for part in PARTS:
        text = open(os.path.join(os.path.dirname(__file__), 'parts', part), encoding='utf-8').read()
        for ln in text.split('\n'):
            m = re.fullmatch(r'//@@COPY (\d+)-(\d+)', ln.strip())
            if m:
                a, b = int(m.group(1)), int(m.group(2))
                if not (1 <= a <= b <= len(lines1)):
                    sys.exit(f'{part}: bad range {a}-{b}')
                out.extend(lines1[a - 1:b]); copied += b - a + 1
            else:
                out.append(ln)
    text = '\n'.join(out)
    if not text.endswith('\n'):
        text += '\n'
    for old, new in EDITS:
        n = text.count(old)
        if n != 1:
            sys.exit(f'edit matched {n} times (wanted 1): {old[:90]!r}')
        text = text.replace(old, new)
    if '//@@COPY' in text:
        sys.exit('a COPY marker was left unexpanded')
    open(OUT, 'w', encoding='utf-8').write(text)
    print(f'e4c2.js: {text.count(chr(10))} lines ({copied} copied from e4c1.js, {len(EDITS)} edits)')


if __name__ == '__main__':
    main()
