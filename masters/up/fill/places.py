# WHAT FILLS EACH PLACE, chapter by chapter (R346). Read by make.py. Metres of the chapter's own world; a row: (file, x, foot's height, z, turn in degrees: 0 its front to +z, 90 to +x, height in metres | dict).
FLAT = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'flat.json')))      # (chapter 4's flat, as that chapter furnishes it: chapter 5 is the same flat the next morning)

# ---- chapter 5: the same flat, next morning: the same furniture where nobody walks or stands in his films (left out: what lay on the table, now the tang-ki's; the boy's game on the floor, in his way to the altar; the broom beside the altar; the lamp's dome)
_out = {'ph_plastic_thermos', 'ph_wooden_bowl_01', 'ph_food_pears_asian_01', 'ph_binder_notebook', 'ph_gaming_console', 'ph_gamepad', 'ph_plastic_broom'}
OUT.setdefault('ch5', []).append({'on': [0, 0, 0], 'things': [t for t in FLAT['things'] if t[0] not in _out], 'put': [p for p in FLAT['put'] if p[2] != 'dome']})

# ---- episode 3, chapter 2: his own home at night (opening): the same flat again, a grown man's now: without the boy's things and the dining table's; its lamp left as it is
_boy = _out | {'ph_dirty_football', 'ph_boombox'}
OUT.setdefault('e3c2', []).append({'on': [-300, 0, 0], 'loose': 1, 'things': [t for t in FLAT['things'] if t[0] not in _boy], 'put': [p for p in FLAT['put'] if p[2] not in ('dome', 'rug')]})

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
    ('palmpot', 19.85, 0, 1.75, 0, 2.15), ('palmpot', 19.85, 0, 6.15, 140, 2.0), ('exterior_aircon_unit', 20.4, 2.95, -5.6, -90, 0.93), ('wheelbin', 19.75, 0, 9.5, -90, 1.12), ('carvan', 18.2, 0, -9.2, 90, 1.96)])

# ---- episode 5, chapter 1: her living room: the long bare wall behind the sofa (z -2.9) with pictures on it, a rug before it
place('e5c1', (0, 0, 0), things=[
    ('hanging_picture_frame_02', -0.5, 1.3, -2.87, 0, 0.5), ('fancy_picture_frame_01', 0.22, 1.5, -2.87, 0, 0.34), ('hanging_picture_frame_03', 0.2, 1.04, -2.87, 0, 0.4), ('hanging_picture_frame_02', 0.98, 1.34, -2.87, 0, 0.44)],
    put=[([2.7, 0.012, 1.75], [[0.7, 0.006, -0.95]], 'rug', {'paint': {'edge': 0x4a3527, 'cover': 0x9a7c55}, 'pics': {'face': ['ph_rug', {'wait': 0x5c4434, 'rough': 0.96}]}})])

# ---- chapter 3: the gathering in the car park: the caterer's corner outside the tent's right side, the boxes and rubbish of a long day on its left
place('ch3', (0, 0, 0), things=[
    ('foldtable', 7.05, 0, 6.35, 90, 0.76), ('pot_enamel_01', 7.05, 0.76, 5.8, 20, {'w': 0.42}), ('pot_enamel_01', 7.02, 0.76, 6.35, 200, {'w': 0.36}), ('plastic_thermos', 7.15, 0.76, 6.85, 60, 0.34), ('plastic_thermos', 6.95, 0.76, 7.02, 150, 0.34),
    ('gascyl', 7.2, 0, 7.72, 0, 0.72), ('gascyl', 6.78, 0, 7.9, 70, 0.72), ('basin', 6.9, 0, 4.85, 0, {'w': 0.55}), ('plastic_crate_01', 7.3, 0, 4.1, 4, 0.27), ('plastic_crate_01', 7.3, 0.27, 4.1, -5, 0.27), ('plastic_crate_02', 6.85, 0, 4.05, 88, 0.25),
    ('boxes', -7.35, 0, 6.3, 25, 0.95), ('trashbag', -6.85, 0, 8.1, 0, 0.55), ('trashbag', -7.4, 0, 8.4, 120, 0.5)])

# ---- episode 4, chapter 4: the flat of the woman in the wheelchair: the long wall behind him (x -0.95) with the family's pictures, a plant by the door
place('e4c4', (1, 0, 3), things=[
    ('hanging_picture_frame_03', -0.93, 1.36, 1.42, 90, 0.46), ('fancy_picture_frame_01', -0.93, 1.32, 1.95, 90, 0.34), ('hanging_picture_frame_02', -0.93, 1.42, 3.05, 90, 0.42), ('potted_plant_01', -0.62, 0, 0.72, 40, 1.25)])

# ---- episode 4, chapter 5: the collector's room (x -2 to 2, z 237.5 to 242.5): white walls with nothing on them: a collector's cabinets, his pictures, a plant in the corner
place('e4c5', (0, 0, 239), things=[
    ('vintage_cabinet_01', -0.15, 0, 242.14, 180, 2.05), ('chinese_cabinet', -1.68, 0, 241.55, 90, 1.95), ('potted_plant_01', 1.62, 0, 242.12, 10, 1.3), ('hanging_picture_frame_02', -1.96, 1.38, 239.75, 90, 0.5), ('hanging_picture_frame_03', -1.96, 1.4, 238.75, 90, 0.46), ('fancy_picture_frame_01', 1.4, 1.55, 242.46, 180, 0.4),
    ('ceramic_vase_02', -1.66, 0.99, 241.3, 0, 0.26), ('brass_vase_01', -1.66, 0.99, 241.8, 0, 0.34), ('book_encyclopedia_set_01', -0.55, 0.98, 242.1, 180, {'w': 0.5})])
