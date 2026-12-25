#!/bin/sh
# mkfocus.sh <out.diff> : the soft focus's mend as one diff on the newest tip of the branch
H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city; T=origin/claude/vigilant-maxwell-frsy11; cd /home/user/Encounters && git fetch -q origin claude/vigilant-maxwell-frsy11; W=$H/df/fw; mkdir -p $W/a $W/b; for d in a b; do git archive $T src/main.js src/faces fixturetest.mjs | tar x -C $W/$d; done
python3 -I $H/focus.py $W/b $W/b || exit 1; cd $W && diff -ru a b > $1; echo "tip $(cd /home/user/Encounters; git log -1 --format='%h %s' $T | cut -c1-80)"; grep -c "^[-+][^-+]" $1; cd /home/user/Encounters && rm -f $H/df/idx && GIT_INDEX_FILE=$H/df/idx git read-tree $T && GIT_INDEX_FILE=$H/df/idx git apply --cached --check $1 && echo applies; rm -f $H/df/idx
