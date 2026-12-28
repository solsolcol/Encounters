# mkmouths.sh : the seven speakers' (and the two silent ones') mouths, from nine/ to new/
cd /tmp/claude-0/s/917798009212/scratchpad/ag/heads
for w in ryan:p54ryanhf lily:p53lilyhf rose:p54rosehf benny:p54bennyhf jason:p54jasonhf meiling:p54meilinghf desmond:p53desmondhf; do n=${w%%:*}; f=${w##*:}; O="--show=3.0 --low=1.7"; case $n in lily|rose|benny) O="--show=2.9 --low=1.8";; desmond) O="--show=3.1 --low=1.7";; esac; node tree/tools/face/mouthnew.mjs nine/$f.glb new/$f.glb mo/moments-$n.json $O; done
