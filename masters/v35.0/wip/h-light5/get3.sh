#!/bin/bash
# get3.sh <index in ids3.txt> <folder> : what the card sent home by that address
cd "$(dirname "$0")"; I=($(cat ids3.txt)); mkdir -p $2; for k in 1 2 3; do curl -sS -o g$1.tar "https://d2ol7oe51mr4n9.cloudfront.net/user_3J53F2X7lSuZflZy3TcZYKjTgSA/${I[$1]}.tar"; tar tf g$1.tar > /dev/null 2>&1 && break; sleep 3; done; tar xf g$1.tar -C $2 2>/dev/null; rm -f g$1.tar; find $2 -type f | wc -l
