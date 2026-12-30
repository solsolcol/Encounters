#!/bin/bash
# lay.sh · my parts from tree/ over the trial copy try/ (Zavier's piece in it), assembled; then its whole difference to the tip: w/try.diff
set -e; D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; test -d $D/tree/masters; test -d $D/try/masters; python3 - <<'P'
import os
R='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/'; M=R+'tree/masters/v31.0/parts/'; T=R+'try/masters/v31.0/parts/'
c=open(M+'c_yfilm.js',encoding='utf-8').read(); a="      return {\n        begin(api, s) { F1.s = s; F1.film = name;"; assert c.count(a)==1; c=c.replace(a,"      return { keys,      // (`keys`: where his own eyes are at any moment: c_zzahim.js)\n        begin(api, s) { F1.s = s; F1.film = name;")
for f,t in (('c_yfilm.js',c),('z_tail.js',open(M+'z_tail.js',encoding='utf-8').read()),('z_shots.js',open(M+'z_shots.js',encoding='utf-8').read()),('y_endings.js',open(M+'y_endings.js',encoding='utf-8').read())):
    if os.path.exists(T+f): os.remove(T+f)
    open(T+f,'w',encoding='utf-8').write(t)
for q in ('src/films/over.mjs','src/films/shots.mjs','tools/filmcheck/page.js'):      # (my two small mends outside the chapter)
    t=open(R+'tree/'+q,encoding='utf-8').read(); os.remove(R+'try/'+q); open(R+'try/'+q,'w',encoding='utf-8').write(t)
P
rm -f $D/try/masters/v31.0/parts/c_zzbthrow.js $D/try/masters/v31.0/parts/c_zzahim.js; cp $D/tree/masters/v31.0/parts/c_zzbthrow.js $D/w/himeng/parts/c_zzahim.js $D/try/masters/v31.0/parts/; cd $D/try; rm -f $D/try/src/chapters/e5/e5c3.js; python3 -I tools/assemble.py --chapter e5c3 2>&1 | tail -1 | cut -c1-110; node --check src/chapters/e5/e5c3.js;
true   # (28 Dec 14:46: the farm's patch is cut by w/farm3.sh with an index of my own; try/ has no git of its own any more)
