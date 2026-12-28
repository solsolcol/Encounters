#!/bin/bash
# quick7.sh: the engine bundled and the site put together again, without the checks: for a question only
cd /tmp/claude-0/s/917798009212/scratchpad/ag/him/t7; export ENC_NOZIP=1 ENC_DISTLINK=1; node_modules/.bin/esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=bundle.js > ../w/quick7.log 2>&1 && python3 build.py >> ../w/quick7.log 2>&1; echo "QUICK $? $(date -u +%H:%M:%S)" >> ../w/quick7.log
