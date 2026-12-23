import sys,json; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from lp import *
base()
A0="FILMLIGHT.LAMPS.face=[0.32,0.28,0.24]; FILMLIGHT.LAMPS.key=[0.13,0.11,0.095]; GRADES.LAMPS.glow=0.55; WORLD.gradeOver(null,0)"
for n,pre in (('noglow',"GRADES.LAMPS.glow=0; WORLD.gradeOver(null,0)"),('half',"GRADES.LAMPS.glow=0.55; WORLD.gradeOver(null,0); FILMLIGHT.LAMPS.face=[0.16,0.14,0.12]"),('cool',"FILMLIGHT.LAMPS.face=[0.17,0.165,0.16]; FILMLIGHT.LAMPS.key=[0.09,0.085,0.08]")):
    print(put(LAB,"(()=>{ %s; return 'ok'; })()"%pre,60)[:40]); pic('MB',8.75,'mbt_'+n)
print(put(LAB,"(()=>{ %s; return 'back'; })()"%A0,60)[:40])
