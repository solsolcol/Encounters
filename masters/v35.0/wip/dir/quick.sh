#!/bin/bash
# quick.sh <tag> <film>[,<film>] [more files...]: my own changed files alone (and any heavy ones named), sent by an address of my own; the last line is what the card is asked
S=/tmp/claude-0/s/917798009212/scratchpad; D=$S/ag/dir; cd $D/${TREE:-tree} || exit 1; T=$1; F=$2; shift 2
A=$(python3 -I tools/assemble.py --chapter e5c4 2>&1); echo "$A" | grep -q "^wrote\|as it was\|already" || { echo "NOT PUT TOGETHER:"; echo "$A" | head -6 | cut -c1-300; exit 1; }
(git diff --name-only; git ls-files -o --exclude-standard) | sort -u | grep "^masters/v3[12].0/parts/\|^masters/v32.0/assemble.py\|^src/films/\|^src/light/\|^src/people/\|^src/faces/\|^src/main.js\|^tools/films/\|^tools/filmcheck/" | while read f; do [ -f "$f" ] && echo "$f"; done > /tmp/q_$$; for f in "$@"; do echo "$f"; done >> /tmp/q_$$; tar cJf $D/w/q.txz -T /tmp/q_$$; rm -f /tmp/q_$$
U=$(ls $D/w/uq/q* 2>/dev/null | head -1); [ -n "$U" ] || { echo NO ADDRESS; exit 1; }; L=$(cat $U); rm $U; C=$(curl -sS -X PUT -H "Content-Type: ${CT:-application/octet-stream}" -H 'If-None-Match: *' --data-binary @$D/w/q.txz "$L" -w '%{http_code}' -o /tmp/q_out); echo "sent $C $(stat -c %s $D/w/q.txz) bytes, $(ls $D/w/uq | wc -l) addresses left"; [ "$C" = 200 ] || head -c 300 /tmp/q_out
echo "bash /root/dir/quick.sh $(echo "$L" | sed 's/?.*//; s/upload.higgsfield.ai/d2ol7oe51mr4n9.cloudfront.net/') $T $F"
