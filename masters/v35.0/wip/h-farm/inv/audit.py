# WHOSE ANSWER WAS IT? every ask answered from GitHub, held against the run whose files carry the ask's own id
import json, subprocess, pathlib, re, time, concurrent.futures as fu, hashlib
H=pathlib.Path('/tmp/enc-farm'); C=H/'audit'; C.mkdir(exist_ok=True)
def api(p):
    f=C/hashlib.sha1(p.encode()).hexdigest()[:20]
    if f.exists(): return json.loads(f.read_bytes())
    for i in range(4):
        r=subprocess.run(['gh','api','repos/solsolcol/encounters/'+p],capture_output=True)
        if r.returncode==0: x=json.loads(r.stdout); f.write_bytes(r.stdout); return x
        time.sleep(3)
    return {}
def arts(run):
    A=[]; p=1
    while True:
        x=api(f'actions/runs/{run}/artifacts?per_page=100&page={p}').get('artifacts',[]); A+=[a['name'] for a in x]
        if len(x)<100: return A
        p+=1
asks={}
for d in H.iterdir():
    if (d/'run').exists() and (d/'ask.json').exists():
        try: a=json.loads((d/'ask.json').read_text()); asks[d.name]=(a.get('id') or d.name, (d/'run').read_text().strip(), a, d)
        except ValueError: pass
runs=sorted({v[1] for v in asks.values()}); print(len(asks),'asks answered from',len(runs),'runs')
with fu.ThreadPoolExecutor(8) as P: ART=dict(zip(runs,P.map(arts,runs)))
bad=[]; none=0
for n,(i,run,a,d) in sorted(asks.items()):
    got=[x for x in ART[run] if x.startswith(re.sub(r'[^\w.-]','_',i)+'-')]
    if got: continue
    if not ART[run]: none+=1; continue      # (nothing kept of that run: dropped, or too old)
    bad.append((n,i,run,a,d))
print(len(bad),'asks whose run carries no file of theirs;',none,'whose run has no files at all')
json.dump([(n,i,run,a.get('by',''),[j['name'] for j in a['jobs']]) for n,i,run,a,d in bad],open(C/'bad.json','w'))
for n,i,run,a,d in bad[:60]: print(' ',n,run,', '.join(j['name'] for j in a['jobs'])[:90])
