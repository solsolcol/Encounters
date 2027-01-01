# WHAT FILLS EACH PLACE, chapter by chapter (R346). Read by make.py. Metres of the chapter's own world; a row: (file, x, foot's height, z, turn in degrees: 0 its front to +z, 90 to +x, height in metres | dict).
FLAT = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'flat.json')))      # (chapter 4's flat, as that chapter furnishes it: chapter 5 is the same flat the next morning)

# ---- chapter 5: the same flat, next morning: the same furniture where nobody walks or stands in his films (left out: what lay on the table, now the tang-ki's; the boy's game on the floor, in his way to the altar; the broom beside the altar; the lamp's dome)
_out = {'ph_plastic_thermos', 'ph_wooden_bowl_01', 'ph_food_pears_asian_01', 'ph_binder_notebook', 'ph_gaming_console', 'ph_gamepad', 'ph_plastic_broom'}
OUT.setdefault('ch5', []).append({'on': [0, 0, 0], 'things': [t for t in FLAT['things'] if t[0] not in _out], 'put': [p for p in FLAT['put'] if p[2] != 'dome']})

# ---- episode 3, chapter 2: his own home at night (opening): the same flat again, a grown man's now: without the boy's things and the dining table's; its lamp left as it is
_boy = _out | {'ph_dirty_football', 'ph_boombox'}
OUT.setdefault('e3c2', []).append({'on': [-300, 0, 0], 'loose': 1, 'things': [[t[0], t[1] - 300, *t[2:]] for t in FLAT['things'] if t[0] not in _boy], 'put': [[p[0], [[a[0] - 300, *a[1:]] for a in p[1]], *p[2:]] for p in FLAT['put'] if p[2] not in ('dome', 'rug')]})

# ---- episode 2, chapter 2: the cookhouse (x -9 to 9, z -7 to 7, ceiling 4.2): what a camp's cookhouse has: ceiling fans, water dispensers under the board, an extinguisher, plants along the parapets, crates by the trays; and outside the openings the camp's own block, modelled, where one of code stood
place('e2c2', (0, 0, 0), things=[
    ('waterdisp', 8.52, 0, 0.15, -90, 1.42), ('waterdisp', 8.52, 0, 2.05, -90, 1.42), ('extinguisher', 8.9, 0.95, -3.75, -90, 0.52), ('extinguisher', -5.86, 0.95, 6.86, 180, 0.52),
    ('plastic_crate_01', 8.45, 0, 5.25, 4, 0.26), ('plastic_crate_01', 8.45, 0.26, 5.25, -3, 0.26), ('plastic_crate_03', 8.45, 0.52, 5.24, 88, 0.25),
    *[(f, x, 1.05, -7.06, t, h) for f, x, t, h in (('potted_plant_02', -4.95, 20, 0.52), ('potted_plant_04', -4.2, 0, 0.32), ('potted_plant_02', -1.75, 200, 0.46), ('potted_plant_01', 1.15, 40, 0.78), ('potted_plant_04', 1.85, 70, 0.3), ('potted_plant_02', 4.45, 110, 0.55), ('potted_plant_01', 7.35, 160, 0.72))],
    *[(f, x, 1.05, 7.06, t, h) for f, x, t, h in (('potted_plant_02', -4.4, 50, 0.5), ('potted_plant_01', -1.2, 10, 0.74), ('potted_plant_02', 1.7, 250, 0.54), ('potted_plant_04', 4.2, 30, 0.32), ('potted_plant_02', 7.1, 310, 0.5))]],
    put=[([1.42, 0.62, 1.42], [[x, 3.89, z] for x in (-4.6, 0.6, 5.8) for z in (-2.75, 2.75)], 'fan', {'chord': 0.16, 'root': 0.1, 'paint': {'blade3': 0xd9d6cc, 'hub': 0x8e9294}})])

# ---- episode 2, chapter 5: the company line (the office wall at z 7.45 looks to -z, the hall's front at x 20.6 looks to -x)
place('e2c5', (0, 0, 0), things=[
    ('extinguisher', 11.05, 0.92, 7.37, 180, 0.54), ('extinguisher', -1.02, 0.92, 7.37, 180, 0.54), ('palmpot', 11.45, 0, 6.82, 30, 1.75), ('elbox', 4.35, 0.55, 7.38, 90, 1.5),
    ('wooden_military_crate', 6.05, 0, 7.12, 0, 0.46), ('wooden_military_crate', 6.0, 0.46, 7.12, 3, 0.46), ('ammo_box', 5.72, 0.92, 7.1, 80, 0.19), ('ammo_box', 5.95, 0.92, 7.13, 96, 0.19), ('metal_jerrycan_green', 5.1, 0, 7.18, 175, 0.48), ('metal_jerrycan_green', 4.98, 0, 6.96, 188, 0.48),
    ('industrial_pastic_container', -0.45, 0, 7.06, 90, 0.42), ('industrial_pastic_container', -0.47, 0.42, 7.06, 87, 0.42), ('hand_truck', -1.75, 0, 7.02, 180, 1.35),
    ('palmpot', 19.85, 0, 1.75, 0, 2.15), ('palmpot', 19.85, 0, 6.15, 140, 2.0), ('exterior_aircon_unit', 20.55, 3.82, -6.5, -90, 0.84), ('wheelbin', 19.75, 0, 9.5, -90, 1.12), ('carvan', 18.2, 0, -9.2, 90, 1.96)])

# ---- episode 5, chapter 1: her living room: the long bare wall behind the sofa (z -2.9) with pictures on it, a rug before it
place('e5c1', (0, 0, 0), things=[
    ('hanging_picture_frame_02', -0.5, 1.3, -2.87, 0, 0.5), ('fancy_picture_frame_01', 0.22, 1.5, -2.87, 0, 0.34), ('hanging_picture_frame_03', 0.2, 1.04, -2.87, 0, 0.4), ('hanging_picture_frame_02', 0.98, 1.34, -2.87, 0, 0.44)],
    put=[([2.7, 0.012, 1.75], [[0.7, 0.006, -0.95]], 'rug', {'paint': {'edge': 0x4a3527, 'cover': 0x9a7c55}, 'pics': {'face': ['ph_rug', {'wait': 0x5c4434, 'rough': 0.96}]}})])

# ---- chapter 3: the gathering in the car park: the caterer's corner outside the tent's right side, the boxes and rubbish of a long day on its left
place('ch3', (0, 0, 0), things=[
    ('foldtable', 7.05, 0, 6.35, 90, 0.76), ('pot_enamel_01', 7.05, 0.76, 5.8, 20, {'w': 0.42}), ('pot_enamel_01', 7.02, 0.76, 6.35, 200, {'w': 0.36}), ('plastic_thermos', 7.15, 0.76, 6.85, 60, 0.34), ('plastic_thermos', 6.95, 0.76, 7.02, 150, 0.34),
    ('gascyl', 7.2, 0, 7.72, 0, 0.72), ('gascyl', 6.78, 0, 7.9, 70, 0.72), ('basin', 6.9, 0, 4.85, 0, {'w': 0.55}), ('plastic_crate_01', 7.3, 0, 4.1, 4, 0.27), ('plastic_crate_01', 7.3, 0.27, 4.1, -5, 0.27), ('plastic_crate_02', 6.85, 0, 4.05, 88, 0.25),
    ('boxes', -7.35, 0, 6.3, 25, 0.95), ('trashbag', -6.85, 0, 8.1, 0, 0.55), ('trashbag', -7.4, 0, 8.4, 120, 0.5)])

# ---- episode 4, chapter 4: the flat of the woman in the wheelchair: the long wall behind him (x -0.8) with the family's pictures, a plant by the door
place('e4c4', (1, 0, 3), things=[
    ('hanging_picture_frame_03', -0.785, 1.4, 1.02, 90, 0.46), ('fancy_picture_frame_01', -0.785, 1.36, 1.62, 90, 0.36), ('hanging_picture_frame_02', -0.785, 1.32, 2.42, 90, 0.42), ('potted_plant_01', -0.42, 0, 0.72, 40, 1.25)])

# ---- episode 4, chapter 5: the collector's room (x -2 to 2, z 237.5 to 242.5): white walls with nothing on them: a collector's cabinets, his pictures, a plant in the corner
place('e4c5', (0, 0, 239), things=[
    ('chinese_cabinet', -1.68, 0, 241.72, 90, 1.95), ('potted_plant_01', 1.62, 0, 242.12, 10, 1.3), ('hanging_picture_frame_02', -1.96, 1.38, 239.75, 90, 0.5), ('hanging_picture_frame_03', -1.96, 1.4, 238.75, 90, 0.46), ('fancy_picture_frame_01', 1.4, 1.55, 242.46, 180, 0.4),
    ('ceramic_vase_02', -1.66, 0.99, 241.47, 0, 0.26), ('brass_vase_01', -1.66, 0.99, 241.97, 0, 0.34)])      # (nothing on the wall behind Grandmaster Pho: through Spirit Vision dark wood is white, and a cabinet there took his picture)

# ---- chapter 1: the estate on a bright morning (the first film's third memory; its set stands round (-44, 0, -68), out of the night's fog): what stands under and before such blocks: scooters, bins, pots, a rack of extinguishers' sort
_X, _Z = -44, -68; _c = lambda f, x, y, z, t, h: (f, x + _X, y, z + _Z, t, {**(h if isinstance(h, dict) else {'h': h}), 'fog': False})
place('ch1', (_X, 0, _Z + 0.7), things=[
    _c('scooter', -5.6, 0.12, -12.15, 12, 1.12), _c('scooter', -4.5, 0.12, -12.2, 4, 1.12), _c('scooter', -3.4, 0.12, -12.1, 16, 1.12), _c('wheelbin', 5.9, 0.12, -12.55, 0, 1.12), _c('extinguisher', 0.05, 0.98, -10.7, 0, 0.52),
    _c('potted_plant_01', -7.75, 0.02, -10.35, 30, 1.3), _c('potted_plant_02', -6.9, 0.02, -10.3, 120, 0.85), _c('potted_plant_02', 2.95, 0.02, -10.35, 60, 0.9), _c('potted_plant_01', 7.75, 0.02, -10.35, 200, 1.35),
    _c('bins', 13.0, 0, 1.55, 180, 1.05), _c('scooter', 13.1, 0, -3.4, -82, 1.12), _c('scooter', 13.1, 0, -2.45, -95, 1.12), _c('potted_plant_02', 11.55, 0, -5.45, 0, 0.85), _c('potted_plant_01', 11.55, 0, 2.6, 80, 1.25)])

# ---- episode 2, chapter 4: the live range: what stands behind a firing line: ammunition crates by the safety table, jerrycans by the truck, the medic's table
place('e2c4', (0, 0, 6), things=[
    ('wooden_military_crate', -9.7, 0, 8.05, 8, 0.46), ('wooden_military_crate', -9.65, 0.46, 8.05, 3, 0.46), ('old_military_crate', -9.9, 0, 10.2, 84, 0.3), ('old_military_crate', -9.85, 0.3, 10.2, 80, 0.3), ('ammo_box', -9.4, 0.92, 7.95, 70, 0.19), ('ammo_box', -9.75, 0.92, 8.1, 95, 0.19),
    ('metal_jerrycan_green', -12.35, 0, 5.35, 90, 0.48), ('metal_jerrycan_green', -12.35, 0, 5.6, 84, 0.48), ('metal_jerrycan_green', -12.3, 0, 5.86, 97, 0.48),
    ('foldtable', 10.9, 0, 8.9, 12, 0.76), ('medical_box', 10.55, 0.76, 8.95, 20, 0.12), ('plastic_jerrycan', 11.35, 0.76, 8.85, -30, 0.34), ('plastic_crate_02', 10.4, 0, 9.75, 10, 0.25), ('plastic_crate_02', 10.42, 0.25, 9.75, 4, 0.25)])

# ---- episode 5, chapter 4: the boy's home by day: the white wall beside the front door (z -2.5) with the family's pictures
place('e5c4', (298, 0, -1), things=[('hanging_picture_frame_02', 297.62, 1.36, -2.486, 0, 0.44), ('hanging_picture_frame_03', 298.38, 1.34, -2.486, 0, 0.48), ('fancy_picture_frame_01', 299.02, 1.4, -2.486, 0, 0.36)])

# ---- episode 3, chapter 1: the aeroplane's cabin: every seat's back as a seat's back is: a screen in it, the little table folded up, a pocket under it (the backs lean: at 1.06 m high their face stands at 0.638 + 1.189 a row)
_sx, _rz = (1597.07, 1597.58, 1598.08, 1599.28, 1599.78, 1600.28), [1.189 * i for i in range(-2, 3)]
place('e3c1', (1598.7, 0, 0), loose=1, put=[
    ([0.4, 0.235, 0.05], [[x, 0.8, 0.7 + z] for x in _sx for z in _rz], 'post', {'b': 0.012, 'paint': {'wall': 0xb9b3a8}}),      # (31 Dec 2026, Chad's R386: the screens let into the backs, two dark boxes each, lay across his own seat covers as black squares: out)
    ([0.38, 0.2, 0.06], [[x, 0.52, 0.752 + z] for x in _sx for z in _rz], 'post', {'b': 0.015, 'paint': {'wall': 0x3b4a5e}})])

# ==== THE TOTAL UPGRADE (R361 to R363, 30 Dec 2026): a stepped ceiling with its cove light round a Singapore flat's rooms (his own idea: "Might as well install it as cove lights in the ceiling?"), curtains, pictures, an air-conditioner, plants: what a lived-in flat has
def stepped(x0, x1, z0, z1, h, w=.36, d=.14, sides='NSWE', wall=0xe8e6e0):
    """round a room: N the wall at z0, S at z1, W at x0, E at x1"""
    y = round(h - d / 2, 4); how = {'trough': .16, 'paint': {'wall': wall}}; out = []; ns = [[round((x0 + x1) / 2, 3), y, round(z0 + w / 2, 3), 0]] * ('N' in sides) + [[round((x0 + x1) / 2, 3), y, round(z1 - w / 2, 3), 3.1416]] * ('S' in sides)
    if ns: out.append(([round(x1 - x0, 3), d, w], ns, 'lbox', how))
    a, b = z0 + w * ('N' in sides), z1 - w * ('S' in sides); we = [[round(x0 + w / 2, 3), y, round((a + b) / 2, 3), 1.5708]] * ('W' in sides) + [[round(x1 - w / 2, 3), y, round((a + b) / 2, 3), -1.5708]] * ('E' in sides)
    if we: out.append(([round(b - a, 3), d, w], we, 'lbox', how))
    return out

# ---- his own flat on a high floor (e5c1's films of home, e5c4's mornings): the living and dining room, x 295.4 to 303, z -2.5 to 2.5 (the balcony's glass), ceiling 2.8
for _c in ('e5c1', 'e5c4'):
    place(_c, (300, 0, 0), things=[
        ('monstera', 295.86, 0, 2.02, 30, 1.32), ('hanging_picture_frame_02', 295.42, 1.52, -1.38, 90, 0.52), ('hanging_picture_frame_03', 295.42, 1.5, -0.74, 90, 0.44), ('fancy_picture_frame_01', 302.98, 1.5, -1.16, -90, 0.5)],
        put=[*stepped(295.4, 303.0, -2.5, 2.5, 2.8, wall=0xeeeeea), ([0.62, 2.56, 0.14], [[295.78, 1.34, 2.33]], 'drape', {'seed': 4, 'paint': {'drape': 0xa89a84, 'rod': 0x4a4038}}), ([0.5, 2.56, 0.14], [[302.7, 1.34, 2.33]], 'drape', {'seed': 9, 'folds': 5, 'paint': {'drape': 0xa89a84, 'rod': 0x4a4038}}),
             ([0.88, 0.29, 0.21], [[302.89, 2.4, -1.72, -1.5708]], 'aircon', {}), ([0.3, 0.3, 0.045], [[302.975, 1.98, -0.3, -1.5708]], 'clock', {}), ([0.086, 0.086, 0.03], [[295.416, 0.34, -1.9, 1.5708], [302.984, 0.34, -0.55, -1.5708]], 'plate', {'kind': 'socket'}), ([0.146, 0.086, 0.02], [[302.989, 1.28, -0.12, -1.5708]], 'plate', {'n': 3})])

# ---- the collector's house (e4c5): its living and dining room, one room round a corner, ceiling 2.7
_L = {'trough': .16, 'paint': {'wall': 0xe8e4da}}; _y = 2.63
place('e4c5', (-9, 0, -3), put=[([7.2, 0.14, 0.36], [[-8.7, _y, -5.32, 0]], 'lbox', _L), ([3.18, 0.14, 0.36], [[-5.28, _y, -3.55, -1.5708]], 'lbox', _L), ([3.76, 0.14, 0.36], [[-6.98, _y, -1.78, 3.1416]], 'lbox', {**_L, 'ends': [0, 1]}), ([6.38, 0.14, 0.36], [[-12.12, _y, -1.95, 1.5708]], 'lbox', _L), ([3.8, 0.14, 0.36], [[-10.4, _y, 1.42, 3.1416]], 'lbox', _L), ([2.84, 0.14, 0.36], [[-8.68, _y, -0.18, -1.5708]], 'lbox', _L)])

# ---- (1 Jan 2027, Chad's R390: "so many screenshots just showing plain colour all over") THE WALLS ONE STANDS BEFORE, found by measure (every place turned right round in, tools/place/plain.py): the café's wall past the clock: what an old coffee shop keeps in frames; his room's wall by the door: a picture and the switches
place('e5c2', (0, 0, 0), things=[('hanging_picture_frame_02', 2.488, 1.42, 1.86, -90, 0.56), ('hanging_picture_frame_03', 2.488, 1.52, 1.24, -90, 0.42), ('fancy_picture_frame_01', 2.488, 1.50, 2.46, -90, 0.40)])
place('e3c5', (1.5, 0, 2.4), things=[('hanging_picture_frame_03', 1.588, 1.40, 1.50, -90, 0.46)], put=[([0.146, 0.086, 0.02], [[1.588, 1.22, 1.98, -1.5708]], 'plate', {'n': 2})])
place('e4c5', (-7.6, 0, -5.0), things=[('fancy_picture_frame_01', -7.86, 1.50, -5.486, 0, 0.42)])
