#!/bin/bash
# v29.1 · R112 (Chad, 3 Dec 2026): six changes to the older episodes — their voices, music and sounds, from the masters.
# The plan and tracker: docs/V29.1-OLDER-BATCH.md. Run from anywhere: bash masters/v29.1/make.sh
#
# THE VOICES — ElevenLabs flow SpcVH2rWA5MJrnPSevBF, eleven_v3, two takes a line (voices/raw/<id>_a|b.mp3), the
# words exactly the registry's (src/voicelines.js); picked by voices/pick.py (copied from v25.0's: faster-whisper here,
# nothing uploaded; a CLEAN END first, then NO ODD HOLE, then the TIGHTER READ, no tag spoken; voices/picks.json).
#   q2D2  him (Brian, bP8FJDHmWVEgXJDitdQd), episode 4 chapter 2's ending D: "[warm] This one? Somdej from Wat Ban Rai.
#         The card is inside, let me show you." (Chad: "Change that to say somdej from Wat Ban Rai"; it said "A temple in
#         Ayutthaya", masters/v25.0/voices/raw/q2D2_b.mp3, kept there). Takes a 6.77 s, b 6.19 s; both heard whole.
#   pg1nk   Pong (Zie, bcdIY58WBBzAMmef52NW, v24.0's cast), episode 4 chapter 1, the room as he chooses: "Phra Ngan! Very
#           strong — he pull the customer to you." (Chad: "change the nang kwak to phra ngan instead"; it said "Nang Kwak!
#           Good choice — she call the customer in for you.", masters/v24.0/voices/raw/pg1nk_b.mp3, kept there). Takes a
#           3.63 s, b 3.16 s.
#   pg1Ank  Pong, ending A, if he took it: "He say may your shop do well, may you get rich. And the Phra Ngan, ah — keep
#           him low, away from your Buddha." (a keeper's rule in every source, docs/research/V29.1-PHRANGAN.md: never on
#           the Buddha's altar, lower and apart; it said "...put her facing your door, she call the customer in.", 8.33 s).
#           Takes a 7.08 s, b 8.75 s (b drew "And" out a second).
# THE CHAIN for him (v25.0's, unchanged): mono, high-passed at 70 Hz, peak-matched to -6.85 (mp3) / -6.6 (ogg) for his
# own bus (v16.0); the last 0.12 s faded (eleven_v3 ends a take on its last sample, v5.30). THE CAST'S (v24.0's, for
# Pong): levelled by RMS to -16 dBFS for the flat cast bus (v11.1's level.py), the same fade.
set -e
cd "$(dirname "$0")"
peak() { python3 ../v9.7/peak.py "$1" | sed 's/.*peak //; s/ dBFS.*//'; }
enc() { # name src target_mp3 target_ogg opus_bitrate channels — peak-matched, two passes (the encoders move it)
  n=$1; src=$2; tm=$3; to=$4; br=$5; ch=$6
  ffmpeg -v error -y -i "$src" -ar 48000 -ac $ch e_$n.wav
  p=$(peak e_$n.wav); gm=$(python3 -c "print(f'{$tm-($p):.2f}')"); go=$gm
  for pass in 1 2; do
    ffmpeg -v error -y -i e_$n.wav -af "volume=${gm}dB" -map_metadata -1 -c:a libmp3lame -b:a 128k -ar 44100 ../../assets/audio/$n.mp3
    ffmpeg -v error -y -i e_$n.wav -af "volume=${go}dB" -map_metadata -1 -c:a libopus   -b:a $br  -ar 48000 ../../assets/audio-opus/$n.ogg
    pm=$(peak ../../assets/audio/$n.mp3); po=$(peak ../../assets/audio-opus/$n.ogg)
    gm=$(python3 -c "print(f'{$gm+($tm-($pm)):.2f}')"); go=$(python3 -c "print(f'{$go+($to-($po)):.2f}')")
  done
  echo "$n <- $src  mp3 $pm  ogg $po  (want $tm / $to)"
  rm -f e_$n.wav
}
him() { n=$1; s=$2; shift 2; python3 ../v21.0/prep.py "$s" p_$n.wav "$@" >/dev/null
  ffmpeg -v error -y -i p_$n.wav -af "highpass=f=70:poles=2" -ar 48000 -ac 1 h_$n.wav; enc $n h_$n.wav -6.85 -6.6 64k 1; rm -f h_$n.wav p_$n.wav; }
cast() { n=$1; s=$2; lv=$3; shift 3; python3 ../v21.0/prep.py "$s" p_$n.wav "$@" >/dev/null
  python3 ../v11.1/level.py p_$n.wav wc_$n.wav $lv
  ffmpeg -v error -y -i wc_$n.wav -map_metadata -1 -c:a libmp3lame -b:a 128k -ar 44100 ../../assets/audio/$n.mp3
  ffmpeg -v error -y -i wc_$n.wav -map_metadata -1 -c:a libopus -b:a 64k -ar 48000 ../../assets/audio-opus/$n.ogg
  echo "$n <- $s  (cast, RMS $lv)"; rm -f wc_$n.wav wc_$n.wav.f32 p_$n.wav; }
F="--fade 0.12"
# (R113, 3 Dec 2026: the picks made again. pick.py read each take's end from the mp3's container length, 30 to 40 ms past
# its last sample, so it measured silence that is not in the take and passed every end as clean; and it gave the model
# the script as its prompt, so it wrote the script back whatever was said. Measured on the decoded samples and heard with
# no prompt (and the Thai word by the multilingual model told it is Thai, voices/thaiword.py):
#   q2D2 b, first shipped, ends 19 dB under its own speech, the release of "you" cut, and says "someday" for Somdej;
#   a ends 27.5 dB under it, 0.10 s after its last word, and says "som-dit" (heard สมดิจ: Thai สมเด็จ is som-det):
#   a, 6.72 s; its pauses (1.04 s after "This one?", 1.18 s after "Rai.") as the first line's were (1.02 s, 0.74 s).
#   pg1nk b, first shipped, ends on full voice INSIDE "you" (3 dB under its speech); a ends clean but says "Frang-an"
#   (heard ฟรังอัน, an f where Thai has พร); so the line was said again, unchanged, two takes more (same flow, node
#   Av2c5KnM6hdQDDZRG4wB, generations bjkIQl3oZgmkyNgajoIL = c, PGKDimvVn3ssx33w2SRa = d, 106 credits): d says "Clang
#   man"; c says Phra Ngan the Thai way (heard พร่างงาน) and ends 20 dB under its speech with "you" fading: c, faded
#   0.06 s (its fade starts 10 dB under the speech, so it takes no more of the word than a click needs).)
him  q2D2      voices/raw/q2D2_a.mp3        $F                             # a clean end and Somdej said nearer the Thai (R113)
cast pg1nk     voices/raw/pg1nk_c.mp3       -16 --fade 0.06                # the Thai word right, the end fading (R113)
cast pg1Ank    voices/raw/pg1Ank_a.mp3      -16 $F                         # a clean end (29 dB under its speech) and Phra Ngan said the Thai way (heard พร่างง่าง; b's พังงัง) (R113)

# THE PHRA NGAN (R112: "change the nang kwak to phra ngan instead so that it is more fitting for a black ajahn, the model
# need to be changed"): the piece the first master offers on his tray in episode 4 chapter 1 (`e4phrangan`), in the bag
# (`e4phranganhd`, `iconphrangan`) and on the shelf by Pong's door in chapter 2. His way (v25.2): the real piece's
# photographs first (masters/v29.1/ref/phrangan/, git-ignored; docs/research/V29.1-PHRANGAN.md: what each shows, its
# source and checksum, which parts are classic and which this maker's), a reference picture on white made from them and
# checked against them (masters/v29.1/src/props/phrangan/ref_b.png of four, ElevenLabs flow JQBMyxLD2CPDFbTgtOVz), then
# Meshy's image-to-3D at its best (props/meshy.py: latest model, 4k geometry, meshy-7 textures at 8k, 300,000 triangles,
# 40 credits) and its remesh at 50,000. Sources in masters/v29.1/src/props (git-ignored; Meshy keeps a job three days):
#   phrangan  image-to-3d 01a23c07-be06-762b-9fc5-87972bceeac7  remesh 01a23c0d-1c13-7287-b2f1-7ba093d99faa (50,000)
# Prepped 12 cm tall (each place sizes it: 10 cm on the tray, 20 cm on the shelf), facing +z, metal kept (bronzeLift):
#   the light cut for the tray and the shelf, 1024 sheets; the full piece for the bag's turning view, 4096 sheets.
(cd ../.. && node tools/prepmeshy.mjs masters/v29.1/src/props/remeshed-phrangan-50000.glb assets/e4phrangan.glb 0.12 h 1 0 1024)
(cd ../.. && node tools/prepmeshy.mjs masters/v29.1/src/props/original-phrangan.glb assets/e4phranganhd.glb 0.12 h 1 0 4096)
# THE ICON in Chad's own style (v24.20's recipe: his `icontorch` and `iconamulet` as the style references beside the
# piece's own reference picture; GPT Image 2.6, 1:1, 2K, max): two takes (src/icons/iconphrangan-a|b.png, git-ignored),
# a picked, the closer face. The master kept here is 1024 px; the game's is 384 px JPEG q 88, made from it:
(cd ../.. && python3 -c "from PIL import Image; Image.open('masters/v29.1/icons/iconphrangan-1k.jpg').convert('RGB').resize((384, 384), Image.LANCZOS).save('assets/iconphrangan.jpg', quality=88, optimize=True)")

# THE YARD'S MUSIC (R112: "replace the thai background music with something creepier even before entering the house.
# From the outside the creepy music should already start."): the bed under the samnak's yard in episode 4 chapter 1
# (`w4yardmus`, its khaen and phin of v24.34 let go; masters/v24.34/music/raw/w4yardmus_a.mp3 kept there), and the stilt
# house's luk thung radio no longer heard in the yard (e4c1.js: its bed went; the pickup's radio in the opening film is
# the same file and stays). Flow Ev8pzDokLmVEgb8MO21G, eleven_music_v2_5, instrumental, 90 s, four takes
# (music/raw/w4yardmus2_a..d.mp3), the prompt: "Dark horror ambient, instrumental: slow detuned bowed violas and cellos in
# their middle register bending between dissonant notes, a cold glassy string harmonic hanging high above, faint scrapes
# of bowed metal and a distant bronze gong that swells up and fades now and then, eerie and foreboding, as if something
# unseen is watching. No bass, no sub-bass, no low drone, no drums, no melody, no sudden hits. Very slow, a steady quiet
# level from start to end." Measured by ../v24.34/music/meas.py (music/meas.txt, the old yard and room beds beside them):
#   b SCREENED: 43.6 % under 120 Hz, 6.6 dB lost on a phone;  c SCREENED: 38.5 % in 1-4 kHz, it would sit on the voices;
#   a  0.7 dB lost, 13.8 % in 1-4 kHz, 1 s spread 14.2 dB (swells every few seconds);
#   d  2.7 dB lost, 6.8 % in 1-4 kHz (the old bed 9.2), 1 s spread 10.7 dB: the steadier, IN THE GAME until his ear.
# His reel (v10.6): previews/e4-samnak-yard-music-1-then-2.mp3, 25 s of each loop at -23 LUFS, 1 = a, 2 = d.
mbed() { # name take seconds — a music bed: looped, padded, peak -3 (v24.34's)
  n=$1; t=$2; L=$3
  (cd music && python3 ../../v21.2/musicloop.py raw/$t.mp3 $L)
  python3 ../v24.34/music/padloop.py music/w_$t.wav p_$n.wav
  enc $n p_$n.wav -3.0 -3.0 128k 2; rm -f p_$n.wav music/w_$t.wav; }
mbed w4yardmus w4yardmus2_d 60
# THE ARRIVAL'S MUSIC (R113, 3 Dec 2026: the check of "From the outside the creepy music should already start" found the
# opening film's arrival at the samnak, the turn onto its lane to "Here, here! This is Ajahn's samnak.", still under the
# score's khaen and the pickup's luk thung radio): ten seconds of the same take, from 59.0 s, faded in over 1.5 s and out
# over its last 0.6, peak -3, so its swell (-13.8 dBFS RMS) lands 3.0 s in: the film cues it at 63.0, on the thunder at
# 66.0 (e4c1.js; the score and the radio go down on the lane). `w4arrive`, a row of its own in main.js's STING_SAMPLE.
(cd music && ffmpeg -v error -y -ss 59.0 -t 10.0 -i raw/w4yardmus2_d.mp3 -af "afade=t=in:st=0:d=1.5,afade=t=out:st=9.4:d=0.6" -ar 48000 -ac 2 w_arrive.wav)
enc w4arrive music/w_arrive.wav -3.0 -3.0 128k 2; rm -f music/w_arrive.wav
# THE ENDINGS' OWN MUSIC AT THE SAMNAK, MADE DARK (R115, 3 Dec 2026: "Do all of it", of "The endings' music at the samnak
# (A, B, D) still has the Thai khaen and lute. Make it darker too?"): the six cues of endings A, B and D (v24.0's w4endA,
# w4endB, w4endD; v24.34's lead-ins w4endA0, w4endB0, w4endD0; their raw takes kept in masters/v24.0 and v24.34) made again
# with no khaen and no phin, each keeping its ending's own feeling, length and arc (A: a false calm, nothing decided; B:
# being watched and seen; D: a calm, grave goodbye). ElevenLabs flow JEeAQGnMZcWq2yVnuPRe, eleven_music_v2_5, instrumental,
# four takes each (music/raw/w4end*x_a..d.mp3; ending D's solo cello again as a solo viola, w4endDv_a..d, all four cello
# takes losing 9 to 15 dB on a phone): 16,140 credits in all. Measured by ../v24.34/music/meas.py (music/meas-endings.txt;
# the old picks in music/meas-endings-old.txt). THE SCREEN (left out of his reels): over 40 % under 120 Hz (A0 b, A b, B0 d,
# D0 a and c, every cello D), the voices' 1-4 kHz band over 15 % (A0 a 23.3, A c 19.6, D viola b 24.3 and d 24.2), hits
# (B0 b: onsets 42.7 %, loud from its first sample), a silent first half (D viola c). PICKS (in the game until his ear;
# previews/e4-ending*.mp3, every passing take loudness-matched at -23 LUFS, the pick first):
#   w4endA0 c  57 s, 2.3 dB lost on a phone, 1-4 kHz 5.0 %, soft for 2.5 s, swelling through the middle, thin from 50 s
#   w4endA  a  30 s, 2.3 dB lost, 4.8 %; present from 2.5 s (the ending plays its first 13 s)
#   w4endB0 c  18 s, 3.9 dB lost, 1.8 %, steady and settling (a, 33.7 % in 500 Hz-3 kHz, sits more in the voices)
#   w4endB  a  72 s, 3.2 dB lost, 0.4 %, onsets 16.7 % (the fewest), rising out of near silence over 12 s, holding, thin from 65 s
#   w4endD0 d  42 s, 3.6 dB lost, 0.4 %, the steadiest (1 s spread 9.5), its swell at 20-32 s as they go out to the shelter
#   w4endD  viola a  25 s, 2.3 dB lost, 7.5 %, present from the first second
# Generation ids: A0 c cjjMCdK14plIc9oCFTVy; A a ULNOWdGOWW6Y3MiBLKuA; B0 c Fuq1AL8SxCZb4zFt4hGX; B a eIb4p4eNjzcyp9zpIAho;
# D0 d Op8mI0ZZ2TAgaIrQ0pIZ; D viola a FpxeE41CuCoypjglFn90. Each encoded as v24.34's music (peak -3), and its volume in
# e4c1.js set so it plays at the loudness the cue it replaces played (as built x volume): A0 -20.4 LUFS x 0.78 = -22.6;
# A -16.6 x 0.58 = -21.4; B0 -13.7 x 0.42 = -21.3; B -19.4 x 0.88 = -20.5; D0 -16.1 x 0.50 = -22.2; D -15.0 x 0.62 = -19.1.
mus() { n=$1; s=$2; af=${3:-anull}; ffmpeg -v error -y -i "$s" -af "$af" -ar 48000 m_$n.wav; enc $n m_$n.wav -3.0 -3.0 128k 2; rm -f m_$n.wav; }
mus w4endA0 music/raw/w4endA0x_c.mp3
mus w4endA  music/raw/w4endAx_a.mp3
mus w4endB0 music/raw/w4endB0x_c.mp3
mus w4endB  music/raw/w4endBx_a.mp3
mus w4endD0 music/raw/w4endD0x_d.mp3
mus w4endD  music/raw/w4endDv_a.mp3
