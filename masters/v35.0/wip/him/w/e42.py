import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
n=open('/tmp/claude-0/s/917798009212/scratchpad/ag/him/near/kneel10.mjs',encoding='utf-8').read()
p=R+'src/people/himsit.mjs'; s=open(p,encoding='utf-8').read(); assert 'KNEEL' not in s
s+="""/* ON ONE KNEE (28 Dec 2026, MAIN: "D: one knee on the road beside Uncle Benny, his face at the old man's height"): episode 5 chapter 4's own `Kneel_Stand` (Jason's, Meshy's), laid on his bones the same way: the right knee on the ground, the left foot before him, one hand hanging by the knee, the other forearm across the thigh; it ends standing, so played the other way it is a man going down on a knee.
     node tools/retarget.mjs assets/p54jason.glb assets/p55zav.glb <out> Kneel_Stand same --hips;  node tools/takenum.mjs <out> Kneel_Stand 10 KNEEL */
"""+n; open(p,'w',encoding='utf-8').write(s); print('ok himsit')
ed('src/people/him.mjs',[
 ("on his feet unless it says `sit`, turned to `ry` as he is found there", "on his feet unless it says `sit` (or `kneel: true`: on one knee, down in a second and a quarter where `cut: false`; or `pour: true`: standing, both forearms held out before him, for a picture from behind his shoulder), turned to `ry` as he is found there"),
 ("                             take, t }\n", "                             take, t\n                             kneel, pour      how far down on one knee he is; how far his forearms are out before him (0 to 1) }\n"),
 ("(m.eye != null ? m.eye : (m.sit ? N.eye - 0.42 : N.eye) - 0.03)", "(m.eye != null ? m.eye : (m.sit ? N.eye - 0.42 : m.kneel ? N.eye - 0.62 : N.eye) - 0.03)"),
 ("go: false, gA: 0, off: 0,", "go: false, gA: 0, off: 0, kn: m && m.kneel ? 1 : 0, po: m && m.pour ? 1 : 0,"),
 ("    /* the chest after the look, late */\n", "    /* down on a knee, or his forearms out before him: gone over to at a man's own pace, not by a share a frame */\n    { const a = (m && m.kneel ? 1 : 0) - S.kn, b = (m && m.pour ? 1 : 0) - S.po; S.kn += Math.max(-dt / 1.1, Math.min(dt / 1.25, a)); S.po += Math.max(-dt / 0.8, Math.min(dt / 0.9, b)); }\n    /* the chest after the look, late */\n"),
 ("M.take = m.take || null;", "M.take = m.take || null; M.kneel = c01(S.kn); M.pour = c01(S.po);"),
])
ed('src/people/himself.mjs',[
 ("import { SITUP } from './himsit.mjs';", "import { SITUP, KNEEL } from './himsit.mjs';"),
 ("  function seats() { if (P.acts[SIT] || !P.acts.Rest) return; const a = P.mixer.clipAction(clipOf(SIT, SITUP)); a.enabled = true; a.setEffectiveWeight(0); a.play(); P.acts[SIT] = a; P.w[SIT] = 0; }",
  """  const adds = (name, clip) => { const a = P.mixer.clipAction(clip); a.enabled = true; a.setEffectiveWeight(0); a.play(); P.acts[name] = a; P.w[name] = 0; };
  function seats() { if (P.acts[SIT] || !P.acts.Rest) return; adds(SIT, clipOf(SIT, SITUP)); }
  /* on one knee: the ground is where his front foot stands, as it does when he stands (the take's own hips are another man's) */
  let KN = null; function knees() { if (!P.acts.Kneel) { if (!P.acts.Rest) return 0; adds('Kneel', clipOf('Kneel', KNEEL)); } if (KN === null) { const f = P.bone[Object.keys(P.bone).find(n => /LeftFoot$/.test(n))], v = new THREE.Vector3(), y = (take, t) => { K.pose(P, take, t, true, null, 0, 0); P.group.updateWorldMatrix(true, true); return f.getWorldPosition(v).y - P.group.position.y; }; KN = f ? y('Rest', 1) - y('Kneel', 0.1) : 0; } return KN; }
  /* his forearms out before him (the arms his own seated take has at 9.4 s, on his own stand): a bowl between his hands is seen past his shoulder, and his back and his arms hide the hands */
  function holds() { if (P.acts.Hold || !P.acts.Rest || !P.acts.Chair_Sit_Idle_M) return; const c = P.acts.Chair_Sit_Idle_M.getClip(), one = c.clone(); one.tracks = c.tracks.map(t => { const n = t.getValueSize(), i = t.createInterpolant ? t.createInterpolant(new Float32Array(n)) : null, v = i ? Array.from(i.evaluate(9.4)) : Array.from(t.values.slice(0, n)); return new t.constructor(t.name, [0], v); }); adds('Hold', armsIn(THREE, (P.acts.Rest_In || P.acts.Rest).getClip(), one, 1, 'Hold')); }"""),
 ("    if (M.sit > 0.004) seats();\n", "    if (M.sit > 0.004) seats(); const kn = M.kneel > 0.004 ? M.kneel : 0, ly = kn ? knees() : 0; if (M.pour > 0.004) holds();\n"),
 ("M.eye - 0.075 - h.y); } const walk =", "M.eye - 0.075 - h.y); } if (kn) K.put(P, M.x, M.z, M.ry, M.y + ly * smo(kn / 0.25)); const walk ="),
 ("true, sat ? SIT : go ? walk : null, sat ? M.sit : go ? M.walk : 0, sat ? sitAt(M.t) : tw);", "true, sat ? SIT : kn ? 'Kneel' : go ? walk : M.pour > 0.004 ? 'Hold' : null, sat ? M.sit : kn ? smo(kn / 0.25) : go ? M.walk : M.pour > 0.004 ? smo(M.pour) : 0, sat ? sitAt(M.t) : kn ? 0.10 + 0.05 * Math.sin(M.t * 1.9) + 1.36 * (1 - smo((kn - 0.08) / 0.92)) : go ? tw : restNow(M.t));"),
])
