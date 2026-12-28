import sys
def ed(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:90]); s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s); print('ok', f, len(pairs))
ed('src/faces/mix.mjs', [
 ("`shut`: how much of a shut eye's own line, fold and colour (lids.mjs SHUTGLSL) is theirs: 0, the lid as it was. And for everybody, always:",
  "`shut`: how much of a shut eye's own line, fold and colour (lids.mjs SHUTGLSL) is theirs: 0, the lid as it was; `made`: how much of a movement stands in the model itself, { mouthSmile: [left, right] }: a face made smiling is brought back to rest by it (head.mjs), and what is felt comes over that. And for everybody, always:"),
 ("twice = 0.17, apart = 0, level = {}, lean = 0 } = {}) {", "twice = 0.17, apart = 0, level = {}, lean = 0, made = null } = {}) {"),
 ("shut, twice, apart, level: Object.entries(level), lean }; }",
  "shut, twice, apart, level: Object.entries(level), lean, made: made && Object.entries(made).flatMap(([n, v]) => I[n] !== undefined ? [[n, v]] : [[n + 'Left', v[0]], [n + 'Right', v[1]]]) }; }"),
])
ed('src/faces/cast.mjs', [
 ("const w = hdDrive(F.hd, o); if (P.self && P.self.level)", "const w = hdDrive(F.hd, o, P.self ? P.self.made : null); if (P.self && P.self.level)"),
])
