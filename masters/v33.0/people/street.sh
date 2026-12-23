#!/bin/sh
# v33.0 (R153, R159, 23 Dec 2026) · THE BANGKOK STREET'S CROWD: seven of the Wai Kru's crowd (e4c3) given the takes a pavement needs, every one a take the game already had (docs/ANIMATION-LIBRARY.md,
# R16/R17: reuse, never buy), laid in world space bone by bone (retarget.mjs --align --hips), then kept without the bodies (takesonly.mjs: the chapter draws e4c3's lighter and far bodies and only
# reads the takes). It replaces p55walkc.glb and p55walkf.glb (walkers.sh), and the near files e4devb, e4devd, e4deve, e4devg, whose bodies were downloaded only for their takes. Run from the root.
set -e
W=${W:-/tmp/street-takes}; mkdir -p "$W"
lay() { node tools/retarget.mjs "$1" "$2" "$3" "$4" "$5" --align --hips; }
for b in a b c d e f g; do
  case $b in c|d|g) S=assets/e4ton.glb;; *) S=assets/p53pim.glb;; esac       # the men walk and chat as Ton does (e4c3), the women as Pim (e5c3, Meshy's own woman's walk)
  lay $S assets/e4dev$b.glb "$W/$b-1.glb" Walking same
  lay $S "$W/$b-1.glb" "$W/$b-2.glb" Stand_and_Chat same
  lay assets/p55drv.glb "$W/$b-2.glb" "$W/$b-3.glb" Chair_Sit_Idle_M same
  lay assets/p55drv.glb "$W/$b-3.glb" "$W/$b-4.glb" Sitting_Answering_Questions same
  lay assets/p4ravi.glb "$W/$b-4.glb" "$W/$b-5.glb" Listening_Gesture same
  lay assets/e4noi.glb "$W/$b-5.glb" "$W/$b-6.glb" Checkout_Gesture meshy                                                                      # a seller's hands: Noi's at her shop (e4c4)
done
export FPS=12
t() { node tools/takesonly.mjs "$W/$1-6.glb" assets/p55st$1.glb "$2"; }
t a Idle_3,Walking,Chair_Sit_Idle_M,Sitting_Answering_Questions
t b Idle_3,Walking,Checkout_Gesture,Sitting_Answering_Questions
t c Idle_3,Walking,Stand_and_Chat,Chair_Sit_Idle_M
t d Idle_3,Walking,Checkout_Gesture,Listening_Gesture,Sitting_Answering_Questions
t e Idle_3,Checkout_Gesture
t f Idle_3,Walking,Chair_Sit_Idle_M,Sitting_Answering_Questions
t g Idle_3,Walking,Checkout_Gesture,Chair_Sit_Idle_M,Stand_and_Chat
