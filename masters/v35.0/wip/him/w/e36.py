import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
n=open('/tmp/claude-0/s/917798009212/scratchpad/ag/him/near/situp10.mjs',encoding='utf-8').read()
open(R+'src/people/himsit.mjs','w',encoding='utf-8').write("""/* himsit.mjs · MASTER ZAVIER SEATED, UPRIGHT, HIS HANDS LYING ON HIS THIGHS (R291, 28 Dec 2026). His own file's seated take (Meshy's Chair_Sit_Idle_M, made for a taxi's seat) leans him back with both arms held out: in a lobby he sat on air.
   This is the game's own upright sit, `Sit_Upright` (episode 4 chapter 1's Pong, docs/ANIMATION-LIBRARY.md), laid on his bones in the world's space:
     node tools/retarget.mjs assets/e4pong.glb assets/p55zav.glb <out> Sit_Upright same --hips        (without --align: with it his trunk leaned fifteen degrees to one side)
     node tools/takenum.mjs <out> Sit_Upright 10 SITUP                                                 (as numbers here, for his file is the finale's and is not touched)
   Played from 0.8 to 2.1 s, there and back, at just over half its speed: a man who listens (the take's own quick move of an arm, 2.4 to 3.0 s, is left out). */
"""+n)
ed('src/people/himself.mjs',[
 ("Walk_Hurry: [3.80952, 1.501] }, SIT = 'Chair_Sit_Idle_M';", "Walk_Hurry: [3.80952, 1.501] }, SIT = 'Sit_Up';      // (himsit.mjs)"),
 ("  const sitAt = (t) => { const w = 2.3, u = ((t % (2 * w)) + 2 * w) % (2 * w), v = 9.4 + (u < w ? u : 2 * w - u), d = 10.667; return v >= d ? v - d : v; };",
  """  const sitAt = (t) => { const w = 1.3, u = (((t * 0.55) % (2 * w)) + 2 * w) % (2 * w); return 0.8 + (u < w ? u : 2 * w - u); };
  /* (a small take kept as numbers: tools/takenum.mjs) */
  function clipOf(name, S) { const un = (b) => new Int16Array(Uint8Array.from(atob(b), c => c.charCodeAt(0)).buffer), q = un(S.q), p = un(S.p), at = Float32Array.from({ length: S.n }, (_, i) => S.secs * i / (S.n - 1)); return new THREE.AnimationClip(name, S.secs, [...S.bones.map((b, k) => { const v = Float32Array.from(q.subarray(k * S.n * 4, (k + 1) * S.n * 4)); for (let i = 0; i < v.length; i += 4) { const l = Math.hypot(v[i], v[i + 1], v[i + 2], v[i + 3]) || 1; for (let j = 0; j < 4; j++) v[i + j] /= l; } return new THREE.QuaternionKeyframeTrack(b + '.quaternion', at, v); }), new THREE.VectorKeyframeTrack(S.hips + '.position', at, Float32Array.from(p, v => v / 32767 * S.m))]); }
  function seats() { if (P.acts[SIT] || !P.acts.Rest) return; const a = P.mixer.clipAction(clipOf(SIT, SITUP)); a.enabled = true; a.setEffectiveWeight(0); a.play(); P.acts[SIT] = a; P.w[SIT] = 0; }"""),
 ("SH = null; function sitHead() { if (SH) return SH;", "SH = null; function sitHead() { if (SH) return SH; seats();"),
 ("  function lay(P, M) {\n", "  function lay(P, M) {\n    if (M.sit > 0.004) seats();\n"),
])
s=open(R+'src/people/himself.mjs',encoding='utf-8').read(); i=s.index('import '); s=s[:i]+"import { SITUP } from './himsit.mjs';\n"+s[i:]; open(R+'src/people/himself.mjs','w',encoding='utf-8').write(s)
ed('src/people/him.mjs',[
 ("N.slackP * 0.25 : N.slackP);", "N.slackP * 0.25 : N.slackP); if (S.gp < -N.low) S.gp = -N.low;"),
 ("neck: 50 * D,", "neck: 50 * D, low: 40 * D,"),
])
