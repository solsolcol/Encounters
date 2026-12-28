# patch5.py : her collar bones stay the standing take's while her hands are held (24 Dec 2026): the crying take lets them down by 8 cm, and 21,000 points of her neck and jaw went with them, up to 65 mm: a wider jaw on a thicker neck
import sys
T=sys.argv[1] if len(sys.argv)>1 else '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body/enc'
def edit(p,pairs):
    s=open(T+'/'+p,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a); assert n==1,(p,n,a[:90]); s=s.replace(a,b)
    open(T+'/'+p,'w',encoding='utf-8').write(s)
edit('src/faces/body.mjs',[
("return { s, a, f, h }; }) : []; }","return { a: s.multiply(a), f, h }; }) : []; }"),
("x.b.quaternion.slerp(h.s, w); x.arm.quaternion.slerp(h.a, w); x.fore.quaternion.slerp(h.f, w); x.hand.quaternion.slerp(h.h, w);","toward(x, 'da', x.arm, _q.copy(x.b.quaternion).invert().multiply(h.a), w, fresh); toward(x, 'df', x.fore, h.f, w, fresh); toward(x, 'dh', x.hand, h.h, w, fresh);"),
("const top = B.spine[B.spine.length - 1]; P.group.getWorldQuaternion(_r); _e.setFromQuaternion(","const fresh = !B.hf; B.hf = true; const top = B.spine[B.spine.length - 1]; P.group.getWorldQuaternion(_r); _e.setFromQuaternion("),
("function clasp(P, B, H, w) {","""/* part of the way from a bone's turn to another's, THE SAME WAY ROUND AS THE FRAME BEFORE: an arm that swings as she walks off can stand half a turn from where it was held, and the shorter way round it is then one side in one frame and the other in the next (her left hand went half a metre in a thirtieth of a second: the motion check). `fresh`: the first frame of it takes the shorter way */
function toward(x, k, b, to, w, fresh) {
  const D = _d.copy(to).multiply(_w.copy(b.quaternion).invert()), p = x[k] || (x[k] = new T.Quaternion()); if (fresh ? D.w < 0 : D.x * p.x + D.y * p.y + D.z * p.z + D.w * p.w < 0) D.set(-D.x, -D.y, -D.z, -D.w); p.copy(D);
  const s = Math.hypot(D.x, D.y, D.z); if (s < 1e-7) return; const a = Math.atan2(s, D.w) * w, f = Math.sin(a) / s; b.quaternion.premultiply(_p.set(D.x * f, D.y * f, D.z * f, Math.cos(a)));
}
function clasp(P, B, H, w) {"""),
("{ const a = o.arms && o.held > 0.25 ? up * smo(c01((o.held - 0.25) / 0.2)) : 0, r = cut ? 9 : Math.max(0, d); S.held += Math.max(-r / 0.35, Math.min(r / 1.1, a - S.held)); }","{ const a = o.arms && o.held > 0.25 ? Math.min(up, smo(c01((S.stand - 0.3) / 0.4))) * smo(c01((o.held - 0.25) / 0.2)) : 0, H = S.hd; if (cut) { H[0] = a; H[1] = 0; } else if (d > 0) near(H, 0, a, a > H[0] ? 4.5 : 11, d); S.held = c01(H[0]); }      // (hands come together once they have come to a stand, over a second, and part in a third of one as they go: a spring, so a stop of half a second in a walk is no jolt)"),
("held: 0, stand: 0, f: new Float64Array(6)","held: 0, hd: new Float64Array(2), stand: 0, f: new Float64Array(6)"),
("if (hw > 0.002) clasp(P, B, o.arms, hw);","if (hw > 0.002) { if (cut) B.hf = false; clasp(P, B, o.arms, hw); } else B.hf = false;"),
("bow = Math.max(-0.2, Math.min(0.9, _e.x - 0.05)) * w;","lean = Math.max(-0.2, Math.min(0.9, _e.x - 0.05)), bow = (lean > 0 ? 1.2 * lean : lean) * w;"),
("laid from the collar bones down over whatever\n   take the body stands in:","laid from the shoulder joints down, as that take holds them against the chest, over whatever\n   take the body stands in (THE COLLAR BONES STAY WHERE THE BODY STANDS: hers in tears let the shoulders down by eight centimetres, and the skin of her neck and jaw went with them, up to 65 mm: a wider jaw on a thicker neck, seen in the pictures):"),
])
edit('masters/v33.0/parts/c_zface.js',[
("arms: { take: 'Cry_Seated', at: 0, back: -3, out: [1, 12], turn: [62, 50], bend: [-26, -16] }","arms: { take: 'Cry_Seated', at: 0, back: [-10, -5], out: [-1.5, 12.3], turn: [81, 49], bend: [-23, -12.5] }"),
])
