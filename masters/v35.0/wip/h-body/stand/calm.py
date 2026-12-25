# calm.py <in calm.sh> <out calm.sh> : the recipe's new lines, on whatever the newest calm.sh is
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
one('''# HER ARMS IN: her stand and her talk,''','''# HER FEET ON THE FLOOR, HER HIPS OVER THEM (24 Dec 2026; judges who had not read each other: "float", "shop dummies", "tips forward from the ankles"). Read on her posed skin in the films (tools/gpu/q/feet.js): her right shoe stood 1.4 cm over the floor whole,
# her left heel 1.5, and her hips 5.1 cm before her ankles, 4 degrees: the library's Idle was made on a body with other shoes. Both soles flat as she was modelled, the feet under her (1.8 degrees, a person's) and pointing where she faces (they stood 58 degrees open; people's 14), in the take once; hips, trunk, arms and head where
# they were. First of all, for every stand of hers is on these legs, Shaken's too. Thigh 39 cm as the game draws her
node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Idle=toes=6,9;sole;lean=1.8@0"
# HER ARMS IN: her stand and her talk,''')
one('''# HER FEAR ON HER FEET (24 Dec 2026)''','''# HER WALK UPRIGHT, HER ARMS BY HER SIDES (24 Dec 2026, a judge of ending D: "holds both arms out from her sides at once", "her knees stay deep-bent as she walks away"). The knee that bears her bent 23 to 25 degrees long after the heel (people's: 17 at most, 4 to 8 by the
# middle of the step); both upper arms hung 12 degrees out and 13 behind her the whole stride and swung through 42 (people's at her pace: about 34), 24 and 27 in the hurry, where her elbows stood bent 71 degrees and a hand at her belly (a runner's; 50 now: more than her walk's 21, as fear bends them, tools/fleewalk.mjs); and her neck was bent back 30 degrees from the line she was modelled with, her head behind her shoulders
# until she stood. The feet go exactly where they went. Read left against right again by tools/gaitsym.mjs: even; no picture of it held twice
node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Quick_Walk=tall=14;swing=32;neck=4;fore=5;arms=8.5,-7" "Walk_Flee=tall=14;neck=4;elbow=50;arms=12,-16"
# HER FEAR ON HER FEET (24 Dec 2026)''')
one('"Idle_3=17.6,-4.3,-2.6" "Walk_Even=17.6,-4.5,-2.0" "Walk_Hurry=17.6,-4.5,-2.0" "Listening_Gesture=17.6,-4.5,-2.0" "Long_Breathe_and_Look_Around=17.6,-4.3,-2.4" "Chair_Sit_Idle_M=17.2,-5.0,-1.2;chest=4,1@9.45-10.55"',
    '"Idle_3=17.6,-7.0,-1.8" "Walk_Even=17.6,-7.0,-1.8" "Walk_Hurry=17.6,-7.0,-1.8" "Listening_Gesture=17.6,-7.0,-1.8" "Long_Breathe_and_Look_Around=17.6,-7.0,-1.8" "Chair_Sit_Idle_M=17.2,-6.5,-1.2;chest=4,1@9.45-10.55"')
one('''change one, search the other again
''','''change one, search the other again
# FINISHED THE SAME NIGHT (two judges: "shoulders at his chin", "coat-hanger shoulders", "head pushed forward"): the first cut held both joints 4.3 cm under the neck's, nearer his ears than he was modelled; as he was modelled now, 7 under, and as wide open as they were
''')
one('''# HER WALK (R207, 24 Dec 2026:''','''# AND UPRIGHT AS SHE TALKS, HER ARMS HANGING (24 Dec 2026, the same judges: "she stoops like an old woman, arms behind her body"): her talk leaned 15 degrees forward from the hips and both arms hung 12 to 24 behind her; and her left arm stood 12 degrees off her side as she rests
node tools/carriage.mjs assets/p55cheryl.glb assets/p55cheryl.glb --cm 39 "Idle_Calm=on=Idle:0;arms=9.2,3" "Talk_Calm=on=Idle:0;trunk=3;neck=4;arms=8.5,2"
# HER WALK (R207, 24 Dec 2026:''')
s=s.rstrip('\n')+'''
# HIS FEET ON THE FLOOR, HIS HEAD OVER HIS SHOULDERS (the same judges: "he stands on his toes, heels in the air"): his left heel stood 3.6 cm off the floor, his right 1.7, his hips 5.1 cm before his ankles; his neck leaned 5 to 8 degrees further forward than he was
# modelled with. Both soles flat, the feet under him and pointing where he faces (they stood 73 degrees open, a dancer's), the neck back on its line, his face as it was; his walks' bearing knee 29 degrees to 21 (his step is long for his leg: as near a person's as it lets), and his forearms go forward as they swing, no longer across him with the elbows out. Thigh 40 cm as the game draws him.
# WHERE SOMEBODY'S FEET COME DOWN, THE SHADE UNDER THE SHOES IS TOLD: b_worldz_people.js PLWHO `ank`, the lower ankle over the floor as they stand (tools/gpu/q/feet.js reads it)
node tools/carriage.mjs assets/p55zav.glb assets/p55zav.glb --cm 40 "Idle=toes=9,12;sole;lean=1.8@0" "Idle_3=on=Idle:0;neck=1;arms=7.5,4" "Walk_Even=tall=21;fore=-9;arms=6.3,2" "Walk_Hurry=tall=21;fore=-9;arms=6.3,2"
'''
open(sys.argv[2],'w',encoding='utf-8').write(s)
