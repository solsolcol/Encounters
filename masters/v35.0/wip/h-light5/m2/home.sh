#!/bin/bash
# home.sh <way> <folder> <what...> : some files packed and sent home by one of the ways left
cd /root/h-light; w=way/$1; d=$2; shift 2; tar cf h.tar -C $d "$@"; for i in 1 2 3 4; do c=$(curl -sS -o /dev/null -X PUT -H 'Content-Type: application/octet-stream' -H 'If-None-Match: *' -w "%{http_code}" --upload-file h.tar "$(cat $w)"); echo "$c $(stat -c %s h.tar)"; case $c in 200|412) rm -f $w; break;; esac; sleep 2; done; rm -f h.tar
