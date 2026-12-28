#!/bin/bash
# ask.sh <tag> <films> [board words]: my own files alone (as they are now) sent with a job to the card, laid over my copy there, built, the storyboard made and sent home. The link is the last line of its words: ask.sh link <tag>
S=/tmp/claude-0/s/917798009212/scratchpad; T=$1; F=$2; shift 2; W=$S/ag/dir/w/send; rm -rf $W; mkdir -p $W; cd $S/ag/dir/tree
A=$(python3 -I tools/assemble.py --chapter e5c4 2>&1); echo "$A" | grep -q "^wrote\|as it was\|already" || { echo "THE CHAPTER IS NOT PUT TOGETHER, nothing is asked:"; echo "$A" | head -6 | cut -c1-300; exit 1; }
(git diff --name-only; git ls-files -o --exclude-standard) | sort -u | grep "^masters/v32.0/parts/\|^src/films/\|^tools/films/" | while read f; do [ -f "$f" ] && cp "$f" "$W/$(echo $f | tr '/' '=')"; done
ls $W | tr '\n' ' '; cd /home/user/Encounters; L=$(ls $W/* | tr '\n' ',' | sed 's/,$//')
timeout 280 python3 -I tools/farm/farm.py ask "board $T" "KEYS=1 bash /root/dir/go2.sh $T $F $*" --with "$L" --want browser --by DIR --on ${ON:-card1} --mins 25 --keep --no-wait 2>&1 | tail -n 2 | cut -c1-260
