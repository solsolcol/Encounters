#!/bin/bash
# get.sh <link> <folder> : a tar of pictures home, unpacked
D=$(cd "$(dirname "$0")" && pwd)/pic/$2; mkdir -p $D; curl -sSf -m 200 -o $D/.t "$1" && tar xf $D/.t -C $D && rm -f $D/.t; find $D -type f | head -80
