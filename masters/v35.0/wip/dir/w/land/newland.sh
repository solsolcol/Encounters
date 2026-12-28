#!/bin/bash
# newland.sh [commit]: the ground of the landing made anew at the newest tip: a light copy, with what goes in before the opening's own code (the camera's newest words, the sound engine, his engine); its parts kept in w/land/live
S=/tmp/claude-0/s/917798009212/scratchpad; D=$S/ag/dir; C=${1:-HEAD}; cd /home/user/Encounters || exit 1; C=$(git rev-parse $C)
[ -d $D/land ] && { git worktree remove --force $D/land 2>/dev/null || rm -rf "${D:?}/land"; }; rm -rf "$D/w/land/live"
python3 tools/lighttree.py $D/land $C | tail -1 | cut -c1-160; cd $D/land || exit 1; echo $C > $D/w/land/base
if ! grep -q "'into'" src/films/shots.mjs; then git apply --3way $S/ag/lens/OUT/lens-6.diff 2>&1 | grep -v "cleanly" | head -5; git reset -q; fi
grep -q "hearLib" src/main.js || { python3 -I $S/ag/sound/OUT/engine.py $PWD | tail -1 | cut -c1-80; python3 -I $S/ag/sound/OUT/seams.py $PWD | tail -1 | cut -c1-80; }
grep -q 'parked = false' masters/v32.0/parts/b_worldv_village.js || git apply $S/ag/lens/OUT/taxi.diff      # (LENS: the bay empty, the taxi in the car park)
python3 - <<'PY'
import os
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/'; L=D+'land/'; T=D+'tree/'
rd=lambda p: open(p,encoding='utf-8').read()
m=rd(L+'src/main.js'); x=rd(T+'src/main.js')
if 'himselfOf' not in m:
    imp=[l for l in x.split('\n') if "from './people/himself.mjs'" in l][0]; K=m.split('\n'); i=max(k for k,l in enumerate(K[:40]) if l.startswith('import ')); K.insert(i+1,imp); m='\n'.join(K)
    lib=[l for l in x.split('\n') if l.startswith('  lib: {') and 'himself' in l][0]; old=[l for l in m.split('\n') if l.startswith('  lib: { people:')]; assert len(old)==1; m=m.replace(old[0],lib); open(L+'src/main.js.n','w',encoding='utf-8').write(m); os.replace(L+'src/main.js.n',L+'src/main.js'); print('his engine laid')
PY
grep -c "<<<<<<<" src/main.js src/films/*.mjs fixturetest.mjs docs/V35.0-SHOTS.md | grep -v ":0"; git status --short | grep -v node_modules | head -20
