#!/bin/bash
# up.sh [branch] · THE RENTED MACHINE FROM NOTHING TO SIX WORKING LANES, by one command (R226, 24 Dec 2026: nothing of this is worked out twice). About three minutes the first time, one after that (/workspace outlives the machine; the rest does not).
# Rent it first (docs/WORKFLOW.md section 4): an L40S. A second, only at his word (R216, R239), with HELPER=1 before `bash up.sh`. Then, through gpu_rental_exec:
#   cd /workspace; B=<this branch>; curl -sSf -o up.sh https://raw.githubusercontent.com/solsolcol/encounters/$B/tools/gpu/up.sh && (setsid nohup bash up.sh $B > /root/up.log 2>&1 &); sleep 20; tail -n 3 /root/up.log
# and look again until it says UP_READY. Every step is done only where it is not done yet, so it may be run again at any time.
B=${1:-claude/vigilant-maxwell-frsy11}; RAW=https://raw.githubusercontent.com/solsolcol/encounters/$B/tools/gpu; T0=$(date +%s); say() { echo "$(( $(date +%s) - T0 ))s $*"; }
mkdir -p /root/jobs /root/done /root/u /workspace; cd /workspace; export PWV=${PWV:-1.62.1}
if ! grep -q BOX_READY /workspace/box.log 2>/dev/null || [ ! -x /workspace/node/bin/node ] || ! command -v ffmpeg > /dev/null; then curl -sSf -o box.sh "$RAW/box.sh" && bash box.sh > /workspace/box.log 2>&1; fi; grep -q BOX_READY /workspace/box.log || { say "THE BOX IS NOT READY"; tail -n 5 /workspace/box.log; exit 1; }; say "browser, node, ffmpeg, the live build's files"
[ -d /root/enc/.git ] || cp -r /workspace/enc /root/enc; cd /root/enc; git checkout -q -- . ; git sparse-checkout add src assets tools masters/v33.0 docs/inventory > /dev/null; { BR=$(git rev-parse --abbrev-ref HEAD); git fetch -q origin "+refs/heads/$BR:refs/remotes/origin/$BR" && git reset -q --hard "refs/remotes/origin/$BR"; }; say "the project: $(git log --oneline -1 | cut -c1-70)"
# what every job is given without asking (env.sh, one home for it: the queue reads it before each job)
ln -sfn /root/enc/tools/gpu/env.sh /root/env.sh; source /root/env.sh
[ -d node_modules/esbuild ] && [ -d node_modules/three ] && [ -f /root/npm.ok ] || { PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --ignore-scripts > /root/npm.log 2>&1 && touch /root/npm.ok; }; say "packages"
[ -d /root/dist ] || { cp -r /workspace/site /root/dist 2>/dev/null; }
[ -x /root/mp/bin/python ] || { python3 -m venv /root/mp && /root/mp/bin/pip install -q opencv-python-headless numpy scipy pillow > /root/mp.log 2>&1; }; say "python with opencv, numpy, scipy"
nvidia-smi --query-gpu=name,utilization.gpu,memory.used --format=csv,noheader
# as many lanes and pages as this machine's own cores carry (six lanes and 16 pages on 20 of them); a SECOND machine is set up with HELPER=1 and never builds a release: the first one's watcher alone does (R239, 24 Dec 2026: his leave for more machines, with more cores, for the older chapters)
C=$(grep -c "^processor" /proc/cpuinfo); LANES=${LANES:-$(( C * 3 / 10 ))}; [ "$LANES" -ge 6 ] || LANES=6; echo "export PAGES_MAX=$(( C * 8 / 10 ))" > /root/pages.sh; export PAGES_MAX=$(( C * 8 / 10 )); say "$C cores: $LANES lanes, $PAGES_MAX pages"
for l in $(seq 1 $LANES); do pgrep -f "queue.sh $l\$" > /dev/null || (setsid nohup bash /root/enc/tools/gpu/queue.sh $l > /dev/null 2>&1 &); done; [ -n "$HELPER" ] || (setsid nohup bash /root/enc/tools/gpu/watch.sh "$B" > /root/watch.err 2>&1 &); (mkdir -p /root/pool; cd /root/enc; ENC_DIST=/root/dist setsid nohup node tools/gpu/pool.mjs 4 > /root/pool/err.txt 2>&1 &); sleep 1; say "lanes working: $(pgrep -fc 'tools/gpu/queue.sh [0-9]*$')"; echo UP_READY
