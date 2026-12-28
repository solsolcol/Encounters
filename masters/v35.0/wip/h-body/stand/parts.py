# parts.py <root> : this piece's changes in the chapter's parts (the ankles' heights and the arm that pulls the case)
import sys,json,os
R=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))
def ed(p,L):
    s=open(R+'/'+p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(p,s.count(a),a[:100]); s=s.replace(a,b)
    open(R+'/'+p,'w',encoding='utf-8').write(s)
ed('masters/v33.0/parts/c_yfilm.js',[("K = kap(t), hold = smo(c01((t - W.tb) / 0.2)) * smo(c01((W.te - t) / 0.2)); if (!(hold > 0) || !(N > 0)) return;",
 "K = kap(t), hold = smo(c01((t - W.tb) / 0.2)) * Math.max(smo(c01((W.te - t) / 0.2)), smo(c01(W.step(t).w / 0.12))); if (!(hold > 0) || !(N > 0)) return;      // (the last step of a turn: held to its print until the walk has gone out of the pose; let go a fifth of a second before the end, the foot went on with the stride, 6 cm past where it stands, and was pulled back: 25 Dec 2026)"),
 ("a.set(-0.15, -0.42, -0.22)","a.set(-0.09, -0.42, -0.22)"),
 ("          if ((n || fast) && ((n && (sum / n > (3 + 110 * d) * RADS || mx > (14 + 520 * d) * RADS)) ||","          const tk = sameTake ? 1 : 0.3;      // (a change of take is eased from a third of that: since her stand and her talk were brought near one another (24 Dec 2026, tools/carriage.mjs) the step between them was too small for the rule and still went in one frame, her hands by four centimetres)\n          if ((n || fast) && ((n && (sum / n > tk * (3 + 110 * d) * RADS || mx > tk * (14 + 520 * d) * RADS)) ||")])
ed('src/faces/cast.mjs',[("Math.max(-1, Math.min(p[1] > _fcV.y + 0.05 * _fcL ? 1 : 0.5, pt / 0.24)) * k]; }      // (what is no higher than their own eyes never rolls them up past half way: in a bow the eyes go down with the head)",
 "Math.max(-1, Math.min(0.5 + 0.5 * smo(c01(((p[1] - _fcV.y) / Math.max(1e-3, _fcL) - 0.02) / 0.06)), pt / 0.24)) * k]; }      // (what is no higher than their own eyes never rolls them up past half way: in a bow the eyes go down with the head. The half given back over three degrees, not at one height: her eyes went up five degrees in one picture as his face crossed it, 24 Dec 2026)")])
ed('masters/v33.0/parts/c_yfilm.js',[("0.958 + 0.24 * smo(c01((q - tG + 0.40) / 0.55))","0.958 + 0.24 * smo(c01((q - tG + 0.48) / 0.55))")])      # her hand drawn back from the door a twelfth of a second sooner: her elbows are more open in the hurry now
q=H+'/ank.json'
if os.path.exists(q):
    A=json.load(open(q)); ed('masters/v33.0/parts/b_worldz_people.js',[("0.135], ank: 0.129 }","0.135], ank: %.3f }"%A['cheryl']),("0.070], ank: 0.178 }","0.070], ank: %.3f }"%A['zav'])])
