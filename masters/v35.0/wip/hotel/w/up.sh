#!/bin/bash
# up.sh <file>: a file to the card: PUT to the next address, prints the plain link (curl it there)
W=/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/w; L=$(head -1 $W/home.tsv); [ -n "$L" ] || { echo "NO ADDRESS"; exit 1; }; sed -i 1d $W/home.tsv
U=$(echo "$L" | cut -f1); K=$(echo "$L" | cut -f2)
C=$(curl -sS -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" -w '%{http_code}' --data-binary @"$1" "$U"); echo "$C $(stat -c %s "$1") $K left $(wc -l < $W/home.tsv)"
