# how long each place really makes one wait: GitHub's by what the last asks waited, the second machine's by its lanes
import sys, pathlib
R = pathlib.Path(sys.argv[1]); n = 0
def rep(f, a, b, k=1):
    global n
    p = R / f; s = p.read_text(encoding='utf-8'); assert s.count(a) == k, (f, s.count(a), a[:110]); p.write_text(s.replace(a, b), encoding='utf-8'); n += 1
F = 'tools/farm/farm.py'; s = (R / F).read_text(encoding='utf-8'); i = s.index('def when(k=1):'); j = s.index('def place(o, jobs=()):'); print(s[i:j])
new = '''def turn():
    """how long an ask pushed now waits on GitHub before its first job begins (seconds): what the last asks really waited, or the age of one that still waits. An ask stands in GitHub's line twice, its plan and then its jobs, and no sum over what waits there told that (25 Dec 2026: the sum said one minute, the last three asks had waited six)"""
    import calendar; T = lambda s: calendar.timegm(time.strptime(s, '%Y-%m-%dT%H:%M:%SZ')); now = time.time(); seen = []; still = [0]
    for r in [r for r in api('actions/workflows/farm.yml/runs?per_page=100', fresh=60).get('workflow_runs', []) if re.match(r'farm: \\d+ jobs? on ', r['display_title'])][:12]:
        a = T(r['created_at'])
        if now - a > 2400: break
        b = [T(j['started_at']) for j in jobs_of(r['id'], 120) if j.get('started_at') and j['status'] != 'queued' and not re.match(r'\\d+ · |build$', j['name'])]
        if b and now - min(b) < 900: seen.append(min(b) - a)
        elif not b and r['status'] != 'completed': still.append(now - a)
    return max(sorted(seen)[len(seen) // 2] if seen else 25, max(still))
def when(k=1):
    """how long an ask of now and of this rank would wait before it begins, in seconds: (at GitHub, at the second machine). The second machine's by its own lanes: ten of its sixteen places for what was asked of it and goes before this one, each job holding one for as long as such a one takes there (it cannot answer us from there: farm.py now). What opens no browser holds none"""
    import heapq
    try: g = turn()
    except RuntimeError: g = 0
    with Ledger() as L: J = sorted((x['t'], x['secs']) for x in L if x['at'] == 'card2' and not x.get('gone') and x.get('rank', 1) <= k and time.time() - x['t'] < 4000 and not x['name'].startswith(PLAIN))
    H = [0.] * 10
    for t, s in J: heapq.heappush(H, max(heapq.heappop(H), t) + s)
    return g, max(0, H[0] - time.time())

'''
(R / F).write_text(s[:i] + new + s[j:], encoding='utf-8'); n += 1
rep(F, """b = [secs_of(j[0], 1) * 1.3 for j in jobs]; plain""", """b = [secs_of(j[0], 1) for j in jobs]; plain""")
rep(F, """(0 if plain else c) + max(max(b, default=0), sum(b) / 6), full""", """(0 if plain else c) + max(max(b, default=0), sum(b) / 10), full""")
print(n, 'edits')
