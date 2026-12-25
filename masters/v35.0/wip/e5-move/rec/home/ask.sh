#!/bin/bash
# ask.sh <question.js> <chapter file> <TRY words>
. /root/env.sh; cd /root/e5n/tree; CH=${CH:-e4c5} ENC_DIST=/root/farm/base/dist CHFILE=$2 FRAME=$FRAME TRY="$3" timeout 300 node tools/filmcheck/ask.mjs $1 2>&1
