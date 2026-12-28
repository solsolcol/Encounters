#!/bin/sh
# chapter.sh <key> [<work folder>] · A CHAPTER'S FACE FILE, assets/faces-<key>.json, WHOLE, FROM WHAT THE PROJECT KEEPS, AND HELD AGAINST THE ONE THE GAME SHIPS (24 Dec 2026; for the finale alone, as e5c5.sh, until v35.0).
# WHY IT IS HERE: the file passes through three hands, one after another, and no page said in which order. Made as the README had it (pack.mjs on data/e5c5-rows.json.gz) it comes out with the lips Chad refused (R187: "And the lips
# dont match and sync the voices": the rows kept are the voice network's, whose words' times the next step needs) and with nobody's performance in it (R196 to R200); and nothing would have said so.
# WHAT A CHAPTER GIVES, all by its key: chapters/<key>.json (whose faces: the letters their lines begin with, their near body, its landmarks), notes/<key>.txt (and <key>-between.txt), and in data/: <key>-rows.json.gz (needed), <key>-lipmarks.json (needed;
# MARKS=1 makes it), <key>-beds.json.gz, <key>-acts.json.gz and <key>-rows-held.json.gz (each said aloud where it is not there yet: a chapter's first file has no performance in it, and says so)
#   1 the lips, from the words    tools/face/voice/lips.py    data/<key>-rows.json.gz (every sound's own moment); how far each head's movements part its lips: data/<key>-lipmarks.json (MARKS=1: measured again off the shipped heads, needed when a
#                                                             head is made again; it wants their landmarks, chapters/<key>.json says where; the new measures are left in the work folder, to be kept in data/)
#   2 the file                    engine/pack.mjs             notes/<key>.txt, those lips, a real person's brows under each line (data/<key>-beds.json.gz), the listeners' faces (data/life-rows.json.gz)
#   3 the performances            act/pack3.mjs               data/<key>-acts.json.gz (one filmed person's unbroken stretch a line, said and heard, with the body of that moment) and data/<key>-rows-held.json.gz (the lips held shut where they
#                                                             are): both act/act3.py's, which wants the recordings themselves (act/README-body.txt). Numbers only, from BEAT (Liu and others 2022, Apache-2.0), credited in the game
# NEW RECORDINGS, from a folder of them to the game's own file in one command, lips and notes and all: newtakes.sh (28 Dec 2026)
# A LINE SAID AGAIN: tools/face/voice/speak.py and rows.py (both take @<key>, a chapter's every line) for its words' times, into data/<key>-rows.json.gz; its performance chosen again (act/); both kept in data/; then this.
#   sh masters/v34.0/faces/chapter.sh e5c5               made in a folder of its own, and whether it is the game's to the last letter is said (a minute; nothing of the game is touched)
#   sh masters/v34.0/faces/chapter.sh e5c5 <folder>      the same with everything left there: <folder>/faces-e5c5.json goes into the game by a copy beside it and mv (a build's snapshots are hard links)
set -e; F=$(cd "$(dirname "$0")" && pwd); R=$(cd "$F/../../.." && pwd); P=${PY:-/home/user/mpenv/bin/python}; K=${1:?whose faces: a chapter, e5c5}; C=$F/chapters/$K.json; [ -f "$C" ] || { echo "$K tells nobody's face yet: write masters/v34.0/faces/chapters/$K.json (e5c5.json is the pattern)"; exit 2; }
if [ -n "$2" ]; then mkdir -p "$2"; W=$(cd "$2" && pwd); else W=$(mktemp -d); trap 'rm -rf "$W"' EXIT; fi; has() { [ -f "$F/data/$K-$1.json.gz" ]; }
has rows || { echo "$K has no lines yet: data/$K-rows.json.gz (tools/face/voice/speak.py @$K, then rows.py <out> @$K, gzipped)"; exit 2; }
for q in rows beds acts rows-held; do if has $q; then gzip -dc "$F/data/$K-$q.json.gz" > "$W/$q.json"; else rm -f "$W/$q.json"; echo "no data/$K-$q.json.gz yet"; fi; done
# (25 Dec 2026) LINES CHANGED A LITTLE SINCE THE BIG FILES WERE KEPT (a take cut, a word said again): data/<key>-since.json.gz, made by since.py, laid over them line by line
if has since; then gzip -dc "$F/data/$K-since.json.gz" > "$W/since.json"; "$P" -c 'import json, os, sys
W = sys.argv[1]; S = json.load(open(W + "/since.json"))
for n, L in S.items():
    f = W + "/" + n + ".json"
    if os.path.exists(f): J = json.load(open(f)); J.update(L); json.dump(J, open(f, "w"))
print("changed since:", " ".join(sorted({k for L in S.values() for k in L})))' "$W"; fi
gzip -dc "$F/data/life-rows.json.gz" > "$W/life.json"; mkdir -p "$W/marks" "$W/lipmarks"; L=$F/data/$K-lipmarks.json
if [ -n "$MARKS" ]; then "$P" -c 'import json, sys
for w, h in json.load(open(sys.argv[1]))["heads"].items(): print(w, h["glb"], h["marks"], h["mouth"])' "$C" > "$W/heads.txt"; while read -r w g l m; do node "$F/measure/marks.mjs" "$R/assets/$g.glb" "$R/$l" "$m" "$W/marks/$w.json" < /dev/null; done < "$W/heads.txt"
  "$P" - "$W" "$C" "$K" <<'PY'
import json, sys
W = sys.argv[1]; o = {}
for w in json.load(open(sys.argv[2]))['heads']: d = json.load(open(f'{W}/marks/{w}.json')); o[w] = {n: [d['move'][i][13][1], d['move'][i][14][1]] for i, n in enumerate(d['names'])}
open(f'{W}/{sys.argv[3]}-lipmarks.json', 'w').write('{\n' + ',\n'.join(json.dumps(w) + ': ' + json.dumps(o[w], separators=(',', ':')) for w in o) + '\n}\n')
PY
  L=$W/$K-lipmarks.json; cmp -s "$L" "$F/data/$K-lipmarks.json" && echo "the heads part their lips as they did" || echo "the heads part their lips otherwise than data/$K-lipmarks.json says: keep $L in its place"; fi
[ -f "$L" ] || { echo "$K's heads were never measured: MARKS=1 sh masters/v34.0/faces/chapter.sh $K <folder>, and keep its $K-lipmarks.json in data/"; exit 2; }
"$P" - "$L" "$W/lipmarks" "$C" <<'PY'
import json, sys                      # (lips.py reads two marks of a head's 478: the ones inside the upper and the lower lip, up and down; and who.json: whose head a line is said by, by its first two letters)
for w, m in json.load(open(sys.argv[1])).items(): json.dump({'names': list(m), 'move': [[[0, 0, 0]] * 13 + [[0, a, 0], [0, b, 0]] for a, b in m.values()]}, open(f'{sys.argv[2]}/{w}.json', 'w'))
json.dump({h['lines']: w for w, h in json.load(open(sys.argv[3]))['heads'].items()}, open(f'{sys.argv[2]}/who.json', 'w'))
PY
LIPMARKS=$W/lipmarks "$P" "$R/tools/face/voice/lips.py" "$W/rows.json" "$W/lips.json"; B=; [ -f "$W/beds.json" ] && B=$W/beds.json
# (28 Dec 2026, R300: a chapter's talk written again whole) ITS NEW LINES' NOTES ARE WRITTEN WITH THE TALK, BEFORE A WORD OF IT IS SAID: a line of "talk" (chapters/<key>.json) that nobody has recorded yet is named and left out, and nothing else ever is
N=$F/notes/$K.txt; "$P" -I - "$C" "$R" "$N" "$W/rows.json" "$W/$K.txt" <<'PY'
import json, os, re, sys
C, R, N, ROWS, OUT = sys.argv[1:]; t = json.load(open(C)).get('talk'); t = os.path.join(R, t) if t else ''
if t and os.path.exists(t):
    new = {l['key'] for s in json.load(open(t, encoding='utf-8')) for l in s['lines'] if l.get('key') and l.get('today') is False} - set(json.load(open(ROWS))); s = open(N, encoding='utf-8').read(); P = re.split(r'(?m)^(?=# \w+ \|)', s); late = [m.group(1) for p in P for m in [re.match(r'# (\w+) \|', p)] if m and m.group(1) in new]
    if late: open(OUT, 'w', encoding='utf-8').write(''.join(p for p in P if not (re.match(r'# (\w+) \|', p) and re.match(r'# (\w+) \|', p).group(1) in new))); print(len(late), 'lines of the new talk not recorded yet:', ' '.join(late))
PY
if [ -f "$W/$K.txt" ]; then N=$W/$K.txt; [ ! -f "$F/notes/$K-between.txt" ] || cp "$F/notes/$K-between.txt" "$W/$K-between.txt"; fi
BEDS=$B LIFEROWS=$W/life.json node "$F/engine/pack.mjs" "$N" "$W/lips.json" "$W/base.json"
if [ -f "$W/acts.json" ]; then [ -f "$W/rows-held.json" ] || echo '{}' > "$W/rows-held.json"; node "$F/act/pack3.mjs" "$W/acts.json" "$W/rows-held.json" "$W/base.json" "$W/faces-$K.json"; else cp "$W/base.json" "$W/faces-$K.json"; echo "NOBODY'S PERFORMANCE IS IN IT YET (act/README.md)"; fi
if [ ! -f "$R/assets/faces-$K.json" ]; then echo "the game has no assets/faces-$K.json yet: $(wc -c < "$W/faces-$K.json") bytes made"; elif cmp -s "$W/faces-$K.json" "$R/assets/faces-$K.json"; then echo "THE SAME as assets/faces-$K.json, to the last letter"; else echo "NOT the game's: $(wc -c < "$W/faces-$K.json") bytes made, $(wc -c < "$R/assets/faces-$K.json") in the game"; exit 1; fi
