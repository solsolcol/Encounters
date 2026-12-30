#!/bin/bash
# podup.sh · CHAD'S RUNPOD CARD MADE READY for the light, Blender's and the game's own (29 Dec 2026): the system's packages, node, the browser, the project, its build, Blender as a module, side by side. Run by: python3 -I tools/gpu/pod.py run up "$(cat tools/gpu/podup.sh)"
B=${B:-claude/vigilant-maxwell-frsy11}; T0=$(date +%s); say() { echo "$(( $(date +%s) - T0 ))s $*"; }; export DEBIAN_FRONTEND=noninteractive HOME=/root PLAYWRIGHT_BROWSERS_PATH=/root/pw PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1; cd /root
nvidia-smi --query-gpu=name,memory.total,driver_version --format=csv,noheader; nproc; free -g | sed -n 2p; df -h /root | tail -1
apt-get install -y -qq git xz-utils unzip ffmpeg g++ libgomp1 python3-venv python3-pip libegl1 libgl1 libglvnd0 libgles2 libvulkan1 libxrender1 libxi6 libxkbcommon0 libsm6 libxxf86vm1 libxfixes3 libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 libgbm1 libpango-1.0-0 libcairo2 libasound2t64 libxcomposite1 libxdamage1 libxrandr2 fonts-liberation > /root/apt.log 2>&1 || tail -n 3 /root/apt.log; say "packages"
{ curl -sSL https://nodejs.org/dist/v22.24.0/node-v22.24.0-linux-x64.tar.xz | tar xJ && mv node-v22.24.0-linux-x64 node; export PATH=/root/node/bin:$PATH; mkdir -p pwk && cd pwk && npm i --silent playwright@1.62.1 > /root/pw.log 2>&1; npx playwright install chromium >> /root/pw.log 2>&1; ls -d /root/pw/chromium-*/chrome-linux*/chrome | tail -n 1 > /root/chrome.path; say "browser $(cat /root/chrome.path)"; } &
{ git clone -q --depth 1 --filter=blob:none --sparse -b $B https://github.com/solsolcol/encounters /root/enc && cd /root/enc && git sparse-checkout set src assets tools masters/v33.0 masters/v34.0 masters/up masters/stage docs/inventory docs/lens 2> /root/git.log; say "the project $(git log --oneline -1 | cut -c1-60)"; } &
{ curl -LsSf https://astral.sh/uv/install.sh | sh > /root/uv.log 2>&1; /root/.local/bin/uv venv -q --python 3.13 /root/bpyenv && /root/.local/bin/uv pip install -q --python /root/bpyenv/bin/python bpy==5.2.3 numpy scipy oidn pillow; say "blender $(/root/bpyenv/bin/python -c 'import bpy; print(bpy.app.version_string)' 2>&1 | tail -n 1)"; } &
{ python3 -m venv /root/mp && /root/mp/bin/pip install -q opencv-python-headless numpy scipy pillow > /root/mp.log 2>&1; say "python for pictures"; } &
wait; export PATH=/root/node/bin:$PATH; cd /root/enc; npm ci --ignore-scripts > /root/npm.log 2>&1; say "packages of the project"; npm run build > /root/build.log 2>&1; tail -n 1 /root/build.log; say "built: $(ls dist/assets 2>/dev/null | wc -l) files"
cat > /root/env.sh <<'E'
export PATH=/root/node/bin:$PATH CHROMIUM_PATH=$(cat /root/chrome.path) REAL_GPU=1 ENC_DIST=/root/enc/dist
export GPU_ARGS="--headless=new --ignore-gpu-blocklist --enable-gpu --use-gl=angle --use-angle=vulkan --enable-features=Vulkan,VulkanFromANGLE,DefaultANGLEVulkan --disable-vulkan-surface --disable-accelerated-2d-canvas"
E
say POD_READY
