#!/usr/bin/env python3
"""idle.py [--once] · WHO STANDS IDLE, WITHOUT HIS HAVING TO ASK (1 Jan 2027, Chad's R418 and R419: "Are you making full parallel use of all free machines and the gpu? Fuck im tired of asking the same thing", "Why do i have to keep asking?"). Every two minutes: how many of the twenty free machines work and how much waits for them, and the rented card's chip, processors and standing list; written to /tmp/machines.json and, a line a time, to /tmp/machines.log.
.claude/hooks/atthestep.py reads it at every step of mine and says so the moment something stands idle. `--say`: the last hours in one line, for a report."""
import json, subprocess, sys, time, os, re
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); OUT, LOG = '/tmp/machines.json', '/tmp/machines.log'
def sh(a, t=45):
    try: return subprocess.run(a, capture_output=True, text=True, timeout=t, cwd=R).stdout
    except Exception: return ''
def look():
    n = {}
    for s in ('in_progress', 'queued'):
        o = sh(['gh', 'api', 'repos/solsolcol/encounters/actions/runs?status=%s&per_page=1' % s, '--jq', '.total_count']).strip(); n[s] = int(o) if o.isdigit() else None
    bal = sh(['python3', '-I', 'tools/gpu/pod.py', 'bal']); on = 'RUNNING' in bal; card = {'on': on, 'left': (re.search(r'left \$([\d.]+)', bal) or [None, None])[1]}
    if on:
        sh(['python3', '-I', 'tools/gpu/pod.py', 'run', 'idle', "nvidia-smi --query-gpu=utilization.gpu --format=csv,noheader,nounits | head -1; awk '{printf \"%d\\n\", $1*100/64}' /proc/loadavg; ls /root/feed/*.sh 2>/dev/null | wc -l; ls /root/feed/run/*.sh 2>/dev/null | wc -l; tail -n 90 /root/feed/meter.txt 2>/dev/null | awk '{g+=$3; n++} END {printf \"%d\\n\", n ? g/n : -1}'; ps aux | grep '[n]ode \\|[b]py\\|[b]ash /root' | wc -l"])
        o = [x for x in sh(['python3', '-I', 'tools/gpu/pod.py', 'wait', 'idle', '8'], 30).split('\n') if re.fullmatch(r'-?\d+', x.strip())]
        if len(o) >= 6: card.update(chip=int(o[0]), processors=int(o[1]), list=int(o[2]), running=int(o[3]), chip_half_hour=int(o[4]), jobs=int(o[5]))
    return {'t': time.time(), 'farm': n['in_progress'], 'waiting': n['queued'], 'card': card}
if '--say' in sys.argv:
    L = [json.loads(x) for x in open(LOG)][-90:]; f = [x['farm'] for x in L if x.get('farm') is not None]; g = [x['card'].get('chip') for x in L if x['card'].get('chip') is not None]; p = [x['card'].get('processors') for x in L if x['card'].get('processors') is not None]
    print('the last %d minutes: %.0f of 20 free machines at work on average; the card: chip %.0f in 100, processors %.0f in 100' % ((L[-1]['t'] - L[0]['t']) / 60, sum(f) / max(1, len(f)), sum(g) / max(1, len(g)), sum(p) / max(1, len(p)))); sys.exit(0)
while True:
    J = look(); json.dump(J, open(OUT + '.new', 'w')); os.replace(OUT + '.new', OUT); open(LOG, 'a').write(json.dumps(J) + '\n')
    if '--once' in sys.argv: print(json.dumps(J)); break
    time.sleep(120)
