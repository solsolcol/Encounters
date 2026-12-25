#!/bin/sh
# layers.sh : the film file made again from the newest pushed one, my pieces laid by their own words: 4 = the line, the cards, the first sign, the flash; 6 = endings C and B on that
cd "$(dirname "$0")"; H=$(cat base.txt); git -C /home/user/Encounters show $H:masters/v33.0/parts/c_yfilm.js > layer/0.js; cp layer/0.js layer/4.js; python3 -I lay.py layer/4.js line act link || exit 1
rm -rf once/p; mkdir once/p; cp layer/4.js once/p/c_yfilm.js; python3 -I once/once.py once/p || exit 1; python3 -I once/knock-side.py once/p/c_yfilm.js || exit 1; cp once/p/c_yfilm.js layer/4.js; python3 -I kick.py layer/4.js || exit 1; python3 -I line2.py layer/4.js || exit 1; python3 -I desk.py layer/4.js || exit 1
for f in tree/masters/v33.0/parts/*.js; do cp $f bc/parts/; done; cp layer/4.js bc/parts/c_yfilm.js; python3 -I ../h-lens-bc/out/apply_bc.py bc/parts BC 2>&1 | tail -n 1 | cut -c1-120; cp bc/parts/c_yfilm.js layer/6.js; cp layer/${1:-6}.js tree/masters/v33.0/parts/.t && mv tree/masters/v33.0/parts/.t tree/masters/v33.0/parts/c_yfilm.js
cd tree; python3 -I masters/v33.0/assemble.py 2>&1 | tail -n 1 | cut -c1-70; node --check src/chapters/e5/e5c5.js && echo ok
