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
      /* THEIR REST, `Rest` (22 Dec 2026, every shot of the endings looked at full length: both stood with their knees bent, half crouched. Measured, tools/probes/kneebend.mjs: Meshy's Idle_3
         bends them 16 to 35 degrees; a person at ease stands at 2 to 8): Idle_3 above the waist, its arms already clear of their clothes, on the hips and legs of the library's calm Idle (Marcus's
         and Grace's, laid on their own rigs), held: knees 2 and 6, the head over the feet, 2 degrees off the hips. Made as their file lands (mkPerson's `mix`) */
      /* (23 Dec 2026, the phone pictures of every film read full size: SHE STOOD WITH HER ARMS HELD OUT FROM HER SIDES and her hands bent away from her, in the corridor, at his door, at hers.
         Measured on her own posed skin (tools/probes/armhang.mjs): Idle_3 holds her arms 15 to 20 degrees off her sides, her hands 54 cm apart and 7 cm clear of her clothes, bent outward at the
         wrist; her talk the same; the library's calm Idle hangs them straight down through her loose shirt, 7 cm inside it, the wrists bent the other way. Between the two is how a person
         stands: `Idle_Calm` and `Talk_Calm`, Idle_3 and Listening_Gesture with the arms leaned 0.45 of the way to Idle, both playing (written into her file by tools/takeblend.mjs,
         people/calm.sh): 6 to 13 degrees, her hands 2 cm from her trousers, no wrist bent more than 7, nothing inside her) */
      cheryl: { rest: 'Rest', mix: [['Rest', 'Idle_Calm', 'Idle', 0]], walk: 'Casual_Walk', run: 'Walking', loops: { Casual_Walk: [1.067, 3.833, 0.3], Walking: [0.0333, 1.0667, 0] }, talk: 'Talk_Calm', back: 'Step_Back', seat: 'Chair_Sit_Idle_M', doze: 'Sit_and_Doze_Off', full: 'p55cherylh' },
      /* THE NIGHT CLERK (CP3.4): a body the game has, in the hotel's uniform (people/clerk.sh); his file's own takes (Idle_3,
         seiza, prostrate, offer, sway: Meshy's, on his rig), standing behind the desk in his rest and speaking in it (no
         talking gesture: P.stillTalk); his near body at every distance (`skins` empty: the desk's shot is 1.75 m) */
      clerk: { rest: 'Idle_3', walk: 'Idle_3', talk: 'Idle_3' },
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
      zavier: { rest: 'Rest', mix: [['Rest', 'Idle_3', 'Idle', 0]], walk: 'Walking', talk: 'Rest', back: 'Step_Back', seat: 'Chair_Sit_Idle_M', look: 'Long_Breathe_and_Look_Around', full: 'p55zavh' }
    };
    function castOne(name, key, st) {
      const S0 = st || { x: 0, z: 0, ry: 0 }, T = TAKES[name];
      /* (build 24) her FULL body (every triangle the generator made, on her own rig's bones by name) within 2.2 m and in
         every close shot: a person the story turns on is never drawn up close from her lighter body (v26.5) */
      const P = mkPerson(key, S0.x, S0.z, S0.ry, { y: 0, take: T.rest, talk: T.talk, blobW: 0.7, blobD: 0.5,
        headDamp: T.damp === false ? null : { [T.talk]: [0.5] }, hdBones: ['Spine', 'neck', 'Head'], pace: true, mix: T.mix || null, loops: T.loops || null, skins: T.full ? { 0: T.full } : {} });
      P.home = { x: S0.x, z: S0.z, ry: S0.ry, y: 0 };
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
         stood at a station of play stands: at rest, eased in; a take the play then gives her (the door's Tremble) wins) */
      rest(P, 0.4);
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.room; worldAt = p;
      standAt(cast.cheryl, st.cheryl || null);
      standAt(cast.clerk, st.clerk || null);
      if (place && st.at) { yaw.position.set(st.at.x, EYE, st.at.z); yaw.rotation.y = st.at.ry; pitch.rotation.x = -0.05; }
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
    function worldReset() { worldAt = null; worldRest(); worldPhase('room', false); }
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
         before, so no edge and no true inside is touched) */
      sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif (!gl_FrontFacing && dot(nonPerturbedNormal, normalize(vViewPosition)) < 0.0) { normal = -normal; nonPerturbedNormal = -nonPerturbedNormal; }');
      sh.uniforms.uFlRC = FLU.rc; sh.uniforms.uFlRD = FLU.rd; sh.uniforms.uFlRP = FLU.rp; sh.uniforms.uFlKC = FLU.kc; sh.uniforms.uFlKD = FLU.kd;
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uFlRC;\nuniform vec3 uFlRD;\nuniform float uFlRP;\nuniform vec3 uFlKC;\nuniform vec3 uFlKD;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 nFl = inverseTransformDirection(normal, viewMatrix); float fFl = pow(1.0 - clamp(dot(nonPerturbedNormal, normalize(vViewPosition)), 0.0, 1.0), uFlRP); totalEmissiveRadiance += uFlRC * fFl * max(dot(nFl, uFlRD), 0.0) * smoothstep(-0.45, 0.05, nFl.y) * (0.3 + 0.7 * diffuseColor.rgb); totalEmissiveRadiance += uFlKC * diffuseColor.rgb * max(dot(nFl, uFlKD), 0.0); }');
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
      lp: { value: null }, ld: { value: null }, lr: { value: new THREE.Vector4(0, 0, -9, -9) }, ll: { value: new THREE.Vector4(0.8163, 0.8265, 0.838, 0.0791) }, b: { value: 0 } });      // (the lids as paint: lidHook below)
    /* THE LIDS ARE PAINT ON THE FACE'S OWN SKIN (22 Dec 2026, R128 to R135; how it is done where an eye is paint, and where that comes from: docs/research/V33.0-EYELIDS.md; the two
       sheets and every number here: tools/face/lidatlas.py, whose `composite` is this shader line for line). Nothing is laid over the face and no skin is pulled: the face's own
       material (`face` in a file made by tools/face) paints the closed lid onto itself, down to the lid's edge for the blink it is told (`b`).
       A place on the skin finds itself in the sheets by where it is, straight on, in the face's own unposed frame AFTER its shapes are laid (`transformed`: so a lid stays where
       it is while the painted eye slides under it for a look aside); `lr` is that frame's line into the sheets, read once from the file (lidLine). All five reads are made
       before any choice is, so no read stands in a branch, and none within half a point of a sheet's edge: a sheet repeats, and the
       first row read with the last gave a place at the top of his brow the lid's own numbers, a row of white dots across it whenever the eye was not open (R165, seen in the game from the side). The shade painted on his open lid's skin comes down with the lid's edge (R165): taken off where the sheet has it, laid on over the
       edge where it now is, narrower and fainter as the eye shuts; with none painted, both are 1. What it covers takes none of the eye's spark (fcLidK) */
    const LIDGLSL = '{ vec2 qL = vLdO * uLdR.xy + uLdR.zw; vec2 qc = clamp(qL, vec2(0.002, 0.004), vec2(0.998, 0.996)); float inL = step(0.0, qL.x) * step(qL.x, 1.0) * step(0.0, qL.y) * step(qL.y, 1.0) * step(0.004, uLdB); vec4 ptL = texture2D(uLdP, vec2(qc.x, qc.y * uLdL.x)); vec4 dtL = texture2D(uLdD, qc); vec3 tsL = texture2D(uLdP, vec2(qc.x, uLdL.y)).rgb; float vL = dtL.r * 4.0 - 1.0; float hL = dtL.g * 0.016; float wxL = smoothstep(0.02, 0.12, dtL.b) * smoothstep(0.02, 0.12, 1.0 - dtL.b); float dL = (vL - uLdB) * hL; float nrL = smoothstep(0.0, 0.25, vL + 1.0); vec3 s0L = texture2D(uLdP, vec2(qc.x, uLdL.z + clamp(max(-vL, 0.0) * hL / 0.008, 0.0, 1.0) * uLdL.w)).rgb; vec3 s1L = texture2D(uLdP, vec2(qc.x, uLdL.z + clamp(-dL * (1.0 + uLdB) / 0.008, 0.0, 1.0) * uLdL.w)).rgb; s0L = mix(vec3(1.0), s0L, nrL); s1L = pow(mix(vec3(1.0), s1L, nrL), vec3(1.0 - 0.45 * uLdB)); float tL = smoothstep(0.08, 0.70, uLdB); float eL = 0.00014 / max(hL, 0.0006); float revL = 1.0 - smoothstep(uLdB - eL, uLdB + eL, vL); float upL = smoothstep(-0.03, 0.03, -vL); float wcL = smoothstep(0.0, 0.04, dtL.b) * smoothstep(0.0, 0.04, 1.0 - dtL.b); float kUL = ptL.a * mix(smoothstep(0.62, 1.0, uLdB), mix(tL, smoothstep(0.02, 0.30, uLdB), smoothstep(-0.30, -0.02, vL)), wcL); float kDL = ptL.a * revL * mix(wcL, 1.0, smoothstep(0.80, 1.0, uLdB)); vec3 ovL = mix(diffuseColor.rgb / max(s0L, vec3(0.01)), ptL.rgb, kUL) * s1L; vec3 ldL = mix(diffuseColor.rgb, mix(tsL, ptL.rgb, tL) * s1L, kDL); diffuseColor.rgb = mix(diffuseColor.rgb, mix(ldL, ovL, upL), inL); diffuseColor.rgb *= 1.0 - (0.20 * wcL * exp(-max(dL, 0.0) / 0.0009) + 0.38 * wxL * exp(-(dL * dL) / 2.5e-7)) * step(0.0, dL) * step(vL, 1.0) * (1.0 - smoothstep(0.75, 1.0, uLdB)) * smoothstep(0.0, 0.06, uLdB) * ptL.a * inL; fcLidK = mix(kDL, kUL, upL) * inL; }';
    /* A LID THAT COMES DOWN OVER THE EYE (23 Dec 2026, R165). The blink shape brings the whole eye forward to the shut lid's surface, all at once: half shut, eye and lid stood together half way,
       with the open lid's edge a notch over them. So each point takes its own share of it: the shut lid's height once the lid's edge has passed it (`v` of the lids' numbers: how far down the
       eye a place lies), the eye's own until then, over a rounded edge a millimetre deep; what lies over the open edge goes with the edge; at the corners, where the lid travels no more than
       a few millimetres and lies close on the eye, all of it comes together and late (coming early it stood there in teeth, pale at both ends of a lid half way down); shut, all of it is the shape as the file has it. Its normals the same. (lidW: the share at a place; getMorph 0 is the blink shape, tools/face/facerig.py MORPHS) */
    const LIDVERT = '\nuniform highp sampler2D uLdD;\nuniform vec4 uLdR;\nuniform float uLdB;\nfloat lidW(vec2 p) { vec2 q = p * uLdR.xy + uLdR.zw; if (uLdB < 0.004 || uLdB > 0.996 || q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) return uLdB; vec4 d = texture2D(uLdD, clamp(q, vec2(0.002, 0.004), vec2(0.998, 0.996))); float v = d.r * 4.0 - 1.0, e = 0.00045 / max(d.g * 0.016, 0.0006), on = smoothstep(0.0, 0.08, uLdB), end = smoothstep(0.84, 1.0, uLdB); float lid = max(smoothstep(v - e, v + e, uLdB) * on, end), over = mix(uLdB, on, smoothstep(-0.35, 0.0, v)); return mix(smoothstep(0.45, 1.0, uLdB), mix(over, lid, smoothstep(-0.02, 0.02, v)), smoothstep(0.0030, 0.0062, d.g * 0.016)); }';
    const lidHook = function (sh, U) {
      sh.uniforms.uLdP = U.lp; sh.uniforms.uLdD = U.ld; sh.uniforms.uLdR = U.lr; sh.uniforms.uLdL = U.ll; sh.uniforms.uLdB = U.b;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vLdO;' + LIDVERT)
        .replace('#include <morphnormal_vertex>', '#include <morphnormal_vertex>\n#ifdef USE_MORPHNORMALS\nobjectNormal += getMorph(gl_VertexID, 0, 1).xyz * (lidW(position.xy) - morphTargetInfluences[0]);\n#endif')
        .replace('#include <morphtarget_vertex>', '#include <morphtarget_vertex>\nvLdO = transformed.xy;\n#ifdef USE_MORPHTARGETS\ntransformed += getMorph(gl_VertexID, 0, 0).xyz * (lidW(transformed.xy) - morphTargetInfluences[0]);\n#endif');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uLdP;\nuniform highp sampler2D uLdD;\nuniform vec4 uLdR;\nuniform vec4 uLdL;\nuniform float uLdB;\nvarying vec2 vLdO;')
        .replace('#include <map_fragment>', '#include <map_fragment>\n' + LIDGLSL);
    };
    /* THE LASHES (the cards of the file's `lid` piece) ARE ONE SET, FROM OPEN TO SHUT (R165: "Why as he blinks the lashes go missing?"): their blink shape carries them down with the lid's edge,
       and what a turn needs half way over a straight line lies in the slot of the lips' `press` shape, which is nothing to a lid: laid here by 4 b (1 - b) (tools/face/facerig.py lashes).
       A hair is soft, and what is behind it shows through: over skin it is brown, over the white of the eye, half shut, it came out grey. So where the eye is still open behind it the
       same hair covers a little more and is a step browner, by as much as makes it the brown it is over skin (what lies behind is read by place, from the lids' numbers); open and shut, nothing */
    const lashHook = function (sh, U, half = 4) {
      sh.uniforms.uLdB = U.b; sh.uniforms.uLdD = U.ld; sh.uniforms.uLdR = U.lr;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uLdB;\nvarying vec2 vLdO;')
        .replace('#include <morphtarget_vertex>', '#include <morphtarget_vertex>\n#ifdef USE_MORPHTARGETS\ntransformed += getMorph(gl_VertexID, ' + half + ', 0).xyz * (4.0 * uLdB * (1.0 - uLdB) - morphTargetInfluences[' + half + ']);\n#endif\nvLdO = transformed.xy;');
      sh.fragmentShader = sh.fragmentShader.replace('totalEmissiveRadiance += uFlRC * fFl', 'totalEmissiveRadiance += 0.0 * uFlRC * fFl')      // (no light from behind on a hair: a card's edge takes it whole, and from the side his lashes stood blue: seen in the game, 23 Dec 2026)
        .replace('#include <common>', '#include <common>\nuniform highp sampler2D uLdD;\nuniform vec4 uLdR;\nuniform float uLdB;\nvarying vec2 vLdO;')
        .replace('#include <map_fragment>', '#include <map_fragment>\n{ vec4 dH = texture2D(uLdD, clamp(vLdO * uLdR.xy + uLdR.zw, vec2(0.002, 0.004), vec2(0.998, 0.996))); float vH = dH.r * 4.0 - 1.0; float oH = smoothstep(uLdB - 0.02, uLdB + 0.05, vH) * (1.0 - smoothstep(0.95, 1.15, vH)) * smoothstep(0.0, 0.06, dH.b) * smoothstep(0.0, 0.06, 1.0 - dH.b) * smoothstep(0.02, 0.25, uLdB); diffuseColor.a = 1.0 - pow(1.0 - diffuseColor.a, 1.0 + 0.6 * oH); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.90, 0.76, 0.68), oH); }');
    };
    /* the line from a face's own frame into the lids' sheets: every point of the face carries its place in them (the file's second texture coordinates, held to 0..1), so the
       line through the points inside is the frame's, whatever the file's own units are */
    function lidLine(g, out) {
      const p = g.attributes.position, q = g.attributes.uv1; if (!p || !q) return false; const s = [[0, 0, 0, 0], [0, 0, 0, 0]]; let n = 0;
      for (let i = 0; i < p.count; i++) { const u = q.getX(i), v = q.getY(i); if (u < 0.02 || u > 0.98 || v < 0.02 || v > 0.98) continue; const x = p.getX(i), y = p.getY(i); n++;
        s[0][0] += x; s[0][1] += u; s[0][2] += x * x; s[0][3] += x * u; s[1][0] += y; s[1][1] += v; s[1][2] += y * y; s[1][3] += y * v; }
      if (n < 50) return false; const L = s.map(([a, b, aa, ab]) => { const k = (n * ab - a * b) / (n * aa - a * a); return [k, (b - k * a) / n]; });
      out.set(L[0][0], L[1][0], L[0][1], L[1][1]); return true;
    }
    const faceHook = function (sh, U, noSpark) {                 // (`noSpark`: the lashes' cards: lit as the skin, but the lamp's point of light is the eye's)
      sh.uniforms.uFcP = U.p; sh.uniforms.uFcC = U.c; sh.uniforms.uFcE = U.e; sh.uniforms.uFcK = U.k; sh.uniforms.uFcD = U.d; sh.uniforms.uFcS = FLU.sp;      // (`d`: where this face's own light comes from: filmLightAim. `uFcS`: the spark's softness and strength, FLU.sp)
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFcW;').replace('#include <project_vertex>', '#include <project_vertex>\nvFcW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uFcP;\nuniform vec3 uFcC;\nuniform vec3 uFcE[2];\nuniform float uFcK;\nuniform vec3 uFcD;\nuniform vec2 uFcS;\nvarying vec3 vFcW;\nfloat fcLidK = 0.0;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ float dFc = distance(vFcW, uFcP); if (dFc < 0.26) { float wFc = clamp((dot(inverseTransformDirection(normal, viewMatrix), uFcD) + 0.42) / 1.42, 0.0, 1.0); totalEmissiveRadiance += uFcC * diffuseColor.rgb * wFc * (0.4 + 0.6 * wFc) * (1.0 - smoothstep(0.105, 0.25, dFc));\n'
          + (noSpark ? ' } }' : ' if (uFcK > 0.01) { float eFc = min(distance(vFcW, uFcE[0]), distance(vFcW, uFcE[1])) / uFcS.x; if (eFc < 3.2) { totalEmissiveRadiance += vec3(1.0, 0.94, 0.86) * uFcK * uFcS.y * exp(-eFc * eFc) * smoothstep(0.05, 0.45, wFc) * (1.0 - fcLidK); } } } }'));      // (soft-edged: a hard white disc as close as the exchange's last picture of him was a lamp in his eye, and only in the one of them that lay square to it. And only in an eye the face's light reaches, R120: exactly 1 wherever that light falls at 0.45 of itself or more, so every lit eye is as it was)
    };
    /* THE INSIDE OF A MOUTH takes a share of the light the face takes (its own soft light and the key; no rim, no spark): MOUTHK of it, on paint already at half */
    const MOUTHK = 0.8;
    const mouthHook = function (sh, U) {
      sh.uniforms.uFcP = U.p; sh.uniforms.uFcC = U.c; sh.uniforms.uFcD = U.d; sh.uniforms.uFlKC = FLU.kc; sh.uniforms.uFlKD = FLU.kd;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFcW;').replace('#include <project_vertex>', '#include <project_vertex>\nvFcW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uFcP;\nuniform vec3 uFcC;\nuniform vec3 uFcD;\nuniform vec3 uFlKC;\nuniform vec3 uFlKD;\nvarying vec3 vFcW;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 nMo = inverseTransformDirection(normal, viewMatrix); float wMo = clamp((dot(nMo, uFcD) + 0.42) / 1.42, 0.0, 1.0); totalEmissiveRadiance += (uFcC * wMo * (0.4 + 0.6 * wMo) * (1.0 - smoothstep(0.105, 0.25, distance(vFcW, uFcP))) + uFlKC * max(dot(nMo, uFlKD), 0.0)) * diffuseColor.rgb * ' + MOUTHK.toFixed(2) + '; vec3 vMo = inverseTransformDirection(normalize(vViewPosition), viewMatrix); totalEmissiveRadiance += (uFlKC * pow(max(dot(nMo, normalize(vMo + uFlKD)), 0.0), 70.0) * 0.55 + uFcC * pow(max(dot(nMo, normalize(vMo + uFcD)), 0.0), 40.0) * 0.30) * smoothstep(0.03, 0.40, diffuseColor.g); }');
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
          + '  vec3 e0 = q.x * (n.x < 0.0 ? uA0[0] : uA0[1]) + q.y * (n.y < 0.0 ? uA0[2] : uA0[3]) + q.z * (n.z < 0.0 ? uA0[4] : uA0[5]), e1 = q.x * (n.x < 0.0 ? uA1[0] : uA1[1]) + q.y * (n.y < 0.0 ? uA1[2] : uA1[3]) + q.z * (n.z < 0.0 ? uA1[4] : uA1[5]), E = mix(e1, e0, h), S = vec3(0.0);\n'
          + '  float rim = pow(1.0 - max(dot(n, v), 0.0), 4.0); S += E * rim * 0.35;\n'
          + '  for (int i = 0; i < 2; i++) { vec3 l = uLP[i] - vCabP; float d2 = dot(l, l); l *= inversesqrt(d2); float nl = dot(n, l); vec3 w = clamp((vec3(nl) + vec3(0.34, 0.20, 0.14)) / vec3(1.34, 1.20, 1.14), 0.0, 1.0); float o = cabOpen(vCabP, l) * 60.0 / d2; E += uLC[i] * w * o; S += uLC[i] * o * (0.05 * pow(max(dot(n, normalize(l + v)), 0.0), 26.0) + rim * max(nl + 0.25, 0.0) * 0.22); }\n'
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
      ROOM:    { rim: [0.26, 0.32, 0.46], key: [0.16, 0.12, 0.08], face: [0.15, 0.13, 0.11], side: 1 },
      LAMPS:   { rim: [0.30, 0.40, 0.60], key: [0.13, 0.11, 0.095], face: [0.32, 0.28, 0.24], side: 1 },            // (raised to 0.52 at R85 and back again: the lab still held the taxi's own light over every room, so in the game his face came out orange and her white shirt cream)
      HALL:    { rim: [0.44, 0.31, 0.18], key: [0.15, 0.125, 0.095], face: [0.30, 0.26, 0.215], side: -1 },
      HALL12:  { rim: [0.34, 0.37, 0.44], key: [0.14, 0.14, 0.15], face: [0.23, 0.22, 0.21], side: -1 },
      LOBBY:   { rim: [0.38, 0.29, 0.18], key: [0.15, 0.125, 0.095], face: [0.25, 0.215, 0.18], side: 1 },
      STREET:  { rim: [0.2, 0.36, 0.46], key: [0.24, 0.16, 0.09], face: [0.20, 0.175, 0.15], side: 1 },
      TAXI:    { rim: [0.16, 0.22, 0.34], key: [0.08, 0.07, 0.06], face: [0, 0, 0], side: -1 },
      MORNING: { rim: [0.3, 0.28, 0.24], key: [0.16, 0.15, 0.14], face: [0.12, 0.115, 0.11], side: 1 }
    };
    let flShot = null;
    const flRim = new THREE.Color(), flKey = new THREE.Color(), _flP = new THREE.Vector3(), _flC = new THREE.Vector3(), _flV = new THREE.Vector3();
    let flSide = 1, flLast = 0;
    /* a shot's own light (null gives the place's back): { rim: [r, g, b], key: [r, g, b], side: 1 or -1 } */
    function filmLightSet(o) { flShot = o || null; }
    function filmLightHook(P) {
      P.group.traverse(o => { if (!o.isMesh || !o.material) return; for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
        if (!m.isMeshStandardMaterial || m.userData.flHook) continue;
        const prev = m.onBeforeCompile, pk = prev ? String(prev) : '', pkey = m.customProgramCacheKey ? m.customProgramCacheKey() : '';
        const cu = P.cabU || (P.cabU = cabU()), fu = P.faceU || (P.faceU = faceU()), mouth = m.name === 'mouth', lid = m.name === 'lid', face = m.name === 'face' && !!(o.geometry && o.geometry.attributes.uv1);
        if (lid) { o.renderOrder = -1;                   // (the lashes' cards blend: drawn first of everything that does, right on the skin they lie on)
          fu.lp.value = m.map; fu.ld.value = m.aoMap; if (m.aoMap) madeTex.push(m.aoMap); m.aoMap = null; if (m.userData && Array.isArray(m.userData.lid)) fu.ll.value.fromArray(m.userData.lid); }      // (the lids' two sheets ride on this material: its colour map the paint, its occlusion slot the numbers)
        const lids = face && lidLine(o.geometry, fu.lr.value), half = lid && o.morphTargetDictionary && 'blinkHalf' in o.morphTargetDictionary ? o.morphTargetDictionary.blinkHalf : 4; let fx = null; const hq = o.morphTargetInfluences ? faceOf(P) : null; if (o.morphTargetInfluences && o.geometry.morphAttributes.position && !(hq && hq.hd && o !== hq.q)) { fx = FACE.fxLay(THREE, o, { share: lids, blink: ['eyeBlinkLeft' in (o.morphTargetDictionary || {}) ? 'eyeBlinkLeft' : 'blink', 'eyeBlinkRight'] }); madeTex.push(fx.U.t.value); }
        /* (the teeth stand in the lips' shade: lit as the face is, with nothing here to shade them, parted lips showed a white line. Their paint at half; and, 23 Dec 2026, a share of the
           face's own light (mouthHook): with none at all an open mouth in a dim room was a black hole in a lit face. The shade is in the mouth's own colours now: facerig.py teeth2) */
        if (mouth) m.color.setScalar(o.userData && o.userData.real ? 0.62 : 0.46);
        m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); if (mouth) mouthHook.call(this, sh, fu); else { filmHook.call(this, sh); faceHook.call(this, sh, fu, lid); if (lids) lidHook.call(this, sh, fu); if (lid) lashHook.call(this, sh, fu, half); } cabSkin.call(this, sh, cu); if (fx) FACE.fxHook(sh, fx, { lids }); };
        m.customProgramCacheKey = () => (fx ? fx.area ? 'fxa' : 'fx' : '') + (half !== 4 ? 'half' + half : '') + (mouth ? 'filmMouth:' : lid ? 'filmLash:' : lids ? 'filmLids:' : 'filmLight:') + pkey + '|' + pk;
        /* (build 129's pictures: a hairline gap along her jaw, where two pieces of the generated skin meet, let the lit shop
           behind her through as a broken white line once the street was lit behind her. Both faces of every surface drawn:
           the gap shows the inside of her own head, dark) */
        m.side = THREE.DoubleSide;
        m.userData.flHook = true; m.needsUpdate = true; rlPatch(m); } });      // (R69: and the hotel's real light, b_world.js)
    }
    /* each drawing of the scene (b_world.js worldTick): the light eased to the place's (or the shot's), its rim set opposite
       the lens from the main person in sight, its key from beside the lens and above */
    function filmLightTick(cam) {
      for (const P of people) if (P.ready && P.group && P.group.visible) filmLightHook(P);   // (a body landing later, her full one within 2.2 m, is hooked the frame it is first drawn)
      const now = performance.now() / 1000, dt = flLast ? Math.min(0.25, now - flLast) : 1; flLast = now;
      const L = flShot || FILMLIGHT[WORLD.lookName ? WORLD.lookName() : 'ROOM'] || FILMLIGHT.ROOM, e = 1 - Math.exp(-dt / 0.6);
      flRim.setRGB(flRim.r + (L.rim[0] - flRim.r) * e, flRim.g + (L.rim[1] - flRim.g) * e, flRim.b + (L.rim[2] - flRim.b) * e);
      flKey.setRGB(flKey.r + (L.key[0] - flKey.r) * e, flKey.g + (L.key[1] - flKey.g) * e, flKey.b + (L.key[2] - flKey.b) * e);
      const fc = L.face || [0, 0, 0]; flFace.setRGB(flFace.r + (fc[0] - flFace.r) * e, flFace.g + (fc[1] - flFace.g) * e, flFace.b + (fc[2] - flFace.b) * e);
      FLU.rc.value.copy(flRim); flSide = L.side || 1; for (const P of people) if (P.faceU && P.ready && P.group && P.group.visible) facePlace(P); filmLightAim(cam);
    }
    /* where a face and its two irises are at this drawing: by the face's own points, through its head's bone (P.face: c_zface.js faceOf); a body with no moving face, by its head's bone alone.
       `FACEK` a person's own share of it, colour by colour: his paint runs orange, so his light is a little cooler than the lamp */
    const FACEK = { p55zav: [0.88, 1.12, 1.30] }, FACE1 = [1, 1, 1], _fpM = new THREE.Matrix4(), _fpV = new THREE.Vector3(), flFace = new THREE.Color(), _flH = new THREE.Vector3(), _flO = new THREE.Vector3();
    function facePlace(P) {
      const U = P.faceU, F = P.face && P.face.ms ? P.face : null; if (!P.head) return; P.head.updateWorldMatrix(true, false);
      if (F) { _fpM.multiplyMatrices(P.head.matrixWorld, F.q.skeleton.boneInverses[F.hi]).multiply(F.q.bindMatrix); U.p.value.copy(F.eye).applyMatrix4(_fpM); }
      else { P.head.getWorldPosition(U.p.value); U.p.value.y += 0.085; }
      P.faceK = FACEK[P.key] || FACE1; U.c.value.setRGB(flFace.r * P.faceK[0], flFace.g * P.faceK[1], flFace.b * P.faceK[2]); U.k.value = 0;
      if (F && F.ir) { const v = F.v, open = v ? Math.max(0, 1 - 1.7 * (v[0] || 0)) : 1; F.q.updateWorldMatrix(false, false);
        /* (R169, 23 Dec 2026: "the white glitter in the eyes of both characters seem to randomly twitch and move rapidly left to right") THE POINT OF LIGHT rides the front of a ball, not the iris: as an eye turns it goes
           about half as far as the iris does. So it is placed from the iris as the eye looks straight ahead, and half of what the look has moved it since */
        const g = F.q.geometry, pa = g.attributes.position, mp = F.irMv, lx = mp, ly = mp; P.irisW = P.irisW || [new THREE.Vector3(), new THREE.Vector3()];
        for (let i = 0; i < 2; i++) { const j = F.ir[i]; _fpV.set(pa.getX(j), pa.getY(j), pa.getZ(j)); if (v && lx && ly) { const a = 0.5 * (v[8] || 0), b = 0.5 * (v[9] || 0); const q = mp[i]; _fpV.x += q[0] * a + q[3] * b; _fpV.y += q[1] * a + q[4] * b; _fpV.z += q[2] * a + q[5] * b; } P.irisW[i].copy(_fpV).applyMatrix4(_fpM); } U.k.value = 0.85 * open * Math.min(1, 2.2 * (flFace.r + flKey.r)); }
    }
    /* the two lights turned for one lens: the picture's own, and each mirror's (b_world.js: its room is drawn from behind the glass, so a face looking into it was lit from
       behind by the picture's key, and his reflection spoke out of the dark). `k`: the key's strength in it (a mirror's glass takes some of the light away) */
    const _flM = new THREE.Matrix4();
    /* how far a person's head is in this lens's picture: 1 in it, 0 a third of a half-width past its edge (cam's own matrices are fresh: filmLightAim has just read its place) */
    function flInPic(cam, P, r = 0) {
      if (!P || !P.ready || !P.group.visible) return 0; if (P.head) { P.head.updateWorldMatrix(true, false); P.head.getWorldPosition(_flO); } else { P.group.getWorldPosition(_flO); _flO.y += 1.5; }
      _flO.applyMatrix4(_flM.copy(cam.matrixWorld).invert()); const z = -_flO.z; if (z < 0.1) return 0; _flO.applyMatrix4(cam.projectionMatrix); const hx = r * 0.115 * cam.projectionMatrix.elements[0] / z;      // (`r`: the share of a head's own half-width it may stand past the edge and still be in the picture)
      return (1 - smo(c01((Math.abs(_flO.x) - 1 - hx) / 0.3))) * (1 - smo(c01((Math.abs(_flO.y) - 1) / 0.3))) * smo(c01((z - 0.1) / 0.3));
    }
    function filmLightAim(cam, k = 1) {
      FLU.kc.value.copy(flKey).multiplyScalar(k); { const g = k > 1 ? 1 + (k - 1) * 0.5 : k; for (const P of people) if (P.faceU) { const f = P.faceK || FACE1; P.faceU.c.value.setRGB(flFace.r * f[0] * g, flFace.g * f[1] * g, flFace.b * f[2] * g); } }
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
      for (const P of people) { const U = P.faceU; if (!U) continue; U.d.value.copy(FLU.fd.value); P.faceOwn = 0;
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

    /* ready only once every model is unpacked and every body that has landed is set up: all of it under the curtain
       (episode 4 chapter 4's R51; v14.15) */
    function worldReady() { return faceIn && parsePend === 0 && people.every(P => P.ready || P.lost || !have(P.key)); }
