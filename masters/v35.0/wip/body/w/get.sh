#!/bin/sh
# get.sh <name> <link id>: a folder fetched home into pic/<name>
cd /tmp/claude-0/s/917798009212/scratchpad/ag/body/pic; rm -rf $1; mkdir -p $1; curl -sSf -o $1.tar "https://d2ol7oe51mr4n9.cloudfront.net/user_3J53F2X7lSuZflZy3TcZYKjTgSA/$2.tar" && tar xf $1.tar -C $1 --strip-components=1 && rm $1.tar && ls -la $1 | awk '{print $5,$9}'
