"""fire.py · THE FIRE IN THE BURNER, WORKED OUT AS FIRE (1 Jan 2027, Chad's R396: "The fire in the incense burner also needs to be improved"): joss paper burning in a steel drum, its fuel, its heat and its smoke moved by the air as they are (Blender's own gas solver), sixty-four pictures of it round one loop, seen from the side: how much flame (red) and how much smoke (green) a look passes through at each point.
The game colours it by its heat (src/props/fire.mjs); nothing here is a film of a fire, and nothing is drawn by a model.
   blender -b --python fire.py -- sim <folder>      [RES=96] [UP=0]: works it out (a folder of its own: gigabytes; the whole program, 5.2 or later: the module has no gas solver)
   blender -b --python fire.py -- grid <folder> <out.npz>      what a look from the side passes through, picture by picture
   python fire.py sheet <out.npz> <out.png>          lays the loop on one sheet"""
import sys, os, math, glob; import numpy as np
env_ = lambda k, d: float(os.environ.get(k, d)); W, H, FPS, N, WARM = 1.10, 2.40, 30, int(env_('FN', 64)), int(env_('FW', 70))      # the box the air is followed in (metres), its pictures a second, how many, how long it burns before the first
def sim(out, res, up):
    import bpy; bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.fps = FPS; sc.frame_start = 1; sc.frame_end = WARM + N + 24
    def mesh(n, V, F): m = bpy.data.meshes.new(n); m.from_pydata(V, [], F); m.update(); o = bpy.data.objects.new(n, m); sc.collection.objects.link(o); return o
    def cube(n, a, b): x0, y0, z0 = a; x1, y1, z1 = b; return mesh(n, [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
    D = cube('air', (-W / 2, -W / 2, 0), (W / 2, W / 2, H)); m = D.modifiers.new('f', 'FLUID'); m.fluid_type = 'DOMAIN'; d = m.domain_settings; d.domain_type = 'GAS'; d.resolution_max = res; d.use_adaptive_domain = False; d.alpha = .0; d.beta = env_('BETA', 2.2); d.vorticity = env_('VORT', .22); d.burning_rate = env_('BURN', .38); d.flame_smoke = .5; d.flame_vorticity = env_('FVORT', .6); d.flame_max_temp = env_('HOT', 3.4); d.flame_ignition = 1.2; d.use_dissolve_smoke = True; d.dissolve_speed = 46; d.use_dissolve_smoke_log = True
    d.cfl_condition = 3; d.timesteps_min = 1; d.timesteps_max = 5; d.use_adaptive_timesteps = True; [setattr(d, 'use_collision_border_' + s, False) for s in ('front', 'back', 'left', 'right', 'top')]; d.use_collision_border_bottom = True
    if up: d.use_noise = True; d.noise_scale = 2; d.noise_strength = 1.6; d.noise_pos_scale = 1.6; d.noise_time_anim = .25
    d.cache_directory = out; d.cache_type = 'ALL'; d.cache_data_format = 'OPENVDB'; d.cache_frame_start = 1; d.cache_frame_end = sc.frame_end
    try: d.openvdb_data_depth = '16'
    except Exception: pass
    # the drum's rim stands eighteen centimetres over the paper: air comes in over its edge and the flames lean together
    k = 40; R0, R1, h = .375, .41, .18; P = lambda r, z: [(r * math.cos(6.28318 * i / k), r * math.sin(6.28318 * i / k), z) for i in range(k)]; V = P(R1, 0.0) + P(R1, h) + P(R0, h) + P(R0, 0.0); F = [(a * k + i, a * k + (i + 1) % k, b * k + (i + 1) % k, b * k + i) for a, b in ((0, 1), (1, 2), (2, 3), (3, 0)) for i in range(k)]; E = mesh('rim', V, F); e = E.modifiers.new('f', 'FLUID'); e.fluid_type = 'EFFECTOR'; e.effector_settings.effector_type = 'COLLISION'; e.effector_settings.surface_distance = .3
    # the paper: seven heaps that catch and sink by turns, so the fire never stands still and never repeats within its loop
    rng = np.random.default_rng(7)
    for i in range(7):
        a = 6.28318 * i / 6; r = 0 if i == 6 else .17; x, y = r * math.cos(a), r * math.sin(a); s = .10 if i < 6 else .13; o = cube('heap%d' % i, (-s, -s, 0), (s, s, .05 + .03 * (i % 3))); o.location = (x, y, .025); f = o.modifiers.new('f', 'FLUID'); f.fluid_type = 'FLOW'; q = f.flow_settings; q.flow_type = 'BOTH'; q.flow_behavior = 'INFLOW'; q.fuel_amount = 1.0; q.density = .55; q.temperature = 1.6; q.surface_distance = .6; q.use_initial_velocity = True; q.velocity_coord = (0, 0, .5)
        for fr in range(1, sc.frame_end + 1, 4):
            t = fr / FPS; w = .62 + .38 * math.sin(6.28318 * t * (.9 + .23 * i) + i * 1.9) + .22 * math.sin(6.28318 * t * (2.3 + .31 * i) + i); q.fuel_amount = max(.12, w * (1.05 if i == 6 else .86)); q.keyframe_insert('fuel_amount', frame=fr); q.velocity_coord = (.30 * math.sin(t * 2.1 + i), .30 * math.cos(t * 1.7 + 2 * i), env_('VEL', 1.1) * (.6 + .5 * w)); q.keyframe_insert('velocity_coord', frame=fr)
    wind = bpy.data.objects.new('air moves', None); sc.collection.objects.link(wind); wind.field and None
    try: bpy.ops.object.effector_add(type='TURBULENCE', location=(0, 0, 1)); T = bpy.context.object.field; T.strength = .32; T.size = .7; T.noise = .4; T.flow = .3
    except Exception as x: print('no turbulence', x)
    bpy.context.view_layer.objects.active = D; D.select_set(True); bpy.ops.fluid.bake_all(); print('SIM', len(glob.glob(out + '/data/*.vdb')), 'pictures', flush=True)
def grids(p):
    import openvdb as vdb; G = {g.name: g for g in vdb.readAllGridMetadata(p)}; out = {}
    for n in ('flame', 'density', 'temperature'):
        m = n if n in G else n + '_noise'      # (the fine pictures carry names of their own)
        if m in G:
            g = vdb.read(p, m); (a, b) = g.evalActiveVoxelBoundingBox() if g.activeVoxelCount() else ((0, 0, 0), (0, 0, 0)); out[n] = (g, a, b)
    return out
def look(p, shape):
    """what a look from the side passes through: the flame and the smoke, summed along it"""
    G = grids(p); R = {}
    for n, (g, a, b) in G.items(): A = np.zeros(shape, np.float32); g.copyToArray(A, ijk=(0, 0, 0)); R[n] = A
    return R
def grid(src, out):
    import openvdb as vdb; d = 'noise' if glob.glob(src + '/noise/*.vdb') else 'data'; L = sorted(glob.glob(src + '/%s/*.vdb' % d)); M = vdb.readAllGridMetadata(L[-1]); print(len(L), 'files', [g.name for g in M], flush=True); nz = int(os.environ.get('RES', 96)) * (2 if d == 'noise' else 1); nx = int(round(nz * W / H)); I = []
    for p in L[WARM:WARM + N + 16]: R = look(p, (nx, nx, nz)); z = np.zeros((nx, nx, nz), np.float32); f = R.get('flame', z).sum(1) * (W / nx); q = R.get('density', z).sum(1) * (W / nx); I.append(np.stack([f.T[::-1], q.T[::-1]], 2))
    if not np.array(I)[..., 0].max() > 0: raise SystemExit('NO FLAME IN IT: ' + ' '.join(g.name for g in M))
    np.savez_compressed(out, I=np.array(I, np.float32)); print('GRID', out, np.array(I).shape, 'flame most', float(np.array(I)[..., 0].max()), 'smoke most', float(np.array(I)[..., 1].max()), flush=True)
def sheet(src, out, cols=8, cw=int(os.environ.get('CW', 192)), ch=int(os.environ.get('CH', 384)), top=float(os.environ.get('TOPM', 2.1))):
    import cv2; I = np.load(src)['I']; nz = I.shape[1]
    for k in range(16): w = k / 16; I[k] = I[k] * w + I[N + k] * (1 - w)      # (its end runs into its beginning)
    I = I[:N]; keep = int(round(nz * top / H)); I = I[:, nz - keep:]; qf, qs = np.percentile(I[..., 0][I[..., 0] > 1e-4], 99.6), max(1e-6, np.percentile(I[..., 1], 99.9)); rows = N // cols; S = np.zeros((rows * ch, cols * cw, 3), np.uint8)
    for i in range(N):
        a = np.clip(I[i, ..., 0] / qf, 0, 1) ** .6; b = np.clip(I[i, ..., 1] / qs, 0, 1) ** .6; a, b = [cv2.resize(x, (cw, ch), interpolation=cv2.INTER_CUBIC if ch > x.shape[0] else cv2.INTER_AREA) for x in (a, b)]; fx = np.clip(np.minimum(np.arange(cw), cw - 1 - np.arange(cw)) / (cw * .06), 0, 1)[None]; fy = np.clip(np.arange(ch) / (ch * .10), 0, 1)[:, None]; a, b = np.clip(a, 0, 1) * fx * fy, np.clip(b, 0, 1) * fx * fy; r, c = divmod(i, cols); S[r * ch:(r + 1) * ch, c * cw:(c + 1) * cw] = np.dstack([np.zeros_like(a), b * 255, a * 255]).astype(np.uint8)      # (cv2 writes blue, green, red)
    F = np.clip(I[..., 0] / qf, 0, 1) ** .6; L = F.reshape(N, -1).mean(1); L = L / L.mean(); L = 1 + (L - 1) * env_('FLICK', .09) / max(1e-6, L.std()); L = np.clip(L, .70, 1.34); best = []      # (how bright each picture is, about 1; how far up the flames go from one to the next, in parts of the picture's height)
    for i in range(0, N, 3): a, b = F[i, :int(F.shape[1] * .86)], F[(i + 1) % N, :int(F.shape[1] * .86)]; e = [float((a[k:] * b[:b.shape[0] - k]).sum() / math.sqrt((a[k:] ** 2).sum() * (b[:b.shape[0] - k] ** 2).sum())) for k in range(0, int(.14 * b.shape[0]))]; best.append(int(np.argmax(e)) / F.shape[1])
    import json; J = dict(n=N, cols=cols, fps=FPS, top=round(top, 3), w=W, rise=round(float(np.median(best)), 4), level=[round(float(x), 3) for x in L]); json.dump(J, open(os.environ.get('JSON', '/tmp/fire.json'), 'w')); print('rise', J['rise'], 'brightness', min(J['level']), 'to', max(J['level']))
    cv2.imwrite(out, S); print('SHEET', out, S.shape)
if __name__ == '__main__':
    A = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
    if A[0] == 'sim': os.makedirs(A[1], exist_ok=True); sim(A[1], int(os.environ.get('RES', 96)), int(os.environ.get('UP', 0)))
    elif A[0] == 'grid': grid(A[1], A[2])
    else: sheet(A[1], A[2])
