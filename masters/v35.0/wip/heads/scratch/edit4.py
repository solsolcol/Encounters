def ed(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:110]); s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s); print('ok', f, len(pairs))
ed('masters/v32.0/assemble.py', [
 ("F1.seg = 0; for (let j = 1; j <= i; j++) if (K[j].cut) F1.seg++;", "F1.seg = 0; F1.shot = K[0].t; for (let j = 1; j <= i; j++) if (K[j].cut) { F1.seg++; F1.shot = K[j].t; }"),
 ("# which stretch between two cuts a film's lens is in: at a cut", "# which stretch between two cuts a film's lens is in, and since when (`F1.shot`): at a cut"),
])
P = 'masters/v32.0/parts/'
ed(P + 'c_zzface.js', [
 # the eyes at a cut
 ("      film: () => ({ on: !!F1.film, seg: F1.film + ':' + (F1.seg || 0), looks:",
  "      film: () => ({ on: !!F1.film, seg: F1.film + ':' + (F1.seg || 0), shot: F1.film ? shotAt54() : null, looks:"),
 ("    const EYES54 = Object.fromEntries(NINE.map(n => [n, () => eyes54(n)]));",
  "    const EYES54 = Object.fromEntries(NINE.map(n => [n, () => eyes54(n)]));\n    /* (NO PICTURE OPENS ON SHUT EYES, mix.mjs blinkAt: since when the one on the screen has stood, by the film's last cut, or by the begin or the end of a close picture laid over it, z_tail.js LIFE54) */\n    const shotAt54 = () => { let s = F1.shot || 0; if (film54 && film54.name === 'open') for (const c of LIFE54.intro.cut) for (let i = 0; i < 2; i++) if (c[i] <= film54.t && c[i] > s) s = c[i]; return s; };"),
 # a close picture laid over the film
 ("    /* (worldFrame, c_cast.js: `faceBefore` ahead of anything that poses a body,",
  "    /* A CLOSE PICTURE LAID OVER THE FILM (z_tail.js LIFE54, d_play.js filmCut): taken by another lens, a step from whoever it is of. Their face plays as near as that from the moment before it begins (`faceClose`: seen small, a face plays larger), and as each of its pictures is drawn it is chosen anew, by THAT lens, whose face moves and\n       who stands there whole (by the film's own lens, five metres off, the boy's hair and collar near by were the lighter body's) */\n    function faceCut54(n, how) { const P = cast[n]; if (how !== 'draw') { if (P) P.faceClose = how !== 'off'; return; } faceFour(); }\n    /* (worldFrame, c_cast.js: `faceBefore` ahead of anything that poses a body,"),
 # Ryan's ledge
 ("ryan: quiet54(21, 'left', { blink: 4.2, made:", "ryan: quiet54(21, 'left', { blink: 4.2, ledge: 1, made:"),
 ("rose: quiet54(23, 'right', { blink: 5.0, made:", "rose: quiet54(23, 'right', { blink: 5.0, ledge: 0.7, made:"),
 ("then a little further where the painted line of the lips still curled up past those marks, by pictures at five strengths, in front and from aside (Jason's left, Mei Ling's left, Rose, Benny) */",
  "then a little further where the painted line of the lips still curled up past those marks, by pictures at five strengths, in front and from aside (Jason's left, Mei Ling's left, Rose, Benny).\n       `ledge` (a judge, 25 Dec 2026, of Ryan at the balcony: \"the worst thing in the picture: strips of pale plaster\"): over each of his eyes the maker left a shelf of skin 3 to 4 mm deep, 82 and 95 sq mm of it looking straight up; its paint is his own skin's, and the light from above made it twice as bright as his brow. Rose has a\n       little of it over her right eye (24 sq mm). What looks up there is lit as the skin round it is (src/faces/skin.mjs); nobody else of the nine has one (read off each file: 0 to 7 sq mm) */"),
])
ed(P + 'd_play.js', [
 ("return (n, how) => { if (how === 'on') seen.clear(); if (how !== 'draw') return; lodTick();", "return (n, how) => { faceCut54(n, how); if (how === 'on') seen.clear(); if (how !== 'draw') return; lodTick();"),
 ("        peopleLevels(); for (const P of out) P.force = null; }; })(),", "        peopleLevels(); for (const P of out) P.force = null; faceMid(); }; })(),"),
])
