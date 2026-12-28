# supper5.py: THE SUPPER'S FIFTH STAGING, laid in my copy as a stand-in (MOVE, HIM and LENS carry it after the pictures)
import os
P='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def ed(f, pairs):
    s=open(P+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1, (f, s.count(a), a[:90]); s=s.replace(a,b)
    os.remove(P+f); open(P+f,'w',encoding='utf-8').write(s); print(f, len(pairs))
ed('b_zvillage.js',[
 ("setAt(-1.6, 98.2, Math.PI / 2, lit54v({ map: mTop.map, roughness: 0.4 }, 0.17, 0.50), 0.445); solidBox(1.76, 1.2, 1.24, -1.6, 0.6, 98.2);","setAt(-1.6, 98.2, 0, lit54v({ map: mTop.map, roughness: 0.4 }, 0.17, 0.50), 0.445); solidBox(1.24, 1.2, 1.76, -1.6, 0.6, 98.2);")])
ed('b_worldv_village.js',[
 ("tab(-1.6, 98.2, Math.PI / 2), Y, q, 2).plate(0.42, -0.02, 0, true).spoon(0.42, -0.03, 2.5).tissue(0.44, 0.03, 0.02).plate(0.10, 0.165).plate(0.102, 0.169, 0.0128).spoon(0.10, 0.165, 0.7, 0.034).cup(-0.12, 0.25, 5.4).cup(0.04, -0.245, 1.1).pack(0.16, -0.075, 0.5).tissue(0.27, 0.10).bowl(-0.19, -0.09).sticks(-0.19, -0.09, 0.9, 0.062).cup(-0.46, 0.06, 3.6);",
  "tab(-1.6, 98.2, 0), Y, q, 2).plate(0.33, 0.06).plate(0.332, 0.064, 0.0128).spoon(0.33, 0.06, 0.7, 0.034).cup(0.10, 0.13, 5.4).bowl(-0.34, 0.07).sticks(-0.34, 0.07, 0.9, 0.062).cup(-0.10, 0.10, 1.1).plate(0.02, -0.17, 0, true).spoon(0.02, -0.18, 2.5).tissue(0.05, -0.12, 0.02).pack(-0.24, -0.22, 0.5).tissue(0.24, -0.20).cup(0.45, -0.21, 3.6);")])
