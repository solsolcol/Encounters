#!/bin/bash
# The Golden Mile opening's two new lines, its doors and its longer music (1 Jan 2027; his R399: "I think you can add one or two more lines of dialogues in the opening cutscene so you can lengthen it a bit more"). Run from this folder.
#   z3pro8  "[uneasy] By then, whenever I heard chanting in a temple, my hands would move on their own. I couldn't explain it, and it scared me."  (Brian, eleven_v3, four takes: c, the tightest with a clean end)
#   z3pro9  "[reflective] I never told him about my hands. I didn't think I had to. It was only a shop."  (the same, four takes: d, its silent tail cut at 6.30 s)
#   (his R414 to R416: two lines of mine that described the building were thrown away before they were ever in a build: a new line is about HIM, follows from the one before and is needed by the next. The coaches to Hat Yai stay out: his word at v21.20)
# His own chain of v21.17 (him): prep.py, a 70 Hz high-pass, its peak as his others'.
V=../../../v21.0; A=../../../../assets
peak() { python3 ../../../v9.7/peak.py "$1" | sed 's/.*peak //; s/ dBFS.*//'; }
enc() { n=$1; src=$2; tm=$3; to=$4; br=$5; ch=$6; ffmpeg -v error -y -i "$src" -ar 48000 -ac $ch e_$n.wav; p=$(peak e_$n.wav); gm=$(python3 -c "print(f'{$tm-($p):.2f}')"); go=$gm
  for pass in 1 2; do
    ffmpeg -v error -y -i e_$n.wav -af "volume=${gm}dB" -map_metadata -1 -c:a libmp3lame -b:a 128k -ar 44100 $A/audio/$n.mp3
    ffmpeg -v error -y -i e_$n.wav -af "volume=${go}dB" -map_metadata -1 -c:a libopus -b:a $br -ar 48000 $A/audio-opus/$n.ogg
    pm=$(peak $A/audio/$n.mp3); po=$(peak $A/audio-opus/$n.ogg); gm=$(python3 -c "print(f'{$gm+($tm-($pm)):.2f}')"); go=$(python3 -c "print(f'{$go+($to-($po)):.2f}')")
  done; echo "$n <- $src  mp3 $pm  ogg $po  $(ffprobe -v error -show_entries format=duration -of csv=p=0 $A/audio-opus/$n.ogg) s"; rm -f e_$n.wav; }
him() { n=$1; s=$2; shift 2; python3 $V/prep.py "$s" p_$n.wav "$@" >/dev/null; ffmpeg -v error -y -i p_$n.wav -af "highpass=f=70:poles=2" -ar 48000 -ac 1 h_$n.wav; enc $n h_$n.wav -6.85 -6.6 64k 1; rm -f h_$n.wav p_$n.wav; }
him z3pro8 raw/z3pro8_c.mp3 --fade 0.12
ffmpeg -v error -y -i raw/z3pro9_d.mp3 -t 6.30 t_9.wav; him z3pro9 t_9.wav --fade 0.12; rm -f t_9.wav
# the building's sliding doors: episode 5 chapter 5's u5slide, a copy under this chapter's own name (v7.1: a sound cued by another chapter's name would be everybody's download)
cp $A/audio/u5slide.mp3 $A/audio/gmslide.mp3; cp $A/audio-opus/u5slide.ogg $A/audio-opus/gmslide.ogg
[ -n "$NOMUSIC" ] || ${PY:-/home/user/mpenv/bin/python} music.py
