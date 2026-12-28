# where two lanes' pieces meet on one line: how they are joined in my copy
import re,sys
R='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/'
p=R+'masters/v32.0/parts/d_play.js'; s=open(p,encoding='utf-8').read()
m=re.search(r"<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n",s,re.S)
if m and 'facesStand()' in m[2] and 'preroll' in m[1]:
    s=s[:m.start()]+m[1].replace('ready: () => worldReady() && filmsKept(),','ready: () => worldReady() && filmsKept() && facesStand(),')+s[m.end():]; open(p,'w',encoding='utf-8').write(s); print('d_play.js: both kept')
p=R+'src/main.js'; s=open(p,encoding='utf-8').read()
m=re.search(r"<<<<<<< ours\n(  lib: \{[^\n]*\n)=======\n(  lib: \{[^\n]*\n)>>>>>>> theirs\n",s)
if m:
    parts=[]
    for g in (m[1],m[2]):
        for q in re.findall(r"(\w+): (\(T, K\) => \w+(?:\.\w+)?\(T, K\))",g):
            if q not in parts: parts.append(q)
    s=s[:m.start()]+'  lib: { '+', '.join('%s: %s'%q for q in parts)+' },      // v35.0 (seams 112, 118, 119)\n'+s[m.end():]; open(p,'w',encoding='utf-8').write(s); print('main.js: every library kept:', [q[0] for q in parts])
