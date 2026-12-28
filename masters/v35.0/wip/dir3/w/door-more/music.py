# the door's music: its own take laid five times over itself under the longer film (it writes the two files into the copy's own assets)
import json,sys,os,subprocess
C=sys.argv[1]; p=C+'/masters/v31.0/sound/picks.json'; s=open(p,encoding='utf-8').read(); j=json.loads(s); e=j['u53mdoor']
q=C+'/masters/v31.0/sound/encode.py'; t=open(q,encoding='utf-8').read()
if 'def laid(' not in t:
    a="def fadein(w, secs):\n"; assert t.count(a)==1
    t=t.replace(a,'''def laid(w, pieces):
    # (28 Dec 2026) a piece longer than its take, from the take's own body: [[from, to, dB, d], ...] in the take's own seconds, one after another, each join an equal-power crossfade over d (into the piece after it)
    from scipy.io import wavfile
    sr, x = wavfile.read(w); x = x.astype(np.float32) / (32768.0 if x.dtype == np.int16 else 1.0); y, at = None, []
    for i, (a, b, g, d) in enumerate(pieces):
        q = x[int(round(a * sr)):int(round(b * sr))] * 10 ** (g / 20)
        if y is None: y = q; at.append(0.0)
        else:
            k = int(pieces[i - 1][3] * sr); f = np.linspace(0, 1, k, dtype=np.float32); f = f[:, None] if x.ndim > 1 else f; at.append(len(y) / sr - pieces[i - 1][3]); y = np.concatenate([y[:-k], y[-k:] * np.cos(f * np.pi / 2) + q[:k] * np.sin(f * np.pi / 2), q[k:]])
    wavfile.write(w, sr, y.astype(np.float32)); print(f'  laid {len(pieces)} times over itself: {len(y) / sr:.2f} s; its pieces begin at ' + ', '.join(f'{v:.2f}' for v in at), flush=True)
'''+a)
    a="def mus(n, src, af, fc=None, cuts=None, lim=None, out=None, fin=None, gain=None):\n    w = pre(src, n, af, fc); x = os.path.join(TMP, n + '_x.wav')\n"; assert t.count(a)==1
    t=t.replace(a,"def mus(n, src, af, fc=None, cuts=None, lim=None, out=None, fin=None, gain=None, lay=None):\n    w = pre(src, n, af, fc); x = os.path.join(TMP, n + '_x.wav')\n    if lay: laid(w, lay)\n")
    a="o.get('lim'), o.get('cut'), o.get('fadein'), o.get('gain'))"; assert t.count(a)==1,t.count(a); t=t.replace(a,"o.get('lim'), o.get('cut'), o.get('fadein'), o.get('gain'), o.get('lay'))"); open(q,'w',encoding='utf-8').write(t)
if 'lay' in e: print('music: there'); sys.exit(0)
for k in('cut','why_cut','splice','why_splice'): e.pop(k,None)
e['lay']=[[1.2,14.8,0,1.4],[0.3,7.8,4,1.2],[13.15,22.4,0,1.6],[0.4,7.8,7,1.4],[0.0,9.8,5,0]]; e['fadein']=0.8
e['why_lay']="v35.0 (28 Dec 2026, R300, R301): the door film told again is 42.3 s. The take laid five times over itself (its own seconds): 1.2 to 14.8 (its swell, 7.9 s, begins just before the thing comes, T.force 7.75), 0.3 to 7.8 (its drone and ticking under what he thinks), 13.15 to 22.4 (its second swell on his breath, T.blow 22.3), 0.4 to 7.8 (the drone again, under the two of them), 0 to 9.8 (and its first swell once more as it gathers, T.gather 40.3, into play). The quiet pieces lifted 4 to 7 dB, so that it is heard under talk (R58)"
ind=1 if s.startswith('{\n "') else 2; open(p,'w',encoding='utf-8').write(json.dumps(j,ensure_ascii=False,indent=ind)+('\n' if s.endswith('\n') else ''))
for d,x in(('audio','.mp3'),('audio-opus','.ogg')):
    f=C+'/assets/%s/u53mdoor%s'%(d,x)
    if os.path.exists(f): os.remove(f)       # (a hard link to the main copy's file: never written into)
r=subprocess.run(['/home/user/mpenv/bin/python','-I',C+'/masters/v31.0/sound/encode.py','u53mdoor'],capture_output=True,text=True,cwd=C); print((r.stdout+r.stderr)[-600:])
