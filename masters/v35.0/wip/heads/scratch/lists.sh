# (only the last step, on the files as they are: the same bytes the recipe gives)
H=/tmp/claude-0/s/917798009212/scratchpad/ag/heads; cd $H/tree; mkdir -p $H/final2; 
one() { p=$1; f=$2; h=$3; node tools/listsin.mjs $H/final/$f.glb $H/final2/$f.a --tall=$h > /dev/null; node tools/face/halve.mjs $H/final2/$f.a $H/final2/$f.b; node tools/listsin.mjs $H/final2/$f.b $H/final2/$f.glb --tall=$h; rm $H/final2/$f.a $H/final2/$f.b; L=$H/final/p54$p.glb; [ -f $L ] || L=assets/p54$p.glb; node tools/listsin.mjs $L $H/final2/p54$p.glb --tall=$h --depth; }
export -f one; export H
printf '%s\n' "ryan p54ryanhf 1.72" "lily p53lilyhf 1.51" "rose p54rosehf 1.54" "benny p54bennyhf 1.66" "jason p54jasonhf 1.68" "meiling p54meilinghf 1.62" "desmond p53desmondhf 1.71" "mala p4malahf 1.57" "ravi p4ravihf 1.69" | xargs -P 4 -L 1 bash -c 'one $0 $1 $2'
