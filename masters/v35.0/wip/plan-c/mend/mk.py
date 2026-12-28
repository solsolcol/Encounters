#!/usr/bin/env python3
# mk.py · every find's mend as its own small diff, made from the tree's file by unique strings: python3 -I mk.py  -> diffs/<id>.diff (against the tree; a find that needs the chapter's phone helper names it: lay <ch>-0-phone.diff first), new/<chapter>.js (all of that chapter's finds together), one/<id>/<chapter>.js (that find alone, with what it needs)
import sys,os,difflib,shutil
R=os.environ.get('REPO') or ('/home/user/Encounters/' if os.path.isdir('/home/user/Encounters') else os.getcwd()+'/'); M=os.path.dirname(os.path.abspath(__file__))+'/'
F={}; NEED={}; LATER={}
CH={'ch1':'src/chapters/ch1.js','ch2':'src/chapters/ch2.js','ch3':'src/chapters/ch3.js','ch4':'src/chapters/ch4.js','ch5':'src/chapters/ch5.js','e2c1':'src/chapters/e2/e2c1.js','e2c2':'src/chapters/e2/e2c2.js','e2c3':'src/chapters/e2/e2c3.js','e2c4':'src/chapters/e2/e2c4.js','e2c5':'src/chapters/e2/e2c5.js','e3c1':'src/chapters/e3/e3c1.js','e3c3':'src/chapters/e3/e3c3.js','e3c4':'src/chapters/e3/e3c4.js','e3c5':'src/chapters/e3/e3c5.js','e3c2':'src/chapters/e3/e3c2.js'}
def find(i,ch,what,*rep,needs=None): F[i]=(ch,list(rep),what); NEED[i]=needs
exec(open(M+'finds.py',encoding='utf-8').read())
NEED.update(LATER)
def lay(s,i):
    for a,b in F[i][1]:
        n=s.count(a)
        if n!=1: print('!!',i,'found',n,'times:',a[:100]); sys.exit(1)
        s=s.replace(a,b)
    return s
def put(p,s): os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w',encoding='utf-8').write(s)
def chain(i):
    out=[]; q=NEED[i]
    while q: out.insert(0,q); q=NEED[q]
    return out
together={}
for i in F:
    ch,rep,what=F[i]; src=open(R+CH[ch],encoding='utf-8').read(); base=src
    for q in chain(i): base=lay(base,q)
    s=lay(base,i)
    d=''.join(difflib.unified_diff(base.splitlines(True),s.splitlines(True),'a/'+CH[ch],'b/'+CH[ch],n=3)); put(M+'diffs/'+i+'.diff',d); put(M+'one/'+i+'/'+ch+'.js',s)
    gone=[l for l in d.splitlines() if l.startswith('-') and not l.startswith('---')]; print(f"{i:20s} {ch:5s} +{sum(1 for l in d.splitlines() if l.startswith('+') and not l.startswith('+++'))} -{len(gone)}  {what}"+(f"  (after {NEED[i]})" if NEED[i] else ''))
    if i not in globals().get('PARKED',()): together[ch]=lay(together.get(ch,src),i)
for ch,t in together.items(): put(M+'new/'+ch+'.js',t)
# a set of finds laid together, by name, as one diff:  SETS in finds.py -> sets/<name>.diff (what a film of the farm is asked with)
SETS=globals().get('SETS',{})
for name,ids in SETS.items():
    by={}; laid={}
    for i in ids:
        ch=F[i][0]; t=by.get(ch,open(R+CH[ch],encoding='utf-8').read()); had=laid.setdefault(ch,set())
        for q in chain(i)+[i]:
            if q not in had: t=lay(t,q); had.add(q)
        by[ch]=t
    put(M+'sets/'+name+'.diff',''.join(''.join(difflib.unified_diff(open(R+CH[ch],encoding='utf-8').read().splitlines(True),t.splitlines(True),'a/'+CH[ch],'b/'+CH[ch],n=3)) for ch,t in by.items()))
print('together:',' '.join(sorted(together)))
