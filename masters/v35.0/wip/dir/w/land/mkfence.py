# mkfence.py: THE FENCE AND THE TURN of e5c4 laid into land/ (a copy of the newest live version, the opening in it): their words and voices, the parts' own lines out of tree/, and what they need of the staging compiled by compile2.mjs into a part of its own (c_yopenf.js). Run on a fresh land/ (newland.sh)
import os,re,json,shutil,subprocess,sys
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/'; L=D+'land/'; T=D+'tree/'; P='masters/v32.0/parts/'; V='/tmp/claude-0/s/917798009212/scratchpad/ag/voice/OUT54'; FILMS=os.environ.get('FILMS','fence,turn').split(','); TURN='turn' in FILMS
rd=lambda p: open(p,encoding='utf-8').read()
def wr(p,s): open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p)
def one(s,a,b,n=1): assert s.count(a)==n,(s.count(a),a[:170]); return s.replace(a,b)
def link(r):
    a=T+r; b=L+r; os.makedirs(os.path.dirname(b),exist_ok=True)
    if os.path.lexists(b): os.remove(b)
    os.link(a,b)
def run(*a,**k): r=subprocess.run(a,cwd=L,capture_output=True,text=True,**k); assert r.returncode==0,(a[:3],(r.stdout+r.stderr)[-900:]); return r.stdout.strip()
# ---- 1. the words and the voices
if 'js54f4' not in rd(L+'masters/v32.0/script/lines.json'): print(run(sys.executable,'-I','tools/talkland.py','v32.0',V,*FILMS).split('\n')[0][:200])
# ---- 2. the bodies with the recorded takes, and how they were made
for b in ('benny','desmond','jason','lily','rose','ryan'): link('assets/p54%s.glb'%b)
# ---- 3. sounds: three places and three cues they are heard with
S3=['u54bhill','u54bup','u54btree','u54call','u54zout','u54ryin2']; kt=json.loads(rd(T+'masters/v32.0/sound/picks.json')); k=json.loads(rd(L+'masters/v32.0/sound/picks.json')); add=[s for s in S3 if s not in k]
for s in S3:
    if not os.path.exists(L+'assets/audio/%s.mp3'%s): link('assets/audio/%s.mp3'%s); link('assets/audio-opus/%s.ogg'%s)
if add:
    k.update({s:kt[s] for s in add}); wr(L+'masters/v32.0/sound/picks.json',json.dumps(k,indent=1,ensure_ascii=False)+'\n'); print('sounds',add,run(sys.executable,'-I','masters/v32.0/sound/film/rows.py')[:160])
# ---- 4. the parts
at=rd(T+P+'a_head.js'); a=rd(L+P+'a_head.js')
if 'HILLFILM' not in a:
    i=at.index("  /* THE SAME PLACE AS A FILM SEES IT"); j=at.index('\n',at.index("fill: [0x4a5068, 0.46] });",i))+1; m="  const PRESETS = { VILLAGE, ROAD, TREE, HILL, MORNING };\n"; a=one(a,m,"  const PRESETS = { VILLAGE, ROAD, TREE, HILL, HILLFILM, MORNING };\n"); h=at[:i].rstrip('\n').split('\n')[-1]; assert a.count(h+'\n')==1,h[:80]; a=a.replace(h+'\n',h+'\n'+at[i:j]); wr(L+P+'a_head.js',a)
b=rd(L+P+'b_yhill.js'); bt=rd(T+P+'b_yhill.js')
if 'the pale cloth' not in b:
    i=bt.index("        /* (28 Dec 2026, the fence shot to the talk of R300"); j=bt.index('\n',bt.index("HILL54.win = L3(u0 + 0.44, 5.1, 0); }",i))+1; m="        quadUV(mEnd, L3(-W2, 0, 0), L3(W2, 0, 0), L3(W2, EV, 0), L3(-W2, EV, 0));\n"; b=one(b,m,m+bt[i:j])
if 'HILL54.lit' not in b:
    l=[x for x in bt.split('\n') if 'want = Math.max(want, HILL54.lit || 0);' in x]; assert len(l)==1; prev=bt.split('\n')[bt.split('\n').index(l[0])-1]; b=one(b,prev+'\n',prev+'\n'+l[0]+'\n')
wr(L+P+'b_yhill.js',b)
h=rd(T+P+'c_zzahim.js'); h=one(h,"films: [FILMSAPI.films, ['open', 'fence', 'turn'], FILMSAPI]","films: [FILMSAPI.films, %s, null]"%json.dumps(['open']+FILMS).replace('"',"'")); h=one(h,"f === 'open' ? RING.at[n]","f === 'open' ? RINGOpen.at[n]"); h=one(h,"f === 'fence' ? FENCE.at[n]","f === 'fence' ? FENCEOpen.at[n]"); wr(L+P+'c_zzahim.js',h)
z=rd(L+P+'c_zzface.js'); zt=rd(T+P+'c_zzface.js'); ln=lambda s,w: [x for x in s.split('\n') if w in x]
def swap(w):
    global z; o=ln(z,w); n=ln(zt,w); assert len(o)==1 and len(n)==1,(w,len(o),len(n)); z=z.replace(o[0],n[0])
for w in ("        fence: { ...hall,","        turn: { ...lag(","    const AWAKE54 = {","    const KEEP54 = {"): swap(w)
if 'EYESOF54' not in z:
    m="      for (const n of NINE) { const weak = (t) => n === 'ryan' && name === 'C'"; assert z.count(m)==1
    z=z.replace(m,"      /* (at the fence and in the turn each has somebody or something to look at in every second, and the head has been given it (fenceSees, turnSees): the eyes go there too, a moment before it; past a point of the place, straight before the head) */\n      const EYESOF54 = name === 'fence' ? fenceSees(T) : name === 'turn' ? turnSees(T) : null, seesOf54 = (W) => { const L = [[-1e4, 'ahead']]; for (const [to, a, b] of W.slice().sort((p, q) => p[1] - q[1])) { const at = typeof to === 'string' ? (to === 'him' ? 'me' : to) : 'ahead', last = L[L.length - 1]; if (last[1] !== at) L.push([Math.max(a, last[0] + 0.05), at]); if (at !== 'ahead') L.push([Math.max(b, a + 0.4), 'ahead']); } return L; };\n      for (const n of NINE) { if (EYESOF54 && EYESOF54[n]) { M[n] = { seq: seesOf54(EYESOF54[n]) }; continue; }\n        const weak = (t) => n === 'ryan' && name === 'C'")
    m="    const at54 = (n, at) => (at !== 'ahead' && ((at !== 'me' && headPt54(cast[at])) || lens54())) || ahead54(cast[n]);"; assert z.count(m)==1
    z=z.replace(m,"    /* (\"him\" was the lens: right while every picture was his own eyes'. In a film shot from anywhere whoever looked at him looked at the viewer: his own face, where he has a body in the picture; else the film's own eye, which goes on under the shots) */\n    const me54 = () => { if (!film54 || film54.name === 'open') return lens54(); const H = headPt54(cast.zavier); if (H) return H; const p = yaw.position; return [p.x, p.y, p.z]; };\n    const at54 = (n, at) => (at !== 'ahead' && ((at !== 'me' && headPt54(cast[at])) || me54())) || ahead54(cast[n]);")
wr(L+P+'c_zzface.js',z)
c=rd(L+P+'c_cast.js'); fl="'intro', "+", ".join("'%s'"%f for f in FILMS)
if "in: ['intro']" in c:
    c=one(c,"const OWN = { not: ['play', 'intro'],","const OWN = { not: ['play', %s],"%fl); c=one(c,"P: () => cast.ryan, not: ['play', 'turn', 'intro'],","P: () => cast.ryan, not: ['play', 'turn', 'intro', 'fence'],"); c=one(c,"[n, { ...o, not: undefined, in: ['intro'], rock: true }]","[n, { ...o, not: undefined, in: n === 'ryan' ? ['intro', 'fence'] : [%s], rock: true }]"%fl); wr(L+P+'c_cast.js',c)
t=rd(L+P+'z_tail.js'); tt=rd(T+P+'z_tail.js')
def block(src,a,b): i=src.index(a); j=src.index(b,i)+len(b); assert src.count(a)==1,(src.count(a),a[:90]); return src[i:j]
if '@nobody' not in t:
    t=one(t,block(t,"    const T = tl(0.4, [['@stair']","['@stop']]);"),block(tt,"/* (28 Dec 2026, the talk written again whole, R300: masters/v32.0/script/talk2.py.","['@stop']]);").replace("/* (28 Dec","    /* (28 Dec",1))
    x=block(tt,'    /* (28 Dec 2026, two strangers: "they have just set off that way',"T.past = T.zv54f7 + 0.95;\n"); q=tt[:tt.index(x)].rstrip('\n').split('\n')[-1]; assert t.count(q+'\n')==1,(t.count(q+'\n'),q[:120]); t=t.replace(q+'\n',q+'\n'+x)
if TURN and '@fell' not in t: t=one(t,block(t,"    const T = tl(0.3, [['@look']","['@stop']]);"),block(tt,"    /* (28 Dec 2026, the talk written again whole, R300: nearly home","['@stop']]);"))
if 'SHOTS54.fence' not in t:
    t=one(t,"      fence: N(1.1),\n","      fence: Object.assign(N(1.1), { shots: SHOTS54.fence(FN54) }),\n")
    if TURN: t=one(t,"still: [[-1, TN54.above - 0.02]] },\n","still: [[-1, TN54.above - 0.02]], shots: SHOTS54.turn(TN54) },\n")
    t=re.sub(r"    filmSound: SOUND54\(OP54\),[^\n]*\n","    filmSound: SOUND54(OP54, FN54, TN54),      // (what each of their pictures is heard as: z_sound.js)\n",t); assert 'SOUND54(OP54, FN54, TN54)' in t
wr(L+P+'z_tail.js',t)
s=rd(L+P+'z_shots.js'); st=rd(T+P+'z_shots.js')
if 'fence: (F)' not in s:
    A="      /* ---------------------------------------------------------------- NOTHING TO SEE."; B="      /* ---------------------------------------------------------------- THE BOY SAYS IT."; C="      /* ---------------------------------------------------------------- A \u00b7 DON'T LOOK."
    i=st.index(A); j=st.index(C if TURN else B); body=st[i:j].rstrip().rstrip(',')+'\n'
    i=st.index("    const LAMP = 0xffe0b0, MOON"); cs=st[i:st.index('\n',i)+1]; cs=re.sub(r", lit = \(L\) => L\.map\(.*$",";",cs.strip())+'\n'; cs='    '+cs
    i=st.index("    /* THE LIGHT IS DIRECTED, never lit"); j=st.index('\n',st.index("    const SKY = { side: -115",i))+1; cs+=st[i:j]; have=set(re.findall(r"const (\w+) =",s)); 
    q="    const SHOTS = {\n"; s=one(s,q,cs+q)
    m=re.search(r"\n      \]\n    \};\n    return \{ open:",s) or re.search(r"\n      \];? ?\}?\n    \};\n    return \{ open:",s); assert m,'the end of the opening list'; e=s.index("    };\n    return { open:",m.start()); s=s[:e].rstrip()+',\n'+body+s[e:]
    s=re.sub(r"    return \{ open: \(O\) => lit\(SHOTS\.open\(O\)\) \};[^\n]*\n","    return { open: (O) => lit(SHOTS.open(O)), fence: (F) => lit(SHOTS.fence(F))"+(", turn: (T) => lit(SHOTS.turn(T))" if TURN else "")+" };      // (28 Dec 2026: the opening went live first, then these; the four endings are as they were, out of his own eyes, and each comes in when it is shot again)\n",s); assert 'SHOTS.fence(F)' in s
    # (3) of the judge's list: the table's wide picture a step aside, her hand clear of his chin
    s=one(s,"wide: [[-1.5, 1.38, 94.62], [-1.3, 1.32, 95.6]], at: [[-1.6, 0.76, 98.9], [-1.6, 1.0, 98.9]], fov: [47, 27], to: { eye: [[-1.54, 1.36, 94.86], [-1.4, 1.3, 95.95]] }","wide: [[-1.5, 1.38, 94.62], [-1.54, 1.33, 95.58]], at: [[-1.6, 0.76, 98.9], [-1.6, 1.0, 98.9]], fov: [47, 27], to: { eye: [[-1.54, 1.36, 94.86], [-1.62, 1.31, 95.95]] }"); wr(L+P+'z_shots.js',s)
u=rd(L+P+'z_sound.js'); ut=rd(T+P+'z_sound.js')
if 'NOTHING TO SEE' not in u:
    i=ut.index("        /* NOTHING TO SEE: the hill"); j=ut.index("        /* A \u00b7 DON'T LOOK, JUST WALK" if TURN else "        /* THE BOY SAYS IT: no insect"); body=ut[i:j].rstrip().rstrip(',')+'\n'
    u=one(u,"const SOUND54 = (O) => {","const SOUND54 = (O, F, T) => {"); u=one(u,"ins: ['u54bins', 0.8] },","ins: ['u54bins', 0.8], tree: ['u54btree', 1.5], hill: ['u54bhill', 1.4], up: ['u54bup', 1] },")
    e=u.index("      }\n    };\n  };\n"); u=u[:e].rstrip()+',\n'+body+u[e:]; wr(L+P+'z_sound.js',u)
v=rd(L+P+'b_worldv_village.js'); m="const w = 0.20 + r() * 0.30, h = 0.045 + r() * 0.075, q = d + r() * 1.3,"
if m in v and 'q + w / 2 > kerb' not in v:
    i=v.index(m); w0="for (const j of [0, 1, 2, 0, 2, 3]) { Bb.p.push(...P[j]);"; j=v.index(w0,i); v=v[:j]+"if (!(q + w / 2 > kerb)) "+v[j:]; wr(L+P+'b_worldv_village.js',v)      # (1) of the judge's list: the last tuft hung over the road
# ---- 5. the staging: compiled against the live chapter as it stood before any of this (w/land/ground.now.js), laid as a part of its own; what it takes the place of leaves c_yfilm.js; what is of the opening's own and has gone on since is brought up to it in c_yopen.js
W=D+'w/land/'; G=W+'ground.now.js'; wr(G,subprocess.run(['git','show','HEAD:src/chapters/e5/e5c4.js'],cwd=L,capture_output=True,text=True,check=True).stdout)
e=dict(os.environ,SKIP='stalls54v,lampK,lightK,LOOKS_ON,f1Track,stubFilm'); r=subprocess.run(['node',W+'compile2.mjs',G,T+'src/chapters/e5/e5c4.js','picFence,picTurn' if TURN else 'picFence',W+'fence.json','Open'],cwd=W,capture_output=True,text=True,env=e); assert r.returncode==0,r.stderr[-900:]; print(r.stdout[:2600])
d=json.loads(rd(W+'fence.json'))
# (what the endings alone will want goes in with them: their ways into the village, reached only through one row of a table)
V={'VILLAT','VILLRY','VILLFIRST','VWAYS','villageWays'}; o0=len(d['out']); d['out']=[o for o in d['out'] if not (o['names'] and set(o['names'])<=V)]; n=0
for o in d['out']:
    t2=re.sub(r",\n(?:\s*/\*[^\n]*\*/\n)?\s*village: \(T, k\) => \{[^\n]*\n(?=    \};)","\n",o['text']); n+=t2!=o['text']; o['text']=t2
assert n==1 and len(d['out'])<o0 and not [o['names'] for o in d['out'] if re.search(r'\b(VILLAT|VILLRY|VILLFIRST|VWAYS|villageWays)\b',o['text'])],(n,o0,len(d['out'])); wr(W+'fence.json',json.dumps(d))
if not os.path.exists(L+P+'c_yopenf.js'):
    r=subprocess.run(['node',W+'lay2.mjs',G,W+'fence.json',L+P],cwd=W,capture_output=True,text=True); assert r.returncode==0,r.stderr[-900:]; print(r.stdout.strip())
r=subprocess.run([sys.executable,'-I','tools/assemble.py','--chapter','e5c4','--over'],cwd=L,capture_output=True,text=True); print('laid:',(r.stdout+r.stderr).strip().split('\n')[-1][:300]); sys.exit(r.returncode)
