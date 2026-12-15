    /* ================================================================ THE GAME'S VOICES (the plan's 9.3.8b; Chad's R35, 15 Dec
       2026: "There must be a lot of voicelines, player self narrating what he think or saw or experienced himself, shock,
       all kinds of emotions, reactions, etc, and devotees should also have many voicelines too. To make this whole game
       feel alive"). THE GAME TALKS THE WHOLE WAY: what he says to himself at each thing he sees, at each one sent back, at
       each one that reaches him; what he tells the nine; what each of the nine calls out as something comes, and says in
       their own fear; Ryan under the tree. Every line is a row of the script (masters/v32.0/script/lines.json: `pool` the
       state that draws it), so its words have one copy and its take is a voice line like any other.

       THE RULES (each one the plan's):
       · ONE VOICE AT A TIME (v5.30): a line starts only when nobody is speaking.
       · A WARNING THAT ARRIVES LATE IS A LIE: a line with no `wait` is said now or not at all; one that may wait says how
         long, and is dropped after that.
       · WHAT MUST BE HEARD NOW (pri 3: the tree looks, one of the nine stops) cuts a lower line short (the engine's own
         ramp, 60 ms: cutLine), never another line as urgent.
       · NEVER THE SAME LINE TWICE inside its pool's length (a shuffled bag, drawn empty before it is filled again), never
         the same one of the nine twice running, never one who has stopped walking.
       · HE IS NOT A COMMENTATOR: each kind of remark has its own rest (VO_COOL), and when nothing has been said for a few
         seconds somebody says something (his word to the nine; a devotee's fear, more of it as their nerve falls).
       A stream of its own for every draw (v6.15): nothing of the game's stream is spent on a voice. */
    const VO = { bag: {}, lastOf: {}, cool: {}, wait: [], pri: 0, lastWho: '', lastSaid: -9, gap: 3.5, seen: new Set(), lowS: 0, lowN: false, ryanAt: 0, nineAt: 0, rnd: 4177, on: false, n: 0, log: [], zvAt: -99, busyTill: 0 };
    /* (each pool's rest, seconds of the game's clock. Build 59's tree fight, 57 s, read by tools/probes/e5c4said.py: the
       tree looked ten times and the look pool's three lines were said ten times; "One got past me" (a pool of one) three
       times. A look or a strand's pull still has its own sound and its own word on the screen when he says nothing) */
    const VO_COOL = { tell: 7, clear: 4.5, perfect: 5, down: 7, nine: 8, fear: 6, nobreath: 8, snap: 6, tight: 9, through: 16, hit: 3, look: 12, cryNine: 4 };
    /* (who has stopped, by the script's two letters, in the order the game stops them: NINE54) */
    const VO_STOP = ['ml', 'bn', 'rs', 'js'], VO_CAP = { ml: 'Ml', bn: 'Bn', rs: 'Rs' };
    const VO_SEE = { pocong: 'seePocong', soldier: 'seeSoldier', pontianak: 'seePonti', redlady: 'seeLady' };
    const voRnd = () => ((VO.rnd = (VO.rnd * 9301 + 49297) % 233280) / 233280);
    function voReset(keepSeen) {
      VO.bag = {}; VO.lastOf = {}; VO.cool = {}; VO.wait.length = 0; VO.pri = 0; VO.lastWho = ''; VO.lastSaid = -9; VO.gap = 3.5; VO.zvAt = -99; VO.busyTill = 0; VO.lowS = 0; VO.lowN = false; VO.ryanAt = 0; VO.nineAt = 0; VO.on = true;
      if (!keepSeen) VO.seen.clear();
    }
    function voStop() { VO.wait.length = 0; VO.on = false; }
    const voStopped = (who) => { const i = VO_STOP.indexOf(who); return i >= 0 && i < RG.broken; };
    /* one of a pool: the next of its shuffled bag whose speaker may speak now (his own lines always may) */
    function voPick(pool) {
      const P = POOLS[pool]; if (!P || !P.length) return null;
      let b = VO.bag[pool];
      if (!b || !b.length) { b = P.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(voRnd() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t; }
        if (b.length > 1 && b[b.length - 1] === VO.lastOf[pool]) { const t = b[0]; b[0] = b[b.length - 1]; b[b.length - 1] = t; }
        VO.bag[pool] = b; }
      const ok = (k, strict) => { const w = LINES[k][0]; return w === 'zv' || w === 'ry' || (!voStopped(w) && (!strict || w !== VO.lastWho)); };
      let at = -1;
      for (let i = b.length - 1; i >= 0 && at < 0; i--) if (ok(b[i], true)) at = i;
      for (let i = b.length - 1; i >= 0 && at < 0; i--) if (ok(b[i], false)) at = i;
      if (at < 0) return null;
      const k = b.splice(at, 1)[0]; VO.lastOf[pool] = k; return k;
    }
    /* BUSY ON BOTH CLOCKS: the voice's own (the chapter's, as every line's window) AND the game's. The game's clock is the
       rails', a tenth of a second a drawn frame at most: on a phone that falls under ten frames a second (and on this
       box, about one) the game runs slower than the voices do, and a player busy only on the voice's clock crowded three
       lines into the game's second where a fast phone says one (build 59's tree fight: 39 lines in 57 s of the game,
       where a phone would have said about thirteen). A line holds the game's clock for its own length too */
    const voBusy = () => dayClock.t < speak.until || !!speak.pending || lineQ.length > 0 || RG.t < VO.busyTill;
    function voStart(key, pri) {
      const who = LINES[key][0], f = SPEAKER[who], P = f ? f() : null, pan = P && P.group && !P.hidden ? panTo(P.group.position.x, P.group.position.z) : 0;
      if (!sayLine(key, 1, null, pan)) return false;
      VO.pri = pri; if (who !== 'zv') VO.lastWho = who; else VO.zvAt = RG.t; VO.lastSaid = RG.t; VO.gap = 3.0 + voRnd() * 2.4; VO.busyTill = RG.t + (SECS[key] || 2.5) + 0.25;
      voLog(key);
      return true;
    }
    /* WHAT WAS SAID AND WHEN, for a probe: [the game's clock, the key, the chapter's clock]. The game's clock slows in its
       slow motion while a voice plays on at its own pace: lengths and gaps are measured on the chapter's (dayClock.t) */
    function voLog(key) { VO.n++; VO.log.push([+RG.t.toFixed(2), key, +dayClock.t.toFixed(2)]); if (VO.log.length > 600) VO.log.shift(); }
    /* A REMARK OF HIS (pri 1, a pool all his) WAITS until his last line began a few seconds ago (his share: build 59's tree
       fight was 37 of his lines in 57 s against one of the nine's and one of Ryan's). Seconds of the game's clock */
    const ZV_BUDGET = () => (RG.boss ? 5.5 : 3.0);
    const voHis = (pool) => !!POOLS[pool] && POOLS[pool].every(k => LINES[k] && LINES[k][0] === 'zv');
    /* SAY ONE OF A POOL. `pri` 1 a remark, 2 something he should hear, 3 what must be heard now; `wait` the seconds it
       may wait for a gap (none: now or not at all); `cool` the rest it shares (its pool's own unless named) */
    function voSay(pool, o = {}) {
      if (!VO.on || !RG.on || RG.failed || RG.ended || !POOLS[pool]) return false;
      const pri = o.pri || 1, ck = o.cool || pool, cool = VO_COOL[ck];
      if (cool && VO.cool[ck] != null && RG.t - VO.cool[ck] < cool) return false;
      if (pri < 2 && voHis(pool) && RG.t - VO.zvAt < ZV_BUDGET()) return false;
      if (voBusy()) {
        /* (a line with no take yet has nothing to ramp down: its window is let go and its words taken off) */
        if (pri >= 3 && VO.pri < 3 && !lineQ.length && !speak.pending) { VO.busyTill = RG.t; const live = dayClock.t < speak.voiceTo; if (!cutLine(null)) { speak.voiceTo = dayClock.t; speak.until = dayClock.t; } if (live) { voLog('-cut'); VO.n--; } if (kit && kit.captions) kit.captions(null); }
        else { if (o.wait > 0 && VO.wait.length < 3) VO.wait.push({ pool, o: Object.assign({}, o, { wait: 0 }), pri, till: RG.t + o.wait }); return false; }
      }
      const key = voPick(pool); if (!key) return false;
      if (!voStart(key, pri)) return false;
      if (cool) VO.cool[ck] = RG.t;
      return true;
    }
    /* what follows a line (one of the nine stops, then his word to them by name): kept in order, each with its own limit */
    function voThen(pool, o = {}) { if (!VO.on || !POOLS[pool] || VO.wait.length >= 3) return; VO.wait.push({ pool, o: Object.assign({}, o, { wait: 0 }), pri: o.pri || 2, till: RG.t + (o.wait || 5), after: true }); }
    /* SOMETHING COMES (an entrance is fired): one of the nine calls it out, if one of them has words for it */
    function voWarn(name) {
      if (name === 'fake') { voSay(voRnd() < 0.5 ? 'w_fake' : 'fake', { pri: 2, cool: 'warn' }); return; }
      if (POOLS['w_' + name]) voSay('w_' + name, { pri: 2, wait: 0.5, cool: 'warn' });
    }
    /* THE FIRST TIME HE SEES EACH KIND, a second after it shows: what it is, as he knows it */
    function voSee(kind) { const pool = VO_SEE[kind]; if (!pool || VO.seen.has(kind) || !VO.on) return; VO.seen.add(kind); rgAt(1.5, () => voSay(pool, { pri: 2, wait: 3.5 })); }
    /* ONE OF THE NINE STOPS (their own words first, then his, by name), AND WALKS AGAIN */
    function voBroke(i) { const c = VO_CAP[VO_STOP[i]]; if (!c) return; voSay('stopped' + c, { pri: 3 }); voThen('stop' + c, { pri: 3, wait: 6 }); }
    function voFreed(i) { const c = VO_CAP[VO_STOP[i]]; if (!c) return; voThen('freed' + c, { pri: 2, wait: 6 }); voThen('back', { pri: 2, wait: 9 }); }
    /* A CRY LANDS ON THE FRAME ITS CAUSE DOES (v13.0; Chad's R41 of episode 5 chapter 3: "Same for every hit the player gets,
       but maybe more like an ughh sound"): never queued behind a line, never a caption. His own line still speaking is
       knocked out of him (cutLine: the engine's 60 ms ramp), the cry is played at once as a sound, and the line window is
       held for its length, so what he says of the hit comes after it. A cry with no take yet is nothing at all (a
       caption reading "Ugh!" is worse than silence under the hit's own sound). */
    function voGrunt(pool) {
      if (!VO.on || !RG.on || RG.failed || RG.ended || !POOLS[pool]) return false;
      const key = voPick(pool); if (!key) return false;
      /* (15 Dec 2026, build 61's runs: a cry laid over one of the nine's lines twice; a hit takes down whoever is speaking, as
         everyone turns to it, and the cut is logged whether or not a sound was playing, so a muted probe reads it too) */
      { const live = dayClock.t < speak.voiceTo; if (!cutLine(null) && live) { speak.voiceTo = dayClock.t; speak.until = dayClock.t; } if (live) { voLog('-cut'); VO.n--; VO.busyTill = RG.t; if (kit && kit.captions) kit.captions(null); } }
      if (!VOICED.has(key)) return false;
      if (worldSfx && !(soundOff && soundOff())) worldSfx(key, 1, 1, 0);
      speak.voiceTo = Math.max(speak.voiceTo, dayClock.t + (SECS[key] || 1.0)); speak.until = Math.max(speak.until, speak.voiceTo + 0.15); heard.add(key); VO.busyTill = Math.max(VO.busyTill, RG.t + (SECS[key] || 1.0) + 0.15);
      VO.pri = 3; VO.lastSaid = RG.t; voLog(key);
      return true;
    }
    /* HE GOES DOWN (the game lost; his R41 there: "When the player faints, as he faints there should maybe be a groaning
       voice from the player"): whatever is being said goes down with him (the engine's own law at a faint, v6.6) and his
       groan begins on that frame, under the engine's faint. Called after voStop(), so it asks nothing of the player */
    function voFaint() {
      const P = POOLS.faint; if (!P || !P.length) return false;
      const key = P[Math.floor(voRnd() * P.length) % P.length];
      cutLine(null);
      if (!VOICED.has(key) || !worldSfx || (soundOff && soundOff())) return false;
      worldSfx(key, 1, 1, 0); heard.add(key); voLog(key);
      return true;
    }
    /* EVERY FRAME OF THE GAME: what was waiting for a gap; his Sanity and their nerve, said once as each falls; and, when
       nobody has spoken for a few seconds, somebody does */
    function voTick() {
      if (!VO.on || !RG.on || RG.failed || RG.ended) return;
      while (VO.wait.length && RG.t > VO.wait[0].till) VO.wait.shift();
      if (VO.wait.length && !voBusy()) { const q = VO.wait.shift(); voSay(q.pool, q.o); return; }
      const san = kit && kit.stat ? kit.stat('sanity') : 100;
      if (Number.isFinite(san)) { const lv = san < 20 ? 2 : san < 38 ? 1 : 0; if (lv > VO.lowS) { VO.lowS = lv; voSay('lowS', { pri: 2, wait: 3 }); } else if (san > 55) VO.lowS = 0; }
      if (!RG.boss) { if (RG.nerve < 0.3 && !VO.lowN && RG.stg > 0) { VO.lowN = true; voSay('lowN', { pri: 2, wait: 3 }); } else if (RG.nerve > 0.6) VO.lowN = false; }
      if (voBusy() || RG.look) return;
      /* (15 Dec 2026, build 61's tree fight: 3 of the nine's lines in 56 s against 17 of his: under the tree they call after a
         second and a half of quiet, not after his own gap of three to five; Ryan's far, calm voice when its time is due) */
      if (RG.boss && RG.t - VO.lastSaid > 1.5) {
        if (RG.t >= VO.ryanAt && VO.ryanAt <= VO.nineAt) { VO.ryanAt = RG.t + 8 + voRnd() * 4; if (voSay('ryanHeld', { pri: 1 })) return; }
        if (RG.t >= VO.nineAt) { VO.nineAt = RG.t + 4 + voRnd() * 2.5; if (voSay('treeNine', { pri: 1 })) return; }
      }
      if (RG.t - VO.lastSaid < VO.gap) return;
      if (RG.boss) {
        /* under the tree: Ryan, far away and calm; the nine behind him, calling */
        /* (the nine first, every 4 to 6.5 s: build 59's fight gave them one line in 57 s, his lines filling every gap) */
        /* (their calls are made above, after a short quiet; his own remarks there are his pools' alone) */
        return;
      }
      if (RG.downK > 0.5) { voSay('down', { pri: 1 }); return; }
      if (RG.ghosts.some(G => ghRing(G) > 0)) return;                          // (while something is landing only what it asks for is said)
      const fear = RG.stg === 0 ? 0 : Math.max(0.2, Math.min(0.85, 0.2 + (1 - RG.nerve) * 0.9));
      if (voRnd() < fear) { if (!voSay('fear', { pri: 1 })) voSay('nine', { pri: 1 }); } else if (!voSay('nine', { pri: 1 })) voSay('fear', { pri: 1 });
    }
