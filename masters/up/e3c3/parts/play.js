    /* ------------------------------------------------------ the chapter clock */
    const PHASES = ['browse', 'owner', 'gift', 'wear', 'join', 'chant', 'trance',
                    'arrive', 'wait', 'called', 'decide'];
    let phase = 'browse';
    let booted = false, preplaced = false;
    const dayClock = { t: 0 };
    let lastWall = 0;
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();

    const speak = { until: 0, pending: null };
    function speakReset() { speak.until = 0; speak.pending = null; }
    /* A LINE IS A BEAT, HEARD OR NOT: a muted game (soundOff) speaks it
       silently on its own length, and a line whose bytes have not landed is
       held for a moment (v8.0) and then spoken silently too — the people's
       moves and the story are chained on a line's START, so a line that is
       dropped must never stop the chapter */
    function sayLine(name, vol = 1, onStart, pan) {
      if (dayClock.t < speak.until) return false;
      const start = () => { speak.until = dayClock.t + (SECS[name] || 2.5) + 0.25; heard.add(name); if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if ((soundOff && soundOff()) || !worldSfx) { start(); return true; }
      if (worldSfx(name, vol, 1, pan)) { start(); return true; }
      speak.pending = { name, vol, start, pan, give: dayClock.t + 1.6 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (dayClock.t > q.give || (soundOff && soundOff())) { speak.pending = null; q.start(); return; }
      if (worldSfx(q.name, q.vol, 1, q.pan)) { speak.pending = null; q.start(); }
      else speak.until = dayClock.t + 0.2;
    }
    /* one voice at a time, in order, never dropped (the v9.5 count-off's
       queue): a held line holds the queue rather than losing its words */
    const lineQ = [];
    function queueLine(name, onStart, vol = 1, pan = 0) { lineQ.push({ name, onStart, vol, pan }); }
    function queueGap(secs) { lineQ.push({ gap: secs }); }
    function runQueue() {
      if (!lineQ.length || speak.pending || dayClock.t < speak.until) return;
      const q = lineQ.shift();
      if (q.gap) { speak.until = dayClock.t + q.gap; return; }
      sayLine(q.name, q.vol, q.onStart, q.pan);
    }
    function panAt(x, z) {
      const dx = x - yaw.position.x, dz = z - yaw.position.z;
      const a = Math.atan2(dx, -dz) + yaw.rotation.y;
      return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75);
    }

    /* the play-time voices and sounds, decoded ahead (the seventeenth seam,
       v8.0: a line asked for before its bytes have decoded plays nothing) */
    if (warmSounds) warmSounds(['ow3hello', 'z3look1', 'z3look2', 'z3look3', 'z3look4', 'ow3call', 'ow3gift1', 'ow3gift2',
                                'ow3masters', 'z3masters',                                  // v21.11: the gallery's introduction
                                'z3lersi', 'z3shelf',                                       // v22.5: the lersi masks; the shelves of images
                                'z3thanks', 'ow3good', 'mk3chant', 'z3shift1', 'z3shift2', 'z3night',
                                'candlelit3', 'torchclick', 'matkneel3', 'e3bell', 'presencein',
                                // the shrine's (play B): its lines and the sounds play makes there
                                'z3shrine', 'as3sit', 'dv3wife', 'md3read1', 'md3drink', 'dv3father', 'md3read2', 'md3done',
                                'as3next', 'z3walk', 'md3ghost', 'wf3thanks', 'md3fu', 'fa3thanks', 'z3what', 'incenselit3', 'urnsand', 'stoolscrape', 'taobell',
                                'step1', 'step2', 'step3', 'step4',
                                'busnight', 'busaway', 'busdoorshut',                       // v21.17: the lorong's buses
                                // the endings' helpers fire these (the engine reads a SCENE's own source for its cues, v14.16)
                                'z3next', 'e3close3',
                                /* and the two films from play (ST-5): the engine warms their cues at play's entry, and a
                                   pack that landed after the curtain gave up waiting had nobody to decode them — a name
                                   asked for HERE is decoded whenever the bytes land */
                                'ow3eh', 'rushgrab', 'sm3hold', 'sm3cannot', 'crowdgasp', 'st3uncle', 'phonerec', 'cu3sadhu',
                                'stoolfall', 'timelapse', 'st3trance', 'kneethud', 'z3breath', 'ow3know', 'z3knew', 'cu3unclean',
                                'ow3medium', 'ow3let', 'hanumanroar', 'goldsting', 'drumroll3', 'drum3', 'gong3', 'md3chant',
                                'swordswish', 'as3back',
                                // v21.8: the roar's lunge — the medium's gasp, the rush, the hit, the crash, the swell
                                'md3gasp', 'hanulunge', 'hanuhit', 'hanucrash', 'goldswell',
                                // v21.10: the masters' gallery (played by the engine's window, by these names)
                                'galopen', 'galflip', 'galread', 'galdone', 'galclose', 'galbed',
                                // v21.12: the Hanuman's appearance and its glow (the roar film from play, ST-5's reason)
                                'hanuappear', 'hanuhold',
                                // v21.30: his line as the lens circles it
                                'z3roar',
                                // v21.13: the places' own noises (the beds are the engine's; these one-shots are played by name)
                                'mshutter', 'trolley', 'phonering', 'cashdraw', 'bagrustle', 'childpass', 'slipperspass',
                                'gecko', 'motorbike', 'carpass', 'dogfar', 'kopiclatter', 'tvfar', 'windchime', 'catfar']);

    /* ------------------------------------------------------------ the phases */
    const inShrine = (x) => x < -100;
    const W = DATA.words;
    function setPhase(p, opts) {
      phase = p;
      if (kit) kit.setPhase(p);
      objectiveFor(p, opts);
    }
    function objectiveFor(p, opts) {
      if (!kit) return;
      /* 'join' with the LP Tim not on him (a Continue saved after he took it
         off) asks for it again first, so a resume plays one order, not two */
      const joinNow = p === 'join' && wornNow();
      const obj = { browse: W.objBrowse.replace('{n}', String(looked.size)), owner: W.objOwner, wear: W.objWear, join: joinNow ? W.objJoin : W.objWear,
                    chant: W.objChant, arrive: W.objIncense, wait: W.objWait, watch: W.objWatch }[p];
      kit.objective(shrDark ? null : (obj || null), opts);
      /* the mat's own "!" floats over its glow (e3c2's v19.4); the owner is a
         hotspot with his own mark — one marker for one thing (v19.2); at the
         shrine the joss sticks and then his stool are marked the same way */
      kit.waypoint(null);                         // (and no waypoint on the mat besides: two markers for one mat, neither on it — VP-5)
    }
    /* the receipt is the note (v7.3): a beat that banks is paid once, whatever
       a Continue replays */
    function bank(note, s = 0, a = 0) {
      if (!kit || !note) return;
      const got = kit.getConduct ? kit.getConduct().notes : [];
      if (got.includes(note)) return;
      kit.conduct({ note, s, a });
    }

    /* ================================================ PLAY A · THE SHOP
       browse → owner → gift → wear → join → chant → trance (the plan's §2.2).
       Every beat on the chapter clock (wall time, v7.1); whether the LP Tim is
       worn is read off the bag every frame (v11.6 / v14.7), so a Continue, a
       bag opened at the wrong moment or an amulet taken off again all land on
       the right order. */
    const wallNow = () => performance.now() / 1000;
    const looked = new Set();
    let called = false, gifted = false, wornDone = false, seated = null, turning = null, facing = null,
        bowing = null, chant = null, trance = null, celebrate = null,
        flamesOn = false, radioOn = true, curTgt = 0, browseT0 = -1;   // (v21.8: the radio plays from the start)
    const wornNow = () => !!kit && kit.equipped('timkp');
    const BUDDHA_FACE = ROW_FACE;                       // v21.8: the Buddha at the middle of Chad's statue row
    const faceBuddha = (p = MAT) => Math.atan2(-(BUDDHA_FACE.x - p.x), -(BUDDHA_FACE.z - p.z));

    /* 1 · BROWSING — four things to look at, each a line of his (v22.5: six, below).
       v21.9 (Chad: "the user either has to tap it, click it, or press E on
       each objective in order to complete it and move to the next"): each of
       the four is PRESSED (the hotspots below), the order counts them — 1/4,
       2/4, 3/4, each a beat — and the owner calls him over on the fourth.
       Nothing moves on by itself any more: v21.0 had him call after two, or
       when the player walked up to the counter, or after 45 s of wandering,
       and each of those finished the browse with markers still on screen,
       never pressed. The count rides the phase string (`browse:wall,tim`), so
       a Continue lands on the same count (e2c2's `ask:`, v7.3's law).
       v22.5 (Chad: "add another objective at the row of lersi masks" and "also
       add another objective at the shelf of buchas"): SIX — the lersi masks
       hung higher than the Buddhas on the altar, and the shelf where Buddhas
       stand on every row among monks, hermits and deities; one line of his
       each, in Chad's words. Nothing else moved: the owner still calls only
       when EVERY look in LOOKS is spent (LOOK_N is their count), the masters
       still count only when the gallery has been read through (galleryOpen),
       and every look holds the browse until its line is over (browseHeld). */
    const LOOKS = {
      wall:    { line: 'z3look1' },
      tim:     { line: 'z3look2' },
      altar:   { line: 'z3look3' },
      masters: { line: 'z3look4' },
      lersi:   { line: 'z3lersi' },                     // v22.5
      shelf:   { line: 'z3shelf' }                      // v22.5
    };
    const LOOK_N = Object.keys(LOOKS).length;
    /* (v21.10: and the gallery's pages read so far, as `g.<id>` — a Continue opens it where he left off) */
    const browseMark = () => {
      if (!kit) return;
      const tags = [...looked, ...[...galSeen].map(id => 'g.' + id)];
      kit.setPhase(tags.length ? 'browse:' + tags.join(',') : 'browse');
    };
    function lookAt(k) {
      if (phase !== 'browse') return false;
      if (looked.has(k)) return false;
      looked.add(k);
      holdTill = Infinity;                               // v21.21: held from the press until its line is over (holdFor)
      queueLine(LOOKS[k].line, holdFor(LOOKS[k].line));
      browseMark();
      if (looked.size >= LOOK_N) ownerCalls();          // the last (v22.5: the sixth): the owner's call is queued behind its line
      else objectiveFor('browse');
      return true;
    }
    function ownerCalls() {
      if (called || phase !== 'browse') return;
      called = true;
      /* v21.21 (Chad: "don't allow the player to tap on the next objective yet until the voiceline and everything is
         totally completed. Only after full completion, then proceed to play the next owner voiceline and then allow
         the player to proceed with the next objective"): the browse is done — OBJECTIVE COMPLETE, and the box empties
         — but the owner calls only once the last look's line (v22.5: the sixth's) has been said in full (he is queued behind it), and
         his order and his mark come only once he has finished. Until then nothing in the shop can be pressed: v21.9
         put the order up on the fourth press, so the owner could be pressed while the lines still waited, and the
         gift's start dropped them (giftBegin empties the queue) */
      if (kit) kit.objective(null);
      queueGap(0.4);
      queueLine('ow3call', () => {
        owner.look = 1;
        talk(owner, SECS.ow3call);
        after(SECS.ow3call + 0.25, () => { if (phase === 'browse' && called) setPhase('owner'); });
      }, 1, panAt(OWN.x, OWN.z));
    }

    /* v21.10 · THE MASTERS' GALLERY (Chad: "when the player interacts with the
       row of portraits by clicking or E on it, it will open a new window frame
       like a gallery mode ... The player must go through this entire experience
       as part of the objective, before the player can proceed to other
       objectives"). The row opens the engine's gallery (kit.gallery, the
       twenty-ninth seam) on the first page not yet read; the masters count as
       looked at — and so the browse can end and the owner call — ONLY when it
       closes with every page read. Closed early, the row stays marked and opens
       again on the first unread page; what was read rides the phase string
       (`browse:wall,g.thuad,g.tim`), so a Continue opens it where he left off.
       The words are the sheet's (`words`: galLabel, mThuadName ...); the
       photographs are the wall's own, unaltered (v21.8). The order is Chad's. */
    const GAL = [
      /* (v21.23: `ar` is each photograph's own width over height, so the frame opens at its shape before the bytes land;
         `thumb` is where the face is, for the round thumbnail — Luang Pu Phiboon's photograph is full length and his
         face sits in its top sixth, where the rule for the others found his robe) */
      { id: 'thuad',   k: 'Thuad',   images: [{ key: 'mstr_lpthuad', mime: 'image/png', own: true, ar: 320 / 418 }] },
      { id: 'tim',     k: 'Tim',     images: [{ key: 'mstr_lptimpray', mime: 'image/jpeg', ar: 250 / 333 },
                                              { key: 'mstr_lptimbench', mime: 'image/jpeg', ar: 450 / 600 }] },
      { id: 'toh',     k: 'Toh',     images: [{ key: 'mstr_somdejtoh', mime: 'image/png', own: true, ar: 320 / 418 }] },
      { id: 'mun',     k: 'Mun',     images: [{ key: 'mstr_achanmun', mime: 'image/png', own: true, ar: 320 / 418 }] },
      { id: 'phiboon', k: 'Phiboon', images: [{ key: 'mstr_lpphiboon', mime: 'image/jpeg', ar: 318 / 500, thumb: [0.53, 0.135, 0.44] }] }
    ];
    const GAL_SOUNDS = { open: ['galopen', 0.8], flip: ['galflip', 0.7], read: ['galread', 0.45],
                         done: ['galdone', 0.85], close: ['galclose', 0.6] };
    const galSeen = new Set();
    let galUp = false, galIntro = false;          // (galIntro: false · 'speaking' while the owner introduces it · 'done')
    /* v21.21 · ONE THING AT A TIME (Chad: "The purpose of this change is to prevent skipping voicelines or having it
       clash or queue wrongly"): from the press of a look until its line has been said in full — and while the owner
       introduces the masters, and while he answers — nothing else in the browse is offered: no mark, no badge, no
       press. So no line of the browse is ever queued behind another, cut off, or talked over. */
    let holdTill = 0;                             // the chapter clock until which the browse holds every press
    const browseHeld = () => dayClock.t < holdTill || galIntro === 'speaking';
    const holdFor = (name) => () => { holdTill = dayClock.t + (SECS[name] || 2.5) + 0.25; };
    const galW = (k, f) => W['m' + k + f] || '';
    function galleryPages() {
      return GAL.map(g => ({
        id: g.id, name: galW(g.k, 'Name'), aka: galW(g.k, 'Aka'), plaque: galW(g.k, 'Thai'),
        lived: galW(g.k, 'Lived'), era: galW(g.k, 'Era'), temple: galW(g.k, 'Temple'),
        known: [1, 2, 3].map(n => galW(g.k, 'Known' + n)).filter(Boolean),
        /* v21.22: first why he is legendary (Chad: "they are all legendary in their own rights and the description
           should explain that too"), then his life, then what devotees believe ("note them as popular belief") */
        story: [...['Significance', 'Story1', 'Story2', 'Story3'].map(f => galW(g.k, f)),
                /* (v21.23: and what devotees believe set apart by a small gold rule — the page turns from his life to the
                   telling of it) */
                galW(g.k, 'Story4') && { text: galW(g.k, 'Story4'), rule: true }].filter(Boolean),
        images: g.images
      }));
    }
    /* v21.11 · THE OWNER INTRODUCES IT, AND HE ANSWERS (Chad: "when the player clicks or interact with the row of
       monk portraits, have the store owner say something first before the gallery window frame opens ... The player
       should also say a voiceline in response, as the gallery window frame opens"). The first press of a run: the
       owner, turned to him on his talking take — "Ahh... the great masters of the old days. You want to hear their
       stories? Come, I tell you about them." — and as his line ends the window opens on the player's answer, "Yes,
       please, Uncle. I know their faces from the amulets... but not their stories." Once a run: a reopen after
       closing early goes straight in, and so does a Continue that has read some pages already. A press while he is
       still speaking does nothing. */
    function galleryBegin() {
      if (phase !== 'browse' || looked.has('masters') || galUp || galIntro === 'speaking' || !kit || !kit.gallery) return false;
      if (!galIntro && !galSeen.size) {
        galIntro = 'speaking';
        queueLine('ow3masters', () => {
          talk(owner, SECS.ow3masters);
          after(SECS.ow3masters + 0.3, () => {                       // (past the line's own booking: speak.until)
            if (galIntro !== 'speaking') return;                     // (a reset in between)
            galIntro = 'done';                                       // (refused — another window up — the next press opens it)
            galleryOpen(true);
          });
        }, 1, panAt(OWN.x, OWN.z));
        return true;
      }
      return galleryOpen(false);
    }
    function galleryOpen(reply) {
      if (phase !== 'browse' || looked.has('masters') || galUp || !kit || !kit.gallery) return false;
      /* (v21.23: and each page is told to the chapter the moment it counts as read — the reading rides the phase string,
         and the engine saves the run with it, so a phone that drops the tab mid-gallery keeps what was read) */
      const answer = kit.gallery({ pages: galleryPages(), label: W.galLabel, seen: [...galSeen], sounds: GAL_SOUNDS,
                                   onRead: id => { galSeen.add(id); browseMark(); } });
      if (!kit.galleryOpen()) return false;              // refused (another window up, or not in play)
      /* his answer as the window opens (v21.11) — v21.23: a breath after it, 0.6 s, on the wall clock (the chapter's own
         stands still under the window). Said in the same instant, his voice ducked the window's opening bell to 40 %
         (every sound dips under a voice) and it rang half-heard. Never once the window has gone; and booked 0.6 s
         later than said, so the close's re-basing (by the time the window was up) still ends his line where it ends.
         v21.24: a line still booked as the window opens is waited out on the wall clock instead of refusing him for
         good — the clock that booked it stands still under the window, so sayLine would refuse until the close */
      const booked = Math.max(0, speak.until - dayClock.t);
      if (reply) setTimeout(() => {
        if (!galUp || !kit.galleryOpen()) return;
        if (booked > 0) speak.until = Math.min(speak.until, dayClock.t);   // (said out by now, on the wall clock)
        sayLine('z3masters', 1, () => { holdFor('z3masters')(); speak.until += 0.6; holdTill += 0.6; });
      }, Math.max(600, booked * 1000 + 300));
      galUp = true;
      const opened = wallNow();
      answer.then(r => {
        galUp = false;
        if (!r) return;                                  // torn down under it (a Retry): reset() clears the reading
        /* v21.21: the chapter's clock stands still under the window and the voices do not — his answer, booked on the
           clock as the window opened, was still "being said" for its whole length after the window closed, so his
           line about the masters waited for a voice that had long finished. The bookings come forward by the time
           the window was up, and an answer that never started is dropped: it belongs to the window's opening */
        const away = Math.max(0, wallNow() - opened);
        if (speak.pending && speak.pending.name === 'z3masters') speak.pending = null;
        speak.until = Math.max(dayClock.t, speak.until - away);
        holdTill = Math.max(dayClock.t, holdTill - away);
        for (const id of r.seen) galSeen.add(id);
        if (r.seenAll && phase === 'browse') lookAt('masters');
        else browseMark();
      });
      return true;
    }

    /* 2 · THE GIFT — at his counter the owner lifts the acrylic lid off the
       LP Tim's own case, says why today, and holds it out; the ITEM UNLOCKED
       splash shows it turning (Chad: "The player still gets to browse the
       amulet shop in play, get the lp tim amulet") */
    function giftBegin() {
      if (phase !== 'owner') return false;
      setPhase('gift');
      /* he is at the counter now: a look's line or the owner's call still
         waiting in the queue is dropped (the one already playing finishes),
         so the owner speaks the moment he can — not after thirteen seconds of
         lines about the shop the player has already left behind */
      lineQ.length = 0;
      if (kit) kit.root(true);
      faceTo({ x: OWN.x, y: 1.32, z: OWN.z }, 0.8);
      owner.look = 1;
      celebratePrep();                                   // the staff man readies the altar meanwhile
      queueGap(0.2);
      queueLine('ow3gift1', () => {
        talk(owner, SECS.ow3gift1);
        after(SECS.ow3gift1 + 0.3, () => {
          queueLine('ow3gift2', () => {
            talk(owner, SECS.ow3gift2);
            after(0.7, takeTim);
            after(SECS.ow3gift2 + 0.35, giveTim);
          }, 1, panAt(OWN.x, OWN.z));
        });
      }, 1, panAt(OWN.x, OWN.z));
      return true;
    }
    /* (v21.8: off its open stand — no lid to lift, no glass to sound; the splash that follows has its own sting) */
    function takeTim() { lpAmulet.visible = false; lpHalo.visible = false; }
    /* SR-5: what the AMULET box held before the gift (the Phiboon, worn since episode 1), so a replay that takes the
       LP Tim back gives the neck back what it had — a replay used to leave the Phiboon it displaced in the bag */
    let neckWas = null;
    function takeTimBack() {
      if (!kit || !kit.has('timkp')) return;
      kit.take('timkp');
      if (neckWas && kit.has(neckWas) && !kit.equipped(neckWas)) kit.equip(neckWas);
    }
    function giveTim() {
      if (gifted) return;
      gifted = true;
      if (kit && kit.equipped && !kit.equipped('timkp')) neckWas = kit.equipped('amulet') ? 'amulet' : null;
      if (lpAmulet.visible) takeTim();            // (it may already be in his hand)
      if (kit && !kit.has('timkp')) kit.give('timkp');
      const ok = kit && kit.unlock && kit.unlock('timkp', { onClose: afterUnlock });
      if (!ok) afterUnlock();
    }
    function afterUnlock() {
      if (phase !== 'gift') return;
      if (kit) kit.root(false);
      setPhase('wear');
    }

    /* 3 · WEARING IT — the order stands until the bag says it is on his
       chest; taking it off again asks again, with no COMPLETE (v8.7) */
    function wearTick() {
      if (phase === 'wear' && wornNow()) {
        bank(W.noteTim, 0, 2);
        setPhase('join');
        if (!wornDone) {
          wornDone = true;
          queueGap(0.6);
          queueLine('z3thanks');
          queueGap(0.3);
          queueLine('ow3good', () => { talk(owner, SECS.ow3good); celebrateBegin(); }, 1, panAt(OWN.x, OWN.z));
        }
        return;
      }
      if (phase === 'join' && !seated) {
        const want = wornNow() ? W.objJoin : W.objWear;
        if (kit && kit.objective && objWas !== want) {
          /* taken off again: it asks again with no COMPLETE (going back is not
             done, v8.7) and the bag pulses with it; put back on, that IS done
             and is congratulated (ch3's amulet, e2c3's torch — the v21.1 review) */
          const back = want === W.objWear;
          if (back && kit.urge) kit.urge('timkp');
          kit.objective(want, back || objWas === null ? { complete: false } : undefined);
          objWas = want;
          kit.waypoint(wornNow() ? { x: MAT.x, y: 0.9, z: MAT.z } : null);
        }
      }
    }
    let objWas = null;

    /* 4 · THE CELEBRATION — the candles are lit and the radio goes quiet; the
       owner comes round his counter to his stool; the free mat glows. Laid out
       on the people's own paths (wall time, the walk take at the rate the
       ground asks for).
       v21.8: a monk leads the chant now, sitting on his cushion before the
       altar's step, and nobody walks between him and the altar. So the candles
       are lit FROM THE SIDES — the staff man the left one while the owner gives
       the gift, going back round the auntie to stand behind the mats; the
       owner the right one, on his way to his stool once the LP Tim is on the
       boy's chest, turning the radio OFF as he passes it (it has played Thai
       music while he browsed: nobody chants over the radio). */
    const OWN_SIT = { x: 1.72, z: -5.7 + ROWS_BACK };     // (v21.8: his stool comes back with the rows — the monk sits alone in front)
    OWN_SIT.ry = Math.atan2(BUDDHA_FACE.x - OWN_SIT.x, BUDDHA_FACE.z - OWN_SIT.z);
    const STAFF_AT = { x: -0.25, z: -3.55 + ROWS_BACK };   // behind the mats, where staff stand while customers kneel
    const RADIO_AT = { x: 1.95, z: -6.12 };             // before the radio's table, facing it (v21.8)
    /* where each candle is lit from: beside the cabinet's front corner, 0.8 m off the monk's knee, never in front of him */
    const CANDLE_AT = [{ x: -1.27, z: -5.98 }, { x: 1.27, z: -5.98 }];
    const toFlame = (i) => Math.atan2(flames[i].position.x - CANDLE_AT[i].x, flames[i].position.z - CANDLE_AT[i].z);
    /* the staff man readies the altar while the owner gives the gift (so it
       is done before anyone kneels — the first photographs had him walking
       across the front of the kneelers): round his counter's end and behind
       the auntie to the left candle, then back the same way, behind her stool
       and clear of his counter's corner, to stand behind the mats */
    function celebratePrep() {
      if (celebrate) return;
      celebrate = { ready: false, ownerSat: false, staffDone: false };
      walkTo(staff, [{ x: -3.85, z: -4.45 }, { x: -2.95, z: -5.5 }, CANDLE_AT[0]], {
        v: 1.05, face: toFlame(0),
        then: () => after(0.9, () => { lightFlame(0);
          walkTo(staff, [{ x: -2.95, z: -5.5 }, { x: -3.3, z: -4.55 }, { x: -2.55, z: -4.35 }, { x: -2.45, z: -3.3 }, STAFF_AT], { v: 1.0,
            face: Math.atan2(BUDDHA_FACE.x - STAFF_AT.x, BUDDHA_FACE.z - STAFF_AT.z),
            then: () => { celebrate.staffDone = true; staff.look = 0; } }); })
      });
    }
    /* the owner, once it is on his chest: round his counter's end (behind the youth's stool) to the radio, which he
       turns off; the right candle, which he lights; and back to his stool */
    function celebrateBegin() {
      if (!celebrate) celebratePrep();
      /* (to where he stands to sit, turned to his seat, and only then down: the walk ended 0.46 m off and 31° round,
         and he popped onto his stool in one frame — GF-3, FK over his takes) */
      after(0.8, () => walkTo(owner, [{ x: 3.98, z: -4.3 }, { x: 2.95, z: -5.5 }, RADIO_AT], {
        v: 0.85, face: Math.PI,
        then: () => after(0.7, () => { radioSwitch(false);
          walkTo(owner, [CANDLE_AT[1]], { v: 0.8, face: toFlame(1),
            then: () => after(0.9, () => { lightFlame(1);
              walkTo(owner, [{ x: OWN_SIT.x, z: OWN_SIT.z }], { v: 0.8, face: OWN_SIT.ry,
                then: () => after(0.9, () => { if (owner.turnTo === null || owner.turnTo === undefined || Math.abs(owner.group.rotation.y - OWN_SIT.ry) < 0.2) sitOwner(false); else after(0.4, () => sitOwner(false)); }) }); }) }); })
      }));
    }
    function lightFlame(i) {
      flamesOn = true; flames[i].visible = true;
      if (worldSfx) worldSfx('candlelit3', 0.55, 1, panAt(flames[i].position.x, ALTAR.z));
    }
    function radioSwitch(on) {
      if (radioOn === on) return;
      radioOn = on; radioLed.visible = on;
      if (worldSfx) worldSfx('torchclick', 0.45, 0.8, panAt(RADIO_AT.x, ALTAR.z));   // (its switch either way: v21.8 turns it OFF)
    }
    function sitOwner(instant) {
      const r = owner;
      r.path = null; r.turnTo = null;
      r.group.position.set(OWN_SIT.x, 0, OWN_SIT.z);
      r.group.rotation.y = OWN_SIT.ry;
      r.sitting = true; r.idle = SIT_W; r.look = 0;
      if (r.acts && r.acts[SIT_W]) r.play(SIT_W, 1, instant ? 0 : 0.7);
      r.yTo = -(r.seatDrop || 0);
      if (instant && r.model && r.baseY !== undefined) { r.yOff = r.yTo; r.model.position.y = r.baseY + r.yOff; }
      if (ownerStool) ownerStool.visible = true;
      if (celebrate) celebrate.ownerSat = true;
    }
    /* a resume past the celebration: everyone where the chant finds them */
    function snapCelebration() {
      celebrate = { ready: true, ownerSat: true, staffDone: true };
      staff.path = null; staff.group.position.set(STAFF_AT.x, 0, STAFF_AT.z);
      staff.group.rotation.y = Math.atan2(BUDDHA_FACE.x - STAFF_AT.x, BUDDHA_FACE.z - STAFF_AT.z); staff.look = 0;
      if (staff.acts && staff.idle) staff.play(staff.idle, 1, 0);
      sitOwner(true);
      flames.forEach(f => { f.visible = true; }); flamesOn = true;
      radioOn = false; radioLed.visible = false;          // (v21.8: off for the monk's chant — set, not switched, so a resume clicks nothing)
    }

    /* 5 · THE MAT — step into the glow (or press) and he kneels, hands
       together, facing the Buddha (e3c2's kneel, glide and turn) */
    function kneel() {
      if (phase !== 'join' || seated || !wornNow()) return;
      seated = 'mat';
      if (kit) kit.root(true);
      if (worldSfx) worldSfx('matkneel3', 0.8);
      turnTo(faceBuddha(), 1.0, { y: 0.98, span: 1.35, lo: -0.75, hi: 0.55, pos: MAT, pitch: 0.18 }, () => {
        if (kit && kit.pray) kit.pray(true, { secs: 1.2, y: -0.33 });
      });
      setPhase('chant');
      chant = { t0: -1 };
    }
    function turnTo(to, secs, o, done) {
      turning = { t: 0, from: yaw.rotation.y, to, secs, y: o.y, span: o.span, lo: o.lo, hi: o.hi, done,
                  pos: o.pos || null, p0: { x: yaw.position.x, z: yaw.position.z }, pitch: o.pitch, pt0: pitch.rotation.x };
    }
    function turnTick(wdt) {
      if (!turning) return;
      const T2 = turning;
      T2.t += wdt / T2.secs;
      const k = smooth(Math.min(1, T2.t));
      let d = T2.to - T2.from; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      yaw.rotation.y = T2.from + d * k;
      if (T2.pos) { yaw.position.x = T2.p0.x + (T2.pos.x - T2.p0.x) * k; yaw.position.z = T2.p0.z + (T2.pos.z - T2.p0.z) * k; }
      if (T2.pitch != null) pitch.rotation.x = T2.pt0 + (T2.pitch - T2.pt0) * k;
      if (kit) kit.pose('lying', { y: T2.y, yaw: yaw.rotation.y, span: 0.02, pitchLo: Math.min(T2.lo, pitch.rotation.x - 0.01), pitchHi: Math.max(T2.hi, pitch.rotation.x + 0.01), secs: 0.9 });
      if (T2.t >= 1) {
        turning = null;
        if (kit) kit.pose('lying', { y: T2.y, yaw: T2.to, span: T2.span, pitchLo: T2.lo, pitchHi: T2.hi, secs: 0.05 });
        if (T2.done) T2.done();
      }
    }
    /* a standing look turned onto something (the owner at the gift) */
    function faceTo(p, secs) {
      camera.getWorldPosition(_cp);
      const toY = Math.atan2(-(p.x - yaw.position.x), -(p.z - yaw.position.z));
      const toP = Math.atan2(p.y - _cp.y, Math.hypot(p.x - yaw.position.x, p.z - yaw.position.z));
      facing = { t: 0, secs, y0: yaw.rotation.y, p0: pitch.rotation.x, y1: toY, p1: toP };
    }
    function faceTick(wdt) {
      if (!facing) return;
      const F = facing; F.t += wdt / F.secs;
      const k = smooth(Math.min(1, F.t));
      let d = F.y1 - F.y0; d = Math.atan2(Math.sin(d), Math.cos(d));
      yaw.rotation.y = F.y0 + d * k;
      pitch.rotation.x = F.p0 + (F.p1 - F.p0) * k;
      if (F.t >= 1) facing = null;
    }

    /* 6 · THE CHANT — once the owner has turned the radio off and sat: the
       shop's small bell, the krap (three bows — the monk, the room and he
       together), and then THE MONK LEADS (v21.8, Chad: "When the chanting
       begins, instead of saying the usual 'namo tassa', i want it to say:
       Imina Sakarena Buddham Pujaymi, Imina Sakarena Dhammam Pujaymi, Imina
       Sakarena Sangham Pujaymi, Araham samma-sambuddho bhagava, Buddham
       bhagavantam abhivademi ... Just as these lines finish, the player's
       trance and voiceline of 'no, not here' should start accordingly. Then
       the minigame"). Everyone bows once with him on "abhivademi" — I bow to
       the Blessed One — and on the frame his last word ends the melody nobody
       else hears comes up, the hands start to part on their own, and "No...
       not here." follows a quarter of a second after it. */
    const CHANT_BOW = 28.2;                               // mk3chant: "apiwaa-tay-mee" is its last 1.9 s (28.4-30.3, measured): the bow goes down into it
    /* v21.30 · the five lines' captions, each up while its line is chanted — timed on the take's own phrases (its
       silences measured at 6.64–7.89, 13.91–15.31, 21.14–22.48 and 25.65–26.73 of its 30.37 s), and counted from the
       moment the voice starts, on wall time, so a menu opened over the chant cannot put them out of step with it */
    const CHANT_CAPS = [[0.05, 7.5], [7.75, 14.95], [15.15, 22.1], [22.3, 26.4], [26.55, 30.6]];
    function chantTick() {
      if (phase !== 'chant' || !chant || turning) return;
      if (chant.t0 < 0) {
        if (!celebrate || !celebrate.ownerSat || radioOn) return;
        chant.t0 = dayClock.t;
        after(0.6, () => { if (worldSfx) worldSfx('e3bell', 0.45, 1, panAt(0, ALTAR.z)); });
        after(1.1, () => { bowing = { t0: dayClock.t, applied: 0 }; });
        after(8.4, () => queueLine('mk3chant', () => {
          monk.chantT0 = dayClock.t; owner.nod = SECS.mk3chant;
          if (kit && kit.captions) kit.captions(CHANT_CAPS.map(([at, end], i) => ({ at, end, text: W['chant' + (i + 1)], sub: W['chant' + (i + 1) + 'en'] })));
          after(CHANT_BOW, () => { if (phase === 'chant') bowing = { t0: dayClock.t, applied: 0, once: true }; });
          after(SECS.mk3chant + 0.05, tranceStirs);       // his last word
          after(SECS.mk3chant + 0.15, () => queueLine('z3shift1', () => {
            if (kit && kit.hands) kit.hands(0.45, { secs: 2.4 });
            after(SECS.z3shift1 + 0.5, riseUp);          // and as his words end, he rises
          }));
        }, 1, panAt(MONK.x, MONK.z)));
      }
    }
    /* the krap: the lens dips three times and comes back, riding on his own
       look (e3c2's v19.2 law); the two kneeling in front bow with him, and
       (v21.8) the monk. A bow `once` is the one on "abhivademi" */
    function bowTick() {
      const t = bowing ? dayClock.t - bowing.t0 : -1;
      const once = !!(bowing && bowing.once), END = once ? 2.3 : 7.3;
      let b = 0;
      if (t >= 0) for (const [a0, a1] of (once ? [[0.25, 2.05]] : [[0.25, 2.25], [2.55, 4.55], [4.85, 6.85]])) { const u = (t - a0) / (a1 - a0); if (u > 0 && u < 1) b = Math.sin(u * Math.PI); }
      if (!bowing || !bowing.free) { for (const r of [girl, manW]) r.bow = b; monk.bow = b; }
      if (!bowing) return;
      if (t < END && (seated || bowing.free)) {
        const base = pitch.rotation.x - bowing.applied;
        const p2 = Math.max(-0.75, Math.min(0.55, base - b * 0.62));
        pitch.rotation.x = p2; bowing.applied = p2 - base;
      }
      if (t > END + 0.3) { if (!bowing.free) { for (const r of [girl, manW]) r.bow = 0; monk.bow = 0; } bowing = null; }
    }
    function tranceStirs() {
      if (phase !== 'chant' || trance) return;
      danceTo = 1;                                         // the melody nobody else hears
      if (worldSfx) worldSfx('presencein', 0.75);
      if (kit) { if (kit.hands) kit.hands(0.2, { secs: 2.6 }); kit.presence(0.12); }
    }
    function riseUp() {
      if (phase !== 'chant') return;
      seated = null;
      if (kit) {
        kit.pose('standing', { secs: 2.2 });
        if (kit.hands) kit.hands(0.8, { secs: 2.0 });
        kit.presence(0.3);
      }
      for (const r of [owner, staff, auntie, youth]) r.look = 1;
      girl.look = 0.8; manW.look = 0.8; monk.look = 0.5;   // (v21.8: the monk only turns his head — the man is at his back)
      /* the girl in front of him turns round on her knees to see, her hands
         together — what STAY PRESENT asks him to notice is in sight */
      girl.turnTo = Math.atan2(MAT.x - girl.group.position.x, MAT.z - girl.group.position.z);
      if (girl.acts && girl.acts.pray) girl.play('pray', 1, 0.6);
      owner.nod = 0;
      queueGap(0.4);
      queueLine('z3shift2', () => { if (kit && kit.hands) kit.hands(1, { secs: 1.6 }); });
      after(1.0, () => beginTrance());
    }

    /* 7 · THE TRANCE — the body dances; the eyes are still his. A turn that
       is not his carries him round the shop, lingering on whatever the
       minigame is asking him to notice — STAY PRESENT: the case file's own
       sentence ("I was conscious the whole time. I knew what I was doing and
       I knew what was happening around me") as a thing to do. The dance is
       applied as DELTAS on his own look (v11.1), so a mouse still owns where
       the eyes go. */
    const headOf = (r, fb) => { if (r.head) { r.head.getWorldPosition(_tg); return { x: _tg.x, y: _tg.y + 0.06, z: _tg.z }; } return fb; };
    const handsOf = (r, fb) => {
      if (r.handR && r.handL) { r.handR.getWorldPosition(_tg); r.handL.getWorldPosition(_tg2); return { x: (_tg.x + _tg2.x) / 2, y: (_tg.y + _tg2.y) / 2, z: (_tg.z + _tg2.z) / 2 }; }
      return fb;
    };
    const _tg = new THREE.Vector3(), _tg2 = new THREE.Vector3();
    const TGTS = [
      { label: W.tgBuddha, at: () => BUDDHA_FACE },
      { label: W.tgCandle, at: () => ({ x: flames[1].position.x, y: flames[1].position.y, z: flames[1].position.z }) },
      { label: W.tgOwner,  at: () => headOf(owner, { x: OWN_SIT.x, y: 1.25, z: OWN_SIT.z }) },
      { label: W.tgClock,  at: () => CLOCK },
      { label: W.tgAuntie, at: () => handsOf(auntie, { x: -2.45, y: 0.95, z: -4.85 }) },
      { label: W.tgGirl,   at: () => handsOf(girl, { x: GIRL_AT.x, y: 0.85, z: GIRL_AT.z }) }
    ].map((tg, i) => ({ label: tg.label, at: tg.at, pos: () => { curTgt = i; return tg.at(); },
                        /* v21.2: its light may come on only once the dance has brought the thing to rest (the engine's
                           steady focus asks; tranceTick answers) */
                        ready: () => !!trance && trance.readyFor === i }));
    function beginTrance() {
      if (phase !== 'chant') return;
      setPhase('trance', { complete: false });            // the chant is not "completed" as the body takes over (e3c2's v18.4)
      trance = { t: 0, yaw: yaw.rotation.y, py: pitch.rotation.x, appY: yaw.rotation.y, appP: pitch.rotation.x, ev: false, done: false,
                 amp: 1, tgt: 0, readyFor: -1, settle: 0 };
      curTgt = 0;
      after(SECS.z3shift2 + 0.9, beginAware);
    }
    function beginAware() {
      if (!trance || trance.ev || !kit) return;
      trance.ev = true;
      /* (the v21.1 review, three corrections) THE RING IS THE WINDOW: the ring closes over `each`, and a tap after the
         last paying band (react[3], 1.8 s) was already MISSED — so at 3.2 s a player doing what the brief says ("before
         its ring closes") was charged for a ring still 1.7x the light. It closes at 1.9 now, where the paying window
         ends; a late tap cost the same as a timeout before, so nothing about the scoring moves. A MISS COSTS SANITY:
         with no `penalty` the engine charged the award's stat, awareness, while the words said "SANITY LOST" and the
         plan said sanity. And the body's drain waits while the brief is read (presence 0 until START, then back). */
      if (kit.presence) kit.presence(0);
      /* v21.2 (Chad: "the minigame is unplayable at all, i cant hit the lights, and i cannot see the lights appear
         where i need to hit"): a STEADY light. It comes on only once the dance has brought its thing to rest a third of
         the way out from the middle (tranceTick's readyFor), inside the box between the raised hands and the panel,
         with a flash and the HUD's chime, and it holds still there; its life is 2.4 s, read against bands a thumb on
         glass can meet (a fair reaction to a light that does not move is 0.6-1.0 s). Measured at sixty frames a second
         on a phone, v21.1's lights came on at the very right edge, half off the glass, and slid 90-190 px under the
         finger reaching for them. */
      kit.event({ kind: 'focus', graded: true, steady: true, label: W.evAware, brief: W.evAwareBrief, demo: 'spot',
                  targets: TGTS, each: 2.4, react: [0.8, 1.2, 1.7, 2.3], tol: 110,
                  gap: 0.7, box: { x: 0.7, yLo: -0.55, yHi: 0.3 }, popSound: 'hudnext', popVol: 0.45,
                  missCost: 5, penalty: { stat: 'sanity' }, award: { stat: 'awareness', per: 1, hi: 12 },
                  onBegin: () => { if (trance && !trance.done && kit.presence) kit.presence(0.3); } })
        .then(r => { if (!trance || !r || r.aborted) return; awareDone(r); });
    }
    function awareDone(r) {
      trance.done = true;
      /* v21.8: THE BOOKMARK SAYS THE MINIGAME IS PLAYED. Chad: "The minigame sometimes works and sometimes doesnt
         work, depending on whether i pressed continue game". It did not depend on the way in — every way in played it
         (dbg-e3c3paths.mjs: a fresh link, Continue, the selector, chapter 2 played through) — it depended on WHEN the
         last save was made: the autosave writes every 8 s of play, and the phase was 'trance' from the hands parting
         to the film, before the minigame as well as after it. A Continue read every 'trance' as spent and put him at
         the shrine, so a phone closed (or reloaded) anywhere in those twenty seconds lost the minigame for good. Only
         a played one is tagged now; an untagged 'trance' goes back to the mat and plays it */
      if (kit) kit.setPhase('trance:done');
      bank(r.ok ? W.noteAware : W.noteLost);
      after(1.4, startTranceFilm);
    }
    function startTranceFilm() {
      if (phase !== 'trance' || !kit || !kit.film) return;
      if (kit.presence) kit.presence(0);
      /* (onDone hands back { skipped }: it must NOT reach toShrine's second argument, which is the PHASE to land in —
         the first build passed it straight through, so every player who reached the shrine landed in a phase that was
         an object: no objective, no incense, no readings, no decision. Found by three reviewers at once) */
      if (!kit.film('trance', { onDone: () => toShrine(false) })) toShrine(false);
    }
    function tranceTick(wdt) {
      const T = trance; if (!T) return;
      T.t += wdt;
      camera.getWorldPosition(_cp);
      const i = Math.min(TGTS.length - 1, curTgt);
      if (T.tgt !== i) { T.tgt = i; T.readyFor = -1; T.settle = 0; }    // a new thing to bring to rest
      const P = TGTS[i].at();
      // its bearing, unwrapped onto the way the dance turns (to his right)
      let b = Math.atan2(-(P.x - yaw.position.x), -(P.z - yaw.position.z));
      while (b > T.yaw + 0.7) b -= Math.PI * 2;
      while (b < T.yaw - Math.PI * 2 + 0.7) b += Math.PI * 2;
      /* v21.2: the thing is brought to REST a third of the way out from the middle, to one side and then the other,
         and a little above the middle — between the raised hands below and the panel above — and its light comes on
         only then. v21.1 aimed at ~0.45 of the half-width and the light came on the moment the thing crossed the
         screen's edge, with the turn still carrying it in (dbg-e3c3aware.mjs, sixty frames a second on a phone). */
      const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), tanH = tanV * camera.aspect;
      const off = Math.atan(0.3 * tanH) * (i % 2 ? 1 : -1);
      const want = (T.done ? T.yaw - 0.5 : b + off);
      const dy = want - T.yaw;
      T.yaw += THREE.MathUtils.clamp(dy * (1 - Math.exp(-wdt * 2.2)), -0.9 * wdt, 0.9 * wdt);
      const elev = Math.atan2(P.y - _cp.y, Math.hypot(P.x - _cp.x, P.z - _cp.z));
      const pWant = THREE.MathUtils.clamp(elev - Math.atan(0.06 * tanV), -0.7, 0.6);
      T.py += (pWant - T.py) * (1 - Math.exp(-wdt * 2.4));
      /* at rest, its light may come on (the engine asks the target's ready(); before START the dance only turns) */
      const near = !T.done && Math.abs(want - T.yaw) < 0.025 && Math.abs(pWant - T.py) < 0.03;
      T.settle = near ? T.settle + wdt : 0;
      if (T.ev && T.settle > 0.12) T.readyFor = i;
      /* and the dance QUIETENS as it arrives and holds still while the light is up: at full, the sway, the nod and
         the feet's drift carried a thing 50-70 px about a phone's screen in under a second */
      const far = THREE.MathUtils.clamp(Math.abs(want - T.yaw) / 0.3, 0, 1);
      const ampTo = T.done ? 1 : T.readyFor === i ? 0.08 : 0.2 + 0.8 * far;
      T.amp += (ampTo - T.amp) * (1 - Math.exp(-wdt * 5));
      const sway = T.amp * (0.09 * Math.sin(T.t * 1.25) + 0.035 * Math.sin(T.t * 2.9 + 0.7));
      const nod = T.amp * 0.05 * Math.sin(T.t * 1.7 + 1.1);
      const Y = T.yaw + sway, Pp = T.py + nod;
      yaw.rotation.y += Y - T.appY; T.appY = Y;
      pitch.rotation.x += Pp - T.appP; T.appP = Pp;
      // the feet drift a hand's breadth round the mat as it turns him
      yaw.position.x = MAT.x + T.amp * 0.07 * Math.sin(T.t * 0.7);
      yaw.position.z = MAT.z + T.amp * 0.05 * Math.sin(T.t * 0.9 + 0.8);
    }

