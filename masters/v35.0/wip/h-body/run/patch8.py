# patch8.py : what the second blind judge threw out (24 Dec 2026, judge-b8): no lift of a foot that opens (16 mm bent a straight knee 23 degrees: "both of them sink at the knees together"), a third of a feeling's shoulders ("shrugs", "close under the jaw"), a gentler elbow ("a nick and a dent in the skin at her elbow"), nothing aside in the closest pictures ("cut by the left edge")
import io
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body/enc/'
def ed(p,L):
    s=open(H+p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(p,s.count(a),a[:100]); s=s.replace(a,b)
    open(H+p,'w',encoding='utf-8').write(s)
ed('src/faces/body.mjs',[
 ("the other a third of the way where the hips go far; each lifted a little and set down, on its own heel, never slid; and back\n   again when they look back. `gone`: how far a foot is lifted now */",
  "the other a third of the way where the hips go far; each turns ON ITS OWN HEEL, the toes let up by five degrees as they go and set down again, and back\n   again when they look back. (The whole foot lifted by as little as sixteen millimetres bent a leg that stands nearly straight by twenty-three degrees: a judge saw \"both of them sink at the knees together\".) `up`: the toes, now */"),
 ("L.up = 0.016 * Math.sin(Math.PI * L.step);","L.up = 5 * Math.sin(Math.PI * L.step);"),
 ("if (L.up) L.w.y += L.up; hold(L, 1); if (L.yw) L.q.premultiply(_q.setFromAxisAngle(_up, L.yw * D2R));","hold(L, 1); if (L.yw) L.q.premultiply(_q.setFromAxisAngle(_up, L.yw * D2R)); if (L.up) { P.group.getWorldQuaternion(_r); L.q.premultiply(_q.setFromAxisAngle(_x.set(1, 0, 0).applyQuaternion(_r).applyAxisAngle(_up, L.yw * D2R), -L.up * D2R)); }"),
  ("bow = (lean > 0 ? 1.2 * lean : lean) * w;","bow = (lean > 0 ? (H.lean || 1.2) * lean : lean) * w;"),
 ("({ take, at: its second, back, out, turn, bend:","({ take, at: its second, lean: how many times her chest's bow the arms hang back by (1.2: straight down), back, out, turn, bend:"),
 ("1 - 0.75 * (o.close || 0)); if (stood)","Math.max(0, 1 - 1.3 * (o.close || 0))); if (stood)"),
])
ed('src/faces/mix.mjs',[
 ("Ours at about two thirds, since a phone's hands are shown only as their take has them; tiredness,","Ours at half of the chest's and a third of the shoulders' and the elbows' (at two thirds a blind judge read a shrug, shoulders \"close under the jaw\", and her skin creased at the elbow), a phone's hands being shown only as their take has them; tiredness,"),
 ("terrified: [6.0, 4.6, 30, 6, 3.0, 1], frightened: [4.6, 3.4, 20, 4, 2.5, 1], uneasy: [3.0, 1.2, 8, 1, 1.6, 1], sick: [0.6, 3.0, 12, 2, 0.8, 1], 'near tears': [-0.4, 3.2, 6, 1, 0.5, 1], hurt: [-0.3, 2.6, 6, 1, 0.5, 0.8],","terrified: [2.4, 4.0, 10, 3, 3.0, 1], frightened: [1.7, 3.0, 7, 2, 2.5, 1], uneasy: [1.0, 1.2, 3, 1, 1.6, 1], sick: [0.2, 3.0, 5, 1, 0.8, 1], 'near tears': [-0.4, 3.0, 3, 1, 0.5, 1], hurt: [-0.3, 2.6, 3, 1, 0.5, 0.8],"),
 ("concerned: [0.6, 1.0, 5, 1, 0.4, 0.6]","concerned: [0.2, 1.0, 2, 1, 0.4, 0.6]"),
])
ed('masters/v33.0/parts/c_zface.js',[("elbow: 27, carry: 1, leg: 0.75,","elbow: 17, carry: 1, leg: 0.6,"),("arms: { take: 'Cry_Seated', at: 0, back: [-10, -5], out: [-1.5, 12.3], turn: [81, 49], bend: [-23, -12.5] }","arms: { take: 'Cry_Seated', at: 0, lean: 2, back: [-17.8, -8.8], out: [18.8, 21], turn: [55, 41], bend: [9, 13.3] }")])
print('patch8: no foot lifted, a third of the shoulders, a gentler elbow, nothing aside up close')
