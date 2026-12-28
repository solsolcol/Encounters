#!/bin/bash
# o.sh : the lab copy (my piece with DIR3's films in it) made anew from t270 and his newest parts, assembled; then packed for the card: w/o270.tgz
set -e; S=/tmp/claude-0/s/917798009212/scratchpad; M=$S/ag/heads2; D=$S/ag/dir3; P=masters/v31.0/parts; cd $M; rm -rf o270; cp -al t270 o270; rm -f o270/.git; rm -rf o270/dist o270/dist.refused
for f in c_yfilm.js y_endings.js z_shots.js z_tail.js; do rm -f o270/$P/$f; cp $D/tree/$P/$f o270/$P/$f; done; rm -f o270/$P/c_zzbthrow.js o270/$P/c_zzahim.js; cp $D/tree/$P/c_zzbthrow.js o270/$P/; cp $D/w/himeng/parts/c_zzahim.js o270/$P/
python3 - <<'P'
import os
S='/tmp/claude-0/s/917798009212/scratchpad/ag/'; f=S+'heads2/o270/masters/v31.0/parts/d_play.js'
pre=[l for l in open(S+'dir3/tree/masters/v31.0/parts/d_play.js',encoding='utf-8').read().split('\n') if 'rollShots' in l or 'seam 107' in l]
s=open(f,encoding='utf-8').read(); a="      films: FILMSAPI,\n"; assert s.count(a)==1; new=[l for l in pre if l not in s and not ('rollShots' in l and 'rollShots' in s)]; print('lines of his play part laid in:',len(new)); s=s.replace(a,''.join(l+'\n' for l in new)+a); os.remove(f); open(f,'w',encoding='utf-8').write(s)
P
cd o270; for q in src/films/over.mjs src/films/shots.mjs; do cp $q /tmp/h2q; rm -f $q; cp /tmp/h2q $q; done; git -C $M/t270 diff --no-index /dev/null /dev/null >/dev/null 2>&1 || true; patch -s -p1 --no-backup-if-mismatch --forward < <(python3 - <<'P'
s=open('/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/OUT/dir3-engine.diff',encoding='utf-8').read(); print(''.join('diff --git'+q for q in s.split('diff --git')[1:] if 'src/films' in q.split('\n')[0]),end='')
P
) || true; rm -f src/chapters/e5/e5c3.js; cp masters/v31.0/parts/a_twins.js /tmp/h2t; rm -f masters/v31.0/parts/a_twins.js; cp /tmp/h2t masters/v31.0/parts/a_twins.js; python3 -I tools/assemble.py --chapter e5c3 2>&1 | tail -1 | cut -c1-200
