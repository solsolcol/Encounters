#!/bin/bash
# bench.sh · WHICH WAY OF RUNNING THE GAME ON THE CARD IS THE FASTEST (R222): the same eight seconds of one film, each way alone, one after another. Its table: docs/research/V34.0-GPU-TOOLS.md
export PATH=/workspace/node/bin:$PATH REAL_GPU=1 ENC_DIST=${ENC_DIST:-/root/dist}; cd /root/enc; SH=$(ls -d /workspace/pw/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell | head -1); FULL=$(cat /workspace/chrome.path); N="--ignore-gpu-blocklist --enable-gpu"
one() { local name=$1 br=$2 args=$3 cap=$4 enc=$5; rm -rf /root/bench/$name; mkdir -p /root/bench/$name; local t0=$(date +%s.%N); /usr/bin/env bash -c "time CHROMIUM_PATH=$br GPU_ARGS='$args' CAP=$cap ENC=$enc timeout 240 node tools/gpu/rec.mjs /root/bench/$name knock=0-8 mirrorB=5-13" > /root/bench/$name.txt 2>&1; echo "== $name  $(awk -v a=$t0 -v b=$(date +%s.%N) 'BEGIN { printf "%.1f", b - a }')s whole"; grep "drawn by\|is open\|DONE\|ERROR\|CONSOLE\|user\|sys" /root/bench/$name.txt | cut -c1-230; }
[ -n "$ALL" ] && one now    $FULL "--headless=new --use-gl=angle --use-angle=gl-egl $N" jpeg x264
[ -n "$ALL" ] && one shell  $SH   "--use-gl=angle --use-angle=gl-egl $N" jpeg x264
one raw    $SH   "--use-gl=angle --use-angle=gl-egl $N" raw nvenc
one vulkan $SH   "--use-angle=vulkan --enable-features=Vulkan,DefaultANGLEVulkan,VulkanFromANGLE --disable-vulkan-surface $N" raw nvenc
one fullvk $FULL "--headless=new --use-angle=vulkan --enable-features=Vulkan,DefaultANGLEVulkan,VulkanFromANGLE --disable-vulkan-surface $N" raw nvenc
echo BENCH_DONE
