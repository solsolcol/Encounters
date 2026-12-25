#!/bin/bash
# get4.sh <n38|n39|n40|m16> <folder> : what a card sent home by one of the four ways left
cd "$(dirname "$0")"; case $1 in n*) i=$(sed -n "$((${1#n}-20))p" ids2.txt);; m*) i=$(sed -n "${1#m}p" ids3.txt);; u*) i=$(sed -n "${1#u}p" ids4.txt);; esac; mkdir -p $2; for k in 1 2 3; do curl -sS -o g$1.tar "https://d2ol7oe51mr4n9.cloudfront.net/user_3J53F2X7lSuZflZy3TcZYKjTgSA/$i.tar"; tar tf g$1.tar > /dev/null 2>&1 && break; sleep 3; done; tar xf g$1.tar -C $2 2>/dev/null; rm -f g$1.tar; ls $2 | head -3
