# patch7.py : after the blind judge's letters (24 Dec 2026): hands held low win from the front (6 of 6 that differed) and lose from everywhere else (8 of 8: "hover off her body, pointing at him", "a sleepwalker", "a golf club"); once his hand lay over hers in the picture ("they look as if they hold hands"); two people changed legs at one moment ("both people bob at the knees")
E='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body/enc/src/faces/'
def ed(f, pairs):
    s=open(E+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(E+f,'w',encoding='utf-8').write(s)
# 1. how far round the lens stands, as it is, and whether somebody else's hand lies over the place hers are held at, in the picture
s=open(E+'cast.mjs',encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,('cast.mjs',s.count(a),a[:90]); s=s.replace(a,b)
one("const SEEN = [0, 0], seenOf = (P) => { const c = K.camera; SEEN[0] = SEEN[1] = 0;","const SEEN = [0, 0, 0, 9], seenOf = (P) => { const c = K.camera; SEEN[0] = SEEN[1] = SEEN[2] = 0; SEEN[3] = 9;")
one("SEEN[1] = s((Math.abs(Math.atan2(x * G[10] - z * G[8], x * G[8] + z * G[10])) / D2R - 40) / 25); return SEEN; };","SEEN[2] = Math.abs(Math.atan2(x * G[10] - z * G[8], x * G[8] + z * G[10])) / D2R; SEEN[1] = s((SEEN[2] - 40) / 25); if (P.self && P.self.arms) SEEN[3] = overHands(P, E, H, G); return SEEN; };")
m=s.index('  /* HOW THEY ARE SEEN (24 Dec 2026, H-BODY;')
s=s[:m]+"""  /* DOES SOMEBODY ELSE'S HAND LIE OVER HERS IN THE PICTURE? (24 Dec 2026; a judge who did not know which picture was new: "his hand covers hers in the picture, so they look as if they hold hands"; Chad's R37 and R110: friends, nothing else.) The place her hands are held at (low before her, by her own height), and every other person's hand from the wrist to its end:
     how far apart the lens sees them, in heights of her own head at her own distance. Under one they touch in the picture */
  const overHands = (P, E, H, G) => { let m = 9; const up = H[13] - G[13], ax = G[12] + G[8] * 0.11 * up - E[12], ay = G[13] + 0.56 * up - E[13], az = G[14] + G[10] * 0.11 * up - E[14], d = Math.hypot(ax, ay, az); if (!(d > 0.05)) return m;
    for (const w in WHO) { const Q = WHO[w].P(); if (!Q || Q === P || !Q.trunk || !Q.group.visible || Q.hidden) continue; for (const x of Q.trunk.sh) { const a = x.hand.matrixWorld.elements, b = x.fore.matrixWorld.elements; for (let u = 0; u < 0.8; u += 0.35) { const bx = a[12] + (a[12] - b[12]) * u - E[12], by = a[13] + (a[13] - b[13]) * u - E[13], bz = a[14] + (a[14] - b[14]) * u - E[14], e = Math.hypot(bx, by, bz); if (e > 0.05) m = Math.min(m, Math.hypot(ax / d - bx / e, ay / d - by / e, az / d - bz / e) * d / 0.23); } } } return m; };
"""+s[m:]
one("round: turn ? SEEN[1] : 0 });","round: turn ? SEEN[1] : 0, side: SEEN[2], near: SEEN[3] });")
open(E+'cast.mjs','w',encoding='utf-8').write(s)
# 2. hands held only where they look right: the lens before them, nobody else's hand over them; never in play, where the player walks round her
ed('body.mjs', [
 ("{ const a = o.arms && o.held > 0.25 ?", "{ const film = o.seg !== 'play', sd = o.side || 0, nr = o.near ?? 9, cl = o.close || 0; S.near = nr; S.off = !film || (cut ? sd > 42 || nr < 0.8 || cl > 0.39 : S.off ? sd > 36 || nr < 1.0 || cl > 0.12 : sd > 48 || nr < 0.7 || cl > 0.88);      // (held low before the body they look right only from the front: from the side they hang in the air and point at whoever stands there, another's hand over them in the picture reads as holding it, and so close that they are out of the picture nothing is left of them but bowed elbows)\n    const a = o.arms && !S.off && o.held > 0.25 ?"),
 ("hd: new Float64Array(2),", "hd: new Float64Array(2), off: false, near: 9,"),
 ("It comes over a second and goes in a third of one.", "It comes over a second and goes in a third of one. THEY ARE SEEN FROM THE FRONT ONLY (`side`, `near`): the blind judge's letters, docs/research/V34.0-BODIES.md."),
 ("leg = (o.leg || 0) * at, back", "leg = (o.leg || 0) * at * (1 - 0.6 * (o.round || 0)), back"),
 ("fr = 1 - (o.round || 0); top.b.getWorldQuaternion(_hq).multiply(top.r);", "fr = 1 - (o.round || 0); if (o.seg !== 'play') w *= fr; if (w < 0.002) return; top.b.getWorldQuaternion(_hq).multiply(top.r);      // (in a film, from the side or behind, the arms are the take's own)\n "),
])
# 3. two people never change legs at one moment: whose turn it is at the end of a line is one number for both
ed('mix.mjs', [
 ("let s = chance(1, sd) < 0.5 ? -1 : 1, last = -1e9, end = -1e9;", "let s = chance(1, sd) < 0.5 ? -1 : 1, last = -1e9, end = -1e9, oe = -1e9, ou = 0;"),
 ("if (k !== 1) end = Math.max(end, at); if (at - last < 5) return; if (chance(i + 11, sd) < p || at - last > 16 && last > -1e8) {", "const u = k === 1 ? chance(i + 11, sd) : chance(Math.round((k === 2 ? at - 0.2 : at + 0.15) * 2), 991); if (k === 3) { oe = at; ou = u; } if (k !== 1) end = Math.max(end, at); if (at - last < 5) return; const long = at - last > 16 && last > -1e8;      // (at the end of a line one number says who may move, the one who spoke or the one who heard: a judge saw \"both people bob at the knees\")\n      if (k === 1 ? !(at - oe < 2.6 && ou > 0.5) && (u < p || long) : k === 2 ? u > 1 - p || long && u >= 0.5 : u < p || long && u < 0.5) {"),
])
print('patch7 laid')
