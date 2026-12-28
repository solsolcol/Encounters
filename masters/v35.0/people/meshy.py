#!/usr/bin/env python3
"""v35.0 · Meshy at its HIGHEST settings, for the PEOPLE the older chapters are given (R296 first: the recruit in his admin shirt; a copy of masters/v33.0/people/meshy.py
whose files are masters/v35.0/src/people/ and whose ledger is masters/v35.0/src/jobs.json, shared under its lock).

Chad, 11 Nov 2026: "3d models should be generated at the highest possible settings" ... "send that to Meshy to generate
the 3d model, then rig it, then add animations."  The settings below are read from Meshy's own docs (docs.meshy.ai,
read 11 Nov 2026; masters/v26.0/make.sh has the list), never from memory.

usage:
  python3 -I masters/v35.0/people/meshy.py model  <jobs.json>      # image-to-3D for every job at once, wait, download
  python3 -I masters/v35.0/people/meshy.py rig    <name> [height]  # auto-rig the model made for <name>
  MODEL_FILE=<glb> python3 -I masters/v35.0/people/meshy.py rig <newname> [height]   # rig our own copy of a model (R35)
  FINGERS=0 python3 -I masters/v35.0/people/meshy.py rig <name> [height]              # no finger bones, as his own models (R46)
  python3 -I masters/v35.0/people/meshy.py anim   <name> <set> <id,id,...>   # library actions onto <name>'s rig, one file
  python3 -I masters/v35.0/people/meshy.py motion <name> <set> <motion_task_id>   # a text-to-motion clip onto the rig
  python3 -I masters/v35.0/people/meshy.py refetch <name> <set>                   # a take's file again from its task (free)
  python3 -I masters/v35.0/people/meshy.py rigrun <name>                          # the rig's own running take (free)
  python3 -I masters/v35.0/people/meshy.py collect <name> ...                     # finished models fetched by name (free)
  python3 -I masters/v35.0/people/meshy.py peek <name> ...                        # their four thumbnails only
  python3 -I masters/v35.0/people/meshy.py remesh <name> <triangles>   # a lighter level from the same task
  python3 -I masters/v35.0/people/meshy.py t2m    <motion> <seconds> "<prompt>"   # a text-to-motion clip (skeleton-free)
  python3 -I masters/v35.0/people/meshy.py balance

jobs.json: [{"name", "image" (the reference picture), "kind": "person"|"prop", "polys"?, "tex"? ("8k"|"4k"),
             "geo"? ("4k"|"2k"|"standard"), "texture"? (a texture prompt; omit to take the picture's own)}]

Every id is MERGED into masters/v35.0/src/jobs.json the moment it exists (Meshy keeps a task three days), and every
file is written to masters/v35.0/src/people/ (ignored by git: sources are large; the recipe is make.sh). The key is read from
/root/.config/meshy/key and never printed.
"""
import base64, json, mimetypes, os, sys, time, urllib.request, urllib.error

API = 'https://api.meshy.ai/openapi/v1'
KEY = open('/root/.config/meshy/key').read().strip() if os.path.exists('/root/.config/meshy/key') else 'none'      # (28 Dec 2026: this environment's own network puts the key on every call to api.meshy.ai: nothing to keep here)
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'src', 'people')
os.makedirs(SRC, exist_ok=True)
LEDGER = os.path.join(HERE, '..', 'src', 'jobs.json')   # v33.0: the chapter's one Meshy ledger


def call(method, path, body=None):
    """one request. A GET (a status, a balance) that drops on the line is asked again, up to five times with a wait: a
    forty-minute run of remeshes was lost to one reset connection. A POST is never repeated here (it would start, and
    charge, a second job): a POST that drops is reported and the run that made it is run again by hand."""
    tries = 5 if method == 'GET' else 1
    for k in range(tries):
        req = urllib.request.Request(API + path, method=method, data=json.dumps(body).encode() if body is not None else None,
                                     headers={'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json'})
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                return json.loads(r.read())
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf-8', 'replace')[:600]
            if method == 'GET' and e.code >= 500 and k < tries - 1: time.sleep(4 * (k + 1)); continue
            raise SystemExit('HTTP %s on %s %s: %s' % (e.code, method, path, msg))
        except (urllib.error.URLError, ConnectionError, TimeoutError) as e:
            if k < tries - 1: time.sleep(4 * (k + 1)); continue
            raise SystemExit('%s %s did not get through: %s' % (method, path, e))


def fetch(url, out):
    tmp = out + '.part'
    for k in range(4):                       # a download that drops is begun again (the file is whole or it is not kept)
        try:
            with urllib.request.urlopen(url, timeout=1800) as r, open(tmp, 'wb') as f:
                while True:
                    b = r.read(1 << 20)
                    if not b: break
                    f.write(b)
            break
        except (urllib.error.URLError, ConnectionError, TimeoutError) as e:
            if k == 3: raise SystemExit('the download did not get through: %s' % e)
            time.sleep(5 * (k + 1))
    os.replace(tmp, out)
    return os.path.getsize(out)


def data_uri(path):
    mt = mimetypes.guess_type(path)[0] or 'image/png'
    return 'data:%s;base64,%s' % (mt, base64.b64encode(open(path, 'rb').read()).decode())


def ledger():
    return json.load(open(LEDGER)) if os.path.exists(LEDGER) else {}


class locked:
    """several of these scripts run at once (a batch of models, a rig, the motions): one writer of the ledger at a time"""
    def __enter__(self):
        import fcntl
        self.f = open(LEDGER + '.lock', 'w'); fcntl.flock(self.f, fcntl.LOCK_EX); return self
    def __exit__(self, *a):
        import fcntl
        fcntl.flock(self.f, fcntl.LOCK_UN); self.f.close()


def save(L):
    tmp = LEDGER + '.tmp'
    json.dump(L, open(tmp, 'w'), indent=1, sort_keys=True); os.replace(tmp, LEDGER)


def note(name, **kw):
    with locked():
        L = ledger(); L.setdefault(name, {}).update(kw); save(L)


def take_note(name, setname, **kw):
    """one take's row merged INTO the ledger as it stands under the lock (v27.0, 17 Nov: several takes laid on one body at
    once each wrote back the whole `takes` it had read at its start, so the last to finish wiped the others' job ids)"""
    with locked():
        L = ledger(); L.setdefault(name, {}).setdefault('takes', {}).setdefault(setname, {}).update(kw); save(L)


def wait(path, tid, label):
    last = -1
    while True:
        t = call('GET', '%s/%s' % (path, tid))
        if t.get('progress') != last:
            last = t.get('progress'); print('  %s %s %s%%' % (label, t['status'], last), flush=True)
        if t['status'] == 'SUCCEEDED': return t
        if t['status'] in ('FAILED', 'CANCELED', 'EXPIRED'):
            raise SystemExit('%s %s: %s' % (label, t['status'], t.get('task_error')))
        time.sleep(15)


def cmd_model(jobs_path):
    jobs = json.load(open(jobs_path))
    for j in jobs:
        person = j.get('kind', 'prop') == 'person'
        body = {
            'image_url': data_uri(j['image']),
            'ai_model': 'latest',                      # = meshy-7.1, the newest (docs, changelog Sep 18)
            'model_type': 'standard',
            'geometry_resolution': j.get('geo', '4k'), # Ultra 4096^3, the highest
            'should_texture': True,
            'texture_model': 'meshy-7',                # PBR, up to 8K
            'enable_pbr': True,
            'texture_resolution': j.get('tex', '8k'),  # the highest
            'should_remesh': True, 'topology': 'triangle',
            'target_polycount': j.get('polys', 300000),  # the highest the remesh gives; a rig takes at most 380,000
            'save_pre_remeshed_model': j.get('pre', person),   # a person: the untouched surface beside it (a prop: not kept, for room)
            'image_enhancement': j.get('enhance', True),
            'target_formats': ['glb'],
            'multi_view_thumbnails': True,
        }
        # (18 Nov: a tree's leaves came back as bare twigs at these settings, and a denser picture was refused as
        #  'image_too_complex'; chapter 1's rain tree was made with Meshy's standard geometry and no symmetry: a job
        #  may ask for those, 'geo': 'standard' leaving the ultra resolution out, 'sym': 'off')
        if j.get('geo') == 'standard': body.pop('geometry_resolution')
        if j.get('sym'): body['symmetry_mode'] = j['sym']
        # (R54/R55, 1 Dec 2026: "You are not supposed to use the a pose setting"; "You should just generate based on your
        #  reference image without the a pose setting on meshy". Meshy's own a-pose re-posed Marcus from his picture's A pose,
        #  palms to the floor, to arms raised and palms turned forward, thumbs out. A person is now modelled as the picture
        #  stands: no pose_mode is sent)
        if j.get('texture'): body['texture_prompt'] = j['texture']
        j['task'] = call('POST', '/image-to-3d', body)['result']
        # (16 Nov 2026: a model made again under its old name kept the old model's remesh jobs in its row, and the remesh
        #  step, finding one there, fetched the OLD model's remesh: Somdej Toh came back with the glasses he never wore.
        #  The old model's jobs are set aside under 'superseded', never reused)
        with locked():
            L0 = ledger(); row = L0.get(j['name'])
            if row and row.get('image_to_3d') and row['image_to_3d'] != j['task'] and row.get('remesh'):
                row.setdefault('superseded', []).append({'image_to_3d': row['image_to_3d'], 'remesh': row.pop('remesh')})
                save(L0)
        note(j['name'], image_to_3d=j['task'], image=j['image'], settings={k: v for k, v in body.items() if k != 'image_url'})
        print('started image-to-3d', j['name'], j['task'], flush=True)
    for j in jobs:
        t = wait('/image-to-3d', j['task'], j['name'])
        mu = t.get('model_urls', {})
        sizes = {}
        if mu.get('glb'): sizes['glb'] = fetch(mu['glb'], os.path.join(SRC, 'original-%s.glb' % j['name']))
        if mu.get('pre_remeshed_glb'): sizes['pre'] = fetch(mu['pre_remeshed_glb'], os.path.join(SRC, 'preremesh-%s.glb' % j['name']))
        for side, u in (t.get('thumbnail_urls') or {}).items():
            fetch(u, os.path.join(SRC, 'thumb-%s-%s.png' % (j['name'], side)))
        note(j['name'], credits=t.get('consumed_credits'), expires_at=t.get('expires_at'), sizes=sizes)
        print('done', j['name'], sizes, 'credits', t.get('consumed_credits'), flush=True)


def cmd_collect(names, thumbs_only=False):
    """finished image-to-3D tasks fetched by name (a job list that died half way, or a model held at Meshy until there
    is room for it: Meshy keeps a task's files three days). A failed task is reported and passed over."""
    for n in names:
        L = ledger().get(n) or {}
        tid = L.get('image_to_3d')
        if not tid: print(n, 'has no image-to-3D task'); continue
        t = call('GET', '/image-to-3d/' + tid)
        while t['status'] in ('PENDING', 'IN_PROGRESS'):
            time.sleep(15); t = call('GET', '/image-to-3d/' + tid)
        if t['status'] != 'SUCCEEDED':
            print(n, t['status'], (t.get('task_error') or {}).get('message'), flush=True); note(n, failed=t['status']); continue
        for side, u in (t.get('thumbnail_urls') or {}).items():
            fetch(u, os.path.join(SRC, 'thumb-%s-%s.png' % (n, side)))
        if thumbs_only: print('thumbs', n, flush=True); continue
        mu = t.get('model_urls', {}); sizes = {}
        if mu.get('glb'): sizes['glb'] = fetch(mu['glb'], os.path.join(SRC, 'original-%s.glb' % n))
        if mu.get('pre_remeshed_glb'): sizes['pre'] = fetch(mu['pre_remeshed_glb'], os.path.join(SRC, 'preremesh-%s.glb' % n))
        note(n, credits=t.get('consumed_credits'), expires_at=t.get('expires_at'), sizes=sizes)
        print('done', n, sizes, 'credits', t.get('consumed_credits'), flush=True)


def cmd_rig(name, height='1.70'):
    # (R35, 30 Nov 2026: Meshy keeps a task three days, and the people's model tasks were gone by then: MODEL_FILE rigs a
    #  model from our own copy of it, sent as a data URI (Meshy takes one of up to 100 MB, 380,000 triangles); the name is a
    #  new row of the ledger, its file named for it)
    mf = os.environ.get('MODEL_FILE')
    L = ledger().get(name, {})
    src = {'model_url': 'data:model/gltf-binary;base64,' + base64.b64encode(open(mf, 'rb').read()).decode()} if mf else {'input_task_id': L['image_to_3d']}
    if mf: note(name, model_file=os.path.relpath(mf, os.path.join(HERE, '..', '..', '..')))
    # (R45/R46, 1 Dec 2026: Chad's own models are rigged with NO finger bones, the hand one piece; a body made here from
    #  his A pose (palms to the floor, fingers straight and together) is rigged the same: FINGERS=0)
    fingers = os.environ.get('FINGERS', '1') != '0'
    body = dict(src, height_meters=float(height), skeleton_template='meshyrig', include_fingers=fingers)
    try:
        tid = call('POST', '/rigging', body)['result']
    except SystemExit as e:
        if '422' not in str(e) or not fingers: raise
        print('  fingers refused (422): rigging without finger bones', flush=True)
        body['include_fingers'] = False
        tid = call('POST', '/rigging', body)['result']
    note(name, rig=tid, rig_settings={k: v for k, v in body.items() if k != 'model_url'})
    print('started rig', name, tid, flush=True)
    t = wait('/rigging', tid, 'rig ' + name)
    r = t['result']
    sizes = {'rigged': fetch(r['rigged_character_glb_url'], os.path.join(SRC, 'rigged-%s.glb' % name))}
    ba = r.get('basic_animations') or {}
    if ba.get('walking_glb_url'): sizes['walk'] = fetch(ba['walking_glb_url'], os.path.join(SRC, 'take-%s-walking.glb' % name))
    note(name, rig_credits=t.get('consumed_credits'), rig_sizes=sizes)
    print('rig done', name, sizes, flush=True)


def cmd_anim(name, setname, ids):
    L = ledger()[name]
    ids = [int(x) for x in ids.split(',')]
    body = {'rig_task_id': L['rig']}
    body.update({'action_id': ids[0]} if len(ids) == 1 else {'action_ids': ids})
    tid = call('POST', '/animations', body)['result']
    take_note(name, setname, task=tid, actions=ids)
    print('started animation', name, setname, tid, flush=True)
    t = wait('/animations', tid, 'anim %s %s' % (name, setname))
    size = fetch(t['result']['animation_glb_url'], os.path.join(SRC, 'take-%s-%s.glb' % (name, setname)))
    take_note(name, setname, credits=t.get('consumed_credits'), size=size)
    print('animation done', name, setname, size, flush=True)


def cmd_motion(name, setname, motion_task):
    L = ledger()[name]
    motion_task = ledger().get('_motions', {}).get(motion_task, {}).get('task', motion_task)   # a motion's name, or its id
    tid = call('POST', '/animations', {'rig_task_id': L['rig'], 'motion_task_id': motion_task})['result']
    take_note(name, setname, task=tid, motion=motion_task)
    t = wait('/animations', tid, 'motion %s %s' % (name, setname))
    size = fetch(t['result']['animation_glb_url'], os.path.join(SRC, 'take-%s-%s.glb' % (name, setname)))
    take_note(name, setname, credits=t.get('consumed_credits'), size=size)
    print('motion done', name, setname, size, flush=True)


def cmd_rigrun(name):
    """the rig's own RUNNING take (it comes free with every rig beside the walking one; no new credits): the game's
    ghosts charge (e5c4's soldiers), so theirs is fetched: take-<name>-running.glb"""
    tid = ledger()[name]['rig']
    t = call('GET', '/rigging/' + tid)
    ba = (t.get('result') or {}).get('basic_animations') or {}
    url = ba.get('running_glb_url')
    if not url: raise SystemExit('no running take on this rig: %s' % sorted(ba.keys()))
    size = fetch(url, os.path.join(SRC, 'take-%s-running.glb' % name))
    L = ledger()[name]; rs = dict(L.get('rig_sizes') or {}); rs['run'] = size; note(name, rig_sizes=rs)
    print('rig running fetched', name, size, flush=True)


def cmd_refetch(name, setname):
    """a take's file again from its task (no new credits; Meshy keeps a task's files three days)"""
    tid = ledger()[name]['takes'][setname]['task']
    t = call('GET', '/animations/' + tid)
    size = fetch(t['result']['animation_glb_url'], os.path.join(SRC, 'take-%s-%s.glb' % (name, setname)))
    print('refetched', name, setname, size, flush=True)


def cmd_t2m(name, duration, prompt):
    """a text-to-motion clip (prime: the higher quality, an FBX; skeleton-free; kept 3 days; 10 credits)"""
    assert len(prompt) <= 400, 'prompt over 400 characters: %d' % len(prompt)
    tid = call('POST', '/text-to-motion', {'prompt': prompt, 'mode': 'prime', 'duration': float(duration)})['result']
    with locked():
        L = ledger(); L.setdefault('_motions', {})[name] = {'task': tid, 'prompt': prompt, 'duration': float(duration)}; save(L)
    print('started text-to-motion', name, tid, flush=True)
    t = wait('/text-to-motion', tid, 't2m ' + name)
    size = fetch(t['result']['motion_url'], os.path.join(SRC, 'motion-%s.%s' % (name, t['result'].get('motion_format', 'fbx'))))
    with locked():
        L = ledger(); L['_motions'][name].update(credits=t.get('consumed_credits'), size=size, expires_at=t.get('expires_at')); save(L)
    print('t2m done', name, size, flush=True)


def cmd_remesh(name, polys):
    # (TOPO=quad asks Meshy's quad remesh instead of its triangle one: v26.2, the bench's slats, which the triangle remesh
    # crumpled at 16,000, 60,000 and 100,000 alike; a quad job is kept under '<polys>q' and written remeshed-<name>-<polys>q.glb)
    topo = os.environ.get('TOPO', 'triangle'); tag = str(polys) + ('q' if topo == 'quad' else '')
    L = ledger()[name]
    rm = L.get('remesh', {})
    if tag in rm and not os.environ.get('AGAIN'):
        tid = rm[tag]; print('  remesh %s %s: the job is in the ledger (%s): waited for, not started again' % (name, tag, tid), flush=True)
    else:
        # (MODEL_FILE=<a .glb>: a model another generator made, sent whole as a data URI in place of a Meshy task: R105's
        #  ixora, which Meshy refused to make seven times and Hunyuan3D made; the file is read, never its address sent)
        mf = os.environ.get('MODEL_FILE')
        src = {'model_url': 'data:model/gltf-binary;base64,' + base64.b64encode(open(mf, 'rb').read()).decode()} if mf else {'input_task_id': L['image_to_3d']}
        tid = call('POST', '/remesh', dict(src, target_formats=['glb'], topology=topo, target_polycount=int(polys)))['result']
        with locked():
            L2 = ledger(); r2 = L2.setdefault(name, {}).setdefault('remesh', {}); r2[tag] = tid; save(L2)
    t = wait('/remesh', tid, 'remesh %s %s' % (name, tag))
    size = fetch(t['model_urls']['glb'], os.path.join(SRC, 'remeshed-%s-%s.glb' % (name, tag)))
    print('remesh done', name, polys, size, flush=True)


def cmd_remesh_start(name, polys):
    """v27.0: a remesh STARTED and written in the ledger, nothing waited for or fetched: the disk takes one remesh file at a
    time (about 100 MB, its sheets 8192 PNGs), so the jobs run at Meshy together and prop.sh fetches each in turn (its
    `remesh` finds the job in the ledger and waits for it instead of starting another)"""
    topo = os.environ.get('TOPO', 'triangle'); tag = str(polys) + ('q' if topo == 'quad' else '')
    L = ledger()[name]
    if tag in L.get('remesh', {}) and not os.environ.get('AGAIN'):
        print('  remesh %s %s: already in the ledger (%s)' % (name, tag, L['remesh'][tag]), flush=True); return
    tid = call('POST', '/remesh', {'input_task_id': L['image_to_3d'], 'target_formats': ['glb'], 'topology': topo,
                                   'target_polycount': int(polys)})['result']
    with locked():
        L2 = ledger(); r2 = L2.setdefault(name, {}).setdefault('remesh', {}); r2[tag] = tid; save(L2)
    print('remesh started', name, tag, tid, flush=True)


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0] == 'balance': print(call('GET', '/balance'))
    elif a[0] == 'model': cmd_model(a[1])
    elif a[0] == 'rig': cmd_rig(*a[1:3])
    elif a[0] == 'anim': cmd_anim(a[1], a[2], a[3])
    elif a[0] == 'motion': cmd_motion(a[1], a[2], a[3])
    elif a[0] == 'remesh': cmd_remesh(a[1], a[2])
    elif a[0] == 'remeshstart': cmd_remesh_start(a[1], a[2])
    elif a[0] == 'refetch': cmd_refetch(a[1], a[2])
    elif a[0] == 'rigrun': cmd_rigrun(a[1])
    elif a[0] == 'collect': cmd_collect(a[1:])
    elif a[0] == 'peek': cmd_collect(a[1:], thumbs_only=True)
    elif a[0] == 't2m': cmd_t2m(a[1], a[2], a[3])
    else: raise SystemExit(__doc__)
