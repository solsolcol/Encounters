cd /root/pla; cat > vall.sh <<'E'
#!/bin/bash
# vall.sh <tag> <chapter file> [CH=e5c4]: the check's own words on every film, both frames, eight at a time, in the background -> out/fc-<tag>-<film>[-phone].log, out/fc-<tag>.done
T=$1; F=$2; . /root/pla/env.sh; export CH=${CH:-e5c4}; rm -f /root/pla/out/fc-$T-*.log /root/pla/out/fc-$T.done; FI=${FILMS:-"fence turn endA endB endC endD endAhold"}
(setsid nohup bash -c 'cd /root/pla/fc; for x in desk phone; do for f in '"$FI"'; do echo $x $f; done; done | xargs -P 8 -L 1 bash -c '"'"'e=; [ $1 = phone ] && export FRAME=phone && e=-phone; LIST=1 STAND=1 timeout 300 node --max-old-space-size=3000 fc.mjs '$F' '$T'-$2 $2 > ../out/fc-'$T'-$2$e.log 2>&1'"'"' _; echo > /root/pla/out/fc-'$T'.done' > /dev/null 2>&1 &)
E
cat > vread.sh <<'E'
#!/bin/bash
# vread.sh <tag>: what vall found
cd /root/pla/out; for i in $(seq 1 ${W:-20}); do [ -f fc-$1.done ] && break; sleep 2; done; [ -f fc-$1.done ] && echo ALL DONE || echo "still at it: $(ls fc-$1-*.log | wc -l)"; grep -E " frames, |DID NOT|ERRORS" fc-$1-*.log | sed 's/^fc-[a-z0-9]*-//' | awk '{print $1,$3,$7,$8,$9,$10}' | cut -c1-90; grep -E "^ +(NEW|known) " fc-$1-*.log | sed 's/^fc-[a-z0-9]*-//' | cut -c1-150 | head -${L:-40}
E
chmod +x vall.sh vread.sh; ./vall.sh r /root/pla/out/e5c4.r.js; W=20 ./vread.sh r