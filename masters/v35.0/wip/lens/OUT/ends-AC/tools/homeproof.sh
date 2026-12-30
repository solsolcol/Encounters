cd /tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree; S=/tmp/claude-0/s/917798009212/scratchpad/ag/lens; export CHROMIUM_PATH=/opt/pw-browsers/chromium; rm -f $S/stest-*.txt $S/ftest.txt
ENC_NOZIP=1 ENC_DISTLINK=1 timeout 300 npm run build > $S/bld.log 2>&1; echo "BUILD_EXIT $?" >> $S/bld.log; [ -f dist/index.html ] || exit 1
rm -rf $S/dist6; cp -al dist $S/dist6
ENC_DIST=$S/dist6 sh tools/bslot.sh node tools/films/zz-ftest.mjs > $S/ftest.txt 2>&1; ENC_DIST=$S/dist6 sh tools/bslot.sh node tools/films/zz-stest.mjs > $S/stest-d.txt 2>&1; ENC_DIST=$S/dist6 PHONE=1 sh tools/bslot.sh node tools/films/zz-stest.mjs > $S/stest-p.txt 2>&1; echo PROOF_DONE >> $S/stest-p.txt
