# merge2.py [--write] <agent> ...: merge.py with the known overlaps settled first (the tracker's "TO SETTLE AT THE MERGE"), each the same way every time and each said:
#  a_head.js's list of models (every fork adds to one line): their new keys taken off, the line merged clean, all of them put back once; the reuse table's rows once a key;
#  b_world.js: SPEED's `moves: true` laid after; SHOPH.rows pushed once (ROWS' own line kept, ABOVE's left out where ROWS has it).
import os,sys,re,subprocess,shutil,filecmp
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/'; R='/home/user/Encounters/'
a=sys.argv[1:]; write='--write' in a; a=[x for x in a if x!='--write']
T=S+'try/'; W=S+'try.in/'; os.makedirs(S+'t/src/chapters/e5',exist_ok=True)
for d in (T,W): shutil.rmtree(d,ignore_errors=True)
shutil.copytree(R+'masters/v33.0/parts',T); os.makedirs(W); bad=0; keys=[]; notes=[]
rd=lambda p:open(p,encoding='utf-8').read()
LIST=re.compile(r"^      'w55mstand',.*$",re.M); base_list=LIST.search(rd(S+'base/a_head.js')).group(0); K=lambda l:re.findall(r"'([a-z0-9]+)'",l)
MOVE="stand(R.key, 0, 0, 0, R.turn || 0, { parent: g, moves: true, done:"; STAY=MOVE.replace('moves: true, ',''); moves=False
PUSH=re.compile(r"^ *\(SHOPH\.rows \|\| \(SHOPH\.rows = \[\]\)\)\.push\(\{ units, zf, f, base \}\);.*\n",re.M)
LOOP=[None]; PLATE=[None]; DAYO=[False]; GOES=[None]
rowsHas='rows' in a and PUSH.search(rd(S+'rows/parts/b_world.js')) is not None
for ag in a:
    P=S+ag+'/parts/'; n=0
    for f in sorted(os.listdir(P)):
        if not f.endswith('.js'): continue
        b,t,c=S+'base/'+f,P+f,T+f
        if not os.path.exists(b):
            if os.path.exists(c) and not filecmp.cmp(c,t,False): print('  CLASH new file',f); bad+=1
            shutil.copy(t,c); n+=1; print('  %s: new file %s (%d lines)'%(ag,f,sum(1 for _ in open(t,encoding='utf-8')))); continue
        s=rd(t)
        if f=='a_head.js':
            for pl in re.findall(r"^      'p55cheryl', 'p55cherylh',.*$",s,re.M):                       # (the people's line: keys.py writes it)
                q=re.search(r"^      'p55cheryl', 'p55cherylh',.*$",rd(b),re.M).group(0)
                if pl!=q: s=s.replace(pl,q)
            m=LIST.search(s)
            if m and m.group(0)!=base_list:
                new=[k for k in K(m.group(0)) if k not in K(base_list)]; gone=[k for k in K(base_list) if k not in K(m.group(0))]; assert not gone,(ag,gone)
                keys+= [k for k in new if k not in keys]; s=s.replace(m.group(0),base_list); notes.append('%s adds %s'%(ag,' '.join(new)))
        if f=='b_world.js':
            if MOVE in s: moves=True; s=s.replace(MOVE,STAY)
            if ag!='rows' and rowsHas and PUSH.search(s): s=PUSH.sub('',s); notes.append(ag+": its SHOPH.rows line left out (ROWS has it)")
        if f=='b_world.js' and ag=='frames':
            m=re.search(r" : loop \? (LOB\.x \+ \(\(\(\(\{.*?loop / 2) : LOB\.x \+ R\.x0 \+ R\.dir \* R\.v \* t;",s)
            if m: LOOP[0]=m.group(1); s=s.replace(m.group(0)," : LOB.x + R.x0 + R.dir * R.v * t;"); notes.append("frames: the morning's traffic loop laid after LIFE's line")
            m=re.search(r"^ *place\('bkPlate',.*$",s,re.M); b0=re.search(r"^ *place\('bkPlate',.*$",rd(b),re.M).group(0)
            if m and m.group(0)!=b0: PLATE[0]=m.group(0); s=s.replace(m.group(0),b0); notes.append("frames: the breakfast plate's paint laid after SPEED's group")
        x="lookNameW = name; dayOut(name === 'MORNING');"
        if f=='b_world.js' and ag=='frames' and x in s: DAYO[0]=True; s=s.replace(x,'lookNameW = name;')
        if f=='c_yfilm.js' and ag=='frames':
            m=re.search(r"^        her0 = T\.ch55b1 \+ 1\.5; (shot\(T\.ch55b1.*)$",s,re.M)
            if m: GOES[0]=m.group(1); s=s.replace(m.group(0),"        her0 = T.ch55b1 + 1.5; leaves(T.ch55b1 + 1.75, T.ch55b2 - 0.35);"); notes.append("frames: ending B's own shot of her going laid on MOTION's clock")
        t2=W+ag+'-'+f; open(t2,'w',encoding='utf-8').write(s)
        if filecmp.cmp(b,t2,False): continue
        r=subprocess.run(['git','merge-file','-p','--diff3','-L','ours','-L','base','-L',ag,c,b,t2],capture_output=True,text=True)
        open(c,'w',encoding='utf-8').write(r.stdout); n+=1
        if r.returncode!=0: bad+=1; print('  %s: %d CONFLICT(S) in %s'%(ag,r.returncode,f))
    print('  %s: %d files'%(ag,n))
p=T+'a_head.js'; s=rd(p); m=LIST.search(s)
if keys:
    add=[k for k in keys if ("'%s'"%k) not in s]
if keys and add:
    line=m.group(0).rstrip(); assert line.endswith(','); s=s.replace(m.group(0),line+' '+' '.join("'%s',"%k for k in add)); open(p,'w',encoding='utf-8').write(s); notes.append('the list of models: + '+' '.join(add))
p=T+'b_world.js'; s=rd(p)
if moves: assert s.count(STAY)==1,s.count(STAY); s=s.replace(STAY,MOVE)
if DAYO[0]: x='      lookNameW = name;'; assert s.count(x)==1,s.count(x); s=s.replace(x,x+" dayOut(name === 'MORNING');")
if LOOP[0]: x=' : LOB.x + R.x0 + R.dir * R.v * t;'; assert s.count(x)==1,s.count(x); s=s.replace(x,' : loop ? '+LOOP[0]+x)
if PLATE[0]: m=re.search(r"^ *place\('bkPlate',.*$",s,re.M).group(0); s=s.replace(m,PLATE[0].replace('{ parent: gL,','{ parent: gLin,') if 'gLin' in m else PLATE[0])
if 'mWinLit, mShopGlow, mSodium]' in s and 'const mShopGlow' not in s: s=s.replace('mWinLit, mShopGlow, mSodium]','mWinLit, mSodium]'); notes.append("the coffee shop's old painting out of the morning's list (HOTEL took it out)")
if 'speed' in a and 'hotel' in a: x='(x - STX.hw) / (x + 6.0) > SHOPH.near - 0.15'; assert s.count(x)==1; s=s.replace(x,'(x - STX.hw) / (x + (p.x > LOB.x ? 11.3 : 6.0)) > SHOPH.near - 0.15'); notes.append("lobbySeen counts the coffee shop's window (11.3)")
if 'hotel' in a or 'above' in a or 'life' in a:
    n=len(re.findall(r'SHOPH\.rows = \[\]',s)); notes.append('SHOPH.rows pushed %d time(s)'%n)
open(p,'w',encoding='utf-8').write(s)
if GOES[0]:
    p=T+'c_yfilm.js'; s=rd(p); m=re.search(r"^        (her0 = T\.ch55b1 \+ [0-9.]+;) leaves\(T\.ch55b1 \+ 1\.75, T\.ch55b2 - 0\.35\);$",s,re.M); assert m; s=s.replace(m.group(0),'        '+m.group(1)+' '+GOES[0]); open(p,'w',encoding='utf-8').write(s)
# one row a key in the reuse table (b_world.js and a_head.js)
for f in ('a_head.js','b_world.js'):
    p=T+f; s=rd(p); seen={}; out=[]
    for l in s.split('\n'):
        m=re.match(r"^    (w54rainfar|w52busstop): '",l)
        if m:
            if m.group(1) in seen: notes.append('%s: a second row for %s left out'%(f,m.group(1))); continue
            seen[m.group(1)]=1
        out.append(l)
    open(p,'w',encoding='utf-8').write('\n'.join(out))
for x in notes: print('  ·',x)
if bad: print('CONFLICTS',bad); sys.exit(1)
r=subprocess.run(['python3','-I',R+'masters/v33.0/assemble.py','--out',S+'t/src/chapters/e5/e5c5.js'],capture_output=True,text=True,env=dict(os.environ,ENC_PARTS=T)); print('  assemble',r.returncode,(r.stdout+r.stderr).strip().split('\n')[-1][:220])
if write and r.returncode==0:
    for f in os.listdir(T): shutil.copy(T+f,R+'masters/v33.0/parts/'+f)
    print('WRITTEN to masters/v33.0/parts')
