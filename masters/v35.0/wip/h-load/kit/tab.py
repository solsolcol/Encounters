# tab.py <folder of where_*.txt> : a line a chapter: the wait, and what it is made of, in seconds
import re, sys, glob, os
K = [('else', 'everything else'), ('world', 'the world built'), ('sent', 'pictures and shapes'), ('browser', "the browser's own"), ('files', 'files unpacked'), ('shots', "films' shots"), ('progs', 'programs made'), ('frames', "the engine's own"), ('swept', 'memory swept'), ('sounds', 'the sounds unpacked'), ('faces', 'faces made')]
O = ['ch%d' % i for i in range(1, 6)] + ['e%dc%d' % (e, c) for e in range(2, 6) for c in range(1, 6)]; R = {}
for f in glob.glob(sys.argv[1] + '/where_*.txt'):
    for part in open(f, encoding='utf-8').read().split('\n== ')[1:]:
        m = re.search(r'speed 1/(\d+): ([\d.]+) s from the press.*?the page at work ([\d.]+), waiting ([\d.]+); programs (\d+), pictures (\d+)', part); n = os.path.basename(f)[6:-4]
        if not m: continue
        d = {k: 0.0 for k, _ in K}
        for l in part.split('\n'):
            q = re.match(r'\s+([\d.]+)  (.*)', l)
            if q and not q[2].startswith('WAITING'):
                for k, w in K:
                    if q[2].startswith(w): d[k] = float(q[1])
        tw = re.search(r'mendTwins (\d+)', part); lift = re.search(r'· lift ([\d.]+)', part); ws = re.search(r'files read after the press: (\d+), ([\d.]+) MB', part); el = re.search(r'else: (.*)', part)
        R.setdefault(n, []).append((float(m[2]), float(m[3]), float(m[4]), int(m[5]), d, int(tw[1]) / 1000 if tw else 0.0, float(lift[1]) if lift else None, ws[1] + ' files ' + ws[2] + ' MB' if ws else '', el[1][:150] if el else ''))
print('%-10s %6s %6s %6s | %s | seams | files' % ('chapter', 'wait', 'lift', 'idle', ' '.join('%7s' % k for k, _ in K)))
for n in sorted(R, key=lambda n: (O.index(n.split('_')[0]) if n.split('_')[0] in O else 99, n)):
    for r in R[n]: print('%-10s %6.1f %6s %6.1f | %s | %5.1f | %s, %d paints%s' % (n, r[0], r[6], r[2], ' '.join('%7.1f' % r[4][k] for k, _ in K), r[5], r[7], r[3], '   ' + r[8] if len(sys.argv) > 2 else ''))
