H=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/heavy.sh
o() { [ -s npz/$1.npz ] || sh $H /home/user/mpenv/bin/python -I ourdraw.py $2 $3 $4 $5 npz/$1.npz $6 2>/dev/null; }
o o-ch-mir1 cheryl mirror 0 12 60,200; o o-ch-mir2 cheryl mirror 12 24 40; o o-ch-mir3 cheryl mirror 24 36; o o-ch-kn1 cheryl knock 0 12 60; o o-ch-kn2 cheryl knock 12 24 60; o o-za-op1 zavier open 5 17 60; o o-za-op2 zavier open 17 29; o o-za-D1 zavier D 0 12; o o-za-mb zavier mirror 0 12; o o-ck-op clerk open 62 74 60
echo OUR DONE
