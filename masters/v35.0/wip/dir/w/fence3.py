# the fence by MAIN's points 8 to 14: their telephones lit (stand-in for MOVE's raised arms), Jason's step, the board at half its strength with light on the grass
import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('c_yfilm.js',[
 ("    function picFence(T) {\n", """    /* THEIR TELEPHONES ARE LIT (28 Dec 2026, MAIN's decision after two strangers read the storyboard: "whose torch? Nobody carries one", "nobody points, huddles or lifts a phone", "80 to 90 % black"): Jason's, Mei Ling's and Desmond's, from the first picture on, drawn as in ending D (beamAt, lensAt, poolAt; whoever stands before one is lit by it: c_castlight.js). What each lights says
       who they are: JASON's goes all over the house, up past whoever looks down from it at "Hello? Anybody home?" (the picture from above: it passes over the lens), drops at his name, and is up there again with "Nothing happen leh"; MEI LING's goes up the stair a step at a time and finds the board's words; DESMOND's never leaves the ground at his own feet, but for once Jason's back, and is on the
       road home before anybody has said so. Going home each lights the path before their own feet. Made of points and seconds: [second, point], each gone over to in the time before it */
    const FPHONE = ['jason', 'meiling', 'desmond'];
    function fencePts(T) { const S = RS.stair, L = XS.left, foot = P3(S, L - 0.6, 0.55), low = P3(S, L - 5.5, 3.1), top = P3(S, L - 0.4 - HILLTOP.run + 0.6, HILLTOP.rise + 1.0), wall = P3(S - HILLTOP.blk, L - 0.4 - HILLTOP.run - 7, HILLTOP.rise + 5.2), win = P3(S - HILLTOP.blk - 5, L - 0.4 - HILLTOP.run - 7, HILLTOP.rise + 2.2), up = [-22.9, 13.75, -157.7], bd = HILL54.at ? [HILL54.at.x, HILL54.at.y, HILL54.at.z] : top, js = FENCE.at.jason, ds = FENCE.at.desmond, own = (q, k) => [q.x + Math.sin(q.ry) * k, 0.03, q.z + Math.cos(q.ry) * k], home = P3(S - 13, -0.4, 0.05), G = 'go';
      return { jason: [[0, low], [1.9, low], [3.4, top], [5.2, wall], [T.js54f1 + 1.6, win], [T.bn54f1 + 2, wall], [T.js54f2 + 0.35, wall], [T.js54f2 + 1.05, up], [T.js54f2 + 1.35, up], [T.ly54f1 + 0.1, wall], [T.ly54f1 + 0.75, own(js, 1.3)], [T.js54f3 - 0.35, own(js, 1.3)], [T.js54f3 + 0.45, win], [T.zv54f4 + 0.6, wall], [T.zv54f4 + 5.6, G]],
        meiling: [[0, foot], [2.4, foot], [5.0, low], [T.rs54f1, low], [T.bn54f1 + 1.5, top], [T.ml54f1 - 0.35, top], [T.ml54f1 + 0.5, bd], [T.zv54f1 + 0.9, bd], [T.zv54f1 + 2.0, foot], [T.zv54f4 + 1.2, foot], [T.zv54f4 + 3.6, G]],
        desmond: [[0, own(ds, 1.0)], [T.js54f2 + 0.2, own(ds, 1.0)], [T.js54f2 + 0.75, [js.x, 1.35, js.z]], [T.ly54f1 + 1.2, [js.x, 1.2, js.z]], [T.zv54f2 + 1.6, own(ds, 1.1)], [T.ds54f1 + 0.6, own(ds, 1.1)], [T.ds54f1 + 1.7, home], [T.zv54f4 + 0.4, home], [T.zv54f4 + 1.4, G]] }; }
    const FPT = new WeakMap();
    function fencePhones(t, T) { beamsMake(); if (!FPT.has(T)) FPT.set(T, fencePts(T)); const L = FPT.get(T);
      FPHONE.forEach((n, i) => { const P = cast[n], M = DBM.list[i], K = L[n]; if (!P || !P.group || !M) return; const g = P.group.position, ry = P.group.rotation.y, pt = (p) => (p === 'go' ? [g.x + Math.sin(ry) * 3.2, 0.04, g.z + Math.cos(ry) * 3.2] : p);
        let k = 0; while (k < K.length - 1 && t >= K[k + 1][0]) k++; const a = pt(K[k][1]), b = K[k + 1], u = b ? rtEase(c01((t - K[k][0]) / Math.max(0.05, b[0] - K[k][0]))) : 0, q = b ? pt(b[1]) : a, sway = n === 'desmond' ? 0.05 : 0.16, w = Math.hypot(a[0] - g.x, a[2] - g.z) > 8 ? 2.2 : 1;
        const to = [lp(a[0], q[0], u) + sway * w * Math.sin(t * 1.1 + i * 2.1), lp(a[1], q[1], u) + sway * w * 0.7 * Math.sin(t * 0.8 + i), lp(a[2], q[2], u) + sway * w * Math.sin(t * 0.9 + i * 1.3)];
        const from = handROf(P, { x: g.x, z: g.z, ry }), far = Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]), op = n === 'desmond' ? 0.055 : 0.075;
        beamAt(M, from, to, op); lensAt(i, from, op); poolAt(i, to, op * (far > 12 ? 0.8 : 0.5)); if (DBM.pool[i].visible) DBM.pool[i].scale.setScalar(far > 12 ? 5.5 : 1.7);
        /* (it passes over whoever looks down from the top: a point that opens to a glare as it comes round to the lens) */
        if (DBM.lens[i].visible) { camera.getWorldPosition(_fvC); const dx = _fvC.x - from[0], dy = _fvC.y - from[1], dz = _fvC.z - from[2], d = Math.hypot(dx, dy, dz) || 1, c = ((to[0] - from[0]) * dx + (to[1] - from[1]) * dy + (to[2] - from[2]) * dz) / (d * far), h = Math.pow(Math.max(0, c), 90); DBM.lens[i].scale.setScalar(0.16 + 0.10 * d * h); } }); }
    function picFence(T) {
"""),
 ("(t) => { fenceF(t); fenceLooks(t, T); }, PA ? (t) => premF(t, T, PA.VR) : null, premOff);","(t) => { fenceF(t); fenceLooks(t, T); fencePhones(t, T); }, PA ? (t) => premF(t, T, PA.VR) : null, () => { premOff(); beamsOff(); });"),
])
edit('b_yhill.js',[
 ("want = Math.pow(c, 24) * Math.min(1, 1.25 - d / 70) * 0.9; } }","want = Math.pow(c, 24) * Math.min(1, 1.25 - d / 70) * 0.45; } }      // (28 Dec 2026, two strangers: \"the sign glows like a television and lights nothing\": half its strength)"),
])
