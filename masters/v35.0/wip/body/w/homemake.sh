#!/bin/bash
# homemake.sh : the same twenty at home, by the recipes themselves, into ag/body/fin
cd /tmp/claude-0/s/917798009212/scratchpad/ag/body/tree; export PY=/home/user/mpenv/bin/python; nice -n 10 sh masters/v32.0/people/arms.sh ../arms3 > ../w/hm-arms.log 2>&1 && nice -n 10 sh masters/v32.0/people/cloth.sh ../fin ../arms3 > ../w/hm-cloth.log 2>&1; cp ../arms3/p54ravi.glb ../arms3/p54mala.glb ../fin/; sha1sum ../fin/*.glb | awk '{print substr($1,1,12), $2}' | sed 's#../fin/##' > ../w/finsums.txt; echo HOME DONE; date
