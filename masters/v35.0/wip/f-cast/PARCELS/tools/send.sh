# send.sh <n> <files...> : home through my n-th address
N=$1; shift; tar cf /tmp/fcs$N.tar "$@" && curl -sS -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" -w 'sent %{http_code}\n' --data-binary @/tmp/fcs$N.tar "$(cat /root/fcast/u/r$N)" | tail -c 60; stat -c %s /tmp/fcs$N.tar
