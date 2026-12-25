#!/bin/bash
# heads.sh <who>|all [<work folder>] · THE NINE OF EPISODE 5 CHAPTER 4, EACH WITH A HEAD THAT CAN MOVE, AND AT REST EXACTLY THE PERSON AS DELIVERED (24 Dec 2026; R200: nobody is rebuilt).
#   One command a person, from the full body the game already has to the finished head with the finale's 73 movements, its teeth, its tongue and its check: about seven minutes; `all` makes the nine side by side.
#   Out: <work>/heads/<file>f.glb (never written into assets/ by this script) and <work>/<who>.txt, the check's own words. Again after a stop: a finished first half is not made twice (delete <work>/<who> to make it anew).
#   Needs the faces' tools: `. /root/faceenv/on.sh` on a rented machine (tools/gpu/faceenv.sh lays them), or FACE_PY, PY and FACE_ND as tools/face/newface.sh and rig/newhead.sh name them, and FACERIG_ICT, the shared face's folder (ict.npz; /workspace/fcast/rigdata/ict there).
#   who: | the full body, assets/<file>.glb | man or woman | how deep the skin folds (0.65 a young woman, 1.15 an old man) | an eye more forward (+) or less (-) in mm, where the check found it flat or deep from the side | the nostrils painted dark
set -e; ROOT=$(cd "$(dirname "$0")/../../.." && pwd); W=${2:-${TMPDIR:-/tmp}/heads54}; W=$(mkdir -p "$W/heads" && cd "$W" && pwd)
row() { case $1 in ryan) echo p54ryanh man 0.9 0 0;; lily) echo p53lilyh woman 1.0 0 0;; rose) echo p54roseh woman 1.1 1.1 0;; benny) echo p54bennyh man 1.15 -1.0 0;; jason) echo p54jasonh man 0.9 0 0;; meiling) echo p54meilingh woman 0.65 0 0;; desmond) echo p53desmondh man 0.9 1.6 1;; mala) echo p4malah woman 0.8 0 0;; ravi) echo p4ravih man 0.9 -1.5 0;; *) echo "nobody called $1" >&2; exit 1;; esac; }
if [ "$1" = all ]; then for p in ryan lily rose benny jason meiling desmond mala ravi; do bash "$0" $p "$W" > "$W/$p.log" 2>&1 & done; wait; grep -h "limits held" "$W"/*.txt; exit 0; fi
set -- $1 $(row $1); who=$1; f=$2; t=$(date +%s); ND=${FACE_ND:-/home/user/deps}; export FACE_ND="$W/nd-$who"; mkdir -p "$FACE_ND"; ln -sfn "$(readlink -f "$ND/node_modules")" "$FACE_ND/node_modules"
[ "$5" = 0 ] || export MOREFWD=$5; [ "$6" = 0 ] || export NOSTRILS=1; export LOWGUM=1 LOWARCH=0.82 LIFT=-0.0006      # (the lower teeth as wide as a real mouth's: LOWARCH's own words in rig/teeth.py)
[ -f "$W/$who/${f}h.glb" ] || sh "$ROOT/tools/face/newface.sh" $f "$ROOT/assets/$f.glb" --$3 --as-delivered --work "$W/$who" || true      # (its check refuses a face for what is the person's own: read, told, never painted over)
[ -f "$W/$who/${f}h.glb" ] || { echo "$who: no head was made"; exit 1; }
D="$W/$who/second"; mkdir -p "$D/dump" "$D/eyes" "$D/out"; ln -sfn "$(readlink -f "${FACERIG_ICT:-/workspace/fcast/rigdata/ict}")" "$D/ict"
FACERIG_DATA="$D" sh "$ROOT/masters/v34.0/faces/rig/newhead.sh" n$who "$W/$who" "$W/heads/${f}f.glb" $4 || true
[ -f "$W/heads/${f}f.glb" ] || { echo "$who: the second half made nothing"; exit 1; }
(. "$W/$who/settings.sh"; SC=$SC ENC_DEPS="$ND" node "$ROOT/tools/face/under.mjs" "$ROOT/assets/${f%h}.glb" "$W/heads/${f}f.glb")      # (which triangles of the lighter body lie under this face: past arm's length the chapter draws the one on the other)
C="$W/heads/${f}f.glb"; [ ! -f "$D/out/n$who-bare.glb" ] || C="$D/out/n$who-bare.glb"      # (glasses are set aside for the check: it reads eyes)
sh "$ROOT/tools/face/facecheck" "$C" --no-pass > "$W/$who.txt" 2>&1 || true; grep "limits held" "$W/$who.txt"; echo "$who: $W/heads/${f}f.glb, $(( $(date +%s) - t )) s"
