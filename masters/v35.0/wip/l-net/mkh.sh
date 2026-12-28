# the ear, the four files renewed on the live build, the flag's lists laid by, the stamps: one patch over the project
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-net; R=/home/user/Encounters; N=tools/net; T=$(mktemp -d); cd $T || exit 1
git init -q . && git config user.email l@l && git config user.name l; mkdir -p $N/allow
for f in README.md net.mjs step.mjs stamps.json e2c1.json.gz e2c2.json.gz e2c5.json.gz e3c1.json.gz allow/e2c1-flag.json allow/e2c2-flag.json allow/e2c5-flag.json allow/e3c1-flag.json; do git -C $R show HEAD:$N/$f > $N/$f || exit 2; done
git add -A . && git commit -q -m base
for f in README.md net.mjs step.mjs; do cp $W/pkg/$N/$f $N/$f; done; for f in stamps.json e2c1.json.gz e2c2.json.gz e2c5.json.gz e3c1.json.gz; do cp $W/k219/$f $N/$f; done
mkdir -p $N/allow/done; for k in e2c1 e2c2 e2c5 e3c1; do mv $N/allow/$k-flag.json $N/allow/done/$k-flag-219.json; done
git add -A .; git diff --cached --binary -M > $W/l-net-h.diff; git diff --cached --stat -M | cat; cd $R && git apply --check $W/l-net-h.diff && echo "it applies to $(git log --oneline -1 | cut -c1-8)"; ls -la $W/l-net-h.diff | awk '{print $5}'; rm -rf $T
