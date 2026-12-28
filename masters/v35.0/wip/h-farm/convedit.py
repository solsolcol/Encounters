import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def ed(a,b):
    global s
    assert s.count(a)==1,(a[:90],s.count(a)); s=s.replace(a,b)
ed("""The rented machine's watch.sh builds and checks""","""GITHUB'S MACHINES BUILD EVERY SUCH PUSH TOO (tools/farm/build.sh, 24 Dec 2026): the same parcel, kept there as a file named conveyor-<build>-<commit>. Whichever is here first goes live, the other is let be; so a build goes live with the rented card switched off as well (then without
films: they need the card), and an empty file of links is enough.
The rented machine's watch.sh builds and checks""")
ed("import os, re, subprocess,","import io, json, os, re, subprocess,")
ed("sys, tarfile, threading, time, urllib.request\n","sys, tarfile, threading, time, urllib.request, zipfile\n")
ed("""def take(u):
    f = os.path.join(D, 'conv-' + re.search(r'([0-9a-f-]{36})', u)[1] + '.tar'); urllib.request.urlretrieve(u, f)
""","""live_now = lambda: int(json.load(open(R + '/tools/live.json')).get('build') or 0)
def number(f):      # (the build a parcel says it is: its commit's own number)
    t = tarfile.open(f); c = t.extractfile(next(n for n in t.getnames() if n.endswith('commit.txt'))).read().decode().strip(); return int(re.search(r'BUILD = "(\\d+)"', subprocess.run(['git', '-C', R, 'show', c + ':build.py'], capture_output=True, text=True).stdout)[1])
def farm():      # (GitHub's own copy of the build)
    seen, api = set(), 'repos/solsolcol/encounters/actions/artifacts'
    while time.time() - T0 < 27 * 60:
        try: A = json.loads(subprocess.run(['gh', 'api', api + '?per_page=15'], capture_output=True, timeout=30).stdout)['artifacts']
        except Exception: A = []
        for a in A:
            m = re.match(r'conveyor-(\\d+)-[0-9a-f]{8}$', a['name'])
            if not m or a['id'] in seen or a.get('expired') or int(m[1]) <= live_now(): continue
            seen.add(a['id'])
            try:
                z = zipfile.ZipFile(io.BytesIO(subprocess.run(['gh', 'api', f'{api}/{a["id"]}/zip'], capture_output=True, timeout=300).stdout)); f = os.path.join(D, f'conv-github-{a["id"]}.tar')
                if 'res.tar' not in z.namelist(): tell('GITHUB: build', m[1], 'made no parcel:', z.read('machine.txt').decode(errors='replace').strip().split('\\n')[-1][:160] if 'machine.txt' in z.namelist() else ''); continue
                open(f, 'wb').write(z.read('res.tar')); w = threading.Thread(target=take, args=(None, f)); w.start(); W.append(w)
            except Exception as e: tell('GITHUB: build', m[1], 'could not be fetched:', str(e)[:120])
        time.sleep(6)
def take(u, f=None):
    whose = 'GitHub' if f else 'the card'
    if not f: f = os.path.join(D, 'conv-' + re.search(r'([0-9a-f-]{36})', u)[1] + '.tar'); urllib.request.urlretrieve(u, f)
""")
ed("""        with lock:
            r = subprocess.run(""","""        with lock:
            try: n = number(f)
            except Exception: n = 0
            if n and n <= live_now(): os.remove(f); return      # (the other one was here first)
            r = subprocess.run(""")
ed("""tell(live[0][:200] if live else 'REFUSED (%d): ' % r.returncode +""","""tell(live[0][:200] + ' · made by ' + whose if live else f'REFUSED ({r.returncode}), build {n} by {whose}: ' +""")
ed("""W = []; busy =""","""W = []; threading.Thread(target=farm, daemon=True).start(); busy =""")
open(p,'w',encoding='utf-8').write(s)
