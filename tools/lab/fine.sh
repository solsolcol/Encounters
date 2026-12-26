#!/bin/sh
# tools/lab/fine.sh [folder]: THE LAB'S OWN PICTURES, DRAWN AS FINELY AS A REAL CARD DRAWS THEM (26 Dec 2026). The browser's own software drawing (SwiftShader) sets every corner of a triangle on a grid of SIXTEENTHS of a point; every phone and computer has two hundred and fifty-sixths. Faults that exist nowhere but here came of it and were
# taken for the game's: lit windows cut into triangles in a mirror, black dots round a mouth (its lining showing through), a dotted hairline beside a door. Mesa's llvmpipe has the full grid, draws on the processor alone, and opens the finale in 25 to 60 seconds where the other took 150 to 300 (about 4.7 GB of memory: one page at a time, no other browser beside it).
#   . "$(sh tools/lab/fine.sh)"; ENC_DIST=<a build> OUT=<folder> [DESK=1] node tools/gpu/hsame.mjs e5c5 opening=16,34 D=100
# It prints the name of a file to be read into the shell. First time: 60 MB from Ubuntu's own archive, unpacked in the folder, nothing installed. (The browser is the real one behind Playwright's wrapper, which would go back to SwiftShader.)
set -e; D=${1:-${ENC_FINE:-/root/fine}}; mkdir -p "$D"; cd "$D"; L=x/usr/lib/x86_64-linux-gnu
if [ ! -e "$L/libvulkan_lvp.so" ]; then { apt-get download mesa-vulkan-drivers || { apt-get update -qq; apt-get download mesa-vulkan-drivers; }; mkdir -p x; dpkg-deb -x mesa-vulkan-drivers_*.deb x; N=$(ldd "$L/libvulkan_lvp.so" | sed -n 's/.*libLLVM[-.a-z]*\([0-9][0-9]*\).*/\1/p' | head -n 1); apt-get download "libllvm$N"; dpkg-deb -x "libllvm${N}"_*.deb x; rm -f ./*.deb; for f in x/usr/share x/etc x/usr/lib/x86_64-linux-gnu/libvulkan_*; do case "$f" in *lvp*) ;; *) rm -rf "$f";; esac; done; } >&2; fi
W=$(ldd "$L/libvulkan_lvp.so" | awk '/not found/ {print $1}'); [ -z "$(LD_LIBRARY_PATH=$PWD/$L ldd "$L/libvulkan_lvp.so" | grep 'not found')" ] || { echo "fine.sh: still wants: $W" >&2; exit 1; }
printf '{"ICD": {"api_version": "1.4.318", "library_arch": "64", "library_path": "%s"}, "file_format_version": "1.0.1"}\n' "$PWD/$L/libvulkan_lvp.so" > lvp.json
B=$(ls -d /opt/pw-browsers/chromium-*/real/chrome-linux*/chrome 2>/dev/null | head -n 1); [ -n "$B" ] || B=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome 2>/dev/null | head -n 1); [ -n "$B" ] || { echo 'fine.sh: no browser found under /opt/pw-browsers' >&2; exit 1; }
cat > env.sh <<E
export LD_LIBRARY_PATH=$PWD/$L VK_ICD_FILENAMES=$PWD/lvp.json VK_DRIVER_FILES=$PWD/lvp.json REAL_GPU=1 LP_NUM_THREADS=4 CHROMIUM_PATH=$B
export GPU_ARGS="--headless=new --no-sandbox --ignore-gpu-blocklist --enable-gpu --use-gl=angle --use-angle=vulkan --enable-features=Vulkan --disable-vulkan-surface --disable-software-rasterizer"
E
echo "$PWD/env.sh"
