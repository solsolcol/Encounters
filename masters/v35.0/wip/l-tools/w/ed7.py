import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/play.js',[
 ("    /* one body, whatever holds it:", """    /* where somebody IS: over the ground where their hips are, whatever takes them there (a path moves the group, a take may carry the body off it: Ton's 'give' steps 0.77 m from his mark); turned as the group is; there while everything over them is shown */
    placed(root, hips) { const TH = K.THREE, v = new TH.Vector3(), q = new TH.Quaternion(), at = () => { (hips || root).updateWorldMatrix(true, false); return v.setFromMatrixPosition((hips || root).matrixWorld); }, foot = () => { root.updateWorldMatrix(true, false); return root.matrixWorld.elements[13]; }, move = (k, to) => { root.position[k] += to - at()[k]; root.updateWorldMatrix(true, true); };
      const g = { real: root, position: { get x() { return at().x; }, set x(n) { move('x', n); }, get y() { return foot(); }, get z() { return at().z; }, set z(n) { move('z', n); } }, rotation: { get y() { root.updateWorldMatrix(true, false); root.getWorldQuaternion(q); return Math.atan2(2 * (q.w * q.y + q.x * q.z), 1 - 2 * (q.x * q.x + q.y * q.y)); }, set y(n) { root.rotation.y += n - g.rotation.y; root.updateWorldMatrix(true, true); } }, get visible() { for (let o = root; o; o = o.parent) if (!o.visible) return false; return true; },
        traverse: (f) => root.traverse(f), updateMatrixWorld: (a) => { root.updateWorldMatrix(true, false); root.updateMatrixWorld(a); }, updateWorldMatrix: (a, b) => root.updateWorldMatrix(a, b), getWorldQuaternion: (a) => root.getWorldQuaternion(a), getWorldPosition: (a) => a.set(at().x, foot(), at().z) }; return g; },
    /* a person of a chapter's own making (mkPerson's), read the same way: the same one each time */
    whole(P) { if (!P || !P.group || P.group.real) return P; let Q = WHO.get(P); if (Q) return Q; Q = Object.create(P); let g = null; Object.defineProperty(Q, 'group', { get: () => { if (!g || (!g.hips && (P.hips || P.ready))) { let h = P.hips; if (!h) P.group.traverse(o => { if (!h && o.isBone && /hips(_\\d+)?$/i.test(o.name)) h = o; }); g = Y.placed(P.group, h); g.hips = h; } return g; } }); WHO.set(P, Q); return Q; },
    /* one body, whatever holds it:"""),
 ("const find = (re) => { for (const n in bone) if (re.test(n)) return bone[n]; return null; }, hips = find(/hips$/i), head = find(/head$/i), v = new TH.Vector3(), q = new TH.Quaternion(), shown = () => { for (let o = root; o; o = o.parent) if (!o.visible) return false; return true; }, at = () => { (hips || root).updateWorldMatrix(true, false); return v.setFromMatrixPosition((hips || root).matrixWorld); }, foot = () => { root.updateWorldMatrix(true, false); return root.matrixWorld.elements[13]; };",
  "const find = (re) => { for (const n in bone) if (re.test(n)) return bone[n]; return null; }, hips = find(/hips$/i), head = find(/head$/i), group = Y.placed(root, hips);"),
 (", move = (k, to) => { const p = root.position; p[k] += to - at()[k]; root.updateWorldMatrix(true, true); };\n", ";\n"),
 ("body(root, key) { if (!root) return null; const TH = K.THREE; let mixer", "body(root, key) { if (!root) return null; let mixer"),
 ("const MIX = new Map(), KEY = new WeakMap(), SHN = new WeakMap();", "const MIX = new Map(), KEY = new WeakMap(), SHN = new WeakMap(), WHO = new WeakMap();"),
 ("if (!Q.solids) Q.solids = () => []; return Q; }", "const all = Q.people; Q.people = () => { const o = all(); for (const n in o) o[n] = Y.whole(o[n]); return o; }; if (!Q.solids) Q.solids = () => []; return Q; }"),
])
s=open(R+'tools/filmcheck/play.js',encoding='utf-8').read()
i=s.index("      const group = { real: root, position:"); j=s.index("      let k0 = key;"); print(len(s[i:j])); s=s[:i]+s[j:]
open(R+'tools/filmcheck/play.js','w',encoding='utf-8').write(s)
