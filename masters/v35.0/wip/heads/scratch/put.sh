# put.sh <n> <file> : a file from here through my n-th address (one use each); prints its plain link
A=$(dirname "$0")/addr.txt; curl -sS -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" -w 'sent %{http_code}\n' --data-binary @"$2" "$(sed -n ${1}p $A | cut -d' ' -f1)" | tail -c 60; sed -n ${1}p $A | cut -d' ' -f2
