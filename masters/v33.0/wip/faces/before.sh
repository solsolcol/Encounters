cd /home/user/Encounters/tools/lab; export LABHOME=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; L=$1
timeout 400 python3 fshots.py $L o 12.5,36.2
timeout 600 python3 xend.py $L C - "s4=4;s5=5;s6=6;s7=7.5;s9=9;w128=128;w134=134;w141=141"
timeout 400 python3 xend.py $L A - "a9=9;a11=11"
timeout 400 python3 xend.py $L D - "d9=9;d11=11;d13=13;d18=18"
timeout 300 python3 xend.py $L B - "b130=130"
echo ALLDONE
