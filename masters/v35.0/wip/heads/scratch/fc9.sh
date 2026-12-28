# the nine through the face check, one at a time; a pass is written to pass.json
cd /tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree
for k in p54ryanhf p53lilyhf p54rosehf p54bennyhf p54jasonhf p54meilinghf p53desmondhf p4malahf p4ravihf; do FACE_JOBS=2 nice -n 5 sh tools/face/facecheck assets/$k.glb --sheet ../chk/$k-sheet.png > ../chk/$k.txt 2>&1; echo "$k exit $? $(grep 'limits held' ../chk/$k.txt)" >> ../chk/all.txt; done; echo ALL_DONE >> ../chk/all.txt
