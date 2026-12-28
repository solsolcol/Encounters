import re
def ed(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:140]); s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s); print('ok', f, len(pairs))
ed('src/faces/mix.mjs', [
 ("/* EVERYTHING FELT AT A MOMENT, over a person's own rest:", "/* how glad the scene has them at this moment, 0 to 1 (28 Dec 2026): a smile that stands in the model itself is taken back (`made`, head.mjs) only as far as they are not: at a good supper it is theirs. By the scene's moods and nothing quicker, so it never comes and goes with a word */\nconst GLAD = { amused: 1.6, polite: 0.9, relieved: 0.9 };\nexport const gladAt = (q, t) => { let v = 0; for (const m of q.mood) { if (t < m.t) break; v += (Math.min(1, (GLAD[m.name] || 0) * (m.k ?? 1)) - v) * step((t - m.t) / (m.secs || 2)); } return v; };\n/* EVERYTHING FELT AT A MOMENT, over a person's own rest:"),
])
ed('src/faces/head.mjs', [
 ("export function hdDrive(H, o, made = null) {", "export function hdDrive(H, o, made = null, glad = 0) {"),
 ("and the lips are not parted by it. Absent, nothing here runs */", "and the lips are not parted by it. `glad`, 0 to 1: as far as they are, it is left them (mix.mjs gladAt). Absent, nothing here runs */"),
 ("  if (made) for (const [i, v] of H.mi) w[i] -= v;", "  const mk = made ? 1 - glad : 0; if (made) for (const [i, v] of H.mi) w[i] -= v * mk;"),
 ("if (made) g -= H.mg[j]; w[J.lipMeet0 + j] =", "if (made) g -= H.mg[j] * mk; w[J.lipMeet0 + j] ="),
 ("if (made) w[J.lipMeet0 + j] -= H.mg[j]; }", "if (made) w[J.lipMeet0 + j] -= H.mg[j] * mk; }"),
])
ed('src/faces/cast.mjs', [
 ("import { M, I, ready, face, headAt, bodyAt, lookAway, eleven, blinkNear, chance } from './mix.mjs';", "import { M, I, ready, face, headAt, bodyAt, lookAway, eleven, blinkNear, gladAt, chance } from './mix.mjs';"),
 ("hdDrive(F.hd, o, P.self ? P.self.made : null);", "hdDrive(F.hd, o, P.self ? P.self.made : null, F.glad || 0);"),
 ("    face(P.self, q, t, { shot,", "    F.glad = P.self && P.self.made ? gladAt(q, t) : 0; face(P.self, q, t, { shot,"),
])
ed('masters/v32.0/parts/c_zzface.js', [
 ("        open: { ...ring, ryan: [['uneasy', 0.5], ['ly54o4', -0.4, 'uneasy', 0.9]], lily: [back, ['js54o2', 1.4, 'concerned', 0.8]], jason: back, desmond: [back, ['js54o2', 1.0, 'frightened', 0.7]] },",
  "        /* (A GOOD EVENING, 28 Dec 2026: after a supper they are glad, and what each was made smiling with is theirs for as long as that lasts; at \"Old Changi Hospital\" it goes from one after another, and not from Jason, nor wholly from the old man) */\n        open: { ...ring, ryan: [['uneasy', 0.5], ['ly54o4', -0.4, 'uneasy', 0.9]], lily: [['polite', 0.5], ['js54o2', 1.4, 'concerned', 0.8]], jason: [['amused', 0.5], ['ly54o3', 2.0, 'polite', 0.6], ['js54o4', -0.6, 'amused', 0.5]], desmond: [['polite', 0.4], ['js54o2', 1.0, 'frightened', 0.7]],\n          benny: [['amused', 0.5], ['js54o2', 2.2, 'polite', 0.5]], rose: [['amused', 0.4], ['js54o2', 1.7, 'uneasy', 0.5]], meiling: [['polite', 0.6], ['js54o2', 1.2, 'doubtful', 0.35], ['js54o3', -0.4, 'polite', 0.5]], mala: [['polite', 0.5], ['js54o2', 1.5, 'uneasy', 0.6]], ravi: [['polite', 0.45], ['js54o2', 1.9, 'uneasy', 0.6]] },"),
])
