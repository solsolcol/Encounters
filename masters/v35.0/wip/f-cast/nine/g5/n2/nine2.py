# nine2.py <tree with the nine laid> · what the measures of 25 Dec found: on a phone the nine lighter bodies' holes were cut at the first picture that asked for them, so nine shapes went to the card in the opening's first seconds; latefirsts.mjs did not see it (it counted pictures and shaders alone)
import sys, os; R = sys.argv[1].rstrip('/') + '/'
def ed(f, pairs):
    s = open(R + f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:80]); s = s.replace(a, b)
    open(R + f + '.new', 'w', encoding='utf-8').write(s); os.replace(R + f + '.new', R + f); print(f, len(pairs))
ed('masters/v32.0/parts/c_zzface.js', [("    function faceMid() { if (FC54)", "    /* (asked by the stage's own `ready`: every landed head is joined and every hole cut before the curtain sends what is hidden to the card. Cut at the first picture that asked, nine of them went up as the opening began, on a phone alone) */\n    function facesStand() { if (FC54) for (const n of NINE) { const P = cast[n]; if (P && P.ready) { faceLand(P); holeLand(P, n); } } return true; }\n    function faceMid() { if (FC54)")])
ed('masters/v32.0/parts/d_play.js', [("ready: () => worldReady() && filmsKept(),", "ready: () => worldReady() && filmsKept() && facesStand(),")])
ed('tools/gpu/latefirsts.mjs', [
 ("window.__T = { up: 0, bytes: 0, link: 0 };", "window.__T = { up: 0, bytes: 0, link: 0, shapes: 0 };"),
 ("const l = G.linkProgram;", "{ const f = G.bufferData; G.bufferData = function (...a) { const n = typeof a[1] === 'number' ? 0 : size(a); if (n > 4096) window.__T.shapes += n; return f.apply(this, a); }; } const l = G.linkProgram;"),
 ("T = { ...window.__T }; const first", "Y = R.info.memory.geometries, T = { ...window.__T }; const first"),
 ("const p2 = R.info.programs.length, x2 = R.info.memory.textures, u = window.__T; if (p2 !== P || x2 !== X ||", "const p2 = R.info.programs.length, x2 = R.info.memory.textures, y2 = R.info.memory.geometries, u = window.__T; if (p2 !== P || x2 !== X || y2 !== Y || u.shapes - T.shapes > 65536 ||"),
 ("((u.bytes - T.bytes) / 1048576).toFixed(1) + ' MB sent']); P = p2; X = x2;", "((u.bytes - T.bytes) / 1048576).toFixed(1) + ' MB sent', 'shapes +' + (y2 - Y), ((u.shapes - T.shapes) / 1048576).toFixed(1) + ' MB']); P = p2; X = x2; Y = y2;"),
 ("every shader and every picture that reaches", "every shader, every picture and every shape that reaches"),
])
