import json, subprocess, re
g=lambda n: json.loads(subprocess.run(['git','show',':%d:docs/inventory/allow.json'%n],capture_output=True,text=True).stdout)
b,o,t=g(1),g(2),g(3); have={r['what'] for r in o.get('e5c4',[])}; base={r['what'] for r in b.get('e5c4',[])}; new=[r for r in t.get('e5c4',[]) if r['what'] not in base and r['what'] not in have]
for r in new: r['his']=re.sub(r'\(((?:p4|p5[34])[a-z]+?)hhf\)', r'(\1hf)', r['his'])
o.setdefault('e5c4',[]).extend(new); raw=subprocess.run(['git','show',':2:docs/inventory/allow.json'],capture_output=True,text=True).stdout; txt=json.dumps(o,indent=1,ensure_ascii=False); s0=json.dumps(g(2),indent=1,ensure_ascii=False)
print('the file is written the same way:', s0.strip()==raw.strip()); open('docs/inventory/allow.json','w',encoding='utf-8').write(txt+('\n' if raw.endswith('\n') else '')); print(len(new),'rows added to e5c4;', [k for k in o])
