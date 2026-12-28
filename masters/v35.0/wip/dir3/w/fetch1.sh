#!/bin/bash
# fetch1.sh <link> <name>: a tar of pictures home, laid on sheets w/<name>/sheet-p.jpg and -d.jpg
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/w; mkdir -p $D/$2 && cd $D/$2 || exit 1; for i in 1 2 3 4 5 6; do curl -sSf -o a.tar "$1" 2>/dev/null && break; sleep 2; done; tar xf a.tar --strip-components=1 && rm a.tar; /home/user/mpenv/bin/python $D/sheet1.py $D/$2 $D/$2/sheet
