#!/bin/sh
# newtakes.sh <chapter> <folder of recordings> · NEW LINES INTO MOVING FACES, ONE COMMAND (28 Dec 2026, for the talk written again whole: Chad's R300)
#     sh masters/v34.0/faces/newtakes.sh e5c4 /path/to/takes          every <line>.mp3|.wav|.ogg|.m4a in it, named by its line's key (ry54i2.mp3); a line named again is made again
#     sh masters/v34.0/faces/newtakes.sh e5c4 ry54i2=/path/to/a.wav   one line, its recording said outright (as many as one likes)
# WHOSE FACE: the key's first two letters, as chapters/<chapter>.json has them. A line of somebody whose face is not in there (a voice nobody sees) is named and left alone. Somebody who is seen speaking from now on (Master
#   Zavier in an older chapter) needs his row there first: chapters/e5c5.json's own, his head's file and its landmarks; then MARKS=1 once, chapter.sh says how.
# THE WORDS: the chapter's new talk ("talk" in chapters/<chapter>.json: masters/<version>/script/talk2.json), else src/voicelines.js. A word in neither list of sounds is named: write it in tools/face/voice/words.txt and run this again.
# WHAT THEY FEEL: notes/<chapter>.txt. A line with no note there gets one from the one feeling its script gives it (the table below; Master Zavier a step quieter: R184), written at the end of the notes, to be made better by hand;
#   run again it stands. A feeling the table has not is named, never guessed.
# BEFORE OR AFTER the recordings are the game's own (masters/<version>/voices/install.py): either. Best after, on the files the game plays: `newtakes.sh e5c4 @` is every line of the new talk whose recording is in the game and whose face is not made yet.
# WHAT COMES OUT, kept in the project: data/<chapter>-rows.json.gz (every sound's own moment), notes/<chapter>.txt, assets/faces-<chapter>.json (by a copy beside it and mv). Then a build. About two seconds a line, no graphics card, nothing downloaded.
set -e; F=$(cd "$(dirname "$0")" && pwd); R=$(cd "$F/../../.." && pwd); P=${PY:-/home/user/mpenv/bin/python}; K=${1:?whose lines: a chapter, e5c4}; shift; [ -n "$1" ] || { echo "which recordings: a folder, or <line>=<file>"; exit 2; }
C=$F/chapters/$K.json; D=$F/data/$K-rows.json.gz; [ -f "$C" ] || { echo "$K tells nobody's face yet: chapters/$K.json"; exit 2; }; W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
if [ -f "$D" ]; then gzip -dc "$D" > "$W/rows.json"; else echo '{}' > "$W/rows.json"; fi
"$P" -I - "$C" "$F/notes/$K.txt" "$R" "$W" "$@" <<'PY'
import glob, json, os, re, sys
C, NOTES, R, W, *A = sys.argv[1:]; ch = json.load(open(C)); LET = {h['lines']: w for w, h in ch['heads'].items()}; T = {}
if ch.get('talk'):
    for s in json.load(open(os.path.join(R, ch['talk']), encoding='utf-8')):
        for l in s['lines']:
            if l.get('key'): T[l['key']] = l
take = {}
for a in A:
    if os.path.isdir(a):
        for f in sorted(glob.glob(a + '/*')):
            k, e = os.path.splitext(os.path.basename(f))
            if e.lower() in ('.mp3', '.wav', '.ogg', '.m4a', '.flac') and re.fullmatch(r'[a-z]{2}\w+', k): take[k] = f
    elif a == '@':
        done = set(json.load(open(W + '/rows.json')))
        for k in T:
            f = next((q for q in (f'{R}/assets/audio-opus/{k}.ogg', f'{R}/assets/audio/{k}.mp3') if os.path.exists(q)), None)
            if f and k not in done: take[k] = f
    elif '=' in a: k, f = a.split('=', 1); assert os.path.isfile(f), f + ': no such file'; take[k] = f
    else: sys.exit(a + ': neither a folder, nor @, nor <line>=<file>')
seen = {k: f for k, f in take.items() if k[:2] in LET}; no = [k for k in take if k not in seen]
if no: print('nobody whose face is in this chapter says:', ' '.join(no))
if not seen: sys.exit('no line of a face among them')
FEEL = {'polite': 'polite, a little', 'uneasy': 'uneasy, a little', 'concerned': 'concerned, a little', 'worried': 'concerned, clearly', 'urgent': 'concerned, clearly', 'pleading': 'concerned, clearly', 'upset': 'hurt, a little', 'pained': 'hurt, a little', 'crying': 'near tears, a little', 'relieved': 'relieved, a little',
 'tired': 'tired, a little', 'sleepy': 'tired, a little', 'exhausted': 'tired, clearly', 'winded': 'tired, a little', 'defeated': 'tired, a little; ashamed, a trace', 'dazed': 'puzzled, a trace; tired, a trace', 'frightened': 'frightened, clearly', 'scared': 'frightened, clearly', 'shaken': 'frightened, a little', 'alarmed': 'frightened, a little', 'panicking': 'terrified, a little', 'panicky': 'terrified, a little', 'terrified': 'terrified, clearly',
 'shy': 'uneasy, a trace; polite, a trace', 'hesitant': 'uneasy, a trace', 'defensive': 'uneasy, a trace', 'nervous': 'uneasy, a little', 'anxious': 'uneasy, a little', 'tense': 'uneasy, a little', 'impatient': 'angry, a trace', 'exasperated': 'angry, a trace', 'calling': 'concerned, a trace', 'incredulous': 'disbelieving, a trace', 'disbelieving': 'disbelieving, a trace', 'doubtful': 'doubtful, a little', 'thoughtful': 'pensive, a little', 'reverent': 'reverent, a little'}
FEEL.update({k: 'concerned, a trace; polite, a trace' for k in 'kind warm gentle friendly reassuring'.split()}); FEEL.update({k: 'amused, a little' for k in 'amused joking laughing teasing playful cheerful'.split()}); FEEL.update({k: 'ashamed, a little' for k in 'ashamed sheepish embarrassed guilty rueful regretful apologetic flustered'.split()})
FEEL.update({k: 'calm, a little' for k in 'calm serious firm careful earnest proud stubborn challenging dry'.split()}); FEEL.update({k: 'puzzled, a little' for k in 'puzzled confused baffled curious'.split()}); LESS = {'clearly': 'a little', 'a little': 'a trace', 'a trace': 'a trace', 'strongly': 'clearly'}
have = set(re.findall(r'^# (\w+) \|', open(NOTES, encoding='utf-8').read(), re.M)) if os.path.exists(NOTES) else set(); new, lost = [], []
for k in seen:
    if k in have: continue
    l = T.get(k) or {}; tag = l.get('tag'); w = LET[k[:2]]
    if not tag or tag not in FEEL: lost.append(f"{k} ({tag or 'no feeling named'})"); continue
    f = FEEL[tag]
    if w == 'zavier': f = re.sub(r'(strongly|clearly|a little|a trace)', lambda m: LESS[m.group(1)], f)
    new.append(f"\n# {k} | {w.capitalize()} | {re.sub(r'[|]', ',', l.get('where') or 'a new line')} (its script: {tag})\nFeels: {f}.\n")
if lost: sys.exit('no note in ' + NOTES + ' and none to be made: ' + ', '.join(lost) + '. Write one there, as the others are.')
if new:
    s = open(NOTES, encoding='utf-8').read() if os.path.exists(NOTES) else f'# {os.path.basename(NOTES)}: what each does with their face, line by line\n'; mark = '\n## THE TALK WRITTEN AGAIN WHOLE: each note from the one feeling its script gives it (newtakes.sh), to be made better by hand\n'
    open(NOTES + '.new', 'w', encoding='utf-8').write(s.rstrip('\n') + '\n' + ('' if mark in s else mark) + ''.join(new)); os.replace(NOTES + '.new', NOTES)
open(W + '/lines', 'w').write('\n'.join(f'{k}={f}' for k, f in seen.items()) + '\n'); json.dump({k: os.path.abspath(f) for k, f in seen.items()}, open(W + '/takes.json', 'w')); print(f'{len(seen)} lines of a face, {len(new)} notes written')
PY
T=$("$P" -I -c 'import json, sys; print(json.load(open(sys.argv[1])).get("talk") or "")' "$C"); set --; while IFS= read -r l; do set -- "$@" "$l"; done < "$W/lines"
"$P" "$R/tools/face/voice/wordrows.py" "$W/rows.json" ${T:+--talk "$R/$T"} "$@"; gzip -9nc "$W/rows.json" > "$D.new"; mv "$D.new" "$D"
TAKES="$W/takes.json" sh "$F/chapter.sh" "$K" "$W/out" || [ -s "$W/out/faces-$K.json" ]; cp "$W/out/faces-$K.json" "$R/assets/faces-$K.json.new"; mv "$R/assets/faces-$K.json.new" "$R/assets/faces-$K.json"; echo "assets/faces-$K.json is the new one: now a build"
