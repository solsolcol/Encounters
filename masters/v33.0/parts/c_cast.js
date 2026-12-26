    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v33.0/parts/c_cast.js)
         cast.cheryl  CHERYL, his friend on the trip (the plan's 7): made here end to end his way (a reference in his A pose,
                      measured; Meshy's model with no pose setting; rigged at Meshy with NO finger bones; Meshy's own takes on
                      her own rig, played as they come; no code pass on her hands, `P.ht = null`): in the taxi, at the desk,
                      at her door, in her room, in every ending. Her story's importance gives her the full body within 2.2 m
                      (v26.5: `skins`, landed with her prep: M3)
       The night clerk and the taxi driver are bodies the game already has (the plan's 7), each counted and declared at M3
       (CP3.4). Nobody is a block figure: a body is not drawn at all until its model has landed (v21.16). */

    /* ---------------------------------------------------------------- THE COPIED LAWS THE PEOPLE'S MACHINERY READS
       (episode 5 chapter 1's, as it stands: assemble.py pins its sha1): Grandmaster Pho's posture numbers and looks (he is
       not in this chapter; the machinery names them), chapter 3's numbers for a body seated cross-legged */
//@@COPY 5075-6852 :: /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits on the back of his robe that can be easily seen

    /* ---------------------------------------------------------------- A BODY'S ELBOW LIFT (episode 5 chapter 1's R104, copied
       with the people: laid only on a body given `P.lift5`: nobody here) */
//@@COPY 6991-7020 :: const _lfA = new THREE.Vector3(), _lfB = new THREE.Vector3()

    /* ---------------------------------------------------------------- THE CAST */
    const cast = {};
    const at0 = (p, k) => (STATION[p] && STATION[p][k]) || null;
    /* HER TAKES, Meshy's own on her own rig (masters/v33.0/people/takes.sh; the plan's 7), measured and photographed before
       they are cast (M3, CP3.3; masters/v33.0/people/RECORD.md): her talk the soft open stance (Listening_Gesture), not the
       palms-up shrug, which read as "who knows?" under her frightened lines; `back` F2's step away from the mirror. Until
       her file lands nothing is drawn and no take is asked for */
    const TAKES = {
      /* (R12: `seat` and `doze` her own seated takes, made at Meshy on her own rig for the cab's back seat and the armchair:
         a standing take lowered into the cab and Meshy's library Asleep_Chair, its eyes open and its hands held up off the
         arms, put her legs through both seats, tools/probes/e5c5clips.mjs and e5c5seat.mjs, 18 Dec 2026) */
      /* (`doze` is Sleep_Chair, the third tried: Doze_Chair, like Asleep_Chair before it, read as awake from every lens (her eyes
         are painted open; her hands floated a hand's width over her lap); Sleep_Chair folds her arms and lays her head to
         her right on the chair's wing, people/takes.sh) */
      /* (R14 to R17, 20 Dec 2026: Chad: "Did you even look at the lady's sitting animation and posture? Its ridiculously bad.
         Seriously why cant you reuse an old proper sitting animation?"; of the taxi, "the way she sits and turns her head";
         and "Why keep wasting credits generating new animations when you could have just reused old ones". Sit_Cab and
         Sleep_Chair, both text-to-motion written for her, reclined her like a sit-up (his picture, R19) and are out of her
         file. Her two seats now wear takes the game already had, laid on her rig in world space (tools/retarget.mjs, `same`,
         --align --hips; docs/ANIMATION-LIBRARY.md): `seat` the library's Chair_Sit_Idle_M from Lily's file (episode 5 chapter
         3's lobby), upright, played only in its calm window (SEAT55.seatWin: from 1.5 s to 8.5 s its right hand goes to its
         chin); `doze` the library's Sit_and_Doze_Off from Darren's file (episode 5 chapter 2; Ryan's sit in chapter 4), the
         head bowed and nodding, played whole (it loops on itself: its last pose is its first)) */
      /* (R93, 22 Dec 2026: "cheryl's walking animations is very robotic and fast") her walk is Meshy's Casual_Walk, bought on her own rig on 18 Dec and never cast: three strides of 1.4 s, no two alike, where Walking was one 1.07 s step pair over and over, run at up to 1.4 m/s */
      /* (R108, 22 Dec 2026: "cheryl is gliding with her suitcase and nit actually walking") HER WALK'S OWN LOOP AND HER TWO WALKS. Casual_Walk is no loop: wrapped at its end her feet
         jumped 5 cm and her hips 1 cm every 4.2 s (measured, tools/lab/loopread.py): two of its strides are kept, from 1.067 to 3.833 s, where its pose meets itself best
         (tools/lab/loopfind.py), the last 0.3 s eased onto the first (mkPerson's `loops`). It is a stroll: its planted toe goes back 0.69 m a second; `run`, her brisker Walking
         (1.35), is played where she hurries (c_yfilm.js walkP, PACE55). HER BRISK WALK'S OWN SEAM (22 Dec 2026, tools/filmcheck: her hips stopped for one frame in every stride of it): Meshy's
         Walking on her rig has its first key a thirtieth of a second in and its last the same pose, so played round it held that pose for a frame each time it came round: the loop is
         the keys themselves, 0.0333 to 1.0667, nothing eased */
      /* (R207, 24 Dec 2026: "I dont know why cheryl walks as though she has a limp, and she walks slowly") SHE DID LIMP: Meshy's Casual_Walk sets its left foot down with the knee straight (3 to 9 degrees) and its right with the knee bent (18 to 21), pushes
         off 3 cm shorter on the right and stands on it 4 % less, stride after stride: what a limp is (measured left against right, tools/gaitsym.mjs, which every walk passes now before it is cast). Her walk is Meshy's Quick_Walk on her own rig: 6 and 10
         degrees, both steps 29 cm, the two sides 1 to 6 % apart, 120 steps a minute as made at 1.41 m a second; one take for an easy pace and for a hurry (c_yfilm.js VHER, VHURRY) */
      /* THEIR REST, `Rest` (22 Dec 2026, every shot of the endings looked at full length: both stood with their knees bent, half crouched. Measured, tools/probes/kneebend.mjs: Meshy's Idle_3
         bends them 16 to 35 degrees; a person at ease stands at 2 to 8): Idle_3 above the waist, its arms already clear of their clothes, on the hips and legs of the library's calm Idle (Marcus's
         and Grace's, laid on their own rigs), held: knees 2 and 6, the head over the feet, 2 degrees off the hips. Made as their file lands (mkPerson's `mix`) */
      /* (23 Dec 2026, the phone pictures of every film read full size: SHE STOOD WITH HER ARMS HELD OUT FROM HER SIDES and her hands bent away from her, in the corridor, at his door, at hers.
         Measured on her own posed skin (tools/probes/armhang.mjs): Idle_3 holds her arms 15 to 20 degrees off her sides, her hands 54 cm apart and 7 cm clear of her clothes, bent outward at the
         wrist; her talk the same; the library's calm Idle hangs them straight down through her loose shirt, 7 cm inside it, the wrists bent the other way. Between the two is how a person
         stands: `Idle_Calm` and `Talk_Calm`, Idle_3 and Listening_Gesture with the arms leaned 0.45 of the way to Idle, both playing (written into her file by tools/takeblend.mjs,
         people/calm.sh): 6 to 13 degrees, her hands 2 cm from her trousers, no wrist bent more than 7, nothing inside her) */
      /* HER FEAR ON HER FEET (24 Dec 2026, the mirror's film read frame by frame: she stood stooped, both knees bent 50 degrees and her head 18 cm before her hips, for two seconds as he asked if she was hurt; and so in the corridor of ending A and at his door). Meshy's Tremble is right above
         the waist and crouches below it in its second half (tools/stance.mjs, which every standing take passes before it is cast): `Shaken`, its upper body on the hips and legs of her own calm stand, knees 2 and 9 degrees, written into her file by people/calm.sh */
      /* (R263, 25 Dec 2026: "cheryl's fidgeting anxious animation during the 2 decisions outside zavier's room is way too fidgety that she looks crazy, slow it down and ease it more") Its three and a half seconds came round again and again, her head flung at up to 42 cm a second and her elbow at 58 (somebody who stands
         and waits: 11 to 13). Now those same moves once in ten seconds, the tremble smoothed out of them, on her calm stand, which breathes: 13 and 12 (tools/takesoft.mjs, read by tools/fidget.mjs; people/calm.sh) */
      /* (`Shaken` on the legs she stands on, 25 Dec 2026: drawn from the side the frightened stand bent both knees 25 and 28 degrees and crouched, half sitting, under a frightened back: the thing he saw in Zavier's, R271; only the back, the arms and the head are frightened) */
      cheryl: { rest: 'Rest', mix: [['Rest', 'Idle_Calm', 'Idle', 0], ['Talk_Stand', 'Talk_Calm', 'Idle', 0], ['Shaken', 'Shaken', 'Idle', 0]], walk: 'Walk_Even', run: 'Walk_Flee', loops: { Walk_Even: [0, 4.32432, 0], Walk_Flee: [0, 3.26531, 0], Casual_Walk: [1.067, 3.833, 0.3], Shaken: [0, 9.967, 0] }, talk: 'Talk_Stand', back: 'Step_Back', seat: 'Chair_Sit_Idle_M', doze: 'Sit_and_Doze_Off', full: 'p55cherylh' },
      /* THE NIGHT CLERK (CP3.4): a body the game has, in the hotel's uniform (people/clerk.sh); his file's own takes (Idle_3,
         seiza, prostrate, offer, sway: Meshy's, on his rig; and Desk_Stand, 25 Dec 2026: his Idle_3 with both forearms at rest on the desk's top, for he spoke with both arms hanging dead behind it:
         tools/handsrest.mjs, clerk.sh; made for the place he stands at, b_world.js STATION.lobby), standing behind the desk in his rest and speaking in it (no
         talking gesture: P.stillTalk); his near body at every distance (`skins` empty: the desk's shot is 1.75 m) */
      clerk: { rest: 'Desk_Stand', walk: 'Desk_Stand', talk: 'Desk_Stand' },
      /* THE TAXI'S DRIVER (M7, the opening's back seat): e4devh's near body as it is (WORLD_REUSE), his file's own Idle_3,
         seated by the cabin's own place (c_yfilm.js seatF); seen only from behind */
      /* (R69, 22 Dec 2026: he was a standing man drawn down to the seat's height, his shirt through his own seat) sat: the library's seated take on his rig, its stretch
         with both hands low in front of him, as on a wheel's lower half */
      /* (R94, 22 Dec 2026: "Taxi driver's shoulders are too tensed up": that take lifts both elbows and leans him out of his seat) now the library's upright sit, its calm stretch: his shoulders down, his arms at rest */
      /* (R155, 23 Dec 2026: "Why is he so bent? Cant you make his back and neck straighter? Without clipping at all angles", his red curve down the driver's round back) HIS BEND WAS MINE,
         not the take's. castOne lays `headDamp` on every person's TALK take: the chest's, the neck's and the head's turns drawn half-way to that take's own middle. His talk take is his
         sitting take (he has one take), and the middle of the WHOLE of Chair_Sit_Idle_M is a man leaning forward with his chin on his hand (its 1.5 s to 8.5 s; he sits in its first
         1.25 s): his chest was laid 45 degrees forward of where the take holds it (12), his head with it. Measured in the lab on the film's own frame, bone by bone, each pass switched
         off in turn (scratch b167/steps2.js, trace.js, tracks.js). `damp: false`: no such pass on him; he sits as the take sits */
      driver: { rest: 'Chair_Sit_Idle_M', walk: 'Chair_Sit_Idle_M', talk: 'Chair_Sit_Idle_M', damp: false },
      /* ZAVIER HIMSELF (R73, 22 Dec 2026: "Ok show zavier, using the same model as the one in the nine prai fight"): episode 4 chapter
         5's own body (p5zavier's near skin, its full one with a face that moves, tools/face), his takes that fight's Idle_3 and
         Walking and the library's laid on his rig (tools/retarget.mjs same --align --hips). Seen in the films only; play is his eyes.
         (23 Dec 2026: that fight's fingers came with its two takes, a hand hooked at the knuckles as he walks and a finger bent 20 degrees sideways as he stands: both takes leave his fingers as
         he was modelled now, together and a little bent, and his wrists as he stands: people/calm.sh) */
      /* (R270 to R273, 25 Dec 2026: "his hips still sway too much like he is catwalking, and his shoulders is not set apart enough"; "he stands bent as though his butt is poking out"; "It looks like a female body"; his turn to the mirror "so stiff awkward and robotic") HIS WALK WAS HERS: Cheryl's, bent by code five times. All of it is a
         man's now, recorded (the CMU library, credited): his walk and his hurry one man's own four strides, no two alike (43_01), his turns where he stands another's (69_17: c_yfilm.js TURN55), and his stand, `Rest`, his own small life on the body as he was modelled, straight, not on the legs of another take. His build a man's
         (tools/manshape.mjs: shoulders to hips 1.22 before, 1.53). masters/v33.0/people/calm.sh makes them */
      zavier: { rest: 'Rest', walk: 'Walk_Even', run: 'Walk_Hurry', loops: { Walk_Even: [0, 4.21053, 0], Walk_Hurry: [0, 3.80952, 0] }, talk: 'Rest', back: 'Step_Back', seat: 'Chair_Sit_Idle_M', look: 'Long_Breathe_and_Look_Around', full: 'p55zavh' }
    };
    function castOne(name, key, st) {
      const S0 = st || { x: 0, z: 0, ry: 0 }, T = TAKES[name];
      /* (build 24) her FULL body (every triangle the generator made, on her own rig's bones by name) within 2.2 m and in
         every close shot: a person the story turns on is never drawn up close from her lighter body (v26.5) */
      const P = mkPerson(key, S0.x, S0.z, S0.ry, { y: 0, take: T.rest, talk: T.talk, blobW: 0.7, blobD: 0.5,
        headDamp: T.damp === false ? null : { [T.talk]: [0.5] }, hdBones: ['Spine', 'neck', 'Head'], pace: true, mix: T.mix || null, loops: T.loops || null, skins: T.full ? { 0: T.full } : {} });
      P.home = { x: S0.x, z: S0.z, ry: S0.ry, y: 0 };
      if (T.full && have(T.full)) parseOnce(T.full).catch(() => {});      // (24 Dec 2026, the wait before the opening measured: the two heaviest files of the chapter, 8 and 7 MB, were asked for only once their lighter bodies stood, the last two to come, everything else waiting. Asked for with the rest; laid on the bones when those are there, as ever: addLevel, which says so if one never comes)
      if (have(key)) parseOnce(key).catch(() => { P.lost = true; });      // (a file that did not come: nobody is waited for who will not land. The curtain stood six seconds more at each wait and the opening's shots were never drawn under it)
      P.ht = null;                                                 // (R45 to R55 of e5c1: no code pass on a hand made here)
      P.stillTalk = true;
      P.hidden = !st; P.group.visible = false;
      return P;
    }
    cast.cheryl = castOne('cheryl', 'p55cheryl', at0('hers', 'cheryl'));
    cast.clerk = castOne('clerk', 'p55clerk', null);
    cast.driver = castOne('driver', 'p55drv', null);
    cast.zavier = castOne('zavier', 'p55zav', null);
    /* HIS BACKPACK, WORN (24 Dec 2026, R234, with his picture of the corridor: "Zavier's backpack bag straps clips into his body and is not properly worn"). From R89 to build 197 the bag of his rack was hung whole at his
       spine, its two straps in the loops they stand in on a table: both ran into his coat, its back panel stood 4 cm deep in him, and from the front no strap was on him at all. assets/w55worn.glb (masters/v33.0/props/worn)
       is that very bag, every triangle of it, with its own straps laid over his coat as a man wears them: from the bag's top seam over both shoulders outside his collar, down the chest to the buckle, and the webbing under
       the arm to the bag's lower corner. Each of their points goes with the coat under it (his bones, by name), the bag with his upper back, so they turn, breathe and swing with him in every take. It wears the rack bag's
       own paint (`packPaint`), kept as it is: the people's light lifts dark cloth (PLM) and made a flat grey thing of it. It is lit with him as his coat is, being in his group (filmLightHook), by a soft shade of its own
       (`_SKY`, as the bodies'). `wornshade` is what the bag and its straps take of the light on his coat: the coat's own triangles next to them, black by how much is shut, drawn 3.5 mm nearer the lens. packOn (c_yfilm.js) says when */
    const WORN55 = { q: null };      // (each piece shown and hidden by itself, not by a group round it: what reads his skin, the motion check, asks each mesh whether it is drawn)
    if (!have('w55worn')) waiting.add('w55worn');
    else if (cast.zavier) parseOnce('w55worn').then(({ scene: src }) => WORLD.packPaint((paint) => whenReady(cast.zavier, () => { if (!alive || WORN55.q) return; const P = cast.zavier, S = {}; let coat = null;
      src.traverse(o => { if (o.isSkinnedMesh) S[o.name] = o; }); P.model.traverse(o => { if (!coat && o.isSkinnedMesh) coat = [].concat(o.material)[0]; });
      const m = paint.clone(), k = new THREE.MeshBasicMaterial({ color: 0x000000, vertexColors: true, transparent: true, depthWrite: false, fog: false }), Q = []; m.userData = {}; if (coat && 'envMapIntensity' in coat) m.envMapIntensity = coat.envMapIntensity;
      m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', 'vec3 wnC = diffuseColor.rgb;\n#include <emissivemap_fragment>\ndiffuseColor.rgb = wnC;'); }; m.customProgramCacheKey = () => 'worn55';
      k.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nmvPosition.xyz *= 1.0 - 0.0035 / max(0.05, length(mvPosition.xyz)); gl_Position = projectionMatrix * mvPosition;'); }; k.customProgramCacheKey = () => 'worn55shade';
      /* its webbing and its two buckles are a piece of their own (`wornweb`, made in masters/v33.0/props/worn): black nylon, 8.4 mm of it to a tile, four ribs of slanted stitches, each rib's the other way; the tile's first texel is the buckle's plain plastic */
      const wv = new Uint8Array(64 * 64 * 4); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const r = x >> 4, a = ((x & 15) + 0.5) / 16, f = (((y + (r & 1 ? a : -a) * 8) / 8) % 1 + 1) % 1, v = x + y ? 78 * (0.55 + 0.45 * Math.sqrt(Math.sin(Math.PI * a))) * (0.70 + 0.30 * Math.sin(Math.PI * f)) : 70, i = (y * 64 + x) * 4; wv[i] = v; wv[i + 1] = v; wv[i + 2] = v * 1.04; wv[i + 3] = 255; }
      const wt = new THREE.DataTexture(wv, 64, 64); wt.colorSpace = THREE.SRGBColorSpace; wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.magFilter = THREE.LinearFilter; wt.minFilter = THREE.LinearMipmapLinearFilter; wt.generateMipmaps = true; wt.anisotropy = 4; wt.needsUpdate = true; tex(wt);
      const w = new THREE.MeshStandardMaterial({ map: wt, roughness: 0.5, metalness: 0 }); w.envMapIntensity = m.envMapIntensity; w.onBeforeCompile = m.onBeforeCompile; w.customProgramCacheKey = m.customProgramCacheKey;
      mats.push(m, k, w);
      for (const [n, mt] of [['worn', m], ['wornshade', k], ['wornweb', w]]) { const s = S[n], bones = s ? s.skeleton.bones.map(b => P.bone[b.name]) : [null]; if (bones.some(b => !b)) { console.warn('w55worn: a bone of ' + n + ' is not on ' + P.key); return; }
        const sky = s.geometry.attributes._sky; if (sky) { const a = new Int8Array(sky.count * 4); for (let i = 0; i < a.length; i++) a[i] = Math.round(sky.getComponent(i >> 2, i & 3) * ((i & 3) === 3 ? 63 / 31 : 31 / 15)); s.geometry.setAttribute('aSky', new THREE.BufferAttribute(a, 4)); s.geometry.deleteAttribute('_sky'); }      // (the bag's own shade was written in the older, wider steps)
        const q = new THREE.SkinnedMesh(s.geometry, mt); q.name = n === 'worn' ? 'his backpack, worn' : n === 'wornweb' ? 'its webbing and buckles' : 'its shade on his coat'; q.castShadow = q.receiveShadow = false; q.frustumCulled = false; q.visible = false; P.model.add(q); Q.push(q); q.bind(new THREE.Skeleton(bones, s.skeleton.boneInverses), s.bindMatrix); }
      WORN55.q = Q; }))).catch(e => { console.warn('w55worn failed to load', e); if (ctx.loadFail) ctx.loadFail('w55worn', e); });

    /* ================================================================ THE WORLD'S PHASES (the hooks: c_play.js book() and
       applyPhase() call worldPhase, d_play.js's frame calls worldFrame, its reset worldReset). Each person at the station of
       the phase (null: not in the place) */
    let worldAt = null;
    function standAt(P, st) {
      if (!P) return;
      if (!st) { P.hidden = true; P.group.visible = false; return; }
      P.hidden = false; P.turnTo = null;                        // (a turn left half made by a Continue taken from the menu went on after it, from the old place's angle)
      put(P, st.x, st.z, st.ry, st.y != null ? st.y : 0);
      if (P.ready) P.group.visible = true;
      /* (R26 of the finale: "Why is she loop walking on the same spot". A film poses its people (pose() sets P.cur), and the
         film that walks her into her room left her walking take as hers; play went on playing it where she stood. A person
         stood at a station of play stands: at rest, eased in; a take the play then gives her (the door's Shaken) wins) */
      rest(P, 0.4);
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.room; worldAt = p;
      standAt(cast.cheryl, st.cheryl || null);
      standAt(cast.clerk, st.clerk || null);
      if (place && st.at) { yaw.position.set(st.at.x, EYE, st.at.z); yaw.rotation.y = st.at.ry + (p === 'hers' ? lookShe(st) : 0); pitch.rotation.x = -0.05; }
    }
    /* (25 Dec 2026) HIS FIRST LOOK IN HER ROOM HAS HER IN IT, after the knock's film and after a Continue alike. A phone held upright sees 18 degrees to each side of straight ahead and she stands 26
       to his right: its first picture was a dark wardrobe and an empty room. The look is turned toward her by what this page lacks, until she stands no further out than a little over half way to its
       edge; a page wide enough for her as it is (a desktop's, a phone on its side) is not turned at all */
    function lookShe(st) {
      const a = Math.atan2(-(st.cheryl.x - st.at.x), -(st.cheryl.z - st.at.z)) - st.at.ry, d = Math.atan2(Math.sin(a), Math.cos(a)), reach = Math.atan(0.56 * Math.tan(camera.fov * Math.PI / 360) * camera.aspect);
      return Math.sign(d) * Math.max(0, Math.abs(d) - reach);
    }
    /* (R101, 22 Dec 2026: "As player clicks on different things in the room, cheryl should move her body angle to look at the direction of the
       interaction but ease the speed and movements to avoid abrupt changes") SHE TURNS TO WHAT HE PRESSES, in play: her head first (gaze), then her
       body after it, as a person turns: a third of a second behind, no faster than about 95 degrees a second at its middle, eased in and out, a few small
       steps under it (her walk's take at a third of its weight while she turns). `faceAt(P, x, z)`; `back` true comes back to him after `hold` seconds */
    const _fcE = new THREE.Vector3();
    function faceAt(P, x, z, y = 1.3, o = {}) {
      if (!P || !P.ready || !P.group.visible) return;
      const g = P.group, y0 = g.rotation.y, a = Math.atan2(x - g.position.x, z - g.position.z); let d = Math.atan2(Math.sin(a - y0), Math.cos(a - y0));
      if (o.short) d = Math.sign(d) * Math.max(0, Math.abs(d) - o.short);          // (a glance: she turns only so far that her neck does the rest)
      P.turnTo = { y0, d, t: -(o.lead != null ? o.lead : 0.3), T: Math.max(0.9, Math.abs(d) / 1.1), back: o.back || 0 };
      gaze(P, o.lens ? 'lens' : [x, y, z], { reach: 0.7, secs: 0.7 });
    }
    function turnTick(P, wdt) {
      const Q = P && P.turnTo; if (!Q) return;
      Q.t += wdt; const u = c01(Q.t / Q.T), k = u * u * u * (u * (u * 6 - 15) + 10); P.group.rotation.y = Q.y0 + Q.d * k;
      /* (her weight goes from foot to foot as she comes round) */
      const w = TAKES.cheryl.walk, A = P.acts && P.acts[w]; if (A && Math.abs(Q.d) > 0.35 && P.cur !== w) { const s = Math.sin(Math.PI * u); P.w[w] = 0.34 * s; A.setEffectiveWeight(P.w[w]); if (P.acts[P.cur]) P.acts[P.cur].setEffectiveWeight(1 - P.w[w]); }
      if (u >= 1) { P.turnTo = null; if (A && P.cur !== w) { P.w[w] = 0; A.setEffectiveWeight(0); }
        if (Q.back > 0) { const n = play.run; after(Q.back, () => { if (play.run === n && !P.turnTo && P.group.visible && getState() === 'play') { camera.getWorldPosition(_fcE); faceAt(P, _fcE.x, _fcE.z, 1.5, { lens: true, short: 0.25, lead: 0.1 }); } }); } }
    }
    function worldFrame(wdt, st) {
      placesRight(); faceClock(wdt);
      if (st !== 'cine') for (const P of people) blendBack(P);  // (R87, R91: c_yfilm.js easePeople; a film does its own)
      peopleTick(wdt, st !== 'cine');
      if (st === 'play') turnTick(cast.cheryl, wdt); else if (st === 'cine' && cast.cheryl) cast.cheryl.turnTo = null;
      if (st !== 'cine') easePeople(wdt, false, null);
      if (st !== 'cine') { facePlay(wdt); peopleLevels(); lodTick(); }
    }
    function worldReset() { worldAt = null; if (WORLD.keyCardsOn) { WORLD.keyCardsOn(false); if (WORLD.keyCardsOn.room) WORLD.keyCardsOn.room(false); } worldRest(); worldPhase('room', false); }
    /* ================================================================ THE PEOPLE LIT LIKE FILM (R32 and R33, 21 Dec 2026: the
       AAA pass's A3; docs/research/V33.0-UNTILDAWN.md §1: Until Dawn's "lighting rigs that only affected specific characters"
       and its per-shot lighting, faces modelled by light). Every person's own materials carry two painted lights of their own,
       never a light added on screen (v15.1): a RIM, the edges of a body lit from behind (the light standing opposite the lens,
       as a film's back light stands), strongest on the side that faces it, laid partly by the paint's own colour so dark hair
       keeps a sheen and skin a warm edge; and a KEY, a soft three-quarter light from beside the lens and above it, on what
       faces it, by the paint's own colour. Each place its own pair of colours (FILMLIGHT, by the look's name), eased as the
       place changes; a film may set a shot's own (filmLightSet). Each material's program is built once, as the person is
       first drawn (under the curtain); chained onto any hook already there (her phone's light) */
    const FLU = { rc: { value: new THREE.Color(0, 0, 0) }, rd: { value: new THREE.Vector3(0, 0, 1) }, rp: { value: 2.4 },
                  kc: { value: new THREE.Color(0, 0, 0) }, kd: { value: new THREE.Vector3(0, 1, 0) }, fd: { value: new THREE.Vector3(0, 0, 1) },
                  /* THE SPARK IN AN EYE IS SOFT (22 Dec 2026, R124: "The glitter in the eyes in cheryl and zavier need to be softened instead of having such distinct edges"). It was
                     a disc full to 0.2 mm and gone at 2: at the size an eye has in most shots, one or two white pixels with nothing round them. Now a soft fall-off with no edge at
                     all: `x` how wide (metres, where it has fallen to about a third), `y` how strong at its middle; set from pictures at a few of each (tools/lab: FLU.sp.value) */
                  sp: { value: new THREE.Vector2(0.00105, 0.37) }, so: [0.0019, 0.0013] };      // (picked from ten close pictures of his eyes and four of hers, 22 Dec 2026: wider than 1.3 mm it lay over the pupil like a cataract; higher than 1.3 mm it went under his narrower lid; stronger than 0.45 it was a point again)
    const filmHook = function (sh) {
      /* (23 Dec 2026, the third vision's heel: white shards down her trouser leg. A generated body has a few triangles wound the wrong way round; both sides of every surface are drawn (filmLightHook), so
         three.js turns the light's idea of those the wrong way, away from the eye, and the light from behind lit them whole. Turned back: only a triangle seen from its back whose own normal looked at us
         before, so no edge and no true inside is touched)
         (25 Dec 2026, a judge of the finished chapter: "pinpricks", "a stitched line of dark dots along the jaw", "white dotted outlines along arms, sleeves and trouser edges") AND AN EDGE IS NOT AN INSIDE. Where a body turns away from the lens its last triangle, thinner than a point, is seen from its back while its own normal still lies across the view: three.js turned
         it over, and this rule turned the face's over again after edgeHook had left it alone, so every other point of an outline was lit from the wrong side, black on a bright cheek, white on a sleeve in the dark. Now asked of the skin's own normal: looking at us, or no more than a fifth away from us, it is an edge and keeps it; further away it is a true inside and is turned to us */
      sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif (!gl_FrontFacing) { bool own_ = dot(nonPerturbedNormal, vNormal) > 0.0, edge_ = dot(normalize(vNormal), normalize(vViewPosition)) > -0.2; if (own_ != edge_) { normal = -normal; nonPerturbedNormal = -nonPerturbedNormal; } }');
      sh.uniforms.uFlRC = FLU.rc; sh.uniforms.uFlRD = FLU.rd; sh.uniforms.uFlRP = FLU.rp; sh.uniforms.uFlKC = FLU.kc; sh.uniforms.uFlKD = FLU.kd;
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uFlRC;\nuniform vec3 uFlRD;\nuniform float uFlRP;\nuniform vec3 uFlKC;\nuniform vec3 uFlKD;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 nFl = inverseTransformDirection(normal, viewMatrix), plf = plFilm(); float fFl = pow(1.0 - clamp(dot(nonPerturbedNormal, normalize(vViewPosition)), 0.0, 1.0), uFlRP); totalEmissiveRadiance += uFlRC * (1.0 - plHairAt(diffuseColor.rgb)) * plf.z * fFl * max(dot(nFl, uFlRD), 0.0) * plPass(uFlRD) * smoothstep(-0.45, 0.05, nFl.y) * (0.3 + 0.7 * diffuseColor.rgb); totalEmissiveRadiance += uFlKC * plf.y * (diffuseColor.rgb * max(dot(nFl, uFlKD), 0.0) + plHairRe(uFlKD, diffuseColor.rgb)) * plPass(uFlKD); }');      // (plPass: what of a lamp the body itself lets by, b_worldz_people.js)
    };
    /* A LIGHT ON EACH FACE, AND A SPARK IN EACH EYE (22 Dec 2026: every shot of the endings laid side by side: in the lamps' low light her shirt was the brightest thing in the picture and
       both faces the darkest, his a silhouette in the room's entry and in the glass). What a film crew does: a small soft light that goes with a face and falls off at the throat (reaching the collar it lay on her shirt as a warm stain), from the
       key's own side but near his eyes' own height (from as high as the key it left the brows' underside black, one dark bar from temple to temple), wrapping past its edge as a soft lamp does; and the lamp's own reflection in the eyes, without which eyes are painted ones. Painted light, no light added (v15.1).
       Each person's own: `p` the middle of the face, `c` its colour, `e` the two irises' places (toward the key a millimetre and a half), `k` how much of them the lids leave */
    /* (R132, 22 Dec 2026, of Zavier: "He looks like his entire eye area is punched by someone". Measured in the corridor's light: the band over his eyes at a fifth of his
       cheek. Half of it is in his paint (the shade of the photograph he was made from: the skin over his eyes half as light as his cheek), half in his shape (the skin under
       his brow faces 40 degrees down: 0.58 of his cheek's light from the lamps here), and the films' dark grade deepens both. NOTHING OF IT IS MENDED HERE: both are mended
       in his file, where every light and every device reads them alike: the shade taken out of the paint (tools/face/delight.py) and the band's normals turned toward a
       smoother face's (tools/face/facerig.py bandFlat). Three ways were tried in this shader first and refused by their own pictures, each at several strengths side by
       side: a round patch lifted about each eye (two glowing rounds on the cheeks, the dark over them left); a light of its own on the skin that faces down (a pale smear
       between his brows); each pixel of the band lifted to the skin's own tone (every pore and line lifted with it: a flat ashen band with an edge, a mask)) */
    const faceU = () => ({ p: { value: new THREE.Vector3(0, -999, 0) }, c: { value: new THREE.Color(0, 0, 0) }, e: { value: [new THREE.Vector3(0, -999, 0), new THREE.Vector3(0, -999, 0)] }, k: { value: 0 }, d: { value: new THREE.Vector3(0, 0, 1) },
      ...FC55.lidU() });      // (the lids as paint: src/faces/lids.mjs)
    /* (the lids as paint, the lashes, and the line into their sheets: the engine's own since 24 Dec 2026, src/faces/lids.mjs, moved there word for word; FC55, c_zface.js) */
    const faceHook = function (sh, U, noSpark) {                 // (`noSpark`: the lashes' cards: lit as the skin, but the lamp's point of light is the eye's)
      sh.uniforms.uFcP = U.p; sh.uniforms.uFcC = U.c; sh.uniforms.uFcE = U.e; sh.uniforms.uFcK = U.k; sh.uniforms.uFcD = U.d; sh.uniforms.uFcS = FLU.sp;      // (`d`: where this face's own light comes from: filmLightAim. `uFcS`: the spark's softness and strength, FLU.sp)
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFcW;').replace('#include <project_vertex>', '#include <project_vertex>\nvFcW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uFcP;\nuniform vec3 uFcC;\nuniform vec3 uFcE[2];\nuniform float uFcK;\nuniform vec3 uFcD;\nuniform vec2 uFcS;\nvarying vec3 vFcW;\nfloat fcLidK = 0.0;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ float dFc = distance(vFcW, uFcP); if (dFc < 0.26) { float wFc = clamp((dot(inverseTransformDirection(normal, viewMatrix), uFcD) + 0.42) / 1.42, 0.0, 1.0); totalEmissiveRadiance += mix(uFcC, dot(uFcC, vec3(0.2126, 0.7152, 0.0722)) * vec3(1.04, 1.0, 0.94), 0.4 * uPlK.x) * plFilm().x * mix(1.0, plPass(uFcD), 0.8) * (diffuseColor.rgb * mix(vec3(1.0), plShade(diffuseColor.rgb), 0.5) * wFc * (0.4 + 0.6 * wFc) + plHairRe(uFcD, diffuseColor.rgb)) * (1.0 - smoothstep(0.105, 0.25, dFc));\n'
          + (noSpark ? ' } }' : ' if (uFcK > 0.01) { float eFc = min(distance(vFcW, uFcE[0]), distance(vFcW, uFcE[1])) / uFcS.x; if (eFc < 3.2) { totalEmissiveRadiance += vec3(1.0, 0.94, 0.86) * uFcK * mix(mix(1.0, 0.6, uPlK.x), uPlSh.w, uPlNk.x) * uFcS.y * exp(-eFc * eFc) * smoothstep(0.05, 0.45, wFc) * (1.0 - fcLidK); } } } }'));      // (soft-edged: a hard white disc as close as the exchange's last picture of him was a lamp in his eye, and only in the one of them that lay square to it. And only in an eye the face's light reaches, R120: exactly 1 wherever that light falls at 0.45 of itself or more, so every lit eye is as it was)
    };
    /* THE INSIDE OF A MOUTH takes a share of the light the face takes (its own soft light and the key; no rim, no spark): MOUTHK of it, on paint already at half */
    const MOUTHK = 0.8;
    const mouthHook = function (sh, U) {
      sh.uniforms.uFcP = U.p; sh.uniforms.uFcC = U.c; sh.uniforms.uFcD = U.d; sh.uniforms.uFlKC = FLU.kc; sh.uniforms.uFlKD = FLU.kd;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFcW;').replace('#include <project_vertex>', '#include <project_vertex>\nvFcW = (modelMatrix * vec4(transformed, 1.0)).xyz;\n#ifdef USE_COLOR\n{ float to_ = step(0.004, color.r) * smoothstep(0.80, 0.88, color.g / max(color.r, 1e-4)) * clamp(normalize(transformedNormal).z, 0.0, 1.0); vec4 mb_ = mvPosition; mb_.z += 0.0026 * to_; vec4 pb_ = projectionMatrix * mb_; gl_Position.z = pb_.z / pb_.w * gl_Position.w; }\n#endif');
      /* (26 Dec 2026: her near in ending D: three teeth in the middle of an open mouth, a torn black edge, and black on both sides. The mouth's own dark lining runs a millimetre or two in front of the side teeth when the lips are drawn wide. So a tooth (told by its grey: gum, tongue and lining are red or black) is asked of as if it
         stood 2.6 mm nearer, by how squarely it faces the lens: its lip is three and a half to five in front of it, and on the far side of the mouth, where that is seen aslant, it gets nothing) */
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uFcP;\nuniform vec3 uFcC;\nuniform vec3 uFcD;\nuniform vec3 uFlKC;\nuniform vec3 uFlKD;\nvarying vec3 vFcW;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 nMo = inverseTransformDirection(normal, viewMatrix); float wMo = clamp((dot(nMo, uFcD) + 0.42) / 1.42, 0.0, 1.0); totalEmissiveRadiance += (uFcC * wMo * (0.4 + 0.6 * wMo) * (1.0 - smoothstep(0.105, 0.25, distance(vFcW, uFcP))) + uFlKC * max(dot(nMo, uFlKD), 0.0)) * diffuseColor.rgb * ' + MOUTHK.toFixed(2) + ' * uPlNm.z; vec3 vMo = inverseTransformDirection(normalize(vViewPosition), viewMatrix); totalEmissiveRadiance += (uFlKC * pow(max(dot(nMo, normalize(vMo + uFlKD)), 0.0), 70.0) * 0.55 + uFcC * pow(max(dot(nMo, normalize(vMo + uFcD)), 0.0), 40.0) * 0.30) * smoothstep(0.03, 0.40, diffuseColor.g) * uPlNm.z; }');
    };
    /* (21 Dec 2026, build 129's pictures: the rim read off the normal as its map bends it drew a thin broken white line along
       her jaw in the taxi, the line where the map's two sides meet: the rim reads the surface's own normal, before its map) */
    /* (21 Dec 2026, build 134's pictures: a pale blue band under her jaw and on the underside of her nose in every close shot.
       The rim gave 0.4 of itself to any surface seen edge-on, whichever way it faced, and the underside of a jaw is seen
       edge-on from eye level. A back light lights only what faces it, and nothing facing the floor: the rim now by how much the
       surface faces the light behind her, and none on what faces down) */
    /* THE PEOPLE IN THE CABIN LIT BY THE CABIN (R69, 22 Dec 2026): each of its lamps' light as it falls where they sit, six ways, a head's and
       a lap's (baked with the cabin: b_world.js CAB.cube), and the street lamps' moving patches through the windows' own shapes; the world's own
       lights off them there (`uCabOn` 0..1). Skin turns the light a little past its edge, warmer there, as skin does */
    const cabU = () => ({ on: { value: 0 }, a0: { value: [0, 1, 2, 3, 4, 5].map(() => new THREE.Vector3()) }, a1: { value: [0, 1, 2, 3, 4, 5].map(() => new THREE.Vector3()) } });
    const cabSkin = function (sh, U) {
      const K = WORLD.CAB; sh.uniforms.uCabOn = U.on; sh.uniforms.uA0 = U.a0; sh.uniforms.uA1 = U.a1; sh.uniforms.uCabInv = K.inv; sh.uniforms.uWin = K.win; sh.uniforms.uLP = K.LP; sh.uniforms.uLC = K.LC;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uCabInv;\nvarying vec3 vCabP;').replace('#include <project_vertex>', '#include <project_vertex>\nvCabP = (uCabInv * modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCabOn;\nuniform vec3 uA0[6];\nuniform vec3 uA1[6];\nuniform mat4 uCabInv;\nvarying vec3 vCabP;\n' + WORLD.CABGLSL)
        .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directDiffuse *= 1.0 - uCabOn; reflectedLight.indirectDiffuse *= 1.0 - uCabOn; reflectedLight.directSpecular *= 1.0 - uCabOn; reflectedLight.indirectSpecular *= 1.0 - uCabOn;\n'
          + 'if (uCabOn > 0.001) { vec3 n = normalize((uCabInv * vec4(inverseTransformDirection(normal, viewMatrix), 0.0)).xyz), v = normalize((uCabInv * vec4(inverseTransformDirection(normalize(vViewPosition), viewMatrix), 0.0)).xyz), q = n * n; float h = smoothstep(0.86, 1.16, vCabP.y);\n'
          + '  vec3 e0 = q.x * (n.x < 0.0 ? uA0[0] : uA0[1]) + q.y * (n.y < 0.0 ? uA0[2] : uA0[3]) + q.z * (n.z < 0.0 ? uA0[4] : uA0[5]), e1 = q.x * (n.x < 0.0 ? uA1[0] : uA1[1]) + q.y * (n.y < 0.0 ? uA1[2] : uA1[3]) + q.z * (n.z < 0.0 ? uA1[4] : uA1[5]), E = mix(e1, e0, h), S = vec3(0.0);\n#ifdef PL_ON\n  E = plE(normalize(mix(plN, plD, 0.5))) * uPlK.z; E /= 1.0 + max(E.r, max(E.g, E.b)) * 0.35; E *= mix(vec3(1.0), plShade(diffuseColor.rgb), uPlM.z); { float nk = dot(plN, uPlD); vec3 kE = uPlL * uPlK.z * mix(1.0, plPass(uPlD), uPlM.z); vec3 wk = mix(vec3(0.23, 0.19, 0.17), vec3(0.62), smoothstep(uPlH.w * 0.9, uPlH.w * 1.1, distance(vPlW, uPlH.xyz))); E += kE * clamp((vec3(nk) + wk) / (vec3(1.0) + wk), 0.0, 1.0) * mix(1.0, 0.86, smoothstep(uPlH.w * 0.9, uPlH.w * 1.1, distance(vPlW, uPlH.xyz))); S += plHs * PI + kE * 0.05 * pow(max(dot(plN, normalize(uPlD + inverseTransformDirection(normalize(vViewPosition), viewMatrix))), 0.0), 26.0); }\n#endif\n'
          + '  float rim = pow(1.0 - max(dot(n, v), 0.0), 4.0); S += E * rim * 0.35;\n'
          + '  for (int i = 0; i < 2; i++) { vec3 l = uLP[i] - vCabP; float d2 = dot(l, l); l *= inversesqrt(d2); float nl = dot(n, l); vec3 w = clamp((vec3(nl) + vec3(0.23, 0.19, 0.17)) / vec3(1.23, 1.19, 1.17), 0.0, 1.0); float o = cabOpen(vCabP, l) * 60.0 / d2;vec3 lc = uLC[i];\n#ifdef PL_ON\no *= mix(1.0, plPass(l * mat3(uCabInv)), uPlM.z); lc = plGrey(lc, 0.62);\n#endif\nE += lc * w * o; S += lc * o * (0.05 * pow(max(dot(n, normalize(l + v)), 0.0), 26.0) + rim * max(nl + 0.25, 0.0) * 0.22); }\n#ifdef PL_ON\nS = mix(S, plHs * PI + E * 0.012 * plHStrand(diffuseColor.rgb), plHairAt(diffuseColor.rgb));\n#endif\n'      // (hair has its own shine and none of cloth's: b_worldz_people.js PLHAIR)
          + '  reflectedLight.indirectDiffuse += diffuseColor.rgb * E * uCabOn; reflectedLight.indirectSpecular += S * uCabOn; }'); };
    /* a thing lying in the cabin (her bag on the seat between them), lit there as the people are: by the lap's light of the seat named */
    const cabProps = [];
    function cabProp(g, w) { const U = cabU(); g.traverse(o => { if (!o.isMesh) return; for (const m of [].concat(o.material)) { const prev = m.onBeforeCompile; m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); cabSkin.call(this, sh, U); }; m.customProgramCacheKey = () => 'cabProp'; m.needsUpdate = true; } }); cabProps.push({ U, w }); }
    WORLD.CAB.onBag = (m) => cabProp(m, 'her'); if (WORLD.CAB.bag) WORLD.CAB.onBag(WORLD.CAB.bag);
    /* who sits in it this frame: `list` { cheryl: 'her', driver: 'drv', zavier: 'him' }; null for nobody */
    function cabPeople(list) {
      const K = WORLD.CAB, L = []; for (const n in cast) { const P = cast[n]; if (P && P.cabU) L.push([P.cabU, list && list[n]]); } for (const q of cabProps) L.push([q.U, list && q.w]);
      for (const [U, w] of L) { const cu = w && K.cube && K.cube[w]; U.on.value = cu ? 1 : 0; if (!cu) continue;
        for (const [a, q] of [[U.a0.value, cu[0]], [U.a1.value, cu[1]]]) for (let i = 0; i < 6; i++) { a[i].set(0, 0, 0); for (let l = 0; l < 8; l++) { const c = K.C.value[l], s = K.scale[l] || 1, k = q[l][i] / s; a[i].x += c.x * k; a[i].y += c.y * k; a[i].z += c.z * k; } } }
    }
    /* each place's rim (its colour from behind) and key (the lamp's warmth), as the plan's 4.4 colours them: warm rooms and
       corridors, the city's blue through the glass, the street's teal and sodium, the morning's daylight */
    const FILMLIGHT = {
      ROOM:    { rim: [0.31, 0.33, 0.39], key: [0.16, 0.12, 0.08], face: [0.15, 0.13, 0.11], side: 1 },
      LAMPS:   { rim: [0.36, 0.40, 0.48], key: [0.13, 0.11, 0.095], face: [0.32, 0.28, 0.24], side: 1 },            // (raised to 0.52 at R85 and back again: the lab still held the taxi's own light over every room, so in the game his face came out orange and her white shirt cream)
      HALL:    { rim: [0.44, 0.31, 0.18], key: [0.15, 0.125, 0.095], face: [0.30, 0.26, 0.215], side: -1 },
      HALL12:  { rim: [0.36, 0.37, 0.40], key: [0.14, 0.14, 0.15], face: [0.23, 0.22, 0.21], side: -1 },
      LOBBY:   { rim: [0.38, 0.29, 0.18], key: [0.15, 0.125, 0.095], face: [0.25, 0.215, 0.18], side: 1 },
      STREET:  { rim: [0.2, 0.36, 0.46], key: [0.24, 0.16, 0.09], face: [0.20, 0.175, 0.15], side: 1 },
      TAXI:    { rim: [0.16, 0.22, 0.34], key: [0.08, 0.07, 0.06], face: [0, 0, 0], side: -1 },
      MORNING: { rim: [0.3, 0.28, 0.24], key: [0.16, 0.15, 0.14], face: [0.12, 0.115, 0.11], side: 1 }
    };
    let flShot = null;
    const flRim = new THREE.Color(), flKey = new THREE.Color(), _flP = new THREE.Vector3(), _flC = new THREE.Vector3(), _flV = new THREE.Vector3();
    let flSide = 1, flLast = 0; const flWas = new THREE.Vector3(0, -99, 0);
    /* a shot's own light (null gives the place's back): { rim: [r, g, b], key: [r, g, b], side: 1 or -1 } */
    function filmLightSet(o) { flShot = o || null; }
    function filmLightHook(P) {
      if (!PLSKY.ready) return;                                      // (the bodies' own shade lands with them, under the curtain: a program is made once, with it)
      P.group.traverse(o => { if (!o.isMesh || !o.material) return; const mm = Array.isArray(o.material) ? o.material : [o.material]; if (mm.some(m => m.isMeshStandardMaterial)) plSky(P.key, o);      // (the shade is the PIECE's, not the paint's: two pieces that share one paint, his shoes on his light body and on his full one, each need their own; before the loop, which leaves a paint already hooked: his white shoes were black from build 179 to 181)
      for (const m of mm) {
        if (!m.isMeshStandardMaterial || m.userData.flHook) continue;
        const prev = m.onBeforeCompile, pk = prev ? String(prev) : '', pkey = m.customProgramCacheKey ? m.customProgramCacheKey() : '';
        const pu = P.plU || (P.plU = plU()), cu = P.cabU || (P.cabU = cabU()), fu = P.faceU || (P.faceU = faceU()), D = FC55.dress(P, o, m, (t) => madeTex.push(t)), mouth = D.mouth, lid = D.lid, lids = D.lids;      // (what a face lays in its own materials: src/faces/cast.mjs)
        m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); plHook(sh, pu, !(mouth || lid || lids), lids && /sk/.test(D.key)); if (mouth) { mouthHook.call(this, sh, fu); D.before.call(this, sh); } else { filmHook.call(this, sh); faceHook.call(this, sh, fu, lid); D.before.call(this, sh); } cabSkin.call(this, sh, cu); D.after(sh); };
        m.customProgramCacheKey = () => 'pl|' + D.key + (mouth ? 'filmMouth:' : lid ? 'filmLash:' : lids ? 'filmLids:' : 'filmLight:') + pkey + '|' + pk;
        /* (build 129's pictures: a hairline gap along her jaw, where two pieces of the generated skin meet, let the lit shop
           behind her through as a broken white line once the street was lit behind her. Both faces of every surface drawn:
           the gap shows the inside of her own head, dark) */
        m.side = THREE.DoubleSide;
        m.userData.flHook = true; m.needsUpdate = true; rlPatch(m); } });      // (R69: and the hotel's real light, b_world.js)
    }
    /* each drawing of the scene (b_world.js worldTick): the light eased to the place's (or the shot's), its rim set opposite
       the lens from the main person in sight, its key from beside the lens and above */
    function filmLightTick(cam) {
      for (const P of people) if (P.ready && P.group && P.group.visible) { looseOn(P); filmLightHook(P); }   // (a body landing later, her full one within 2.2 m, is hooked the frame it is first drawn)
      const now = performance.now() / 1000, dt = flLast ? Math.min(0.25, now - flLast) : 1; flLast = now;
      const L = flShot || FILMLIGHT[WORLD.lookName ? WORLD.lookName() : 'ROOM'] || FILMLIGHT.ROOM, e = 1 - Math.exp(-dt / 0.6);
      flRim.setRGB(flRim.r + (L.rim[0] - flRim.r) * e, flRim.g + (L.rim[1] - flRim.g) * e, flRim.b + (L.rim[2] - flRim.b) * e);
      flKey.setRGB(flKey.r + (L.key[0] - flKey.r) * e, flKey.g + (L.key[1] - flKey.g) * e, flKey.b + (L.key[2] - flKey.b) * e);
      const fc = L.face || [0, 0, 0]; flFace.setRGB(flFace.r + (fc[0] - flFace.r) * e, flFace.g + (fc[1] - flFace.g) * e, flFace.b + (fc[2] - flFace.b) * e);
      FLU.rc.value.copy(flRim); if (!MIR.busy) { cam.getWorldPosition(_flP); const cut = dt >= 1 || _flP.distanceTo(flWas) > 0.35, w = L.side || 1; flWas.copy(_flP); flSide = cut ? w : flSide + (w - flSide) * e; }      // (which side they stand on: at once on a cut, and within a shot over the same half second as their colours. By the picture's own lens alone, 25 Dec 2026: a glass's eye, metres off, read as a cut in every frame that held a glass, and there the side stepped)
      for (const P of people) if (P.faceU && P.ready && P.group && P.group.visible) facePlace(P); filmLightAim(cam); for (const P of people) if (P.plU && P.ready && P.group && P.group.visible) { plTick(P); looseLight(P, P.plU); }      // (the place's light on each of them: b_worldz_people.js, after the film's own key has its side)
    }
    /* where a face and its two irises are at this drawing: by the face's own points, through its head's bone (P.face: c_zface.js faceOf); a body with no moving face, by its head's bone alone.
       `FACEK` a person's own share of it, colour by colour: his paint runs orange, so his light is a breath cooler than the lamp (24 Dec 2026: it was 0.88, 1.12, 1.30, and in 1205 and in his own room, whose light is white already, his face went lilac and his lips purple) */
    const FACEK = { p55zav: [0.95, 1.05, 1.09] }, FACE1 = [1, 1, 1], _fpM = new THREE.Matrix4(), _fpV = new THREE.Vector3(), flFace = new THREE.Color(), _flH = new THREE.Vector3(), _flO = new THREE.Vector3();
    function facePlace(P) {
      const U = P.faceU, F = P.face && P.face.ms ? P.face : null; if (!P.head) return; P.head.updateWorldMatrix(true, false);
      if (F) { _fpM.multiplyMatrices(P.head.matrixWorld, F.q.skeleton.boneInverses[F.hi]).multiply(F.q.bindMatrix); U.p.value.copy(F.eye).applyMatrix4(_fpM); }
      else { P.head.getWorldPosition(U.p.value); U.p.value.y += 0.085; }
      P.faceK = FACEK[P.key] || FACE1; U.c.value.setRGB(flFace.r * P.faceK[0], flFace.g * P.faceK[1], flFace.b * P.faceK[2]); U.k.value = 0;
      if (F && F.ir) { const v = F.v, open = v ? Math.max(0, 1 - 1.7 * (v[0] || 0)) : 1; F.q.updateWorldMatrix(false, false);
        /* (R169, 23 Dec 2026: "the white glitter in the eyes of both characters seem to randomly twitch and move rapidly left to right") THE POINT OF LIGHT rides the front of a ball, not the iris: as an eye turns it goes
           about half as far as the iris does. So it is placed from the iris as the eye looks straight ahead, and half of what the look has moved it since */
        const g = F.q.geometry, pa = g.attributes.position, mp = F.irMv, lx = mp, ly = mp; P.irisW = P.irisW || [new THREE.Vector3(), new THREE.Vector3()];
        for (let i = 0; i < 2; i++) { const j = F.ir[i]; _fpV.set(pa.getX(j), pa.getY(j), pa.getZ(j)); if (v && lx && ly) { const a = 0.5 * (v[8] || 0), b = 0.5 * (v[9] || 0); const q = mp[i]; _fpV.x += q[0] * a + q[3] * b; _fpV.y += q[1] * a + q[4] * b; _fpV.z += q[2] * a + q[5] * b; } P.irisW[i].copy(_fpV).applyMatrix4(_fpM); if (P.plU) { const e = P.plU.eb.value[i]; _flV.setFromMatrixColumn(_fpM, 2).normalize(); _fpV.set(pa.getX(j), pa.getY(j), pa.getZ(j)).applyMatrix4(_fpM).addScaledVector(_flV, -0.0118); e.set(_fpV.x, _fpV.y, _fpV.z, Math.min(1, 1.4 * open)); } } U.k.value = 0.85 * open * Math.min(1, 2.2 * (flFace.r + flKey.r)); }
    }
    /* the two lights turned for one lens: the picture's own, and each mirror's (b_world.js: its room is drawn from behind the glass, so a face looking into it was lit from
       behind by the picture's key, and his reflection spoke out of the dark) */
    const _flM = new THREE.Matrix4();
    /* how far a person's head is in this lens's picture: 1 in it, 0 a third of a half-width past its edge (cam's own matrices are fresh: filmLightAim has just read its place) */
    function flInPic(cam, P, r = 0) {
      if (!P || !P.ready || !P.group.visible) return 0; if (P.head) { P.head.updateWorldMatrix(true, false); P.head.getWorldPosition(_flO); } else { P.group.getWorldPosition(_flO); _flO.y += 1.5; }
      _flO.applyMatrix4(_flM.copy(cam.matrixWorld).invert()); const z = -_flO.z; if (z < 0.1) return 0; _flO.applyMatrix4(cam.projectionMatrix); const hx = r * 0.115 * cam.projectionMatrix.elements[0] / z;      // (`r`: the share of a head's own half-width it may stand past the edge and still be in the picture)
      return (1 - smo(c01((Math.abs(_flO.x) - 1 - hx) / 0.3))) * (1 - smo(c01((Math.abs(_flO.y) - 1) / 0.3))) * smo(c01((z - 0.1) / 0.3));
    }
    function filmLightAim(cam) {
      FLU.kc.value.copy(flKey); for (const P of people) if (P.faceU) { const f = P.faceK || FACE1; P.faceU.c.value.setRGB(flFace.r * f[0], flFace.g * f[1], flFace.b * f[2]); }
      cam.getWorldPosition(_flC);
      const C = cast.cheryl, P = C && C.ready && C.group.visible ? C : people.find(q => q.ready && q.group.visible);
      if (P) { P.group.getWorldPosition(_flP); _flP.y += 1.5; const Z = cast.zavier;
        if (P === C && Z) { const w = flInPic(cam, Z, 0.7) * (1 - flInPic(cam, C)); if (w > 0) { Z.group.getWorldPosition(_flH); _flH.y += 1.5; _flP.lerp(_flH, w); } } } else { cam.getWorldDirection(_flV); _flP.copy(_flC).add(_flV); }
      _flV.subVectors(_flP, _flC); _flV.y = 0; if (_flV.lengthSq() < 1e-6) _flV.set(0, 0, -1); _flV.normalize();
      FLU.rd.value.set(_flV.x, 0.15, _flV.z).normalize();
      /* the key: from the lens's side of the face, turned a quarter toward `side` and raised */
      FLU.kd.value.set(-_flV.x - flSide * 0.75 * _flV.z, 0.55, -_flV.z + flSide * 0.75 * _flV.x).normalize();
      FLU.fd.value.set(-_flV.x - flSide * 0.55 * _flV.z, 0.12, -_flV.z + flSide * 0.55 * _flV.x).normalize();
      /* EACH FACE'S OWN LIGHT REACHES IT (22 Dec 2026, R120: "When , zavier says sure see you tomorrow, there is a white glitter in his eye pupils, it looks strange. Either improve the
         surrounding lighting ..."). The lights above are turned by where SHE stands from the lens, in the picture or not. In his shot at their doors she stands behind the lens, so
         his face's light came from behind his own head: measured, none of it on his face (tools/lab/flaim.py: 0.00 of it, against 0.99 turned by him), his eye sockets black and
         the lamp's spark alone in each, at 230 of 255 on a face at 40. The same in the clerk's shot at the desk and in two shots of the last ending. So: a face keeps the shared
         light wherever that reaches its front; where it does not, and the face is turned to the lens, its light comes from the lens's own side of IT, as the small light a crew
         carries beside the camera does. `m` by how much of the shared light the front of the face gets (all of its own from 0.2 down, none from 0.45 up) and by how much more its
         own would give (none under 0.1 more): 0 in every shot that was lit, where the direction stays the shared one bit for bit; smooth in between, so nothing steps in a shot */
      for (const P of people) { const U = P.faceU; if (!U) continue; U.d.value.copy(FLU.fd.value); P.faceOwn = 0; if (P.plU && P.plU.k.value.x > 0) { U.d.value.y += 0.2 * P.plU.k.value.x; U.d.value.normalize(); }      // (where the place does the lighting this light only fills: a little higher, so a brow gets it as a cheek does)
        if (!P.ready || !P.group.visible || !P.head || !(P.face && P.face.ms) || U.p.value.y < -900) continue;
        P.head.getWorldPosition(_flH); let fx = U.p.value.x - _flH.x, fz = U.p.value.z - _flH.z; const fl = Math.hypot(fx, fz); if (fl < 0.02) continue; fx /= fl; fz /= fl;      // (the way the face looks, level: from its head's bone to its middle. Proved against the line across its two irises, 2 degrees apart)
        let vx = U.p.value.x - _flC.x, vz = U.p.value.z - _flC.z; const vl = Math.hypot(vx, vz); if (vl < 0.05) continue; vx /= vl; vz /= vl;
        if (flShot && flShot.prof) U.c.value.multiplyScalar(flShot.prof + (1 - flShot.prof) * smo(c01(-(fx * vx + fz * vz) / 0.6)));      // (seen from the side, the cheek stands square to this light and burns out: 214 to 220 of 255)
        _flO.set(-vx - flSide * 0.55 * vz, 0.12, -vz + flSide * 0.55 * vx).normalize();
        const wo = c01((fx * FLU.fd.value.x + fz * FLU.fd.value.z + 0.42) / 1.42), wn = c01((fx * _flO.x + fz * _flO.z + 0.42) / 1.42), m = (1 - smo(c01((wo - 0.2) / 0.25))) * smo(c01((wn - wo - 0.1) / 0.25));
        if (m > 0) { U.d.value.lerp(_flO, m).normalize(); P.faceOwn = m; P.faceV = P.faceV || [0, 0]; P.faceV[0] = _flV.x + (vx - _flV.x) * m; P.faceV[1] = _flV.z + (vz - _flV.z) * m; } }
      for (const P of people) if (P.faceU && P.irisW) { const sx = P.faceOwn ? P.faceV[0] : _flV.x, sz = P.faceOwn ? P.faceV[1] : _flV.z; for (let i = 0; i < 2; i++) { const q = P.irisW[i]; P.faceU.e.value[i].set(q.x - flSide * sz * FLU.so[0], q.y + FLU.so[1], q.z + flSide * sx * FLU.so[0]); } }      // (the lamp's spark on the key's side of the iris, high: FLU.so, metres aside and up from the iris's middle)
    }

    /* (R170) the expression engine, and this chapter's lines for it: what each voice's lips do, what each speaker feels and hides, who listens and how (assets/faces-e5c5.json, made from masters/v34.0/faces/notes/e5c5.txt and the
       recordings). Fetched under the curtain like a model; lost for good after three tries, faces keep their moods, looks and blinks and only their lips are still */
    const FACE = ctx.faces; let FB55 = FACE.book({}), faceIn = false; FACE.load('p55faces').then(b => { FB55 = b; faceIn = true; }, () => { faceIn = true; });
    /* (R180) and the sheet of each one's own skin lines (numbers, not pictures: no colour space, nothing of them bent), in under the curtain too; one that never lands leaves that face with no lines */
    const SKT55 = {}; let skinOut = 0; for (const k of ['p55cherylsk', 'p55zavsk', 'p55clerksk']) if (have(k)) { skinOut++; loadImageTexture(k, 'image/webp').then(t => { skinOut--; if (!t || !alive) return; madeTex.push(t); t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 2; SKT55[k] = t; }); }

    /* ready only once every model is unpacked and every body that has landed is set up: all of it under the curtain
       (episode 4 chapter 4's R51; v14.15) */
    function worldReady() { return faceIn && skinOut === 0 && parsePend === 0 && people.every(P => P.ready || P.lost || !have(P.key)); }
