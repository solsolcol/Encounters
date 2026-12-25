#!/bin/bash
# the plan tried as GitHub runs it, in a throwaway clone of its own; it reads and asks nothing of anybody
T=$(cd "$(dirname "$0")" && pwd); W=$T/planclone; TIP=$(git -C /home/user/Encounters rev-parse '@{u}')
if [ ! -d $W/.git ]; then mkdir -p $W && cd $W && git init -q . && git remote add origin https://github.com/solsolcol/Encounters && git config gc.auto 0 && git config user.email x@example.invalid && git config user.name x; fi
cd $W && git sparse-checkout set --no-cone '/tools/farm/' '/tools/net/net.mjs' '/tools/net/stamps.json' '/src/' '/shell.html' '/build.py' '/runtests.mjs' '/walktest.mjs' '/hudtest.mjs'
git fetch -q --depth 1 --filter=blob:none origin $TIP && git checkout -q -f $TIP && git clean -fdq
B221=$(git -C /home/user/Encounters rev-parse 5685c269); git fetch -q --depth 1 --filter=blob:none origin $B221
cp $T/tree/tools/farm/farm.py $T/tree/tools/farm/plan.mjs tools/farm/
case $1 in
 first) sed -i 's/^BUILD = "[0-9]*"/BUILD = "333"/' build.py;;                                                      # a new build, the inventory has never run
 engine) sed -i 's/^BUILD = "[0-9]*"/BUILD = "333"/' build.py; echo '// x' >> src/main.js;;                           # it ran for 221; since then the engine alone
 own) sed -i 's/^BUILD = "[0-9]*"/BUILD = "333"/' build.py; echo '// x' >> src/main.js; echo '// x' >> src/chapters/e5/e5c4.js;;      # and e5c4's own file
 allow) sed -i 's/^BUILD = "[0-9]*"/BUILD = "333"/' build.py; git show HEAD:docs/inventory/allow.json > /dev/null; mkdir -p docs/inventory; echo '{ "e5c4": [] }' > docs/inventory/allow.json;;
esac
[ $1 = first ] || python3 -I - <<'PY'
p='tools/farm/plan.mjs'; s=open(p,encoding='utf-8').read(); a="    const changed = (b) => {"; assert s.count(a)==1; s=s.replace(a,"    for (const { name } of S) if (name.startsWith('inventory ')) { ran.set(name, 999); SHA.set(999, process.env.GITHUB_SHA); }      // (the trial's)\n"+a); open(p,'w',encoding='utf-8').write(s)
PY
git add --sparse -A && git commit -q -m "trial" && BEFORE=$B221 GITHUB_SHA=$TIP GITHUB_REPOSITORY=solsolcol/Encounters GITHUB_REF_NAME=claude/vigilant-maxwell-frsy11 node tools/farm/plan.mjs 2>&1 | grep -v "^jobs=" | sed 's#.*jobs: .*333 · #333 · #' | tr ',' '\n' | grep "walks, nets\|harnesses\|inventory\|nothing\|engine" | cut -c1-400
git checkout -q -f $TIP
