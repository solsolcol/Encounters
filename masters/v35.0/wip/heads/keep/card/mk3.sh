# mk3.sh : both copies on commit $TIP, mine laid from in/h2.diff and built
. /root/env.sh; cd /root/heads; exec > mk3.log 2>&1; date
for b in p q; do (cd $b; rm -f .git/index.lock; git checkout -q -f HEAD; git clean -fdq -e node_modules -e dist .; git fetch -q --depth 1 origin $TIP && git checkout -q -f FETCH_HEAD; git log --oneline -1 | cut -c1-100); done
cd /root/heads/q; git apply --whitespace=nowarn --exclude='masters/v32.0/people/*' /root/heads/in/h2.diff && echo LAID; for f in /workspace/fcast/keep3/heads/*.glb /workspace/fcast/keep3/heads/faces-e5c4.json; do cp --remove-destination $f assets/; done; python3 -I tools/assemble.py --chapter e5c4 2>&1 | tail -1
cp /root/heads/hvar.mjs tools/gpu/; cp /root/heads/in/pagemem.mjs.txt tools/gpu/pagemem.mjs
for b in p q; do (cd /root/heads/$b; rm -rf dist; ENC_NOZIP=1 ENC_DISTLINK=1 npm run build > ../$b.log 2>&1; echo "$b BUILT $?") & done; wait; cd /root/heads; for b in p q; do node door1.mjs /root/heads/q /root/heads/$b/dist ch-$b.js; done; date; echo MK_DONE
