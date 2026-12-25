# the two oldest: episode 4's chapters 1 and 2 still search by a text key for every point (the search before twinsFast): the finale's search and its table in its place. python3 -I twins2.py <tree/>
import sys, json
R = sys.argv[1]; rd = lambda p: open(R + p, encoding='utf-8').read(); wr = lambda p, s: open(R + p, 'w', encoding='utf-8').write(s)
E = rd('src/chapters/e5/e5c5.js'); i = E.index('    const twinMends = {}, twinFound = {}; let twinLog = null;'); j = E.index('    function twinsFast(pa, si, sw, tol, near) {'); k = E.index('\n    }\n', j) + 7
new = E[i:k]; assert new.count('TWINS55') == 2 and new.count('function mendTwins') == 1 and new.count('function twinsFast') == 1, (new.count('TWINS55'),)
W = rd('masters/up/e4c1/parts/world.js'); a = W.index('    const twinMends = {};\n    function mendTwins(key, root) {'); z = W.index('      if (n) twinMends[key] = n;\n    }\n', a) + len('      if (n) twinMends[key] = n;\n    }\n'); old = W[a:z]
fast = "    const FASTTWINS = !ctx.opt || ctx.opt('fastTwins');               // (the seams' twins found by whole-number cells: twinsFast; and once, when a body's file is made: a_twins.js)\n"
import importlib.util
spec = importlib.util.spec_from_file_location('t', sys.argv[0].rsplit('/', 1)[0] + '/twins_head.py'); H = importlib.util.module_from_spec(spec); sys.dont_write_bytecode = True; spec.loader.exec_module(H)
wr('masters/up/e4c1/parts/world.js', W[:a] + fast + new.replace('TWINS55', 'TWINS41') + W[z:])
open(R + 'masters/up/e4c1/parts/a_twins.js', 'x', encoding='utf-8').write(H.HEAD % '41')
c = 'masters/up/e4c1/chapter.json'; J = json.loads(rd(c)); o = J['order']; o.insert(o.index('world.js'), 'a_twins.js'); J['cuts'] = {q: v for p in o if p in J['cuts'] or p == 'a_twins.js' for q, v in ((p, J['cuts'].get(p, "    /* ================================================================ THE SEAMS' TWINS")),)}; wr(c, json.dumps(J, ensure_ascii=False, indent=1) + '\n')
p = 'masters/v25.0/assemble.py'; s = rd(p); x = "PARTS = ['a_head.js', 'b_build1.js'"; assert s.count(x) == 1 and s.count('\nEDITS = [\n') == 1; s = s.replace(x, "PARTS = ['a_head.js', 'a_twins.js', 'b_build1.js'")
q = "    # (25 Dec 2026) THE SEAMS' TWINS FOUND ONCE, WHEN A FILE IS MADE, NOT AT EVERY LOADING: chapter 1's older search gives way to the finale's, with its table (parts/a_twins.js says what and why)\n    (" + '"""' + old + '"""' + ',\n     ' + '"""' + fast + new.replace('TWINS55', 'TWINS42') + '"""' + '),\n'; assert '"""' not in old + new and '\\' not in old + new, 'the text can stand between three quotes'
wr(p, s.replace('\nEDITS = [\n', '\nEDITS = [\n' + q)); open(R + 'masters/v25.0/parts/a_twins.js', 'x', encoding='utf-8').write(H.HEAD % '42'); print('e4c1 and e4c2: the finale\'s search,', len(new), 'letters for', len(old))
