#!/bin/bash
# makeE.sh : set E as one patch on the newest commit (tree te already laid)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed; T=$S/te; cd $T && python3 -I masters/v26.0/assemble.py 2>&1 | tail -1 | cut -c1-240; python3 -I - <<'P'
import os,shutil
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/'; O=S+'teE/'; shutil.rmtree(O,ignore_errors=True)
for f in ('src/main.js','masters/v26.0/parts/c_cast.js','masters/v26.0/parts/c_crowd.js','src/chapters/e4/e4c3.js','tools/net/step.mjs','tools/filmcheck/filmcheck.mjs','docs/SEAMS.md','fixturetest.mjs'):
    os.makedirs(os.path.dirname(O+f),exist_ok=True); shutil.copyfile(S+'te/'+f,O+f)
P
cd /home/user/Encounters; python3 -I $S/full.py $S/teE $S/E.diff | cut -c1-240; git apply --check $S/E.diff && echo "lies on $(git log -1 --format=%h)"
