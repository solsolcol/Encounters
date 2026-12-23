#!/bin/sh
# chain.sh: my runs one after another, each only with 4.6 GB free, tried again when the machine kills it (three labs and a probe is what this machine holds)
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; A=$S/ag/speed; cd /home/user/Encounters; export CHROMIUM_PATH=/opt/pw-browsers/chromium ENC_DIST=/home/user/e55-s167a
N0="$(cat $A/newk.txt)"; N1="$N0;w55cuts=assets/w55cuts.glb"
L=$A/chain-$$.log
go() { need=$1; out=$2; ok=$3; shift 3; mkdir -p $A/$out; for k in 1 2 3 4 5; do
    while [ $(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo) -lt $need ]; do sleep 5; done
    echo "$(date -u +%H:%M:%S) $out try $k" >> $L; env OUT=$A/$out "$@" > $A/$out/out.txt 2>&1; r=$?; echo "$(date -u +%H:%M:%S) $out exit $r" >> $L; grep -q "$ok" $A/$out/out.txt && return 0; sleep 8; done; return 1; }
for step in $*; do case $step in
  same) go 3200 same2 "page errors 0" AT=1.5,22.9,36.5,50.5,4.5,28.6,40.5,56 NEW="$N1" CHFILE=$A/e5c5b.js timeout 2000 sh tools/bslot.sh node tools/probes/e5c5same.mjs;;
  mine) go 1700 pmine2 "held at the end" NEW="$N1" CHFILE=$A/e5c5b.js T=0,112,1 timeout 2400 sh tools/bslot.sh node tools/probes/e5c5price.mjs;;
  base) go 1700 pbase2 "held at the end" NEW="$N0" CHFILE=$A/base.js T=0,112,1 timeout 2400 sh tools/bslot.sh node tools/probes/e5c5price.mjs;;
  gls) go 1700 gls "FIRST DRAWN IN THE FILM" NEW="$N1" CHFILE=$A/e5c5b.js COUNT=1 PHONE=1 DPR=0.5 CAP=1500 PRECAP=3000000 timeout 3000 sh tools/bslot.sh node tools/probes/glstate.mjs;;
  stall) go 1700 stallm "STALL\|AT THE END" NEW="$N1" CHFILE=$A/e5c5b.js COUNT=1 PHONE=1 DPR=0.5 CAP=900 timeout 2000 sh tools/bslot.sh node tools/probes/e5c5stall.mjs;;
  glsb) go 1700 glsb "FIRST DRAWN IN THE FILM" NEW="$N0" CHFILE=$A/base.js COUNT=1 PHONE=1 DPR=0.5 CAP=1500 PRECAP=3000000 timeout 3000 sh tools/bslot.sh node tools/probes/glstate.mjs;;
  stallb) go 1700 stallb "AT THE END" NEW="$N0" CHFILE=$A/base.js COUNT=1 PHONE=1 DPR=0.5 CAP=900 timeout 2000 sh tools/bslot.sh node tools/probes/e5c5stall.mjs;;
  live) go 1700 p167n "held at the end" T=0,112,1 timeout 2400 sh tools/bslot.sh node tools/probes/e5c5price.mjs;;
esac; done; echo "$(date -u +%H:%M:%S) CHAIN_DONE $*" >> $L
