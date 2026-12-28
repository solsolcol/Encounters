#!/bin/bash
# get.sh <link> <folder>: a parcel from the card, unpacked here
mkdir -p "$2" && cd "$2" && curl -sSf -o x.tar "$1" && tar xf x.tar && rm x.tar && find . -type f | head -80 | tr '\n' ' '
