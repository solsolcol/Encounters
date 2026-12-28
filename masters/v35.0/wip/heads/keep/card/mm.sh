# mm.sh <tag> : new mouths for the seven, laid in q's build, and photographed near at real moments; NOBUILD=1: photographs only
. /root/env.sh; T=$1; cd /root/heads; mkdir -p new m/$T; rm -f m/$T/done; exec > m/$T/log.txt 2>&1; date
if [ -z "$NOBUILD" ]; then cp in/w1-mouthnew.txt q/tools/face/mouthnew.mjs; cp in/w2-mouths.txt q/tools/gpu/mouths.mjs; python3 - <<'P'
import json
J=json.load(open('/root/heads/in/w3-moments.json'))
for n,v in J.items(): json.dump(v,open('/root/heads/new/mom-%s.json'%n,'w'))
P
for w in ryan:p54ryanhf lily:p53lilyhf rose:p54rosehf benny:p54bennyhf jason:p54jasonhf meiling:p54meilinghf desmond:p53desmondhf; do n=${w%%:*}; f=${w##*:}; O="--show=3.0 --low=1.7"; case $n in lily|rose|benny) O="--show=2.5 --low=1.8";; desmond) O="--show=2.8 --low=1.7";; esac; node q/tools/face/mouthnew.mjs /workspace/fcast/keep3/heads/$f.glb new/$f.glb new/mom-$n.json $O --quiet && cp --remove-destination new/$f.glb q/assets/$f.glb; done; sha1sum new/*.glb | cut -c1-60
cd q; rm -rf dist; ENC_NOZIP=1 ENC_DISTLINK=1 npm run build > ../q.log 2>&1; echo "q BUILT $?"; cd ..; node door1.mjs /root/heads/q /root/heads/q/dist ch-q.js; fi
cd q; for k in 0 1; do set -- "ryan lily rose jason" "benny meiling desmond"; [ $k = 1 ] && shift; (CHFILE=/root/heads/ch-q.js ENC_DIST=/root/heads/q/dist CH=e5c4 timeout 600 node tools/gpu/mouths.mjs /root/heads/m/$T /root/heads/in/w3-moments.json $1 > /root/heads/m/$T/run$k.txt 2>&1) & done; wait; date; echo ALL > /root/heads/m/$T/done
