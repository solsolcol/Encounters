import importlib.util as iu, pathlib, json, sys, io, contextlib
T=pathlib.Path(__file__).parent; s=iu.spec_from_file_location('farm', T/'lay/tools/farm/farm.py'); F=iu.module_from_spec(s); s.loader.exec_module(F); F.R=pathlib.Path('/home/user/Encounters')
D=T/'cards'; D.mkdir(exist_ok=True); F.CARD2=D/'card2.json'; F.CARDS={'card2':F.CARD2,'card1':D/'card1.json'}
def cards(two=True, one=True, held2=''): 
    for p in F.CARDS.values(): p.unlink(missing_ok=True)
    if two: F.CARD2.write_text(json.dumps(dict(session='two', **({'held':held2} if held2 else {}))))
    if one: F.CARDS['card1'].write_text(json.dumps({'session':'one'}))
def queue(on, wait, secs=600): F.waiting=lambda fresh=60: [dict(on=True,gone=False,held=False,name='walk ch1') for _ in range(on)]+[dict(on=False,gone=False,held=False,name='x') for _ in range(wait)]
def ledger(L):
    class G:
        def __enter__(s): return L
        def __exit__(s,*a): pass
    F.Ledger=G
import time
chk=[('motion check','node tools/filmcheck/filmcheck.mjs',None),('faces on the lines','x',None),('every chapter','x',None),('text','x',None)]
A={'a check':chk,'one walk':[('walk ch3','x',None)],'a net':[('net e5c3 ch1','x',None)],'an inventory':[('inventory e5c4','x',None)],'fixture':[('fixture','node runtests.mjs fixture',None)],'a film':[('film','node tools/gpu/rec.mjs open',None)],'exact':[('same','OUT=x node tools/gpu/hsame.mjs e5c5',None)],'exact, own copy':[('same','node farm-with/hsame.mjs e5c5',None)],'only read':[('reads','node --check tools/gpu/hsame.mjs',None)],'ten walks':[(f'walk e2c{i}','x',None) for i in range(10)]}
def go(title):
    print('==',title)
    for n,J in A.items():
        o={'by':'H-X'}; b=io.StringIO()
        with contextlib.redirect_stdout(b): r=F.place(o,J)
        print(f'  {n:16} -> {r:7} {b.getvalue().strip()[:150]}')
cards(); queue(12,0); ledger([]); go('GitHub has machines free')
queue(20,30); go('GitHub full, thirty wait; the second machine empty')
ledger([dict(at='card2',t=time.time()-60,secs=300,rank=1,name='x') for _ in range(20)]); go('GitHub full, thirty wait; twenty jobs asked of the second machine a minute ago')
cards(two=False,one=False); go('no rented machine at all')
cards(held2='a release'); go('the second one held')
cards(); 
for w in ('card1','card2','github'):
    print('--on',w,F.place({'on':w,'by':''},chk))
