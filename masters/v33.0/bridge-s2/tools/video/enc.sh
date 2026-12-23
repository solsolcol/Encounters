#!/bin/sh
# enc.sh <out.mp4> <crf> [frames]: the frames and the sound into one file a phone plays: H.264 high, 4:2:0, BT.709, 30 a second, AAC 192k, the index at the front
V=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/vid; N=${3:-1638}; D=$(python3 -c "print($N/30)")
nice -n 5 taskset -c 2,3 ffmpeg -v error -y -framerate 30 -start_number 0 -i $V/frames/f%05d.jpg -i $V/mix.wav -frames:v $N -t $D -map 0:v -map 1:a \
  -vf "scale=in_range=full:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuv420p" -c:v libx264 -profile:v high -level:v 4.1 -preset slow -crf $2 -x264-params "keyint=60:colorprim=bt709:transfer=bt709:colormatrix=bt709" \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -map_metadata -1 "$1"
