def ed(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:140]); s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s); print('ok', f, len(pairs))
ed('src/faces/mix.mjs', [
 ("still: (s.still || []).map(x => [...x]), hear:", "still: (s.still || []).map(x => [...x]), awake: s.awake && s.awake.length ? s.awake : null, hear:"),
 ("const gone = (a) => ride !== null && a > ride - 0.01 && a < ride + 1.2, wait =", "const gone = (a) => ride !== null && a > ride - 0.01 && a < ride + 1.2 || q.awake !== null && q.awake !== undefined && q.awake.some(w => a > w[0] - 0.3 && a < w[1]), wait ="),
 ("   shot instead (a fright's own stays where the fright is); null in play, and for whoever does not say */", "   shot instead (a fright's own stays where the fright is); null in play, and for whoever does not say.\n   `q.awake` [[from, to], ...] (28 Dec 2026; a judge, of the boy as he comes back to himself, caught in a blink: \"eyes half closed\"): moments a scene is about their eyes: no blink then */"),
])
ed('src/faces/cast.mjs', [
 ("keep: K.keeps ? K.keeps(name, who, T) : [], known: true }, B.feels(who)); a.push(", "keep: K.keeps ? K.keeps(name, who, T) : [], ...(K.awake ? { awake: K.awake(name, who, T) } : {}), known: true }, B.feels(who)); a.push("),
])
ed('masters/v32.0/parts/c_zzface.js', [
 ("by the begin or the end of a close picture laid over it, z_tail.js LIFE54) */", "by the begin or the end of a close picture laid over it, or where a film is a list of shots by the last of them, z_tail.js LIFE54) */"),
 ("const shotAt54 = () => { let s = F1.shot || 0; if (film54 && film54.name === 'open') for (const c of LIFE54.intro.cut) for (let i = 0; i < 2; i++) if (c[i] <= film54.t && c[i] > s) s = c[i]; return s; };",
  "const shotAt54 = () => { let s = F1.shot || 0; const n = film54 && film54.name, L = n ? LIFE54[n === 'open' ? 'intro' : /^[A-D]$/.test(n) ? 'end' + n : n] : null, t = film54 ? film54.t : 0; if (L) { for (const c of L.cut || []) for (let i = 0; i < 2; i++) if (c[i] <= t && c[i] > s) s = c[i]; for (const c of L.shots || []) if (c.t <= t && c.t > s) s = c.t; } return s; };\n    /* (WHERE A SCENE IS ABOUT THEIR EYES NOBODY BLINKS: the lie told looking at her, the face first seen from in front, the boy as he comes back to himself, what he answers, the look up, the scream. [a mark or a line of the film, seconds before it (minus) or after, and until]) */\n    const AWAKE54 = { open: { ryan: [['ry54o2', -0.6, 1.8]] }, turn: { ryan: [['back', 0, 3.6]] }, B: { ryan: [['ry54B1', -0.9, 1.9]] }, C: { ryan: [['ry54C1', -0.3, 1.4], ['up', -0.3, 1.6]] }, D: { ryan: [['ry54D1', -0.2, 1.5]], rose: [['rs54D1', -0.4, 1.7]] } };"),
 ("beside: !/[?&]opt=[^&]*faceBeside:0/.test(location.search),", "beside: !/[?&]opt=[^&]*faceBeside:0/.test(location.search), awake: (film, who, T) => ((AWAKE54[film] || {})[who] || []).filter(q => Number.isFinite(T[q[0]])).map(q => [T[q[0]] + q[1], T[q[0]] + q[2]]),"),
])
