# d.sh : DIR's shots with everybody's newest pieces and my newest heads: a copy of q with his copy's files laid over it
. /root/env.sh; cd /root/heads; exec > d.log 2>&1; date; rm -rf d; cp -al q d; cd d; rm -rf dist; (cd ../up/dm && find . -type f) | while read -r f; do mkdir -p "$(dirname "$f")"; cp --remove-destination "../up/dm/$f" "$f"; done
python3 -I tools/assemble.py --chapter e5c4 2>&1 | tail -3 | cut -c1-240; ENC_NOZIP=1 ENC_DISTLINK=1 npm run build > ../d-build.log 2>&1; echo "d BUILT $?"; cd ..; node door1.mjs /root/heads/d /root/heads/d/dist ch-d.js; date; echo D_DONE
