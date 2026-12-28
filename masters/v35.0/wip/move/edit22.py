"""edit22.py: who talks at the table talks with one hand, which goes up beside the body and over the board from above; nothing of anybody in the table"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
Y.rep("the hands flat on the thighs as the take has them; and the library's seated talk (Sit_Talk) while they speak, from a moment of it at which both hands are over the table's top: [the second it begins at, how fast]. The trunk turns from the waist,",
"the hands flat on the thighs as the take has them; and while they speak one arm of the library's seated talk over it (Sit_Say, tools/onearm.mjs: the hand comes up beside the body and goes over the table from above; both arms of that talk went through the board): how long after the line's first word the arm sets off. The trunk turns from the waist,",'words')
Y.rep("const SITTALK = { bn54o1: [5.2, 1.0], rs54o1: [0.1, 0.75] },","const SITSAY = { bn54o1: -0.15, rs54o1: -0.05 },",'table')
Y.rep("{ fallCurve(P, 'Sit_Stool'); fallCurve(P, 'Sit_Talk'); }      // (both soles on the ground, whichever take has him)","{ fallCurve(P, 'Sit_Stool'); fallCurve(P, 'Sit_Say'); }      // (both soles on the ground, whichever take has him)",'curves')
Y.cut("      let k = 0, s = 0; for (const key in SITTALK)","    }\n    /* THE TWO NEAREST GIVE WAY","""      let k = 0, s = 0; const A = P.acts.Sit_Say, d = A ? A.getClip().duration : 0; if (A) for (const key in SITSAY) { if (T[key] == null || !LINES[key] || WHO_KEY[LINES[key][0]] !== n) continue; const a = T[key] + SITSAY[key], w = smo(c01((t - a + 0.3) / 0.3)) * smo(c01((a + d + 0.3 - t) / 0.3)); if (w > k) { k = w; s = Math.max(0, Math.min(d - 1e-3, t - a)); } }
      pose(P, 'Sit_Stool', restSec(P, t), true, k > 0.001 ? 'Sit_Say' : null, k, s);
""",'say')
Y.done()
p='/tmp/claude-0/s/917798009212/scratchpad/ag/move/t2/masters/v32.0/people/moves.sh'; s=open(p,encoding='utf-8').read()
a="""  L=$(node $T/seatlay.mjs "$W/$n.a.glb" "$W/$n.glb" Sitting_Answering_Questions Sit_Talk seat=0.445 press=$P feet=$F drop=Sitting_Answering_Questions); echo "$L" | head -1 | cut -c1-90; done
"""
assert s.count(a)==1
s=s.replace(a,"""  L=$(node $T/seatlay.mjs "$W/$n.a.glb" "$W/$n.b.glb" Sitting_Answering_Questions Sit_Talk seat=0.445 press=$P feet=$F drop=Sitting_Answering_Questions); echo "$L" | head -1 | cut -c1-90
  # (while they speak: one arm of that talk alone, the other hand stays on its thigh; brought up beside the body, over the table from above, and back: nothing in the board, whose edge is 32.5 cm before the seat's middle: tools/onearm.mjs)
  if [ $n = benny ]; then A="way=0:6.4,1.7:8.3,3.4:6.4 rise=0.7 fall=0.8"; else A="way=0:6.4,1.0:7.6,2.05:6.4 rise=0.65 fall=0.75"; fi
  L=$(node $T/onearm.mjs "$W/$n.b.glb" "$W/$n.glb" Sit_Stool Sit_Talk Sit_Say $A board=0.325,0.7375,0.7725 drop=Sit_Talk); echo "  $n $(echo "$L" | head -1 | cut -c1-200)"; done
""")
s=s.replace("Sit_Stool and Sit_Talk to him and to Auntie Rose.","Sit_Stool and Sit_Say to him and to Auntie Rose.")
s=s.replace("benny:Sit_Talk rose:Hurry_Own rose:Sit_Stool rose:Sit_Talk","benny:Sit_Say rose:Hurry_Own rose:Sit_Stool rose:Sit_Say")
open(p,'w',encoding='utf-8').write(s)
