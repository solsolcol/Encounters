#!/bin/bash
# waitnew.sh <seconds> [log to wait for its _EXIT line] : until a maker's cut is newer than the last look, or a check has ended
cd "$(dirname "$0")"; F="../h-light3/out*/LIGHT.diff ../h-body/give/second.diff ../h-lens-ad/out/AD-over-*.diff"; now() { ls -la --time-style=+%d-%H:%M $F 2>/dev/null | awk '{print $6,$5,$7}' | sort; }
[ -f .seen ] || now > .seen; for i in $(seq 1 $(( $1 / 5 ))); do now > .now; if ! cmp -s .seen .now; then echo "NEW:"; diff .seen .now | grep "^>" && { cp .now .seen; exit 0; }; cp .now .seen; fi; [ -n "$2" ] && grep -q "_EXIT" "$2" 2>/dev/null && { echo "ENDED: $2"; tail -n 9 "$2" | cut -c1-240; exit 0; }; sleep 5; done; echo "nothing new"
