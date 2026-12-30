# mkthrow.py: writes tree/masters/v31.0/parts/c_zzbthrow.js: the three throws' bodies (stand-ins out of the game's own library, as numbers) and what lays them over HIM's body at a picture
import re
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/'
def tab(n,name):
    s=open(D+'w/th/%s.js'%n).read().strip(); return re.sub(r'^export const \w+ = ','        %s: '%name,s).rstrip(';')
body='''    /* ================================================================ THE THREE THROWS (masters/v31.0/parts/c_zzbthrow.js; 28 Dec 2026). Thirteen people who saw this chapter's films without a word said the same of the door, of C and of D: "the scene's one event cannot be seen", "the violent moment is an empty room". His own eyes hold it coming (Chad's R18, R24, R44 to R60: untouched);
       in the moment it lands the lens is outside him, for a second or two, and here is what it sees. Each says what the house thinks of him: AT THE DOOR it sends him back, across the corridor against the far wall, on his feet; in C, where he asked politely, it PUTS HIM OUT: backwards through the door, off his feet, down hard along the wall; in D, where he did not
       ask, it THROWS him, and he lies where he falls. The takes are the game's own library's (a soldier's hit and fall of episode 5 chapter 4, Uncle Benny's sitting down hard), laid on his bones by tools/retarget.mjs and kept as small tables (tools/takenum.mjs): their way over the ground taken out, since here a wall is in it. Every place is a pure sum of the film's clock.
       What lies here is laid AFTER c_zzahim.js has laid him, and only in these seconds */
    THROW53 = (() => {
      const ZT = {
%s,
%s,
%s
      }, DT = {
%s
      };
      const clip = (name, S) => { const un = (b) => new Int16Array(Uint8Array.from(atob(b), c => c.charCodeAt(0)).buffer), q = un(S.q), p = un(S.p), at = Float32Array.from({ length: S.n }, (_, i) => S.secs * i / (S.n - 1)); return new THREE.AnimationClip(name, S.secs, [...S.bones.map((b, k) => { const v = Float32Array.from(q.subarray(k * S.n * 4, (k + 1) * S.n * 4)); for (let i = 0; i < v.length; i += 4) { const l = Math.hypot(v[i], v[i + 1], v[i + 2], v[i + 3]) || 1; for (let j = 0; j < 4; j++) v[i + j] /= l; } return new THREE.QuaternionKeyframeTrack(b + '.quaternion', at, v); }), new THREE.VectorKeyframeTrack(S.hips + '.position', at, Float32Array.from(p, (v, i) => (i %% 3 === 1 ? v / 32767 * S.m : 0)))]); };
      const learn = (P, T) => { if (!P || !P.ready || !P.mixer) return false; const first = Object.keys(T)[0]; if (P.acts[first]) return true; for (const k in T) { const a = P.mixer.clipAction(clip(k, T[k])); a.enabled = true; a.setEffectiveWeight(0); a.play(); P.acts[k] = a; P.w[k] = 0; }
        /* (his own breath got back, bent over: the finale's take of it runs in from somewhere: here it stands where he is) */
        if (P.acts.Catching_Breath && !P.acts.Bent) { const c = P.acts.Catching_Breath.getClip().clone(); c.name = 'Bent'; for (const q of c.tracks) if (/Hips\.position$/.test(q.name)) for (let i = 0; i < q.values.length; i += 3) q.values[i] = q.values[i + 2] = 0; const a = P.mixer.clipAction(c); a.enabled = true; a.setEffectiveWeight(0); a.play(); P.acts.Bent = a; P.w.Bent = 0; }
        return true; };
      const lp2 = (a, b, k) => a + (b - a) * k, HP = Math.PI / 2, DZ5 = FL5.z + doorZ(3), W5 = FL5.x + COR.x0;
      /* his places: { x, z, y, ry, a: [take, second], b: [take, second, how much of it] }, or null: he is as c_zzahim.js has him */
      const ON = {
        door(t, T) { const u = t - T.hit; if (u < 0 || t >= T.zv53d1 - 0.18) return null; const xw = W5 + 0.50;
          if (u < 0.08) return { x: FL5.x + 0.42, z: DZ5 - 0.02, ry: HP, a: ['ThrownFall', 1.35] };
          if (u < 0.34) { const k = (u - 0.08) / 0.26; return { x: lp2(FL5.x + 0.42, xw, k), z: DZ5 - 0.02 - 0.06 * k, y: 0.09 * Math.sin(Math.PI * k), ry: HP, a: ['ThrownFall', 1.35 + 0.37 * k] }; }
          /* (the wall: his back is on it; his knees give, he goes a hand's breadth down it, and catches himself) */
          if (u < 1.35) { const k = smo(c01((u - 0.36) / 0.36)), d = smo(c01((u - 0.34) / 0.6)); const q = smo(c01((u - 0.42) / 0.62)); return { x: xw - 0.05 * k, z: DZ5 - 0.08, y: -0.015 * Math.sin(Math.PI * q), ry: HP + 0.06 * k, a: ['ThrownFall', 1.72], b: ['Bent', 5.0, q] }; }
          /* (bent over, getting his breath; then up off the wall) */
          { const up = smo(c01((u - 3.75) / 1.25)); return { x: xw - 0.05 + 0.05 * up, z: DZ5 - 0.08, ry: HP + 0.06 * (1 - up), a: ['Rest', 1.0], b: ['Bent', 5.0 + 0.5 * (0.5 - 0.5 * Math.cos((u - 1.65) * 2.6)), 1 - up], look: up > 0.12 ? [FL5.x + 1.0, 1.35, DZ5] : null, lw: smo(c01((up - 0.12) / 0.7)) }; } },
        endC(t, T) { const u = t - T.hit; if (u < 0 || t >= T.lobby) return null; const w = T.wall - T.hit;
          if (u < w) { const k = u / w, e = k * k * (3 - 2 * k) * 0.35 + k * 0.65; return { x: lp2(FL5.x + 1.55, W5 + 0.36, e), z: DZ5 + 0.06, y: 0.16 * Math.sin(Math.PI * Math.min(1, k * 0.9 + 0.1)), ry: HP, a: ['ThrownSit', lp2(0.42, 0.72, k)] }; }
          { const s = c01((u - w) / (T.sit - T.wall)), k = s * s, r = smo(c01((t - T.sit) / 0.75)), b = 0.010 * Math.sin((t - T.sit) * 4.2) * c01((t - T.sit) / 0.5); return { x: W5 + 0.36 + 0.01 * k, z: DZ5 + 0.06 + 0.02 * k, y: lp2(lp2(0.02, -0.12, k), -0.072, r), ry: HP + 0.05 * k, a: ['ThrownSit', lp2(lp2(0.72, 0.86, k), 0.95, r) + b] }; } },
        endD(t, T) { const u = t - T.thrown; if (u < 0 || t >= T.lobby) return null; const w = T.wall - T.thrown, f0 = T.wall + 0.12, f1 = T.floor - 0.12;
          if (u < w) { const k = u / w; return { x: lp2(FL5.x + 1.75, W5 + 0.51, k), z: DZ5 + 0.05, y: 0.20 * Math.sin(Math.PI * Math.min(1, k * 0.85 + 0.15)), ry: HP, a: ['ThrownFall', lp2(1.45, 1.72, k)] }; }
          if (t < f1) { const k = c01((t - f0) / (f1 - f0)), e = k * k; return { x: W5 + 0.51, z: DZ5 + 0.05 + 0.04 * e, y: lp2(0.03, -0.11, e), ry: HP, a: ['ThrownFall', 1.72], b: ['ThrownSit', lp2(0.45, 0.86, e), smo(c01(k * 2.2))] }; }
          /* (and down along the wall onto his back, and there he stays: his breath, nothing else) */
          { const k = smo(c01((t - f1) / 0.62)), br = 0.012 * Math.sin((t - T.floor) * 3.4) * c01((t - T.floor - 0.4) / 0.8); return { x: lp2(W5 + 0.51, W5 + 0.60, k), z: lp2(DZ5 + 0.09, DZ5 + 0.22, k), y: lp2(-0.11, 0, k), ry: lp2(HP, 1.0, k), a: ['ThrownSit', lp2(0.86, 2.2, k) + br] }; } }
      };
      const where = (film, T, t) => (ON[film] && T ? ON[film](t, T) : null);
      function lay(P, q) { lookBack(P); put(P, q.x, q.z, q.ry, q.y || 0); const [n, s] = q.a, b = q.b; pose(P, n, s, n === 'Rest' ? true : false, b ? b[0] : null, b ? b[2] : 0, b ? b[1] : 0); P.group.updateWorldMatrix(true, true); if (q.look) lookNow(P, q.look, q.lw == null ? 1 : q.lw, 0.75, 0.02); P.group.updateMatrixWorld(true); }
      const Z = cast.zavier, NAMES = { door: 'door', endC: 'C', endD: 'D' };
      if (Z && HIM53) { const f0 = HIM53.filmHim; 
        HIM53.filmHim = (show, t) => { const F = HIM53.film; f0(show, t); if (!show || !F || !learn(Z, ZT)) return; const k = F.name.length === 1 ? 'end' + F.name : F.name, q = where(k, F.T, F.t); if (!q || !Z.group) return; Z.hidden = false; Z.group.visible = true; lay(Z, q); }; }
      return { where, learnD: () => learn(cast.desmond, DT), ON };
    })();
'''%(tab('HIT','ThrownHit'),tab('SITS','ThrownSit'),tab('FLUNG','ThrownFall'),tab('HITD','ThrownHit'))
open(D+'tree/masters/v31.0/parts/c_zzbthrow.js','w',encoding='utf-8').write(body); print(len(body))
