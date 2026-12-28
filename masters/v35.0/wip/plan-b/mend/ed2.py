import os
H=os.path.dirname(os.path.abspath(__file__))+'/edits/'
def ed(f,prs):
    s=open(H+f,encoding='utf-8').read()
    for a,b in prs:
        n=s.count(a); assert n==1 or (n==2 and 'cloth' in a),(f,n,a[:90]); i=s.rindex(a); s=s[:i]+b+s[i+len(a):]
    open(H+f,'w',encoding='utf-8').write(s)
ed('e4c5-shop.py',[
# the endings' long talks: on a desktop they begin on today's wide picture too
("        /* (and as his teacher comes to the end of what he says the lens draws back to where it stood until now, the empty shelf over him) */\n","        /* (and as his teacher comes to the end of what he says the lens draws back to where it stood until now, the empty shelf over him. A desktop's low picture holds his face or the shelf, never both: there it begins on the shelf as well, and comes in to him as he speaks) */\n"),
("          const run = q.t - keys[a].t; if (run > 3.4) { const b = Math.min(4.4, run * 0.5), W = { name: q.name, eye: me, at: () => PHO(), fp: 50, fd: 44 }; keys.splice(i, 1, Object.assign({}, q, { t: q.t - b }), Object.assign({ t: q.t - 0.2 * b }, W), Object.assign({ t: q.t }, W)); i += 2; } a = i + 1; }",
 """          const p = keys[a], run = q.t - p.t, dk = !isNarrow(), W = (at, o) => Object.assign({ t: at, name: q.name, eye: me, at: () => PHO(), fp: 50, fd: 44 }, o); let L = keys.slice(a, i + 1);
          if (dk && run > 0.8) { const c = p.t + (run > 3.4 ? 0.32 : 1) * run; L = [W(p.t, { cut: p.cut }), W(p.t + (run > 3.4 ? 0.12 : 0.2) * run)].concat(run > 3.4 ? [Object.assign({}, p, { t: c, cut: false })].concat(L.filter(k => k.t > c + 0.1)) : [q]); }
          if (run > 3.4) { const b = dk ? 0.36 * run : Math.min(4.4, run * 0.5); L = L.filter(k => k.t < q.t - b - 0.1).concat([Object.assign({}, q, { t: q.t - b }), W(q.t - 0.2 * b), W(q.t)]); }
          keys.splice(a, i + 1 - a, ...L); i = a + L.length - 1; a = i + 1; }"""),
# the look down finds the pieces: one move from his face to the open case and on over the rows
("""          seatFace5(T.case + 0.05, 'case', [me[0] - 0.25, me[1], me[2] + 0.05], 'col', 46, 38, { cut: true }),
          seatFace5(T.laid - 1.15, 'case', [me[0] - 0.25, me[1], me[2] + 0.05], 'col', 45, 37),
""","""          seatFace5(T.case + 0.05, 'case', [me[0] + 0.12, me[1] + 0.02, me[2] + 0.03], 'col', 38, 31, { cut: true }),
          seatFace5(T.laid - 1.1, 'case', [me[0] + 0.12, me[1] + 0.02, me[2] + 0.03], 'col', 37, 30),
"""),
("          { t: T.laid - 0.05, name: 'case', eye: [me[0] - 0.25, me[1], me[2] + 0.05], at: () => isNarrow() ? [R.cx - 0.60, 0.43, R.cz - 0.08] : [R.cx - 0.42, 0.44, R.cz - 0.06], fp: 56, fd: 42 },      // (on a phone the case and his open hand beside it: its black back alone filled the picture)\n",
 "          { t: T.laid, name: 'case', eye: [me[0] + 0.14, me[1] + 0.02, me[2] + 0.04], at: () => isNarrow() ? [R.cx - 0.26, 0.40, R.cz - 0.06] : [R.cx - 0.24, 0.41, R.cz - 0.04], fp: 48, fd: 38 },      // (seen from the student's left the case stands open; from his right it was a black box that nobody opened. What was in it lies beside it by now: he has been laying it out while his face was all that was seen)\n"),
("          { t: T.laid, name: 'cloth', eye: [me[0], me[1] - 0.05, me[2] + 0.05], at: [R.cx, 0.35, R.cz - 0.12], fp: 40, fd: 34, cut: true },\n",
 "          { t: T.laid + 1.3, name: 'cloth', eye: [me[0], me[1] - 0.05, me[2] + 0.05], at: [R.cx, 0.35, R.cz - 0.12], fp: 40, fd: 34 },\n"),
])
s=open(H+'e4c5-shop.py',encoding='utf-8').read()
a="# the four endings: wherever the seat's eye rests on one of the two faces\n"; assert s.count(a)==1
s=s.replace(a,"(Y, \"        PIECES5.set(t >= T.laid);\\n\", \"        PIECES5.set(t >= T.laid - 0.95);      // (v35.0: before the look comes down to them, his face filling the picture: they lie there when it arrives)\\n\"),\n"+a)
open(H+'e4c5-shop.py','w',encoding='utf-8').write(s)
open(H+'e4c5-neck.py','w',encoding='utf-8').write('''KEY = 'e4c5'
Y = 'c_yfilm.js'; C = 'c_cast.js'
E = [
(C, "      cast.col.home = { x: S0.x, z: S0.z, ry: S0.ry }; }\\n",
"""      cast.col.home = { x: S0.x, z: S0.z, ry: S0.ry }; }
    /* (v35.0) HIS NECK. The rig that carries his body stands his head 16 cm over the root of his neck, where a man of his height has eleven or twelve: in every close picture a long bare neck, and on it a head the seated take leans up and aside, a bird's. His file is not touched: his head is carried
       nearer to his shoulders, and in a film it stands upright on whatever way he looks (headLevel5, c_yfilm.js) */
    whenReady(cast.col, (P) => { if (P.head) P.head.position.multiplyScalar(COLNECK5); });
"""),
(C, "    { const S0 = at0('table', 'collector');\\n", "    const COLNECK5 = 0.74;\\n    { const S0 = at0('table', 'collector');\\n"),
(Y, "      if (tg) lookNow(P, tg, k, reach, down);\\n    }\\n",
"""      if (tg) lookNow(P, tg, k, reach, down);
      if (P === cast.col) headLevel5(P, 0.75);
    }
    /* (v35.0) a head set upright about the way it looks: `k` of its lean to a side taken out, laid after the look and undone with it (lookBack) */
    const _hlQ = new THREE.Quaternion(), _hlP = new THREE.Quaternion(), _hlR = new THREE.Quaternion(), _hlF = new THREE.Vector3(), _hlU = new THREE.Vector3(), _hlW = new THREE.Vector3(), _hlX = new THREE.Vector3();
    function headLevel5(P, k) {
      if (!P || !P.ready || !P.head || !P.headRest) return; if (!P.lkSave || !P.lkSave.on) lookSave(P);
      P.head.updateWorldMatrix(true, false); P.head.getWorldQuaternion(_hlQ); _hlF.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_hlQ); _hlU.set(0, 1, 0).applyQuaternion(P.headRest).applyQuaternion(_hlQ);
      _hlW.set(0, 1, 0).addScaledVector(_hlF, -_hlF.y); if (_hlW.lengthSq() < 0.05) return; _hlW.normalize();
      const a = Math.atan2(_hlX.crossVectors(_hlU, _hlW).dot(_hlF), _hlU.dot(_hlW)); if (Math.abs(a) < 1e-4) return;
      _hlR.setFromAxisAngle(_hlF, a * k); P.head.parent.getWorldQuaternion(_hlP); P.head.quaternion.copy(_hlP.invert().multiply(_hlR).multiply(_hlQ));
    }
"""),
]
''')
