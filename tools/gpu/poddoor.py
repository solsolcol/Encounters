"""poddoor.py · THE LOCKED DOOR OF THE RENTED CARD (29 Dec 2026, Chad's own RunPod account: R352, R353). Runs on the machine itself: takes a piece of work, says how far it is, hands files over; only to whoever holds the key made for this one machine. AND IT SWITCHES THE MACHINE OFF ITSELF when nobody has asked anything and no work has run for IDLE minutes: money is never spent on a card that stands still. Started by pod.py, never by hand."""
import http.server, os, subprocess, threading, hmac, urllib.parse, urllib.request, json, time
K = os.environ['ENC_KEY']; J = '/root/jobs'; os.makedirs(J, exist_ok=True); IDLE = float(os.environ.get('IDLE', 25)) * 60; last = [time.time()]; busy = {}
class H(http.server.BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    def log_message(s, *a): pass
    def out(s, b, c=200, t='text/plain'):
        b = b if isinstance(b, bytes) else str(b).encode(); s.send_response(c); s.send_header('content-type', t); s.send_header('content-length', str(len(b))); s.end_headers(); s.wfile.write(b)
    def ok(s):
        if hmac.compare_digest(s.headers.get('x-key', ''), K): last[0] = time.time(); return True
        s.out('no', 403); return False
    def q(s): u = urllib.parse.urlparse(s.path); return u.path, {k: v[0] for k, v in urllib.parse.parse_qs(u.query).items()}
    def body(s):
        n = int(s.headers.get('content-length') or 0); r = b''
        while len(r) < n:
            c = s.rfile.read(min(1 << 20, n - len(r)))
            if not c: break
            r += c
        return r
    def do_GET(s):
        if not s.ok(): return
        p, q = s.q()
        if p == '/log':
            f = f"{J}/{os.path.basename(q['id'])}"; t = open(f + '.log', 'rb').read()[int(q.get('from', 0)):] if os.path.exists(f + '.log') else b''; c = open(f + '.code').read().strip() if os.path.exists(f + '.code') else ''; return s.out(json.dumps({'code': c, 'log': t[-60000:].decode('utf8', 'replace')}))
        if p == '/file':
            f = q['path']
            if not os.path.isfile(f): return s.out('none', 404)
            z = os.path.getsize(f); a = int(q.get('at', 0)); h = open(f, 'rb'); h.seek(a); return s.out(h.read(int(q.get('n', z))), 200, 'application/octet-stream')
        if p == '/size': f = q['path']; return s.out(os.path.getsize(f) if os.path.isfile(f) else -1)
        s.out('here, at work: ' + ' '.join(busy))
    def do_POST(s):
        if not s.ok(): return
        p, q = s.q(); b = s.body()
        if p == '/run':
            i = os.path.basename(q.get('id') or str(int(time.time() * 1000))); f = f'{J}/{i}'; open(f + '.sh', 'wb').write(b)
            if os.path.exists(f + '.code'): os.remove(f + '.code')
            def go():
                busy[i] = 1; r = subprocess.run(['bash', f + '.sh'], stdout=open(f + '.log', 'wb'), stderr=subprocess.STDOUT, cwd='/root'); open(f + '.code', 'w').write(str(r.returncode)); busy.pop(i, None); last[0] = time.time()
            threading.Thread(target=go, daemon=True).start(); return s.out(i)
        if p == '/file': f = q['path']; os.makedirs(os.path.dirname(f), exist_ok=True); h = open(f, 'ab' if q.get('more') else 'wb'); h.write(b); return s.out(len(b))
        s.out('?', 404)
def watch():
    while True:
        time.sleep(30)
        if busy or time.time() - last[0] < IDLE: continue
        try: urllib.request.urlopen(urllib.request.Request('https://api.runpod.io/graphql', json.dumps({'query': 'mutation { podTerminate(input: { podId: "%s" }) }' % os.environ.get('RUNPOD_POD_ID', '')}).encode(), {'content-type': 'application/json', 'authorization': 'Bearer ' + os.environ.get('RUNPOD_API_KEY', ''), 'user-agent': 'encounters'}), timeout=30).read()
        except Exception as e: print('could not switch off', e, flush=True)
threading.Thread(target=watch, daemon=True).start(); http.server.ThreadingHTTPServer(('0.0.0.0', 8888), H).serve_forever()
