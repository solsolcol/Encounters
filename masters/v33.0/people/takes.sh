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
