#!/bin/bash
# get.sh <index of the address> <folder> : what the machine sent home by that address, unpacked
cd "$(dirname "$0")"; I=($(cat ids.txt) $(cat ids2.txt)); mkdir -p $2; for k in 1 2 3 4 5 6 7 8; do curl -sS -o h$1.tar "https://d2ol7oe51mr4n9.cloudfront.net/user_3J53F2X7lSuZflZy3TcZYKjTgSA/${I[$1]}.tar"; tar tf h$1.tar > /dev/null 2>&1 && break; sleep 3; done; tar xf h$1.tar -C $2; rm -f h$1.tar; find $2 -type f | wc -l
