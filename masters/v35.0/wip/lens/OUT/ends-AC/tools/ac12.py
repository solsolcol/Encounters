# ac12.py: the two clashes of merge3.py settled; the new words and their counted lengths
import os,re,json,shutil
S='/tmp/claude-0/s/917798009212/scratchpad/ag/'; A=S+'lens/ac/'; D=S+'dir/tree/'; P='masters/v32.0/parts/'
s=open(D+P+'c_zzahim.js',encoding='utf-8').read()
def one(a,b,n=1):
    global s; assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
one("A: himMorning54('A'), B: himMorning54('B'), C: himMorning54('C'),","A: (T) => himMarksAC('A', T), B: himMorning54('B'), C: (T) => himMarksAC('C', T),")
i=s.index("          B: (T) => [[T.zv54B4 - 1.0"); j=s.index(' }, places: ',i); k=s.index('C: (T) => ',i); assert i<k<j; s=s[:k]+"C: (T) => himLooksAC('C', T)"+s[j:]
one("deeds: { fence: himFeels54,","deeds: { A: himDeedsAC.A, C: himDeedsAC.C, fence: himFeels54,")
m=open(A+P+'c_zzahim.js',encoding='utf-8').read()
def lineA(t): return [l for l in t.split('\n') if re.search(r"^\s*A: \(T\) => ",l)]
print('A looks mine:',[l.strip()[:150] for l in lineA(m)]); print('A looks his:',[l.strip()[:150] for l in lineA(s)])
la,lb=lineA(m),lineA(s)
if len(la)==1 and len(lb)==1 and la!=lb: s=s.replace(lb[0],la[0])
open(A+P+'c_zzahim.js.n','w',encoding='utf-8').write(s); os.replace(A+P+'c_zzahim.js.n',A+P+'c_zzahim.js')
# the words
T=json.load(open(S+'lens/w/talk2.json')); lp=A+'masters/v32.0/script/lines.json'; L=json.load(open(lp,encoding='utf-8')); rows=L['lines'] if isinstance(L,dict) else L; K={r['key']:r for r in rows}
OWN={'zv54A15':3.7,'zv54A19':5.0,'ry54C5':6.3,'zv54A20':1.3,'bn54C1':1.5,'zv54C11':1.6,'zv54A17':3.9,'ry54A8':2.9,'zv54A18':3.2,'ly54C3':3.7,'zv54C10':4.8}
for sc in T:
    if sc['scene'] not in ('endA','endC'): continue
    for r in sc['lines']:
        k=r.get('key')
        if not k or r['today']: continue
        n=len(re.findall(r"[A-Za-z']+",r['text'])); K[k].update(text=r['text'],secs=OWN.get(k,round(0.36*n+0.1,2)),where=r['where'],who=r['who']); print(k,K[k]['secs'],r['text'])
raw=open(lp,encoding='utf-8').read(); ind=2 if '\n  ' in raw else None
open(lp+'.n','w',encoding='utf-8').write(json.dumps(L,ensure_ascii=False,indent=1 if re.search(r'\n "',raw) else ind)+('\n' if raw.endswith('\n') else '')); os.replace(lp+'.n',lp)
