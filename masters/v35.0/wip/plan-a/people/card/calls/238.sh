cd /root/pla; . env.sh; ./mk.sh 2>&1 | head -6 | cut -c1-200; cat > tryp.sh <<'E'
#!/bin/bash
# tryp.sh <tag> <TRY words or -> <chapter ...>: the standing check on older chapters as if they asked for the people, eight chapters at once -> out/tp-<tag>-<chapter>.{log,json}
. /root/pla/env.sh; T=$1; W=$2; shift 2; cd /root/pla/tip; export LEAN=/workspace/lp/lightpanda QUICK=1 PAGES=4 ENC_DIST=${D:-/root/pla/distt}; [ "$W" = - ] || export TRY=$W
printf '%s\n' "$@" | xargs -P ${AT:-7} -I{} bash -c 'CH={} OUT=/root/pla/out/tp-'$T'-{}.json timeout 500 node tools/filmcheck/filmcheck.mjs > /root/pla/out/tp-'$T'-{}.log 2>&1'; echo TRYP-DONE
E
chmod +x tryp.sh; ./bg.sh tp1 "./tryp.sh n5 people e4c2 e2c3 e4c1 e3c3"; for i in $(seq 1 22); do grep -q TRYP-DONE out/tp1.log 2>/dev/null && break; sleep 2; done; for c in e4c2 e2c3 e4c1 e3c3; do echo "== $c $(tail -n 1 out/tp-n5-$c.log | cut -c1-160)"; done; ls -la out/tp-n5* | awk '{print $5,$9}'