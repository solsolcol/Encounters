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
for f in ('src/faces/cast.mjs','src/main.js'): assert '<<<<<<<' not in open(f,encoding='utf-8').read(); subprocess.run(['git','add',f],check=True)
