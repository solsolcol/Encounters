import re,sys
R='/tmp/claude-0/s/917798009212/scratchpad/ag/him/t6/'
def rd(f): return open(R+f,encoding='utf-8').read()
def wr(f,s): open(R+f,'w',encoding='utf-8').write(s); print('ok',f, s.count('<<<<<<<'))
H=re.compile(r'<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n',re.S)
s=rd('docs/SEAMS.md'); wr('docs/SEAMS.md',H.sub(lambda m:m.group(1)+m.group(2),s))
s=rd('src/faces/mix.mjs'); wr('src/faces/mix.mjs',H.sub(lambda m:m.group(1),s))
s=rd('src/faces/cast.mjs')
def c(m):
    a=m.group(1); x="mL = (K.skin ? K.skin.lights : K.mouth && K.mouth.lights) || []"; assert a.count(x)==1; return a.replace(x,"mL = (K.mouth ? K.mouth.lights : K.skin && K.skin.lights) || []").replace("(whoever the chapter gives a skin has a mouth lit through the lips: surface.mjs; and so has everybody of a chapter that gives none and says `mouth`)","(whoever the chapter gives a skin has a mouth lit through the lips: surface.mjs; one that says `mouth` too has every mouth lit by that; and so has everybody of a chapter that gives none and says `mouth`)")
s,n=H.subn(c,s); print('cast hunks',n); wr('src/faces/cast.mjs',s)
s=rd('masters/v32.0/parts/c_zzface.js'); ms=list(H.finditer(s)); assert len(ms)==2
a1=ms[0].group(1); b1=ms[0].group(2); k=b1.index("    /* MASTER ZAVIER'S (c_zzahim.js), the finale's own"); one=a1+b1[k:]
a2=ms[1].group(1); b2=ms[1].group(2)
i=b2.index("    /* (Master Zavier's own skin"); j=b2.index("    const FC54 = "); mine=b2[i:j]
def r(t,x,y):
    assert t.count(x)==1,(t.count(x),x[:120]); return t.replace(x,y)
two=r(a2,"    const FC54 = FACE54 && FACE54.cast(THREE, { keeps: keep54, still:", mine+"    const FC54 = FACE54 && FACE54.cast(THREE, { keeps: (film, who, T) => (who === 'zavier' ? (HIM54 ? HIM54.keeps(film, T) : []) : keep54(film, who, T)), ...(HIMSKN54 ? { skin: HIMSKN54 } : {}), still:")
two=r(two,"awake: (film, who, T) => ((AWAKE54[film]","/* (a soft point of light in every eye, as the finale's: nobody here had one, and Master Zavier's eyes were read as black holes, shut or blank) */ glint: () => 1.3, glintWide: true, awake: (film, who, T) => who === 'zavier' ? (HIM54 ? HIM54.awake(film, T) : []) : ((AWAKE54[film]")
s=s[:ms[0].start()]+one+s[ms[0].end():ms[1].start()]+two+s[ms[1].end():]; wr('masters/v32.0/parts/c_zzface.js',s)
la=[l for l in a2.split('\n') if 'const FC54' in l][0]; lb=[l for l in b2.split('\n') if 'const FC54' in l][0]
print('OURS  ',la[la.index('mouth: {'):][:900]); print('THEIRS',lb[lb.index('mouth: {'):][:900] if 'mouth: {' in lb else lb[-600:])
