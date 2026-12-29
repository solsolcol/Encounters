# firelamp.sh <chapter>: WHAT CHAPTER 1'S FIRE DOES TO ANOTHER CHAPTER'S PICTURES (Chad's R345, 29 Dec 2026: "Is it because there is that issue from ep 1 chp 1 where the fire light stays on throughout the entire game? And alters all the lighting ?"): the same moments without that lamp (-0) and with it where it stood (-1); how much of each picture it changes is said in words. On a free machine: FARM_OUT
C=$1; W="opening=5,14,26,40 play=2 B=9"; OPTQ=film:0 AS=0 node tools/place/see.mjs $C $FARM_OUT $W > /dev/null 2>&1 &
JS="(() => { const E = window.__enc; let P = null; E.scene.traverse(o => { if (o.isPointLight && !P) P = o.constructor; }); if (!P) return 'no lamp to copy'; const l = new P(0xff7a26, 11.8, 16, 1.7); l.position.set(-1.2, 0.95, -7.5); E.scene.add(l); l.updateMatrixWorld(true); return 'fire on'; })()" OPTQ=film:0 AS=1 node tools/place/see.mjs $C $FARM_OUT $W 2>&1 | grep "JS\|DONE" &
wait; python3 -m pip install -q --break-system-packages pillow numpy > /dev/null 2>&1; python3 - "$C" <<'PY'
import sys,glob,os,numpy as np; from PIL import Image
c=sys.argv[1]; d=os.environ['FARM_OUT']
for f in sorted(glob.glob(f'{d}/{c}-*-0.jpg')):
    g=f[:-6]+'-1.jpg'
    if not os.path.exists(g): continue
    a,b=(np.asarray(Image.open(x).convert('RGB').resize((390,844)),float) for x in (f,g)); q=np.abs(a-b).max(2); print('FIRE',os.path.basename(f)[:-6],'changes %.0f in 100 of the picture, by %.0f of 255 there'%((q>10).mean()*100, q[q>10].mean() if (q>10).any() else 0))
PY
