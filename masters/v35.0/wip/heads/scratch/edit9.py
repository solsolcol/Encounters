def ed(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:140]); s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s); print('ok', f, len(pairs))
ed('src/faces/mix.mjs', [
 ("without = null, low = 1 } = {}) {", "without = null, low = 1, side = 1, knit = 1, lift = 1 } = {}) {"),
 ("ledge, without, low, made: made &&", "ledge, without, low, side, knit, lift, made: made &&"),
 ("; `without`: the movements this chapter's story never asks of them,", "; `side`, 0 to 1: how far aside their eyes may go, of eighteen degrees (28 Dec 2026, a judge: \"eyes slid hard into the corners\", \"a little sly\": where nothing turns the head, an eye at its end is a side glance); `knit`: how much of a knit brow is theirs to show, `lift`: how much of an upper lip drawn up and a nose wrinkled with it (the same day: frightened people \"near a scowl\", a word said with \"a sneer\"; a brow heavy as it was made reads as cross at half of what another's does); `without`: the movements this chapter's story never asks of them,"),
 ("  for (let i = 0; i < M; i++) { const n = NAMES[i]; if (n.endsWith('Left')) out[i] *= P.skew[0];", "  if (P.knit !== 1) { out[I.browDownLeft] *= P.knit; out[I.browDownRight] *= P.knit; } if (P.lift !== 1) for (const n of ['mouthUpperUpLeft', 'mouthUpperUpRight', 'noseSneerLeft', 'noseSneerRight']) out[I[n]] *= P.lift;\n  for (let i = 0; i < M; i++) { const n = NAMES[i]; if (n.endsWith('Left')) out[i] *= P.skew[0];"),
])
ed('src/faces/cast.mjs', [
 ("  const lowOf = (P) => P.self && P.self.low >= 0 ? P.self.low : 1;      // (how far down this one's eyes go: mix.mjs person, `low`)\n", "  const lowOf = (P) => P.self && P.self.low >= 0 ? P.self.low : 1, sideOf = (P) => P.self && P.self.side >= 0 ? P.self.side : 1;      // (how far down, and how far aside, this one's eyes go: mix.mjs person, `low`, `side`)\n"),
 ("return [Math.max(-1, Math.min(1, yw / 0.32)) * (1 - 0.4 * smo(c01((aw - 0.9) / 0.6))) * k,", "return [Math.max(-sideOf(P), Math.min(sideOf(P), yw / 0.32)) * (1 - 0.4 * smo(c01((aw - 0.9) / 0.6))) * k,"),
 ("v[0] = Math.max(-1, Math.min(1, v[0] + O.x * D2R / 0.32));", "v[0] = Math.max(-sideOf(P), Math.min(sideOf(P), v[0] + O.x * D2R / 0.32));"),
])
