# legs.py <folder that holds masters/v33.0/parts> : A STANDING LEG KEEPS A STANDING LEG'S LENGTH, AND A FOOT PASSES THE OTHER ON ITS OWN SIDE (feetLay, feetBack, feetOf in c_yfilm.js)
import sys; P=sys.argv[1]+'/masters/v33.0/parts/c_yfilm.js'; s=open(P,encoding='utf-8').read()
def ed(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]); s=s.replace(a,b)
ed("function feetBack(P) { weightBack(P); const F = P && P.ft; if (!F || !F.on) return;","function feetBack(P) { const F = P && P.ft; if (F && F.hu) { F.hips.position.copy(F.hs); F.hu = false; } weightBack(P); if (!F || !F.on) return;")
ed("const F = P.ft || (P.ft = { on: false, T: {}, S: {}, R:","const F = P.ft || (P.ft = { on: false, hu: false, hips: slBone(P, 'Hips'), hs: new THREE.Vector3(), T: {}, S: {}, R:")
ed("sFoot: new THREE.Quaternion(), tip:","sFoot: new THREE.Quaternion(), wq: new THREE.Quaternion(), hip: new THREE.Vector3(), own: new THREE.Vector3(), to: new THREE.Vector3(), tilt: 0, toe: b('ToeBase') || foot.children[0] || null, tip:")
ed("P.group.worldToLocal(_ftA); return [_ftA.x, _ftA.y, _ftA.z]; }); };","P.group.worldToLocal(_ftA); let d = 0.13; if (r.toe) { r.toe.getWorldPosition(_ftB); P.group.worldToLocal(_ftB); d = Math.max(0.08, Math.hypot(_ftB.x - _ftA.x, _ftB.z - _ftA.z)); } return [_ftA.x, _ftA.y, _ftA.z, d]; }); };")
ed("_ftQ.premultiply(_ftY); ankleHeld(r, yw, hold);","_ftQ.premultiply(_ftY); if (r.tilt) { _ftE.set(-Math.cos(yw), 0, Math.sin(yw)); _ftQ.premultiply(_ftY.setFromAxisAngle(_ftE, r.tilt)); } ankleHeld(r, yw, hold);")
ed("F.R.some(r => !r)) return null;","F.R.some(r => !r) || !F.hips) return null;")
ed("else if (first) q = smo(c01((K - 0.2) / 0.55));","else if (first) q = smo(c01((K - 0.17) / 0.46));")
ed("a quarter of a second after the body begins to go) */","a quarter of a second after the body begins to go; and the first is down before the other leaves the floor: 25 Dec 2026, both were in the air for a fourteenth of a second) */")
ed("first ? 0.695 : last ?","first ? 0.584 : last ?")
ed("""      for (const i of [0, 1]) { const r = F.R[i], par = (W.n0 + (i === T.st ? 0 : 1)) % 2,""","""      const X = [0, 1].map(i => { const r = F.R[i], par = (W.n0 + (i === T.st ? 0 : 1)) % 2,""")
ed("""        r.sUp.copy(r.up.quaternion); r.sFore.copy(r.fore.quaternion); r.sFoot.copy(r.foot.quaternion); r.foot.getWorldPosition(_ftA); r.foot.getWorldQuaternion(_ftQ);
        _ftB.set(lp(_ftA.x, lp(p0[0], p1[0], go), hold), _ftA.y + (0.03 + 0.03 * Math.min(1, far / 0.3)) * 4 * q * (1 - q) * Math.max(1 - w, first || last ? 0.8 : 0) * Math.min(1, far / 0.06), lp(_ftA.z, lp(p0[1], p1[1], go), hold));
        r.fore.getWorldPosition(_ftA);""","""        r.sUp.copy(r.up.quaternion); r.sFore.copy(r.fore.quaternion); r.sFoot.copy(r.foot.quaternion); r.up.getWorldPosition(r.hip); r.foot.getWorldPosition(r.own); r.foot.getWorldQuaternion(r.wq); if (!r.L) { r.fore.getWorldPosition(_ftA); r.L = [r.hip.distanceTo(_ftA), _ftA.distanceTo(r.own)]; }
        r.to.set(lp(r.own.x, lp(p0[0], p1[0], go), hold), r.own.y + (0.03 + 0.03 * Math.min(1, far / 0.3)) * 4 * q * (1 - q) * Math.max(1 - w, first || last ? 0.8 : 0) * Math.min(1, far / 0.06), lp(r.own.z, lp(p0[1], p1[1], go), hold)); return { r, q, yw }; });
      passWide(X, B.ry, hold); legLong(P, F, X, S, hold);
      for (const { r, yw } of X) { _ftB.copy(r.to); _ftQ.copy(r.wq);
        r.fore.getWorldPosition(_ftA);""")
ed("""    function feetLay(P, W, t, rest) {""","""    /* A FOOT PASSES THE OTHER ON ITS OWN SIDE (25 Dec 2026, a blind judge of the endings, as he turns from the glass and walks: "the front shin swings across the other foot, so his legs cross"). A foot went from print to print in a straight line, and where the body had come round over the one that stands,
       that line ran through the other leg: 33 passings of the night, up to 19 cm on the wrong side. As the two are level the one in the air goes round, as near as the take's own feet pass each other and never nearer than that or 7.5 cm, whichever is less */
    function passWide(X, ry, hold) {
      const a = X[0].r, b = X[1].r, c = Math.cos(ry), s = Math.sin(ry), dx = a.to.x - b.to.x, dz = a.to.z - b.to.z, along = Math.abs(dx * s + dz * c), own = (a.own.x - b.own.x) * c - (a.own.z - b.own.z) * s, n = (Math.max(0.045, Math.min(0.075, own)) - (dx * c - dz * s)) / 0.014, d = 0.014 * (n > 30 ? n : Math.log(1 + Math.exp(n))) * (1 - smo(c01((along - 0.10) / 0.16))) * hold;
      if (d > 1e-4) X.forEach(({ r, q }, i) => { const k = smo(c01(8 * q * (1 - q))) * (i ? -d : d); r.to.x += c * k; r.to.z -= s * k; });
    }
    /* THE LEG THAT STANDS IS AS LONG AS A STANDING LEG (the same judge: "both knees bent, leaning back, as if about to sit or held up by the collar"). In the middle of a stride the hips ride lower than a standing body's and the foot behind is up on its toes, because the feet are half a metre apart; in the
       first and the last step of a walk they are still, or already, under the body, and the legs folded to fit: both knees at 43 to 59 degrees for a fifth of a second, at the beginning and the end of nearly every walk of the night. So, as far as the feet are somewhere else than the take would have them, the
       heel of the one on the floor goes down (its ball where it was) and the hips are carried as high as a leg bent by 14 degrees carries them over the foot that bears them, going from the one to the other as the weight does; never so far that a foot would leave its print. Nothing in the middle of a walk */
    function legLong(P, F, X, S, hold) {
      const y0 = P.group.position.y; let up = 0, g = 0, most = 1; X.forEach(({ r, q }, i) => { const [A, C] = r.L, len = (f) => Math.sqrt(A * A + C * C + 2 * A * C * Math.cos(f)), dh = (r.hip.x - r.to.x) ** 2 + (r.hip.z - r.to.z) ** 2, on = 1 - smo(c01(q * (1 - q) * 11)), far = smo(c01(Math.hypot(r.to.x - r.own.x, r.to.z - r.own.z) / 0.07)) * hold, flat = y0 + S[i][1], reach = (l) => Math.sqrt(Math.max(0, l * l - dh)) - r.hip.y;
        const a = on * far * Math.min(Math.max(0, r.to.y - flat), Math.max(0, r.to.y + reach(Math.max(r.hip.distanceTo(r.own), len(0.244))))); r.to.y -= a; r.tilt = a > 1e-4 ? Math.asin(Math.min(0.6, a / S[i][3])) : 0;
        const b = (1 - 4 * q * (1 - q)) ** 2 + 0.02; up += b * far * Math.max(0, flat + reach(len(0.244))); g += b; most = Math.min(most, r.to.y + reach(len(0.07)) + (1 - on) * 0.5); });
      up = Math.max(0, Math.min(0.055 * Math.tanh(up / g / 0.055), most)); if (!(up > 2e-4)) return;
      F.hs.copy(F.hips.position); F.hu = true; F.hips.parent.getWorldQuaternion(_wtP); F.hips.parent.getWorldScale(_wtS); F.hips.position.add(_wtA.set(0, up, 0).applyQuaternion(_wtP.invert()).divide(_wtS)); P.group.updateWorldMatrix(true, true);
    }
    function feetLay(P, W, t, rest) {""")
open(P,'w',encoding='utf-8').write(s); print('laid: the standing leg, the passing foot')
