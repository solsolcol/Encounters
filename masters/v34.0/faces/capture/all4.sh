cd /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-capture/proof
for a in 1052 1063 1091 1001; do /home/user/mpenv/bin/python cal.py d-$a.npz cr-${a}_IEO_NEU_XX.npz cr-${a}_IEO_NEU_XX.npz cr-${a}_IEO_FEA_HI.npz cr-${a}_IEO_ANG_HI.npz cr-${a}_IEO_DIS_HI.npz cr-${a}_IEO_HAP_HI.npz cr-${a}_IEO_SAD_HI.npz; done > all4.log 2>&1
for j in "1052 1 FEA_HI fear" "1063 1 FEA_HI fear" "1091 3 DIS_HI disgust" "1001 4 HAP_HI joy"; do set -- $j; /home/user/mpenv/bin/python strip.py d-$1.npz $2 cr-$1_IEO_$3.npz ../clips/$1_IEO_$3.flv ../pics/d-$1-$4.png 5; done >> all4.log 2>&1
echo DONE >> all4.log
