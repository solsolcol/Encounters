#!/bin/bash
# home.sh <tag> <link>: a storyboard brought home into <tag>/, a strip of every film and side, its wordless sheets
S=/tmp/claude-0/s/917798009212/scratchpad; D=$S/ag/dir; mkdir -p $D/$1 && cd $D/$1 && curl -sSf -o o.tar "$2" && tar xf o.tar && rm o.tar; PY=/home/user/mpenv/bin/python
for d in */; do f=${d%/}; [ -f $f/board.json ] || continue; [ -d $f/desk ] && $PY $D/w/strip.py $D/$1/$f desk $D/$1/$f-desk.jpg 4 420 | cut -c1-20; [ -d $f/phone ] && $PY $D/w/strip.py $D/$1/$f phone $D/$1/$f-phone.jpg 7 900 | cut -c1-20; $PY $D/w/silent.py $D/$1/$f $D/$1/silent-$f | tr '\n' ' '; echo; done; ls
