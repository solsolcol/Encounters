# seem.sh <who> <glb> <out.jpg> <moment,moment,...> : a head's mouth at those of its two hundred moments
H=/tmp/claude-0/s/917798009212/scratchpad/ag/heads; D=$H/dump3/$1; mkdir -p $D; (cd /home/user/deps; node facedump.mjs $2 $D > $D/log.txt 2>&1); cd $H/tree; node tools/face/faceraw.mjs $2 $D >> $D/log.txt 2>&1 || tail -3 $D/log.txt; python3 - "$1" "$4" <<'P'
import json,sys
H='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/'; w,m=sys.argv[1:3]; J=json.load(open(H+'mo/moments-%s.json'%w)); json.dump(dict(names=J['names'],rec=[dict(tag='rest',w=[0]*len(J['names']))]+[dict(tag='m'+i,w=J['all'][int(i)]) for i in m.split(',')]),open(H+'dump3/%s/w.json'%w,'w'))
P
YAW=${YAW:-0} K=${K:-12} HW=${HW:-34} ASP=${ASP:-0.9} CY=${CY:--22} /home/user/mpenv/bin/python tools/face/facelook.py $3 $(echo $4 | sed 's/\([0-9][0-9]*\)/m\1/g') $D 2>&1 | tail -1
