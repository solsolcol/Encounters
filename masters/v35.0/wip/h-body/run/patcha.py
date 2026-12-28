# patcha.py : HELD HANDS OUT, WHOLE, AND EVERY ARM THE TAKE'S OWN (elbow by code, forearms rolled, the performer's strokes: a hand came palm forward with it, opening 51.2) (25 Dec 2026, Desk A, with the pictures: "both wrists cross over her lower belly ... it reads as pain in the belly"; Chad's R17 and R20). Her arms hang as her stand has them; fear stays in shoulders, breath, weight and face
import re
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body/enc/'
def edit(p,pairs,cuts=()):
    s=open(H+p,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a); assert n==1,(p,n,a[:110]); s=s.replace(a,b)
    for a,b in cuts:      # from the first text up to the second, which stays
        i=s.index(a); j=s.index(b,i); assert s.count(a)==1,(p,a[:80]); s=s[:i]+s[j:]
    open(H+p,'w',encoding='utf-8').write(s)
edit('src/faces/body.mjs',[
 (" go: 0, arm: 0, held: 0, hd: new Float64Array(2), off: false, near: 9,"," go: 0,"),
 ("(W && W.turn && (W.stand > 0.01 || S.arm > 0.01 || S.held > 0.01))","(W && W.turn && W.stand > 0.01)"),
 ("  const hw = smo(c01(S.held)); if (hw > 0.002) { if (cut) B.hf = false; clasp(P, B, o.arms, hw); } else B.hf = false;\n",""),
 ("const g = ((x.k > 0 ? b[3] : b[4]) * (1 - 0.5 * hw) + (x.k > 0 ? b[4] : b[3]) * 0.5 * hw) * k * D2R;      // (hands that hold one another rise together)\n    own(","const g = (x.k > 0 ? b[3] : b[4]) * k * D2R; own("),
 ("  if (hw > 0.002) part(P, B, b, hw * k * (1 - (o.round || 0)));\n",""),
],[("  { const film = o.seg !== 'play', sd = o.side || 0,","  const F = W && W.turn ? follow("),("  if (W && W.turn && o.hang) { const a =","  if (o.all < 1) {"),("/* HOW AN ARM HANGS (24 Dec 2026","/* HOW THEY STAND (24 Dec 2026"),("/* HANDS HELD, IN FEAR","/* the wrist back where the take had it")])
s=open(H+'src/faces/body.mjs',encoding='utf-8').read(); m=re.search(r"up = W && W\.turn \? c01\(W\.stand - 1\.5 \* W\.walk\) : 0, ",s); assert m; s=s.replace(m[0],''); open(H+'src/faces/body.mjs','w',encoding='utf-8').write(s)
edit('src/faces/cast.mjs',[
 (", 1 from the side or behind: hands held low that look right from before them stand off them from the side, and an arm that opens on a word reaches out at whoever is there.",", 1 from the side or behind, where an arm that opens on a word reaches out at whoever is there."),
 ("const SEEN = [0, 0, 0, 9], seenOf","const SEEN = [0, 0], seenOf"),("SEEN[0] = SEEN[1] = SEEN[2] = 0; SEEN[3] = 9; if","SEEN[0] = SEEN[1] = 0; if"),
 ("SEEN[2] = Math.abs(Math.atan2(x * G[10] - z * G[8], x * G[8] + z * G[10])) / D2R; SEEN[1] = s((SEEN[2] - 40) / 25); if (P.self && P.self.arms) SEEN[3] = overHands(P, E, H, G); return SEEN; };","SEEN[1] = s((Math.abs(Math.atan2(x * G[10] - z * G[8], x * G[8] + z * G[10])) / D2R - 40) / 25); return SEEN; };"),
],[("  /* DOES SOMEBODY ELSE'S HAND LIE OVER HERS IN THE PICTURE?","  /* HOW THEY ARE SEEN (24 Dec 2026")])
edit('src/faces/mix.mjs',[
 (", 'sway', 'elbowLeft', 'forwardLeft', 'outLeft', 'elbowRight', 'forwardRight', 'outRight'], BSPAN = [20, 24, 14, 14, 14, 10, 100, 50, 40, 100, 50, 40]",", 'sway'], BSPAN = [20, 24, 14, 14, 14, 10]"),
 ("the hips to their left in half centimetres; and since H-BODY each arm's own strokes, over an arm at rest: the elbow's bend, the upper arm forward and out (never a hand or a finger). Small by nature","the hips to their left in half centimetres. (Never an arm: tried, and a hand came palm forward with it; the arms are the takes' own.) Small by nature"),
 ("const PB = new Float64Array(12);","const PB = new Float64Array(6);"),("for (let k = 0; k < 12; k++) out[k] = out[k] * (1 - p[1])","for (let k = 0; k < 6; k++) out[k] = out[k] * (1 - p[1])"),
 ("the shoulders up, the chest bowed, the elbows bent and the arms forward, in degrees.","the shoulders up and the chest bowed, in degrees, and the whole of them back on their heels, in centimetres."),
 ("a phone's hands being shown only as their take has them; tiredness,","and neither elbow nor hand moved by it: they are their take's own (Chad's R17 and R20); tiredness,"),
 ("{ terrified: [2.4, 4.0, 10, 3, 3.0, 1], frightened: [1.7, 3.0, 7, 2, 2.5, 1], uneasy: [1.0, 1.2, 3, 1, 1.6, 1], sick: [0.2, 3.0, 5, 1, 0.8, 1], 'near tears': [-0.4, 3.0, 3, 1, 0.5, 1], hurt: [-0.3, 2.6, 3, 1, 0.5, 0.8], ashamed: [-1.0, 3.2, 0, 0, 0, 0.8], tired: [-1.3, 2.0, -4, 0, 0, 0], relieved: [-1.4, -0.6, -3, 0, 0, 0], concerned: [0.2, 1.0, 2, 1, 0.4, 0.6] }","{ terrified: [2.4, 4.0, 3.0], frightened: [1.7, 3.0, 2.5], uneasy: [1.0, 1.2, 1.6], sick: [0.2, 3.0, 0.8], 'near tears': [-0.4, 3.0, 0.5], hurt: [-0.3, 2.6, 0.5], ashamed: [-1.0, 3.2, 0], tired: [-1.3, 2.0, 0], relieved: [-1.4, -0.6, 0], concerned: [0.2, 1.0, 0.4] }"),
 ("for (let i = 0; i < 6; i++) out[i] = out[i] * (1 - w) + (c ? c[i] * (i === 5 ? 1 : (m.k ?? 1) * (P.carry ?? 1)) : 0) * w; }","for (let i = 0; i < 3; i++) out[i] = out[i] * (1 - w) + (c ? c[i] * (m.k ?? 1) * (P.carry ?? 1) : 0) * w; }"),
 ("of the body (H-BODY): `elbow`, how far theirs is bent as an arm hangs, `carry`","of the body (H-BODY): `carry`"),
 (", `arms`, the take their hands are held as in fear ({ take, at, back, out, turn }: body.mjs clasp), `aside` and `inward`, how far off their side an arm hangs and how far in its forearm goes, in degrees (as their clothes let it: measured on their own skin), `level`",", `level`"),
 (" apart = 0, elbow = 25, carry = 1, slow = 1, leg = 0.8, arms = null, aside = 8, inward = 6, level = false }"," apart = 0, carry = 1, slow = 1, leg = 0.8, level = false }"),(" twice, apart, elbow, carry, slow, leg, arms, aside, inward, level }; }"," twice, apart, carry, slow, leg, level }; }"),
])
edit('src/faces/stand.mjs',[(" head: 1, elbow: 0, arms: null })"," head: 1 })"),(" hang: 0, take: P.cur,"," take: P.cur,"),("(1 - 0.45 * Math.min(1, CA[4] / 1.5)), back: CA[4], held: 0,","(1 - 0.45 * Math.min(1, CA[2] / 1.5)), back: CA[2],"),("b = new Float64Array(12), CA = new Float64Array(6)","b = new Float64Array(6), CA = new Float64Array(3)")])
edit('masters/v33.0/parts/c_zface.js',[(" elbow: 17, carry: 1, leg: 0.6, aside: 9, inward: 0,"," carry: 1, leg: 0.6,"),(" shut: 0, elbow: 0, carry: 0, slow: 1.35,"," shut: 0, carry: 0, slow: 1.35,"),(" shut: 0, elbow: 0, carry: 0.5, leg: 0 }"," shut: 0, carry: 0.5, leg: 0 }"),(" arms: { take: 'Cry_Seated', at: 0, lean: 2, back: [-17.8, -8.8], out: [18.8, 21], turn: [55, 41], bend: [9, 13.3] },","")])
edit('src/faces/cast.mjs',[(" bow: turn ? CA[1] : 0, elbow: CA[2], forward: CA[3], hang: P.self.elbow, aside: P.self.aside, inward: P.self.inward, take: P.cur,"," bow: turn ? CA[1] : 0, take: P.cur,"),("(1 - 0.45 * Math.min(1, CA[4] / 1.5)) : 0, back: turn ? CA[4] : 0, arms: P.self.arms, held: turn ? CA[5] : 0, level:","(1 - 0.45 * Math.min(1, CA[2] / 1.5)) : 0, back: turn ? CA[2] : 0, level:"),(" round: turn ? SEEN[1] : 0, side: SEEN[2], near: SEEN[3] });"," round: turn ? SEEN[1] : 0 });"),("BO = new Float64Array(12), CA = new Float64Array(6)","BO = new Float64Array(6), CA = new Float64Array(3)")])
edit('src/faces/cast.mjs',[("the trunk goes with the head, the arms hang as arms do and move on the words, the weight","the trunk goes with the head, the weight"),("Of the person themselves (FACE.person): `elbow`,","Of the person themselves (FACE.person):"),("`carry`, `slow`, `leg`, `arms`. It reads","`carry`, `slow`, `leg`, `level`. The arms are their takes' own. It reads")])
print('patcha: no hands held, every arm the take\'s own')
