#!/bin/sh
# v29.0 (from masters/v28.0/people.sh) · Grace and Marcus, from their bodies and takes to the game's files:
#   BPY=<Blender's Python with xatlas> sh masters/v29.0/people/people.sh [grace|marcus]
# A person is ONE skeleton and two skins (plan §6: "both are story people: their full model within 2.2 m", v26.5):
#   assets/p51<name>.glb    the NEAR body with every take this person wears (src/people/body-<name>-40000.glb: Meshy's own
#                           remesh at 40,000, the rig laid on it by tools/riglod.mjs: people/bodies.sh);
#   assets/p51<name>h.glb   the generator's own model, EVERY triangle, drawn within 2.2 m and in the films' close shots;
#                           no takes of its own: bound at run time to the near body's bones by name (as chapter 5's).
# Nothing is thinned. Each level goes through tools/prepmonk.mjs with NOTHIN=1 and REPAINT (v26.1: the paint laid out again
# by xatlas, the face three times its share, the head two, the hands one and a half, baked from the generator's 8192 sheet,
# drawn with mipmaps), the switches Master Zavier's first body proved (WSMOOTH=0 XSCALE=1000 FINS=1: masters/v28.0/make.sh
# §6), the full body repainted too (HEROKEEP empty). Colour 2048 on both.
#   1. tools/mergetakes.mjs merge: the near body with every take this person wears, each under the name the chapter asks for;
#   1b. tools/calmarms.mjs: the RAW library stands and walks' arms brought in (CALM; a take already brought in at its own
#       body's prep, Mala's, is not named);
#   2. prepmonk, a level at a time; the merged file cleared on the prep's own exit status;
#   3. every take is then LOOKED AT and MEASURED as a motion (people/RECORD.md §4), never from this script's say-so.
cd "$(dirname "$0")/../../.."
SRC=masters/v29.0/src/people
prep() { # prep <in> <out> <sheet px> <log>
  env NOTHIN=1 TEX=$3 NOMAP=1 CHARTFIX=1 FINS=1 WSMOOTH=0 XSCALE=1000 REPAINT=1 MENDOUT=${MENDOUT:-12} BPY=${BPY:?BPY is Blender\'s Python with xatlas: masters/v26.1/make.sh} \
      FACE=${PFACE:-3} HEADK=${PHEADK:-2} HANDK=1.5 PAD=3 node tools/prepmonk.mjs $1 $2 1 >> $4 2>&1
}
one() {  # one <name> <near body> <full rigged body> <take args...>
  n=$1; body=$2; full=$3; shift 3; log=$SRC/$n-people.log; : > $log
  [ -f $body ] || { echo "$n: no near body yet ($body)"; return; }
  if [ -n "$ONLYFULL" ]; then PHEADK=${HHEADK:-1} prep $full assets/p51${n}h.glb 2048 $log && echo "$n -> assets/p51${n}h.glb ($(node tools/tricount.mjs --n assets/p51${n}h.glb))"; return; fi
  node tools/mergetakes.mjs merge $body $SRC/merged-$n.glb "$@" >> $log 2>&1 || { echo "$n: merge failed (see $log)"; return; }
  [ -z "$CALM" ] || node tools/calmarms.mjs $SRC/merged-$n.glb $SRC/merged-$n.glb $CALM >> $log 2>&1 || { echo "$n: calmarms failed (see $log)"; return; }
  if prep $SRC/merged-$n.glb assets/p51$n.glb 2048 $log; then rm $SRC/merged-$n.glb; else echo "$n: prep failed (see $log)"; return; fi
  # (the full body's hair is half its triangles: with the head given twice its share there, the face drew at 1,398 texels a
  #  metre on Grace's full body against 2,240 on her near one. The full level is laid out with the head at its own share,
  #  PHEADK=1 by default: RECORD.md §5)
  PHEADK=${HHEADK:-1} prep $full assets/p51${n}h.glb 2048 $log || { echo "$n: full prep failed (see $log)"; return; }
  echo "$n -> assets/p51$n.glb ($(node tools/tricount.mjs --n assets/p51$n.glb)), assets/p51${n}h.glb ($(node tools/tricount.mjs --n assets/p51${n}h.glb))"
}
WANT="$*"; all=0; [ -z "$WANT" ] && all=1
go() { [ $all -eq 1 ] && return 0; for w in $WANT; do [ "$w" = "$1" ] && return 0; done; return 1; }
# R35/R36/R37 (Chad, 30 Nov 2026: "Why didnt you just use the models as is from meshy with the animations from meshy";
# "the whole meshy flow should include rigging and adding animations all directly from meshy"): EACH PERSON RIGGED AGAIN AT
# MESHY FROM THE VERY MODEL IN THE GAME (their tasks had expired: meshy.py MODEL_FILE; `grace1` 66 joints, `marcus3` 72, every
# finger) AND GIVEN MESHY'S OWN LIBRARY ANIMATIONS ON THAT RIG, played as they come: NO calming, nothing retargeted from another
# body. The takes keep the names the chapter asks for: Grace's `gsofa` is Meshy's Chair_Sit_Idle_F (library 32), `rise` its
# Sit_to_Stand_Transition_F (52), Sitting_Answering_Questions (307), Idle_3 (243), `Walking` her rig's own walk; Marcus's
# Chair_Sit_Idle_M (33), Sitting_Answering_Questions (307), Idle_3 (243), Stand_and_Chat (56), Talk_with_Hands_Open (313),
# Climb_Stairs (441), `Walking` his rig's own. BUILD 9 (30 Nov 2026, build 8's pictures): Idle_3 holds both arms out, palms
# forward, fingers spread (Marcus behind the sofa read as about to grab her), so both stand in Meshy's plain `Idle` (library 0,
# bought onto each rig: take-<name>-idle0.glb) and Idle_3 is skipped ("-"); Climb_Stairs (a hands-and-feet scramble, never
# used) is skipped too. Marcus's rest is `Sit_Rest`, Meshy's own text-to-motion laid on his rig by Meshy (task msit in
# src/people/jobs.json, 13 credits: "sits upright ... both hands resting flat on the tops of his thighs"): Meshy's library
# had no sit that fits his body in this chair (Sit_on_Chair_Arms_Crossed crossed his forearms in an X, both hands splayed;
# Chair_Sit_Idle_F, Grace's calm sit, sank his hands into his own thighs: build 9's pictures). Not merged, either. His
# Chair_Sit_Idle_M hangs his wrists at 0.446 m over the rattan chair's 0.42 m cushion, his fingers into it (measured, build 8's
# m_player picture), and Chair_Sit_Idle_M, no longer played, is skipped. The near body is the same 40,000 remesh laid on the new rig by riglod
# (body-<name>-40000.glb). Each file is written BESIDE (src/people/out-*) and moved over assets/, so no hard link in dist/ or a
# snapshot changes under a live build. RETARGETED=1 runs the old lines below.
if [ -z "$RETARGETED" ]; then
  meshy() { # meshy <name> <near> <full> <takes...>
    n=$1; body=$2; full=$3; shift 3; log=$SRC/$n-people.log; : > $log
    node tools/mergetakes.mjs merge $body $SRC/merged-$n.glb "$@" >> $log 2>&1 || { echo "$n: merge failed (see $log)"; return; }
    if prep $SRC/merged-$n.glb $SRC/out-p51$n.glb 2048 $log; then rm $SRC/merged-$n.glb; else echo "$n: prep failed (see $log)"; return; fi
    PHEADK=${HHEADK:-1} prep $full $SRC/out-p51${n}h.glb 2048 $log || { echo "$n: full prep failed (see $log)"; return; }
    mv $SRC/out-p51$n.glb assets/p51$n.glb && mv $SRC/out-p51${n}h.glb assets/p51${n}h.glb
    echo "$n -> assets/p51$n.glb ($(node tools/tricount.mjs --n assets/p51$n.glb)), assets/p51${n}h.glb ($(node tools/tricount.mjs --n assets/p51${n}h.glb))"
  }
  # BUILD 10 (R42 to R55, 1 Dec 2026): BOTH MADE AGAIN from new pictures in his A pose (R47: arms straight, palms to the
  # floor, fingers straight and together, thumbs alongside; each MEASURED against his photograph by tools/probes/apose.py:
  # people/PROMPTS4.txt), by Meshy with NO pose setting (R54/R55: its a-pose turned the palms forward), rigged with NO
  # FINGER BONES (R46: as his own models; meshy.py FINGERS=0), their takes Meshy's own on these rigs. Each stands in
  # `mstand`, Meshy's text-to-motion laid by Meshy ("stands upright, relaxed and still ... both arms hanging loosely
  # straight down at the sides"), named Idle so the chapter's rests are unchanged; Marcus sits in `msit` (Sit_Rest) as before.
  # The first throws' lines (grace1, marcus3: fingers fanned in the bind, a code pass rebending them, R43) are in git.
  go grace && meshy grace $SRC/body-grace3-40000.glb $SRC/rigged-grace3.glb \
    $SRC/take-grace3-lib.glb:gsofa,rise,Sitting_Answering_Questions $SRC/take-grace3-walking.glb:Walking $SRC/take-grace3-mstand.glb:Idle
  # BUILD 11 (R57, 1 Dec 2026: "why is marcus hands floating like that? Put those hands down on his thighs naturally, only move
  # his hands when he talks"): two of Meshy's takes tried on marcus5 as his seated rest, both refused by photograph from in
  # front of him and from the player's place (build 11's lab): library 32 (Chair_Sit_Idle_F, take-marcus5-sitlib.glb) sank
  # his fingers into his thighs; library 58 (Step_to_Sit_Transition, take-marcus5-sit58.glb, 3 credits) rests its hands on
  # its knees, but laid down to this chair's floor (the seat's legs, c_cast.js `down`) his knees drop and the hands hover
  # 10 cm over them, and with the take's own legs his soles stand 10 cm under the floor (its chair is about 0.10 m higher
  # than the rattan chair's 0.42). Build 13: library 58 again, its own legs (c_cast.js seat `legs`: set down by his soles),
  # and the rattan chair drawn taller to its seat (b_world.js RATTAN_UP): the place fitted to the take (v29.0, R35/R36/R37).
  go marcus && meshy marcus $SRC/body-marcus5-40000.glb $SRC/rigged-marcus5.glb \
    $SRC/take-marcus5-lib.glb:Sitting_Answering_Questions,Stand_and_Chat,Talk_with_Hands_Open \
    $SRC/take-marcus5-walking.glb:Walking $SRC/take-marcus5-mstand.glb:Idle $SRC/take-marcus5-sit58.glb:Sit_Rest
  echo PEOPLE DONE; exit 0
fi
# GRACE (1.60 m; 66 joints, every finger). Her takes (RECORD.md §4): Mala's stand, walk and listening (a woman's, brought in
# at Mala's prep: not calmed again), Amma's seated rest and rise, the seated hermit's hand held out low and seated talk
# (retargeted: people/retakes.sh), and the two motions written for her (people/MOTIONS.txt): gsofa (restless on the sofa,
# the strap twisted) and gcry (the long breath out, then her hands over her face).
go grace && ( CALM="" one grace $SRC/body-grace-40000.glb $SRC/rigged-grace.glb \
  $SRC/takes-grace-ret.glb:Idle_3,Walking,Listening_Gesture,wsit,rise,palmover,Sitting_Answering_Questions \
  $SRC/takes-grace-gsofa.glb:gsofa $SRC/takes-grace-gcry.glb:gcry )
# MARCUS (1.72 m; his rig came back with 52 joints and no fingers, MENDED here to 26 at no credits: people/rigmend-marcus.json,
# on his near body and his full body alike). The library's stand, listening, chat (Jun's raw library file: calmed here) and
# talk (Mr Koh's), Ravi's kneel by a chair, the seated hermit's chair sit and seated talk, his rig's own walk, and mknock.
# SECOND THROW (R5/R6, 27 Nov 2026): his new rig came back with every finger (72 joints, six empty stray bones on the
# forearms holding no skin): no mend; his near body and full body are Meshy's own, and mknock is laid on this rig at Meshy
# (takes-marcus-mknock.glb). FIRSTTHROW=1 runs the first throw's mended way below (its files are src/people/first/first-*).
# THIRD THROW (R7, 27 Nov 2026, CAST-3: made again WITHOUT GLASSES): the same line, on the third rig (70 joints, every finger;
# four stray bones under the head, Bone_029 to Bone_032, the most weight on no point). The second throw's files are
# src/people/second/second-*. Write the assets only after their hard links into dist/ and snapshots are broken: prepmonk
# writes in place (RECORD.md §9: a working build linked the full body mid-prep and its copy changed under it).
go marcus && [ -z "$FIRSTTHROW" ] && ( CALM="Idle_3=7,0.6 Stand_and_Chat=7 Listening_Gesture=7 Walking=7,0.5,0.7" one marcus $SRC/body-marcus-40000.glb $SRC/rigged-marcus.glb \
  "$SRC/takes-marcus-ret.glb:Idle_3,Listening_Gesture,Stand_and_Chat,Talk_with_Hands_Open,kneelhold,Chair_Sit_Idle_M,Sitting_Answering_Questions,Walking" \
  $SRC/takes-marcus-mknock.glb:mknock )
go marcus && [ -n "$FIRSTTHROW" ] && ( [ -f $SRC/body-marcus-40000m.glb ] || node tools/rigmend.mjs $SRC/body-marcus-40000.glb $SRC/body-marcus-40000m.glb masters/v29.0/people/rigmend-marcus.json > $SRC/marcus-rigmend-near.log 2>&1
  CALM="Idle_3=7,0.6 Stand_and_Chat=7 Listening_Gesture=7 Walking=7,0.5,0.7" one marcus $SRC/body-marcus-40000m.glb $SRC/mended-marcus.glb \
  "$SRC/takes-marcus-ret.glb:Idle_3,Listening_Gesture,Stand_and_Chat,Talk_with_Hands_Open,kneelhold,Chair_Sit_Idle_M,Sitting_Answering_Questions,Walking" \
  $SRC/takes-marcus-knock.glb:mknock )
echo PEOPLE DONE
