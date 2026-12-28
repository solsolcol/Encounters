# seenrows.sh <chapter> ... : the motion check's own rows of a chapter, both frames, with how many of their pictures a player sees (last.json's `seen`); kept in $FARM_OUT
for k in "$@"; do
  for f in phone desk; do
    if [ $f = phone ]; then FRAME=phone CH=$k PLAIN=1 PAGES=4 node tools/filmcheck/filmcheck.mjs > $FARM_OUT/$k-$f.txt 2>&1; L=tools/filmcheck/$k/last-phone.json; else CH=$k PLAIN=1 PAGES=4 node tools/filmcheck/filmcheck.mjs > $FARM_OUT/$k-$f.txt 2>&1; L=tools/filmcheck/$k/last.json; fi
    cp $L $FARM_OUT/$k-$f.json; echo "$k $f: $(tail -n 1 $FARM_OUT/$k-$f.txt | cut -c1-120)"
  done
done
exit 0
