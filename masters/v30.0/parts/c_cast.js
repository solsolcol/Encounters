    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v30.0/parts/c_cast.js)
       Begun by WORDS (M1) as the skeleton's cast; CAST (M3) lands Darren's own body (p52darren) and PLAY swaps it in, and
       the FILMS and PLAY pieces pose them. ONE BODY EACH, so nothing is cast twice (two bodies of one man cost a phone twice
       and drift apart). Each is a person of chapter 3's machinery (mkPerson), posed by the films' clock (pose) and by the
       play's wall clock (take, hold, rest, talk):
         cast.pho     Grandmaster Pho SEATED cross-legged on his cushion in his room in Thailand, in his look D (Chad's pick,
                      v24.52: "unlit, except for the robe"), as episode 5 chapter 1 seats him at Grace's table: framed head
                      and shoulders on the call, his hands never in the picture (the plan's 4: R17)
         cast.darren  DARREN (the plan's 4), his own body (p52darren, made here at Meshy, R12): seated on the bench, lying on
                      it, sitting up; his takes Meshy's own on his own rig
       Nobody is a block figure: a body is not drawn at all until its model has landed (v21.16). */

    /* ---------------------------------------------------------------- GRANDMASTER PHO'S LAWS, copied from episode 5
       chapter 1 as it stands (assemble.py pins its sha1), itself copied from episode 4 chapter 5: his robe's flecks, his
       posture numbers, his look D, the dark specks painted over his robe's cover (its R33), and chapter 3's numbers for him
       seated cross-legged */
//@@COPY 5075-6852 :: /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits on the back of his robe that can be easily seen

    /* ---------------------------------------------------------------- A BODY'S ELBOW LIFT (episode 5 chapter 1's R104, which
       its people's machinery lays after the shoulders' hold and takes off before the mixer: copied with it). Each forearm
       turned up about its own elbow's hinge, the hand carried as the take holds it, no hand, wrist or finger bone touched
       (R35 to R37); laid only on a body given `P.lift5` (liftInit5): nobody here yet */
//@@COPY 6991-7020 :: const _lfA = new THREE.Vector3(), _lfB = new THREE.Vector3()

    /* ---------------------------------------------------------------- THE CAST */
    const cast = {};
    const at0 = (p, k) => (STATION[p] && STATION[p][k]) || null;
    /* GRANDMASTER PHO SEATED CROSS-LEGGED on his cushion in Thailand: chapter 3's hall seat, its numbers (CROSS) and its
       cloth (w3pholap, a declared reuse), as episode 5 chapter 1 seats him. The cushion in his room is built to this height
       (b_world.js CUSHION.top, chapter 1's 0.12 m) */
    const CUSHION_TOP = 0.12;
    { const S0 = at0('thai', 'pho');
      cast.pho = mkPerson('pho', S0.x, S0.z, S0.ry, { y: CUSHION_TOP, take: 'Sit_to_Stand_Transition_M', centre: true,
        win: { Sit_to_Stand_Transition_M: [0.02, 0.3, PHO_BREATH] }, seat: { y: 0, over: CROSS.hips, takes: /^Sit/ }, skins: false, look: lookD, blobW: 1.05, blobD: 0.85,
        talk: 'Sitting_Answering_Questions', headDamp: PHO_TALK_HEAD, cross: CROSS });
      cast.pho.home = { x: S0.x, z: S0.z, ry: S0.ry, y: CUSHION_TOP }; }
    /* DARREN (the plan's 4; R8, "Darren but no apron"; R12, his second body made from the clean picture, every take Meshy's
       own on his own rig, NO finger bones, played as they come; his hair smoothed here: people/hairsmooth.mjs MODE=radial,
       masters/v30.0/people/RECORD.md). SEATED on the bench by his own body (episode 5 chapter 1's seatDown, as Grace on her
       sofa): his group on the floor, each sitting take set down by his skin onto the bench's top (BENCH.seat), his soles on
       the floor. LYING on his side on it (Lie_Side): his group on the bench's top, the take turned so his head lies at the
       bench's -z end (BENCH.head) and set down by the lowest of his skin (darrenLie). His full body within 2.2 m and in close
       shots (v26.5); no code pass on his hands (`ht` null: R43 of e5c1) */
    const DARREN_SITS = /^(Sit_Rest|Chair_Sit_Idle_M|Sitting_Answering_Questions|Taken|Taken2|Sit_and_Doze_Off)$/;
    const DARREN_REST = 'Chair_Sit_Idle_M';
    /* (R20, measured against the bench: Meshy's Chair_Sit_Idle_M is upright with his hands on his thighs only in its first
       second and a half; from 2 s to 9 s he hunches forward with a hand raised. His rest is that first stretch, played there
       and back (REST_WIN: from, length, period). Meshy's Taken (his taking-over, a text-to-motion clip) leans him back 55
       degrees from 5.5 s on, his head 0.42 m into the backrest: he is held in its stretch 2.6 to 3.3 s, sitting stiff, his
       face turned up, which clears the backrest and the wall behind his head by measure (past 3.6 s the back of his head is on
       the wall: TAKEN_WIN). winT: a window's time on a clock, there and back) */
    const REST_WIN = [0.2, 1.0, 6.0], TAKEN_WIN = [2.6, 0.7, 4.0];
    /* (build 13, R30: Meshy's Taken2, the arms dropped limp beside the bench; its still stretch from 3 s, where the drop is done:
       measured against the bench and his legs before it was cast, tools/probes/e5c2bench.mjs HANDS=1) */
    const TAKEN2_WIN = [3.2, 5.6, 12.0];   // (REST to 1.2, not 1.4: at 1.4 his hands rose under the table's edge, 2.8 cm in: build 4)
    /* (build 13's R48 debug: held on the seat where he sat before, Taken2's limp hands hung beside his hips INTO the bench's seat,
       11.7 cm at their deepest (tools/probes/e5c2bench.mjs HANDS=1, 1,144 points of his skin in the seat at 4.4 s); slid
       16 cm forward on it, toward its front edge, they hang clear in front of it, his seat still on the cushion (37 to 74
       points 0.5 to 1.4 cm into it: a body sinks a little into what it rests on, v9.3), nothing in his legs or the table:
       the place fitted to the take, R35 to R37's rule) */
    const TAKEN2_DX = -0.16;
    /* (R28, 5 Dec 2026, Chad: "his talking animations seem to loop in a very abrupt jerky manner". His talk is Meshy's whole
       take, looped as it comes: its end meets its start (0.4 degrees summed over his 24 bones, tools/probes/e5c2loop.mjs).
       Each time he starts talking it starts DTALK_FROM in, where its head faces his front (the take turns his head about 56
       degrees aside at 0.2 to 1.8 s and about 30 at 5.0 to 8.2, halved by his head damp). The slice the films played before,
       0.4 to 3.6 s jumped back to its start every 3.2 s, threw his head about 26 degrees and every bone with it, 286 degrees
       summed, in one frame) */
    const DTALK_FROM = 2.0;
    const winT = (W, t) => W[0] + W[1] * (0.5 - 0.5 * Math.cos(2 * Math.PI * Math.max(0, t) / W[2]));
    { const S0 = at0('open', 'darren');
      cast.darren = mkPerson('p52darren', S0.x, S0.z, S0.ry, { y: 0, take: DARREN_REST, centre: true,
        talk: 'Sitting_Answering_Questions', skins: { 0: 'p52darrenh' }, blobW: 0.8, blobD: 0.6,
        /* (build 5: his talk's head turns laid half way back toward his rest's (the head damp Pho's talk has): at the far end
           of the talk's turn, his face up and to one side, the skin of his throat folded over (a pale two-triangle patch in
           every close shot of him talking: about 55 triangles within 14 cm of his neck turned inside out, tools/probes/
           e5c2films.mjs FOLDS=1; his paint clean there, his seams holding). Smoothing his rig's weights at the throat moved
           the fold to his collar each way it was tried (tools/wzone.mjs, kept for a rig that needs it) */
        headDamp: { Sitting_Answering_Questions: [0.5] }, hdBones: ['Spine', 'neck', 'Head'],   // (about the talk's own middle; his rig's upper chest, neck and head)
        /* (hipOver 0.18, not the monks' 0.11: this body's trousers hang 19 cm under his hip joints, and set 11 cm over the
           seat they went 8 to 10 cm into the cushion; at 0.18 his talking hands rest on the table's top, not 2 cm into it: R20,
           measured) */
        seat: { y: BENCH.seat, takes: DARREN_SITS, down: Object.assign({}, MASTER_DOWN, { hipOver: 0.18 }) } });
      cast.darren.home = { x: S0.x, z: S0.z, ry: S0.ry, y: 0 };
      cast.darren.ht = null;
      whenReady(cast.darren, (P) => darrenLie(P)); }
    /* LYING ON HIS SIDE ON THE BENCH: Lie_Side measured once on his own body (its moment LIE_AT): the way his head lies from
       his hips in his own frame (P.lieTurn: the turn that lays his head toward -z) and the lowest of his skin (its first
       hundredth, so a hand hanging off is not the bench), brought to the bench's top less a centimetre of give */
    /* (4 Dec 2026, R20, measured against the bench (tools/probes/e5c2bench.mjs): Meshy's library Sleep_Normally, 267, on his
       back, his hands on his chest: the narrowest of his lying takes, nothing out to the side. Wake_Up_and_Look_Up (271) holds
       one arm out, 0.73 m through the backrest; Lie_Side, the text-to-motion clip the plan first named, holds his hips nine
       centimetres over the line of his head and feet. Both stay in his file unused) */
    let LIE_TAKE = 'Wake_Up_and_Look_Up', LIE_AT = 0.3, LIE_WIN = [0.1, 0.6, 6.0];
    const LIE_SINK = 0.0;                                   // (a tiled floor gives nothing: his lowest skin on it)
    /* (a probe's choice among his lying takes, each laid by the same measure: stage.dbg.fn.lieTake(name, at, win)) */
    function lieTake(name, at, win) { const P = cast.darren; if (!P || !P.acts[name]) return false;
      LIE_TAKE = name; LIE_AT = at; LIE_WIN = win; darrenLie(P); standAt(P, STATION.tug.darren); return P.lieRead; }
    /* (4 Dec 2026, photographed on the bench: Meshy's Lie_Side lays him about fifteen degrees head-down in its own frame, his
       head drooping off the bench's end and his hips in the air. The whole body is LEVELLED, never a bone bent: the turn
       that lays his head-to-hips line flat (P.lieQuat), on his model while he lies (lieTilt), measured with it on) */
    function darrenLie(P) {
      if (!P.acts[LIE_TAKE] || !P.lv[1] || !P.head || !P.hips) return;
      const keepW = Object.assign({}, P.w), keepT = {}; for (const k in P.acts) keepT[k] = P.acts[k].time;
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === LIE_TAKE ? 1 : 0);
      P.acts[LIE_TAKE].time = LIE_AT; P.mixer.update(0); P.model.position.set(0, 0, 0); P.model.quaternion.identity(); P.group.updateMatrixWorld(true);
      const v = new THREE.Vector3(), hd = new THREE.Vector3(), hp = new THREE.Vector3();
      P.head.getWorldPosition(hd); P.group.worldToLocal(hd); P.hips.getWorldPosition(hp); P.group.worldToLocal(hp);
      /* (4 Dec 2026, measured on the bench, R20: levelled by his head and hips BONES, Meshy's sleeping take tipped his feet
         down and the lowest of his skin (a heel) held his whole body some fifteen centimetres over the seat. He is laid by
         what TOUCHES: the lowest of his head's skin and the lowest of his lower legs', each found along his length, made
         level; then set down by the lowest of what rests (head, back, hips, legs), a centimetre into the cushion) */
      const ax = new THREE.Vector3(hd.x - hp.x, 0, hd.z - hp.z); if (ax.lengthSq() < 1e-6) ax.set(0, 0, -1); ax.normalize();
      const partOf = (nm) => /Head|Neck/.test(nm) ? 'head' : /Hand|Arm|Shoulder/.test(nm) ? 'arm' : /UpLeg/.test(nm) ? 'thigh' : /Leg|Foot|Toe/.test(nm) ? 'leg' : 'trunk';
      const pts = [];
      for (const q of P.lv[1]) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const roles = q.skeleton.bones.map(b => partOf(b.name));
        for (let i = 0; i < pos.count; i += 2) { let bi = 0, bw = -1; for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c); if (w > bw) { bw = w; bi = si.getComponent(i, c); } }
          q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v); pts.push([v.x, v.y, v.z, roles[bi] || 'trunk']); } }
      let H = null, L = null;
      for (const p of pts) { if (p[3] === 'head' && (!H || p[1] < H[1])) H = p; if (p[3] === 'leg' && (!L || p[1] < L[1])) L = p; }
      let q0 = new THREE.Quaternion();
      if (H && L) { const sH = (H[0] - hp.x) * ax.x + (H[2] - hp.z) * ax.z, sL = (L[0] - hp.x) * ax.x + (L[2] - hp.z) * ax.z;
        const ang = Math.atan2(H[1] - L[1], sH - sL), side = new THREE.Vector3(0, 1, 0).cross(ax).normalize();
        q0 = new THREE.Quaternion().setFromAxisAngle(side, ang); P.lieTilt = +(ang * 180 / Math.PI).toFixed(1); }
      P.lieQuat = q0;
      /* measured again with the levelling on: where his hips lie (brought onto his spot) and the lowest of what rests */
      P.model.quaternion.copy(P.lieQuat); P.group.updateMatrixWorld(true);
      P.head.getWorldPosition(hd); P.group.worldToLocal(hd); P.hips.getWorldPosition(hp); P.group.worldToLocal(hp);
      P.lieTurn = Math.PI - Math.atan2(hd.x - hp.x, hd.z - hp.z);
      P.off[LIE_TAKE] = [hp.x, hp.z];
      const ys = []; let low = Infinity;
      for (const q of P.lv[1]) { const pos = q.geometry.attributes.position; if (!pos) continue;
        for (let i = 0; i < pos.count; i += 2) { q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v); ys.push(v.y); if (v.y < low) low = v.y; } }
      if (ys.length > 100) { ys.sort((a, b) => a - b); P.offY[LIE_TAKE] = ys[Math.floor(ys.length * 0.004)] + LIE_SINK; }
      P.model.quaternion.identity();
      for (const k in P.acts) { P.acts[k].setEffectiveWeight(keepW[k] || 0); P.acts[k].time = keepT[k]; }
      P.mixer.update(0); personSettle(P);
      P.lieRead = { take: LIE_TAKE, turn: +P.lieTurn.toFixed(3), tilt: P.lieTilt, offY: P.offY[LIE_TAKE] != null ? +P.offY[LIE_TAKE].toFixed(3) : null,
                    head: H ? +H[1].toFixed(3) : null, leg: L ? +L[1].toFixed(3) : null, low: +low.toFixed(3) };
    }
    /* ================================================================ DARREN'S EYES ROLLED UP (the plan's 5, beat 1: "his
       eyes roll up (the whites)"): each of his two bodies' sheets swapped for its own copy with the irises painted out to
       his whites (people/eyes.py: p52darreneyes for the near body, p52darrenheyes for the full one, each in its own layout);
       loaded once, the first time it is asked for; given back at once (the original sheets are kept, never disposed) */
    const EYES = { tex: {}, orig: new Map(), want: false };
    function darrenEyes(on) {
      EYES.want = !!on;
      const P = cast.darren; if (!P || !P.ready) return;
      for (const [lv, key] of [[1, 'p52darreneyes'], [0, 'p52darrenheyes']]) {
        const skins = P.lv[lv]; if (!skins || !skins.length) continue;
        if (on && !EYES.tex[key] && have(key)) { EYES.tex[key] = 'loading';
          loadImageTexture(key, 'image/webp').then(tx => { if (!alive || !tx) return; tx.flipY = false; tx.colorSpace = THREE.SRGBColorSpace; tx.needsUpdate = true;
            madeTex.push(tx); EYES.tex[key] = tx; if (EYES.want) darrenEyes(true); }).catch(() => { EYES.tex[key] = null; }); }
        const tx = EYES.tex[key];
        for (const q of skins) for (const m of [].concat(q.material)) { if (!m) continue;
          if (!EYES.orig.has(m)) EYES.orig.set(m, m.map);
          const want = on && tx && tx !== 'loading' ? tx : EYES.orig.get(m);
          if (want && m.map !== want) { m.map = want; m.needsUpdate = true; } }
      }
    }

    /* (R48's debug, build 13: his bodies come from Meshy marked to be drawn from both sides, so where his arm presses into his
       side in the seated talk, the inside of his skin pushed out through it: a pale jagged patch under his left arm in ending
       B's close shot, there since build 12 at least (photographed; gone with his faces drawn from the front only, nothing
       opened behind it: a closed body has no inside to show). Every level of his body drawn from the front: read each frame
       (fxTick), as the full body is added only when a film first comes close to him (the copied people's fullOn) */
    function frontFaces(P) {
      if (!P || !P.ready || !P.lv) return;
      for (const L of P.lv) if (L) for (const q of L) for (const m of [].concat(q.material)) if (m && m.side !== THREE.FrontSide) { m.side = THREE.FrontSide; m.needsUpdate = true; }
    }

    /* his model levelled while he lies (and given back for every other take): called wherever Lie_Side is put on or off */
    function lieTilt(P, on) { if (!P || !P.model) return; if (on && P.lieQuat) P.model.quaternion.copy(P.lieQuat); else P.model.quaternion.identity(); }

    /* ================================================================ WHAT SPIRIT VISION SEES ON HIM (the plan's 5, beats 2 to
       4): the thing that holds him as a dark glow over his body (the Pee: a deep bruised violet, flickering, seen only in
       Spirit Vision: ctx.spiritAura, the fiftieth seam's own glow), and in the call Grandmaster Pho's GOLD laid over him as the
       dark lifts (gold is Pho's alone: v25.5). Each laid once on his body when it is ready, both drawn only where Spirit
       Vision reaches; auraOf(dark, gold) sets how much of each (0..1): play's phases and the call's clock call it */
    const AURA = { dark: null, gold: null, want: [1, 0] };
    const PEE_VIOLET = 0x6a2fb0, PHO_GOLD = 0xffd27a;
    whenReady(cast.darren, (P) => {
      if (!ctx.spiritAura) return;
      AURA.dark = ctx.spiritAura(P.model, { color: PEE_VIOLET, fill: 0.1, rim: 1.6, power: 2.2, flicker: 0.22, xray: 0.25 });
      AURA.gold = ctx.spiritAura(P.model, { color: PHO_GOLD, fill: 0.08, rim: 1.7, power: 1.9, flicker: 0.08, xray: 0.35 });
      auraOf(AURA.want[0], AURA.want[1]); });
    function auraOf(dark, gold) {
      AURA.want = [dark, gold];
      if (AURA.dark) { AURA.dark.set('uAlpha', dark); AURA.dark.set('uFill', 0.1 * dark); }
      if (AURA.gold) { AURA.gold.set('uAlpha', gold); AURA.gold.set('uFill', 0.08 * gold); }
    }

    /* ================================================================ THE WORLD'S PHASES (the hooks: c_play.js book() and
       applyPhase() call worldPhase, d_play.js's frame calls worldFrame, its reset worldReset). Grandmaster Pho is always in
       his room in Thailand (only the call's shots see it); Darren is at his station of the phase */
    let worldAt = null;
    function standAt(P, st) {
      if (!P) return;
      if (!st || (P.standOnly && (st.sit || st.lie))) { P.hidden = true; P.group.visible = false; return; }
      P.hidden = false;
      /* (Darren seated: his group on the floor, the seat his takes' own (seatDown); lying: on the bench's top, turned so his
         head lies at its -z end, in Lie_Side) */
      if (P === cast.darren && st.sit) { put(P, st.x, st.z, st.ry, 0); hold(P, DARREN_REST, REST_WIN[0], REST_WIN[1], 0.4, REST_WIN[2]); lieTilt(P, false); }
      else if (P === cast.darren && st.lie) { put(P, st.x, st.z, P.lieTurn != null ? P.lieTurn : st.ry, st.y != null ? st.y : BENCH.seat); hold(P, LIE_TAKE, LIE_WIN[0], LIE_WIN[1], 0, LIE_WIN[2]); lieTilt(P, true); }
      else put(P, st.x, st.z, st.ry, st.y != null ? st.y : (P.home && P.home.y) || 0);
      if (P.ready) P.group.visible = true;
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.safe; worldAt = p;
      standAt(cast.pho, Object.assign({ y: CUSHION_TOP }, STATION.thai.pho));
      standAt(cast.darren, st.darren || null);
      if (place && st.at) { yaw.position.set(st.at.x, EYE, st.at.z); yaw.rotation.y = st.at.ry; pitch.rotation.x = -0.12; }
    }
    function worldFrame(wdt, st) {
      flickTick(st === 'play' ? wdt : 99);                    // (build 13: the light over the counter flickering, play only)
      peopleTick(wdt, st !== 'cine');
      if (st !== 'cine') { peopleLevels(); lodTick(); }
    }
    function worldReset() { worldAt = null; worldPhase('safe', false); }
    /* ready only once every model is unpacked and every body that has landed is set up: all of it under the curtain
       (episode 4 chapter 4's R51; v14.15) */
    function worldReady() { return parsePend === 0 && people.every(P => P.ready || !have(P.key)); }
