#!/bin/bash
# get.sh <folder> <link>: a board's pictures brought home
S=/tmp/claude-0/s/917798009212/scratchpad/ag/lens; mkdir -p $S/$1 && cd $S/$1 && curl -sSf -o b.tar "$2" && tar xf b.tar && rm b.tar && ls | tr '\n' ' '
