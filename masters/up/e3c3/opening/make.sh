#!/bin/bash
# The Golden Mile opening as a played scene (1 Jan 2027; his R436: "I think his current cutscene voicelines is holding you back from proper storytelling"; R437: "The voicelines before it can be redone in a way that best suits proper cinematic storytelling in the 'until dawn' style"; R438: "Maybe even the music has to be redone"). The whole of it: docs/telling/e3c3-opening.md. Run from this folder.
#   z3bus1    "[whispering, frightened] Stop it. Not here... please."                                   Zavier (his own voice, eleven_v3, four takes: d, which leaves a breath after "Stop it", where the picture is cut)
#   z3call1   "[hesitant] Uncle... maybe I'll come after the chanting."                                 Zavier (d: a second and a half before he dares to say it)
#   z3call2   "[quiet, giving in] Okay, Uncle. I'm coming."                                             Zavier (a: the longest breath between the two)
#   ow3ring1  "[cheerful, on the telephone] Boy ah, where are you? Everybody's here already!"           the shop's owner (Brendon, his voice since v21.11; c), down a telephone
#   ow3ring2  "[laughing warmly] After? Buddha Day, how can come after! Come, come. Got something here waiting for you."      the owner (a), down the telephone
#   busphone  the blessing of chapter 1's monk (mk1chant: Sabbitiyo vivajjantu ...), out of somebody's small telephone at the back of a bus
#   chantglass  the chant this chapter's monk leads (mk3chant: Imina sakkarena ...), through the shop's glass
#   e3film4   the score (score.py)
# (z3pro8 and z3pro9 of this same day, and his older z3pro6 and z3pro0, are said no more: his R436, R437; their takes stay in raw and in masters/v21.*)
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
him z3bus1 raw/z3bus1_d.mp3 --fade 0.08
him z3call1 raw/z3call1_d.mp3 --fade 0.10
him z3call2 raw/z3call2_a.mp3 --fade 0.10
# down a telephone: a small speaker's band, a little driven, as loud as he is in the room
wire() { n=$1; s=$2; python3 $V/prep.py "$s" p_$n.wav --fade 0.06 >/dev/null; ffmpeg -v error -y -i p_$n.wav -af "highpass=f=380:poles=2,highpass=f=380:poles=2,lowpass=f=3300:poles=2,lowpass=f=3300:poles=2,equalizer=f=1700:t=q:w=1.1:g=4,acompressor=threshold=-22dB:ratio=3.5:attack=4:release=90,volume=5dB,asoftclip=type=tanh:threshold=0.82" -ar 48000 -ac 1 h_$n.wav; enc $n h_$n.wav -7.4 -7.2 64k 1; rm -f h_$n.wav p_$n.wav; }
wire ow3ring1 raw/ow3ring1_c.mp3
wire ow3ring2 raw/ow3ring2_a.mp3
ffmpeg -v error -y -i $A/audio/mk1chant.mp3 -af "highpass=f=620:poles=2,highpass=f=620:poles=2,lowpass=f=3600:poles=2,equalizer=f=2100:t=q:w=1.4:g=6,asoftclip=type=tanh:threshold=0.6,aecho=0.9:0.5:23|41:0.20|0.12,afade=t=in:d=0.5,afade=t=out:st=11.6:d=1.1" -ar 48000 -ac 1 h_b.wav; enc busphone h_b.wav -9 -9 48k 1; rm -f h_b.wav
ffmpeg -v error -y -i $A/audio/mk3chant.mp3 -t 15 -af "lowpass=f=900:poles=2,highpass=f=110,aecho=0.8:0.6:37|61|97:0.35|0.28|0.2,afade=t=in:d=2.5,afade=t=out:st=12.8:d=2.2" -ar 48000 -ac 1 h_g.wav; enc chantglass h_g.wav -9 -9 48k 1; rm -f h_g.wav
# the building's sliding doors: episode 5 chapter 5's u5slide, a copy under this chapter's own name (v7.1: a sound cued by another chapter's name would be everybody's download)
cp $A/audio/u5slide.mp3 $A/audio/gmslide.mp3; cp $A/audio-opus/u5slide.ogg $A/audio-opus/gmslide.ogg
# his telephone: episode 5 chapter 2's u52phonering, the same way
cp $A/audio/u52phonering.mp3 $A/audio/phonebuzz.mp3; cp $A/audio-opus/u52phonering.ogg $A/audio-opus/phonebuzz.ogg
[ -n "$NOMUSIC" ] || ${PY:-/home/user/mpenv/bin/python} score.py
