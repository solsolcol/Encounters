#!/bin/bash
# home3.sh : $W/t3 = the newest project's source of my four chapters, (since build 243 PLAN-B's seven and H-OWED's Continue are in the project: the base is the tip); then my recipes (rec/), put together; the diffs into out/
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; R=/home/user/Encounters; T=$W/t3; PB=$W/../plan-b/final; g() { git -C $T -c user.name=x -c user.email=x@x -c core.autocrlf=false "$@"; }
rm -rf $W/t3; mkdir -p $T; cd $R; for d in masters/v28.0 masters/v26.0 masters/v25.0 masters/up/e4c1; do for s in parts pinned script assemble.py chapter.json keys.py twins.json twins; do [ -e $d/$s ] && cp -r --parents $d/$s $T/; done; done; ls masters/v28.0 | head -40 | tr '\n' ' ' > $W/run/v28ls.txt
cp -r --parents src/chapters/e4 src/voicelines.js src/strings.js tools/assemble.py tools/chapterparts.py tools/net/allow tools/filmcheck/e4c1 tools/filmcheck/e4c2 tools/filmcheck/e4c3 tools/filmcheck/e4c5 docs/V35.0-E4C5.md docs/V35.0-E4C3.md docs/V35.0-E4C2.md docs/V35.0-E4C1.md build.py $T/ 2>/dev/null
g init -q .; g add -A; g commit -qm tip; g tag tip; g tag base

printf 'node_modules\nassets\ntools/*.mjs\ntools/*.js\ntools/probes\npackage.json\nmasters/v34.0\n' > $T/.git/info/exclude; ln -sfn $R/node_modules $T/node_modules; ln -sfn $R/assets $T/assets; cp $R/package.json $T/; for f in $R/tools/*.mjs $R/tools/*.js; do [ -e $T/tools/$(basename $f) ] || ln -s $f $T/tools/$(basename $f); done; ln -sfn $R/tools/probes $T/tools/probes; mkdir -p $T/masters/v34.0; ln -sfn $R/masters/v34.0/faces $T/masters/v34.0/faces
echo "tip $(git -C $R log -1 --format=%h) e4c5 $(sha1sum $T/src/chapters/e4/e4c5.js | cut -c1-12) e4c3 $(sha1sum $T/src/chapters/e4/e4c3.js | cut -c1-12)"
