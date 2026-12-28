#!/bin/bash
# each check of the desk on its own, timed
cd /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/desk/t0 || exit 1; O=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/w/lift; export ENC_DIST=$PWD/dist; : > $O/times.txt
t() { n=$1; shift; S=$(date +%s); "$@" > $O/$n.txt 2>&1; echo "$n exit $? $(( $(date +%s)-S )) s · $(grep -v "^ *$" $O/$n.txt | tail -n 1 | cut -c1-150)" >> $O/times.txt; }
t chaptertest timeout 200 node chaptertest.mjs
t faces timeout 200 node tools/face/lates.mjs
t inventory timeout 400 node tools/inventory.mjs e5c4 --run --brief
t motion-desk env PLAIN=1 CH=e5c4 PAGES=2 timeout 600 node tools/filmcheck/filmcheck.mjs
t motion-phone env PLAIN=1 FRAME=phone CH=e5c4 PAGES=2 timeout 600 node tools/filmcheck/filmcheck.mjs
t net timeout 900 node tools/net/net.mjs against e5c4 --build dist --from /home/user/e55-s227a --jobs 1
echo DONE >> $O/times.txt
