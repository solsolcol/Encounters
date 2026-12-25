#!/bin/bash
export NODE_OPTIONS=; ENC_DIST=dist SLOW=6 node farm-with/limit.mjs "$@" 2>&1 | cut -c1-260
