import pathlib, re, time, json, collections
now=time.time(); L=[]; homes={x['home'] for x in json.loads(pathlib.Path('/tmp/enc-farm/ledger.json').read_text())}|{'/tmp/enc-farm'}
for h in homes:
    for f in pathlib.Path(h).glob('*/*.machine.txt'):
        if now-f.stat().st_mtime>5*3600: continue
        t=f.read_text(errors='replace'); g=lambda p: (lambda m: int(m[1]) if m else None)(re.search(r'^(\d+)s '+p,t,re.M))
        a,b,w,e=g('packages'),g('built'),g('browser$'),g('ended')
        if a is not None and b and w and e: L.append((a,b-a,w-b,e-w,f.stat().st_mtime,f.parent.name+'/'+f.name[:-12]))
def show(X,what):
    if not X: return
    m=lambda i: sum(x[i] for x in X)/len(X); T=sum(m(i) for i in range(4)); print(f'{what}: {len(X)} jobs, {T:.0f} s a job: the project and its packages {m(0):.0f}, the build {m(1):.0f}, waiting for browser and driver {m(2):.0f}, its own work {m(3):.0f} ({100*m(3)/T:.0f} %)')
show(L,'five hours'); show([x for x in L if now-x[4]<3600],'the last hour'); B=[x for x in L if '/build-' in '/'+x[5] or re.search(r'/2\d\d___',x[5])]; show(B,"a build's own tests"); show([x for x in L if x not in B and x[3]<60],'asks whose own work was under a minute')
W=sorted(x[2] for x in L); n=len(W); print('waiting for the browser after the build: half under',W[n//2],'s, a quarter over',W[n*3//4],', a tenth over',W[n*9//10],', the worst',W[-1])
C=collections.defaultdict(list)
for x in B: C[re.sub(r'^\d+___','',x[5].split('/')[1]).split('_')[0]].append(x[3])
print({k:round(sum(v)/len(v)) for k,v in sorted(C.items())})
