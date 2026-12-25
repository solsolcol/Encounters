KEY = 'e4c1'
S = 'e4c1.js'
E = [
# Pong at the wheel: his arms stood straight out from his shoulders, his fingers short of the rim, his back a hand's length inside the seat. He sits in the seat now, his back against it, his shoulders square and come forward to the wheel, his elbows bent, his hands low on the rim
(S, "    const PK_WHEEL = { x: 0.385, y: 1.275, z: -0.66, r: 0.18, tilt: -0.37 };\n",
"""    const PK_WHEEL = { x: 0.385, y: 1.275, z: -0.66, r: 0.18, tilt: -0.37, at: -0.5 };      // (v35.0: `at`: how high on the rim, 1 its top: at eight and four, where a man's hands lie on a long road)
"""),
(S, "        const o3 = new THREE.Object3D(), ux = sx * Wh.r * 0.87, uy = Wh.r * 0.5;\n",
"""        const o3 = new THREE.Object3D(), ux = sx * Wh.r * (Wh.at != null ? Math.sqrt(1 - Wh.at * Wh.at) : 0.87), uy = Wh.r * (Wh.at != null ? Wh.at : 0.5);
"""),
(S, "          P.grip = wheelGrip(yard.pickup, PK_WHEEL); driverSync(); } });\n",
"""          /* (v35.0: his seat's back leans fourteen degrees and he sat upright a hand's length inside it, from where the rim lay beyond his arms' reach. Laid back with it and brought forward out of it, his hips at the height they had; what is left between his shoulders and the wheel is DRIVE5's) */
          P.group.rotation.x = DRIVE5.back; P.group.position.set(CAB_SEAT.x, DRIVE5.up, CAB_SEAT.z - DRIVE5.out); P.drive = { car: yard.pickup };
          P.grip = wheelGrip(yard.pickup, PK_WHEEL); driverSync(); } });
"""),
(S, "        P.mixer.update(wdt);\n        if (P.head) {\n          if (!P.headWrote)", "        P.mixer.update(wdt);\n        if (P.drive) driveSit(P);\n        if (P.head) {\n          if (!P.headWrote)"),
(S, "        if (P.arms) for (const sd in P.arms) { const a = P.arms[sd]; if (a.wrote) { a.up.quaternion.copy(a.wUp); a.fore.quaternion.copy(a.wFore); } }\n",
"""        if (P.arms) for (const sd in P.arms) { const a = P.arms[sd]; if (a.wrote) { a.up.quaternion.copy(a.wUp); a.fore.quaternion.copy(a.wFore); } }
        if (P.drive && P.drive.on) P.drive.b.forEach((b, i) => b.quaternion.copy(P.drive.q[i]));
"""),
(S, "Math.max(0, Math.abs(dyw) - 0.45) * 0.55 * Math.min(1, P.lookW);", "Math.max(0, Math.abs(dyw) - 0.45) * (P.drive ? 0.25 : 0.55) * Math.min(1, P.lookW);      // (v35.0: a driver's chest stays with his hands)"),
(S, "    function gripTick(P) {\n",
"""    /* A DRIVER IN HIS SEAT (v35.0): his sitting take turns his chest a sixth of a circle aside and holds one shoulder back; a man driving sits square to the road, and reaches for the wheel from his shoulder blades. Laid on the take each frame, before his look and his arms: the chest turned square to the car (`turn`, how much of it: a little of the take's own
       sway stays), each collar bone laid forward (`fwd`, radians from straight aside: some six centimetres at the shoulder). ABSOLUTE and undone before the mixer runs again, as the arms are; no wrist and no hand touched */
    const DRIVE5 = { back: 0.18, up: 0.056, out: 0.338, turn: 0.9, fwd: 0.6 };
    function driveSit(P) {
      const D = P.drive, A = P.arms; if (!A || !A.Left || !A.Right) return;
      if (!D.b) { const f = (re) => { let o = null; P.group.traverse(b => { if (!o && b.isBone && re.test(b.name)) o = b; }); return o; }; D.b = [f(/Spine1(_\\d+)?$/), f(/LeftShoulder(_\\d+)?$/), f(/RightShoulder(_\\d+)?$/)]; D.q = D.b.map(() => new THREE.Quaternion()); if (D.b.some(b => !b)) { console.warn('e4c1: a driver without his chest or his collar bones', P.o); P.drive = null; return; } }
      D.b.forEach((b, i) => D.q[i].copy(b.quaternion)); D.on = true;
      const turn = (b, ax, a) => { b.updateWorldMatrix(true, false); b.getWorldQuaternion(_iqa); b.parent.getWorldQuaternion(_iqb); b.quaternion.copy(_iqb.invert().multiply(_iqp.setFromAxisAngle(ax, a).multiply(_iqa))); };
      P.spine.getWorldQuaternion(_iqp); _iu.set(0, 1, 0).applyQuaternion(_iqp); _iv.set(1, 0, 0).applyQuaternion(_iqp); _ig.set(0, 0, 1).applyQuaternion(_iqp);      // (his chest's up, his left, his front)
      for (const [b, a, k] of [[D.b[1], A.Left, 1], [D.b[2], A.Right, -1]]) { a.up.getWorldPosition(_ia); b.getWorldPosition(_ib); _ia.sub(_ib); turn(b, _iu, k * (Math.atan2(_ia.dot(_ig), k * _ia.dot(_iv)) - DRIVE5.fwd)); }
      D.car.getWorldQuaternion(_iqp); _iu.set(0, 1, 0).applyQuaternion(_iqp); _iv.set(1, 0, 0).applyQuaternion(_iqp); _ig.set(0, 0, 1).applyQuaternion(_iqp);
      A.Left.up.getWorldPosition(_ia); A.Right.up.getWorldPosition(_ib); _ia.sub(_ib); turn(D.b[0], _iu, DRIVE5.turn * Math.atan(_ia.dot(_ig) / _ia.dot(_iv)));
    }
    function gripTick(P) {
"""),
# ending B: the lens sits a hand's breadth from his face now, and a quick shake of his head (8 cm in half a second, his own take's) swung the whole picture with a jolt
(S, "T.cab + 10.2)));\n        gaze(cast.pongCab, tk > 0.5, CAB_GLANCE);\n        fLens(cabLens());\n        camAt(cabEye(...CAB_EYE), lp3(cabEye(-0.32, 1.45, -3.0), faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)), tk));\n",
"T.cab + 10.2)));\n        gaze(cast.pongCab, tk > 0.5, CAB_GLANCE);\n        fLens(cabLens());\n        camAt(cabEye(...CAB_EYE), lp3(cabEye(-0.32, 1.45, -3.0), lp3(cabEye(0.447, 1.672, 0.015), faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)), 0.6), tk));      // (v35.0: where his face rests, and three fifths of what it does: v25.5, a picture never hangs on a living head)\n"),
]
T = [(S, "    function driveSit(P) {\n", "    window.__DR = DRIVE5; window.__PW = () => PK_WHEEL;\n    function driveSit(P) {\n")]
