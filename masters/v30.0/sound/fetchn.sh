#!/bin/sh
# fetchn.sh <name> "<log line>" <session>:<generation>:<signature> ...   the takes of one run into raw/<name>_a.mp3, _b, ...
# (each content link built here from the run's own ids and used once; never written to a file; EXP: the links' own Expires, when a later run gives another)
set -e
D=$(dirname "$0"); N=$1; L=$2; shift 2; i=0
for t in "$@"; do
  c=$(echo abcd | cut -c$((i+1))); s=${t%%:*}; r=${t#*:}; g=${r%%:*}; sig=${r#*:}
  curl -sS --fail -o "$D/raw/${N}_$c.mp3" "https://elevenlabsusercontent.com/database/workspace/8d5d91196ec74da7bfb6847c168f20bc/content_generation/$s/$g/content.mp3?Expires=${EXP:-1796396400}&KeyName=assets-cdn-key-1&Signature=$sig"
  i=$((i+1))
done
echo "$(date -u +%FT%TZ) $N $L" >> "$D/spend.log"; ls -la "$D"/raw/${N}_*.mp3 | awk '{print $5, $9}'
