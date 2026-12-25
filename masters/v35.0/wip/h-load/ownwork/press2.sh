#!/bin/bash
# press2.sh <env ...> : the presses, one page after another
export NODE_OPTIONS=; env "$@" ENC_DIST=dist node farm-with/pressanswer2.mjs 2>&1 | cut -c1-760
