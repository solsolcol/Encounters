#!/bin/sh
# v33.0 · Cheryl's takes: Meshy's own library actions laid on HER OWN rig by Meshy (R35 to R37), bought as candidates
# to be MEASURED before casting (arms against her skin, hands, head turn, pace): the stands picked by how the arms hang
# (e5c4's people/RECORD.md §6), the rest by what each scene needs. About 3 credits an action. Run once; every task id
# goes to the ledger (masters/v33.0/src/jobs.json) the moment it exists.
cd "$(dirname "$0")/../../.."
M="python3 -I masters/v33.0/people/meshy.py"
$M anim p55cheryl walk  1,115,30          # Walking_Woman, Quick_Walk ("We're leaving. Now."), Casual_Walk
$M anim p55cheryl stand 0,11,12,243,249   # Idle, Idle_02, Idle_03, Idle_3, Idle_9: two to be kept, by the arms' hang
$M anim p55cheryl talk  47,313,309        # Listening_Gesture, Talk_with_Hands_Open, Talk_with_Left_Hand_on_Hip
$M anim p55cheryl react 543,562,519,367,344,31   # Step_Back, Stumble_Walk, sliding_stumble, SideLying_Reach_Help, Stand_Up1, Catching_Breath
$M anim p55cheryl sit   32,363            # Chair_Sit_Idle_F (the armchair), Sit_Cross_Legged_on_Floor (the corridor's carpet)
$M anim p55cheryl phone 312               # Phone_Conversation (B, through the wall: heard more than seen)
# Her three takes the library has none of (18 Dec 2026): Meshy's text-to-motion (prime, 10 credits each), laid on her own
# rig by Meshy (3 each): asleep in the armchair (glimpse 2), crying seated (ending C), trembling (ending D). The prompts:
#   t2m c55asleep 6  "A young woman asleep sitting in an armchair: her head resting tilted against the chair's side wing, her
#                     body slightly curled toward that side, both hands resting flat on her thighs with the palms down and the
#                     fingers straight, slow sleeping breaths, otherwise very still."
#   t2m c55cry 6     "A young woman sitting on the front edge of an armchair crying quietly: head bowed, shoulders shaking with
#                     small sobs, both hands resting flat on her thighs with the palms down and the fingers straight, never
#                     touching her face."
#   t2m c55tremble 5 "A frightened young woman standing still in a corridor, her arms held close to her sides, trembling, her
#                     shoulders raised, glancing quickly behind her once and back, shifting her weight from foot to foot."
# $M t2m c55asleep 6 "..." ; $M t2m c55cry 6 "..." ; $M t2m c55tremble 5 "..."
# $M motion p55cheryl asleep c55asleep ; $M motion p55cheryl cry c55cry ; $M motion p55cheryl tremble c55tremble
# (R12, 18 Dec 2026: "There are so many clipping issues throughout this entire chapter". Measured by tools/probes/e5c5clips.mjs
# and e5c5seat.mjs: in 1203's armchair Asleep_Chair keeps her eyes open, holds her hands in the air before her belly and
# sinks her thighs into the seat cushion at every height tried (0 to 20 cm up, 0 to 12 cm forward: 1,300 to 2,700 crossings),
# and ending C's last shot looks at her from in front; in the taxi she was her standing rest lowered into the back seat, her
# legs through it. Two more text-to-motion takes on her own rig, sitting DEEP in the seat, thighs on the cushion, feet flat:
#   t2m c55sit 6   "A young woman sitting upright in the back seat of a car: her back against the seat back, her thighs
#                  resting on the seat cushion, knees bent at ninety degrees, both feet flat on the floor, both hands
#                  resting flat on her thighs with the palms down and the fingers straight, her head a little bowed as if
#                  reading, small breathing movements, otherwise still."
#   t2m c55doze 6  "A young woman asleep sitting deep in an armchair: her back against the chair back, her thighs resting
#                  flat on the seat cushion, knees bent, both feet flat on the floor, her head tilted and resting against
#                  the chair's side wing, both hands resting flat on her thighs with the palms down and the fingers
#                  straight, slow sleeping breaths, otherwise very still."
# $M t2m c55sit 6 "..." ; $M motion p55cheryl sitcab c55sit
# $M t2m c55doze 6 "..." ; $M motion p55cheryl doze c55doze
# Measured and photographed (e5c5seat.mjs, e5c5cab.mjs, 18 Dec 2026): Sit_Cab sits clean in the taxi's back seat 0.3 m forward
# of where her standing rest stood (no crossing with any seat; her head 6 cm from where the shots look); Doze_Chair does not read
# as asleep from any lens tried (her eyes are painted open, as every generated body's are, and her hands float a hand's width
# over her lap with the fingers spread; from behind, the right hand still shows over her knee), and its best place in the
# armchair still crosses the chair's front 404 times. One more, arms folded so no hand is in sight (R17), the head resting
# to one side so a lens beside her sees no open eye:
#   t2m c55sleep 6 "A young woman fast asleep sitting deep in an armchair: back against the chair back, thighs on the seat
#                  cushion, knees together and bent, both feet flat on the floor, arms folded loosely across her chest with
#                  each hand tucked under the opposite upper arm, her head fallen to her right and resting against the
#                  chair's side wing, slow sleeping breaths, otherwise completely still."
# $M t2m c55sleep 6 "..." ; $M motion p55cheryl sleep c55sleep
# Cast (people.sh cast, 18 Dec 2026): Sit_Cab and Sleep_Chair beside her others; Asleep_Chair and Doze_Chair bought, measured,
# photographed and refused (left out of her file: nothing plays them). Sleep_Chair sits by contact only in a LOW chair (the
# rooms' armchair made 24 % lower and 20 % shallower, b_world.js); seen only from behind her chair (her eyes are painted open,
# her hands rest on her stomach with the fingers apart).

