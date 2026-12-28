#!/bin/bash
# send.sh <file>: by the next of my addresses; prints the link
cd /tmp/claude-0/s/917798009212/scratchpad/ag/dir3/w; A=$(ls up/r* 2>/dev/null | sort -V | head -1); [ -n "$A" ] || { echo NO ADDRESS; exit 1; }; U=$(sed -n 1p $A); L=$(sed -n 2p $A)
C=$(curl -sS -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" -w '%{http_code}' --data-binary @$1 "$U"); [ "$C" = 200 ] && rm -f $A; echo "$C $(stat -c %s $1) bytes; $(ls up | wc -l) addresses left"; echo "$L"
