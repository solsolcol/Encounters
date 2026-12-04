"""v30.0 · THE REELS FOR CHAD'S EAR (v10.6; v29.0's previews.py): one reel a music cue, every take in letter order, each
at -18 LUFS integrated (ffmpeg's ebur128, then one gain), 1.5 s of silence between; one reel a voice part (Darren, the
maker), every voice saying its two lines, each line at -18 LUFS; one reel for each wordless language. sound/previews/<name>.mp3, 192k.
    python3 -I masters/v30.0/sound/previews.py [voices|music|tongues]"""
import json, os, re, subprocess, sys, tempfile
R = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(R, 'previews'); os.makedirs(OUT, exist_ok=True)
T = tempfile.mkdtemp(prefix='u52rev_'); WHAT = sys.argv[1:] or ['voices', 'music', 'tongues']
def lufs(p):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1])
def norm(src, dst):
    pre = os.path.join(T, 'pre.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ar', '48000', '-ac', '2', pre], check=True)
    g = -18 - lufs(pre)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pre, '-af', f'volume={g:.2f}dB,alimiter=limit=0.95:level=false', '-ar', '48000', '-ac', '2', dst], check=True)
def reel(name, srcs):
    sil = os.path.join(T, 'sil.wav'); files = []
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', '1.5', sil], check=True)
    for i, s in enumerate(srcs):
        d = os.path.join(T, f'{name}_{i}.wav'); norm(s, d); files += [d, sil]
    lst = os.path.join(T, 'list.txt'); open(lst, 'w').write(''.join(f"file '{f}'\n" for f in files))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '192k', os.path.join(OUT, name + '.mp3')], check=True)
    print(name, len(srcs), 'parts', flush=True)
if 'voices' in WHAT:
    C = json.load(open(os.path.join(R, 'audition.json')))
    for who, o in C.items():
        reel(f'voice_{who}', [os.path.join(R, 'audition', f"{who}_{v['tag']}_{i + 1}.mp3") for v in o['voices'] for i in range(len(o['lines']))])
if 'music' in WHAT and os.path.exists(os.path.join(R, 'music.json')):
    for o in json.load(open(os.path.join(R, 'music.json'))):
        ks = [os.path.join(R, 'raw', f"{o['name']}_{c}.mp3") for c in 'abcd'[:o['takes']]]
        ks = [k for k in ks if os.path.exists(k)]
        if ks: reel(o['name'], ks)
if 'tongues' in WHAT and os.path.exists(os.path.join(R, 'tongues.json')):
    for o in json.load(open(os.path.join(R, 'tongues.json'))):
        ks = [os.path.join(R, 'raw', f"{o['name']}_{c}.mp3") for c in 'abcd']
        ks = [k for k in ks if os.path.exists(k)]
        if ks: reel(o['name'], ks)
