# the inventory's guard in the farm (PLAN-A's line of 01:44, 25 Dec 2026): every edit on a string that stands there once
import sys, pathlib
R = pathlib.Path(sys.argv[1]); n = 0
def rep(f, a, b):
    global n
    p = R / f; s = p.read_text(encoding='utf-8'); assert s.count(a) == 1, (f, s.count(a), a[:90]); p.write_text(s.replace(a, b), encoding='utf-8'); n += 1
F = 'tools/farm/farm.py'
# 1 what a check of a patch asks
rep(F, """(tools/filmcheck/films/), on a desktop's frame and a phone's (24 Dec 2026: every check of an older chapter's own patch had run the finale's)\"\"\"""",
       """(tools/filmcheck/films/), on a desktop's frame and a phone's (24 Dec 2026: every check of an older chapter's own patch had run the finale's). And of every older chapter whose own files it changes, that nothing in it is gone (tools/inventory.mjs with its phases, its films and its rooms as they run: R241, R242)\"\"\"""")
rep(F, """    return J + [(f'motion check {c}', both(f'CH={c} '), None) for c in sorted(set(own) - {'', 'e5c5'}) if (R / f'tools/filmcheck/films/{c}.js').exists()]
""", """    K = sorted(set(own) - {'', 'e5c5'}); k = 1 if len(K) <= 6 else 4
    return J + [(f'motion check {c}', both(f'CH={c} '), None) for c in K if (R / f'tools/filmcheck/films/{c}.js').exists()] + [gone(K[i:i + k]) for i in range(0, len(K), k)]

def gone(K):
    \"\"\"NOTHING OF AN OLDER CHAPTER IS GONE (R241, R242; PLAN-A's guard, 25 Dec 2026): what docs/inventory keeps of it against the build made from this tree. Plain Node, 10 to 75 seconds a chapter. (A commit from before its rooms were read whole says so and is not held)\"\"\"
    return ('inventory ' + ' '.join(K), 'grep -q "const fold" tools/inventory.mjs 2> /dev/null || { echo "NOT HELD: this commit is older than the inventory of whole rooms"; exit 0; }; node tools/inventory.mjs ' + ' '.join(K) + ' --run --brief', 20)
""")
# 2 a build's own suite: an episode a machine, asked again only when a chapter's own files change (plan.mjs)
rep(F, """if n not in C and (n.split()[0] in UNDRAWN or n.startswith('net '))]""", """if n not in C and (n.split()[0] in UNDRAWN or n.startswith(('net ', 'inventory ')))]""")
rep(F, """ for g in ([k for k in L_ if not (S.get(k) or {}).get('open')] for L_ in (json.loads(m[1].replace("'", '"')) if m else [])) if g]
""", """ for g in ([k for k in L_ if not (S.get(k) or {}).get('open')] for L_ in (json.loads(m[1].replace("'", '"')) if m else [])) if g]
    if not names or 'all' in names:      # (and that nothing of the older chapters is gone, an episode a machine: every chapter docs/inventory keeps)
        E = {}; [E.setdefault(m[1], []).append(m[0]) for m in re.finditer(r'(?<=inventory/)(e\\d+(?=c)|ch)\\w+(?=\\.cells)', git('ls-tree', '--name-only', 'HEAD', 'docs/inventory/'))]; out += [gone(K) for K in E.values()]
""")
# 3 a patch that changes nothing but chapters' own files, held against `harness all`
rep(F, """ and j[0].split()[0] not in ('fixture', 'hud')]
""", """ and j[0].split()[0] not in ('fixture', 'hud') and not j[0].startswith('inventory ')] + [gone([k]) for k in sorted(set(own) & {k for n, _, _ in J if n.startswith('inventory ') for k in n.split()[1:]})]
""")
# 4 its place in the line is what it was: a piece that also touches what everybody shares, or the finale, is the finale's, whichever older chapter it names besides
rep(F, """    old = o['by'] in OLDER or bool(C) and 'e5c5' not in C      # (who works for the older chapters, and whatever is about older chapters alone, whoever asks it)""",
       """    old = o['by'] in OLDER or bool(C) and 'e5c5' not in C and 'motion check' not in [n for n, _, _ in jobs]      # (who works for the older chapters, and whatever is about older chapters alone, whoever asks it; the finale's own motion check in the list: it is not about them alone)""")
rep(F, """    return T.get(n, (240, 45) if n.startswith('walk') else (260, 120))[1 if on2 else 0]""", """    return T.get(n, (240, 45) if n.startswith('walk') else (45 * n.count(' '),) * 2 if n.startswith('inventory') else (260, 120))[1 if on2 else 0]""")
rep(F, """     a piece that is not in the tree yet: the finale's motion check, the faces on their lines, every chapter's data and names, four machines, about two minutes (a patch of parts is put together there)""",
       """     a piece that is not in the tree yet: the finale's motion check, the faces on their lines, every chapter's data and names, four machines, about two minutes (a patch of parts is put together there); of an older chapter's piece its own motion check, and that nothing in the chapter is gone""")
# 5 what makes two asks the same: for the inventory its own kept lists too (they lie in docs/, which no other check reads)
rep(F, """    t = tree_of(c, patch); return [hashlib.sha1('\\0'.join([t, patch, str(r),""", """    t = tree_of(c, patch); I = sh('git', 'rev-parse', '-q', '--verify', f'{c}:docs/inventory').stdout.strip() if any('tools/inventory' in str(r) for _, r, _ in jobs) else ''
    return [hashlib.sha1('\\0'.join([t + (I if 'tools/inventory' in str(r) else ''), patch, str(r),""")
# 6 the one line a red is told by: the first thing that is gone
rep(F, """    for q in (r'ERR .*', r'.*(?:promise broken""", """    for q in (r'GONE  .*', r'ERR .*', r'.*(?:promise broken""")
P = 'tools/farm/plan.mjs'
rep(P, """      since.set(b, py.every(l => /^[-+]BUILD = "\\d+"/.test(l)) && K.every(Boolean) ? K : null); } return since.get(b); };""",
       """      /* (the inventory is held to a chapter's OWN files, whatever has changed in the engine: how the engine draws and moves the older chapters is the net's, on every build. Its own lists are files of its chapter, its rules everybody's) */
      const I = git('diff', '--no-renames', '--name-only', P, 'HEAD').split('\\n').map(f => /^docs\\/inventory\\/(\\w+)\\.(?:json|cells)$/.exec(f) ? /inventory\\/(\\w+)/.exec(f)[1] : /^tools\\/(?:inventory|inventory-run|cells)\\.mjs$/.test(f) ? 'allow' : '').filter(Boolean);
      since.set(b, { K: py.every(l => /^[-+]BUILD = "\\d+"/.test(l)) && K.every(Boolean) ? K : null, own: I.includes('allow') ? null : [...K.filter(Boolean), ...I] }); } return since.get(b); };""")
rep(P, """    for (const { name } of S) if (/^(walk|net) /.test(name) && SHA.has(ran.get(name))) { const K = changed(ran.get(name)); if (K""",
       """    for (const { name } of S) if (/^(walk|net|inventory) /.test(name) && SHA.has(ran.get(name))) { const c = changed(ran.get(name)), K = name.startsWith('inventory') ? c.own : c.K; if (K""")
rep(P, """[...since].map(([b, K]) => `; since build ${b}: ${K ? K.join(', ') || 'nothing' : 'the engine'}`)""", """[...since].map(([b, { K }]) => `; since build ${b}: ${K ? K.join(', ') || 'nothing' : 'the engine'}`)""")
rep(P, """note(`${still.size} walks and nets are as they were when they were last run`""", """note(`${still.size} walks, nets and inventories are as they were when they were last run`""")
print(n, 'edits')
