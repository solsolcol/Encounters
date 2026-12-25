#!/bin/bash
# one harness drawn, and with nothing drawn, on the same build: its two answers line by line
f=$(grep -o "name: '$1', *file: '[^']*'" runtests.mjs | sed "s/.*file: '//;s/'//"); [ -n "$f" ] || exit 2
s=$SECONDS; timeout 1500 node $f > $FARM_OUT/draw.txt 2>&1; a=$?; A=$((SECONDS-s)); s=$SECONDS; NODE_OPTIONS=$NODRAW timeout 1500 node $f > $FARM_OUT/nodraw.txt 2>&1; b=$?; B=$((SECONDS-s))
python3 -I - "$1" $a $A $b $B $FARM_OUT <<'E'
import sys,re
n,a,A,b,B,o=sys.argv[1:]; N=lambda f:[re.sub(r'-?\d+(\.\d+)?(e-?\d+)?','#',re.sub(r'\s+',' ',l)).strip() for l in open(o+'/'+f,errors='replace').read().split('\n') if l.strip()]
x,y=N('draw.txt'),N('nodraw.txt'); from collections import Counter; p,q=Counter(x),Counter(y); d=list((p-q).elements()); e=list((q-p).elements())
for l in d[:10]: print('  drawn only  ',l[:230])
for l in e[:10]: print('  undrawn only',l[:230])
print(f'{n}: drawn exit {a} in {A} s, undrawn exit {b} in {B} s; {len(x)} lines, {len(d)+len(e)} differ')
sys.exit(0 if a==b=='0' and not d and not e else 1)
E
