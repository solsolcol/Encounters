import re,sys
R=sys.argv[1].rstrip('/')+'/'
C=re.compile(r"<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n",re.S)
def rd(f): return open(R+f,encoding='utf-8').read()
def wr(f,s): open(R+f,'w',encoding='utf-8').write(s); print('ok',f,s.count('<<<<<<<'))
# 1. the faces of the chapter
f='masters/v32.0/parts/c_zzface.js'; s=rd(f); M=list(C.finditer(s)); assert len(M)==5,len(M)
HIMSELF="""    /* MASTER ZAVIER'S (c_zzahim.js), the finale's own (masters/v33.0/parts/c_zface.js SELF55): calm, his eyes open, nothing put on (R184 to R187) */
    if (SELF54 && cast.zavier) SELF54.zavier = FACE54.person(Object.assign({ without: NONE54 }, ctx.lib.himself.self));
    const FACED54 = cast.zavier ? [...NINE, 'zavier'] : NINE;
"""
def one(a,b,t,n=1):
    assert t.count(a)==n,(t.count(a),a[:120]); return t.replace(a,b)
o=[m[1] for m in M]
o[0]=o[0]+HIMSELF
o[1]=one("    const EYES54 = Object.fromEntries(NINE.map(n => [n, () => eyes54(n)]));\n","    if (cast.zavier) FACES54.zavier = { P: () => cast.zavier, self: SELF54 && SELF54.zavier, re: /^zv54/, mute: HIMTHINKS54, play: false };\n    const EYES54 = Object.fromEntries(NINE.map(n => [n, () => eyes54(n)])); if (cast.zavier) EYES54.zavier = () => HIM54.eyes();\n",o[1])
o[1]=one("    const FC54 = FACE54 && FACE54.cast(THREE, {","    /* (Master Zavier's own skin, the finale's: nobody else here has one yet. What shines on it here are the engine's moon and its fill) */\n    const HIMSKN54 = FACE54 && cast.zavier && DATA.assets.includes('p55zavsk') ? ctx.lib.himself.skin((k, m) => ctx.loadImageTexture(k, m).then(t => { if (t) madeTex.push(t); return t; }), [0, 1].map(i => ['(vec4(directionalLights[' + i + '].direction, 0.0) * viewMatrix).xyz', 'directionalLights[' + i + '].color * 1.3'])) : null;\n    const FC54 = FACE54 && FACE54.cast(THREE, { keeps: (film, who, T) => (who === 'zavier' && HIM54 ? HIM54.keeps(film, T) : []), ...(HIMSKN54 ? { skin: HIMSKN54 } : {}),",o[1])
o[1]=one("awake: (film, who, T) => ((AWAKE54","awake: (film, who, T) => who === 'zavier' ? (HIM54 ? HIM54.awake(film, T) : []) : ((AWAKE54",o[1])
o[2]=one("for (const n of NINE) { const P = cast[n]; if (!P || !P.hr54","for (const n of FACED54) { const P = cast[n]; if (!P || !P.hr54",o[2])
o[2]=one("P.sk54[2].value.set(","if (P.sk54) P.sk54[2].value.set(",o[2])
o[3]=one("for (const n of NINE)","for (const n of FACED54)",o[3])
o[4]=one("for (const n of NINE)","for (const n of FACED54)",o[4])
for m,t in reversed(list(zip(M,o))): s=s[:m.start()]+t+s[m.end():]
wr(f,s)
# 2. the cast
f='src/faces/cast.mjs'; s=rd(f); M=list(C.finditer(s)); assert len(M)==1; t=M[0][1]
t=one("mL = (K.skin ? K.skin.lights : K.mouth && K.mouth.lights) || [],","mL = (K.mouth ? K.mouth.lights : K.skin && K.skin.lights) || [],",t)
t=one("(mo ? K.skin ? 'mo' : K.mouth.face ? 'mf' : 'mc' : '')","(mo ? !K.mouth ? 'mo' : K.mouth.face ? 'mf' : 'mc' : '')",t)
t=one("K.skin ? { lights: mL } : { lights: mL, matte:","!K.mouth ? { lights: mL } : { lights: mL, matte:",t)
t=one("(whoever the chapter gives a skin has a mouth lit through the lips: surface.mjs;","(whoever the chapter gives a skin has a mouth lit through the lips: surface.mjs; one that says `mouth` too has every mouth lit by that;",t)
s=s[:M[0].start()]+t+s[M[0].end():]; wr(f,s)
# 3. how a face mixes: the heads' own
f='src/faces/mix.mjs'; s=rd(f); s=C.sub(lambda m:m[1],s); wr(f,s)
# 4. the tables a machine writes: the newest, and his two bodies kept
for f in ('masters/v32.0/parts/a_twins.js','masters/v31.0/parts/a_twins.js'):
    s=rd(f)
    def tw(m):
        a,b=m[1],m[2]; z=[l for l in b.split('\n') if re.match(r"\s*p55zavh?: \{",l)]
        if z and 'p55zav:' not in a: a=a.rstrip('\n'); a=(a if a.endswith(',') else a+',')+'\n'+'\n'.join(z)+'\n'
        return a
    s=C.sub(tw,s); wr(f,s)
# 5. his own page: no `fresh`, his waking seconds by the heads' own word
f='src/people/himself.mjs'; s=rd(f); s=one(", low: 0.30, fresh: 0.95 };",", low: 0.30 };",s)
s=one("filmHim, drawn, put, wrap, plan, seq, keeps: keepsOf,","filmHim, drawn, put, wrap, plan, seq, keeps: keepsOf, awake: (name, T) => (K.awake && K.awake[name] ? K.awake[name](T) : []),",s)
s=one("   lit(P)       the chapter's light laid on him","   awake        { film: (T) => [[from, to], ...] } seconds he does not blink in (a picture that opens on his face, what he says to one person's eyes)\n   lit(P)       the chapter's light laid on him",s)
i=s.index("starts: [], eyesOn: { zavier: eyes } }) });"); 
s=one("starts: [], eyesOn: { zavier: eyes } }) });","starts: [], eyesOn: { zavier: eyes } }), awake: (f, who, T) => (K.awake && K.awake[f] ? K.awake[f](T) : []) });",s); wr(f,s)
f='masters/v32.0/parts/c_zzahim.js'; s=rd(f)
s=one("      ground: (x, z) => flatGround(x, z), solids: himSolids54,","      awake: { open: (T) => [[T.zv54o2 - 0.5, T.zv54o2 + 1.7], [T.zv54o3 - 0.6, T.zv54o3 + 1.3], [T.zv54o4 - 0.2, T.zv54o4 + 1.4]] },\n      ground: (x, z) => flatGround(x, z), solids: himSolids54,",s); wr(f,s)
