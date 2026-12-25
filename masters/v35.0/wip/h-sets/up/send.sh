#!/bin/bash
# send.sh <file>: to the card by the next free place (3 up); prints its number. There: bash /root/h-sets/up/get.sh <n> <where>
cd "$(dirname "$0")"; n=$(( $(cat low 2>/dev/null || echo 2) + 1 )); echo $n > low; curl -sS -o /dev/null -w "%{http_code} " -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" --data-binary @"$1" "$(sed -n ${n}p put.txt)"; echo "sent as $n"
