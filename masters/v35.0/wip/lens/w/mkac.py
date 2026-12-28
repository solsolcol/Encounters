# mkac.py [A | A,C]: ENDINGS A AND C OF e5c4 LAID OVER THE NEWEST LIVE CHAPTER (L, a light copy of the tip), out of my whole copy (T): words and voices, bodies, music, sounds, the morning's own light, his marks, the shots; the staging compiled against the live chapter by w/land/compile2.mjs into a part of its own (c_yp_ends.js). B and D, and an ending not named, stay as they are. Can be run again over a tip that has the fence in it
import os,re,json,shutil,subprocess,sys
B='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/'; L=os.environ.get('LAND',B+'e2/tree')+'/'; T=B+'ac/'; P='masters/v32.0/parts/'; V='/tmp/claude-0/s/917798009212/scratchpad/ag/voice/OUT54'; ENDS=(sys.argv[1] if len(sys.argv)>1 else 'A').split(','); W=B+'w/land/'
rd=lambda p: open(p,encoding='utf-8').read()
def wr(p,s): open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p)
def one(s,a,b,n=1): assert s.count(a)==n,(s.count(a),a[:170]); return s.replace(a,b)
def link(r):
    a=T+r; b=L+r; os.makedirs(os.path.dirname(b),exist_ok=True)
    if os.path.lexists(b): os.remove(b)
    os.link(a,b)
def run(*a,**k): r=subprocess.run(a,cwd=L,capture_output=True,text=True,**k); assert r.returncode==0,(a[:3],(r.stdout+r.stderr)[-1200:]); return r.stdout.strip()
def block(src,a,b): i=src.index(a); j=src.index(b,i)+len(b); assert src.count(a)==1,(src.count(a),a[:90]); return src[i:j]
def line(s,w): q=[x for x in s.split('\n') if w in x]; assert len(q)==1,(len(q),w); return q[0]
# ---- 1. words and voices
have=rd(L+'masters/v32.0/script/lines.json'); want=[('end'+k) for k,m in (('A','ry54A8'),('C','ry54C5')) if k in ENDS and '"%s"'%m not in have]
if want: print(run(sys.executable,'-I','tools/talkland.py','v32.0',V,*want).split('\n')[0][:260])
# ---- 2. the bodies with the recorded takes
for b in ('benny','desmond','jason','lily','rose','ryan'): link('assets/p54%s.glb'%b)
# ---- 3. the music, as long as the films are
MU={'A':['u54mendA','u54mmorn'],'C':['u54mendC','u54mmorn']}; pt=json.loads(rd(T+'masters/v32.0/sound/picks.json')); s0=rd(L+'masters/v32.0/sound/picks.json'); pl=json.loads(s0)
how=next((lambda d,i=i,e=e,a=a: json.dumps(d,ensure_ascii=a,indent=i)+e) for i in (1,2,4,None) for e in ('','\n') for a in (False,True) if json.dumps(pl,ensure_ascii=a,indent=i)+e==s0)
for n in sorted({n for k in ENDS for n in MU[k]}): link('assets/audio/%s.mp3'%n); link('assets/audio-opus/%s.ogg'%n); pl[n]=pt[n]
wr(L+'masters/v32.0/sound/picks.json',how(pl))
if 'A' in ENDS and 'the piece WHOLE, its quiet head' not in rd(L+'masters/v32.0/sound/music.sh'): shutil.copyfile(T+'masters/v32.0/sound/music.sh',L+'masters/v32.0/sound/music.sh.n'); os.replace(L+'masters/v32.0/sound/music.sh.n',L+'masters/v32.0/sound/music.sh')
# ---- 4. the look of the morning in his room
a=rd(L+P+'a_head.js'); at=rd(T+P+'a_head.js')
if 'const MORNIN ' not in a:
    m=line(at,'  const MORNIN = '); c=at.split('\n')[at.split('\n').index(m)-1]; pr=line(a,'  const PRESETS = {'); a=one(a,pr,c+'\n'+m+'\n'+pr.replace('MORNING };','MORNING, MORNIN };')); assert 'MORNING, MORNIN };' in a; wr(L+P+'a_head.js',a)
b=rd(L+P+'b_world.js')
if 'MORNIN:' not in b: b=one(b,"MORNING: { lamps: 0, tubes: 0 }","MORNING: { lamps: 0, tubes: 0 }, MORNIN: { lamps: 0, tubes: 0 }"); wr(L+P+'b_world.js',b)
# ---- 5. his flat: water on the tiles that is water, and a view that goes on past both its ends (every ending sees them)
y=rd(L+P+'c_ymorning.js'); yt=rd(T+P+'c_ymorning.js')
if 'the wet floor' not in y:
    i=yt.index('      /* (28 Dec 2026: it was a dark disc with an edge'); j=yt.index('\n',yt.index('const wet = new THREE.Mesh(own(new THREE.PlaneGeometry',i))+1; o=block(y,"      const wM = M({ color: 0x232a31","g.add(wet);\n"); y=one(y,o,yt[i:j])
    o=line(y,'      const view = (() => { const R = 60'); y=one(y,o,line(yt,'      const view = (() => { const R = 60')); o=block(y,"        for (let i = 0; i <= N; i++) { const th = A - 2 * A * i / N - TO","\n          pos.set([x, top, z"); o=y[y.index(o):y.index('\n',y.index(o)+len(o))+1]
    i=yt.index("        /* (28 Dec 2026, two strangers of the shot along his balcony"); j=yt.index('\n',yt.index("\n          pos.set([x, top, z",i)+1)+1; y=one(y,o,yt[i:j]); wr(L+P+'c_ymorning.js',y)
# ---- 6. the staging, compiled
G=W+'ground.now.js'; wr(G,subprocess.run(['git','show','HEAD:src/chapters/e5/e5c4.js'],cwd=L,capture_output=True,text=True,check=True).stdout)
ROOTS=['picEnd'+k for k in ENDS]+['himMarksAC','himLooksAC','himDeedsAC','mudReady']
e=dict(os.environ,NOTLOOSE='return (S = {',SKIP='stalls54v,lampK,lightK,LOOKS_ON,f1Track,stubFilm,MRN,MORNAT,picEnd,picEndB,picEndD,morningKeys,smokeLay,hairFilm,FENCE,filmsKept,FILMSAPI,HIM54,facesStand,FC54,faceLand,nightTick,looks54,eyes54,MOOD54,AWAKE54,EYES54,picOpen,picFence,picTurn'+('' if 'C' in ENDS else ',picEndC'))
TT=W+'mine.js'; s=rd(T+'src/chapters/e5/e5c4.js'); s=one(s,"const AC54 = { on: ['A', 'C'],","const AC54 = { on: [%s],"%', '.join("'%s'"%k for k in ENDS)); wr(TT,s)
r=subprocess.run(['node',W+'compile2.mjs',G,TT,','.join(ROOTS),W+'ends.json','Open'],cwd=W,capture_output=True,text=True,env=e); assert r.returncode==0,r.stderr[-1500:]; print(r.stdout[:2400])
if not os.path.exists(L+P+'c_yp_ends.js'):
    r=subprocess.run(['node',W+'lay3.mjs',G,W+'ends.json',L+P],cwd=W,capture_output=True,text=True); assert r.returncode==0,r.stderr[-1500:]; print(r.stdout.strip())
# ---- 7. the shared film's own lines that ask for it
f=rd(L+P+'c_yfilm.js'); ft=rd(T+P+'c_yfilm.js'); p0=re.search(r"pourAt: [^,}]*(?:\([^)]*\) => [^,}]*)?",f).group(0); p1=re.search(r"pourAt: [^,}]*(?:\([^)]*\) => [^,}]*)?",ft).group(0); print('pourAt',p0,'->',p1)
if p0!=p1: f=one(f,p0,p1); wr(L+P+'c_yfilm.js',f)
if 'stoolC(false)' not in y and 'C' in ENDS: y=one(rd(L+P+'c_ymorning.js'),"      MRN.stool.visible = false; MRN.dipper.visible = false;","      MRN.stool.visible = false; stoolC(false); MRN.dipper.visible = false;"); wr(L+P+'c_ymorning.js',y)
d=rd(L+P+'d_play.js')
if 'mudReady' not in d: o=line(d,'      ready: () => worldReady() && filmsKept()'); wr(L+P+'d_play.js',one(d,o,o.replace('&& facesStand() &&','&& facesStand() && mudReady() &&',1)))
# ---- 8. Master Zavier in them
h=rd(L+P+'c_zzahim.js')
if 'ENDS54' not in h:
    h=one(h,"    const HIM54 = cast.zavier ? ","    /* (an ending goes through his engine once it is shot from outside his own eyes, AC54.on: the others are his eyes still, and he is in no picture of them) */\n    const ENDS54 = { get end() { return FILMSAPI.end; }, set end(f) { const own = FILMSAPI.end; FILMSAPI.end = (k, T, parts) => (isAC(k) && !parts ? f : own)(k, T, parts); } };\n    const HIM54 = cast.zavier ? ")
    m=re.search(r"films: \[FILMSAPI\.films, \[[^\]]*\], null\]",h); assert m; h=h.replace(m.group(0),m.group(0).replace('null]','ENDS54]'))
ht=rd(T+P+'c_zzahim.js')
for k in ENDS:
    if "%s: himMorning54('%s')"%(k,k) in h: h=one(h,"%s: himMorning54('%s')"%(k,k),"%s: (T) => himMarksAC('%s', T)"%(k,k))
    if "%s: (T) => himLooksAC('%s', T)"%(k,k) not in h:
        q=line(h,"          A: (T) => [[T.zv54A3") if k=='A' else None
        o=q.strip().rstrip(',') if k=='A' else h[h.index("C: (T) => [[T.later, T.later + 2.6"):h.index(" }, places:")]; h=one(h,o,"%s: (T) => himLooksAC('%s', T)"%(k,k))
    if "%s: himDeedsAC.%s"%(k,k) not in h: h=one(h,"deeds: { ","deeds: { %s: himDeedsAC.%s, "%(k,k))
wr(L+P+'c_zzahim.js',h)
# ---- 9. the faces between the lines
z=rd(L+P+'c_zzface.js'); zt=rd(T+P+'c_zzface.js')
for k in ENDS:
    a0=z.index("        %s: { ...lag("%k); a1=z.index("\n        ",a0+10); a1=min(q for q in (z.find("\n        B: {",a0+5),z.find("\n        D: {",a0+5),z.find("\n      }",a0+5)) if q>0); b0=zt.index("        %s: { ...lag("%k); b1=min(q for q in (zt.find("\n        B: {",b0+5),zt.find("\n        D: {",b0+5),zt.find("\n      }",b0+5)) if q>0); z=z[:a0]+zt[b0:b1]+z[a1:]
if 'A' in ENDS and "AWAKE54 = { A:" not in z: z=one(z,"const AWAKE54 = { ","const AWAKE54 = { A: { ryan: [['ry54A1', -0.1, 6.5], ['later', 0.0, 3.6]] }, ")
if 'C' in ENDS and "C: { ryan: [['go'" not in z: z=one(z,"C: { ryan: [['ry54C1', -0.3, 1.4]","C: { ryan: [['go', -0.8, 5.6], ['ry54C1', -0.3, 1.4]")
if 'const me54' not in z:
    m="    const at54 = (n, at) => (at !== 'ahead' && ((at !== 'me' && headPt54(cast[at])) || lens54())) || ahead54(cast[n]);"; z=one(z,m,"    /* (\"him\" was the lens: right while every picture was his own eyes'. In a film shot from anywhere whoever looked at him looked at the viewer: his own face, where he has a body in the picture; else the film's own eye, which goes on under the shots) */\n    const me54 = () => { if (!film54 || film54.name === 'open') return lens54(); const H = headPt54(cast.zavier); if (H) return H; const p = yaw.position; return [p.x, p.y, p.z]; };\n    const at54 = (n, at) => (at !== 'ahead' && ((at !== 'me' && headPt54(cast[at])) || me54())) || ahead54(cast[n]);")
wr(L+P+'c_zzface.js',z)
# ---- 10. how they stand and step: the endings that are shot take the opening's own hand on them
c=rd(L+P+'c_cast.js')
for k in ENDS:
    if "'end%s'"%k in c: continue
    c=one(c,"const OWN = { not: ['play', 'intro'","const OWN = { not: ['play', 'end%s', 'intro'"%k if "'play', 'intro'" in c else "")
    c=one(c,"not: ['play', 'turn', 'intro'","not: ['play', 'turn', 'end%s', 'intro'"%k); n=len(re.findall(r"in: (?:n === 'ryan' \? )?\['intro'|: \['intro', 'fence'",c)); assert n>=1; i=c.index("rock: true"); j=c.rindex('\n',0,i); q=c[j:i]; c=c[:j]+q.replace("['intro'","['end%s', 'intro'"%k)+c[i:]
c=c.replace("morning = lookNameW === 'MORNING';","morning = /^MORNI/.test(lookNameW);"); assert "/^MORNI/.test(lookNameW)" in c; wr(L+P+'c_cast.js',c)
# ---- 11. the clock, the cues, the music
n=rd(L+P+'y_endings.js'); nt=rd(T+P+'y_endings.js')
for k,a0 in (('A',"    A: (() => { const T = tl(0.8, [['zv54A1'"),('C',"    C: (() => { const T = tl(0.8, [['@go']")):
    if k in ENDS: n=one(n,block(n,a0,"return T; })(),"),block(nt,a0,"return T; })(),"))
if 'films.pourAt()' in n: n=one(n,'films.pourAt()','films.pourAt(k)')
if 'A' in ENDS: n=n.replace("its warm close at the street light (its\n         first 15 s were cut for that: music.sh).","its warm close at the street light (as\n         long as that night is: music.sh).")
if 'C' in ENDS: n=one(n,line(n,"api.sfx(53.0, 'u54mheld', 0.7)"),line(nt,"const th = T.morning - 12.2")); n=n.replace("api.sfx(T.up + 0.45, 'u54creak', 0.6); api.sfx(T.up + 1.35, 'u54seen', 0.8);","api.sfx(T.up + 0.45, 'u54creak', 0.75); api.sfx(T.up + 1.35, 'u54seen', 0.95);")
wr(L+P+'y_endings.js',n)
# ---- 12. the pictures
s=rd(T+P+'z_shots_ac.js')
for k in ('A','C'):
    if k in ENDS: continue
    i=s.index("      %s: (T) => ["%k); j=s.index("\n      ]",i)+len("\n      ]"); s=s[:i].rstrip().rstrip(',')+('\n' if k=='C' else '\n')+s[j:].lstrip(',').lstrip('\n')
    if k=='A': raise SystemExit('A first')
wr(L+P+'z_shots_ac.js',s)
t=rd(L+P+'z_tail.js')
for k in ENDS:
    if 'SHOTS54.%s('%k not in t: o=line(t,"      end%s: Object.assign(N("%k); t=one(t,o,re.sub(r"\] \}\)(,?)$",r"], shots: SHOTS54.%s(E.%s) })\1"%(k,k),o)); assert 'SHOTS54.%s('%k in t
# ---- 13. what each picture is heard as
u=rd(L+P+'z_sound.js'); ut=rd(T+P+'z_sound.js')
if 'const morning = (C, alone, trees)' not in u:
    u=re.sub(r"const SOUND54 = \(O(?:, F, T)?\) => \{","const SOUND54 = (O, F, T, E) => {",u); assert '(O, F, T, E) =>' in u
    i=ut.index("    /* THE MORNING IN HIS FLAT, the same in every answer"); j=ut.index("    const A = E.A, B = E.B"); m="    const shutter = "; q=line(u,m); u=one(u,q,q+'\n'+ut[i:j].rstrip('\n'))
    bd=line(u,"      beds: { stalls:"); nb=bd
    for w,x in (('tree',"tree: ['u54btree', 1.5]"),('up',"up: ['u54bup', 1]"),('day',"day: ['u54bday', 1]")):
        if w+':' not in nb: nb=nb.replace(' },',', '+x+' },',1)
    u=one(u,bd,nb); i=u.index("  const STEPS54 = "); j=u.index("\n",u.index("\n",i)+1); i2=ut.index("  const STEPS54 = "); j2=ut.index("\n",ut.index("\n",i2)+1); u=u[:i]+ut[i2:j2]+u[j:]; q0=[x for x in u.split('\n') if x.startswith('      feet: {') or x.startswith('      steps: STEPS54')]; assert len(q0)==1,(len(q0),[x[:80] for x in u.split('\n') if 'STEPS54' in x]); u=one(u,q0[0],line(ut,"      feet: { few:"))
for k in ENDS:
    if "        end%s: film("%k in u: continue
    i=ut.index("        end%s: film("%k); i=ut.rindex("\n",0,i-1)+1 if False else ut.rindex("        /* ",0,i); j=ut.index("\n        /* ",ut.index("        end%s: film("%k)); body=ut[i:j].rstrip().rstrip(','); body=re.sub(r"\bmorning\(%s,"%k,"morning(E.%s,"%k,body); body=body.replace("film(%s, {"%k,"film(E.%s, {"%k,1).replace("end%s: film(E.%s, {"%(k,k),"end%s: ((%s) => film(%s, {"%(k,k,k),1).replace("morning(E.%s,"%k,"morning(%s,"%k)+")(E.%s)"%k
    e0=u.rindex("      }\n    };\n  };\n"); u=u[:e0].rstrip()+',\n'+body+'\n'+u[e0:]
wr(L+P+'z_sound.js',u)
t=re.sub(r"    filmSound: SOUND54\((OP54(?:, FN54, TN54)?)\),[^\n]*",lambda m:"    filmSound: SOUND54(%s, END54),      // (what each of their pictures is heard as: z_sound.js)"%(m.group(1) if 'FN54' in m.group(1) else 'OP54, null, null'),t); assert 'END54),' in t; wr(L+P+'z_tail.js',t)
need=sorted({w for w in re.findall(r"'(u54\w+)'",u) if not os.path.exists(L+'assets/audio/%s.mp3'%w) or w not in pl})
if need:
    for w in need: link('assets/audio/%s.mp3'%w); link('assets/audio-opus/%s.ogg'%w); pl[w]=pt[w]
    wr(L+'masters/v32.0/sound/picks.json',how(pl)); print('sounds',need,run(sys.executable,'-I','masters/v32.0/sound/film/rows.py')[:300])
r=subprocess.run([sys.executable,'-I','tools/assemble.py','--chapter','e5c4','--over'],cwd=L,capture_output=True,text=True); print('laid:',(r.stdout+r.stderr).strip().split('\n')[-1][:300]); sys.exit(r.returncode)
