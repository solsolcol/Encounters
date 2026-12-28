#!/usr/bin/env python3
"""back.py · THE FIRST THING RUN AFTER A RESTART (R253, 25 Dec 2026): what stands, on one screen, and every lane's last step.
   python3 -I tools/back.py <the session's scratchpad>
It changes nothing. The road back is docs/WORKFLOW.md, "WHEN THE MACHINE RESTARTS"."""
import glob, json, os, re, shutil, subprocess, sys, time
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S = sys.argv[1]; sh = lambda c: subprocess.run(c, shell=True, cwd=R, capture_output=True, text=True).stdout.strip()
print(time.strftime('%d %b %Y %H:%M:%S UTC', time.gmtime()), '· up', sh('uptime -p'), '· free', round(shutil.disk_usage(S).free / 1e9, 1), 'GB')
print('branch', sh('git status -sb | head -1')[:110], '·', len(sh('git status --porcelain | grep -v "^??"').splitlines()), 'files changed and not committed'); print('tip   ', sh("git log -1 --format='%h %ad %s' --date=format:%H:%M")[:140])
try: print('live  ', json.dumps(json.load(open(R + '/tools/live.json')))[:200])
except OSError: pass
for what, pat in (('the conveyor (Monitor, 30 min at a time, a fresh address each)', 'conveyor.py'), ('wip.py (saves the lanes every ten minutes)', 'wip.py'), ('the farm', 'farm.py')): print('running' if sh(f"pgrep -af '{pat}' | grep -v 'pgrep\\|back.py\\|bash -c'") else 'STOPPED', '·', what)
L = json.load(open(S + '/ag/LANES.json')) if os.path.exists(S + '/ag/LANES.json') else {}
for k, v in L.items():
    d = f"{S}/ag/{v['folder']}"; t = (glob.glob(os.path.expanduser(f"~/.claude/projects/*/*/subagents/agent-{v['agent']}.jsonl")) or [''])[-1]; st = d + '/STATE.md'; last = ''
    if os.path.exists(st): rows = [l for l in open(st, encoding='utf-8', errors='replace').read().split('\n') if l.strip()]; nx = [l for l in rows if re.search(r'\bNEXT\b|\bNOW\b', l)]; last = (nx or rows or [''])[-1]
    new = max((os.path.getmtime(p) for p in glob.glob(d + '/*')), default=0); print(f"{k:10} {v['agent']} last word {time.strftime('%H:%M', time.gmtime(os.path.getmtime(t))) if os.path.exists(t) else '  -  '} · folder {time.strftime('%H:%M', time.gmtime(new)) if new else '  -  '} · {last[:150]}")
