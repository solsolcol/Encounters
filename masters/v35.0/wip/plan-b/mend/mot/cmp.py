# cmp.py <today.json> <mended.json> : what the motion check finds in the mended films that it does not find in today's (by the check's own rule of "known"), and what is gone
import json, re, sys
A, B = (json.load(open(x)) for x in sys.argv[1:3]); N = lambda s: re.sub(r'-?\d+(\.\d+)?', '#', s or '')
cov = lambda e, f: e['kind'] == f['kind'] and e['who'] == f['who'] and N(e['note']) == N(f['note']) and f['t0'] >= e['t0'] - 0.6 and f['t1'] <= e['t1'] + 0.6 and (f['worst'] >= e['worst'] - 0.05 if f['kind'] == 'apart' else f['worst'] <= e['worst'] * 1.3 + 1)
n = g = 0
for f in B:
    a, b = A.get(f, {}).get('faults', []), B[f].get('faults', [])
    for q in b:
        if not any(cov(e, q) for e in a): n += 1; print('NEW  ', f.ljust(8), q['kind'].ljust(6), str(q['who'])[:26].ljust(26), f"{q['t0']:.2f} to {q['t1']:.2f}", 'x' + str(q['n']), 'worst', q['worst'], 'seen', q.get('seen'), q['note'][:80])
    for q in a:
        if not any(cov(e, q) for e in b): g += 1; print('gone ', f.ljust(8), q['kind'].ljust(6), str(q['who'])[:26].ljust(26), f"{q['t0']:.2f} to {q['t1']:.2f}", 'x' + str(q['n']), 'worst', q['worst'], 'seen', q.get('seen'), q['note'][:80])
print(f'{n} new, {g} gone;', 'today', sum(len(A[f].get("faults", [])) for f in A), 'mended', sum(len(B[f].get("faults", [])) for f in B))
