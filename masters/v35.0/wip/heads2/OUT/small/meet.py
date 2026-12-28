# meet.py : where HEADS' piece and HIM's meet, joined by hand (run in my tree after base.sh)
import re,subprocess
f='src/faces/cast.mjs'; s=open(f,encoding='utf-8').read()
if '<<<<<<< ours' in s:
    m=re.search(r'<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n',s,re.S); o=m.group(1)
    a="mL = (K.skin ? K.skin.lights : K.mouth && K.mouth.lights) || [],"; assert o.count(a)==1; o=o.replace(a,"mL = (K.mouth ? K.mouth.lights : K.skin && K.skin.lights) || [],")
    a="(mo ? K.skin ? 'mo' : K.mouth.face ? 'mf' : 'mc' : '')"; assert o.count(a)==1; o=o.replace(a,"(mo ? K.mouth ? K.mouth.face ? 'mf' : 'mc' : 'mo' : '')")
    a="if (mo) skMouthHook(sh, mo, K.skin ? { lights: mL } : { lights: mL, matte: !!K.mouth.matte, face: !!K.mouth.face });"; assert o.count(a)==1; o=o.replace(a,"if (mo) skMouthHook(sh, mo, K.mouth ? { lights: mL, matte: !!K.mouth.matte, face: !!K.mouth.face } : { lights: mL });")
    a="and so has everybody of a chapter that gives none and says `mouth`)"; assert o.count(a)==1; o=o.replace(a,"and so has everybody of a chapter that says `mouth`, whoever has a skin too)")
    s=s[:m.start()]+o+s[m.end():]; open(f,'w',encoding='utf-8').write(s); print('cast.mjs joined')
f='src/main.js'; s=open(f,encoding='utf-8').read()
if '<<<<<<< ours' in s:
    m=re.search(r'<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n',s,re.S); t=m.group(2)
    if 'LIGHT.light' not in m.group(1): t=t.replace(' light: (T, K) => LIGHT.light(T, K),','').replace('(seams 112, 121; himself: the hundred-and-twenty-second)','(seam 112; himself: the hundred-and-twenty-second)')
    s=s[:m.start()]+t+s[m.end():]; open(f,'w',encoding='utf-8').write(s); print('main.js joined')
f='src/faces/mix.mjs'; s=open(f,encoding='utf-8').read()
if '<<<<<<< ours' in s:
    ms=list(re.finditer(r'<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n',s,re.S)); assert len(ms)==2, len(ms)
    o1,t1=ms[0].group(1),ms[0].group(2); w=re.search(r"`fresh`, seconds: .*?it is nobody's; ",t1); assert w
    a='`low`, 0 to 1: how far down'; assert o1.count(a)==1; o1=o1.replace(a,w.group(0)+a)
    a='low = 1, side = 1'; assert o1.count(a)==1; o1=o1.replace(a,'low = 1, fresh = 0, side = 1'); a='without, low, side'; assert o1.count(a)==1; o1=o1.replace(a,'without, fresh, low, side')
    o2,t2=ms[1].group(1),ms[1].group(2); ol,tl=o2.split('\n'),t2.split('\n'); assert 'P.fresh' in tl[0]; o2='\n'.join([tl[0]]+ol[1:])
    s=s[:ms[0].start()]+o1+s[ms[0].end():ms[1].start()]+o2+s[ms[1].end():]; open(f,'w',encoding='utf-8').write(s); print('mix.mjs joined')
for f in ('src/faces/cast.mjs','src/faces/mix.mjs','src/main.js'): assert '<<<<<<<' not in open(f,encoding='utf-8').read(); subprocess.run(['git','add',f],check=True)
