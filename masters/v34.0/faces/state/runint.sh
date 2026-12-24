P=/home/user/mpenv/bin/python; V=../vid/int10.mp4
m() { [ -s npz/$1.npz ] || sh /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/heavy.sh $P -I measure.py $V $2 $3 npz/$1.npz 2>/dev/null; }
m i01-chris 0.3 27.4; m i02-ashley 30.2 35.4; m i03-emily 38.6 50.4; m i04-matt 53.8 62.4; m i05-jess 65.4 79.4; m i06-mike 82.8 92.8; m i07-sam 96.1 119.8; m i08-ashley 123.1 139.4; m i09-emily 143.2 161.4; m i10-jess 165.1 175.4; m i11-jess 178.8 191.4; m i12-sam 194.2 212.6
echo INT DONE
