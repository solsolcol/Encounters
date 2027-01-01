#!/usr/bin/env python3
"""pod.py · A GRAPHICS CARD ON CHAD'S OWN RUNPOD ACCOUNT, FROM HERE (29 Dec 2026, his R352 "how do i rent the 4090?" and R353 "Key ready": a tenth of what Higgsfield's asks). His key is held by this session's environment and laid on the requests by itself: no file holds it, none is ever printed. One machine at a time; what it is doing and its own lock's key stand in $POD_HOME/pod.json (outside the project: the project is public). NOTHING PRIVATE GOES THERE: only the public project and what it makes.
     python3 -I tools/gpu/pod.py bal                               what is left, and what is on
     python3 -I tools/gpu/pod.py up [card] [hours at the most]      rents (default: NVIDIA GeForce RTX 4090, at most 5 hours: then it ends by itself; and 25 minutes with nothing to do end it too)
     python3 -I tools/gpu/pod.py run <name> "<commands>"            a piece of work begun; it goes on by itself
     python3 -I tools/gpu/pod.py wait <name> [seconds]              its words so far, and whether it has ended (END <code>)
     python3 -I tools/gpu/pod.py put <file here> <file there>  ·  get <file there> <file here>
     python3 -I tools/gpu/pod.py down                              off, and what it cost"""
import sys, os, json, time, base64, secrets, urllib.request, urllib.parse, datetime
HOME = os.environ.get('POD_HOME') or '/tmp/claude-0/s/917798009212/scratchpad'; ST = os.path.join(HOME, 'pod.json'); HERE = os.path.dirname(os.path.abspath(__file__)); UA = {'user-agent': 'encounters', 'content-type': 'application/json'}
def ask(q):
    J = json.load(urllib.request.urlopen(urllib.request.Request('https://api.runpod.io/graphql', json.dumps({'query': q}).encode(), UA), timeout=60))
    if J.get('errors'): raise SystemExit('runpod: ' + '; '.join(e.get('message', '?')[:300] for e in J['errors']))
    return J['data']
def me(): return ask('query { myself { clientBalance currentSpendPerHr pods { id name desiredStatus costPerHr runtime { uptimeInSeconds } } } }')['myself']
def st(): return json.load(open(ST)) if os.path.exists(ST) else None
def door(way, data=None, t=95, tries=5, **q):
    s = st() or sys.exit('no machine is on'); u = f"https://{s['id']}-8888.proxy.runpod.net{way}" + ('?' + urllib.parse.urlencode(q) if q else '')
    k, t0 = -1, time.time()
    while True:
        k += 1
        try: return urllib.request.urlopen(urllib.request.Request(u, data, {'x-key': s['key'], 'user-agent': 'Mozilla/5.0 encounters', 'content-type': 'application/octet-stream'}), timeout=t).read()
        except Exception as e:
            if getattr(e, 'code', 0) == 404:      # (nobody at the door: off, or still setting itself up. 1 Jan 2027: a card three minutes old was called off, and the work sent to it ran into nothing)
                if time.time() - t0 < 480 and any(p['id'] == s['id'] and p['desiredStatus'] == 'RUNNING' for p in me()['pods']): time.sleep(8); k = -1; continue
                sys.exit('the rented card is off (pod.py bal says what is left)')
            if getattr(e, 'code', 0) in (403,) or k == tries - 1: raise
            time.sleep(2 + 2 * k)
def main():
    a = sys.argv[1:] or ['bal']; w = a[0]
    if w == 'bal':
        m = me(); print('left $%.2f, spending $%.3f an hour' % (m['clientBalance'], m['currentSpendPerHr'] or 0)); [print(' ', p['id'], p['name'], p['desiredStatus'], '$%.2f/h' % p['costPerHr'], 'up %d min' % ((p['runtime'] or {}).get('uptimeInSeconds', 0) // 60)) for p in m['pods']]
    elif w == 'up':
        m = me(); on = [p for p in m['pods'] if p['desiredStatus'] == 'RUNNING']
        if on: raise SystemExit('one is on already: ' + on[0]['id'])
        card = a[1] if len(a) > 1 and a[1] else 'NVIDIA GeForce RTX 4090'; hrs = float(a[2]) if len(a) > 2 else 5; key = secrets.token_urlsafe(32); srv = base64.b64encode(open(os.path.join(HERE, 'poddoor.py'), 'rb').read()).decode(); end = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=hrs)).strftime('%Y-%m-%dT%H:%M:%SZ')
        cmd = "bash -c 'export DEBIAN_FRONTEND=noninteractive; apt-get update -qq; apt-get install -y -qq python3 ca-certificates curl xz-utils procps > /dev/null; echo $SRV | base64 -d > /root/door.py; exec python3 -u /root/door.py'"; env = [('ENC_KEY', key), ('SRV', srv), ('NVIDIA_DRIVER_CAPABILITIES', 'all'), ('IDLE', '25')]
        for cloud, mem in (('COMMUNITY', 40), ('COMMUNITY', 24), ('SECURE', 24)) if not os.environ.get('CLOUD') else ((os.environ['CLOUD'], 24),):
            try: p = ask('mutation { podFindAndDeployOnDemand(input: { cloudType: %s, gpuCount: 1, volumeInGb: 0, containerDiskInGb: 45, minVcpuCount: 8, minMemoryInGb: %d, gpuTypeId: %s, name: "encounters", imageName: %s, dockerArgs: %s, ports: "8888/http", terminateAfter: "%s", env: [%s] }) { id costPerHr machine { gpuDisplayName location } } }' % (cloud, mem, json.dumps(card), json.dumps(os.environ.get('IMAGE', 'ubuntu:24.04')), json.dumps(cmd), end, ', '.join('{ key: %s, value: %s }' % (json.dumps(k), json.dumps(v)) for k, v in env)))['podFindAndDeployOnDemand']
            except SystemExit as e: print(cloud, mem, 'GB:', str(e)[:200]); p = None
            if p: break
        if not p: raise SystemExit('none free just now')
        fd = os.open(ST, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600); os.write(fd, json.dumps({'id': p['id'], 'key': key, 'at': time.time(), 'rate': p['costPerHr'], 'left': m['clientBalance'], 'card': card}).encode()); os.close(fd); print('on:', p['id'], card, '$%.2f an hour' % p['costPerHr'], (p.get('machine') or {}).get('location'), '· ends by itself at', end, flush=True); t = time.time()
        while time.time() - t < 420:
            try: print('its door is open after %ds: %s' % (time.time() - t, door('/', tries=1, t=15).decode())); return
            except (Exception, SystemExit): time.sleep(6)      # (until its own program is up, its address answers `not found`: that is not the machine being off)
        print('its door has not opened yet; ask again with: wait')
    elif w == 'run': print('begun', door('/run', a[2].encode(), id=a[1]).decode())
    elif w == 'wait':
        t = time.time(); lim = float(a[2]) if len(a) > 2 else 0
        while True:
            J = json.loads(door('/log', id=a[1]))
            if J['code'] or time.time() - t >= lim: break
            time.sleep(4)
        n = int(os.environ.get('TAIL', 30)); print('\n'.join(l[:300] for l in J['log'].splitlines()[-n:])); print('END ' + J['code'] if J['code'] else 'still at it')
    elif w == 'put':
        b = open(a[1], 'rb').read(); c = 48 << 20; [door('/file', b[i:i + c], path=a[2], **({'more': 1} if i else {})) for i in range(0, max(1, len(b)), c)]; print('there:', a[2], len(b) // 1024, 'KB')
    elif w == 'get':
        z = int(door('/size', path=a[1]))
        if z < 0: raise SystemExit('not there: ' + a[1])
        c = 48 << 20; os.makedirs(os.path.dirname(os.path.abspath(a[2])), exist_ok=True); h = open(a[2], 'wb'); [h.write(door('/file', path=a[1], at=i, n=c)) for i in range(0, max(1, z), c)]; h.close(); print('home:', a[2], z // 1024, 'KB')
    elif w == 'down':
        s = st(); m = me(); [ask('mutation { podTerminate(input: { podId: "%s" }) }' % p['id']) for p in m['pods'] if s and p['id'] == s['id']]; time.sleep(4); n = me(); print('off. %d minutes; $%.2f left (it was $%.2f when it was switched on)' % ((time.time() - s['at']) / 60 if s else 0, n['clientBalance'], s['left'] if s else 0)); s and os.replace(ST, ST + '.last')
    else: print(__doc__)
main()
