def ed(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:120]); s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s); print('ok', f, len(pairs))
ed('src/faces/mix.mjs', [
 ("made = null, ledge = 0, without = null } = {}) {", "made = null, ledge = 0, without = null, low = 1 } = {}) {"),
 ("lean, ledge, without, made: made &&", "lean, ledge, without, low, made: made &&"),
 ("; `without`: the movements this chapter's story never asks of them,", "; `low`, 0 to 1: how far down their eyes may go, of fourteen degrees (1: all of it): an upper lid comes down with its eye, and an eye made only five or six millimetres high looks half shut at a third of the way (R185: eyes stand open; the head goes down for the rest); `without`: the movements this chapter's story never asks of them,"),
])
ed('src/faces/cast.mjs', [
 ("(1 - 0.4 * smo(c01((aw - 0.9) / 0.6))) * k, Math.max(-1, Math.min(0.5", "(1 - 0.4 * smo(c01((aw - 0.9) / 0.6))) * k, Math.max(-(P.self ? P.self.low : 1), Math.min(0.5"),
 ("v[1] = Math.max(-1, Math.min(0.6, v[1] + O.y * D2R / 0.24)); };", "v[1] = Math.max(-P.self.low, Math.min(0.6, v[1] + O.y * D2R / 0.24)); };"),
])
ed('masters/v32.0/parts/c_zzface.js', [
 ("lily: quiet54(22, 'right', { frown: 0.6, blink: 5.2 })", "lily: quiet54(22, 'right', { frown: 0.6, blink: 5.2, low: 0.45 })"),
 ("rose: quiet54(23, 'right', { blink: 5.0, ledge: 0.7,", "rose: quiet54(23, 'right', { blink: 5.0, low: 0.22, ledge: 0.7,"),
 ("benny: quiet54(24, 'left', { blink: 5.4,", "benny: quiet54(24, 'left', { blink: 5.4, low: 0.25,"),
 ("jason: quiet54(25, 'right', { blink: 4.0,", "jason: quiet54(25, 'right', { blink: 4.0, low: 0.22,"),
 ("desmond: quiet54(27, 'left', { frown: 0.6, blink: 4.8 })", "desmond: quiet54(27, 'left', { frown: 0.6, blink: 4.8, low: 0.45 })"),
 ("mala: quiet54(28, 'right', { blink: 4.7, without: MUTE54 })", "mala: quiet54(28, 'right', { blink: 4.7, low: 0.45, without: MUTE54 })"),
])
