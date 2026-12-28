# openonly.py: THE OPENING OF e5c3 ALONE over the newest tip, laid into tree2/: his list on, the other six films as they are live
import os,re,json,subprocess
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/'; O=D+'tree2/'; PX=D+'w/px/'; TR=D+'tree/masters/v31.0/parts/'; HI=D+'w/himeng/parts/'
rd=lambda p: open(p,encoding='utf-8').read()
def wr(p,s):
    os.makedirs(os.path.dirname(p),exist_ok=True); open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p)
def one(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:140]); return s.replace(a,b)
P=O+'masters/v31.0/parts/'
# ---- the engine: his seam, his three files, the camera's newest language
m=rd(O+'src/main.js'); x=rd(PX+'src/main.js')
imp=[l for l in x.split('\n') if "from './people/himself.mjs'" in l][0]; L=m.split('\n'); i=max(k for k,l in enumerate(L[:40]) if l.startswith('import ')); L.insert(i+1,imp); m='\n'.join(L)
lib=[l for l in x.split('\n') if l.startswith('  lib: {') and 'himself' in l][0]; old=[l for l in m.split('\n') if l.startswith('  lib: { people:')]; assert len(old)==1; m=one(m,old[0],lib); wr(O+'src/main.js',m)
for f in ('himself','himsit','him'): wr(O+'src/people/%s.mjs'%f,rd(PX+'src/people/%s.mjs'%f).replace('p55zavn','p55zavh'))
# (the camera's newest language, joined to what the tip has since: three ways, over the commit it was written on)
M_='/home/user/Encounters'; B0='2dd2314de1b95483e9974c350a1a7a3b80563f18'
for f in ('shots','over','heads'):
    q='src/films/%s.mjs'%f
    if os.path.exists(PX+q):
        g=lambda c: subprocess.run(['git','-C',M_,'show',c+':'+q],capture_output=True,text=True).stdout
        H_=open(D+'w/open.base').read().strip(); t0,t1,mine=g(B0),g(H_),rd(PX+q)
        if t0==t1: wr(O+q,mine); continue
        for n,v in (('a',t1),('o',t0),('b',mine)): open(D+'w/mf.'+n,'w',encoding='utf-8').write(v)
        r=subprocess.run(['git','merge-file','-p',D+'w/mf.a',D+'w/mf.o',D+'w/mf.b'],capture_output=True,text=True); assert r.returncode==0,(f,'two ways',r.returncode); wr(O+q,r.stdout); print(f,'joined to the tip')
# ---- the chapter's rows
a=rd(P+'a_head.js'); ax=rd(PX+'masters/v31.0/parts/a_head.js'); a=one(a,"      'e4dog', 'e4buddha', 'w4garland'\n","      'e4dog', 'e4buddha', 'w4garland',\n      /* Master Zavier himself, for the pictures of the opening that are not his own eyes (c_zzahim.js; declared in `reuseInEpisode`) */\n      'p53faces', 'p55zav', 'p55zavh', 'p55zavsk'\n")
g=[l for l in a.split('\n') if l.strip().startswith('w4garland: "the jasmine')][0]; assert g.rstrip().endswith('" },'); rows=[l for l in ax.split('\n') if re.match(r'\s+p55zav(h|sk)?: "',l)]; assert len(rows)==3; a=one(a,g,g.rstrip()[:-3]+',\n'+'\n'.join(rows)); wr(P+'a_head.js',a)
t=rd(P+'a_twins.js'); tx=rd(PX+'masters/v31.0/parts/a_twins.js'); rows=[re.match(r'(\s+(p55zavh?): \{.*\}),?\s*$',l) for l in tx.split('\n')]; rows={r[2]:r[1] for r in rows if r}; assert set(rows)=={'p55zav','p55zavh'},rows.keys()
k=t.rindex('\n    };'); t=t[:k]+',\n'+',\n'.join(rows[q] for q in ('p55zav','p55zavh'))+t[k:]; sh=dict(re.findall(r'(p55zavh?) ([0-9a-f]{12})',tx)); t=one(t,'w53alms 99d23ac36891 */','w53alms 99d23ac36891, p55zav %s, p55zavh %s */'%(sh['p55zav'],sh['p55zavh'])); wr(P+'a_twins.js',t)
wr(O+'masters/v31.0/assemble.py',rd(PX+'masters/v31.0/assemble.py'))
j=json.loads(rd(PX+'assets/faces-e5c3.json')); 
def strip(o):
    if isinstance(o,dict): return {k:strip(v) for k,v in o.items() if k!='u53chant'}
    if isinstance(o,list): return [strip(v) for v in o if v!='u53chant']
    return o
wr(O+'assets/faces-e5c3.json',json.dumps(strip(j),separators=(',',':'),ensure_ascii=False)); print('faces',list(j.keys())[:8])
b=rd(O+'build.py'); i=b.index("    'p55zavh':"); j=b.index('\n',i)+1; b=b[:j]+"    'p53faces':     ('assets/faces-e5c3.json', True, False),\n"+b[j:]; wr(O+'build.py',b)
# ---- play's own part: his readiness, whose body a picture draws, the curtain
d=rd(PX+'masters/v31.0/parts/d_play.js'); new=[l for l in rd(TR+'d_play.js').split('\n') if 'preroll: (() =>' in l]; assert len(new)==1; L=[l for l in d.split('\n') if 'preroll: (() =>' not in l]; i=[k for k,l in enumerate(L) if l.strip()=='films: FILMSAPI,']; assert len(i)==1; L.insert(i[0],new[0]); wr(P+'d_play.js','\n'.join(L))
# ---- the pictures: only the opening's list is on
z=rd(TR+'z_shots.js'); z=one(z,"  const SHOTS53 = (() => {\n","  /* (28 Dec 2026: THE OPENING GOES LIVE FIRST, by itself: a film whose name is not in here is as it was, out of his own eyes; the others are switched on as each of them beats what is live) */\n  const ON53 = ['open'];\n  const SHOTS53 = (() => {\n")
q=re.search(r"const listOf = \((\w+)[^)]*\) => ",z); print('listOf',q and q[0], z[q.end():q.end()+160] if q else re.findall(r"listOf[^\n]{0,200}",z)[:3])
wr(D+'w/zs.tmp',z)
v=rd(P+'z_tail.js'); v=one(v,"      intro: { hand: 0.6,","      intro: { shots: SHOTS53.of('open'), hand: 0.6,"); wr(P+'z_tail.js',v)
h=rd(HI+'c_zzahim.js').replace('p55zavn','p55zavh'); wr(P+'c_zzahim.js',h)
print('rows laid')
