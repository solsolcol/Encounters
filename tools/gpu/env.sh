# env.sh · WHAT EVERY JOB ON THE RENTED MACHINE IS GIVEN, IN ONE PLACE (sourced by every script here and by the queue before each job; /root/env.sh is a link to it). Change the browser's way of drawing here and nowhere else.
# VULKAN, never OpenGL (HUNT-WORLD, 24 Dec 2026): the card's OpenGL path leaves a whole thing (a face, a wall, the sofa, the sky) out of 1 or 2 pictures of every 100 without a word; 530 moments drawn twice on Vulkan: none different; one moment drawn 400 times: none missing; the same speed.
export PATH=/workspace/node/bin:$PATH REAL_GPU=1
[ -f /workspace/chrome.path ] && export CHROMIUM_PATH=$(cat /workspace/chrome.path)
export GPU_ARGS="--headless=new --ignore-gpu-blocklist --enable-gpu --use-gl=angle --use-angle=vulkan --enable-features=Vulkan,VulkanFromANGLE,DefaultANGLEVulkan --disable-vulkan-surface"
