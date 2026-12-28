# mk2.sh : both copies on the newest tip, mine laid and built; two builds stand: o/dist (the tip), n/dist (mine)
. /root/env.sh; cd /root/heads; exec > mk2.log 2>&1; date
for b in o n; do (cd $b; [ $b = n ] && { git checkout -q -f HEAD; git clean -fdq -e node_modules -e dist .; }; git fetch -q --depth 1 origin ${TIP:-claude/vigilant-maxwell-frsy11} && git checkout -q -f FETCH_HEAD; git log --oneline -1); done
cd /root/heads/n; git apply --whitespace=nowarn --exclude='masters/v32.0/people/*' /root/heads/card.diff && echo LAID; for f in /workspace/fcast/keep3/heads/*.glb /workspace/fcast/keep3/heads/faces-e5c4.json; do cp --remove-destination $f assets/; done; python3 -I tools/assemble.py --chapter e5c4 2>&1 | tail -1
cp /root/heads/hvar.mjs tools/gpu/hvar.mjs
for b in o n; do (cd /root/heads/$b; rm -rf dist; ENC_NOZIP=1 ENC_DISTLINK=1 npm run build > ../$b.log 2>&1; echo "$b BUILT $?") & done; wait; cd /root/heads; for b in o n; do node door1.mjs /root/heads/n /root/heads/$b/dist ch-$b.js; done; date; echo MK_DONE
