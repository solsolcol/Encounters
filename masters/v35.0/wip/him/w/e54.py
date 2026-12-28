import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; assert s.count(a)==n,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/him.mjs',[
 ("                             kneel, pour      how far down on one knee he is; how far his forearms are out before him (0 to 1) }",
  "                             kneel, pour      how far down on one knee he is; how far his forearms are out before him (0 to 1)\n                             bent, hang       how far he is bent over his knees, getting his breath back (0 to 1), and for how long already; shake: how much his right hand trembles (0 to 1) }"),
 ("m.kneel ? N.eye - 0.62 : N.eye) - 0.03)", "m.kneel ? N.eye - 0.62 : m.bent ? N.eye - 0.50 : N.eye) - 0.03)"),
 ("po: m && m.pour ? 1 : 0, x: 0,", "po: m && m.pour ? 1 : 0, be: m && m.bent ? 1 : 0, bt: 0, x: 0,"),
 ("m && (m.sit || m.kneel) ? [0, 0]", "m && (m.sit || m.kneel || m.bent) ? [0, 0]"),
 ("else if (S.kn > 0.05) want = S.B;", "else if (S.kn > 0.05 || S.be > 0.05) want = S.B;"),
 ("S.po += Math.max(-dt / 0.8, Math.min(dt / 0.9, b)); }", "S.po += Math.max(-dt / 0.8, Math.min(dt / 0.9, b)); S.be += Math.max(-dt / 1.5, Math.min(dt / 1.2, (m && m.bent ? 1 : 0) - S.be)); if (S.be >= 1) S.bt += dt; else if (S.be <= 0) S.bt = 0; }"),
 ("M.pour = c01(S.po);", "M.pour = c01(S.po); M.bent = c01(S.be); M.hang = S.bt; M.shake = c01(+m.shake || 0);"),
])
ed('src/people/himself.mjs',[
 ("  /* HIS FEET ON THE GROUND, WHATEVER HE SITS ON", """  /* BENT OVER HIS KNEES, GETTING HIS BREATH (28 Dec 2026: he had been thrown through a door and "stands at the counter with not a hair out of place"): the end of his own file's Catching_Breath, a runner who has stopped (4.15 to 6.98 s of it), without the five metres he had run; down in a second and a quarter, there his head hanging and coming up again as he breathes, and up again slower than he went down */
  let BN = null; function bows() { if (!P.acts.Bent) { const a = P.acts.Catching_Breath, r = P.acts.Rest; if (!a || !r) return 0; const c = a.getClip().clone(); c.name = 'Bent'; const T = c.tracks.find(t => /Hips\\.position$/.test(t.name)), R0 = r.getClip().tracks.find(t => /Hips\\.position$/.test(t.name)); if (T) { let i = 0; while (i < T.times.length - 1 && T.times[i + 1] <= 4.15) i++; const v = Float32Array.from(T.values), dx = v[i * 3] - (R0 ? R0.values[0] : 0), dz = v[i * 3 + 2] - (R0 ? R0.values[2] : 0); for (let j = 0; j < v.length; j += 3) { v[j] -= dx; v[j + 2] -= dz; } T.values = v; } adds('Bent', c); }
    if (BN === null) { const f = P.bone[Object.keys(P.bone).find(n => /LeftFoot$/.test(n))], v = new THREE.Vector3(), y = (take, t) => { K.pose(P, take, t, true, null, 0, 0); P.group.updateWorldMatrix(true, true); return f.getWorldPosition(v).y - P.group.position.y; }; BN = f ? y('Rest', 1) - y('Bent', 5.6) : 0; } return BN; }
  /* HIS HAND SHAKES (Desmond, in the lift: "Then why is your hand shaking?"): his right forearm alone goes to and fro by less than a degree, eight and twelve times a second as a frightened hand does, never quite evenly; the hand and its fingers stay as his stand has them. Given back before anything else is laid */
  const SH8 = { b: undefined, q: new THREE.Quaternion(), on: false }; function shake(w, t) { if (SH8.b === undefined) SH8.b = P.bone[Object.keys(P.bone).find(n => /RightForeArm$/.test(n))] || null; const b = SH8.b; if (!b) return; if (SH8.on) { b.quaternion.copy(SH8.q); SH8.on = false; } if (!(w > 0.004)) return; SH8.on = true; SH8.q.copy(b.quaternion);
    const e = w * (0.72 + 0.28 * Math.sin(t * 1.9 + 0.6)) * Math.PI / 180, B = P.group.rotation.y, a = e * (0.62 * Math.sin(t * 52.2) + 0.34 * Math.sin(t * 74.1 + 1.1)), c = e * (0.40 * Math.sin(t * 57.8 + 2.0) + 0.22 * Math.sin(t * 81.0)), q = new THREE.Quaternion().setFromAxisAngle(_v.set(Math.cos(B), 0, -Math.sin(B)), a).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(Math.sin(B), 0, Math.cos(B)), c)); b.parent.getWorldQuaternion(_r); b.quaternion.premultiply(_r).premultiply(q).premultiply(_r.invert()); b.updateWorldMatrix(false, true); }
  /* HIS FEET ON THE GROUND, WHATEVER HE SITS ON"""),
 ("ly = kn ? knees() : 0; if (M.pour > 0.004) holds();", "ly = kn ? knees() : 0, be = !kn && M.bent > 0.004 ? M.bent : 0, lb = be ? bows() : 0, bk = be && P.acts.Bent ? smo(be / 0.3) : 0; if (M.pour > 0.004) holds();"),
 ("K.back(P); legs(0); chest(null);", "K.back(P); shake(0); legs(0); chest(null);"),
 ("if (kn) K.put(P, M.x, M.z, M.ry, M.y + ly * smo(kn / 0.25)); const walk", "if (kn) K.put(P, M.x, M.z, M.ry, M.y + ly * smo(kn / 0.25)); if (bk) K.put(P, M.x, M.z, M.ry, M.y + lb * bk); const walk"),
 ("sat ? SIT : kn ? 'Kneel' : go ? walk", "sat ? SIT : kn ? 'Kneel' : bk ? 'Bent' : go ? walk"),
 ("sat ? M.sit : kn ? smo(kn / 0.25) : go ? M.walk", "sat ? M.sit : kn ? smo(kn / 0.25) : bk ? bk : go ? M.walk"),
 ("1.36 * (1 - smo((kn - 0.08) / 0.92)) : go ? tw", "1.36 * (1 - smo((kn - 0.08) / 0.92)) : bk ? 4.15 + smo((be - 0.06) / 0.94) * (1.35 + 1.40 * (0.5 - 0.5 * Math.cos(M.hang * 1.65))) : go ? tw"),
 ("chest(M.chest); K.look(P, M.look, 1, 0.82, 0.01); }", "chest(M.chest); K.look(P, M.look, bk ? 1 - 0.75 * bk : 1, 0.82, 0.01); if (M.shake > 0.004) shake(M.shake, M.t); }"),
])
