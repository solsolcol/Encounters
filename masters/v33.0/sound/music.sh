#!/bin/sh
# v33.0 · THE FINALE'S MUSIC MADE FROM ITS TAKES (masters/v33.0/sound/raw, music.json; every take measured: measures-music.json,
# 18 Dec 2026). The last chapter's recipe (masters/v32.0/sound/music.sh) and its tool (stems.py, copied here unchanged but
# for its path): a film's piece played once from its start, its silent head cut and its last seconds faded (`piece`); a play
# or exchange bed a loop cut from its flattest stretch (`flatloop`); each set for a phone (two 150 Hz high-passes, as
# tools/probes/mixrender.mjs listens: R58 of e5c3).
#   sh masters/v33.0/sound/music.sh <outdir>        (from the repo root; then MADE=<outdir> python3 -I masters/v33.0/sound/encode.py)
# Each line: the take, WHY THAT TAKE (by its measure), and the level a phone is to play it at.
set -e
O="$1"; R=masters/v33.0/sound/raw; T="python3 -I masters/v33.0/sound/stems.py"
mkdir -p "$O"
# THE FILMS (one whole piece under each, from its start; R58: the films' music at -17, the duck taking it under the lines)
# the arrival: take a (a phone plays 24 % of it as it came, holes only at its two ends; b 8 % and 9 dB softer)
$T piece $R/u55marrive_a.mp3 "$O/u55marrive.wav" -17 4
# the knock: take a (both takes almost all low strings, a phone plays 4 % and 3 %: the phone's setting lays in their low end's
# harmonics; a is 7 dB the louder and holds its tension to 14.5 s, b has a hole in its first second)
$T piece $R/u55mknock_a.mp3 "$O/u55mknock.wav" -18 2
# the mirror and the feeling: take a (22 % where a phone plays; b 7 %, 93 % of it under 120 Hz)
$T piece $R/u55mmirror_a.mp3 "$O/u55mmirror.wav" -17 3
# the four endings (each from the instinct to the black): A take a (52 %; its first 4 s near silent, cut, faded in over 1.5 s;
# b has holes at 9 to 12 s and 23 to 25 s); B take a (76 %, holes only at its end; b 58 %, holes at both ends); C take a
# (79 %, one quiet second at 19 s; b's last 18 s sink to -41 dBFS and lower); D take b (80 %, its holes only in its last
# 8 s; a 68 %, holes at 5 to 7 s and 22 to 23 s)
$T piece $R/u55mendA_a.mp3 "$O/u55mendA.wav" -17 4 4.5
$T piece $R/u55mendB_a.mp3 "$O/u55mendB.wav" -17 4
# (CP8.4, measured as the game plays it: C's take strikes and dies away to a second or two near silence, -26 to -32 dBFS
# where a phone plays it, and one such hole fell between her last line at the desk and his last thought, -27 under the lobby;
# a gentle leveller first (ffmpeg's dynaudnorm, 300 ms frames, a 7-frame window, at most 4 times up): its holes come up 3 to
# 5 dB, its strikes as they were; tried beside 400/9/2.5 and 500/11/3, which left its holes where they were)
ffmpeg -v error -y -i $R/u55mendC_a.mp3 -af "dynaudnorm=f=300:g=7:m=4:p=0.9" "$O/u55mendC_lev.wav"
$T piece "$O/u55mendC_lev.wav" "$O/u55mendC.wav" -17 4
rm -f "$O/u55mendC_lev.wav"
$T piece $R/u55mendD_b.mp3 "$O/u55mendD.wav" -17 4
# THE BEDS (loops, levelled so each alone at its bed volume 1 is heard at about -21 dBFS through a phone's band)
# his room's (and hers, and the question's): take a (57 % where a phone plays, none under 120 Hz; b 83 % under 120 Hz,
# its first 2.4 s silent)
# (40 s: musicloop.py takes the body from the first second within 6 dB of the take's median, plus 2 s, and keeps 4 s after the
# loop to join on; this take rises out of silence over its first 10 s, so a 52 s or a 48 s loop of its 58 s had no room left
# to search, 18 Dec 2026)
$T flatloop $R/u55mroom_a.mp3 40 "$O/u55mroom.wav" -21.5
# THE EXCHANGE in three layers (the plan's 14): the room's turn, low and struck (take b: a hit every 3 to 4 s, no hole in its
# body; a strikes every 6 s and decays to holes between: its strikes take the limiter 11 dB to reach -22.9, short of -21,
# left so); his answer, the high white pad (take b: its seconds within 3.8 dB, no hole; a 49.8 dB of swing, holes at its
# end); the quiet, one held note (take a: its seconds within 10 dB the whole way; b is 9 dB louder as it came but sinks
# 12 dB at 16 to 19 s, in the middle of any loop of it; the level as it came does not matter, each is set for a phone)
$T flatloop $R/u55mxlow_b.mp3 34 "$O/u55mxlow.wav" -21
$T flatloop $R/u55mxhigh_b.mp3 34 "$O/u55mxhigh.wav" -21
$T flatloop $R/u55mxheld_a.mp3 24 "$O/u55mxheld.wav" -22
# the lesson card's bed under the cards (take b: 94 % where a phone plays, its body level from 2 to 28 s; a 5 dB softer)
$T flatloop $R/u55mcard_b.mp3 24 "$O/u55mcard.wav" -22
# the season's close under the episode card (take b: 89 %, its body level from 13 to 46 s after a slow rise; a has a hole
# at 14 to 16 s)
$T flatloop $R/u55mclose_b.mp3 30 "$O/u55mclose.wav" -21
# (R33, 21 Dec 2026: the AAA pass's E1) THE FINALE'S THEME, under the opening's titles and the season's close: candidate A, take a,
# until his ear (sound/previews: all four, set level for his listening): a phone plays 79 % of it (A b 40 %, B a 31 %, B b 67 %)
$T piece $R/u55themeA_a.mp3 "$O/u55theme.wav" -17 4
# (E2) THE EXCHANGE'S RISING LAYER, a loop: take d (all of it where a phone plays, nothing under 120 Hz; c has holes in its body;
# a and b, asked for a pulse and a sub drone, sit 99 % and 86 % under 120 Hz)
$T flatloop $R/u55mrise_d.mp3 30 "$O/u55mrise.wav" -21
# what each was measured at as it was made, kept beside the recipe (the wavs themselves are remade by this script)
python3 -I - "$O" <<'PY'
import json, os, sys
O = sys.argv[1]; out = {}
for f in sorted(os.listdir(O)):
    if f.endswith('.json'): out[f[:-5]] = json.load(open(os.path.join(O, f)))
for d in out.values():
    d.pop('best_by_bars', None)
json.dump(out, open('masters/v33.0/sound/music-made.json', 'w'), indent=1)
print('music-made.json:', len(out), 'reports')
PY
