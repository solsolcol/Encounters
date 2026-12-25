sleep 8; cd /root && curl -sSf -o pla2.tgz https://d2ol7oe51mr4n9.cloudfront.net/user_3J53F2X7lSuZflZy3TcZYKjTgSA/<id>.tar && tar xzf pla2.tgz && cd pla && ls tree/src tree/src/people; ls /root/enc/node_modules/.bin/esbuild /root/farm/base/node_modules/.bin/esbuild 2>&1 | head; ls /root/enc/node_modules/three/package.json; cat > mk.sh <<'E'
#!/bin/bash
# mk.sh: the engine with my people -> out/game.js
. /root/pla/env.sh; cd /root/pla/tree && ln -sfn /root/enc/node_modules node_modules && node_modules/.bin/esbuild src/main.js --bundle --format=iife --outfile=/root/pla/out/game.raw.js --log-level=warning 2>&1 | head -5; cd .. && python3 -I mkgame.py out/game.raw.js dist out/game.new.js && mv out/game.new.js out/game.js
E
cat > t.sh <<'E'
#!/bin/bash
# t.sh <tag> <film ...>: build, then the motion check's own words on the nine's chapter (CHAPF: another file), desk; a film a process
T=$1; shift; /root/pla/mk.sh > /root/pla/out/mk.log 2>&1 || { cat /root/pla/out/mk.log; exit 1; }; . /root/pla/env.sh; cd /root/pla/fc; F=${CHAPF:-/root/pla/out/e5c4.nine.js}; for f in "$@"; do (LIST=1 timeout 300 node --max-old-space-size=3000 fc.mjs $F $T-$f $f > ../out/fc-$T-$f.log 2>&1) & done; wait
for f in "$@"; do grep -hE " frames, |DID NOT|ERRORS" ../out/fc-$T-$f.log | cut -c1-150; done; cd ../out; for f in "$@"; do grep -E "^ +(NEW|known) " fc-$T-$f.log | sed "s/^ */$f /"; done | awk '{k=$1" "$4" "$5; for(i=6;i<=NF;i++) if($i ~ /^(head|hips|handL|handR|footL|footR)$/) k=k" "$i; n[k]++; if($6+0>m[k]) m[k]=$6+0; t[k]=t[k]" "$3} END {for(k in n) print n[k], k, m[k], substr(t[k],1,110)}' | sort -rn | head -${L:-30}
E
chmod +x mk.sh t.sh; time ./t.sh a endA 2>&1 | tail -n 34