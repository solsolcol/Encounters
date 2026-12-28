#!/bin/bash
# setup3.sh <PLAN-B's patch> : /root/e5n/tree from the newest project on this machine (only what my four chapters need), PLAN-B's older chapters laid, a small git of its own; tag `base`
. /root/env.sh; P=$1; rm -rf /root/e5n/tree; mkdir -p /root/e5n/tree /root/e5n/run /root/e5n/films; git -C /root/farm/base log --oneline -1 | cut -c1-90; cd /root/farm/base
tar cf - --exclude='*/src/people' --exclude='*.glb' --exclude='*.mp3' --exclude='*.wav' --exclude='*.png' --exclude='*.jpg' --exclude='masters/*/previews' masters/v28.0 masters/v26.0 masters/v25.0 masters/v24.0 masters/v35.0 masters/up src tools docs/inventory docs/V35.0-*.md build.py package.json chaptertest.mjs testlib.mjs shell.html 2>/dev/null | tar xf - -C /root/e5n/tree
cd /root/e5n/tree; ln -s /root/farm/base/assets assets; ln -s /root/farm/base/node_modules node_modules; git init -q .; printf 'node_modules\nassets\n' > .git/info/exclude; git add -A > /dev/null 2>&1; git -c user.name=x -c user.email=x@x commit -qm tip > /dev/null; git tag tip
git apply $P 2>&1 | grep -v "white\|warning" | head -5
git add -A > /dev/null 2>&1; git -c user.name=x -c user.email=x@x commit -qm "PLAN-B's" > /dev/null; git tag planb
git apply --include='masters/v28.0/*' masters/v35.0/accepted/continue-e4c5.diff 2>&1 | grep -v "white\|warning" | head -3
git -c user.name=x -c user.email=x@x commit -qam "base: PLAN-B's and continue" > /dev/null; git tag base; sha1sum src/chapters/e4/*.js | cut -c1-12,41-70; cp -r /workspace/e5m/q /root/e5n/; cp /workspace/e5m/*.py /workspace/e5m/*.sh /root/e5n/; sed -i 's#/root/e5n#/root/e5n#g' /root/e5n/*.sh /root/e5n/*.py /root/e5n/q/*.js; echo SETUP3_DONE
