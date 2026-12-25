import sys, pathlib
R = pathlib.Path(sys.argv[1]); n = 0
def rep(f, a, b, k=1):
    global n
    p = R / f; s = p.read_text(encoding='utf-8'); assert s.count(a) == k, (f, s.count(a), a[:100]); p.write_text(s.replace(a, b), encoding='utf-8'); n += 1
F = 'tools/farm/farm.py'
rep(F, """    want = {j['name'] for j in a['jobs']}; t = time.time()
    while time.time() - t < 420:
        for r in api('actions/workflows/farm.yml/runs?per_page=30&event=push', fresh=15).get('workflow_runs', []):
            if r['head_sha'] == a['tip'] and r['status'] != 'completed': t = time.time()      # (it is there, and its plan waits for a machine like everything else)
            if r['head_sha'] == a['tip'] or sh('git', 'merge-base', '--is-ancestor', a['tip'], r['head_sha']).returncode == 0:
                J = api(f'actions/runs/{r["id"]}/jobs?per_page=100&page=1', fresh=20)['jobs']
                if want & {j['name'] for j in J}: f.write_text(str(r['id'])); return a, str(r['id'])
""", """    want = {j['name'] for j in a['jobs']}; t = time.time()
    while time.time() - t < 420:
        # THE ASK'S OWN ID TELLS IT, never the names (25 Dec 2026, H-LOAD's find: every check's four jobs have the same names, and of two asks pushed within a minute the older was answered from the newer one's run: seven of a night's 112). The plan writes the id behind each name;
        # a run from before that is told by its age: the oldest whose push carried this ask
        for r in reversed(api('actions/workflows/farm.yml/runs?per_page=60&event=push', fresh=15).get('workflow_runs', [])):
            if r['head_sha'] == a['tip'] and r['status'] != 'completed': t = time.time()      # (it is there, and its plan waits for a machine like everything else)
            if r['head_sha'] == a['tip'] or sh('git', 'merge-base', '--is-ancestor', a['tip'], r['head_sha']).returncode == 0:
                J = jobs_of(r['id'], 20); ids = {j['ask'] for j in J}
                if a['id'] in ids or (ids == {None} and want & {j['name'] for j in J}): f.write_text(str(r['id'])); return a, str(r['id'])
""")
rep(F, """        if len(x) < 100: return [j for j in J if j['name'] != 'plan']
""", """        if len(x) < 100: return [dict(j, name=m[1], ask=m[2]) for j in J if j['name'] != 'plan' for m in [re.match(r'(.*?)(?: · (\\d{8}(?:-\\w*)?))?$', j['name'], re.S)]]      # (the plan writes the ask's id behind the name of each of its jobs)
""")
rep(F, """            if j['name'] not in names or j['id'] in seen or j['status'] != 'completed': continue
""", """            if j['name'] not in names or j['ask'] not in (None, a['id']) or j['id'] in seen or j['status'] != 'completed': continue
""")
rep(F, """return of.get(str(r['id'])) in dead or bool(m""", """return (j['ask'] or of.get(str(r['id']))) in dead or bool(m""")
rep(F, """for j in jobs_of(run) if j['status'] == 'completed' and (len(rest) < 2 or j['name'] == rest[1])]""", """for j in jobs_of(run) if j['status'] == 'completed' and j['ask'] in (None, a['id']) and (len(rest) < 2 or j['name'] == rest[1])]""")
P = 'tools/farm/plan.mjs'
rep(P, """ask: A.id, name: String(j.name || 'job ' + (i + 1)).slice(0, 80), run:""", """ask: A.id, name: String(j.name || 'job ' + (i + 1)).slice(0, 80) + ' · ' + A.id, run:""")
rep(P, """const git = (...a) =>""", """const bare = (n) => n.replace(/ · \\d{8}(?:-\\w*)?$/, '');      // (behind the name of an ask's job stands the ask's id: farm.py knows its own answers by it)
const git = (...a) =>""")
rep(P, """if (j.status === 'in_progress') BUSY.add(j.name); return j.status !== 'completed'; }).map(j => j.name));""", """if (j.status === 'in_progress') BUSY.add(bare(j.name)); return j.status !== 'completed'; }).map(j => j.name));""")
rep(P, """const m = /^(\\d+) · (.+)$/.exec(j.name), w =""", """const m = /^(\\d+) · (.+)$/.exec(bare(j.name)), w =""")
print(n, 'edits')
