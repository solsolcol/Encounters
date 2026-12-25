#!/bin/sh
# e5c5.sh [<work folder>] · THE FINALE'S FACE FILE, assets/faces-e5c5.json, WHOLE, FROM WHAT THE PROJECT KEEPS, AND HELD AGAINST THE ONE THE GAME SHIPS (24 Dec 2026).
# WHY IT IS HERE: the file passes through three hands, one after another, and no page said in which order. Made as the README had it (pack.mjs on data/e5c5-rows.json.gz) it comes out with the lips Chad refused (R187: "And the lips
# dont match and sync the voices": the rows kept are the voice network's, whose words' times the next step needs) and with nobody's performance in it (R196 to R200); and nothing would have said so.
#   1 the lips, from the words    tools/face/voice/lips.py    data/e5c5-rows.json.gz (every sound's own moment); how far each head's movements part its lips: data/e5c5-lipmarks.json (MARKS=1: measured again off the shipped heads, needed when a
#                                                             head is made again; it wants their landmarks, masters/v33.0/src/people/face-*; the new measures are left in the work folder, to be kept in data/)
#   2 the file                    engine/pack.mjs             notes/e5c5.txt, those lips, a real person's brows under each line (data/e5c5-beds.json.gz), the listeners' faces (data/life-rows.json.gz)
#   3 the performances            act/pack3.mjs               data/e5c5-acts.json.gz (one filmed person's unbroken stretch a line, said and heard, with the body of that moment) and data/e5c5-rows-held.json.gz (the lips held shut where they
#                                                             are): both act/act3.py's, which wants the recordings themselves (act/README-body.txt). Numbers only, from BEAT (Liu and others 2022, Apache-2.0), credited in the game
#   4 the bodies                act/pack4.mjs               data/e5c5-bodies.json.gz (the same stretch's chest, shoulders, hips and arms, their strokes kept: act/act4.py's) and act/answers.json (where a listener nods, chosen by what is said)
# A LINE SAID AGAIN: tools/face/voice/speak.py and rows.py for its words' times, into data/e5c5-rows.json.gz; its performance chosen again (act/); both kept in data/; then this.
#   sh masters/v34.0/faces/e5c5.sh               made in a folder of its own, and whether it is the game's to the last letter is said (a minute; nothing of the game is touched)
#   sh masters/v34.0/faces/e5c5.sh <folder>      the same with everything left there: <folder>/faces-e5c5.json goes into the game by a copy beside it and mv (a build's snapshots are hard links)
set -e; F=$(cd "$(dirname "$0")" && pwd); R=$(cd "$F/../../.." && pwd); P=${PY:-/home/user/mpenv/bin/python}
if [ -n "$1" ]; then mkdir -p "$1"; W=$(cd "$1" && pwd); else W=$(mktemp -d); trap 'rm -rf "$W"' EXIT; fi
for q in rows beds acts rows-held; do gzip -dc "$F/data/e5c5-$q.json.gz" > "$W/$q.json"; done; gzip -dc "$F/data/life-rows.json.gz" > "$W/life.json"; mkdir -p "$W/marks" "$W/lipmarks"; L=$F/data/e5c5-lipmarks.json
if [ -n "$MARKS" ]; then S=$R/masters/v33.0/src/people; for q in "cheryl p55cherylh lm3d.npy 0.81" "zavier p55zavh lm3d-tall.npy 0.87" "clerk p55clerk - 0.86"; do set -- $q; if [ $3 = - ]; then l=$F/rig/eyes/$1-lm.npy; else l=$S/face-$1/$3; fi; node "$F/measure/marks.mjs" "$R/assets/$2.glb" "$l" $4 "$W/marks/$1.json"; done
  "$P" - "$W" <<'PY'
import json, sys
W = sys.argv[1]; o = {}
for w in ('cheryl', 'zavier', 'clerk'): d = json.load(open(f'{W}/marks/{w}.json')); o[w] = {n: [d['move'][i][13][1], d['move'][i][14][1]] for i, n in enumerate(d['names'])}
open(W + '/e5c5-lipmarks.json', 'w').write('{\n' + ',\n'.join(json.dumps(w) + ': ' + json.dumps(o[w], separators=(',', ':')) for w in o) + '\n}\n')
PY
  L=$W/e5c5-lipmarks.json; cmp -s "$L" "$F/data/e5c5-lipmarks.json" && echo "the heads part their lips as they did" || echo "the heads part their lips otherwise than data/e5c5-lipmarks.json says: keep $L in its place"; fi
"$P" - "$L" "$W/lipmarks" <<'PY'
import json, sys                      # (lips.py reads two marks of a head's 478: the ones inside the upper and the lower lip, up and down)
for w, m in json.load(open(sys.argv[1])).items(): json.dump({'names': list(m), 'move': [[[0, 0, 0]] * 13 + [[0, a, 0], [0, b, 0]] for a, b in m.values()]}, open(f'{sys.argv[2]}/{w}.json', 'w'))
PY
LIPMARKS=$W/lipmarks "$P" "$R/tools/face/voice/lips.py" "$W/rows.json" "$W/lips.json"
BEDS=$W/beds.json LIFEROWS=$W/life.json node "$F/engine/pack.mjs" "$F/notes/e5c5.txt" "$W/lips.json" "$W/base.json"
node "$F/act/pack3.mjs" "$W/acts.json" "$W/rows-held.json" "$W/base.json" "$W/faces3.json"
gzip -dc "$F/data/e5c5-bodies.json.gz" > "$W/bodies.json"; node "$F/act/pack4.mjs" "$W/bodies.json" "$F/act/answers.json" "$W/faces3.json" "$W/faces-e5c5.json"
if cmp -s "$W/faces-e5c5.json" "$R/assets/faces-e5c5.json"; then echo "THE SAME as assets/faces-e5c5.json, to the last letter"; else echo "NOT the game's: $(wc -c < "$W/faces-e5c5.json") bytes made, $(wc -c < "$R/assets/faces-e5c5.json") in the game"; exit 1; fi
