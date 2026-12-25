# parcelA.py <out> : the recipe, the research page and the tools of the stand's fifth cut, his shoulders and the clerk at his desk, over the newest commit
import subprocess,os,sys,shutil
R='/home/user/Encounters'; H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body/'; O=sys.argv[1].rstrip('/')+'/'
get=lambda f: subprocess.check_output(['git','-C',R,'show','HEAD:'+f]).decode('utf-8')
def put(f,s): os.makedirs(O+os.path.dirname(f),exist_ok=True); open(O+f,'w',encoding='utf-8').write(s)
def one(s,a,b): assert s.count(a)==1,(s.count(a),a[:120]); return s.replace(a,b)
s=get('masters/v33.0/people/calm.sh')
s=one(s,'''# her trousers; `rest` brings the hand itself, from the knuckles down, to the cloth beside it as somebody in front sees it, and keeps it there as she shifts. Both elbows fold 20 degrees inward, so the forearm hangs straight down from them. The hip over the leg that bears her 6 degrees up, her neck over that foot (it stood 2 cm to the
# other side), the free foot 15 cm before it and turned out, her chest 5 degrees turned; her talk rocks a third as far
''','''# her trousers; `rest` brings the hand itself, from the knuckles down, to the cloth beside it as somebody in front sees it, and keeps it there as she shifts. Both elbows fold 20 degrees inward, so the forearm hangs straight down from them. Her talk rocks a third as far
# THE SAME ARMS ON A STRAIGHT TRUNK (the fifth cut, the same day; the judge of the fourth, live in build 240: "her chest has slid over to her right and her belly sticks out, as if pregnant"): that hip stood 6 degrees up and her neck over the foot that bears her, so her back made an S: read on her shirt from in front, the chest's middle was 3 to 5 cm
# to one side of the waist's. 3.5 degrees now, the neck over the hips' middle, the chest's middle within 1.5 cm of the hips' all the way up, her shirt falling straight from the bust; the free foot 10 cm before the other
''')
s=one(s,'"Idle=weight=-1,6,2,15,16,6,25,-4" "Idle_Calm=on=Idle:0;tilt=3,-2;turn=5;$R" "Talk_Calm=on=Idle:0;tilt=3,-2;sway=5.1;turn=5;$R"','"Idle=weight=-1,3.5,2,14,14,6,22,-3" "Idle_Calm=on=Idle:0;tilt=1,0.6;turn=4;$R" "Talk_Calm=on=Idle:0;tilt=1,0.6;sway=5.1;turn=4;$R"')
s=one(s,'"Shaken=legs=Idle:0;trunk=3;tilt=3,-1.5;','"Shaken=legs=Idle:0;trunk=3;tilt=1,0.6;')
s=one(s,'''node tools/carriage.mjs assets/p55zav.glb assets/p55zav.glb --cm 40 "Idle=weight=1,4.5,5.5,21,10,8,14,-4" "Idle_3=on=Idle:0;trunk=3;tilt=-1,-1.5;turn=-6;fold=18,20;elbow=16,12;palm=27,24;arms=8,1,7,1"
''','''node tools/carriage.mjs assets/p55zav.glb assets/p55zav.glb --cm 40 "Idle=weight=1,4.5,5.5,21,10,8,14,-4"
# HIS SHOULDERS OVER HIS CHEST FROM THE SIDE TOO (the judge of build 240, D 134.2 on a desktop, he in the foreground: "round-shouldered, the neck poked forward, the upper arm pushed back"): the shoulders R237 opened stood 3.2 cm behind the foot of his neck as he stands (2.3 more on the side his chest turns to), as he was modelled 0.9.
# Level with it now, as wide and as high as they were (37 cm from joint to joint, 36.2 before), and the arms hang straight down from them
node tools/shoulders.mjs assets/p55zav.glb assets/p55zav.glb --cm 24.1 "Idle_3=17.8,-7.0,0.6"
node tools/carriage.mjs assets/p55zav.glb assets/p55zav.glb --cm 40 "Idle_3=on=Idle:0;trunk=3;tilt=-1,-1.5;turn=-5;fold=18,20;elbow=16,12;palm=27,24;arms=8,0,7,0"
''')
put('masters/v33.0/people/calm.sh',s)
s=get('masters/v33.0/people/clerk.sh'); a='node tools/carriage.mjs assets/p55clerk.glb assets/p55clerk.glb --cm 40 "Idle_3=palm=14,21;arms=6,3,7,5"\n'; assert s.count(a)==1 and s.endswith(a)
s+='''# HIS HANDS ON HIS DESK (25 Dec 2026, five judges of the lobby: "he talks with both arms hanging dead behind his desk"). No take the game owns stands with its hands at rest on a counter (read over all 112 bodies), and Meshy's list has none. So Desk_Stand: his own Idle_3, its rocking kept to a third (a man who leans on a counter), his collar bones let
# down as the game lets Idle_3's down (c_cast.js STAND_SH, by the take's name: without it he stood hunched), and the arms of Meshy's Sit_Rest (e5c1's Marcus: both hands flat and still) laid on his rig and solved by shoulder and elbow alone so that both hands lie on the desk's top all through, palms down; his wrists and fingers are Idle_3's own, not one bent, his
# forearms turned 33 degrees at the elbow at the most (R20: 35). IT IS MADE FOR THE PLACE HE STANDS AT (b_world.js STATION.lobby: 0.24 m behind DESK.x0, 8 cm up on his side's raised floor, turned 0.22; the desk's top 1.14 m, 1.017 over his soles in his file, for the game draws him 4.3 cm higher than it): move him, turn him or change the desk, and these
# lines are run again with the new numbers. It prints how far over the wood his hands lie: half a centimetre in it at the worst
node tools/retarget.mjs assets/p51marcus.glb assets/p55clerk.glb $D/rest.glb Sit_Rest same --align
node tools/handsrest.mjs assets/p55clerk.glb assets/p55clerk.glb "Desk_Stand=Idle_3;arms=Sit_Rest@2;hands=Idle_3@2;still=0.35;collar=1;top=1.017;edge=0.1947;slant=12.6;L=0.115,0.06,45,0;R=0.155,0.035,38,0" --armsfile $D/rest.glb --find
# (and the white between his ring finger and his little one, the generator's own bare paper, never seen before his hands lay on the desk)
node tools/handfleck.mjs assets/p55clerk.glb assets/p55clerk.glb
'''
put('masters/v33.0/people/clerk.sh',s)
s=get('docs/research/V34.0-BODIES.md')
s=one(s,"| 6 / 6, then as far as the hand touches (4.8 to 7 in the end) | right leg, the hip 6 degrees up, the neck over that foot, the free foot 15 cm before it |","| 6 / 6, then as far as the hand touches (4.8 to 7 in the end) | right leg, the hip 3.5 degrees up (6 in build 240: her back made an S), the neck over the hips' middle, the free foot 10 cm before the other |")
s=one(s,"| the clerk (Idle_3) | 57 / 56 | 14 / 21 | 7 / 7 | 6 / 7 | behind his desk: his own |","""| the clerk (Idle_3) | 57 / 56 | 14 / 21 | 7 / 7 | 6 / 7 | behind his desk: his own |
| the clerk at his desk (Desk_Stand) | hanging dead behind it | flat on its top, 16 and 18 degrees from level across the hand | elbows bent 72 / 59 | upper arms 30 and 38 from straight down | his Idle_3, a third of its rocking, 8 cm up on the raised floor behind the counter |

**A trunk, read on the drawn cloth** (25 Dec 2026, the judge of build 240: "her chest has slid over to her right and her belly sticks out, as if pregnant"). From in front, the middle of her outline at eight heights from the hip joints to the collar, centimetres to her left of the hip joints' middle: as she was modelled 0.7 1.0 1.1 0.7 0.8 -0.1 -1.6, the neck 0.9; build 240
0.6 1.5 2.3 2.7 1.8 0.7 -1.1, the neck -1.8 (the waist 3 to 5 one side of the chest); now 0.6 1.1 1.6 1.9 1.7 1.6 0.4, the neck 0.8. From the side, how far forward her front stands at the same heights: 14.6 15.0 15.4 15.6 15.5 15.8 12.6: no part of the belly before the bust, 3 cm before the breastbone (4.6 as she was modelled). His shoulder joints from the side, against the foot of
his neck: 0.9 cm behind it as he was modelled, 3.2 in build 240, level now.""")
put('docs/research/V34.0-BODIES.md',s)
for f in ('handsrest','handfleck'): os.makedirs(O+'tools',exist_ok=True); shutil.copy(H+'tools/%s.mjs'%f,O+'tools/%s.mjs'%f)
print('parcel A\'s words')
