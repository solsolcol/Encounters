cd /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-capture/proof; rm -f all4b.log
for a in 1052 1063 1091 1001; do /home/user/mpenv/bin/python cal.py e-$a.npz cr-${a}_IEO_NEU_XX.npz cr-${a}_IEO_NEU_XX.npz cr-${a}_IEO_FEA_HI.npz cr-${a}_IEO_ANG_HI.npz cr-${a}_IEO_DIS_HI.npz cr-${a}_IEO_HAP_HI.npz cr-${a}_IEO_SAD_HI.npz; done > all4b.log 2>&1
echo DONE >> all4b.log
