#!/bin/bash
# pics.sh <link> <name>: a run of pictures home from the card into w/<name>/pairs, sheets into w/<name>/
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; mkdir -p $D/w/$2 && cd $D/w/$2 || exit 1; curl -sSf -o x.tar "$1" && tar xf x.tar && rm -f $D/w/$2/x.tar; F=$(find . -name "*.jpg" | head -1 | xargs dirname); mv $F pairs 2>/dev/null; /home/user/mpenv/bin/python $D/w/sheets2.py $D/w/$2/pairs $D/w/$2
