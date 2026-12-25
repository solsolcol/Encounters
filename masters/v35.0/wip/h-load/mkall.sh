#!/bin/bash
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-load; cd $W; P1="A B C P E D Z"
ON="$P1" ONNEW=newP bash mkhand.sh 3 S; ON="$P1 S" ONNEW=newP NEW=newT bash mkhand.sh 4 T N M; ON="$P1 S T N M" ONNEW=newALL bash mkhand.sh 5 L; ON="$P1 S T N M L" ONNEW=newALL bash mkhand.sh 6 W G Q; NEW=newALL bash mkhand.sh 9 $P1 S T N M L W G Q; echo ALL MADE
