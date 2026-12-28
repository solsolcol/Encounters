KEY = 'e4c3'
Z = 'c_zfx.js'; S = 'y_stage.js'
import os
SKIN = open(os.path.join(os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/edits', '../hand/skin.part.js'), encoding='utf-8').read()
E = [
(Z, "    function myArmsMake(api) {\n", SKIN + "    function myArmsMake(api) {\n"),
(Z, "      MYARMS.G = G; MYARMS.P = P; return P;\n", "      MYARMS.G = G; MYARMS.P = P;\n      { const As = armsOf(P); if (As && As.R) for (const sm of skins) if (sm.skeleton.bones.indexOf(As.R.hand) >= 0) palmSkin(P, As.R, sm); }\n      return P;\n"),
(Z, "    function openHandAt(eye, ya) {\n      const fx = -Math.sin(ya), fz = -Math.cos(ya), rx = Math.cos(ya), rz = -Math.sin(ya);\n      return [eye[0] + fx * OPENHAND.fwd + rx * OPENHAND.right, eye[1] - OPENHAND.down, eye[2] + fz * OPENHAND.fwd + rz * OPENHAND.right];\n    }\n",
"""    function openHandAt(eye, ya, o = OPENHAND) {
      const fx = -Math.sin(ya), fz = -Math.cos(ya), rx = Math.cos(ya), rz = -Math.sin(ya);
      return [eye[0] + fx * o.fwd + rx * o.right, eye[1] - o.down, eye[2] + fz * o.fwd + rz * o.right];
    }
    /* A HAND THAT LIES OPEN (v35.0, R240; his R20: straight, together, the thumb alongside). It was the engine's prayer hand curled: the first two fingers in a V, the last two seen end on as stumps, the thumb standing off. Laid now from the hand as the engine closes it, each finger by its own numbers, worked out on
       this rig's own joints: turned in the palm's plane until the four lie side by side (radians toward the middle finger), each joint opened to a slight cup (the middle joints stood 45 degrees up out of the palm, they stand 20 to 30), the thumb brought in beside the first finger; and the fingers a
       third thicker, which the model draws half as wide as a man's (this copy's own bones, put back as they were for the bowl's grip). Taken off by armsBack as every laid pose is */
    const OPENFIN = [['Index', 0.18, [0.02, 0.02, 0]], ['Middle', 0, [-0.02, -0.24, -0.05]], ['Ring', -0.08, [0.05, -0.26, -0.05]], ['Pinky', -0.24, [0.10, -0.26, -0.05]]], OPENTH = [0.66, 0, 0.05], OPENWIDE = 1.3;
    function openWide(P, w) { for (const F of OPENFIN) { const b = P.bone['RightHand' + F[0] + '1']; if (b) b.scale.set(w, 1, w); } MYARMS.wide = w !== 1; }
    function openFingers(P) {
      const As = armsOf(P), a = As && As.R; if (!a) return; if (MYARMS.wide) openWide(P, 1);
      curlFingers(P, 'R', 0); if (!a.fing || !a.fing.length) return;                       // (every joint's own turn kept, for armsBack; none of them moved)
      if (!a.openTh) a.openTh = [1, 2, 3].map(i => ({ b: P.bone['RightHandThumb' + i], q: new THREE.Quaternion(), i })).filter(F => F.b);
      for (const F of a.openTh) F.q.copy(F.b.quaternion); a.fingRest = a.openTh;
      a.hand.updateWorldMatrix(true, true); a.hand.getWorldQuaternion(_hq); _hf.copy(a.fL).applyQuaternion(_hq).normalize(); _hn.copy(a.nL).applyQuaternion(_hq).normalize(); _ha.crossVectors(_hf, _hn).normalize();
      const turn = (b, ax, an) => { if (!b || !an) return; _hq.setFromAxisAngle(ax, an); b.parent.getWorldQuaternion(_hq2); b.quaternion.premultiply(_hq2).premultiply(_hq).premultiply(_hq2.invert()); };
      for (const [nm, add, cu] of OPENFIN) { turn(P.bone['RightHand' + nm + '1'], _hn, add); for (let i = 1; i <= 3; i++) turn(P.bone['RightHand' + nm + i], _ha, cu[i - 1]); }
      for (const F of a.openTh) turn(F.b, _hn, OPENTH[F.i - 1]);
      openWide(P, OPENWIDE);
    }
"""),
(Z, "    function myOpenHand(api, eye, ya, k) {\n      if (!eye || !(k > 0.001)) { if (MYARMS.petal) MYARMS.petal.visible = false; return; }\n",
    "    function myOpenHand(api, eye, ya, k, o = OPENHAND) {\n      if (!eye || !(k > 0.001)) { if (MYARMS.petal) MYARMS.petal.visible = false; if (MYARMS.wide && MYARMS.P) openWide(MYARMS.P, 1); return; }\n"),
(Z, "      const ke = smo(c01(k)), at = openHandAt(eye, ya), lo = ", "      const ke = smo(c01(k)), at = openHandAt(eye, ya, o), lo = "),
(Z, "      curlFingers(P, 'R', OPENHAND.curl);\n", "      openFingers(P);\n      if (o.bare) { if (MYARMS.petal) MYARMS.petal.visible = false; return; }\n"),
# the fourth ending's still hand: his own open palm, looked at, and it does not move
(S, "          handStill(kH);\n", """          /* (v35.0, R240: that hand was a claw at the frame's foot, its wrist bent, seen from the one side it was never made to be seen from. He looks at his hand as a man does who wants to see whether it is his: open before him, palm up, as it lies in the last picture of the chapter with a petal on it; and it does
             not move) */
          { const yS = yawMix(yN + drift, yP, kP); myArmsAt(api, D_SIT, yS, null, 0, 0, t, false); myOpenHand(api, D_SIT, yS, kH, STILLHAND); }
"""),
(S, "          if (FL.shot !== 'd4') { FL.shot = 'd4'; handStill(0);", "          if (FL.shot !== 'd4') { FL.shot = 'd4'; myOpenHand(api, D_SIT, 0, 0); myArmsAt(api, D_SIT, 0, null, 0, 0, t, false); handStill(0);"),
(S, "    const D_SIT = [2.55, HF + KNEEL.y, HIN.zN + 12.3];\n", "    const D_SIT = [2.55, HF + KNEEL.y, HIN.zN + 12.3];\n    const STILLHAND = { fwd: 0.31, down: 0.21, right: 0.035, bare: true };      // (where his open hand is held for him to look at, higher than the last picture's: the chant's words stand under it)\n"),
# drawn once behind his eyes under the ending's first black, so its shading is built where nothing is seen (as the close does)
(S, "        const T = ENDT.D, Ph = cast.phoH;\n", "        const T = ENDT.D, Ph = cast.phoH;\n        if (t < 0.7) myArmsAt(api, EK, 0, t < 0.6 ? [EK[0], EK[1] - 0.6, EK[2]] : null, 0, 0, t, t < 0.6);                // (v35.0: his own arms' shading built under the ending's first black, for his still hand)\n"),
]
T = [(Z, "    function openWide(P, w) {", "    window.__OH = { OPENFIN, OPENTH, OPENHAND };\n    function openWide(P, w) {")]
