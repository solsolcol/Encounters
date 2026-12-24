#!/bin/bash
# bench.sh · WHICH WAY OF RUNNING THE GAME ON THE CARD IS THE FASTEST (R222): the same eight seconds of two films, each way alone, one after another. Its table, and everything refused with its numbers: docs/research/V34.0-GPU-TOOLS.md
#   bash tools/gpu/bench.sh          the road as it stands (its flags are env.sh's, here as everywhere) and the bare shell on the same flags
#   ALL=1 bash tools/gpu/bench.sh    and the two old ways: a JPEG a picture; the card's OpenGL path (quicker by 2 ms, and it leaves a wall or a face out of 1 picture in 50 to 100: only ever timed, never looked at)
source "$(dirname "$0")/env.sh"; export ENC_DIST=${ENC_DIST:-/root/dist} POOL=0; cd "$(dirname "$0")/../.."; SH=$(ls -d /workspace/pw/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | head -1)
one() { local name=$1 br=$2 args=$3 cap=$4 enc=$5; rm -rf /root/bench/$name; mkdir -p /root/bench/$name; local t0=$(date +%s.%N); CHROMIUM_PATH=$br GPU_ARGS="$args" CAP=$cap ENC=$enc timeout 240 node tools/gpu/rec.mjs /root/bench/$name knock=0-8 mirrorB=5-13 > /root/bench/$name.txt 2>&1; echo "== $name  $(awk -v a=$t0 -v b=$(date +%s.%N) 'BEGIN { printf "%.1f", b - a }')s whole"; grep "drawn by\|is open\|DONE\|ERROR\|EMPTY\|CONSOLE" /root/bench/$name.txt | cut -c1-230; }
one now   "$CHROMIUM_PATH" "$GPU_ARGS" shm nvenc
[ -n "$SH" ] && one shell "$SH" "${GPU_ARGS/--headless=new /}" shm nvenc
[ -n "$ALL" ] && one jpeg   "$CHROMIUM_PATH" "$GPU_ARGS" jpeg x264
[ -n "$ALL" ] && one opengl "$CHROMIUM_PATH" "--headless=new --ignore-gpu-blocklist --enable-gpu --use-gl=angle --use-angle=gl-egl" shm nvenc
echo BENCH_DONE
