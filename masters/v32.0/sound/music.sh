#!/bin/sh
# v32.0 · THE GAME'S MUSIC MADE FROM ITS TAKES (masters/v32.0/sound/raw, music.json; every take measured: measures-music.json).
#   sh masters/v32.0/sound/music.sh <outdir>        (from the repo root; then MADE=<outdir> python3 -I masters/v32.0/sound/encode.py)
# Each line: the take, WHY THAT TAKE (by its measure, 15 Dec 2026), and the level a phone is to play it at (stems.py).
set -e
O="$1"; R=masters/v32.0/sound/raw; T="python3 -I masters/v32.0/sound/stems.py"
mkdir -p "$O"
# THE WAY BACK'S SCORE: take c, the steadiest of three (its seconds within 5.7 dB; a ends on a 2 s fade, b has a hole at 33 s);
# all three read 112.00 BPM in every 24 s window. Split into the low, the strings and the drums, one loop for the three
$T stems $R/u54mroad_c.mp3 112 "$O" u54mlow u54mstr u54mdrum
# the voices held high: of two takes the one whose loop's seconds lie closer together (printed; chosen below by hand of the print)
$T flatloop $R/u54mchoir_a.mp3 26 "$O/u54mchoir_a.wav" -26
$T flatloop $R/u54mchoir_b.mp3 26 "$O/u54mchoir_b.wav" -26
# the one held note: take b (6 dB over a, which came at -47 dBFS)
$T flatloop $R/u54mheld_b.mp3 16 "$O/u54mheld.wav" -24
# the pontianak's bending note: take a (all of it where a phone plays; b came with a bass under it, 56 % under 120 Hz)
$T flatloop $R/u54mfpon_a.mp3 14 "$O/u54mfpon.wav" -27
# the tree's two, on their own bars at 56 BPM: take a of each (a phone plays 18 % and 47 % of them as they came; b 7 % and 28 %)
$T barloop $R/u54mtree1_a.mp3 56 "$O/u54mtree1.wav" -20.5 12,8
$T barloop $R/u54mtree2_a.mp3 56 "$O/u54mtree2.wav" -19 12,8
# the choice: take a (39 % where a phone plays; b 30 %)
$T flatloop $R/u54mchoice_a.mp3 28 "$O/u54mchoice.wav" -21.5
# the stings (each the take a phone plays more of): the level is its loudest 0.4 s, as a phone plays it
$T oneshot $R/u54mswell_a.mp3 "$O/u54mswell.wav" -15
$T oneshot $R/u54msting_a.mp3 "$O/u54msting.wav" -13
$T oneshot $R/u54mlift_b.mp3 "$O/u54mlift.wav" -17
$T oneshot $R/u54mfall_b.mp3 "$O/u54mfall.wav" -16
$T oneshot $R/u54mrank_b.mp3 "$O/u54mrank.wav" -17
$T oneshot $R/u54mchantup_a.mp3 "$O/u54mchantup.wav" -15
# what each was measured at as it was made, kept beside the recipe (the wavs themselves are remade by this script)
python3 -I - "$O" <<'PY'
import json, os, sys
O = sys.argv[1]; out = {}
for f in sorted(os.listdir(O)):
    if f.endswith('.json'): out[f[:-5]] = json.load(open(os.path.join(O, f)))
for d in out.values():
    d.pop('best_by_bars', None)
json.dump(out, open('masters/v32.0/sound/music-made.json', 'w'), indent=1)
print('music-made.json:', len(out), 'reports')
PY
