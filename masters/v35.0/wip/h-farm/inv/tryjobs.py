import importlib.util as iu, pathlib, sys, json
T=pathlib.Path(__file__).parent; s=iu.spec_from_file_location('farm', T/'tree/tools/farm/farm.py'); F=iu.module_from_spec(s); s.loader.exec_module(F); F.R=pathlib.Path('/home/user/Encounters')
def p(name, files):
    f=T/(name+'.diff'); f.write_text(''.join(f'diff --git a/{x} b/{x}\n--- a/{x}\n+++ b/{x}\n@@ -1 +1 @@\n-a\n+b\n' for x in files)); return str(f)
old=[f'src/chapters/{k}.js' if k.startswith('ch') else f'src/chapters/{k[:2]}/{k}.js' for k in ['ch1','ch2','ch3','ch4','ch5']+[f'e{e}c{c}' for e in (2,3,4,5) for c in range(1,6)] if k!='e5c5']
for name, files, by in (('own-e5c4', ['masters/v32.0/parts/b_xroad.js','docs/x.md'], 'E5C4-MOVE'), ('engine', ['src/main.js'], 'H-LOAD'), ('engine-and-e4c3', ['src/main.js','masters/v26.0/parts/b_ground.js'], 'H-LOAD'), ('finale-and-e5c4', ['masters/v33.0/parts/y_endings.js','masters/v32.0/parts/b_xroad.js'], 'H-SPEED'), ('e4c3-by-a-stranger', ['masters/v26.0/parts/b_ground.js'], 'H-LOAD'), ('all-24', old, 'PLAN-A'), ('seven', old[:7], 'PLAN-B')):
    o={'by':by,'patch':p(name,files),'mins':40}; J=[*F.moves(o), ('every chapter','node runtests.mjs chapter',None), ('text','node runtests.mjs text',None)]
    print(f'{name} by {by}: rank {F.rank(J,o)}: '+', '.join(n for n,_,_ in J))
print(json.dumps(F.gone(['e5c4'])))
L=F.harness(['free'],dict(mins=40,quiet=1)); print(len(L),'free:', [n for n,_,_ in L if n.startswith('inventory')])
L=F.harness(['all'],dict(mins=40,quiet=1)); print(len(L),'all:', [n for n,_,_ in L if n.startswith('inventory')]); o={'patch':str(T/'own-e5c4.diff')}
print('kept by reach:', [n for n,_,_ in F.reach(L,o['patch']) if n.startswith(('inventory','net','walk'))]); print('secs', F.secs_of('inventory e2c1 e2c2',0), F.secs_of('221 · inventory e5c4',1), F.secs_of('net ch1',0), F.secs_of('walk e2c1',1))
