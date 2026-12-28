#!/bin/bash
# lanes.sh <phone|desk> <file.js> <out>: the stretches of the second judge's pairs, each with its own step
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; cd $W; S=$1 F=$2 O=$3
if [ $S = phone ]; then
  bash still.sh $F $O phone 0.2 endC=2.95-5.25 endA=34.55-36.85 intro=34.95-37.25 intro=28.15-30.45
  bash still.sh $F $O/b phone 0.15 intro=15.4-17.2 intro=21.85-23.6
  bash still.sh $F $O/c phone 0.6 endB=22.1-28.9
else
  bash still.sh $F $O desk 0.2 endC=2.95-5.25 endA=34.55-36.85 intro=34.95-37.25 home=3.55-5.85
  bash still.sh $F $O/b desk 0.15 intro=21.85-23.6
  bash still.sh $F $O/d desk 0.3 endC=7.55-10.95
  bash still.sh $F $O/c desk 0.6 endB=22.1-28.9
fi
