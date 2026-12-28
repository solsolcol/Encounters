# pack.sh : the nine's lists laid in their files, from plain/ to packed/ and into my copy's assets
H=/tmp/claude-0/s/917798009212/scratchpad/ag/heads; cd $H; W=cheekPuff,jawLeft,jawRight,mouthLeft,mouthRight,foldNaso,foldCrow,foldNose,foldUnder,foldChin
for f in ${@:-p54ryanhf p53lilyhf p54rosehf p54bennyhf p54jasonhf p54meilinghf p53desmondhf p4malahf p4ravihf}; do node tree/tools/face/listpack.mjs plain/$f.glb packed/$f.glb --without=$W || exit 1; rm -f tree/assets/$f.glb; cp packed/$f.glb tree/assets/$f.glb; done
