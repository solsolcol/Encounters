import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/plant.mjs',[
 ("import { tables } from './chapter.mjs';", "import { byGame, tables, tableOf } from './chapter.mjs';"),
 ("KINDS = ['lens', 'left', 'snap', 'spin', 'buzz', 'glide', 'pace', 'apart', 'skin', 'wall', 'door', 'stoop'],", "KINDS = ['lens', 'left', 'snap', 'spin', 'buzz', 'glide', 'pace', 'apart', 'skin', 'wall', 'door', 'stoop', 'still', 'slide', 'rush'], OWN = (c) => /\\n\\s+own: /.test(tableOf(c)), kindsOf = (c) => OWN(c) ? KINDS : KINDS.slice(0, 12),      // (the last three: his own eyes, for a chapter that says which seconds they are)\n "),
 ("FILM = process.env.FILM || 'open',", "openOf = (c) => process.env.FILM || (byGame(c) ? 'intro' : 'open'),"),
 ("const filmsOf = (k) => k && k !== 'stoop' ? [FILM] : [...new Set([FILM, 'endA'])], jobs = CHS.flatMap(c => ['', ...KINDS].map(k => [c, k])),",
  "const filmsOf = (k, c) => k && k !== 'stoop' ? [openOf(c)] : [...new Set([openOf(c), 'endA'])], jobs = CHS.flatMap(c => ['', ...kindsOf(c)].map(k => [c, k])),"),
 ("for (const k of KINDS) { const L = got[c + k];", "for (const k of kindsOf(c)) { const L = got[c + k], kind = k === 'rush' ? 'pace' : k;"),
 ("found = L.filter(f => f.kind === k && !had.has(key(f) + f.t0));", "found = L.filter(f => f.kind === kind && (k !== 'rush' || f.who === 'his own eyes') && !had.has(key(f) + f.t0));"),
 ("...filmsOf(k)], { env:", "...filmsOf(k, c)], { env:"),
 ("bad = filmsOf(k).find(n =>", "bad = filmsOf(k, c).find(n =>"),
 (": filmsOf(k).flatMap(n =>", ": filmsOf(k, c).flatMap(n =>"),
 ("&& !filmsOf(k).some(n =>", "&& !filmsOf(k, c).some(n =>"),
 ("if (['', ...KINDS].every(x => c + x in got)) read(c);", "if (['', ...kindsOf(c)].every(x => c + x in got)) read(c);"),
])
edit('tools/filmcheck/plant.js',[
 ("C.planted = kind === 'lens' || kind === 'left';", "C.planted = /^(lens|left|still|slide|rush)$/.test(kind);"),
 ("yaw.position.x += 0.12; if (C.from) window.__play.lens[0] += 0.12; } return; }",
  "yaw.position.x += 0.12; } if (C.from) { const l = window.__play.lens.slice(); if (S) l[0] += 0.12; window.__play.put = l; } return; }\n        /* (his own eyes: held dead still, slid along at a walk, run along; only what is read of the lens is changed, for three seconds of one of its shots) */\n        if (/^(still|slide|rush)$/.test(kind)) { const Y = window.__play, W = C.own ? C.own(K.NAME) : null, mine = W === true || (W && W.some(([a, b]) => t > a + 0.5 && t < b - 0.5)); Y.put = null; if (S === 9) return; if (!mine || Y.wait) { S = null; return; } if (!S || S.seg !== Y.seg) S = { seg: Y.seg, t, l: Y.lens.slice() }; const u = t - S.t, v = kind === 'slide' ? 1.2 : kind === 'rush' ? 3 : 0, l = S.l.slice(); l[0] += u * v; if (kind === 'rush') l[1] += 0.03 * Math.sin(u * 12); Y.put = l; if (u > 3) { S = 9; Y.put = null; } return; }"),
])
edit('tools/filmcheck/page.js',[
 ("LK.push(GP ? GP.lens.slice() :", "LK.push(GP ? (GP.put || GP.lens).slice() :"),
])
edit('tools/filmcheck/play.js',[
 ("n: 0, drawn: false, wait: false,", "n: 0, put: null, drawn: false, wait: false,"),
])
