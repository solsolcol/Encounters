# patch4.py : after the twenty pictures (24 Dec 2026): what looked wrong is out. Zavier's arms are his takes' own again; her held hands come back to her seen from the side, and no arm reaches out there; in a close picture the hips' shift does not carry the head out of the frame it was set in; the clerk stands as his take has him
import sys
T=sys.argv[1] if len(sys.argv)>1 else '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body/enc'
def edit(p,pairs):
    s=open(T+'/'+p,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a); assert n==1,(p,n,a[:90]); s=s.replace(a,b)
    open(T+'/'+p,'w',encoding='utf-8').write(s)
edit('src/faces/cast.mjs',[
("  const FO = new Float64Array(M), FE = new Float64Array(11), BO = new Float64Array(12), CA = new Float64Array(6);\n",
"""  /* HOW THEY ARE SEEN (24 Dec 2026, H-BODY; twenty pictures read full size): `close`, 0 to 1 as the head grows from a sixth to under a third of the picture's height: there the hips' shift is not seen and only carries the head out of the frame that was set for it; `round`, 0 with the lens before them, 1 from the side or behind: hands held low that look right from before them stand off them from the side, and an arm that opens on a word reaches out at whoever is there. Smooth in the lens, set at once by a cut */
  const SEEN = [0, 0], seenOf = (P) => { const c = K.camera; SEEN[0] = SEEN[1] = 0; if (!P.head || !c.fov) return SEEN; c.updateWorldMatrix(true, false); const E = c.matrixWorld.elements, H = P.head.matrixWorld.elements, G = P.group.matrixWorld.elements, x = E[12] - G[12], z = E[14] - G[14], s = (a) => { a = Math.max(0, Math.min(1, a)); return a * a * (3 - 2 * a); }, share = REACH.tall / Math.max(0.05, 2 * Math.hypot(E[12] - H[12], E[13] - H[13], E[14] - H[14]) * Math.tan(c.fov * D2R / 2));
    SEEN[0] = s((share - 0.16) / 0.14); SEEN[1] = s((Math.abs(Math.atan2(x * G[10] - z * G[8], x * G[8] + z * G[10])) / D2R - 40) / 25); return SEEN; };
  const FO = new Float64Array(M), FE = new Float64Array(11), BO = new Float64Array(12), CA = new Float64Array(6);
"""),
("arms: P.self.arms, held: turn ? CA[5] : 0, level: P.self.level });","arms: P.self.arms, held: turn ? CA[5] : 0, level: P.self.level, close: turn ? seenOf(P)[0] : 0, round: turn ? SEEN[1] : 0 });"),
])
edit('src/faces/body.mjs',[
("cut ? 9 : Math.max(0, d), at, o.level ? 0 : STANCE.shoulders);","cut ? 9 : Math.max(0, d), at, o.level ? 0 : STANCE.shoulders, 1 - 0.75 * (o.close || 0));"),
("function goWith(P, B, F, leg, back, d, at, tilt) {","function goWith(P, B, F, leg, back, d, at, tilt, far) {"),
("B.by.set(STANCE.side * leg - D[2] * Math.min(1, 2 * Math.abs(leg)), 0,","B.by.set((STANCE.side * leg - D[2] * Math.min(1, 2 * Math.abs(leg))) * far, 0,"),
("if (hw > 0.002) part(P, B, b, hw * k);","if (hw > 0.002) part(P, B, b, hw * k * (1 - (o.round || 0)));"),
])
edit('src/faces/body.mjs',[
("const top = B.spine[B.spine.length - 1]; top.b.getWorldQuaternion(_hq).multiply(top.r);","const top = B.spine[B.spine.length - 1], fr = 1 - (o.round || 0); top.b.getWorldQuaternion(_hq).multiply(top.r);"),
("rest + b[j]), fore = w * (b[j + 1] + (o.forward || 0) - 0.12 * rest), out = w * (Math.min(6, b[j + 2])","rest + fr * b[j]), fore = w * (fr * b[j + 1] + (o.forward || 0) - 0.12 * rest), out = w * (Math.min(6, fr * b[j + 2])"),
])
edit('masters/v33.0/parts/c_zface.js',[
("alive: 0, shut: 0, elbow: 19, carry: 0, slow: 1.35, leg: 1, level: true, aside: 9, inward: -8 }","alive: 0, shut: 0, elbow: 0, carry: 0, slow: 1.35, leg: 0.5, level: true }"),
("alive: 0, shut: 0, elbow: 0, carry: 0.5, leg: 0.9 }","alive: 0, shut: 0, elbow: 0, carry: 0.5, leg: 0 }"),
])
