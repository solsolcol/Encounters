KEY = 'e4c5'
Y = 'c_yfilm.js'; C = 'c_cast.js'
E = [
(C, "      cast.col.home = { x: S0.x, z: S0.z, ry: S0.ry }; }\n",
"""      cast.col.home = { x: S0.x, z: S0.z, ry: S0.ry }; }
    /* (v35.0) HIS NECK. The rig that carries his body stands his head 16 cm over the root of his neck, where a man of his height has eleven or twelve: in every close picture a long bare neck, and on it a head the seated take leans up and aside, a bird's. His file is not touched: his head is carried
       nearer to his shoulders, and in a film it stands upright on whatever way he looks (headLevel5, c_yfilm.js) */
    whenReady(cast.col, (P) => { if (P.head) P.head.position.multiplyScalar(COLNECK5); });
"""),
(C, "    { const S0 = at0('table', 'collector');\n", "    const COLNECK5 = 0.74;\n    { const S0 = at0('table', 'collector');\n"),
(Y, "      if (tg) lookNow(P, tg, k, reach, down);\n    }\n",
"""      if (tg) lookNow(P, tg, k, reach, down);
      if (P === cast.col) headLevel5(P, 0.75);
    }
    /* (v35.0) a head set upright about the way it looks: `k` of its lean to a side taken out, laid after the look and undone with it (lookBack) */
    const _hlQ = new THREE.Quaternion(), _hlP = new THREE.Quaternion(), _hlR = new THREE.Quaternion(), _hlF = new THREE.Vector3(), _hlU = new THREE.Vector3(), _hlW = new THREE.Vector3(), _hlX = new THREE.Vector3();
    function headLevel5(P, k) {
      if (!P || !P.ready || !P.head || !P.headRest) return; if (!P.lkSave || !P.lkSave.on) lookSave(P);
      P.head.updateWorldMatrix(true, false); P.head.getWorldQuaternion(_hlQ); _hlF.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_hlQ); _hlU.set(0, 1, 0).applyQuaternion(P.headRest).applyQuaternion(_hlQ);
      _hlW.set(0, 1, 0).addScaledVector(_hlF, -_hlF.y); if (_hlW.lengthSq() < 0.05) return; _hlW.normalize();
      const a = Math.atan2(_hlX.crossVectors(_hlU, _hlW).dot(_hlF), _hlU.dot(_hlW)); 
      _hlR.setFromAxisAngle(_hlF, a * k); const up = Math.asin(Math.max(-1, Math.min(1, _hlF.y))) - 0.07;      // (and a chin raised over four degrees brought most of the way down: raised, it reads as disdain)
      if (up > 0) { _hlX.crossVectors(_hlW, _hlF).normalize(); _hlP.setFromAxisAngle(_hlX, up * 0.6); _hlR.premultiply(_hlP); }
      P.head.parent.getWorldQuaternion(_hlP); P.head.quaternion.copy(_hlP.invert().multiply(_hlR).multiply(_hlQ));
    }
"""),
]
