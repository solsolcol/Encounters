"""things.py · THE OFFERINGS AS REAL MODELS (1 Jan 2027, Chad's R396: "the offerings near the burner needs to be replaced with real models"): one picture on white (src/offerings.png: mandarin oranges, huat kueh, ang ku kueh, a tin of ash and joss stubs, ElevenLabs flow Z6L889bwuBCGnOKuRApe, 190 of its credits), looked at, cut in four, each modelled by Meshy from its picture.
   python things.py ask | wait      (the key is not here: the proxy gives it)"""
import sys, os, json, time, base64, io, urllib.request; from PIL import Image; H = os.path.dirname(os.path.abspath(__file__)) + '/src/'; API = 'https://api.meshy.ai/openapi/v1/image-to-3d'; K = open('/root/.config/meshy/key').read().strip() if os.path.exists('/root/.config/meshy/key') else 'dummy'
CUT = dict(oranges=(120, 0, 620, 345), huat=(690, 5, 1195, 350), angku=(105, 350, 610, 665), josstin=(745, 340, 1140, 690)); J = H + 'jobs.json'
def call(u, d=None): return json.load(urllib.request.urlopen(urllib.request.Request(u, json.dumps(d).encode() if d else None, {'Authorization': 'Bearer ' + K, 'Content-Type': 'application/json'}), timeout=120))
if sys.argv[1] == 'ask':
    I = Image.open(H + 'offerings.png').convert('RGB'); R = json.load(open(J)) if os.path.exists(J) else {}
    for n, c in CUT.items():
        if n in R: continue
        a = I.crop(c); s = max(a.size); b = Image.new('RGB', (s + 60, s + 60), (255, 255, 255)); b.paste(a, ((s + 60 - a.width) // 2, (s + 60 - a.height) // 2)); b = b.resize((1024, 1024), Image.LANCZOS); b.save(H + n + '.png'); f = io.BytesIO(); b.save(f, 'PNG')
        R[n] = call(API, dict(image_url='data:image/png;base64,' + base64.b64encode(f.getvalue()).decode(), ai_model='latest', should_texture=True, enable_pbr=True, should_remesh=True, topology='triangle', target_polycount=dict(oranges=9000, huat=9000, angku=9000, josstin=12000)[n]))['result']; print(n, R[n]); json.dump(R, open(J, 'w'), indent=1)
else:
    R = json.load(open(J)); t0 = time.time(); left = dict(R)
    while left and time.time() - t0 < float(sys.argv[2] if len(sys.argv) > 2 else 500):
        for n, i in list(left.items()):
            o = call(API + '/' + i)
            if o['status'] == 'SUCCEEDED': open(H + n + '.glb', 'wb').write(urllib.request.urlopen(o['model_urls']['glb'], timeout=180).read()); print(n, 'home', os.path.getsize(H + n + '.glb') // 1024, 'KB', o.get('consumed_credits'), flush=True); del left[n]
            elif o['status'] in ('FAILED', 'CANCELED', 'EXPIRED'): print(n, o['status'], o.get('task_error')); del left[n]
        time.sleep(8)
    print('left', list(left))
