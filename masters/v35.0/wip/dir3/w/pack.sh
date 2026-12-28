#!/bin/bash
# pack.sh · my parts and the newest shot language, packed for the card: w/x.tgz
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/dir3/tree; rm -f ../w/x.tgz ../w/mixmain.js
cp src/main.js ../w/mixmain.js; (cd $S/ag/him/tree && git diff -- src/main.js) > ../w/himmain.diff; mkdir -p ../w/mm/src && cp ../w/mixmain.js ../w/mm/src/main.js && (cd ../w/mm && patch -s -p1 < ../himmain.diff) || exit 1
mkdir -p ../w/mm/masters/v31.0/parts; cp masters/v31.0/parts/{z_shots.js,z_tail.js,c_yfilm.js} ../w/mm/masters/v31.0/parts/; python3 - <<'E'
p='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/w/mm/masters/v31.0/parts/c_yfilm.js'; s=open(p,encoding='utf-8').read(); a="      return {\n        begin(api, s) { F1.s = s; F1.film = name;"
if 'return { keys' not in s: assert s.count(a)==1; s=s.replace(a,"      return { keys,\n        begin(api, s) { F1.s = s; F1.film = name;")
open(p,'w',encoding='utf-8').write(s)
E
mkdir -p ../w/mm/src/films ../w/mm/tools/films; cp src/films/*.mjs ../w/mm/src/films/; cp tools/films/* ../w/mm/tools/films/; cp ../w/test/mix.py ../w/mm/mix.py
tar czf ../w/x.tgz -C ../w/mm . && ls -la ../w/x.tgz | awk '{print $5}'
