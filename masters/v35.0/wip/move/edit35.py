"""edit35.py: Auntie Rose's phone is seen to fall and lies there with its screen up; the held phones light who stands before them in ending D too (lensAt: ROAD's held lamps)"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
H=E('c_yphone.js')
H.rep("    /* laid, once everybody holds what they hold; `off` when a film ends */","""    /* one that has been let go: from [x, y, z] at the moment t0 to the ground at [x, z], four tenths of a second, over once; there its screen looks up, and it spins to a stop (`w`, how far round) */
    const _fA = new THREE.Quaternion(), _fB = new THREE.Quaternion(), _fM = new THREE.Matrix4();
    function phoneFallen(t, t0, from, to, ry, w) {
      const u = t - t0; if (u < 0) { delete PH54.who.fallen; return; } const T = 0.40, k = c01(u / T), q = k < 1 ? from[1] - (from[1] - 0.012) * k * k : 0.012, sw = Math.sin(w), cw = Math.cos(w);
      _fA.setFromEuler(new THREE.Euler(-0.5, ry, 0, 'YXZ')); _fB.setFromRotationMatrix(_fM.makeBasis(new THREE.Vector3(-cw, 0, sw), new THREE.Vector3(sw, 0, cw), new THREE.Vector3(0, -1, 0))); _fA.slerp(_fB, smo(k));
      PH54.who.fallen = { M: new THREE.Matrix4().compose(new THREE.Vector3(lp(from[0], to[0], k), q, lp(from[2], to[1], k)), _fA, new THREE.Vector3(1, 1, 1)), led: new THREE.Vector3(), z: new THREE.Vector3(0, -1, 0), on: 0, seen: 1, ground: null };
    }
    /* laid, once everybody holds what they hold; `off` when a film ends */""",'fallen')
H.done()
Y=E('c_yfilm.js')
Y.rep("if (k > 0.002) phoneHeld(n, k, t + i * 1.3, aimD(i, t)); }); phonesUpLay();","if (k > 0.002) phoneHeld(n, k, t + i * 1.3, aimD(i, t)); });\n        { const q = spot('rose'), ry = q.ry, td = T.rs54D1 + 0.15, u = Math.max(0, t - T.rs54D1); if (t > td) phoneFallen(t, td, [q.x - Math.cos(ry) * 0.27 + Math.sin(ry) * 0.06, 0.78, q.z + Math.sin(ry) * 0.27 + Math.cos(ry) * 0.06], [q.x + 0.4, q.z + 0.3], ry, 9 * Math.exp(-u * 0.9) * u); } phonesUpLay();",'drop')
Y.rep("poolAt(i, to, op * k); });","poolAt(i, to, op * k); if (w) lensAt(i, [w.led.x, w.led.y, w.led.z], op); else lensAt(i, [0, -9, 0], 0); });",'lens')
Y.done()
