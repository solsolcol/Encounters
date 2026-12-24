#!/bin/bash
# up.sh [branch] · THE RENTED MACHINE FROM NOTHING TO ITS WORKING LANES, by one command (R226, 24 Dec 2026: nothing of this is worked out twice). UNDER A MINUTE from the archive the last build left in /workspace/up (pack.sh; /workspace outlives the machine, the rest does not): the system's packages, the tools, the project, the driver's compiled programs, unpacked side by
# side while the live build comes from the site itself (live.py, eight seconds), each tried before it is believed; then only what is newer is fetched, and the project's great pack comes in behind the work. Where the archive is missing, cut short, or was laid on another kind of machine, the old way does it all from the network (15 minutes): OLDWAY=1 asks for that. UPROOT=/root/try-up: unpacked and tried there, nothing of the machine's own touched, no lane begun.
# Rent it first (docs/WORKFLOW.md section 4): an L40S. A second, only at his word (R216, R239), with HELPER=1 before `bash up.sh`. Then, through gpu_rental_exec:
#   cd /workspace; B=<this branch>; curl -sSf -o up.sh https://raw.githubusercontent.com/solsolcol/encounters/$B/tools/gpu/up.sh && (setsid nohup bash up.sh $B > /root/up.log 2>&1 &); sleep 20; tail -n 3 /root/up.log
# and look again until it says UP_READY. Every step is done only where it is not done yet, so it may be run again at any time.
B=${1:-claude/vigilant-maxwell-frsy11}; RAW=https://raw.githubusercontent.com/solsolcol/encounters/$B/tools/gpu; T0=$(date +%s); say() { echo "$(( $(date +%s) - T0 ))s $*"; }
U=${UPDIR:-/workspace/up}; R=${UPROOT:-}; v() { sed -n "s/^$1 //p" $U/ready.txt 2>/dev/null; }; mkdir -p /root/jobs /root/done /root/u /workspace; cd /workspace; export PWV=${PWV:-1.62.1}
quick() {
  [ -s $U/ready.txt ] || { say "no archive in $U"; return 1; }; local k f n P=""; for k in sys kit nv tree git; do read -r f n <<< "$(v $k)"; [ -n "$f" ] && [ "$(stat -c %s "$U/$f" 2>/dev/null)" = "$n" ] || { say "the archive is not whole: $k"; return 1; }; done
  [ -s /root/base.txt ] || [ -n "$R" ] || dpkg-query -W -f '${Package}:${Architecture}=${Version}\n' | sort > /root/base.txt; [ -n "$R" ] || [ "$(sort /root/base.txt | sha1sum | cut -c1-12)" = "$(v base)" ] || { say "this machine began with other packages than the archive's"; return 1; }
  mkdir -p "$R/root/nv"; lay() { read -r f n <<< "$(v $1)"; tar xpf "$U/$f" -C "$2" 2> /tmp/up-$1.err || { say "$1 did not unpack: $(tail -n 1 /tmp/up-$1.err | cut -c1-120)"; return 1; }; say "$1: $(( n / 1048576 )) MB"; }
  live() { local d; d=$(mktemp -d); for f in live.py list.txt; do curl -sSf -o "$d/$f" "$RAW/$f" || return 1; done; python3 -I "$d/live.py" "$R/root/dist"; }
  lay sys "$R/" & P="$P $!"; lay kit "$R/root" & P="$P $!"; lay nv "$R/root/nv" & P="$P $!"; lay tree "$R/root" & P="$P $!"; { [ -n "$LIVEPY" ] && python3 -I "$LIVEPY" "$R/root/dist" || live; } & P="$P $!"; for k in $P; do wait $k || return 1; done; [ -n "$R" ] || ldconfig; say "all of it laid"
  python3 -I - "$R/root" <<'P' || return 1
# the project's files that are the build's own: one file on the disk under both names, its second put back so that git need not read it
import os, sys
R = sys.argv[1]; n = m = 0
for l in open(R + '/links.tsv'):
    if '\t' not in l: continue
    a, b, t = l.rstrip('\n').split('\t'); a = R + '/dist/' + a; b = R + '/' + b
    if not os.path.exists(a): m += 1; continue
    os.makedirs(os.path.dirname(b), exist_ok=True); os.path.lexists(b) and os.remove(b); os.link(a, b); os.utime(b, ns=(int(t), int(t))); n += 1
print(n, 'of its files are the live build\'s,', m, 'to be fetched')
P
  C="$R/root/pw/$(v chrome)"; echo "$C" > "$R/root/chrome.path"; touch "$R/root/npm.ok"; "$R/root/node/bin/node" -v > /dev/null && "$C" --version > /dev/null && ffmpeg -version > /dev/null 2>&1 && "$R/root/mp/bin/python" -c 'import cv2, numpy, scipy' && git -C "$R/root/enc" log -1 --format=%h > /dev/null || { say "something of it does not run here"; return 1; }; say "unpacked and tried: build $(v build), the project at $(v head)"; }
if [ -n "$R" ] || { [ -z "$OLDWAY" ] && [ ! -d /root/enc/.git ]; }; then quick || { [ -n "$R" ] && exit 1; say "THE OLD WAY, from the network"; rm -rf /root/enc /root/dist /root/mp /root/node /root/pw /root/nv /root/chrome.path /root/npm.ok; }; fi
# (the project brought level with the branch: what the newer files hold is asked for in one request, never one a file)
level() { local BR F; BR=$(git rev-parse --abbrev-ref HEAD); F=refs/remotes/origin/$BR; git fetch -q origin "+refs/heads/$BR:$F" || return 1; git diff --raw --no-abbrev --no-renames HEAD "$F" | awk '$4 !~ /^0+$/ {print $4}' | sort -u | git -c fetch.negotiationAlgorithm=noop fetch -q origin --no-tags --no-write-fetch-head --recurse-submodules=no --filter=blob:none --stdin 2> /dev/null; git reset -q --hard "$F"; }
great() { read -r f n <<< "$(v git)"; local d="$R/root/enc/.git/objects/pack"; mkdir -p "$d.part" && tar xpf "$U/$f" -C "$d.part" && mv "$d.part"/*.idx "$d.part"/*.promisor "$d.part"/*.rev "$d/" 2>/dev/null; mv "$d.part"/*.pack "$d/" && rmdir "$d.part"; }
if [ -n "$R" ]; then cd "$R/root/enc" && git checkout -q -- . && level && say "the project: $(git log --oneline -1 | cut -c1-70)"; git status --short | head -5; say TRY_READY; great; say "its great pack: $(git count-objects -vH | grep size-pack)"; exit 0; fi
if [ -x /root/node/bin/node ]; then :; elif ! grep -q BOX_READY /workspace/box.log 2>/dev/null || [ ! -x /workspace/node/bin/node ] || ! command -v ffmpeg > /dev/null; then curl -sSf -o box.sh "$RAW/box.sh" && bash box.sh > /workspace/box.log 2>&1; fi; [ -x /root/node/bin/node ] || grep -q BOX_READY /workspace/box.log || { say "THE BOX IS NOT READY"; tail -n 5 /workspace/box.log; exit 1; }; say "browser, node, ffmpeg, the live build's files"
[ -d /root/enc/.git ] || cp -r /workspace/enc /root/enc; cd /root/enc; git checkout -q -- . ; git sparse-checkout list 2>/dev/null | grep -qx docs/inventory || git sparse-checkout add src assets tools masters/v33.0 docs/inventory > /dev/null; level; say "the project: $(git log --oneline -1 | cut -c1-70)"
# what every job is given without asking (env.sh, one home for it: the queue reads it before each job)
ln -sfn /root/enc/tools/gpu/env.sh /root/env.sh; source /root/env.sh
[ -d node_modules/esbuild ] && [ -d node_modules/three ] && [ -f /root/npm.ok ] && { [ ! -x /root/node/bin/node ] || [ "$(sha1sum < package-lock.json | cut -c1-12)" = "$(v lock)" ]; } || { PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --ignore-scripts > /root/npm.log 2>&1 && touch /root/npm.ok; }; say "packages"
python3 -I tools/gpu/live.py /root/dist; say "the live build"
[ -x /root/mp/bin/python ] || { python3 -m venv /root/mp && /root/mp/bin/pip install -q opencv-python-headless numpy scipy pillow > /root/mp.log 2>&1; }; say "python with opencv, numpy, scipy"
nvidia-smi --query-gpu=name,utilization.gpu,memory.used --format=csv,noheader
# as many lanes and pages as this machine's own cores carry (six lanes and 16 pages on 20 of them); a SECOND machine is set up with HELPER=1 and never builds a release: the first one's watcher alone does (R239, 24 Dec 2026: his leave for more machines, with more cores, for the older chapters)
C=$(grep -c "^processor" /proc/cpuinfo); LANES=${LANES:-$(( C * 3 / 10 ))}; [ "$LANES" -ge 6 ] || LANES=6; echo "export PAGES_MAX=$(( C * 8 / 10 ))" > /root/pages.sh; export PAGES_MAX=$(( C * 8 / 10 )); say "$C cores: $LANES lanes, $PAGES_MAX pages"
for l in $(seq 1 $LANES); do pgrep -f "queue.sh $l\$" > /dev/null || (setsid nohup bash /root/enc/tools/gpu/queue.sh $l > /dev/null 2>&1 &); done; [ -n "$HELPER" ] || (setsid nohup bash /root/enc/tools/gpu/watch.sh "$B" > /root/watch.err 2>&1 &); (mkdir -p /root/pool; cd /root/enc; ENC_DIST=/root/dist setsid nohup node tools/gpu/pool.mjs 4 > /root/pool/err.txt 2>&1 &); sleep 1; [ -d /root/node ] && [ -s $U/ready.txt ] && [ -z "$(find /root/enc/.git/objects/pack -name '*.pack' -size +200M)" ] && (setsid nohup nice -n 10 bash -c "$(declare -f v great); U=$U; R=; great" > /root/great.log 2>&1 &); say "lanes working: $(pgrep -fc 'tools/gpu/queue.sh [0-9]*$')"; echo UP_READY
