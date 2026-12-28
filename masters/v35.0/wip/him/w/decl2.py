# decl2.py <copy> [e5c2 e5c1] · MASTER ZAVIER DECLARED in the two chapters over a copy that has w/e51e52.diff laid: his packed near body (p55zavn), its face list and the turn it is opened in, his own part c_zzahim.js in the newest form
import sys,re
R=sys.argv[1].rstrip('/')+'/'; H='/tmp/claude-0/s/917798009212/scratchpad/ag/him/'
def rd(f): return open(R+f,encoding='utf-8').read()
def wr(f,s):
    import os; os.makedirs(os.path.dirname(R+f),exist_ok=True); open(R+f+'.new','w',encoding='utf-8').write(s); os.replace(R+f+'.new',R+f)
def ed(f,L):
    s=rd(f)
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    wr(f,s); print('ok',f)
A3=rd('masters/v31.0/assemble.py'); kept=re.search(r'"\\n          else if \(kept && mat\.name === \'face\'\).*?"\),\n',A3).group(0)[:-3]
T3=rd('masters/v31.0/parts/a_twins.js'); row=re.search(r'\n      p55zavn: \{.*?\} \]?.*?\n',T3)
row=[l for l in T3.split('\n') if l.startswith('      p55zavn: ')][0].rstrip(',')
import hashlib
sha=hashlib.sha1(open(R+'assets/p55zavn.glb','rb').read()).hexdigest()[:12]
C={
 'e5c2':dict(m='30',n='52',who="{ dr: 'darren', ph: 'pho' }",all="'darren', 'pho'",films="[FILMSAPI.films, ['open', 'turn', 'call', 'teach'], FILMSAPI, { open: OP52, turn: TN52, call: CL52, teach: TC52 }]",
   keys="X.keys || (X === FILMSAPI.films.open ? OP_KEYS() : X === FILMSAPI.films.turn ? TURN_KEYS() : X === FILMSAPI.films.call ? CALL_KEYS() : X === FILMSAPI.films.teach ? TEACH_KEYS() : null)",
   to="zv52o3: 'darren', zv52o4: 'darren', zv52o5: 'darren', zv52o7: 'darren', zv52o8: 'darren', zv52ea1: 'darren', zv52ec2: 'darren', zv52ec5: 'darren'",thinks='o1|o2|o6|k1|k2|k7|k8|c1|c2|t2|ea2|eb2|ec1|ed1|A|B|C|D',
   moods="open: ['pensive', 0.8], turn: ['concerned', 0.6], call: ['concerned', 0.6]",face='p52faces',also=''),
 'e5c1':dict(m='29',n='51',who="{ ph: 'pho', gr: 'grace', mk: 'marcus' }",all="'pho', 'grace', 'marcus'",films="[FILMS1, ['open', 'keepsake', 'cord', 'home'], null, { open: OP51, keepsake: KS51, cord: CD51, home: HM51 }]",
   keys="X.keys || (X === FILMS1.open ? openKeys1(OP51) : X === FILMS1.keepsake ? keepKeys1(KS51) : X === FILMS1.cord ? cordKeys1(CD51) : X === FILMS1.home ? homeKeys1(HM51) : null)",
   to="zv51w1: 'pho'",thinks='o1|o2|o3|r1|r2|r3|r4|r6|c1|c2|h1|n0|n1|n2|n3|n4|B1|B2|C2|w2|A|B|C|D',
   moods="open: ['pensive', 1], keepsake: ['pensive', 0.8], cord: ['pensive', 0.8], home: ['tired', 0.6]",face='p51faces',also='''    /* (its endings are one object of their own, begun by a letter: y_endings.js, c_yfilm2.js) */
    if (HIM51 && FILMSAPI.ends2) HIM51.put(FILMSAPI.ends2, (a) => a[0] || 'A', (a) => (a[3] && a[3].T) || a[3] || {});
''')}
for k in (sys.argv[2:] or list(C)):
    c=C[k]; M='masters/v%s.0/'%c['m']; n=c['n']
    if "'p55zavn'" in rd(M+'parts/a_head.js'): print('head there already',k)
    else:
        s=rd(M+'parts/a_head.js'); old=re.search(r"\n      'p5[12]zfaces', 'p55zav', 'p55zavh', 'p55zavsk'",s).group(0)
        ed(M+'parts/a_head.js',[(old,"\n      'p55zav', 'p55zavn', 'p55zavsk'"),("      p55zavh: \"his full body with a face that moves, the same way\",","      p55zavn: \"his near body with a face that moves, the same way: the finale's own, cut by what no picture shows (masters/v35.0/him/near.sh)\",")])
    if 'kept.names' in rd(M+'assemble.py'): print('assemble there already',k, 'faces.opened' in rd(M+'assemble.py'), 'Walk_Even' in rd(M+'assemble.py'))
    else:
        s=rd(M+'assemble.py'); a='mesh.morphTargetDictionary = { ...sm.morphTargetDictionary }; Object.assign(mesh.userData, sm.userData); }"'
        assert s.count(a)==1 and 'kept.names' not in s,(k,s.count(a))
        s=s.replace(a,a+"\n     # a face whose file keeps its list ready made (Master Zavier's p55zavn) has no movements of its own to bring: their names and the list are laid on it as it lands\n     "+kept)
        s=s.replace('    ("const WALKS = /^(walkdance|Run_02|Run_03|Walking)$/;"','    # (and is opened by the engine, which knows such a file)\n    ("      parseOnce(key).then(({ scene: src }) => {\\n        if (!alive || !P.model) return;\\n        const made = [];", "      parseOnce(key).then((r) => (i === 0 && ctx.faces && ctx.faces.opened ? ctx.faces.opened(r, (d) => { parsePend += d; }) : r)).then(({ scene: src, kept = null }) => {\\n        if (!alive || !P.model) return;\\n        const made = [];"),\n    ("const WALKS = /^(walkdance|Run_02|Run_03|Walking)$/;"',1)
        wr(M+'assemble.py',s); print('ok assemble',k)
    t=rd(M+'parts/a_twins.js'); t=re.sub(r'\n      p55zavh: [^\n]*','\n'+row+',',t); t=re.sub(r'\n      p55zavn: ([^\n]*),,','\n      p55zavn: \\1,',t)
    if 'p55zavn:' not in t: t=re.sub(r'(\n      p5pho: )','\n'+row+r',\1',t,count=1)
    t=re.sub(r'p55zavh [0-9a-f]{12}','p55zavn '+sha,t); wr(M+'parts/a_twins.js',t); print('twins',k,'p55zavn:' in t, 'p55zav:' in t)
    part='''    /* ================================================================ MASTER ZAVIER IN THE PICTURE (%sparts/c_zzahim.js; 28 Dec 2026, Chad's R291: "over the shoulder, etc, all kinds of movie like angles and framing"). Every film of this chapter is shot out of his own eyes; a picture taken from anywhere else has him standing where those eyes are,
       in the finale's own body and face, and all he does there the engine reads off the film's own lens (src/people/himself.mjs says what each word here means) */
    cast.zavier = ctx.lib && ctx.lib.himself && DATA.assets.includes('p55zavn') ? mkPerson(ctx.lib.himself.body[0], 0, 0, 0, ctx.lib.himself.body[1]) : null;
    if (cast.zavier) ctx.lib.people(THREE, { most: 1, heard: (s) => { if (HIM%s && HIM%s.heard) HIM%s.heard(s); }, who: { zavier: { P: () => cast.zavier, not: ['play'], pace: false, lead: false, soft: false, ease: false, turns: 520, rock: 1 } } });
    function himWay%s(X, t) { const K = %s; if (!K) return null; const y = yaw.position, s = [y.x, y.y, y.z, yaw.rotation.y, pitch.rotation.x, camera.rotation.z, camera.fov, F1.shot]; try { f1Track(t, K); return [y.x, y.y, y.z, yaw.rotation.y, pitch.rotation.x]; } catch (e) { return null; } finally { y.set(s[0], s[1], s[2]); yaw.rotation.y = s[3]; pitch.rotation.x = s[4]; camera.rotation.z = s[5]; f1Lens(s[6]); F1.shot = s[7]; camera.updateMatrixWorld(true); } }
    const HIM%s = cast.zavier ? ctx.lib.himself(THREE, { P: cast.zavier, put, pose, look: lookNow, back: lookBack, save: (P) => lookSave(P), image: DATA.assets.includes('p55zavsk') ? (k, m) => ctx.loadImageTexture(k, m).then(t => { if (t) madeTex.push(t); return t; }) : null, yaw, pitch, camera, lines: LINES, secs: SECS, who: %s, person: (n) => cast[n], all: [%s],
      films: %s, way: himWay%s, life: LIFE%s, shot: () => F1.shot, ground: (x, z) => flatGround(x, z), solids,
      /* where he is when the lens is not (the director's own places, a film): himself.mjs `marks`; and what he looks at, said outright where the words do not say it */
      marks: {}, looks: {},
      to: { %s }, thinks: /^zv%s(%s)$/,
      /* (his lips on the lines he says aloud: the chapter's own faces' file, once it has one: until then his face lives and his mouth is still) */
      faces: ctx.faces ? { key: '%s', load: () => (DATA.assets.includes('%s') ? ctx.faces.load('%s') : Promise.resolve(ctx.faces.book({}))), moods: { %s },
        lights: [['(vec4(directionalLights[0].direction, 0.0) * viewMatrix).xyz', 'directionalLights[0].color * 1.3'], ['(vec4(directionalLights[1].direction, 0.0) * viewMatrix).xyz', 'directionalLights[1].color * 1.3'], ['normalize(vMoF)', 'hemisphereLights[0].skyColor * 1.3']] } : null }) : null;
'''%(M,n,n,n,n,c['keys'],n,c['who'],c['all'],c['films'],n,n,c['to'],n,c['thinks'],c['face'],c['face'],c['face'],c['moods'])
    wr(M+'parts/c_zzahim.js',part+c['also']); print('ok part',k)
    a=rd(M+'assemble.py'); print('   parts are taken by', re.findall(r"glob[^\n]{0,120}|c_zface[^\n]{0,60}|'c_[a-z0-9]+\.js'[^\n]{0,80}",a)[:4])
