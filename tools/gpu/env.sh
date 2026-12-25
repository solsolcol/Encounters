# env.sh · WHAT EVERY JOB ON THE RENTED MACHINE IS GIVEN, IN ONE PLACE (sourced by every script here and by the queue before each job; /root/env.sh is a link to it). Change the browser's way of drawing here and nowhere else.
# VULKAN, never OpenGL (HUNT-WORLD, 24 Dec 2026): the card's OpenGL path leaves a whole thing (a face, a wall, the sofa, the sky) out of 1 or 2 pictures of every 100 without a word; 530 moments drawn twice on Vulkan: none different; one moment drawn 400 times: none missing; the same speed.
# --disable-accelerated-2d-canvas (HUNT-GONE, the same evening): on that path a page often opened with every picture PAINTED on a 2D canvas empty for its whole life (walls, ceilings, carpets, curtains pure black: 13 of 14 pages), with no error; painted in the page's own memory they are whole. Any film or picture made
# on Vulkan between 18:19 and 18:37 UTC of 24 Dec 2026 whose walls are black is thrown away. A quick test of a page: read one pixel of each map that is a canvas.
# (a machine made from the archive, up.sh, has node, the browser and the driver's store on its own disk; one made the old way reads the first two off the network disk)
if [ -x /root/node/bin/node ]; then export PATH=/root/node/bin:$PATH; else export PATH=/workspace/node/bin:$PATH; fi; export REAL_GPU=1
if [ -f /root/chrome.path ]; then export CHROMIUM_PATH=$(cat /root/chrome.path); elif [ -f /workspace/chrome.path ]; then export CHROMIUM_PATH=$(cat /workspace/chrome.path); fi
# EVERY BROWSER GOES THROUGH THE MACHINE'S DOOR (seat.sh: so many places and no more, whoever opens them)
if [ -n "$CHROMIUM_PATH" ] && [ -x /root/enc/tools/gpu/seat.sh ]; then export CHROME_REAL=$CHROMIUM_PATH CHROMIUM_PATH=/root/enc/tools/gpu/seat.sh; fi
export GPU_ARGS="--headless=new --ignore-gpu-blocklist --enable-gpu --use-gl=angle --use-angle=vulkan --enable-features=Vulkan,VulkanFromANGLE,DefaultANGLEVulkan --disable-vulkan-surface --disable-accelerated-2d-canvas"
# the build every tool reads unless told another (a tool without it looks for ./dist and finds nothing: three agents lost a run to that in one evening)
export ENC_DIST=${ENC_DIST:-/root/dist}
# THE DRIVER'S STORE OF COMPILED PROGRAMS WAS FULL (24 Dec 2026, evening: 1,025 MB at /workspace/.cache/nvidia, and one gigabyte is the driver's own limit): every new build's programs pushed the last ones out, and a page that finds its programs gone compiles them all again: 39 seconds of processor in the card's process where 11 are enough,
# and up to 20 seconds of waiting. Twelve gigabytes now, and nobody sweeps it. EVERY process that draws must have these two (one without them sweeps the store back to one gigabyte for all): so they stand here
export __GL_SHADER_DISK_CACHE_SIZE=12884901888 __GL_SHADER_DISK_CACHE_SKIP_CLEANUP=1; [ -d /root/nv/GLCache ] && export __GL_SHADER_DISK_CACHE_PATH=/root/nv      # (never one store for two machines: the network disk keeps whichever wrote last)
# THE LIBRARY OF A PAGE OF PLAIN NODE STANDS IN MEMORY (25 Dec 2026, H-FARM): home is the network disk here, and as one such page opens, Node reads 1,500 small files of it and looks 60,000 times for one that is not there: 14.6 s a check of one page, 11.3 with it in memory, half the kernel's part. Laid once a machine, by whoever comes first
L=/dev/shm/enc-net; if [ ! -d $L/node_modules/jsdom ] && [ -d "$HOME/.cache/enc-net/node_modules/jsdom" ] && [ ! -d "$HOME/.cache/enc-net.fetching" ]; then cp -r "$HOME/.cache/enc-net" $L.$$ 2> /dev/null && mv -T $L.$$ $L 2> /dev/null || rm -rf /dev/shm/enc-net.$$; fi; [ -d $L/node_modules/jsdom ] && export NET_SHELF=$L; unset L
# how many pages may be open at once on this machine (up.sh counts its cores)
[ -f /root/pages.sh ] && . /root/pages.sh
