#!/bin/bash
# draw.sh <draw list .json> <picture> [VIEWS] : poses written out by the layer's own code and drawn from their front and side
H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body; cd $H/run; rm -f $H/out/d-*.bin
DRAW="$(cat $1)" GRID=$H/run/g0.json SKINS='{}' SKOUT=$H/out/d Q=$H/run/q10.js ENC_DIST=/home/user/e55-hbody FACESJ=$H/out/faces2.json CHFILE=$H/out/ch-base.js ENG=$H/enc/src/faces/index.mjs timeout 115 node --max-old-space-size=5000 films.mjs - 2>&1 | grep -v "^(()=>\|^ *at \|^ *$" | cut -c1-200 | tail -4
VIEWS=${3:-0,90} ZOOM=${ZOOM:-1.25} BASE=${BASE:-0.62} /home/user/mpenv/bin/python skindraw.py $2 $(python3 -c "import json,sys; print(' '.join('$H/out/d-'+x[0]+'.bin' for x in json.load(open('$1'))))"); rm -f $H/out/d-*.bin
