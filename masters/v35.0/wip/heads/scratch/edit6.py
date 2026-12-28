def ed(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:110]); s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s); print('ok', f, len(pairs))
P = 'masters/v32.0/parts/'
ed(P + 'c_zzface.js', [
 ("+ (eye ? '{ vec2 qH = vLdO", "+ (eye ? 'dH *= smoothstep(0.80, 0.62, sH); { vec2 qH = vLdO"),
 ("nearly black, or grey (skin is never as grey as hair: red stands a third over blue in it).", "nearly black, or grey (skin is never as grey as hair: red stands a third over blue in it); on the face itself what is dark and red is the line of the lips or a nostril, and stays as it is."),
])
