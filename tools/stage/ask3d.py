"""ask3d.py · A THING NO FREE LIBRARY HAS, AND CODE CANNOT MAKE WELL, AS A REAL MODEL (R325: free ones first; his way: a checked picture on white, then Meshy's image-to-3D at its best and its own remesh). One picture may hold several things: each is cut out, set in the middle of a white square and modelled by itself.
   python tools/stage/ask3d.py ask <folder> <the picture in it> <name>=x0,y0,x1,y1:<triangles> ..      python tools/stage/ask3d.py wait <folder> [seconds]
   The jobs' numbers stand in <folder>/jobs.json, so a job asked once is never asked twice; each model comes home as <folder>/<name>.glb. (The key is not here: the proxy gives it.)"""
import sys, os, json, time, base64, io, urllib.request; from PIL import Image
API = 'https://api.meshy.ai/openapi/v1/image-to-3d'; K = open('/root/.config/meshy/key').read().strip() if os.path.exists('/root/.config/meshy/key') else 'dummy'; H = sys.argv[2].rstrip('/') + '/'; J = H + 'jobs.json'; R = json.load(open(J)) if os.path.exists(J) else {}
def call(u, d=None): return json.load(urllib.request.urlopen(urllib.request.Request(u, json.dumps(d).encode() if d else None, {'Authorization': 'Bearer ' + K, 'Content-Type': 'application/json'}), timeout=120))
if sys.argv[1] == 'ask':
    I = Image.open(H + sys.argv[3]).convert('RGB')
    for w in sys.argv[4:]:
        n, c = w.split('='); c, tris = c.split(':'); c = tuple(int(v) for v in c.split(','))
        if n in R: print(n, 'asked already', R[n]); continue
        a = I.crop(c); s = max(a.size); b = Image.new('RGB', (s + 60, s + 60), (255, 255, 255)); b.paste(a, ((s + 60 - a.width) // 2, (s + 60 - a.height) // 2)); b = b.resize((1024, 1024), Image.LANCZOS); b.save(H + n + '.png'); f = io.BytesIO(); b.save(f, 'PNG')
        R[n] = call(API, dict(image_url='data:image/png;base64,' + base64.b64encode(f.getvalue()).decode(), ai_model='latest', should_texture=True, enable_pbr=True, should_remesh=True, topology='triangle', target_polycount=int(tris)))['result']; print(n, R[n]); json.dump(R, open(J, 'w'), indent=1)
else:
    t0 = time.time(); left = {n: i for n, i in R.items() if not os.path.exists(H + n + '.glb')}
    while left and time.time() - t0 < float(sys.argv[3] if len(sys.argv) > 3 else 500):
        for n, i in list(left.items()):
            o = call(API + '/' + i)
            if o['status'] == 'SUCCEEDED': open(H + n + '.glb', 'wb').write(urllib.request.urlopen(o['model_urls']['glb'], timeout=180).read()); print(n, 'home', os.path.getsize(H + n + '.glb') // 1024, 'KB', o.get('consumed_credits'), 'credits', flush=True); del left[n]
            elif o['status'] in ('FAILED', 'CANCELED', 'EXPIRED'): print(n, o['status'], o.get('task_error')); del left[n]
        if left: time.sleep(8)
    print('left', list(left))
