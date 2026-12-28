# the recipe on all nine, three at a time, into final/ and tree/assets
H=/tmp/claude-0/s/917798009212/scratchpad/ag/heads; cd $H/tree; export PY=/home/user/mpenv/bin/python; rm -rf $H/final2; mkdir -p $H/final2
for g in "ryan meiling mala" "lily rose ravi" "benny jason desmond"; do (bash masters/v32.0/people/finish.sh ../nine ../final2 $g > $H/scratch/fin-$(echo $g | cut -d' ' -f1).txt 2>&1; echo "exit $?" >> $H/scratch/fin-$(echo $g | cut -d' ' -f1).txt) & done; wait; tail -qn 1 $H/scratch/fin-*.txt; ls -la $H/final2 | awk '{print $5,$9}'
