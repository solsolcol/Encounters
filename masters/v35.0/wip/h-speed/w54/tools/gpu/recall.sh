#!/bin/bash
# recall.sh · EVERY CHAPTER'S FILMS AND WHAT IS SEEN IN PLAY, PHONE AND DESKTOP, AS MANY RECORDERS AT ONCE AS ASKED (recany.mjs is the recorder; made for the BEFORE of the twenty-four older chapters, his R238 to R242, 24 Dec 2026)
#     source /root/env.sh; ENC_DIST=<a build> bash tools/gpu/recall.sh <out folder> all                    the twenty-four, newest first
#     source /root/env.sh; ENC_DIST=<a build> bash tools/gpu/recall.sh <out folder> e4c2 e4c1 e3c4:merit    whole chapters, or films by name (intro, the chapter's own, endA to endD, play)
#   PHONE=10 DESK=9: recorders of each screen at once (PHONES, DESKS: the same). THE CARD'S MEMORY RUNS OUT FIRST: an L40S (46 GB, 32 cores) carried nineteen pages and lost pictures' graphics at twenty-one; recany opens a page only where there is room, so a number too high costs a wait, not a film.
#   SHEETS=<folder>: each chapter's contact sheets there the moment the chapter is whole (recsheets.py).
#   While it runs: <out>/want holds the two numbers ("10 9") and may be written; <out>/phone.list and desk.list are what is left, the next one first; <out>/phone.list.halt (desk.list.halt): that screen's recorders go home after the film in hand; <out>/log/ has a file a recorder.
#   What is in <out> already is not made again: a run that was stopped (kill -- -<its process group>) goes on by the same command. It ends by itself, with a table of what did not finish.
#   Machine time, 24 Dec 2026, one L40S shared with other agents' jobs: 312 films (24 chapters, two screens, 4 h 33 min of film) and all of play in 72 minutes.
{      # (read whole before its first word is done: a new version laid over this file while it runs must not reach a run that is under way)
cd "$(dirname "$0")/../.."; O=$1; shift; [ -n "$O" ] && [ $# -gt 0 ] || { sed -n 2,4p tools/gpu/recall.sh; exit 1; }; mkdir -p "$O/log"; O=$(realpath "$O"); [ "$1" = all ] && set --; ls tools/gpu/recany.mjs > /dev/null || exit 1
for s in phone desk; do rm -rf "$O/$s.list.halt" "$O/$s.list.lock"; node tools/gpu/recany.mjs --left "$O" $s "$@" > "$O/$s.list" || exit 1; done; echo "${PHONES:-${PHONE:-10}} ${DESKS:-${DESK:-9}}" > "$O/want"; echo "left to film: $(tr '\n' ' ' < "$O/phone.list") | desktop: $(tr '\n' ' ' < "$O/desk.list")"
rm -f "$O/over"; [ -n "$SHEETS" ] && (nohup "${PY:-$([ -x /root/mp/bin/python ] && echo /root/mp/bin/python || echo python3)}" tools/gpu/recsheets.py "$O" "$SHEETS" $(cat "$O/phone.list" "$O/desk.list" | cut -d: -f1 | awk '!s[$0]++') --watch=$$ > "$O/log/sheets.txt" 2>&1 &)
declare -A P; n=0; alive() { local k o=; N=0; for k in ${P[$1]}; do kill -0 "$k" 2>/dev/null && { N=$((N+1)); o="$o $k"; }; done; P[$1]=$o; }; left() { grep -q . "$1" 2>/dev/null && [ ! -e "$1.halt" ]; }
while :; do read -r a b < "$O/want"; go=0; for q in "phone $a" "desk $b"; do set -- $q; L="$O/$1.list"; alive "$1"; go=$((go+N)); if left "$L"; then go=$((go+1)); if [ "$N" -lt "${2:-0}" ]; then n=$((n+1)); DESK=$([ "$1" = desk ] && echo 1) DOORS=${DOORS:-12} ROOM=${ROOM:-2100} nohup node tools/gpu/recany.mjs "$O" "@$L" > "$O/log/$n-$1.txt" 2>&1 & P[$1]="${P[$1]} $!"; sleep 0.5; fi; fi; done
  [ "$go" -eq 0 ] && break; sleep 1; done
touch "$O/over"; node tools/gpu/recany.mjs --table "$O"; exit 0; }
