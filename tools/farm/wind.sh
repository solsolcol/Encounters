#!/bin/bash
# wind.sh <name> <PUT address (application/json)> [HH:MM] · WHAT LIES ONLY ON A RENTED MACHINE IS KEPT BEFORE IT IS SWITCHED OFF (R260, 25 Dec 2026, Chad: "I need you to start gradually winding down so that everything is preserved properly, and can resume exactly from where we are").
# Nothing new begins there from this second (/root/farm/hold); what is at work may end until HH:MM (UTC). Then: every folder of a lane, without the builds, the trees and the packages (of a tree what was changed in it), and what the farm's asks left since six in the morning, into /workspace/hf/keep-<name>.tar.zst, which outlives the machine and is laid by tools/farm/newbox.sh;
# and the answers of every ask, as text, to that address, for home. That address filled = all of it done.
N=$1; U=$2; AT=${3:-now}; mkdir -p /root/hf/trees /workspace/hf; touch /root/farm/hold; command -v zstd > /dev/null || { apt-get update -qq; apt-get install -y -qq zstd; } > /root/hf/apt.log 2>&1; cd /root; say() { echo "$(date -u +%H:%M:%S) $*"; }
while [ "$AT" != now ] && [[ "$(date -u +%H:%M)" < "$AT" ]] && [ -n "$(pgrep -f 'card.py job ')" ]; do sleep 5; done; say "begun"
python3 -I - "$N" <<'P'
import calendar, collections, glob, json, os, re, stat, subprocess, sys, time
N = sys.argv[1]; F = '/root/farm'; T0 = calendar.timegm((*time.gmtime()[:3], 6, 0, 0)); BAD = re.compile(r'X-Amz-|eyJhbGciOi|Bearer |netlify-mcp', re.I); ID = re.compile(r'\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b')
O, left, outs = [], [], []
for d in sorted(glob.glob(F + '/asks/*')):
    try: a = json.load(open(d + '/ask.json'))
    except (OSError, ValueError): continue
    i, L = a['id'], []
    for n in a.get('take') or []:
        w = f'{F}/out/{i}/{n:02d}'; v = w + '/verdict.json'; nm = a['jobs'][n - 1]['name']
        if not os.path.exists(v): left.append(f'{i} ({a.get("by")}) {n}: {nm}'); continue
        if os.path.getmtime(v) < T0: continue
        try: V = json.load(open(v))
        except ValueError: continue
        try: t = open(w + '/words.txt', errors='replace').read()
        except OSError: t = V.get('last', '')
        L.append((n, nm, V['verdict'], V.get('secs'), ID.sub('<id>', '\n'.join(l[:300] for l in t.split('\n') if not BAD.search(l))).strip()))
    if L: O.append((i, a.get('by'), a['commit'][:8], L)); outs.append(F + '/out/' + i)
# the folders
SYS = {'enc', 'dist', 'node', 'mp', 'pw', 'nv', 'film', 'films-prev', 'older-prev', 'pool', 'u', 'jobs', 'done', 'res', 'base', 'site', 'faceenv', 'farm', 'bench'}; CUT = {'node_modules', '.git', 'dist', 'assets', '__pycache__', '.cache', 'pw'}; TXT = {'.md', '.txt', '.json', '.py', '.mjs', '.js', '.sh', '.diff', '.patch', '.log', '.tsv', '.csv', '.html', '.css', '.err'}; A, B, seen = [], [], set(); now = time.time()
def add(q, s):
    if q in seen or not stat.S_ISREG(s.st_mode) or s.st_size > 60_000_000: return
    seen.add(q); (A if os.path.splitext(q)[1] in TXT and s.st_size < 20_000_000 else B).append((s.st_mtime, s.st_size, q))
def walk(top):
    for p, ds, fs in os.walk(top):
        tree = 'build.py' in fs and 'shell.html' in fs
        if tree:
            if os.path.exists(p + '/.git'):
                try:
                    r = subprocess.run(['git', '-C', p, 'diff', 'HEAD'], capture_output=True, timeout=40); o = '/root/hf/trees/' + p.strip('/').replace('/', '_') + '.diff'; r.stdout and open(o, 'wb').write(r.stdout)
                    for f in subprocess.run(['git', '-C', p, 'ls-files', '-o', '--exclude-standard'], capture_output=True, text=True, timeout=40).stdout.split('\n')[:4000]:
                        if f and not any(c in f.split('/') for c in CUT): q = p + '/' + f; os.path.isfile(q) and add(q, os.lstat(q))
                except Exception as e: print('a tree not read:', p, str(e)[:80])
            ds[:] = []; continue
        ds[:] = [x for x in ds if x not in CUT and not os.path.islink(p + '/' + x)]
        for f in fs:
            try: add(p + '/' + f, os.lstat(p + '/' + f))
            except OSError: pass
for d in sorted(os.listdir('/root')):
    if d not in SYS and not d.startswith('.') and os.path.isdir('/root/' + d) and not os.path.islink('/root/' + d) and d != 'hf': walk('/root/' + d)
for d in outs: walk(d)
walk('/root/hf'); B.sort(reverse=True); room = 6_000_000_000; K = []
for t, n, q in B:
    if n <= room: K.append((n, q)); room -= n
A = [(n, q) for _, n, q in A]; open('/root/keep.list', 'wb').write(b'\0'.join(q.encode() for _, q in A + K) + b'\0'); W = collections.Counter()
for n, q in A + K: W['/'.join(q.split('/')[2:3]) if not q.startswith(F) else 'farm/out'] += n
kept = f'{len(A)} text files and {len(K)} others ({len(B) - len(K)} left out for room), {sum(W.values()) / 1e6:.0f} MB: ' + ', '.join(f'{k} {v / 1e6:.0f}' for k, v in W.most_common(40))
for ok, red in ((700, 5000), (400, 3000), (260, 1800), (170, 1100), (110, 700), (70, 400)):
    out = [f'# The answers of the asks on the {N} rented machine since 06:00 UTC, 25 Dec 2026 (tools/farm/wind.sh; every word of them, and what they left, lies in /workspace/hf/keep-{N}.tar.zst)', '', 'KEPT: ' + kept, '', f'## Asked and NEVER ANSWERED ({len(left)}): ask again what is still wanted', *('- ' + x for x in left[:400]), '', '## Answered']
    for i, by, c, L in O:
        out.append(f'### {i} · {by} · on {c}')
        for n, nm, v, s, t in L: good = v == 'ok'; k = ok if good else red; w = t[-k:]; out.append(f'- {"ok" if good else "**" + v + "**"} {s} s · {nm}' + (': `' + ' / '.join(x.strip() for x in w.split('\n') if x.strip())[-k:].replace('`', "'") + '`' if good else '\n```\n' + w.replace('```', "'''") + '\n```'))
    s = '\n'.join(out) + '\n'
    if len(s.encode()) < 285_000: break
open('/root/hf/answers.md', 'w').write(s); print(len(O), 'asks,', sum(len(o[3]) for o in O), 'answers,', len(left), 'never answered;', kept[:600])
P
tar cf - --null -T /root/keep.list 2> /root/keep.err | zstd -q -3 -T12 -f -o "/workspace/hf/keep-$N.part" && mv "/workspace/hf/keep-$N.part" "/workspace/hf/keep-$N.tar.zst"; Z=$(stat -c %s "/workspace/hf/keep-$N.tar.zst"); zstd -tq "/workspace/hf/keep-$N.tar.zst" && G="read back whole" || G="NOT READ BACK"; say "kept: $Z bytes, $G"
sed -i "3s|^KEPT: |KEPT ($Z bytes on the lasting disk, $G): |" /root/hf/answers.md; curl -sS -X PUT -H "Content-Type: application/json" -H "If-None-Match: *" -w " sent %{http_code}\n" --data-binary @/root/hf/answers.md "$U"; say WIND_DONE
