# the game's own renderer (tools/probes/mixrender.mjs) with the two things it leaves out: the hush on the background bus at the glass (main.js kitHush: a low-pass, 18 kHz down to hz, Q 0.7, followed at 30 ms), and the sum written
# to a file. Nothing else of it is touched.
#   python3 mkmix.py <out.mjs>      then, from the repo: ENC_DIST=<the build> CH=e5c5 CHFILE=<the chapter with the bridge as its opening: mkch.sh> FILM='opening film' BEDS=<beds.json> WAV=<out, no extension> node <out.mjs>
import json,sys,os
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../../..'))+'/'; OUT=os.path.abspath(sys.argv[1])
s=open(R+'tools/probes/mixrender.mjs',encoding='utf-8').read()
def rep(a,b):
    global s; assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const bg = ctx.createGain(); bg.connect(dest);","const bg = ctx.createGain(); { const T = " + json.dumps({'cross':10.9,'first':14.6}) + ", a = T.cross + 0.08, bb = T.cross + 0.5, c = T.cross + 1.6, d = T.first + 0.3, lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.7; const hz0 = 18000, hz1 = 320, U = (t) => 0.92 * (t < a ? 0 : t < bb ? (t - a) / (bb - a) : t < c ? 1 : t < d ? 1 - (t - c) / (d - c) : 0);\n        /* in the game the filter is in the path only while the hush is on; here the bus goes round it by a switch at the same moments */\n        const on = ctx.createGain(), off = ctx.createGain(); on.gain.setValueAtTime(0, 0); off.gain.setValueAtTime(1, 0); on.gain.setValueAtTime(1, a); off.gain.setValueAtTime(0, a); on.gain.setValueAtTime(0, d); off.gain.setValueAtTime(1, d);\n        lp.frequency.setValueAtTime(hz0, 0); for (let t = a; t < d; t += 1 / 60) lp.frequency.setTargetAtTime(hz0 * Math.pow(hz1 / hz0, U(t)), t, 0.03); bg.connect(off); off.connect(dest); bg.connect(lp); lp.connect(on); on.connect(dest); }")
rep("const V = await render('voice'), B = await render('bg'), M = await render('music'), ALL = await render('all');","const V = await render('voice'), B = await render('bg'), M = await render('music'), ALL = await render('all');\n    if (window.__keep) window.__keep = { all: ALL, voice: V, bg: B, music: M };")
rep("const r = await p.evaluate(async ({ cues, fades,","await p.evaluate(() => { window.__keep = true; });\n  const r = await p.evaluate(async ({ cues, fades,")
rep("from '../../testlib.mjs'","from '"+R+"testlib.mjs'"); rep('createRequire(import.meta.url)',"createRequire('"+R+"tools/probes/mixrender.mjs')")
open(OUT,'w',encoding='utf-8').write(s); print('written',OUT)
