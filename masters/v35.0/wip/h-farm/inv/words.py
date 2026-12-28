import json, subprocess, re, sys, pathlib
def api(p):
    r=subprocess.run(['gh','api','repos/solsolcol/encounters/'+p],capture_output=True); return json.loads(r.stdout) if r.returncode==0 else {}
def words(run,name):
    p=1
    while True:
        J=api(f'actions/runs/{run}/jobs?per_page=100&page={p}').get('jobs',[])
        for j in J:
            if j['name']==name:
                N={n['title']:n['message'] for n in api(f'check-runs/{j["id"]}/annotations?per_page=50') if n.get('title')}
                return N.get('verdict','')[:200], ''.join(N[t] for t in sorted((t for t in N if t.startswith('words ')),key=lambda t:int(t[6:])))
        if len(J)<100: return '',''
        p+=1
for run,name,pat in (('51668529623','motion check',r' NEW |NOT PASSED|PASSED'),('51674204024','step',r'ERR|false|FAIL|Error'),('51691760247','e5c5 new, phone 1',r'.'),('51665529925','walk e2c1',r'ERR|broken|FAIL|Error')):
    v,w=words(run,name); print('==',run,name,'|',v[:120]); L=[l for l in w.split('\n') if re.search(pat,l) and l.strip()]; print('\n'.join('   '+l[:230] for l in (L[:7] if pat!='.' else L[-6:])))
A=json.loads(pathlib.Path('/tmp/enc-farm/25002342-HBODY/ask.json').read_text()); print('H-BODY 25002342:',A.get('tip','')[:8],[j['name'] for j in A['jobs']])
for r in api('actions/workflows/farm.yml/runs?per_page=100&page=2&event=push').get('workflow_runs',[])+api('actions/workflows/farm.yml/runs?per_page=100&page=1&event=push').get('workflow_runs',[])+api('actions/workflows/farm.yml/runs?per_page=100&page=3&event=push').get('workflow_runs',[]):
    if r['head_sha']==A.get('tip'): print('   its own run:',r['id'],r['status'],r['conclusion'],r['created_at'],[(j['name'],j['conclusion']) for j in api(f"actions/runs/{r['id']}/jobs?per_page=100").get('jobs',[])][:8])
