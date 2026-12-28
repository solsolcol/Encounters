import sys,re
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/faces/cast.mjs',[
 ("mL = (K.skin ? K.skin.lights : K.mouth && K.mouth.lights) || [],","mL = (K.mouth ? K.mouth.lights : K.skin && K.skin.lights) || [],      // (a chapter that says both: every mouth of it by `mouth`, whoever has a skin too)\n     "),
 ("(mo ? K.skin ? 'mo' : 'mc' : '')","(mo ? K.mouth ? 'mc' : 'mo' : '')"),
 ("skMouthHook(sh, mo, K.skin ? { lights: mL } : { lights: mL, matte: !!K.mouth.matte });","skMouthHook(sh, mo, K.mouth ? { lights: mL, matte: !!K.mouth.matte } : { lights: mL });"),
])
ed('src/people/himself.mjs',[
 ("sheet: (k) => (k === SKIN.key ? Q.t : null), lights: lights || [],","sheet: (k) => (k === SKIN.key ? Q.t : null), lights: (lights || []).filter(([d]) => !/vMoF/.test(d)),      // (a light that comes from where the picture is taken is a mouth's alone: a cheek's shader does not know that word, and a word it does not know leaves the whole face undrawn)\n    "),
])
