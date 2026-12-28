#!/bin/bash
# go14.sh : WHERE THE WAIT GOES (MAIN's question of 01:16): build 216 as it is and with the title's work, in builds whose functions keep their names, profiled from the press to the first picture; the finale from its title, and episode 5 chapter 4 from the chapter before
source /root/env.sh; H=/root/h-load; O=$H/out/w14; mkdir -p $O; cd $H; T=ebc8a20f348977c441325aa2ef510b268d4ddbc0
[ -d m13/dist ] || { NODBG=1 bash kit/mk.sh m13 $T prof > m13.mk.txt 2>&1; NODBG=1 bash kit/mk.sh mh13 $T prof PATCH h13.diff > mh13.mk.txt 2>&1; }; grep -h "BUILD_EXIT\|NOT LAID\|NO SUCH\|MARK\|marks in" m13.mk.txt mh13.mk.txt | tee $O/built.txt
go() { local t=$1 n=$2; shift 2; (cd $H/$t; env "$@" ENC_DIST=$H/$t/dist OUT=$O/$n timeout 1700 node loadprof.mjs > $O/$n.log 2>&1; TOP=14 node $H/kit/where.mjs $O/$n > $O/$n.txt 2>&1); }; export -f go; export H O
printf '%s\n' "m13 e5c5-4a SLOW=4" "m13 e5c4-4a SLOW=4 CH=e5c4 FROM=e5c3" "mh13 e5c5-new-4a SLOW=4" "m13 e5c5-1a SLOW=1" "m13 e5c4-1a SLOW=1 CH=e5c4 FROM=e5c3" "m13 e5c5-6a SLOW=6" "m13 e5c4-6a SLOW=6 CH=e5c4 FROM=e5c3" "m13 e5c5-4net SLOW=4 NET=40" "m13 e5c5-4b SLOW=4" "m13 e5c4-4b SLOW=4 CH=e5c4 FROM=e5c3" "mh13 e5c5-new-4w SLOW=4 WAIT=3000" "mh13 e5c4-new-4a SLOW=4 CH=e5c4 FROM=e5c3" | xargs -P 2 -L 1 bash -c 'go "$@"' _
echo DONE > $O/told
