#!/bin/bash
# seat.sh · THE DOOR EVERY BROWSER ON A RENTED MACHINE GOES THROUGH (24 Dec 2026, H-FARM, MAIN's word: "make the limit the machine's own, not a request"). env.sh gives this file as the browser's own path (CHROMIUM_PATH): whoever starts a browser, by whatever tool, waits here until the machine has a place, and then BECOMES the browser.
#   WHY: these machines are sandboxes with a kernel of their own, and it is that kernel a crowd wears out. Measured on the 32-core one over 190 stretches of ten seconds, the real work of all pages together: 4 to 7 browsers open 5.1 cores, 8 to 11 3.9, 12 to 15 1.7, 16 to 43 between 1.3 and 2.0; the same chapter's walk took 200 s in the crowd and 20 s after it.
#   A PLACE IS A LOCK the browser itself holds (file handle 9), so it is given back the moment the browser ends, is stopped or dies: nothing to clear, nothing left behind. EIGHT places on 32 cores, six on 20 (`echo 10 > /root/seats` for another number, in force at once). One waits at the door at a time, the others behind it.
#   NOBODY WAITS WHO: is the release's own check (ENC_FIRST=1, all.sh), or a page of the pool (pool.mjs: it stands still until it is lent; whoever borrows it takes a place then, open.mjs: `seat.sh --hold`). While a release is on (/root/release.on, eight minutes at the most) nobody else is let in. After 25 minutes at the door one goes in all the
#   same: a crowd is slow, two scripts that wait for each other are dead. /dev/shm/enc-seats/log says who waited, and how long.
#   WHO GOES FIRST (MAIN, 25 Dec 2026: "a finale's piece before an older chapter's, always"; "a merging desk's asks belong at the very front of that door"): three doors, one behind another. 0: the desks that merge the finale (desk-a, desk-b, h-body, h-lens). 1: whatever else is the finale's. 2: whoever works for the older
#   chapters, and any command that names an older chapter and not e5c5. Whoever stands at a door goes in only while nobody stands at a better one. Told by the farm's rank (ENC_RANK: 0.x, 1 to 2, the rest), or else by the folder one stands in and the words of one's command. In half an hour hunt-gone's seventeen had held 39 minutes of
#   the first machine's places while the finale's last pieces waited 80; and a desk's test of the bag stood ten minutes behind older chapters' pictures.
D=${ENC_SEATS:-/dev/shm/enc-seats}; [ "$1" = --hold ] && HOLD=1; [ -n "$HOLD" ] || REAL=${CHROME_REAL:-$(cat /root/chrome.path 2> /dev/null || cat /workspace/chrome.path)}
go() { if [ -n "$HOLD" ]; then echo in; exec cat > /dev/null; fi; exec "$REAL" "$@"; }
[ -n "$ENC_FIRST" ] && go "$@"; case " $* " in *enc-pool-*) go "$@";; esac
N=$(cat /root/seats 2> /dev/null); [ -n "$N" ] || { C=$(grep -c "^processor" /proc/cpuinfo); N=$(( C / 4 )); [ "$N" -ge 6 ] || N=6; }
W=1; A=" $PWD/ $(tr '\0' ' ' < /proc/$PPID/cmdline 2> /dev/null | cut -c1-900) "; case "$ENC_RANK" in 0*) W=0;; 1*|2|2.0) W=1;; [2-9]*) W=2;; *) case "$A" in
  */desk-[ab]/*|*/d[ab]/*|*/ad/*|*/h-body/*|*/h-lens*) W=0;; *plan-[abc]/*|*/pl[abc]/*|*/cam/*|*l-cam/*|*hunt-gone/*|*l-net/*|*/root/net/*|*l-tools/*|*f-cast/*|*fcast/*|*e5move/*|*e5-move/*|*e5c4move/*|*e5c4-move/*) W=2;;
  *) [[ $A != *e5c5* && $A =~ [^a-z0-9](ch[1-5]|e[2-4]c[1-5]|e5c[1-4])[^a-z0-9] ]] && W=2;; esac;; esac
better() { [ $W -ge 1 ] && { flock -n 6 || return 0; flock -u 6; }; [ $W -ge 2 ] && { flock -n 8 || return 0; flock -u 8; }; return 1; }      # (somebody stands at a better door)
mkdir -p $D; exec 6>> $D/door0 7>> $D/door2 8>> $D/door; case $W in 0) flock 6;; 1) flock 8;; 2) flock 7;; esac; while :; do
  if better && [ $SECONDS -le 1500 ]; then sleep 0.4; continue; fi
  if [ -z "$(find /root/release.on -mmin -8 2> /dev/null)" ]; then for (( i = 1; i <= N; i++ )); do exec 9>> $D/$i; if flock -n 9; then exec 6>&- 7>&- 8>&-; [ $SECONDS -gt 1 ] && echo "$(date -u +%H:%M:%S) $$ place $i after $SECONDS s: $(tr '\0' ' ' < /proc/$PPID/cmdline | cut -c1-140)" >> $D/log; go "$@"; fi; done; fi
  if [ $SECONDS -gt 1500 ]; then exec 6>&- 7>&- 8>&- 9>&-; echo "$(date -u +%H:%M:%S) $$ no place in 25 minutes: in all the same" >> $D/log; go "$@"; fi; sleep 0.4; done
