#!/bin/bash
# seex.sh <chapter> <film> <from> <to> <who> "<js of v (told), L (their body)>" [every]: anything inside the library, picture by picture
. /root/pla/env.sh; cd /root/pla/tip; export LEAN=/workspace/lp/lightpanda ENC_DIST=/root/pla/distd
TRY=people timeout 52 node tools/filmcheck/see.mjs $1 $2 $3 $4 "(() => { const L = W['$5'], Z = Object.entries(window.__enc.people().who).filter(([k, v]) => v && v.seen).map(([k, v]) => [Math.hypot(v.gp[0] - L.group.position.x, v.gp[1] - L.group.position.z), k, v]).sort((a, b) => a[0] - b[0])[0]; const v = Z && Z[2]; return v ? ($6) : 'unseen'; })()" ${7:-1}
