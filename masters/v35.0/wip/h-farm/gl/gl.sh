#!/bin/bash
# three ways of drawing without a card, on one machine
sudo -n sh -c 'apt-get update -qq && apt-get install -y -qq mesa-vulkan-drivers libgl1-mesa-dri libegl1 libegl-mesa0 libgles2' > $FARM_OUT/apt.txt 2>&1; echo "apt: $? in ${SECONDS}s"; dpkg -l | awk '/mesa-vulkan|libgl1-mesa-dri/ {print $2,$3}'; ls /usr/share/vulkan/icd.d/
export VK_ICD_FILENAMES=$(ls /usr/share/vulkan/icd.d/lvp_icd*.json | head -1)
VK="--ignore-gpu-blocklist --enable-gpu --use-gl=angle --use-angle=vulkan --enable-features=Vulkan,VulkanFromANGLE,DefaultANGLEVulkan --disable-vulkan-surface"
GL="--ignore-gpu-blocklist --enable-gpu --use-gl=angle --use-angle=gl-egl --ozone-platform=headless"
for k in ch1 e2c1; do
  TAG=swift timeout 400 node farm-with/glbench.mjs $k 2>&1 | tail -n 2 | cut -c1-260
  TAG=lava REAL_GPU=1 GPU_ARGS="$VK" timeout 400 node farm-with/glbench.mjs $k 2>&1 | tail -n 2 | cut -c1-260
  TAG=llvmgl REAL_GPU=1 LIBGL_ALWAYS_SOFTWARE=1 EGL_PLATFORM=surfaceless GPU_ARGS="$GL" timeout 400 node farm-with/glbench.mjs $k 2>&1 | tail -n 2 | cut -c1-260
done
S=$SECONDS; node runtests.mjs title 2>&1 | tail -n 2; echo "title, swift: $((SECONDS-S)) s"; S=$SECONDS; REAL_GPU=1 GPU_ARGS="$VK" node runtests.mjs title 2>&1 | tail -n 2; echo "title, lava: $((SECONDS-S)) s"
