B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/'
p=B+'parts/c_zzbridge.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep("ds *= 0.66 / (1.0 + 0.75 * length(ds));","ds *= 0.50 / (1.0 + 0.75 * length(ds));")
rep("(0.10 * exp(-x1 * x1 * 40.0) + 0.05 * exp(-x2 * x2 * 26.0))","(0.055 * exp(-x1 * x1 * 60.0) + 0.02 * exp(-x2 * x2 * 40.0))")
rep("hm.opacity = 0.30 * brSm(T.k3 + 0.3, T.cross - 1.0, t) + 0.05 *","hm.opacity = 0.62 * brSm(T.k3 + 0.3, T.cross - 1.2, t) + 0.10 *")
# the picture's colour: his room before the day, cold and near dark; past the glass none of the room's colour
rep("      const ring = (i, t0, x, y, k, t) =>","""      /* the picture's colour: his room before the day, cold, its corners going; past the glass none of the room's colour at all */
      const GROOM = GR({ black: 0.012, contrast: 0.34, glow: 0.42, knee: 0.62, grain: 0.03, vignette: 0.62, sat: 0.80, split: 0.9, shadow: [0.86, 0.98, 1.20], high: [0.96, 1.0, 1.06] }), GIN = GR({ black: 0.008, contrast: 0.22, glow: 0.16, knee: 0.86, grain: 0.018, vignette: 0.26, sat: 1.06, split: 0.5, shadow: [0.97, 1.0, 1.05], high: [1.0, 1.0, 1.0] }); let gNow = null, tWas = -9;
      const colour = (t) => { const g = t < T.cross - 0.12 ? GROOM : GIN; if (g !== gNow && WORLD.gradeOver) { WORLD.gradeOver(g, gNow && Math.abs(t - tWas) < 0.5 ? 0.45 : 0); gNow = g; } tWas = t; };
      const ring = (i, t0, x, y, k, t) =>""")
rep("lay(t) { drawn = false; const v = lensAt(t).v,","lay(t) { drawn = false; colour(t); const v = lensAt(t).v,")
open(p,'w',encoding='utf-8').write(s)
q=B+'parts/y_zbridge.js'; s=open(q,encoding='utf-8').read()
rep("    fade(1.3, 4.0, 1, 0);                                                // out of the last card's black, into the first light on a mirror","    fade(1.2, 3.9, 1, 0.42);                                             // out of the last card's black, into a room before the day: held down, so the glass is the brightest thing in it\n    fade(T.k3 + 0.2, T.cross - 0.7, 0.42, 0);")
open(q,'w',encoding='utf-8').write(s); print('ok')
