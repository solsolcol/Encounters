/* Every word the ENGINE says — one file, one place to change them all.
   ---------------------------------------------------------------------------
   This file is the UI half of the game's text. The other half (the chapter's
   own words: brief, prompt, choices, teachings) lives in the chapter file,
   because those belong to the chapter, not the engine.

   Chad edits BOTH halves from one Google Sheet; `textsync.mjs export` writes
   the sheet's CSV out of these files and `textsync.mjs import` writes it back
   in. Nothing here is generated — it stays hand-readable so a person can also
   just edit it directly.

   HOW IT REACHES THE SCREEN. Any element in shell.html carrying data-t="key"
   has its content replaced by the value below at boot. A few strings are used
   from code instead (the hints, which depend on the device).

   AN EMPTY VALUE HIDES THAT PIECE OF UI. That is deliberate: clearing a cell
   in the sheet is how you remove a line you do not want, without anyone
   having to touch code.                                                     */

(window.__TEXT__ = window.__TEXT__ || {});
Object.assign(window.__TEXT__, {

  // --- title screen --------------------------------------------------------
  'title.tabTitle':      'Master Z’s Encounters — The Game',
  'title.logoAlt':       'Master Z’s Encounters — The Game',
  'title.headingPlain':  'Master Z’s Encounters — The Game',
  'title.intro':         'A void deck. A stairwell. A hotel corridor at 3 AM. Ordinary places on the wrong night, and in each one, something you have to decide how to answer.',
  'title.start':         'Start game',
  'title.continue':      'Continue',
  'title.resumeNote':    'Picking up where you left off · {chapter}',
  'title.newGame':       'Start a new game',
  'title.chapters':      'Episodes',
  'title.controlsDesktop': '<b>Desktop</b> · W A S D to walk, move the mouse to look, <b>E</b> to interact with objects',
  'title.controlsPhone':   '<b>Phone</b> · left thumb walks, right thumb looks, <b>tap</b> objects to interact with them',
  'title.credits':       'Credits',

  // --- credits panel -------------------------------------------------------
  'credits.heading':     'Credits &amp; Attributions',
  'credits.intro':       'Creative works by other people used in this game, with thanks.',
  // each entry reads what / who / link, so the sheet keeps them together
  'credits.music':       'Music',
  'credits.musicWho':    'Leberch · Pixabay',
  'credits.musicLink':   'pixabay.com/users/leberch-42823964',
  'credits.hands':       'Hands and arms',
  'credits.handsWho':    'First person arms · Fab',
  'credits.handsLink':   'fab.com/listings/c9b121d9',
  'credits.ghost':       'Ghost',
  'credits.ghostWho':    'Kuntilanak, Indonesian ghost · Sketchfab',
  'credits.ghostLink':   'sketchfab.com · kuntilanak-indonesian-ghost',
  'credits.block':       'HDB block',
  'credits.blockWho':    'HDB · Sketchfab',
  'credits.blockLink':   'sketchfab.com · hdb',
  'credits.mum':         'The mother',
  'credits.mumWho':      'Casual woman in brown dress, rigged · Sketchfab',
  'credits.mumLink':     'sketchfab.com · casual-woman-in-brown-dress',
  'credits.chair':       'The chairs',
  'credits.chairWho':    'Plastic chair · Sketchfab',
  'credits.chairLink':   'sketchfab.com · plastic-chair',
  'credits.cars':        'The cars',
  'credits.carsWho':     'Low poly cars · Sketchfab',
  'credits.carsLink':    'sketchfab.com · low-poly-cars',
  'credits.guangong':    'The altar statue',
  'credits.guangongWho': 'EinScan Pro HD statue of Guan Gong · Sketchfab',
  'credits.guangongLink': 'sketchfab.com · statue-of-guan-gong',
  'credits.encik':       'The audience',
  'credits.encikWho':    'Encik Lim Cheng Teck, duduk · Sketchfab',
  'credits.encikLink':   'sketchfab.com · encik-lim-cheng-teck-duduk',
  'credits.tangki':      'The tang-ki',
  'credits.tangkiWho':   'Old man, rigged · Sketchfab',
  'credits.tangkiLink':  'sketchfab.com · old-man-rigged-3d-model',
  'credits.boy':         'The boy in the crowd',
  'credits.boyWho':      'Chinese boy · Sketchfab',
  'credits.boyLink':     'sketchfab.com · chinese-boy',
  'credits.bed':         'The bed',
  'credits.bedWho':      'Old bed · Sketchfab',
  'credits.bedLink':     'sketchfab.com · old-bed',
  'credits.ward':        'The wardrobe',
  'credits.wardWho':     'Wardrobe · Sketchfab',
  'credits.wardLink':    'sketchfab.com · wardrobe',
  'credits.table':       'The study table',
  'credits.tableWho':    'Study table · Sketchfab',
  'credits.tableLink':   'sketchfab.com · study-table',
  'credits.deskchair':   'The desk chair',
  'credits.deskchairWho': 'Chair · Sketchfab',
  'credits.deskchairLink': 'sketchfab.com · chair',
  'credits.curtain':     'The curtain',
  'credits.curtainWho':  'Curtain · Sketchfab',
  'credits.curtainLink': 'sketchfab.com · curtain',
  'credits.stand':       'The man at the tent edge',
  'credits.standWho':    'Standing man · Sketchfab',
  'credits.standLink':   'sketchfab.com · standing-man',
  'credits.shrine':      'The second altar figure',
  'credits.shrineWho':   'Seated shrine figure with sword, Thailand · Sketchfab',
  'credits.shrineLink':  'sketchfab.com · seated-shrine-figure-with-sword-thailand',
  'credits.altar':       'The home altars',
  'credits.altarWho':    'Vietnamese altar · Sketchfab',
  'credits.altarLink':   'sketchfab.com · vietnamese-altar',
  'credits.sofa':        'The living room sofa',
  'credits.sofaWho':     'Sofa · Sketchfab',
  'credits.sofaLink':    'sketchfab.com · sofa',
  'credits.bunk':        'The bunk beds',
  'credits.bunkWho':     'Bunk bed · Sketchfab',
  'credits.bunkLink':    'sketchfab.com · bunk-bed',
  'credits.flash':       'The flashlight',
  'credits.flashWho':    'Flashlight · Sketchfab',
  'credits.flashLink':   'sketchfab.com · flashlight',
  'credits.kamaz':       'The tonner',
  'credits.kamazWho':    'Kamaz 5330 · Sketchfab',
  'credits.kamazLink':   'sketchfab.com · kamaz-5330',
  'credits.forest':      'The forest and its road',
  'credits.forestWho':   'A forest 3 with a road at night for game · Sketchfab',
  'credits.forestLink':  'sketchfab.com · a-forest-3-with-a-road-at-night-for-game',
  // v10.1 — the cookhouse of episode 2 chapter 2
  'credits.staff':       'The cookhouse staff',
  'credits.staffWho':    'Cafe staff uniform portrait · Sketchfab',
  'credits.staffLink':   'sketchfab.com · cafe-staff-uniform-portrait',
  'credits.warmer':      'The food at the servery',
  'credits.warmerWho':   'Buffets food warmer, foods and plates · Sketchfab',
  'credits.warmerLink':  'sketchfab.com · buffets-food-warmer-foods-and-plates',
  // v6.4 — the two things he picks up in chapter 1's opening film
  'credits.teddy':       'The toy in the prologue',
  'credits.teddyWho':    'Teddybear toy · Sketchfab',
  'credits.teddyLink':   'sketchfab.com · teddybear-toy',
  'credits.leaf':        'The leaf in the prologue',
  'credits.leafWho':     'Birch leaf · popovs · Sketchfab (CC BY 4.0)',
  'credits.leafLink':    'sketchfab.com · birch-leaf',
  // v6.15: Chad's three tree models — every tree in the game is one of them
  'credits.tree1':       'The trees (1 of 3)',
  'credits.tree1Who':    'Realistic tree · Sketchfab',
  'credits.tree1Link':   'sketchfab.com · realistic-tree',
  'credits.tree2':       'The trees (2 of 3)',
  'credits.tree2Who':    'Oak tree · Sketchfab',
  'credits.tree2Link':   'sketchfab.com · oak-tree',
  'credits.tree3':       'The trees (3 of 3)',
  'credits.tree3Who':    'Trees low poly · Sketchfab',
  'credits.tree3Link':   'sketchfab.com · trees-low-poly',
  /* v5.29 — Chad's four Meshy characters, all CC0. One row for the set:
     they are one author, one licence, and four names in a credits panel
     that already runs long reads worse than one line that is true. */
  'credits.meshy':       'The tent crowd and the woman at the burner',
  'credits.meshyWho':    'Three seated characters and a scolding granny · Meshy AI (CC0)',
  'credits.meshyLink':   'meshy.ai',
  /* v7.1 — the rifle in the player's hands from episode 2 (Sketchfab). The
     soldiers, the sleeper and the encik are Chad's own models and take no
     row, the v5.23 rule; their takes are Mixamo's, credited below. */
  'credits.rifle':       'The rifle',
  'credits.rifleWho':    'KRISS Vector, animated · Sketchfab',
  'credits.rifleLink':   'sketchfab.com · kriss-vector-animated-free',
  /* v13.1 — the rifle's muzzle flash and the ammo point's dressing, all
     three Sketchfab (tools/prepmuzzle.mjs, tools/prepammo.mjs). */
  'credits.muzzle':      'The muzzle flash',
  'credits.muzzleWho':   'Muzzle meshes · Sketchfab',
  'credits.muzzleLink':  'sketchfab.com · muzzle-meshes',
  'credits.ammo':        'The ammunition on the range',
  'credits.ammoWho':     'Ammo crate, and a 5.56 mm ammo pickup · Sketchfab',
  'credits.ammoLink':    'sketchfab.com · ammo-crate',
  'credits.ammo2Link':   'sketchfab.com · 556mm-ammo-pickup',
  'credits.thai':        'The temple’s offerings, plants and furnishings',
  'credits.thaiWho':     'Tailandia low polygon packs 1 and 2 · Sketchfab',
  'credits.thaiLink':    'sketchfab.com · tailandia-low-polygon-pack-1',
  'credits.thai2Link':   'sketchfab.com · tailandia-low-polygon-pack-2',
  /* v16.9 — the temple itself (tools/preptemple.mjs) */
  'credits.temple':      'The temple',
  'credits.templeWho':   'Thai Lanna Buddhist temple · Sketchfab',
  'credits.templeLink':  'sketchfab.com · thai-lanna-buddhist-temple',
  'credits.slipper':     'The slippers at the wat',
  'credits.slipperWho':  'Slipper · Sketchfab',
  'credits.slipperLink': 'sketchfab.com · slipper',
  'credits.office':         'The office at night, in the opening film',
  'credits.officeWho':      'Mersus Office · Sketchfab',
  'credits.officeLink':     'sketchfab.com · mersus-office',
  'credits.actioncam':      'The cameras on his table',
  'credits.actioncamWho':   'Xiaomi Yi 4K Action Cam · Sketchfab',
  'credits.actioncamLink':  'sketchfab.com · xiaomi-yi-4k-action-cam',
  'credits.laptop':         'His laptop',
  'credits.laptopWho':      'Laptop · Sketchfab',
  'credits.laptopLink':     'sketchfab.com · laptop',
  'credits.cabin':          'The plane, at dawn',
  'credits.cabinWho':       'Airplane Inside · Sketchfab',
  'credits.cabinLink':      'sketchfab.com · airplane-inside',
  // v21.8 · the five masters on the amulet shop's wall — Chad's photographs, hung exactly as their pages give them
  'credits.masters':        'The old masters on the amulet shop’s wall',
  'credits.mastersWho':     'Somdej Toh, Ajahn Mun and Luang Pu Thuad · mybuddha108.com',
  'credits.mastersLink':    'mybuddha108.com · famous_monks',
  'credits.lptim':          'Luang Phu Tim, at prayer',
  'credits.lptimWho':       'Luang Phoo Tim · phorkhru.weebly.com',
  'credits.lptimLink':      'phorkhru.weebly.com · luang-phoo-tim',
  'credits.lptim2':         'Luang Phu Tim on his bench',
  'credits.lptim2Who':      'Wat Lahanrai · ahaina.wordpress.com',
  'credits.lptim2Link':     'ahaina.wordpress.com · wat-lahanrai',
  // v21.10 · the sixth on the wall — Chad's photograph of LP Phiboon, hung as he sent it
  'credits.phiboon':        'Luang Pu Phiboon',
  'credits.phiboonWho':     'LP Phiboon · bankhundej.blogspot.com',
  'credits.phiboonLink':    'bankhundej.blogspot.com',
  // v21.11 · the two paintings on the medium's walls — Wikimedia Commons, public domain, hung as their files give them
  'credits.zhenwu':         'Xuantian Shangdi (Zhenwu), in the medium’s shrine',
  'credits.zhenwuWho':      'Ming, early 15th century · Herbert F. Johnson Museum of Art · Wikipedia, public domain',
  'credits.zhenwuLink':     'commons.wikimedia.org · Xuantian Shangdi (Zhenwu), god of the North',
  'credits.jade':           'The Jade Emperor and the Heavenly Kings, in the medium’s shrine',
  'credits.jadeWho':        'Anonymous, ink and colour on silk · Sotheby’s · Wikipedia, public domain',
  'credits.jadeLink':       'commons.wikimedia.org · Portraits of Jade Emperor and the Heavenly Kings',
  // v27.0 · the three pictures on Amma's altar (episode 4 chapter 4) — Wellcome Collection, Public Domain Mark, each the
  // holder's own image at the size it serves, whole (masters/v27.0/SOURCES.md)
  'credits.kali':           'Kali, on Amma’s altar',
  'credits.kaliWho':        'Chromolithograph by R. Varma · Wellcome Collection · Public Domain Mark',
  'credits.kaliLink':       'wellcomecollection.org · Kali trampling Shiva',
  'credits.ganesha':        'Ganesha, on Amma’s altar',
  'credits.ganeshaWho':     'Chromolithograph · Wellcome Collection · Public Domain Mark',
  'credits.ganeshaLink':    'wellcomecollection.org · Ganesha. Chromolithograph',
  'credits.murugan':        'Murugan, on Amma’s altar',
  'credits.muruganWho':     'Gouache on mica by an Indian artist, 19th century · Wellcome Collection · Public Domain Mark',
  'credits.muruganLink':    'wellcomecollection.org · Kartikeya, also called Murugan',
  // v22.0 · the Yin shop's ghost (Chad's pick, Sketchfab, CC BY 4.0) and its skulls (a Khronos sample scan, CC0)
  'credits.yinghost':       'The ghost in the Yin shop',
  'credits.yinghostWho':    'Horror Ghost Character – Blood Stained Spirit · adhamasalah · Sketchfab, CC BY 4.0',
  'credits.yinghostLink':   'sketchfab.com · horror-ghost-character-blood-stained-spirit',
  'credits.skull':          'The skulls in the Yin shop',
  'credits.skullWho':       'Scattering Skull · Vladimir Petkovic · Khronos glTF Sample Assets, CC0',
  'credits.skullLink':      'github.com · KhronosGroup · ScatteringSkull',
  // v24.13 · the dog at the master's house in episode 4 (Chad's pick, Sketchfab, CC BY 4.0)
  'credits.dog':            'The dog at the master’s house',
  'credits.dogWho':         'Animated Dog, Shiba Inu · quander · Sketchfab, CC BY 4.0',
  'credits.dogLink':        'sketchfab.com · animated-dog-shiba-inu',
  // v24.14 · the rice country's palms, the banana trees and the Buddha on the master's altar (Chad's picks, Sketchfab, CC BY 4.0)
  'credits.palm':           'The palms of the rice country',
  'credits.palmWho':        'Palm Trees · ElectroNick · Sketchfab, CC BY 4.0',
  'credits.palmLink':       'sketchfab.com · palm-trees',
  'credits.banana':         'The banana trees at the master’s house',
  'credits.bananaWho':      'Banana Tree · Garecra · Sketchfab, CC BY 4.0',
  'credits.bananaLink':     'sketchfab.com · banana-tree',
  'credits.ybuddha':        'The Buddha on the master’s altar',
  'credits.ybuddhaWho':     'Yoga – Buddha · T.Koeniger · Sketchfab, CC BY 4.0',
  'credits.ybuddhaLink':    'sketchfab.com · yoga-buddha',
  // v24.16 · Pong's pickup (Chad's pick, Sketchfab, Free Standard licence)
  'credits.pickup':         'Pong’s pickup',
  'credits.pickupWho':      'Rivian R1T (2022) · geyges · Sketchfab, Free Standard licence',
  'credits.pickupLink':     'sketchfab.com · rivian-r1t-2022',
  // v24.39 · the ghost jar on the master's low table (Chad's pick, Sketchfab, CC BY-NC-SA 4.0)
  'credits.ghostjar':       'The covered jar in the master’s room',
  'credits.ghostjarWho':    'Thai ghost jar หม้อแม่นาค · N0M4DXII · Sketchfab, CC BY-NC-SA 4.0',
  'credits.ghostjarLink':   'sketchfab.com · thai-ghost-jar',
  /* v12.1 — Chad's ghost cyclist is his own model and takes no row (the
     v5.23 rule); the Kamaz and the flashlight already have theirs above. */
  // v33.0 · the cabin of the taxi in episode 5 chapter 5's opening (R69; Sketchfab, CC BY 4.0; its badges off, a taxi's things added)
  'credits.cab55':          'The inside of the Bangkok taxi',
  'credits.cab55Who':       'Volvo S90 Recharge · lazercar · Sketchfab, CC BY 4.0, changed',
  'credits.cab55Link':      'sketchfab.com · volvo-s90-recharge',
  // v29.0 · the sunset over Grace's street in episode 5 chapter 1's opening (R58: Poly Haven, CC0)
  'credits.sky51':          'The sunset over Grace’s street',
  'credits.sky51Who':       'Table Mountain 2 (Pure Sky) · Greg Zaal, Jarod Guest · Poly Haven, CC0',
  'credits.sky51Link':      'polyhaven.com · table_mountain_2_puresky',
  // v30.0 · the map round Aljunied station in episode 5 chapter 2 (R54: OpenStreetMap, ODbL; the buildings drawn from it)
  'credits.osm':            'The streets and buildings round Aljunied station',
  'credits.osmWho':         'Map data © OpenStreetMap contributors · Open Database Licence (ODbL)',
  'credits.osmLink':        'openstreetmap.org/copyright',
  // v34.0 · the shared face every head's fifty movements are taken from (R170: masters/v34.0/faces/rig; its licence kept there)
  'credits.ict':            'How a face moves: the movements of the people’s faces, their teeth and tongues',
  'credits.ictWho':         'ICT-FaceKit · USC Institute for Creative Technologies · MIT Licence',
  'credits.ictLink':        'github.com/USC-ICT/ICT-FaceKit',
  'credits.beat':           'How a face moves while someone talks: thirty people recorded, under every line',
  'credits.beatWho':        'BEAT · Haiyang Liu and others, 2022 · Apache Licence 2.0',
  'credits.beatLink':       'huggingface.co/datasets/haiyangliu0/BEAT',
  // v35.0 · the older chapters' real surfaces, leaves and clouds (29 Dec 2026, R307: CC0)
  'credits.polyhaven':      'Real walls, roads, wood, leaves and clouds in the earlier chapters',
  'credits.polyhavenWho':   'Poly Haven and its photographers · CC0',
  'credits.polyhavenLink':  'polyhaven.com',
  'credits.models':         'Real models in the earlier chapters’ streets and rooms, by the people who made them: each one named below, and changed to fit the game',
  'credits.modelsWho':      'Creative Commons Attribution 4.0',
  'credits.modelsLink':     'creativecommons.org/licenses/by/4.0',
  'credits.cmu':            'How Zavier walks and turns: real people, recorded',
  'credits.cmuWho':         'CMU Graphics Lab Motion Capture Database · made with funding from NSF EIA-0196217 · BVH by Bruce Hahne',
  'credits.cmuLink':        'mocap.cs.cmu.edu',
  'credits.noto':          'The Thai and Chinese letters on the signs',
  'credits.notoWho':       'Noto · Google and its type designers · SIL Open Font Licence 1.1',
  'credits.notoLink':      'fonts.google.com/noto',
  'credits.anim':        'Animation, two of the crowd, and the soldiers’ takes',
  'credits.animWho':     'The mother’s takes, two seated characters, and the recruits’ takes · Mixamo',
  'credits.animLink':    'mixamo.com',
  'credits.footer':      'Everything else in the scenes are generated in code.',

  // --- chapter card (between Start and the night) --------------------------
  'chapter.loading':     'Loading…',

  // --- the HUD -------------------------------------------------------------
  'hud.sanity':          'Sanity',
  'hud.awareness':       'Awareness',
  'hud.wisdom':          'Wisdom',
  'hud.ghostAlarm':      'Ghost spotted!',
  'hud.ghostWarning':    'Sanity level dropping until you take action.',
  // v14.11: the banner when a worn amulet's protection runs out
  'hud.wardBroke':       'Amulet broken',
  'hud.wardBrokeSub':    'Its protection is spent until the next episode.',
  'hud.presenceAlarm':   'Something is here.',
  'hud.objective':       'Objective',
  'hud.objDone':         'OBJECTIVE COMPLETE',
  'hud.torch':           'Torch',
  'hud.torchKey':        'F',
  'hud.vision':          'Spirit Vision',
  'hud.visionKey':       'V',
  'hud.visionOpen':      'Open',          // v27.0: under the eye while the chapter asks him to open his sight
  'hud.visionClose':     'Close',         // v27.0: and while it asks him to close it
  'hud.visionHeld':      'Your Spirit Vision is held shut. Breathe.',   // v27.0: said when the eye is pressed while a chapter holds it shut
  'hud.fire':            'FIRE',
  'hud.fireKey':         'Space',
  'hud.reload':          'Reload',
  'hud.reloadKey':       'R',
  'hud.aim':             'AIM',
  'hud.aimKey':          'Q',
  // v28.0: the tag mode's switch (said to a screen reader before the other one's name) and the card that begins a fight again
  'hud.tagSwitch':       'Switch to',
  'hud.retryLabel':      'Not finished',
  'hud.retryAgain':      'Begin again',
  'event.tap':           'TAP',
  'event.timed':         'WAIT FOR IT',
  'event.go':            'NOW',
  'event.mash':          'PRESS FAST',
  'event.hold':          'HOLD STILL',
  'event.stabilise':     'HOLD STEADY',
  'event.heartbeat':     'TAP ON THE BEAT',
  'event.resist':        'KEEP YOUR HANDS STILL',          // v18.0: the hands taken
  'event.resistHold':    'TAP! TAP! TAP!',
  'event.resistBreathe': 'FASTER!',
  'event.resistReady':   'START TAPPING',
  'event.resistWhere':   'Tap anywhere on the screen, fast',   // v18.4: where the taps go, once START has gone
  'event.resistWhereKey': 'Press Space or click, fast',        // v18.5: the same, on a desktop
  'event.steady':        'HOLD IT STEADY',                     // v22.0: the steady ring
  'event.steadyOut':     'BRING IT BACK',
  'event.steadyWhere':   'Drag anywhere to keep it inside the ring',
  'event.steadyWhereKey': 'Hold the mouse button and drag to keep it in the ring',
  'event.seesaw':        'KEEP IT LEVEL',                      // v29.0: the seesaw
  'event.seesawHigh':    'TAP THE HIGH SIDE!',
  'event.seesawFlip':    'IT FLIPPED!',
  // v30.0 · S83: THE TUG OF WAR — its word at his grip (waiting; holding; the pull-back coming; after it, let go or held),
  // where the hold goes (a phone; a desktop) until the first pull, and the bar's name
  'event.tug':           'HOLD TO PULL',
  'event.tugPulling':    'PULLING',
  'event.tugLetGo':      'LET GO!',
  'event.tugKept':       'STRENGTH KEPT',
  'event.tugBack':       'IT PULLED BACK',
  'event.tugWhere':      'Hold a finger anywhere to pull',
  'event.tugWhereKey':   'Hold the mouse button, E or Space to pull',
  'event.tugStrength':   'STRENGTH',
  // v33.0 · CHOOSE (seam 91): the words over its two options where the chapter names none; and THE MOTH (seam 92): its
  // words under the lamp the first time a choice will change what happens (the chapter may give its own)
  'event.pick':          'Choose.',
  'event.quickHit':      'Got it',
  'event.quickMiss':     'Too late',
  'event.quickEarly':    'Too soon',
  'moth.said':           'This will change what happens.',
  // v33.0 (R29): ANSWER IT, the knock-and-answer (seam 93): its running words (the panel's, hidden while it runs), and the word
  // over its line while the call is knocked and while he answers
  'event.echo':          'Tap the rhythm back.',
  'event.echoListen':    'Listen',
  'event.echoAnswer':    'Your turn',
  /* v30.0 (S84, R23 and R24): THE RHYTHM GAME — its word while nothing is held, where the fingers or the keys go (said until
     the first press), what each bar did (its grades for a press caught early or late, a bar missed, held past its end, let go
     too soon), and its last word */
  'event.rhythm':        'HOLD EACH STREAK',
  'event.rhythmWhere':   'As a dark streak reaches its circle, hold a finger down above that circle. Lift it as the streak ends.',
  'event.rhythmWhereKey': 'As a dark streak reaches its circle, hold J, K or L for the left, middle or right one. Let go as the streak ends.',
  'event.rhythmDone':    'TOO STRONG',
  /* v23.0: the hands-on kinds — a craft's five steps (the order; where a finger goes; where a desktop's goes), the
     yield, the surface */
  'event.craft':         'CAREFULLY',
  'event.craftTwist':    'TWIST IT',
  'event.craftTwistWhere': 'Circle your finger around it',
  'event.craftTwistKey': 'Hold the mouse button and drag in a circle around it, or hold E',
  'event.craftSlide':    'SLIDE IT',
  'event.craftSlideWhere': 'Drag the way the arrow points',
  'event.craftSlideKey': 'Drag the way the arrow points, or hold E',
  'event.craftTap':      'TAP IT',
  'event.craftTapWhere': 'Tap the screen',
  'event.craftTapKey':   'Click, or press Space',
  'event.craftHold':     'HOLD IT',
  'event.craftHoldWhere': 'Press and hold',
  'event.craftHoldKey':  'Hold the mouse button, or hold E',
  'event.craftSwipe':    'FLICK IT',
  'event.craftSwipeWhere': 'Flick your finger across, fast',
  'event.craftSwipeKey': 'Drag across fast, or press E',
  'event.yield':         'LET YOUR MIND LOOSEN',
  'event.yieldWhere':    'Press and hold anywhere',
  'event.yieldWhereKey': 'Hold the mouse button, E or Space',
  'event.surface':       'COME BACK UP',
  'event.surfaceWhere':  'Drag up to climb back',
  'event.surfaceWhereKey': 'Drag up, or tap W or ↑ again and again',
  // v26.0 · S46: OPEN AND CLOSE (the breath) — its word in the panel, where the hold goes (a phone; a desktop), and its two words
  'event.breath':        'OPEN AND CLOSE',
  'event.breathWhere':   'Hold anywhere to open. Lift to close.',
  'event.breathWhereKey': 'Hold the mouse button, E or Space to open. Let go to close.',
  'event.breathOpen':    'OPEN',
  'event.breathClose':   'CLOSE',
  // v26.3 · S49: OPEN AND CLOSE by a gate — its word in the panel, where the drag goes (a phone; a desktop), and its two words
  'event.gate':          'OPEN AND CLOSE',
  'event.gateWhere':     'Drag up to open the gate. Drag down to shut it.',
  'event.gateWhereKey':  'Drag up, or hold W or ↑, to open the gate. Drag down, or hold S or ↓, to shut it.',
  'event.gateOpen':      'OPEN',
  'event.gateClose':     'CLOSE',
  'event.focus':         'TAP THE LIGHT',
  'event.focusKey':      'CLICK THE LIGHT',            // v21.0: the same, on a desktop
  // v24.0 · S44: WHAT CHANGED? — its word in the panel, and where the taps go (a phone; a desktop)
  'event.change':        'WHAT CHANGED?',
  'event.changeWhere':   'Tap only what has changed',
  'event.changeWhereKey':'Click only what has changed',
  'event.changeLook':    'REMEMBER THE ROOM',              // v24.0: the first flash only shows it
  'event.changeLookWhere':'Nothing has changed yet',
  'film.phoneMessage':   'Message',                        // v24.0 (CP13): a film phone's empty reply bar (S48)
  'event.sequence':      'TAP EACH ONE',
  'event.match':         'DRAG EACH ITEM TO ITS PLACE',
  'event.matchOk':       'MATCHED',
  'event.matchBad':      'WRONG ITEM',
  'event.hit':           'GOOD',
  'event.miss':          'MISSED',
  // v9.3: the six bands of the graded ladder, worst to best
  'event.perfect':       'PERFECT',
  'event.great':         'EXCELLENT',
  'event.good':          'GOOD TIMING',
  'event.slight':        'SLIGHT MISS',
  'event.missed':        'MISSED — SANITY LOST',
  'event.broken':        'TOO LATE — SANITY LOST',
  'event.start':         'START',
  'event.ready':         'BRIEFING',
  'card.conduct':        'What you did',
  'card.ward':           'Amulet −{n}',       // v14.7: what the amulet took of a choice's cost, beside the sanity row
  'decide.clock':        'It is still coming',

  // --- in the world --------------------------------------------------------
  'world.burning':       'Something is burning ahead...',
  'world.interactKey':   'E',
  'world.interactKeyTouch': 'Tap',
  'world.interactText':  'Examine the pile of hell notes',
  'world.interactTextTouch': 'the pile of hell notes',
  'world.hintWalk':      'Walk toward the light',
  'world.hintPhone':     'Left thumb walks · right thumb looks',
  'world.hintMouseTouch': 'W A S D to walk · move the mouse to look · touch works too',
  'world.hintLocked':    'W A S D to walk · move the mouse to look',
  'world.hintEdges':     'W A S D to walk · move the mouse to look',
  'world.actHintTouch':  'tap the glowing pile',
  'world.actHintKey':    'E at the glowing pile',
  'world.actLineTouch':  'Tap the glowing pile of notes to look again',
  'world.actLineKey':    'Press E at the glowing pile to look again',

  // --- cutscenes -----------------------------------------------------------
  'cine.skip':           'Skip ▸',

  // --- the decision --------------------------------------------------------
  'decide.label':        'Decision',
  'decide.stepBack':     'Step back ✕',

  // --- the outcome and the teaching ----------------------------------------
  'result.label':        'Outcome',
  'result.teachingLabel': 'Master Z’s teaching',
  'result.next':         'Continue',

  // --- the end of a run ----------------------------------------------------
  'complete.label':      'Case file complete',
  'complete.sealed':     'Sealed',
  'complete.coreLabel':  'Core lesson',
  'complete.again':      'Continue',

  // --- losing your nerve ---------------------------------------------------
  'lost.label':          'Case failed',
  'lost.sealed':         'Lost',
  'lost.say':            'Your sanity has shattered. You\'ve seen what no mind was meant to endure.',
  'lost.teachingLabel':  'Master Z’s teaching',
  'lost.teaching':       'Fear is not the danger. Facing what terrifies you...and doing nothing—is.',
  'lost.retry':          'Retry',
  // v27.0 (seam 66, R144): beside Retry when the loss begins again where the chapter held its fight: the whole chapter again
  'lost.restartChapter': 'Restart chapter',

  'newgame.heading':     'Start a new game?',
  'newgame.body':        'Your saved progress will be erased and you will begin again from the first chapter.',
  'newgame.yes':         'Start over',
  'newgame.no':          'Keep playing',

  // --- the pause menu and the chapter selector (v5.12) --------------------
  'menu.button':         'Menu',
  'menu.buttonKey':      'M',
  'menu.heading':        'Paused',
  'menu.resume':         'Return to the game',
  'menu.chapters':       'Episodes and chapters',
  'menu.toTitle':        'Back to the title screen',
  'chapters.heading':    'Episodes',
  'chapters.hint':       'Pick an episode, then a chapter you have reached, to play it again from its opening.',
  'chapters.locked':     'Not yet reached',
  'chapters.close':      'Close ✕',
  'chapters.ask':        'Play {chapter} from its beginning? Your current place in the story will be replaced.',
  'chapters.yes':        'Play it',
  'chapters.no':         'Back',
  'chapters.unwritten':  'Not yet written',
  'chapters.preview':    'In the works',                        // v23.0: a chapter built but not yet released (`preview`)
  'chapters.episode':    'Episode {n}',
  'chapters.chapter':    'Chapter {n}',
  'chapters.inProgress': 'In progress',                         // v6.2: a chapter reached but not yet sealed
  'chapters.here':       'You are here',                        // v6.2: the chapter you are in
  'chapters.progress':   '{n} of {m} chapters completed',       // v6.2: the line under the case's name; v6.5: "completed" (Chad)
  'chapters.completed':  'Completed',                           // v6.5: a finished chapter's word on the selector (the cards still say Sealed)
  'chapters.play':       'Play ▸',                              // v6.5: the pill on every chapter you can pick

  // --- the EPISODE COMPLETE card (v6.3): after the last chapter of a case
  //     is sealed, before the next case opens
  'episode.label':       'Episode complete',
  'episode.stamp':       'Case closed',                          // the stamp across the rank
  'episode.scoreLabel':  'Episode score',
  'episode.tallyLabel':  'Five chapters, tallied',
  'episode.mapLabel':    'The ten cases',
  'episode.unlocked':    'Unlocked',                             // the flag on the next case
  'episode.next':        'Next · {episode}',                      // {episode} = "Episode 2 · The 3 AM Shower & The Ghost Cyclist"
  'episode.nextUnwritten': '{episode} is unlocked. It is not yet written — come back for it.',
  'episode.allDone':     'Every case is closed.',
  'episode.continue':    'Continue',
  'episode.toTitle':     'Back to the title screen',

  // --- the episodes (v6.0): ten case files, five chapters each. The label
  //     is the line above "Chapter N" on the chapter card and the selector's
  //     tab; the title is the case's name under the tabs. Chad's list, and
  //     his to change here.
  'ep1.label':           'Episode 1',
  'ep1.title':           'The Hell Note I Should Never Have Taken',
  'ep2.label':           'Episode 2',
  'ep2.title':           'The 3 AM Shower & The Ghost Cyclist',
  'ep3.label':           'Episode 3',
  'ep3.title':           'How It All Began',                 // v16.0: Chad's title — Season 1 · 6–10 condensed
  'ep4.label':           'Episode 4',
  'ep4.title':           'The Teacher In White',                 // v23.4: Chad's pick — S1·11 (two chapters), S1·12, S1·13, S1·14–15: finding his teacher, learning at his side
  'ep5.label':           'Episode 5',
  'ep5.title':           'The Signal And The Translator',       // v23.5: Chad's pick — S1·16–S1·20, the casebook's cases four to eight: the work comes for him, then through him
  'ep5.after':           'End of Season 1. Thank you for playing.',   // v33.0: the season's last card (the finale's plan, its default 9); in place of what comes next
  'ep6.label':           'Episode 6',
  'ep6.title':           'The Ghost Clinging To Her Back',
  'ep7.label':           'Episode 7',
  'ep7.title':           'Spiritual Disturbance After A Crematorium Visit',
  'ep8.label':           'Episode 8',
  'ep8.title':           'The Toilet Possession: When Belief Isn\'t Enough',
  'ep9.label':           'Episode 9',
  'ep9.title':           'The Corner The Dog Wouldn\'t Go Near',
  'ep10.label':           'Episode 10',
  'ep10.title':           'The Mirror That Wouldn\'t Stop Banging',

  // --- inventory / equipment -----------------------------------------------
  'inv.button':          'Inventory',
  'inv.buttonKey':       'I',
  'inv.title':           'Equipment',
  'inv.close':           'Close ✕',
  'inv.worn':            'Equipped',
  'inv.carried':         'Bag',
  'inv.empty':           'Nothing selected',
  'inv.emptyDesc':       'Tap an item to look at it.',
  'inv.hintTouch':       'Tap an item, then tap where it goes · double-tap to equip',
  'inv.hintDesktop':     'Drag items, or click it and click where it goes · double-click to equip · I or Esc closes',
  // v14.6: the zoom window over an item's 3D model
  'inv.zoom':            'Look closer',
  'inv.zoomClose':       'Close ✕',
  'inv.zoomHint':        'Drag to turn it · pinch or scroll to zoom',
  // slot labels name what the place takes; WHERE it is, the figure shows
  'slot.head':           'Divine Eyes',
  'slot.neck':           'Amulet',
  'slot.body':           'Sak Yant',
  'slot.hand':           'Hand',
  /* v14.6: the phone, the house keys, the prayer beads and the hell note are
     gone from the game (Chad: "they serve no gameplay purpose"), and their
     words with them — the torch is the only item for now */
  'item.torch.name':     'Torch',
  /* v14.4: the last clause was false wherever it could be read. The bag
     carries across a chapter and e2c3 forces the torch into the hand to be
     playable, so a player arrives in e2c4 with it already equipped — and
     e2c4 declares `torch.player: false`, which kills F, the button and the
     swap for the whole chapter. Both halves wrong at once: it is equipped,
     and equipping it does not let you use it. The same class v14.2 fixed
     for e2c5's rifle. What is left is true everywhere. */
  'item.torch.desc':     'Army issue. A wide, hard beam and a heavy switch.',
  'item.rifle.name':     'Rifle',
  'item.rifle.desc':     'Army issue. Signed out to you by serial number, and signed back in the same way.',
  /* v14.7: the amulet chapter 3's auntie gives the boy — Chad's words, both */
  'item.amulet.name':    'LP Phiboon Second Batch Rian Amulet (Small)',
  'item.amulet.desc':    'Powerful against danger, negative energies, black magic and bad spirits. Provides +15 protection against sanity damage. Also boosts Metta Mahaniyom. Made by the powerful Luang Pu PhiBoon (PhiBoon Sae Tan), born during the reign of King Rama 4 in Thailand.',
  /* v14.13: Chad's LP Tim Khun Paen — his words, both, verbatim, with the
     temple's name corrected by him at v14.14 ("The correct name should be
     Wat Lahanrai everywhere"). Ready for use; no chapter gives it yet. */
  'item.timkp.name':     'LP Tim Khun Paen Lode Series, Wat Lahanrai',
  'item.timkp.desc':     'Made by the renowned LP Tim Issariko of Wat Lahanrai, this amulet is imbued with the powers from its Phong Prai Kuman powder, granting the wearer prosperity and enhancing charm. Reduce all kinds of damage from minigame events by 50%.',
  /* v17.6: the three Sak Yant the Ajarn offers in episode 3 chapter 1. The
     POWER line is shown on its own, coloured, under the rarity — on the
     choice window and in the bag (`item.<id>.power`; any item may have one).
     v17.6b: names and meanings from the reference pages Chad gave
     (bkktattoostudio13.com — the Five Rows page for Hah Taew Chat Petch, the
     Gao Yord page, the Necklace page for Sroi Sangwan), kept to their key
     points, because this teaches the player what each design is. */
  /* v29.1 (R112, Chad, 3 Dec 2026: "change the nang kwak to phra ngan instead so that it is more fitting for a black
     ajahn"): the black ajahn's piece is a Phra Ngan, a bulging-eyed Ngang with a skull in his lap, modelled on a real
     piece (docs/research/V29.1-PHRANGAN.md); its id stays 'nangkwak', so a save carrying it keeps it */
  'item.nangkwak.name':  'Phra Ngan',
  'item.nangkwak.desc':  'A small dark Phra Ngan, a Khmer charm with bulging eyes and a skull in his lap. His keepers set him apart from the Buddha, feed him liquor, and believe he draws people and trade to them.',
  'item.holywater.name': 'Holy water',
  'item.holywater.desc': 'A small silver bowl of water, blessed by Grandmaster Pho for the night’s work. A flick of the fingers sends it where it is needed.',
  'item.takrut.name':    'Takrut',
  'item.takrut.desc':    'A tiny scroll of metal, a yant inscribed on it and rolled tight, capped at both ends, with rings for its cord. It is worn: at the waist, or round the neck.',
  'item.phayant.name':   'Pha yant',
  'item.phayant.desc':   'A cloth printed with a yant for trade, rolled up. Unrolled, it is framed on the wall facing the door, below the Buddha shelf.',
  'item.yantgaoyord.name':  'Yant Gao Yord',
  'item.yantgaoyord.power': 'Sudden sanity hits reduced by 40%',
  'item.yantgaoyord.desc':  'The Nine Spires: the nine peaks of Mount Meru, home of the gods, and the nine qualities of the Buddha, each spire crowned with the three ovals that stand for him. Inked at the top of the back, it protects against weapons, danger, evil spirits and black magic.',
  'item.yanthahtaew.name':  'Yant Hah Taew Chat Petch',
  'item.yanthahtaew.power': 'Sanity drains 35% slower',
  'item.yanthahtaew.desc':  'The Five Rows with the Diamond Canopy. Each row is a blessing: protection of the home, help through bad luck, protection from black magic and spirits, good fortune and success, and Metta Mahaniyom, loving kindness and charisma. The Chat Petch adds prosperity and support through difficult periods.',
  'item.yantsroi.name':  'Yant Sroi Sangwan',
  'item.yantsroi.power': 'Minigame damage reduced by 30%',
  'item.yantsroi.desc':  'A sacred ornament of script worn like a necklace, close to the body. For prosperity, good luck and protection, the strength to overcome obstacles, charm and respect, and a sense of security and inner power.',
  // what its protection has left, under the words ({n} and {max} are numbers)
  // v14.11: short, in the bar's yellow ({n} and {max} are numbers, shown bold)
  'inv.wardLeft':        '{n}/{max} Protection',
  'inv.wardSpent':       'Broken · recharges next episode',
  // v14.11: an item's rarity, under its name — the colour is fixed per rarity
  'rarity.common':       'Common',
  'rarity.rare':         'Rare',
  'rarity.ultrarare':    'Ultra Rare',              // v14.13: pink (Chad)
  // the Item Unlocked splash (v14.7)
  'unlock.label':        'Item unlocked',
  'unlock.sub':          'Added to your bag',
  'unlock.close':        'Close',
  // v27.0 (seam 58): a picture looked at (kit.picture) — the button under it
  'picture.close':       'Close',
  // v17.6: the choose-one window (a chapter may give its own label and button)
  'choose.label':        'Choose one',
  'choose.confirm':      'Confirm',
  'choose.hint':         'Pick one, then confirm',
  // v30.0 · R95: the short form of the cards (a short phone page): what the box under them says until one is picked
  'choose.read':         'Pick one to read about it.',
  // v24.0 · S43: the ledger (his stock book) — how to write in it, and how to close it when it is open to read
  'ledger.hint': 'Tap what you will write',
  'ledger.hintKey': 'Click what you will write, or press 1 or 2',
  'ledger.close': 'Tap to close the book',
  // v21.10 · THE GALLERY (kit.gallery): pages to turn, a picture and its story
  'gallery.label':       'Gallery',
  'gallery.lived':       'Lived',
  'gallery.era':         'Era',
  'gallery.temple':      'Temple',
  'gallery.known':       'Known for',
  'gallery.read':        '{n} of {m} read',
  'gallery.allRead':     'All {m} read',
  'gallery.nextBtn':     'Next',
  // v21.25: the button that ends the window says so (Chad: "Continue is misleading ... it ends the whole window")
  'gallery.finish':      'Close gallery',
  'gallery.prev':        'Previous',
  'gallery.next':        'Next',
  // v21.25: a page turns on only once its story has been read through — said as the window opens, and again when
  // a press comes too early (the Next button fills like a bar as the story is read)
  'gallery.hint':        'Read each story to its end, then tap Next',
  'gallery.hintKey':     'Read each story to its end, then press Next',
  'gallery.lockRead':    'Keep reading — Next fills up as you read',              // v21.26: names the button, not "the bar"
  'gallery.lockReadLast':'Keep reading — Close gallery fills up as you read',     // v21.26: the last page's way on
  'gallery.lockOrder':   'The pages open in order, one at a time',
  'gallery.lockStay':    'The gallery closes at the end, once every story is read',   // v21.30: Esc before the end (the X is gone)
  // v21.23: the end of each story — the way on, by name, and (on a desktop) what the wheel does there
  'gallery.endNext':     'Next',
  'gallery.endPull':     'Scroll on to turn the page',
  'gallery.endWait':     'Fills up as you read',                // v21.25: under it while the story is still being read (v21.26: no "bar")
  'gallery.endFinish':   'Close the gallery',                   // v21.25: the end mark on the last page, all read

  // --- spoken by screen readers, never seen on screen ----------------------
  'a11y.soundButton':    'Sound on or off',
  'a11y.volumeSlider':   'Game volume',
  'a11y.closeButton':    'Close',
  'a11y.creditsButton':  'Credits',
  'a11y.menuButton':     'Menu'
});
