#!/bin/sh
# fetchv.sh <key> "<log>" <session>:<generation>:<signature> ...   a line's takes into voices/raw/<key>_a.mp3, _b, _c
# (EXP: the links' own Expires, when a later run gives another; OUT: another folder, for a preview that is no game take) (the content link built here from the run's own ids, used once, never written to a file); its line into voices/spend.log
set -e
D=$(dirname "$0"); N=$1; L=$2; shift 2; i=0
for t in "$@"; do
  c=$(echo abcdef | cut -c$((i+1))); s=${t%%:*}; r=${t#*:}; g=${r%%:*}; sig=${r#*:}
  curl -sS --fail -o "${OUT:-$D/raw}/${N}_$c.mp3" "https://elevenlabsusercontent.com/database/workspace/8d5d91196ec74da7bfb6847c168f20bc/content_generation/$s/$g/content.mp3?Expires=${EXP:-1796396400}&KeyName=assets-cdn-key-1&Signature=$sig"
  i=$((i+1))
done
echo "$(date -u +%FT%TZ) $N $L" >> "$D/spend.log"; ls "${OUT:-$D/raw}"/${N}_* | wc -l
