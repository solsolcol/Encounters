#!/bin/bash
export NODE_OPTIONS=; for c in ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c3 e3c4 e3c5 e4c1 e4c2 e4c3 e4c4 e4c5 e5c1 e5c2 e5c3 e5c4; do CH=$c SLOW=4 TOP=5 ENC_DIST=dist timeout 240 node farm-with/buildcost.mjs 2>&1 | cut -c1-200; done
