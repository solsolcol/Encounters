# mkland.py: THE OPENING OF e5c4 ALONE, laid into land/ (a copy of the newest live version with lens-6, the sound engine, his engine, ROAD's light and the village's third cut already in it): everything the opening needs out of tree/, the other six films' code untouched
import os,re,json,shutil,subprocess,sys
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/'; L=D+'land/'; T=D+'open-src/'; P='masters/v32.0/parts/'; LIVE=D+'w/land/live/'
rd=lambda p: open(p,encoding='utf-8').read()
def wr(p,s):
    os.makedirs(os.path.dirname(p),exist_ok=True); open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p)
def one(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:160]); return s.replace(a,b)
def link(r):
    a=T+r; b=L+r; os.makedirs(os.path.dirname(b),exist_ok=True)
    if os.path.lexists(b): os.remove(b)
    os.link(a,b)
def copy(r):
    a=T+r; b=L+r; os.makedirs(os.path.dirname(b),exist_ok=True)
    if os.path.lexists(b): os.remove(b)
    shutil.copy2(a,b)
# (a text file others have changed since my copy's ground: theirs and mine laid together, never mine over theirs)
G0=subprocess.run(['git','rev-parse','HEAD'],cwd=T,capture_output=True,text=True).stdout.strip(); merged=[]
def lay(r):
    if not os.path.exists(L+r): copy(r); return
    if r=='tools/face/pass.json':
        A=json.loads(rd(L+r)); A.update({k:v for k,v in json.loads(rd(T+r)).items() if k not in A and v.get('file') in ('p55zavn.glb',)}); os.remove(L+r); wr(L+r,json.dumps(A,indent=1)); return
    if os.path.exists(D+'w/hsnap/'+r): copy(r); return
    was=subprocess.run(['git','show',G0+':'+r],cwd=L,capture_output=True); tip=subprocess.run(['git','show','HEAD:'+r],cwd=L,capture_output=True)
    if tip.returncode or was.returncode or was.stdout==tip.stdout: copy(r); return
    if tip.stdout==open(T+r,'rb').read(): return
    w=D+'w/land/m3/'; os.makedirs(w,exist_ok=True); open(w+'a','wb').write(open(T+r,'rb').read()); open(w+'o','wb').write(was.stdout); open(w+'b','wb').write(tip.stdout)
    q=subprocess.run(['git','merge-file','-p',w+'a',w+'o',w+'b'],capture_output=True)
    if q.returncode==1 and r=='tools/filmcheck/page.js' and q.stdout.count(b'flies, study, owed')==1: q=subprocess.run(['git','merge-file','-p','--theirs',w+'a',w+'o',w+'b'],capture_output=True)      # (one line both of us gave a word to: the tip's has both words)
    assert q.returncode==0,(r,'does not merge',q.returncode); merged.append(r); os.path.lexists(L+r) and os.remove(L+r); open(L+r,'wb').write(q.stdout)
# the live parts kept aside once (what stands in land/ before me)
if not os.path.isdir(LIVE): shutil.copytree(L+P,LIVE); shutil.copy2(L+'build.py',LIVE+'build.py.txt'); shutil.copy2(L+'src/main.js',LIVE+'main.js.txt')
# ---- 1. files as they are in my copy
changed=[l.strip() for l in open(D+'w/land/changed.txt') if l.strip()]
SKIP=re.compile(r'^(build\.py|\.gitignore|src/chapters/|src/main\.js|src/films/(over|shots)|src/light/|tools/light/|masters/v31\.0|assets/faces-e5c3|masters/v34\.0/faces/(chapters|data|notes)/e5c3|assets/audio|masters/v32\.0/sound|masters/v32\.0/parts/|docs/|fixturetest|tools/films/board|tools/filmcheck/films/e5c3|tools/filmcheck/e5c4/allow|tools/net/allow|masters/v35\.0/wip|tools/films/who|tools/listsin)')
n=0
for r in changed:
    if SKIP.match(r) or not os.path.exists(T+r): continue
    if re.search(r'\.(glb|webp|mp3|ogg|npy|gz)$',r): link(r)
    else: lay(r)
    n+=1
for r in ['src/films/hear.mjs','tools/films/heard.mjs','tools/films/listen.mjs','tools/films/ways.js','docs/FACE-STANDARD.md','docs/ANIMATION-LIBRARY.md','docs/animlib.json','docs/animlib-notes.json']: copy(r)
print(n,'files as they are; laid together with the tip\'s:',merged)
# ---- 2. the opening's sounds, and no other
OPENS=['u54bins','u54plate','u54stool','u54shut','u54tube','u54car','u54cloth2','u54zin','u54ryin1','u54stir','u54ryout2','u54st1','u54st2','u54st3','u54st4','u54st5']
for s in OPENS: link('assets/audio/%s.mp3'%s); link('assets/audio-opus/%s.ogg'%s)
for r in changed:
    if r.startswith('masters/v32.0/sound/film/'): (link if r.endswith('.mp3') else copy)(r)
k=json.loads(rd(L+'masters/v32.0/sound/picks.json')); kt=json.loads(rd(T+'masters/v32.0/sound/picks.json')); k={a:b for a,b in k.items() if b.get('made')!='film'}; k.update({a:kt[a] for a in OPENS}); wr(L+'masters/v32.0/sound/picks.json',json.dumps(k,indent=1,ensure_ascii=False)+'\n')
e=rd(L+'masters/v32.0/sound/encode.py')
if "o.get('made') == 'film'" not in e: e=one(e,'for n, o in PICKS.items():\n',"for n, o in PICKS.items():\n    if o.get('made') == 'film': continue      # (28 Dec 2026: what the films shot again are heard with: film/make.py)\n"); wr(L+'masters/v32.0/sound/encode.py',e)
m=rd(LIVE+'main.js.txt'); wr(L+'src/main.js',m); r=subprocess.run([sys.executable,'-I','masters/v32.0/sound/film/rows.py'],cwd=L,capture_output=True,text=True); assert r.returncode==0,r.stderr[-600:]; print('sounds:',r.stdout.strip())
# ---- 3. build.py: the new files' rows, and the chapter's own list
b=rd(LIVE+'build.py.txt'); bt=rd(T+'build.py'); have=[l for l in bt.split('\n') if re.match(r"    'p55zavn': +\('assets/",l) and l not in b]
if have:
    i=b.index("    'p55zavh': "); j=b.index('\n',i)+1; b=b[:j]+have[0]+'\n'+b[j:]
if "'p55zavh', 'p55zavn'" not in b: b=one(b,"'p55zav', 'p55zavh', 'p55drv'","'p55zav', 'p55zavh', 'p55zavn', 'p55drv'")
wr(L+'build.py',b); print('build.py rows',len(have))
# ---- 4. the chapter's parts
a=rd(LIVE+'a_head.js'); at=rd(T+P+'a_head.js')
if "'p55zavsk'" not in a:
    a=one(a,"      'flashlight'\n",at[at.index("      'flashlight',\n"):at.index("'p55zavsk'\n")+len("'p55zavsk'\n")])
    i=at.index('      p53lilyhf:'); j=at.index('\n',at.index('p55zavsk: "',i)); l=[x for x in a.split('\n') if x.strip().startswith('p53lilyhf:')]; assert len(l)==1; a=a.replace(l[0],at[i:j])
wr(L+P+'a_head.js',a)
for f in ('a_roles.js','c_play.js','d_play.js','c_zzface.js'): copy(P+f)
# (the village: the supper's own table, and the sign that goes as the laugh ends)
v=rd(LIVE+'b_worldv_village.js'); vt=rd(T+P+'b_worldv_village.js'); i=vt.index("      /* THE SUPPER'S OWN TABLE"); j=vt.index('\n',vt.index('dishes54v(mMid, mSh, tab(-1.6, 98.2',i))+1; blk=vt[i:j]
prev=vt[:i].rstrip('\n').split('\n')[-1]; assert v.count(prev)==1,('the line before the table',v.count(prev),prev[:120]); k_=v.index(prev)+len(prev)+1; v=v[:k_]+blk+v[k_:]
# (HIS STOOL, one of the stacked ones pulled up to that table's end)
q="        for (const [x, z, n, bl] of [[-4.02, H.z0 + 0.62, 8, 5]"; assert v.count(q)==1 and vt.count(q)==1; i=vt.index('\n',vt.index(q))+1; j=vt.index('\n',vt.index('stool(mR, -1.6, 0, 99.05',i))+1; k_=v.index('\n',v.index(q))+1; v=v[:k_]+vt[i:j]+v[k_:]
v=one(v,"m = T ? T.ml54o1 + 0.5 : 0","m = T ? T.ml54o1 - 0.25 : 0"); wr(L+P+'b_worldv_village.js',v)
z=rd(LIVE+'b_zvillage.js'); zt=rd(T+P+'b_zvillage.js'); i=zt.index("      /* (28 Dec 2026: THE SUPPER'S OWN TABLE"); j=zt.index('\n',zt.index('setAt(-1.6, 98.2',i))+1; blk=zt[i:j]; prev=zt[:i].rstrip('\n').split('\n')[-1]; assert z.count(prev)==1,(z.count(prev),prev[:160]); k_=z.index(prev)+len(prev)+1; z=z[:k_]+blk+z[k_:]; wr(L+P+'b_zvillage.js',z)
# (the cast: faces and his own light; the five's new stands and the changed ways are the opening's alone)
c=rd(T+P+'c_cast.js'); cl=rd(LIVE+'c_cast.js'); i=c.index('    /* (28 Dec 2026: these five rested with both hands'); j=c.index("    const TWO54 = ["); j=c.index('\n',j)+1; c=c[:i]+c[j:]
c=one(c,"const R = ROLES[name].use, sk = {}, own = TWO54.includes(name) ? 'Stand_L' : R.rest;","const R = ROLES[name].use, sk = {};"); c=one(c,"take: own, talk: R.talk || null, skins: sk","take: R.rest, talk: R.talk || null, skins: sk"); c=one(c,"P.takes54 = own === R.rest ? R : Object.assign({}, R, { rest: own });","P.takes54 = R;")
i=c.index("    if (ctx.lib) { const OWN = { not: ['play'], pace: false"); j=c.index("seed: 67, leg: 0.75 } } }); }\n",i)+len("seed: 67, leg: 0.75 } } }); }\n"); li=cl.index("    if (ctx.lib) { const OWN = { not: ['play'], pace: false"); lj=cl.index("seed: 67, leg: 0.75 } } }); }\n",li)+len("seed: 67, leg: 0.75 } } }); }\n"); was=cl[li:lj]
now=was.replace("const OWN = { not: ['play'], pace: false, soft: false, ease: false, turns: 520 }; ctx.lib.people(THREE, { most: 9, who: {","const OWN = { not: ['play', 'intro'], pace: false, soft: false, ease: false, turns: 520 }, who54 = {").replace("not: ['play', 'turn']","not: ['play', 'turn', 'intro']")
assert now!=was and now.count("seed: 67, leg: 0.75 } } }); }")==1; now=now.replace("seed: 67, leg: 0.75 } } }); }","seed: 67, leg: 0.75 } }; ctx.lib.people(THREE, { most: 9, who: who54 });\n      /* (the opening, shot again: who stands, stands; and whoever walks in it is heard) */\n      ctx.lib.people(THREE, { most: 9, steps: STEPS54, who: Object.fromEntries(Object.entries(who54).map(([n, o]) => [n, { ...o, not: undefined, in: ['intro'], rock: true }])) }); }")
c=c[:i]+now+c[j:]; wr(L+P+'c_cast.js',c)
# (he: the opening alone)
h=rd(T+P+'c_zzahim.js'); h=one(h,"films: [FILMSAPI.films, ['open', 'fence', 'turn'], FILMSAPI]","films: [FILMSAPI.films, ['open'], null]"); wr(L+P+'c_zzahim.js',h)
# (the list, and what it is heard as: the opening's only)
s=rd(T+P+'z_shots.js'); i=s.index('      /* ',s.index("eyes: true, why: 'they are his own eyes now")); 
i=s.index('      ],\n',s.index("why: 'they are his own eyes now"))+len('      ],\n'); j=s.index('    };\n    return { open:',i); s=s[:i].rstrip().rstrip(',')+'\n'+s[j:]; s=re.sub(r"    return \{ open: \(O\) => lit\(SHOTS\.open\(O\)\),[^\n]*\n","    return { open: (O) => lit(SHOTS.open(O)) };      // (28 Dec 2026: THE OPENING GOES LIVE FIRST, by itself; the other six are as they were, out of his own eyes, and each comes in here as it clearly beats what is live)\n",s)
# what only the other films' pictures ask for goes with them
i=s.index("    /* ONE LENS BEFORE THE BOY"); j=s.index("    const SHOTS = {"); s=s[:i]+"    /* what light he carries is out of every picture that is not his own eyes */\n    const lit = (L) => L.map(q => q.eyes ? q : Object.assign({ torch: 0 }, q));\n"+s[j:]
i=s.index("     ONE LENS STANDS BEFORE THE BOY"); j=s.index("*/",i); s=s[:i].rstrip()+' '+s[j:]; wr(L+P+'z_shots.js',s)
u=rd(T+P+'z_sound.js'); i=u.index("        /* NOTHING TO SEE: the hill"); j=u.index("      }\n    };\n  };\n",i); u=u[:i].rstrip().rstrip(',')+'\n'+u[j:]
u=one(u,"const SOUND54 = (O, F, T, E) => {","const SOUND54 = (O) => {"); i=u.index("    /* THE MORNING IN HIS FLAT"); j=u.index("    return {\n",i); u=u[:i]+u[j:]
u=re.sub(r"      beds: \{[^\n]*\},\n","      beds: { stalls: ['u54bvillage', 1.5], road: ['u54broad', 1.3], ins: ['u54bins', 0.8] },\n",u); u,nn=re.subn(r"      feet: \{[^\n]*\n","      steps: STEPS54,\n",u); assert nn==1
u=one(u,", tile: ['u54tl1', 'u54tl2', 'u54tl3'] }, on: (s) => (s.at[0] > 150 ? 'tile' : 'path'), vol: { path: 1.1, tile: 0.9 },"," }, on: () => 'path', vol: { path: 1.1 },"); wr(L+P+'z_sound.js',u)
t=rd(LIVE+'z_tail.js'); tt=rd(T+P+'z_tail.js')
for q in ("    fade(0.3, 1.5, 1, 0); ","    fade(T.black + 0.85, T.end - 0.08, 0, 1); "):
    l=[x for x in tt.split('\n') if x.startswith(q)][0]; o=[x for x in t.split('\n') if x.startswith("    fade(0.4, 2.2, 1, 0); " if '0.3, 1.5' in q else "    fade(T.black, T.end - 0.2, 0, 1);")]; assert len(o)>=1,q; t=one(t,o[0],l)
t=one(t,"      intro: { hand: 1, float: 1, focus: true, look: { name: 'night', k: 0.4 }, cut: [","      intro: { hand: 1, float: 1, focus: true, torch: 0, look: { name: 'night', k: 0.4 }, shots: SHOTS54.open(O), cut: [")
f=re.findall(r'^    filmLife: .*\n',t,re.M); assert len(f)==1; t=t.replace(f[0],f[0]+"    filmSound: SOUND54(OP54),      // (what each picture of the opening is heard as: z_sound.js)\n"); wr(L+P+'z_tail.js',t)
# ---- 4b. THE FACES AND THE LIGHT: what the faces lane needs of the light (its own two changes laid over whatever light the tip has; the frozen copy of its tree: w/hsnap on w/hsnap.base)
tip=lambda r: subprocess.run(['git','show','HEAD:'+r],cwd=L,capture_output=True,text=True).stdout
s=tip('src/light/index.mjs')
if 'hairline' not in s:
    s=one(s,"has a law for its hair already, sheen,","has a law for its hair already, hairline: true (a moving face whose own piece carries the edge of the hair too: dark paint on it is hair as on the rest; which dark paint is not, an eye, a brow, the chapter says in its own words), sheen,")
    s=one(s,"hair = !(mouth || lash || lids) &&","hair = !(mouth || lash || (lids && !X.who.hairline)) &&"); s=one(s,"t.needsUpdate = true; X.twins.set(m, t);","t.needsUpdate = true; if (Object.prototype.hasOwnProperty.call(m, 'onBeforeRender')) t.onBeforeRender = m.onBeforeRender; X.twins.set(m, t);")
wr(L+'src/light/index.mjs',s)
s=tip(P+'c_castlight.js')
if 'hairline: true' not in s: s=one(s,"locks: (m) => !!m.userData.hr54","hairline: true")
wr(L+P+'c_castlight.js',s)
print('the light holds the faces\' two words')
# ---- 4c. THE LENS THAT BECOMES HIS EYES: what it stands aside is given back over the time that is left (the motion check: 0.57 to 0.72 m/s in a frame at 84.7 s); LENS\' own piece has it not yet
s=rd(L+'src/films/shots.mjs'); ts=rd(T+'src/films/shots.mjs')
if 'L.vgo' not in s:
    ln=lambda x,k: [l for l in x.split('\n') if k in l]
    for k in ("function wayOf(L, s, tall","q = five(","const w = wayOf(L, s, X.tall"):
        o=[l for l in ln(s,k)]; n_=[l for l in ln(ts,k)]; assert len(o)==1 and len(n_)==1,(k,len(o),len(n_))
        if k.startswith('function'): c=ts.split('\n'); i=c.index(n_[0]); n_=['\n'.join(c[i-2:i+1])]; assert 'fiveAt' in n_[0]
        s=s.replace(o[0],n_[0])
    wr(L+'src/films/shots.mjs',s); print('the lens gives it back slowly')
# ---- 5. the staging: a part of its own
for f in ('c_yfilm.js',): wr(L+P+f,rd(LIVE+f))
for f in ('c_yopen.js','c_yhome.js','c_ygait.js','c_yways.js','c_yphone.js'):
    if os.path.exists(L+P+f): os.remove(L+P+f)
print('parts laid')
# ---- 6. what the inventory is told: the nine full bodies stand in their own place with a face that moves (HEADS' words)
AL=json.loads(subprocess.run(['git','show','HEAD:docs/inventory/allow.json'],cwd=L,capture_output=True,text=True).stdout); AT=json.loads(rd(T+'docs/inventory/allow.json')); have={r['what'] for r in AL['e5c4']}; new=[r for r in AT['e5c4'] if r['what'] not in have]; AL['e5c4']=AL['e5c4']+new; wr(L+'docs/inventory/allow.json',json.dumps(AL,indent=1,ensure_ascii=False)+'\n'); print('inventory words added',len(new))
