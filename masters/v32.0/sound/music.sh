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
# THE WALK IN (the plan's M2 "the road", 15 Dec 2026: the bed u54min was named in the play's beds from the first build and
# never made, so the walk in had no music): take b was made then (a phone plays 50 % of it, 1 % under 120 Hz; a came 82 % under
# 120 Hz), and never heard, its name missing from the chapter's list (a_sounds.js). R91 (16 Dec 2026, Chad: "Add an eerie or
# creepy background music"): takes c to e asked eerie and creepy; take c (a phone plays 52 % of it, 0 % under 120 Hz, no hole;
# d silent for its first 10 s, e 62 % under 120 Hz and over full scale), its loop 50.62 s, the join measured clean
$T flatloop $R/u54min_c.mp3 52 "$O/u54min.wav" -21.5
# the choice: take a (39 % where a phone plays; b 30 %)
$T flatloop $R/u54mchoice_a.mp3 28 "$O/u54mchoice.wav" -21.5
# the stings (each the take a phone plays more of): the level is its loudest 0.4 s, as a phone plays it
$T oneshot $R/u54mswell_a.mp3 "$O/u54mswell.wav" -15
$T oneshot $R/u54msting_a.mp3 "$O/u54msting.wav" -13
$T oneshot $R/u54mlift_b.mp3 "$O/u54mlift.wav" -17
$T oneshot $R/u54mfall_b.mp3 "$O/u54mfall.wav" -16
$T oneshot $R/u54mrank_b.mp3 "$O/u54mrank.wav" -17
$T oneshot $R/u54mchantup_a.mp3 "$O/u54mchantup.wav" -15
# (16 Dec 2026, M10 after build 99 went live: tools/probes/mixrender.mjs read the films' music with nobody speaking at -22 to
# -25 dBFS, where R58 asks about -19 to -21: each film's piece is made 3 dB louder, -17 where it was -20, the morning -18 where
# it was -21; the chapter's duck made deeper, 0.2, so every line keeps its 10 dB over it)
# THE FILMS' MUSIC (15 Dec 2026: voicescan found every film with stretches under the beds alone, against THERE IS
# ALWAYS MUSIC): one whole piece under each, played once from its start, its last seconds faded (stems.py piece)
# the opening: take a (a phone plays 47 % of it as it came; b 36 %)
$T piece $R/u54mopen_a.mp3 "$O/u54mopen.wav" -17 4
# the walk to the fence: take b (a came all bass, a phone plays 6 % of it; b 32 %)
$T piece $R/u54mfence_b.mp3 "$O/u54mfence.wav" -17 4
# ending A's walk out of the trees: take a (a phone plays 97 % of it; b came 6 dB softer, its holes from 53 s). Its first
# 15 s cut: it begins as the film goes on after the PLAYED walk (the tree's held note is under that), so its warm last
# fifteen seconds land at the street light (the village, 24 s on)
$T piece $R/u54mendA_a.mp3 "$O/u54mendA.wav" -17 4 15
# ending B's night: take a (41 % where a phone plays; b 23 %)
$T piece $R/u54mendB_a.mp3 "$O/u54mendB.wav" -17 4
# ending C's night: take a (14 % where a phone plays as it came, b 10 %: its low end's harmonics laid in by the phone's setting)
$T piece $R/u54mendC_a.mp3 "$O/u54mendC.wav" -17 4
# ending D's night: take a (42 % where a phone plays; b 39 %)
$T piece $R/u54mendD_a.mp3 "$O/u54mendD.wav" -17 4
# the next morning, in every ending: take b (60 % where a phone plays, its holes only at its end; a 45 %, with holes in its middle)
$T piece $R/u54mmorn_b.mp3 "$O/u54mmorn.wav" -18 5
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
