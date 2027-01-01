"""censusread.py <folders of census .json files> · what of his stands nowhere today, chapter by chapter: each thing once, however many moments miss it; first what fills the most of his picture (tools/place/census.js)"""
import json, sys, glob, os, collections
MIN = float(os.environ.get('MIN', .02))
for d in sys.argv[1:]:
    G = collections.OrderedDict(); n = same = 0; F = sorted(glob.glob(d + '/*.json')); F = [f for f in F if os.path.basename(f) != 'verdict.json']
    for f in F:
        J = json.load(open(f)); n += J['his']; same += J['same']; m = os.path.basename(f)[:-5].split('-', 1)[1].replace('phone-', '')
        for q in J['left']:
            k = (q.get('m', ''), q.get('n', ''), q.get('c', ''), tuple(round(x, 1) for x in sorted(q.get('z', [0]), reverse=True)), q['k']); g = G.setdefault(k, dict(q=q, n=0, v=0, m=[], why=collections.Counter())); g['n'] += 1; g['v'] = max(g['v'], q.get('v', 0)); g['why'][q['why']] += 1; (m in g['m']) or g['m'].append(m)
    L = sorted(G.items(), key=lambda a: -a[1]['v']); big = [x for x in L if x[1]['v'] >= MIN]; print('== %s: %d moments, %d things looked for, %d drawn just as they were; %d kinds stand nowhere, %d of them ever in his picture' % (os.path.basename(d.rstrip('/')), len(F), n, same, len(L), len(big)))
    for k, g in big[:int(os.environ.get('N', 14))]: q = g['q']; print('   %.2f  %-40s #%s %s %s at %s in %.2f · %s · %s' % (g['v'], (q.get('n') or q.get('m') or '-')[:40], q.get('c'), q.get('g', ''), q.get('z', q['k']), q.get('at'), q.get('in', 0), g['why'].most_common(1)[0][0][:24], ' '.join(g['m'])[:46]))
