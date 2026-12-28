# pic.sh <out tag> <moments...> : today's (o) and mine (n), a phone and a desktop, the same moments
. /root/env.sh; T=$1; shift; cd /root/heads; mkdir -p p/$T
for b in ${BUILDS:-o n}; do for s in ${SCREENS:-phone desk}; do (cd /root/heads/n; D=; [ $s = desk ] && D=1; ENC_DIST=/root/heads/$b/dist OUT=/root/heads/p/$T/$b-$s DESK=$D timeout 1500 node tools/gpu/hsame.mjs e5c4 "$@" > /root/heads/p/$T/$b-$s.txt 2>&1; echo "RUN_DONE $b $s" >> /root/heads/p/$T/$b-$s.txt) & done; done; wait; echo ALL_DONE > /root/heads/p/$T/done
