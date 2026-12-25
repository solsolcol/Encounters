"""lay.py [--root <a tree>] [<mend> ...]: H-BAG's mends laid by their words, each asked for once in the file, wherever the lines stand now (a diff's context has moved under other work). Nothing is written unless every one asked for finds its place; one already laid is passed over.
   morning (195.diff) · link (link-shake.diff) · knock (knock-light.diff) · head (head-turn.diff) · check (turn-check.diff). Unsaid: all five"""
import sys, re
A = sys.argv[1:]; ROOT = '/home/user/Encounters/'
if '--root' in A: i = A.index('--root'); ROOT = A[i + 1].rstrip('/') + '/'; del A[i:i + 2]
W, Y, P = 'masters/v33.0/parts/b_world.js', 'masters/v33.0/parts/c_yfilm.js', 'tools/filmcheck/page.js'
M = {}
M['morning'] = [(W, "    let mornNew = false, MORNOWN = null;\n    function morn() { if (!dayW || mornNew || !MORN55.on) return; dayOut(false); mornNew = true; dayOut(true); }\n",
"    let mornNew = false, mornNext = '', MORNOWN = null;\n    /* (25 Dec 2026, the second hunt) A film asks for it in the very picture it cuts to the morning, when the night's look is still laid: it is taken up WITH the day then (`mornNext`, the film that asked), not a picture after it. The first picture of ending C's morning, and of ending D's, stood in the\n       other day's light: her wall grey, the stone table 25 levels brighter, and right in the next one */\n    function morn() { if (mornNew || !MORN55.on) return; if (!dayW) { mornNext = F1.film; return; } dayOut(false); mornNew = true; dayOut(true); }\n"),
 (W, "      if (on === dayW) return; dayW = on; if (!on) mornNew = false;", "      if (on === dayW) return; dayW = on; mornNew = on && (mornNew || (!!mornNext && mornNext === F1.film)); if (on) mornNext = '';")]
M['link'] = [(Y, "WORLD.mirrorAt('r916', t < T.link ? 0.35 : 0, t, -1, 0); if (WORLD.mirrorMarks)",
"WORLD.mirrorAt('r916', t < T.link - 0.05 ? 0.35 : 0, t, -1, 0);      // (it stops with the cut, 0.05 s before the link: the still shot of the glass began with two pictures of the last shaking, and the city in it sprang 25 points as it stopped)\n            if (WORLD.mirrorMarks)")]
M['knock'] = [(Y, "          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;\n          f1Look(typeof lk === 'function' ? lk(t) : lk);\n",
"          let lk = looks[0][1], ls = 0; for (const [t0, n, w] of looks) if (t >= t0) { lk = n; ls = w && t < t0 + w ? w : 0; }      // (a look's third number: the seconds it comes over, for one laid where the picture is not cut)\n          if (F1.litS && !ls) F1.lit = ''; F1.litS = ls; f1Look(typeof lk === 'function' ? lk(t) : lk, ls);      // (its seconds over, it is whole, by the film's own clock)\n"),
 (Y, "      return stubFilm('knock', keys, [[0, 'LAMPS'], [T.her, 'HALL']], (t) => {\n",
"      /* (25 Dec 2026, the second hunt) THE CORRIDOR'S LIGHT COMES IN WITH THE DOOR, and is whole at her first sight, where it was. There was a cut there once; since the film is one take (21 Dec) its look was laid in one picture in the middle of it: the two rooms' main lights on, which the room's own look has\n         off, and what falls out of their open doors three times as much; the wall beside her, she and her face all a fifth brighter at once */\n      const RM55 = ['r914Light', 'r916Light'], OPN = 1.25; let lit = false;\n      return stubFilm('knock', keys, [[0, 'LAMPS'], [T.her - OPN, 'HALL', OPN]], (t) => {\n        { const on = t < T.her + 0.25; if (on || lit) for (const n of RM55) WORLD.light(n, on ? smo(c01((t - T.her + OPN) / OPN)) : null); lit = on; }\n"),
 (Y, "herEyes(t, [['ch55k0', T.ch55k0], ['ch55k1', T.ch55k1], ['ch55k2', T.ch55k2]]); }, () => { hideF(cast.zavier);",
"herEyes(t, [['ch55k0', T.ch55k0], ['ch55k1', T.ch55k1], ['ch55k2', T.ch55k2]]); }, () => { if (lit) for (const n of RM55) WORLD.light(n, null); lit = false; hideF(cast.zavier);")]
M['head'] = [(Y, re.compile(r"      if \(i > 0\) \{ const b = ang\(seq\[i - 1\]\[1\]\), w = lim \? Math\.max\(s, Math\.abs\(a\[0\] - b\[0\]\) / 0\.42\) : s[^\n]*\n"),
"      /* (25 Dec 2026, the second hunt) EVERY TURN IS FINISHED, whatever is asked next. A new look began from the whole of the one before it, got to or not: asked for a second and a half into a turn that takes longer, her head was thrown 22 degrees in one picture (the opening, the two of them at\n         their doors). What is still under way goes on its own way to its end under the new turn, so neither the place nor the speed of a head ever jumps; where one is over before the next begins, nothing is changed. (A turn takes 4.5 s at the most) */\n      for (let m = i, to = a; m > 0 && t - seq[m][0] < 6; m--) { const b = ang(seq[m - 1][1]), d = to[0] - b[0], w = lim ? Math.max(s, Math.abs(d) / 0.42) : s, k = 1 - smo(c01((t - seq[m][0]) / w)); if (k > 0) a = [a[0] - (lim ? d : Math.atan2(Math.sin(d), Math.cos(d))) * k, a[1] - (to[1] - b[1]) * k]; to = b; }      // (the eyes' own turn, R169: by the shorter way round; the head's is held inside a neck's reach already)\n")]
def page():
    a = open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/hunt2/mends/turn-check.diff', encoding='utf-8').read().split('\n'); o = []; i = 0
    while i < len(a):
        if a[i].startswith('-') and not a[i].startswith('---'):
            old = []; new = []
            while a[i].startswith('-'): old.append(a[i][1:]); i += 1
            while a[i].startswith('+'): new.append(a[i][1:]); i += 1
            o.append((P, '\n'.join(old) + '\n', '\n'.join(new) + '\n'))
        elif a[i].startswith('+') and not a[i].startswith('+++'):
            new = []; before = a[i - 1][1:]
            while a[i].startswith('+'): new.append(a[i][1:]); i += 1
            o.append((P, before + '\n', before + '\n' + '\n'.join(new) + '\n'))
        else: i += 1
    return o
M['check'] = page()
F, bad = {}, []
for name in (A or list(M)):
    done = False
    for f, a, b in M[name]:
        s = F.get(f) or open(ROOT + f, encoding='utf-8').read()
        if b in s: F[f] = s; print(name, 'is there already in', f); continue
        n = len(a.findall(s)) if hasattr(a, 'findall') else s.count(a)
        if n != 1: bad.append((name, f, n, str(getattr(a, 'pattern', a))[:120])); continue
        F[f] = a.sub(lambda m: b, s) if hasattr(a, 'sub') else s.replace(a, b)
if bad:
    for x in bad: print('NOT FOUND ONCE:', *x)
    sys.exit('nothing was written')
for f, s in F.items(): open(ROOT + f, 'w', encoding='utf-8').write(s)
print('laid:', ', '.join(A or list(M)), 'in', ', '.join(F))
