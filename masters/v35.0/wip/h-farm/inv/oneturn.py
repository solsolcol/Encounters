# ONE TURN IN GITHUB'S LINE: an ask of one job is done by the machine that planned it; a few short checks are done side by side on one machine; a build's own suite holds three machines and no more
import sys, pathlib
R = pathlib.Path(sys.argv[1]); n = 0
def rep(f, a, b, k=1):
    global n
    p = R / f; s = p.read_text(encoding='utf-8'); assert s.count(a) == k, (f, s.count(a), a[:120]); p.write_text(s.replace(a, b), encoding='utf-8'); n += 1
P = 'tools/farm/plan.mjs'
rep(P, """commit: A.commit, assets: assetsOf(A.commit), patch: A.patch ? DIR + '/' + A.patch : '' }); }); }""", """commit: A.commit, assets: assetsOf(A.commit), patch: A.patch ? DIR + '/' + A.patch : '', ...(A.solo ? { solo: 1 } : {}) }); }); }""")
rep(P, """most = ASKED ? (k ? Math.min(ASKED, 10) : ASKED) : [8, 4, 3, 2][Math.min(k, 3)];""", """most = ASKED ? (k ? Math.min(ASKED, 10) : ASKED) : jobs.some(j => !j.ask.startsWith('build ')) ? [8, 4, 3, 2][Math.min(k, 3)] : k ? 2 : 3;      // (a build's own suite: nobody waits for it, and four of them, each overtaken by the next, had stood before every agent's check: 25 Dec 2026)
 """)
rep(P, """out('any', jobs.length ? 'yes' : 'no'); out('most', most); out('jobs', JSON.stringify(jobs));""", """/* AN ASK OF ONE JOB IS DONE HERE, by the machine that has just planned it (farm.yml, the plan's last steps): it stands in GitHub's line once and not twice (the line was three to six minutes long, 25 Dec 2026) */
const SOLO = jobs.length === 1 && jobs[0].solo; out('solo', SOLO ? JSON.stringify(jobs[0]) : ''); out('any', jobs.length && !SOLO ? 'yes' : 'no'); out('most', most); out('jobs', JSON.stringify(SOLO ? [] : jobs));""")
F = 'tools/farm/farm.py'
rep(F, """def jobs_of(run, fresh=20):
    J, p = [], 1
""", """def jobs_of(run, fresh=20, a=None, plans=False):
    \"\"\"the jobs of a run, each with the id of its ask. The one job of an ask that was done by the machine that planned it (`solo`) has the plan's own number; `a`, the ask, gives it its name\"\"\"
    J, p = [], 1
""")
rep(F, """        if len(x) < 100: return [dict(j, name=m[1], ask=m[2]) for j in J if j['name'] != 'plan' for m in""", """        if len(x) < 100:
            q = next((j for j in J if j['name'] == 'plan'), None); did = q and any(s['name'] == 'the job' and s['status'] in ('in_progress', 'completed') and s['conclusion'] != 'skipped' for s in q.get('steps') or [])
            if did: return [dict(q, name=a['jobs'][0]['name'] if a else 'one job', ask=a['id'] if a else None, solo=1)]
            return ([dict(q, ask=None)] if plans and q and q['status'] != 'completed' else []) + [dict(j, name=m[1], ask=m[2]) for j in J if j['name'] != 'plan' and j['conclusion'] != 'skipped' for m in""")
rep(F, """                J = jobs_of(r['id'], 20); ids = {j['ask'] for j in J}
                if a['id'] in ids or""", """                J = jobs_of(r['id'], 20, a); ids = {j['ask'] for j in J}      # (the oldest run that carries the ask is its own: one job done there by the plan's machine is this ask's)
                if a['id'] in ids or""")
rep(F, """Q = list(P.map(lambda r: jobs_of(r['id'], 2 * fresh), L))""", """Q = list(P.map(lambda r: jobs_of(r['id'], 2 * fresh, plans=True), L))""")
# ---- a few short checks side by side
rep(F, """def ask(jobs, o):
""", """TOGETHER = PLAIN + ('motion check', 'text')
def together(jobs, o):
    \"\"\"A FEW SHORT CHECKS OF ONE ASK ARE DONE ON ONE MACHINE, side by side: laid out and built once, one place in GitHub's line where each had stood in it by itself (a check's four: 40 s of work each and six minutes of waiting, 25 Dec 2026). Each part keeps its own words and its own verdict (parts_of)\"\"\"
    import shlex
    if o.get('suite') or o.get('light') or not 2 <= len(jobs) <= 6 or not all(n.startswith(TOGETHER) for n, _, _ in jobs) or sum(secs_of(n, 0) for n, _, _ in jobs) > 480: return None
    run = 'd=$FARM_OUT/parts; mkdir -p $d; part() { local t=$(date +%s); bash -c "$2" > $d/$1.txt 2>&1; echo "$? $(( $(date +%s) - t ))" > $d/$1.end; }; ' + ' '.join(f'part {i} {shlex.quote(str(r))} &' for i, (_, r, _) in enumerate(jobs, 1)) + f' wait; x=0; for i in $(seq {len(jobs)}); do read e s < $d/$i.end; [ "$e" = 0 ] || x=1; echo "=== part $i $e $s"; cat $d/$i.txt; echo; done; exit $x'
    return [(' + '.join(n for n, _, _ in jobs), run, max(int(m or o['mins']) for _, _, m in jobs))]
def parts_of(id_, a, j, V):
    \"\"\"the parts of such a job, each as if it had been one: its words and verdict in the ask's folder, and its line\"\"\"
    d = HOME / id_; t = (d / (re.sub(r'[^\\w.-]', '_', j['name']) + '.txt')).read_text(); S = re.split(r'(?m)^=== part (\\d+) (\\d+) (\\d+)$\\n', t); out = []
    for i, e, s, w in zip(S[1::4], S[2::4], S[3::4], S[4::4]):
        n = a['parts'][int(i) - 1]; f = re.sub(r'[^\\w.-]', '_', n); v = dict(verdict='ok' if e == '0' else f'RED: exit {e}', secs=int(s), all=V['all'], last='\\n'.join(w.rstrip().split('\\n')[-12:])[-2400:]); (d / (f + '.txt')).write_text(w); (d / (f + '.json')).write_text(json.dumps(v)); out.append((n, v))
    return out or [(j['name'], V)]      # (it never came to its parts: not built, late, taken back)

def ask(jobs, o):
""")
rep(F, """    A = {'id': id_, 'by': o['by'], 'commit': c, 'rank': k, **({'most': int(o['most'])} if o.get('most') else {}), 'jobs': [dict(name=n, run=r, mins=int(m or o['mins']), want='' if o.get('light') else o.get('want') or 'build browser') for n, r, m in jobs]}; paths""",
       """    T = None if on2 else together(jobs, o)
    A = {'id': id_, 'by': o['by'], 'commit': c, 'rank': k, **({'most': int(o['most'])} if o.get('most') else {}), **({'parts': [n for n, _, _ in jobs]} if T else {}), **({'solo': 1} if not on2 and len(T or jobs) == 1 else {}), 'jobs': [dict(name=n, run=r, mins=int(m or o['mins']), want='' if o.get('light') else o.get('want') or 'build browser') for n, r, m in T or jobs]}; paths""")
rep(F, """    id_ = a + '-for-' + (re.sub(r'\\W', '', o['by'])[:12] or 'me'); d = HOME / id_; d.mkdir(parents=True, exist_ok=True); J = [""", """    id_ = a + '-for-' + (re.sub(r'\\W', '', o['by'])[:12] or 'me'); d = HOME / id_; d.mkdir(parents=True, exist_ok=True); J = A['jobs'] if A.get('parts') else [""")
rep(F, """names = {j['name'] for j in a['jobs']}; most = max(""", """names = {j['name'] for j in a['jobs']}; whole = len(a.get('parts') or a['jobs']); done = 0; most = max(""")
rep(F, """        for j in jobs_of(run):
            if j['name'] not in names or j['ask'] not in (None, a['id'])""", """        for j in jobs_of(run, a=a):
            if j['name'] not in names or j['ask'] not in (None, a['id'])""")
rep(F, """            seen.add(j['id']); ok = V['verdict'] == 'ok'; bad += not ok; last = [l for l in V.get('last', '').split('\\n') if l.strip()]
            say(f'{"ok " if ok else V["verdict"] + " ·"} {V["secs"]} s ({V["all"]} in all) {j["name"]} · {((last[-1] if last else "") if ok else why(id_, j, V))[:200]}')
""", """            seen.add(j['id'])
            for m, V in parts_of(id_, a, j, V) if a.get('parts') else [(j['name'], V)]:
                done += 1; ok = V['verdict'] == 'ok'; bad += not ok; last = [l for l in V.get('last', '').split('\\n') if l.strip()]
                say(f'{"ok " if ok else V["verdict"] + " ·"} {V["secs"]} s ({V["all"]} in all) {m} · {((last[-1] if last else "") if ok else why(id_, dict(name=m), V))[:200]}')
""")
rep(F, """for j in jobs_of(run)) else 40)      #""", """for j in jobs_of(run, a=a)) else 40)      #""")
rep(F, """    say(f'{len(seen) - bad} ok, {bad} not, {n - len(seen)} not ended;""", """    done = max(done, whole if len(seen) == n else done); say(f'{done - bad} ok, {bad} not, {whole - done} not ended;""")
rep(F, """        a, run = run_of(rest[0]); [say(f'== {j["name"]}: {words_of(rest[0], j)["verdict"]}\\n' + (HOME / rest[0] / (re.sub(r"[^\\w.-]", "_", j["name"]) + ".txt")).read_text()) for j in jobs_of(run) if""",
       """        a, run = run_of(rest[0]); f = HOME / rest[0] / (re.sub(r'[^\\w.-]', '_', rest[1]) + '.txt') if len(rest) > 1 and rest[1] in (a.get('parts') or []) else None
        if f and f.exists(): say(f.read_text()); sys.exit(0)
        [say(f'== {j["name"]}: {words_of(rest[0], j)["verdict"]}\\n' + (HOME / rest[0] / (re.sub(r"[^\\w.-]", "_", j["name"]) + ".txt")).read_text()) for j in jobs_of(run, a=a) if""")
print(n, 'edits')
