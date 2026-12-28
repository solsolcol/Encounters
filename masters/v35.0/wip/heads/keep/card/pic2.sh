# pic2.sh <out tag> <moments...> : the tip (p) and mine (q), a phone and a desktop, the same moments
. /root/env.sh; T=$1; shift; cd /root/heads; mkdir -p p/$T; rm -f p/$T/done
for b in ${BUILDS:-p q}; do for s in ${SCREENS:-phone desk}; do (cd /root/heads/q; D=; [ $s = desk ] && D=1; ENC_DIST=/root/heads/$b/dist OUT=/root/heads/p/$T/$b-$s DESK=$D timeout 1500 node tools/gpu/hsame.mjs e5c4 "$@" > /root/heads/p/$T/$b-$s.txt 2>&1; echo "RUN_DONE $b $s" >> /root/heads/p/$T/$b-$s.txt) & done; done; wait; echo ALL_DONE > /root/heads/p/$T/done
