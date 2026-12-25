#!/bin/bash
# box.sh · THE RENTED CARD MADE READY for the game's own browser (R203, 24 Dec 2026). Run on the box, detached, its log watched:
#   nohup bash /workspace/box.sh > /workspace/box.log 2>&1 &
# /workspace outlives the box, so what is fetched once is there the next time; system packages are not, and are laid again (about a minute).
# tools/gpu/list.txt: the live build's files (one a line, as served), written again for each build: (cd <build> && find . -type f | sed 's#^\./##' | grep -v '^_headers$' | sort)
set -e; cd /workspace; mkdir -p site out pw; export PATH=/workspace/node/bin:$PATH PLAYWRIGHT_BROWSERS_PATH=/workspace/pw; SITE=${SITE:-https://masterz-encounters-game.netlify.app}
nvidia-smi --query-gpu=name,memory.total,driver_version --format=csv,noheader; nproc; free -g | sed -n 2p
(apt-get update -qq && apt-get install -y -qq git curl xz-utils ffmpeg libegl1 libgl1 libglvnd0 libgles2 > /dev/null) 2>&1 | tail -n 2
[ -x node/bin/node ] || { curl -sSL https://nodejs.org/dist/v22.12.0/node-v22.12.0-linux-x64.tar.xz | tar xJ; mv node-v22.12.0-linux-x64 node; }; node -v
[ -d enc/.git ] || git clone -q --depth 1 --filter=blob:none --sparse -b claude/vigilant-maxwell-frsy11 https://github.com/solsolcol/encounters enc
cd enc; git sparse-checkout set tools/gpu tools/lab tools/probes tools/filmcheck tools/face/look masters/v34.0/faces/trial > /dev/null; git pull -q || true; [ -d node_modules/playwright ] || npm i --no-save --ignore-scripts playwright@$PWV 2>&1 | tail -n 1
npx playwright install chromium 2>&1 | tail -n 1; npx playwright install-deps chromium > /dev/null 2>&1 || true; cd ..
cp enc/tools/gpu/list.txt list.txt; echo "files wanted: $(wc -l < list.txt)"; time (while read -r f; do [ -s "site/$f" ] || echo "$f"; done < list.txt | xargs -P 24 -I{} sh -c 'mkdir -p "site/$(dirname "{}")"; curl -sSf --retry 3 -o "site/{}" "'"$SITE"'/{}" || echo "MISSED {}"'); du -sh site | cut -f1
ls /usr/share/glvnd/egl_vendor.d /usr/lib/x86_64-linux-gnu/libEGL_nvidia* 2>/dev/null | head; CH=$(ls -d /workspace/pw/chromium-*/chrome-linux*/chrome | tail -n 1); echo "browser $CH"; echo "$CH" > chrome.path; echo BOX_READY
