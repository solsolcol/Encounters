# var.sh <tag> <vars.json> <phone|desk> <moments...> : one moment, several ways of drawing it (mine, q)
. /root/env.sh; T=$1; V=$2; S=$3; shift 3; cd /root/heads/q; mkdir -p /root/heads/p/$T; D=; [ $S = desk ] && D=1
CHFILE=/root/heads/ch-q.js VARS=/root/heads/$V ENC_DIST=/root/heads/q/dist OUT=/root/heads/p/$T/$S DESK=$D timeout 1500 node tools/gpu/hvar.mjs e5c4 "$@" > /root/heads/p/$T/$S.txt 2>&1; echo RUN_DONE >> /root/heads/p/$T/$S.txt
