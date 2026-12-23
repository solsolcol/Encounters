# his side shots at the window: open, then a blink held a quarter, half and three quarters down
cd /home/user/Encounters/tools/lab; export LABHOME=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad
bl() { python3 - "$1" "$2" <<'PY'
import sys; sys.path.insert(0,'/home/user/Encounters/tools/lab'); from hot import *
lab,b=sys.argv[1:3]; print('blink',b,put(lab,"(()=>{ if(!window.BL0) window.BL0=blinkAt; const b=%s; blinkAt = b===null ? window.BL0 : () => b; return typeof blinkAt+' '+String(b); })()"%b,60)[:80],flush=True)
PY
}
L=$1; P=$2
bl $L 0; timeout 300 python3 xend.py $L A - "${P}w58=58;${P}w66=66"
bl $L 0.5; timeout 300 python3 xend.py $L A - "${P}h58=58;${P}h66=66"
bl $L null
echo SIDEDONE
