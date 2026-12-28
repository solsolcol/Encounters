#!/bin/bash
# boards.sh <film> [<film> ...]: phone and desktop storyboards on GitHub's machines, with w/try.diff; the ask's name is said first
S=/tmp/claude-0/s/917798009212/scratchpad; cd /home/user/Encounters; A=(); for f in "$@"; do n=${f%%:*}; o=${f#*:}; [ "$o" = "$f" ] && o=""; for w in phone desk; do A+=("$n $w" "bash tools/films/board.sh e5c3 $n one=$w $o"); done; done
timeout 1700 python3 -I tools/farm/farm.py ask "${A[@]}" --patch $S/ag/dir3/w/try.diff --by DIR3 --on card2 --mins 25 --twice
