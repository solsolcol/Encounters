#!/bin/bash
# dist.sh <name> <folder of bodies> [chapter file] : a build of its own with those bodies in it (hard links but for what is changed): /root/h-body/x/<name>/dist
D=/root/h-body/x/$1; rm -rf $D; mkdir -p $D; cp -al /root/h-body/t228/enc/dist $D/dist; for f in $2/*.glb; do b=$(basename $f .glb); t=$(ls $D/dist/assets | grep "^$b\.[0-9a-f]*\.glb$"); cp $f $D/dist/assets/.n && mv $D/dist/assets/.n $D/dist/assets/$t; done; if [ -n "$3" ]; then t=$(ls $D/dist/assets | grep "^e5c5\.[0-9a-f]*\.js$"); cp $3 $D/dist/assets/.n && mv $D/dist/assets/.n $D/dist/assets/$t; fi; echo $D/dist
