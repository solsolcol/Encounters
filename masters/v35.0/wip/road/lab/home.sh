#!/bin/sh
# home.sh <link> : what the machine sent, laid in road/pic/<its folder>
cd /tmp/claude-0/s/917798009212/scratchpad/ag/road/pic && curl -sSf -o in.tar "$1" && mkdir -p in && tar xf in.tar -C in && cp -r in/root/road/* . && ls in/root/road && rm -r in in.tar
