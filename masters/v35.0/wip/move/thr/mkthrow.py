# mkthrow.py [out] : writes c_zzbthrow.js (episode 5 chapter 3): Master Zavier's three throws as MOVE made them (thr/throws.mjs, tools/actlay.mjs, tools/actnum.mjs), and Desmond's shield where it is there (thr/actsd.txt)
import sys, os, re
T='/tmp/claude-0/s/917798009212/scratchpad/ag/move/thr/'; acts=open(T+'acts.txt',encoding='utf-8').read().strip().split('\n'); bow=open(T+'bowed.txt',encoding='utf-8').read().strip(); d=open(T+'actsd.txt',encoding='utf-8').read().strip().split('\n') if os.path.exists(T+'actsd.txt') else []
OUT=sys.argv[1] if len(sys.argv)>1 else T+'c_zzbthrow.js'
body='''    /* ================================================================ THE THREE THROWS (masters/v31.0/parts/c_zzbthrow.js; 28 Dec 2026). Thirteen people who saw this chapter's films without a word said the same of the door, of C and of D: "the scene's one event cannot be seen", "the violent moment is an empty room". His own eyes hold it coming (Chad's R18, R24, R44 to R60: untouched);
       in the moment it lands the lens is outside him, for a second or two, and here is what it sees. Each says what the house thinks of him: AT THE DOOR it sends him back, across the corridor against the far wall, on his feet; in C, where he asked politely, it PUTS HIM OUT: lifted, backwards through the door, and down along the wall; in D, where he did not ask, it THROWS him.
       What he does is recorded people's (masters/v31.0/people/throws.mjs: whose foot was pulled from under him, who got up off a floor hurt, who sat getting his breath) and two of the library's takes, put together with a floor under him and a wall behind him (tools/actlay.mjs), kept as numbers (tools/actnum.mjs): his body's own file belongs to the finale and is not touched. On his way
       through the air the hips go first, along one line; legs, arms and head trail; the wall stops the hips dead, then the head arrives, then the arms: made to be seen through a long exposure (filmLife.<film>.blur: FLIES). Each act stands with the wall at its own nought and runs by the film's clock: a seek lands on the same picture. What lies here is laid AFTER c_zzahim.js has laid him,
       and only in these seconds */
    THROW53 = (() => {
      const ZT = {
        %s
      }, DT = {%s};
      const un = (b, A) => new A(Uint8Array.from(atob(b), c => c.charCodeAt(0)).buffer);
      const clip = (name, S) => { const at = Float32Array.from(un(S.t, Uint16Array), v => v / 1000), n = at.length, q = un(S.q, Int16Array), p = un(S.p, Int16Array), one = new Float32Array([0]); return new THREE.AnimationClip(name, S.secs, [...S.bones.map((b, k) => { const v = Float32Array.from(q.subarray(k * n * 4, (k + 1) * n * 4)); for (let i = 0; i < v.length; i += 4) { const l = Math.hypot(v[i], v[i + 1], v[i + 2], v[i + 3]) || 1; for (let j = 0; j < 4; j++) v[i + j] /= l; } return new THREE.QuaternionKeyframeTrack(b + '.quaternion', at, v); }), ...Object.entries(S.still).map(([b, v]) => new THREE.QuaternionKeyframeTrack(b + '.quaternion', one, Float32Array.from(v))), new THREE.VectorKeyframeTrack(S.hips + '.position', at, Float32Array.from(p, v => v / 32767 * S.m))]); };
      const learn = (P, T) => { if (!P || !P.ready || !P.mixer) return false; const first = Object.keys(T)[0]; if (!first) return false; if (P.acts[first]) return true; for (const k in T) { const a = P.mixer.clipAction(clip(k, T[k])); a.enabled = true; a.setEffectiveWeight(0); a.play(); P.acts[k] = a; P.w[k] = 0; } return true; };
      const HP = Math.PI / 2, DZ5 = FL5.z + doorZ(3), W5 = FL5.x + COR.x0;
      /* THE SECONDS OF EACH, from the moment it strikes him: when the wall stops him, when he is down */
      const LANDS = { door: { wall: 0.42, bent: 1.34, up: 4.95 }, C: { wall: 0.48, sits: 1.38 }, D: { wall: 0.45, knees: 0.96, floor: 1.66, tries: 5.5 } };
      /* his places: { x, z, ry, a: [take, second] } (the wall at the act's own nought, he faces the door), or null: he is as c_zzahim.js has him */
      const ON = {
        door(t, T) { const u = t - T.hit; if (u < 0 || t >= T.zv53d1 - 0.18) return null; const up = smo(c01((u - 4.3) / 0.7)); return { x: W5, z: DZ5 - 0.04, ry: HP, a: ['ThrownBack', u], look: up > 0.02 ? [FL5.x + 1.0, 1.35, DZ5] : null, lw: up }; },
        endC(t, T) { const u = t - T.hit; if (u < 0 || t >= T.lobby) return null; return { x: W5, z: DZ5 + 0.06, ry: HP, a: ['ThrownOut', u] }; },
        endD(t, T) { const u = t - T.thrown; if (u < 0 || t >= T.lobby) return null; return { x: W5, z: DZ5 + 0.05, ry: HP, a: ['ThrownDown', u] }; }
      };
      const where = (film, T, t) => (ON[film] && T ? ON[film](t, T) : null);
      function lay(P, q) { lookBack(P); put(P, q.x, q.z, q.ry, 0); const [n, s] = q.a; pose(P, n, Math.min(s, P.acts[n].getClip().duration - 1e-3), false); P.group.updateWorldMatrix(true, true); if (q.look) lookNow(P, q.look, q.lw == null ? 1 : q.lw, 0.75, 0.02); P.group.updateMatrixWorld(true); }
      /* HE GREETS THE LITTLE HOUSE (the opening, 5.2 to 12.8 s): his hands come together low before his chest, as the devotees of episode 3 hold theirs (people/bow.mjs; found by measure: the palms meet, nothing of a hand is bent by code), his trunk goes down a little after his head, and comes up with it. Laid over him as he stands, his arms and three bones of his back, and given back before he is posed
         again (v11.5) */
      const BOWS = %s, WASB = new Map(), _bq = new THREE.Quaternion(), _bp = new THREE.Quaternion(), _bx = new THREE.Vector3(), r5 = (x) => x * x * x * (x * (x * 6 - 15) + 10);
      const bowBack = () => { for (const [b, q] of WASB) b.quaternion.copy(q); WASB.clear(); };
      function bow(P, t) { const k = r5(c01((t - 5.25) / 1.3)) * (1 - r5(c01((t - 11.75) / 1.0))), a = 0.19 * r5(c01((t - 7.3) / 1.4)) * (1 - r5(c01((t - 10.9) / 1.2))); if (!(k > 0.001)) return; const bn = (n) => (P.bone && P.bone[n]) || P.group.getObjectByName(n), keep = (b) => { if (!WASB.has(b)) WASB.set(b, b.quaternion.clone()); };
        for (const n in BOWS) { const b = bn(n); if (!b) continue; keep(b); b.quaternion.slerp(_bq.set(...BOWS[n]).normalize(), k); }
        if (a > 1e-4) for (const n of ['Spine02', 'Spine01', 'Spine']) { const b = bn(n); if (!b) continue; keep(b); P.group.updateWorldMatrix(true, true); b.parent.getWorldQuaternion(_bp); _bx.set(Math.cos(P.group.rotation.y), 0, -Math.sin(P.group.rotation.y)); _bq.setFromAxisAngle(_bx, a / 3); b.quaternion.premultiply(_bp).premultiply(_bq).premultiply(_bp.invert()); b.updateWorldMatrix(false, true); }
        P.group.updateMatrixWorld(true); }
      const Z = cast.zavier;
      if (Z && HIM53) { const f0 = HIM53.filmHim;
        HIM53.filmHim = (show, t) => { const F = HIM53.film; bowBack(); f0(show, t); if (show && F && F.name === 'open' && Z.group && Z.group.visible) bow(Z, F.t); if (!show || !F || !learn(Z, ZT)) return; const k = F.name.length === 1 ? 'end' + F.name : F.name, q = where(k, F.T, F.t); if (!q || !Z.group) return; Z.hidden = false; Z.group.visible = true; lay(Z, q); }; }
      /* DESMOND: as it comes out his forearm goes up before his face and he goes back two quick steps (people/shield.mjs: recorded steps), facing it; by 2.6 s his arm is down. From where he stands at the blow, along the way he faces, backwards: he ends 1.2 m behind it. Laid by desDoor (c_yfilm.js) for as long as it says true */
      const DS = { x: FL5.x - 0.01, z: DZ5 + 1.16, ry: Math.atan2(-0.35, -1.1), secs: 2.6 };
      const shield = (P, t, T) => { const u = t - T.hit; if (u < 0 || u >= DS.secs || !learn(P, DT)) return false; P.hidden = false; put(P, DS.x, DS.z, DS.ry, 0); if (P.group) P.group.visible = true; pose(P, 'Shielded', u, false); { const f = smo(c01((u - 1.5) / 0.7)); if (f > 0.01) lookNow(P, [FL5.x - 0.5, 1.45, DZ5 - 0.1], f, 0.75, 0.02); } return true; };
      return { where, learnD: () => learn(cast.desmond, DT), shield, ON, LANDS };
    })();
''' % (',\n        '.join(acts), ('\n        '+',\n        '.join(d)+'\n      ') if d else ' ', bow)
open(OUT,'w',encoding='utf-8').write(body); print(OUT, len(body))
