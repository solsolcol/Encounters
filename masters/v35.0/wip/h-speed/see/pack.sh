#!/bin/sh
# pack.sh : everything changed, to be laid over the tip on the machine
cd /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/see; rm -f up.tgz; tar czf up.tgz -C t src/main.js tools/patchthree.mjs masters/v33.0/parts/b_world.js masters/v33.0/parts/a_head.js tools/gpu/unseen.mjs; ls -la up.tgz | awk '{print $5}'; sha1sum up.tgz | cut -c1-12
