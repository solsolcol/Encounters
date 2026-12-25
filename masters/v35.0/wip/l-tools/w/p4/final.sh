#!/bin/bash
# final.sh : patch 4 made on the project's newest commit: my tools, and the sixteen cut from the files as they are committed there
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools; E=/home/user/Encounters; cd $D/w/p4/clone || exit 1; rm -f .git/index.lock; H=$(git -C $E rev-parse HEAD); git reset -q --hard $H && git clean -fdq masters src tools; rm -f .git/enc-assembled.json
for f in tools/assemble.py tools/chapterparts.py tools/build.mjs textsync.mjs masters/up/README.md masters/v30.0/chapter.json; do cmp -s <(git show ee3b3d19:$f) <(git show $H:$f) || echo "MOVED since I took it: $f"; cp $D/tree/$f $f; done
for k in ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c3 e3c4 e3c5 e4c1; do python3 -I tools/chapterparts.py split $k > /dev/null || echo "NOT CUT: $k"; done
python3 -I tools/assemble.py --same --brief; git add -A masters/up masters/v30.0/chapter.json tools textsync.mjs; mkdir -p $D/out/4; rm -f $D/out/4/*; git diff --cached > $D/out/4/patch.diff; git diff --cached --stat | tail -n 1; echo "$(wc -c < $D/out/4/patch.diff) bytes; beside the parts: $(git diff --cached --name-only | grep -v /parts/ | tr '\n' ' ')"; git diff --cached --name-only -- src assets build.py | head -3
git -C $E apply --check $D/out/4/patch.diff && echo "applies on $(git -C $E log -1 --format='%h %ad' --date=format:%H:%M)"
