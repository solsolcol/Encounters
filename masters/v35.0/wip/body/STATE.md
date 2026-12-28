# BODY · STATE (28 Dec 2026)
NOW: reading (START, CARD, plan section 8, plan-b HANDOVER). Tree made at c38bd2ee.
NEXT: lay plan-b.patch in tree (git apply), look at what of it is already live; then arms.sh.
08:47 · carriage.mjs (`only=`) and masters/v32.0/people/arms.sh laid in my tree (plan-b.patch adapted by hand; its balcony part (a) is not needed: the camera's piece mended the town's edge its own way, live). Jason's stand tried as the hand-over says (fold=28,24;elbow=26,28;palm=18,24;arms=16,-14,14,-11, no rest).
 node_modules at home for model tools: ag/body/nm (links: /home/user/deps + Encounters); the tree's node_modules points there.
 ten files made: ag/body/arms/*.glb (sametakes: only shoulders and elbows of the named takes changed).
 CARD: /root/body/enc (copy at the tip, node_modules -> /root/body/nm), /root/body/arms (the same ten), x/ my scripts. Carry: base64 a tgz (text only!), farm.py ask "carry" ... --with X.b64 --light --by BODY --on card1 --twice.
 NOTE: Jason's stand is laid again AT RUN TIME (c_cast.js EASY54: hips up, trunk 11 degrees back, arms:1): his arms must be measured in the game, not in the file alone.
NEXT: read gaps (tools/armall.mjs, not to commit), then a lab page on the card to see all nine near from every side (arms, armpits, collars).
09:02 · THE BODY ROOM works: on the card two standing pages (/root/body/lab.sh <name> e5c4 900 1400 1 ["SWAP;list;"]): `o` = live 260, `n` = with my ten files; x/room.py <list.json> <out> o [n] = pictures of one person by himself from any side (0.05 s each); x/room.js q.film=1 as the film draws him. home: /root/home.sh <folder>, at home w/get.sh <name> <id>.
 At home: w/view.py draws any body in any take with our own small z-buffer; w/inv.py measures the skin turned inside out.
 THE TEAR'S CAUSE (Lily, p53lilyh + p54lily): no hole in the mesh: the deep crease from armpit to breast is tied to arm/shoulder above and trunk below, and in the talk (Talk_with_Right_Hand_Open: 60 to 70 cm2 of skin turned over; Stand_and_Chat 50) one side slides over the other. Idle_3: none. THE MEND: weights made a smooth function of place near the crease (both sides of a fold tied alike), in every file of her.
09:35 · THE CLOTH: three faults, one tool to come (tools/cloth.py + tools/clothio.mjs in my tree):
  (1) the torn armpits, V-shaped collars, square neckline (Mei Ling), back collar's notch: the ties. Prototype w/soft2.py: the shirt's ties smoothed in SPACE (Gaussian 2 cm), the trunk held by the two of its bones a point lies between (else a fifth bone is cut off and the cloth steps): tears gone in every picture (w/c3.jpg).
  (2) collars with a skin-coloured fringe, cloth paint on the arm under the sleeve: the paint. Prototype w/cutline.py: min-cut on the mesh finds the true line in the valley under the cloth's edge (right on all 8 bodies, w/cutl.jpg); texels on the wrong side to be painted from their own side.
  Only bones/shares lists and the sheet of the files change (tools/tailor.mjs' way of writing: everything else byte for byte). The neck's own skin above the collar keeps its ties (HEADS' faces end 0.6 to 2.4 cm over the neck joint).
  FOR HEADS: their p5*hf files want the same command run on them as the last step.
  Side views: Ryan, Lily, Rose stand on knees bent 20 to 28 degrees (stance.mjs): not mine to change (shoulder and elbow only): say so to MAIN.
