import json, subprocess, time, re, sys
def api(p):
    r=subprocess.run(['gh','api','repos/solsolcol/encounters/'+p],capture_output=True); return json.loads(r.stdout) if r.returncode==0 else None
t=time.time(); seen=set()
while time.time()-t < float(sys.argv[1]):
    R=api('actions/workflows/farm.yml/runs?per_page=30&event=push') or {'workflow_runs':[]}
    for r in R['workflow_runs']:
        if not re.search(r'\bbuild 22[3-9]\b', r['display_title']): continue
        J=(api(f"actions/runs/{r['id']}/jobs?per_page=100") or {'jobs':[]})['jobs']; I=[j for j in J if ' inventory ' in ' '+j['name']]
        for j in I:
            k=(j['id'],j['status'])
            if k in seen: continue
            seen.add(k); print(time.strftime('%H:%M:%S',time.gmtime()), r['id'], j['name'], j['status'], j['conclusion'], (j.get('started_at') or '')[11:19], (j.get('completed_at') or '')[11:19], flush=True)
    if seen and len({k[0] for k in seen if k[1]=='completed'})>=5: print('all five'); break
    time.sleep(25)
