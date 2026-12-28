#!/bin/bash
# get.sh <link> <folder>: a parcel from the card, unpacked here
mkdir -p $2 && cd $2 && curl -sSf -o x.tar "$1" && tar xf x.tar --strip-components=1 && rm x.tar && ls | head -60 | tr '\n' ' '
