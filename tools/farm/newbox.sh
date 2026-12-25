#!/bin/bash
# newbox.sh <commit> [keep] · A SECOND RENTED MACHINE MADE THE FARM'S, by one command, about two minutes (25 Dec 2026, after one had gone with everything on it: "runtime_failed", 07:43:42). First tools/gpu/speed.py (under 700 it is given back), then tools/gpu/up.sh with HELPER=1 until it says UP_READY, then this, detached:
#   curl -sSf -o /root/newbox.sh https://raw.githubusercontent.com/solsolcol/encounters/<commit>/tools/farm/newbox.sh && (setsid nohup bash /root/newbox.sh <commit> > /root/newbox.log 2>&1 &)
# It lays: the farm's program and its base tree; the lanes' folders and the faces' tools as they were last kept (/workspace/hf/roots.txt: where to unpack, then the addresses of one tar.zst's parts, a line each; /workspace outlives the machine); and begins the feed, which knows every ask made before this minute as done or lost: what is still wanted is asked again.
# Then, at home: `farm.py card2 on <session>`, and one line in the shared log.
# `newbox.sh keep <folder of /root> ...` packs those folders (nothing of a tree, a build or a film) into /workspace/hf/keep.tar.zst, which the next machine lays after the others.
export FARM_CARD=${FARM_CARD:-card}      # (FARM_CARD=card1 bash newbox.sh <commit>: the farm on the FIRST machine, the one whose watcher makes the builds: up.sh without HELPER)
C=$1; U=https://github.com/solsolcol/encounters; B=claude/vigilant-maxwell-frsy11; mkdir -p /root/hf /root/farm /workspace/hf; say() { echo "$(date -u +%H:%M:%S) $*"; }; command -v zstd > /dev/null || { apt-get update -qq; apt-get install -y -qq zstd; } > /root/hf/apt.log 2>&1
if [ "$C" = keep ]; then shift; cd /root && tar cf - --exclude=node_modules --exclude=.git --exclude=dist --exclude='*.mp4' --exclude='*.webm' --exclude=assets "$@" | zstd -q -3 -T4 -o /workspace/hf/keep.part -f && mv /workspace/hf/keep.part /workspace/hf/keep.tar.zst && say "kept: $(stat -c %s /workspace/hf/keep.tar.zst) bytes, $*"; exit; fi
lay() { local n=0 to rest; while read -r to rest; do case "$to" in \#*|"") continue;; esac; n=$((n + 1)); ( cd /root/hf; i=0; P=""; for u in $rest; do curl -sSf --retry 3 -o b$n.$i "$u" & P="$P b$n.$i"; i=$((i + 1)); done; wait; cat $P | zstd -dc | tar xf - -C "$to" --skip-old-files 2> tar$n.err; say "folders $n laid $(tail -n 1 tar$n.err | cut -c1-120)"; rm -f $P ) & done < <(cat /workspace/hf/roots.txt 2> /dev/null); wait
  for k in /workspace/hf/keep-*.tar.zst; do [ -s "$k" ] && zstd -dc "$k" | tar xf - -C / && say "and what was kept last: $k"; done; for k in /workspace/hf/keep-*.tar; do [ -s "$k" ] && tar xf "$k" -C / && say "and $k"; done; [ -s /workspace/hf/keep.tar.zst ] && zstd -dc /workspace/hf/keep.tar.zst | tar xf - -C /root; [ -d /root/e5m/tree/.git ] && cp -aln /root/enc/.git/objects/. /root/e5m/tree/.git/objects/ 2> /dev/null; [ -f /workspace/fcast/faceenv.sh ] && bash /workspace/fcast/faceenv.sh > /root/hf/faceenv.log 2>&1 && say "$(tail -n 1 /root/hf/faceenv.log | cut -c1-120)"; }
lay & L=$!
cd /root/farm; curl -sSf -o card.py https://raw.githubusercontent.com/solsolcol/encounters/$C/tools/farm/card.py || exit 1; echo 60 > lanes; echo 99 > browsers; echo 18 > /root/seats
printf '#!/bin/bash\nexport FARM_CARD=%s\n' "$FARM_CARD" > newcard.sh; cat >> newcard.sh <<'E'
# newcard.sh <commit> : the machine's program as that commit has it, and its feed begun again (what runs goes on)
cd /root/farm; curl -sSf -o card.new.py "https://raw.githubusercontent.com/solsolcol/encounters/$1/tools/farm/card.py" && python3 -I -c "import ast; ast.parse(open('/root/farm/card.new.py').read())" || exit 1
cp card.py card.before.py; mv card.new.py card.py; kill "$(cat feed.pid)"; sleep 1
bash -c '. /root/env.sh; setsid nohup python3 -I /root/farm/card.py feed > /root/farm/feed.err 2>&1 &'; sleep 5; echo "feed $(cat feed.pid)"; tail -n 3 feed.err; cat state
E
. /root/env.sh; python3 -I - <<'P' && say "the farm's base tree, and every ask made before now known"
import importlib.util as i, json, os, pathlib, subprocess
K = 'tools/farm/' + os.environ['FARM_CARD'] + '/'
s = i.spec_from_file_location('card', '/root/farm/card.py'); m = i.module_from_spec(s); s.loader.exec_module(m); m.base(); F = pathlib.Path('/root/farm')
g = lambda *a: subprocess.run(['git', *a], cwd='/root/farm/base', capture_output=True, text=True).stdout
g('fetch', '-q', '--depth', '1', '--filter=blob:none', 'https://github.com/solsolcol/encounters', 'claude/vigilant-maxwell-frsy11')
for f in g('ls-tree', '--name-only', 'FETCH_HEAD', K).split():
    if f.endswith('.json'): d = F / 'asks' / pathlib.Path(f).stem; d.mkdir(parents=True, exist_ok=True); (d / 'ask.json').write_text(json.dumps(dict(json.loads(g('show', 'FETCH_HEAD:' + f)), take=[])))
P
wait $L; setsid nohup python3 -I /root/farm/card.py feed > /root/farm/feed.err 2>&1 & sleep 8; say "feed $(cat /root/farm/feed.pid): $(tail -n 1 /root/farm/feed.err)"; say NEWBOX_READY
