#!/bin/bash
# put.sh <zip name> <lines the address must have been typed in: lk/<zip name>> <sha1 of the address> : sends it once, then forgets the address
cd /root/h-body; A=$(tr -d '\n' < lk/$1); [ "$(printf %s "$A" | sha1sum | cut -c1-12)" = "$2" ] || { echo "address mistyped: $(printf %s "$A" | wc -c) signs, $(printf %s "$A" | sha1sum | cut -c1-12)"; exit 1; }
curl -sS -o /dev/null -w '%{http_code}\n' -X PUT -H 'Content-Type: application/octet-stream' -H 'If-None-Match: *' --data-binary @$1.zip "$A"; rm -f lk/$1
