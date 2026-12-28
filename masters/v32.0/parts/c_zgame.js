    /* ================================================================ THE WAY BACK: THE CHAPTER'S GAME (masters/v32.0/parts/
       c_zgame.js; the plan's 9.3; his R8 to R37 of docs/V32.0-E5C4-PLAN.md). AN ON-RAILS GAME THROUGH HIS OWN EYES, in the
       manner of the genre he picked (R13, R18), made this chapter's own (R23: no gun: THE GOLDEN BREATH):
         - THE WALK keeps moving forward on a rail (R32, R34): the engine's eighty-ninth seam carries his eyes down the
           footway at a walking pace with a walker's bob (R33); the nine follow him by themselves (c_play.js folTick);
         - HIS EYES are up by themselves. EYES DOWN (the seam's hold: a button under the left thumb, Space) drops them to
           the road: a ghost cannot touch him while they are down, and his chant gives his breath back;
         - A TAP where it should go (a click) sends THE GOLDEN BREATH there: five marks, one a tap;
         - WHAT COMES DOWN THE ROAD are the region's own ghosts (R24). Each wears a ring: white while it is only there,
           amber as it comes for him, RED and closing as it strikes. Clear it first, or drop his eyes at that instant.
       THIS FILE SO FAR (the tracker's M6b): the rail from the stair's foot down the long stretch to lamp B (the road
       grown, 14 Dec 2026: 126 m of it; the tree's own stretch comes with M6b.4), the hold, the breath, the rings, the scare,
       and THE FOUR KINDS: the pocong (it hops, leans back, throws itself); the headless soldiers (a file of three
       marching up the footway, each breaking ranks in turn to run at him and seize him); the pontianak (she hangs high
       ahead, then dives at his face: one breath turns her back, a second, or one as she strikes, breaks her up); the
       lady in red (she stands on the path and is only ever nearer when his eyes come back up: three breaths). The
       stretches as the plan's 9.3.3 writes them, the nine's nerve, CHANT ALOUD, the ranks, the tree, the voices and
       every sound are built on it. (The first way-back game, c_play.js's "PLAY 3", stayed dormant behind a switch,
       RAILS54, until this one played through, and was taken out whole on 15 Dec 2026: the tracker's M6b.6.)
       Every state here is a function of the mode's own clock (kit.rails' t), so its slow motion slows all of it and a
       menu, a window or a hidden tab stands all of it still. */
    const RW = { pace: 0.92, from: RS.stair - 5, to: STATION.turn.at.s, eye: EYE - 0.03, downPitch: -0.95, upPitch: -0.03, downSecs: 0.15, upSecs: 0.2,
                 breath: 5, refill: 0.4, reach: 45, grace: 0.22, far: 0.052, bound: 3.1, boundLen: 2.3,
                 hopUp: 0.55, hopDown: 0.38, hopLen: 1.15, hopY: 0.34, tellAt: 2.5, tell: 0.75, tellFast: 0.42, strike: 0.2, back: 0.65,
                 hitSanity: -10, throughNerve: 0.12,
                 /* the soldiers: a file's march, the run, where he seizes; the pontianak's dive; the lady's steps */
                 march: 1.05, run: 4.2, chargeAt: 9.5, grabAt: 2.0, grab: 0.36, fall: 1.0, grabWin: 2.4, grabPer: 0.16, grabDrain: 0.16, grabK0: 0.15,      // (R97: about four taps a second from a human start breaks it: e5c4bot.mjs ONLY=soldier)
                 /* WHERE A STRIKE ENDS, by measure (tools/probes/e5c4takeread.mjs: each take's head, hips and hands in
                    the body's own frame): the HEAD brought [metres ahead of the lens, metres under his eye line]. The
                    pocong's face stands 1.54 up its bundle and 0.11 ahead of its middle; the soldier's Grab is laid from
                    0.9 to 1.35 s of the take (his hands rise and close: both end 1.21 m ahead of his own spot, 42 degrees
                    to his left: he is turned by that, so they close on the lens) */
                 face: { pocong: [0.42, 0.04], soldier: [0.9, 0.05], pontianak: [0.5, 0.13], redlady: [0.5, 0.03] },
                 pocFace: [1.54, 0.11], pocLean: 0.32, grabT: [0.9, 1.35], ladyTell: 0.8, ladyTellT: [0.2, 1.05], ladyStrikeT: [1.05, 1.4], ladyStrike: 0.25,
                 hang: [15, 3.4, 3.1], dive: 1.3, diveTell: 0.7, diveFast: 0.75, diveTellFast: 0.42, reel: 0.9, passes: 3,
                 ladyAt: 13, ladyStep: 5.5, ladyNear: 1.8, ladyPush: 4.2, ladyHp: 3 };
    /* THE GAME'S SECOND SET OF NUMBERS (the plan's 9.3.1, 9.3.3, 9.3.5): the nine's nerve (what runs it down and what
       gives it back; when it is empty one of them stops, and at four the stretch is lost); the tree's look (how long its
       ring gives, how long his eyes must stay down after it, what being seen costs); CHANT ALOUD (how many clean clears
       fill it); the look back over his shoulder; and WHERE EACH STRETCH BEGINS on the grown road (s falls as he walks:
       the stair's foot, the bend, the lamp that dies, the banana clumps under the dead lamp, under the limb; the last
       number is the rail's end, seven metres short of the tree) */
    /* (15 Dec 2026, R25: "The game actually needs to be challenging and with things at stake". THE FIRST HONEST PLAY-THROUGHS
       (tools/probes/e5c4bot.mjs on build 51, its reaction clock mended): a player answering in 0.35 s reached the tree with ONE
       hit, ranks S S S S A, Sanity 93 and the nine's nerve never under full; one answering in 0.6 s with one tap in ten wide took
       five hits, Sanity 72, the nine untouched. Nothing was at stake. So: a hit costs 10 Sanity (it was 7) and more of the nine's
       nerve; their nerve runs down half as fast again while anything is coming and a clear gives a little less back; a stretch
       cleared gives 0.15 (it was 0.25); a strike's warning is 0.75 s (0.85), her dive's 0.7 (0.8), the lady's 0.8 (0.9); the fast
       ones stay at 0.42 (R30). Measured again (build 53): 2 hits and Sanity 78; 4 hits and Sanity 68; the nine's nerve never
       under 0.79. So the breath itself is dearer: one comes back in 0.4 s of his eyes down (0.3), and what he lets past while
       they are down costs the nine 0.22 (0.18). The tracker's M6b.5b) */
    const RN = { drain: 0.024, through: 0.22, clear: 0.03, perfect: 0.06, hit: 0.10, stretch: 0.15, breakTo: 0.5, maxBroken: 4, faintAt: 4,
                 /* (15 Dec 2026, the tree fight's first play-throughs: the player's hands here answer 0.75 s after a thing shows
                    (its 0.35 s and this box's own lag: an ordinary person's time); EVERY fast look landed on it, five in a fight,
                    12 Sanity each, and six of its seven hits were looks. A fast look now warns for 0.85 s (0.62): still half a
                    second less than a slow one (R30), and it can be met; a look that lands costs 10, as a hit does) */
                 lookWarn: 1.25, lookWarnFast: 0.85, lookHold: 0.7, lookSanity: -10, lookNerve: 0.2,
                 /* (R100: the chant fills a little faster: two of its moments now need it) */
                 chantPer: 0.09, chantPerfect: 0.17, glance: 1.5, glanceYaw: 2.5, hurry: 1.65 };
    const RST = [RS.stair - 5, RS.lampLast + 5.5, 236.5, 212, 178, RS.tree + 7];
    const NINE54 = ['Mei Ling', 'Uncle Benny', 'Auntie Rose', 'Jason'];        // who stops, in this order, by the names the player was told
    const RG = { on: false, run: 0, t: 0, s: 0, d: 0, v: 0, dist: 0, held: false, downK: 0, breath: 5, refT: 0, kick: 0, kickT: -9, hitT: -9, chantT: -9, flareT: -9, swarmT: -9, chantTold: false, yawOff: 0, pitchAim: 0,
                 clears: 0, hits: 0, through: 0, taps: 0, misses: 0, ended: false, said: 0, wave: 0, q: 977, ghosts: [], fx: [], marks: [], frozen: false, only: null,
                 redT: -9, redK: 0, coldT: -9, coldK: 0,
                 stg: 0, stDone: false, called: false, nerve: 1, broken: 0, chant: 0, chantShown: false, urgeShown: false, streak: 0, perfects: 0, look: null, glanceT: -9, dipT: -9, tapT: -9, slowT: -9, zoomK: 0,
                 failed: false, failWhy: '', loseWait: false, stClears: 0, stHits: 0, stThrough: 0, stBroken: 0, ranks: [],
                 /* (R38 to R40) what is to happen on the game's clock; the lens (its subject and its three springs); the draw */
                 due: [], tOff: 0, frozeAt: null, cam: { sub: null, zoom: 1, until: -9, w: 3.6, roll: 0 }, cy: { x: 0, v: 0 }, cp: { x: 0, v: 0 }, cz: { x: 1, v: 0 }, cr: { x: 0, v: 0 }, camHold: null, idleAt: 0, q2: 4099, tries: 0, seedPin: null, plan: [], kickA: 1, shadow: null, smK: 0,
                 boss: false, mirror: false, hushed: false,
                 /* (R97, 16 Dec 2026, his five ticks: the clear's freeze and its punch; a soldier's hold and the fight to break it; where
                    the last hit came from; the marks a tap leaves; the streak shown and lost; the way back's results card; breaths
                    sent and breaths that landed, in all and in the stretch) */
                 stopW: 0, stopTo: null, clrT: -9, grab: null, hurt: null, tapFx: [], streakT: -9, lostT: -9, lostN: 0, card: null, noCard: false,
                 shots: 0, landed: 0, stPerf: 0, stShots: 0, stLanded: 0, q3: 6151 };
    /* (R97) THE WAY BACK'S RESULTS, stretch by stretch, kept across a retry of a later stretch (one begun again keeps those before
       it); emptied when the way back begins at its first stretch. A stretch played before a reload is not known here: a dash */
    const RR = { st: [] };
    const dRnd = () => ((RG.q3 = (RG.q3 * 9301 + 49297) % 233280) / 233280);   // (the ends' and the motes' own stream: nothing of the game's draw, v6.15)
    const rgRnd = () => ((RG.q = (RG.q * 9301 + 49297) % 233280) / 233280);
    const rgEase = (u) => u * u * (3 - 2 * u), rg01 = (v) => Math.max(0, Math.min(1, v));

    /* ================================================================ FROM ALL OVER (his R38 to R40, 15 Dec 2026; the plan's
       9.3.3b). A ghost moves IN THE PLANE of the road's own metres (s along it, d across it), by its own line to WHAT IT
       IS AFTER: him, or one of the nine behind him (`tgt`, that follower's record). Nothing walks onto the path first. */
    const gy54 = (d) => (d < -6.1 ? Math.min(2.4, 2.4 * (-6.1 - d) / 5.9) : d > XS.kerb + 0.03 && d < XS.far - 0.03 ? RY54 : 0);    // the ground's own height there
    const ghTgt = (G) => (G.tgt && G.tgt.P ? [G.tgt.s, G.tgt.d] : [RG.s, RG.d]);
    function ghStep(G, step) { const T = ghTgt(G), ds = T[0] - G.s, dd = T[1] - G.d, L = Math.hypot(ds, dd); if (L < 1e-4) return; const k = (step > L ? L : step) / L; G.s += ds * k; G.d += dd * k; }
    /* the spot K metres short of what it is after, on the line it came by (where a strike ends) */
    function ghShort(G, K) { const T = ghTgt(G), ds = G.from[0] - T[0], dd = G.from[1] - T[1], L = Math.hypot(ds, dd) || 1; return [T[0] + ds / L * K, T[1] + dd / L * K]; }
    /* which way is away from him, from where it stands (a breath throws it that way); and on past what it went for */
    function ghAway(G) { const ds = G.s - RG.s, dd = G.d - RG.d, L = Math.hypot(ds, dd); return L < 0.05 ? [-1, 0] : [ds / L, dd / L]; }
    function ghDirSet(G) { const T = ghTgt(G), f = G.from || [G.s, G.d], ds = T[0] - f[0], dd = T[1] - f[1], L = Math.hypot(ds, dd); G.dir = L < 0.05 ? [1, 0] : [ds / L, dd / L]; }
    function ghPast(G, step) { const v = G.dir || [1, 0]; G.s += v[0] * step; G.d += v[1] * step; }
    /* whether a ghost is in his sight now (the lens as it was last drawn) */
    function ghSeen(G) { if (!G.at) return false; _zgA.set(G.at[0], G.at[1], G.at[2]).project(camera); return _zgA.z < 1 && Math.abs(_zgA.x) < 1.02 && Math.abs(_zgA.y) < 1.05; }
    /* a thing to happen `secs` on, ON THE GAME'S OWN CLOCK (slow motion, a pause and a loss hold it); a place of the road
       as a place in the world; the road tree and the lamp a given way ahead of a place (he walks toward the smaller s) */
    function rgAt(secs, fn, quiet) { RG.due.push({ at: RG.t + secs, fn, quiet: !!quiet }); }
    function rgDue() { for (let i = 0; i < RG.due.length; i++) if (RG.t >= RG.due[i].at) { const f = RG.due.splice(i--, 1)[0].fn; f(); } }
    const tick54 = (cond, then, every = 0.2) => { const f = () => { if (cond()) then(); else rgAt(every, f); }; rgAt(every, f); };
    const wp54 = (s, d, y) => { const [x, z] = roadPos(RG.mirror ? 2 * RG.s - s : s, d); return [x, y, z]; };
    const treeAhead = (s, lo, hi) => RTREES54.find(T => s - T[0] >= lo && s - T[0] <= hi) || null;
    const lampAhead = (s, lo, hi) => { const q = RS.lamps.find(l => s - l >= lo && s - l <= hi); return q == null ? null : q; };
    const clearOfTrees = (s) => { const T = RTREES54.find(q => Math.abs(q[0] - s) < 1.7); return T ? T[0] + (s < T[0] ? -1.8 : 1.8) : s; };
    /* THE LENS IS TOLD WHAT TO LOOK AT (R40): a ghost (followed) or a place in the world; how far in (a FACTOR of the
       page's own lens, so a phone and a wide page hold the same thing); for how long; and how it gets there: a WHIP
       (there in a third of a second), FOLLOW, a PAN (about a second), a CREEP. Its turn, tilt and zoom each ride a
       critically damped spring on the game's clock, exact for any step (a slow frame cannot overshoot it) */
    const CAMW = { whip: 15, follow: 8, pan: 3.6, creep: 1.5 };
    function camTo(sub, o = {}) { const C = RG.cam; C.sub = sub; C.zoom = o.zoom || 1; C.until = RG.t + (o.secs != null ? o.secs : 1.6); C.w = CAMW[o.how || 'pan'] || 3.6; C.roll = o.roll || 0; }
    const camLive = (q) => !q.kind || (q.on && q.st !== 'back' && q.st !== 'through' && q.st !== 'hid' && q.st !== 'fadeout');
    function spr54(S, target, w, dt) { const x = S.x - target, e = Math.exp(-w * dt), n = (S.v + w * x) * dt; S.x = target + (x + n) * e; S.v = (S.v - w * n) * e; }
    const angN = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
    function rgCamReset(p) { RG.cy.x = RG.cy.v = 0; RG.cp.x = p != null ? p : RW.upPitch; RG.cp.v = 0; RG.cz.x = 1; RG.cz.v = 0; RG.cr.x = RG.cr.v = 0; RG.cam.sub = null; RG.cam.until = -9; RG.camHold = null; RG.idleAt = 4; RG.shadow = null; }
    /* (the sitting's own share of the draw: a new page does not begin with the last page's first attempt) */
    const RG_BOOT = Math.floor(((typeof performance !== 'undefined' && performance.timeOrigin) || 0) / 1000) % 9973 * 31;
    /* every lamp as the road itself has it (a game's encounter may have put one out) */
    function lampsAsRoad() { LAMPS.forEach((Lp, i) => { Lp.gh54 = false; lampSet(i, Lp.s === RS.lampDead ? 'dead' : Lp.s === RS.lampFlick ? 'flick' : 'on'); }); }

    /* ---------------------------------------------------------------- the ghosts' bodies, made once under the curtain (the
       pocong is a thing: a bound column moved whole; nothing of it is rigged: masters/v32.0/people/RECORD.md section 7) */
    /* ================================================================ THE SPIRIT LOOK (his R41, 15 Dec 2026: "The ghosts dont look
       ghostly or scary enough"). What he was shown were four clean models stood in the scene and lit as the road is: a
       cream bundle, a khaki uniform, a white dress. Nothing of a ghost is lit as the world is now:
         - ITS OWN COLD LIGHT, AND LESS OF THE ROAD'S. A shader on its own paint (below): the lamps' light on it is
           drained of colour, cooled and held down, so it is a darker thing than the living and the orange never
           warms it; its paint glows from inside in a cold colour, the same in the dark between the lamps as under
           one, rising through it as smoke does and never quite steady; a pale light runs along its edges as he
           sees it;
         - ITS FEET COME OUT OF NOTHING, in a low mist; a cold glow stands behind it and its light lies on the ground
           under it (the first cut's black smoke could not be seen against a night: build 47's pictures);
         - EYES seen from far off: two points of light at its face, never smaller than a point the eye can find;
         - IT MOVES WRONGLY: the people among them are posed a few times a second, as a film with frames missing (the
           lens stays smooth); a bundle on its way blinks out and is nearer;
         - THE WORLD ANSWERS IT: a lamp gutters while one stands near it; his own sight chills as one closes on him.
       A shader patch, sprites and paint: no light is added (v9.4), all of it made here, under the curtain. */
    /* EACH KIND'S LOOK (a probe may change any number while the game stands: dbg.rails.spirit, so a look is set from
       pictures at several strengths, never written blind: v24.29). `world`: how much of the road's own light it keeps;
       `sat`: how much of its colour; `tint`: what that light is turned to; `glow`: its own cold light, given by its
       paint's brightness to the power `crush` (so folds and hair stay dark); `rim`: the light along its edges as he
       sees it; `red`: 1 keeps what is painted red red and lets it burn (`redGlow`); `feet`: the metres over which its
       feet come out of nothing; `foot`: where that begins from the low end of its body's line; `halo`, `mist`, `pool`:
       the cold glow behind it, the mist at its feet, its light on the ground (each a strength); `eye`... its eyes */
    const SPIRIT = {
      pocong:    { world: 0.46, sat: 0.22, tint: [0.72, 0.86, 1.0], glow: [0.20, 0.27, 0.36], crush: 1.5, rim: [0.40, 0.60, 0.80], rimP: 2.4, red: 0, redGlow: [0, 0, 0], feet: 0.46, foot: -0.2,
                   halo: 0.20, mist: 0.30, pool: 0.20, eye: 0xd8ffe8, eyeAt: null, eyeS: 0.05 },
      soldier:   { world: 0.22, sat: 0.28, tint: [0.70, 0.84, 1.0], glow: [0.02, 0.03, 0.04], crush: 1.2, rim: [0.80, 1.10, 1.40], rimP: 2.4, red: 0, redGlow: [0, 0, 0], feet: 0.42, foot: 0,
                   halo: 0.16, mist: 0.30, pool: 0.14, eye: 0, eyeAt: null, eyeS: 0 },
      pontianak: { world: 0.46, sat: 0.18, tint: [0.76, 0.88, 1.0], glow: [0.24, 0.30, 0.40], crush: 1.7, rim: [0.55, 0.70, 0.92], rimP: 2.2, red: 0, redGlow: [0, 0, 0], feet: 0.55, foot: 0,
                   halo: 0.22, mist: 0.0, pool: 0.0, eye: 0xff2a14, eyeAt: [0.105, 0.105, 0.031], eyeS: 0.06 },
      redlady:   { world: 0.42, sat: 0.3, tint: [0.80, 0.84, 0.96], glow: [0.10, 0.12, 0.16], crush: 1.4, rim: [0.45, 0.50, 0.62], rimP: 2.2, red: 1, redGlow: [0.10, 0.007, 0.006], feet: 0.42, foot: 0,
                   halo: 0.12, mist: 0.26, pool: 0.12, eye: 0, eyeAt: null, eyeS: 0 } };
    /* THE SPIRIT'S SHADER, laid on each ghost's own paint (a standard, lit material: the patch other chapters make the
       same way, v28.0's Prai). After the road's lights have been summed and before the picture is written:
         what the road's light made of it is drained of colour, cooled and held down (`world`): the lamps' orange never
           warms it, and it is a darker thing than the living;
         ITS OWN LIGHT is added: its paint seen by a cold light from inside, the same in the dark between the lamps as
           under one, never quite steady, moving up it as smoke does (a noise of the place, rising);
         A LIGHT ALONG ITS EDGES as he sees it (where its surface turns from the lens): the pale line a thing not of
           this light is drawn with. Given by how bright its paint is there: black hair stays black (the first cut
           turned the lady's and the pontianak's hair grey: build 48's pictures), and what is painted red is edged in
           its own red, not in milk;
         ITS FEET COME OUT OF NOTHING: along its own body's line (from `uSpF` up `uSpA`: so a thing that dives or hangs
           loses its feet, not its face; one that stands, from the ground under it straight up), broken by the same
           noise. Its body is drawn AFTER the lamps' painted light on the path (render order 3; their pools are 2):
           build 48's first pictures had a dark patch on the path in the shape of its faded feet, which had written
           their depth before the lamp's light was laid; and what has faded to nothing is not drawn at all.
       One program for every ghost (the numbers are uniforms); built under the curtain with the body it is on. */
    const spiritT = { value: 0 };
    const SP_GLSL = `uniform float uSpT, uSpK, uSpWorld, uSpSat, uSpCrush, uSpRimP, uSpRed, uSpFeet;
uniform vec3 uSpTint, uSpGlow, uSpRim, uSpRedGlow, uSpF, uSpA;
uniform vec4 uSpDie; uniform vec3 uSpDieC;
varying vec3 vSw;
float spH(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float spN3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(spH(i), spH(i + vec3(1.0, 0.0, 0.0)), f.x), mix(spH(i + vec3(0.0, 1.0, 0.0)), spH(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(spH(i + vec3(0.0, 0.0, 1.0)), spH(i + vec3(1.0, 0.0, 1.0)), f.x), mix(spH(i + vec3(0.0, 1.0, 1.0)), spH(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z); }
`;
    const SP_MAIN = `{ vec3 spP = diffuseColor.rgb; float spL = dot(spP, vec3(0.2126, 0.7152, 0.0722));
    float spRd = uSpRed * smoothstep(0.05, 0.28, spP.r - max(spP.g, spP.b));
    float spWl = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722));
    vec3 spW = mix(vec3(spWl), outgoingLight, mix(uSpSat, 1.0, spRd)) * mix(uSpTint, vec3(1.0), spRd) * uSpWorld;
    float spF = pow(1.0 - clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0), uSpRimP);
    float spNz = spN3(vec3(vSw.x * 2.6, vSw.y * 1.9 - uSpT * 0.5, vSw.z * 2.6));
    vec3 spOwn = mix(uSpGlow * pow(max(spL, 0.0), uSpCrush), spP * uSpRedGlow, spRd);
    vec3 spRm = mix(uSpRim * mix(0.12, 1.0, smoothstep(0.015, 0.16, spL)), spP * 0.9, spRd);
    outgoingLight = spW + (spOwn * (0.8 + 0.4 * spNz) + spRm * spF * (0.5 + spNz)) * uSpK;
    float spBd = uSpDie.z > 0.0 ? uSpDie.z : uSpFeet;
    float spFd = ((uSpDie.w > 1.5 ? length(vSw - uSpF) - uSpA.x : dot(vSw - uSpF, uSpA)) + (spNz - 0.5) * spBd * 0.8) / spBd;
    if (uSpDie.x > 0.0 || uSpDie.y > 0.0) { float spCk = 1.0 - abs(spN3(vSw * 7.0) * 2.0 - 1.0);
      outgoingLight = mix(outgoingLight, vec3(0.03, 0.027, 0.025) * (0.6 + 0.8 * spNz), uSpDie.x);
      outgoingLight += uSpDieC * uSpDie.y * (smoothstep(0.93, 0.98, spCk) * uSpDie.x * 0.8 + (1.0 - smoothstep(0.0, 1.0, spFd)) * 1.4 * min(uSpDie.w, 1.0)); }
    diffuseColor.a *= smoothstep(0.0, 1.0, spFd);
    if (diffuseColor.a < 0.02) discard; }
`;
    /* (R97: A GHOST'S END, its own two uniforms: `uSpDie` (x how far it has turned to charcoal; y the glow of its embers, in its
       cracks and along the edge where it is going; z the width of that edge, 0 the kind's own feet; w 1 while that edge is the end's) and `uSpDieC` that glow's
       colour. Both nothing until it ends: with uSpDie all zero every line of the look computes exactly what it did) */
    /* (a kind's numbers as uniforms, one set shared by every material of that kind; a ghost's own: where its feet are,
       which way its body runs, how bright its own light is this instant) */
    function spiritKind(kind) { const Q = SPIRIT[kind]; if (!Q.U) Q.U = { uSpWorld: { value: 0 }, uSpSat: { value: 0 }, uSpCrush: { value: 1 }, uSpRimP: { value: 2 }, uSpRed: { value: 0 }, uSpFeet: { value: 0.4 },
        uSpTint: { value: new THREE.Color() }, uSpGlow: { value: new THREE.Color() }, uSpRim: { value: new THREE.Color() }, uSpRedGlow: { value: new THREE.Color() } };
      const U = Q.U; U.uSpWorld.value = Q.world; U.uSpSat.value = Q.sat; U.uSpCrush.value = Q.crush; U.uSpRimP.value = Q.rimP; U.uSpRed.value = Q.red; U.uSpFeet.value = Q.feet;
      U.uSpTint.value.setRGB(Q.tint[0], Q.tint[1], Q.tint[2]); U.uSpGlow.value.setRGB(Q.glow[0], Q.glow[1], Q.glow[2]); U.uSpRim.value.setRGB(Q.rim[0], Q.rim[1], Q.rim[2]); U.uSpRedGlow.value.setRGB(Q.redGlow[0], Q.redGlow[1], Q.redGlow[2]);
      return U; }
    const spiritOwn = () => ({ uSpF: { value: new THREE.Vector3(0, -99, 0) }, uSpA: { value: new THREE.Vector3(0, 1, 0) }, uSpK: { value: 1 },
                                uSpDie: { value: new THREE.Vector4(0, 0, 0, 0) }, uSpDieC: { value: new THREE.Color(1, 0.4, 0.1) } });
    function spiritPaint(kind, list, own) { const KU = spiritKind(kind); for (const m of list) { if (!m || m.userData.spirit54) continue; m.userData.spirit54 = 1;
      if (!m.isMeshStandardMaterial) { console.warn('e5c4: a ghost\'s paint is not a lit standard material (' + m.type + '): its spirit look is not laid'); continue; }
      m.roughness = Math.max(m.roughness, 0.9); m.metalness = 0; m.envMapIntensity = 0.3;
      const prev = m.onBeforeCompile, pk = m.customProgramCacheKey;
      m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r);
        const at = '#include <opaque_fragment>', vt = '#include <project_vertex>';
        if (sh.fragmentShader.indexOf(at) < 0 || sh.vertexShader.indexOf(vt) < 0) { console.warn('e5c4: the spirit look found no line to write at (three changed?)'); return; }
        Object.assign(sh.uniforms, KU, own, { uSpT: spiritT });
        sh.vertexShader = 'varying vec3 vSw;\n' + sh.vertexShader.replace(vt, vt + '\n  vSw = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = SP_GLSL + sh.fragmentShader.replace(at, SP_MAIN + at); };
      m.customProgramCacheKey = function () { return (pk ? pk.call(this) : '') + ':spirit54'; };
      m.needsUpdate = true; } }
    /* its cold glow, the mist at its feet and its light on the ground (one soft picture, pale at its middle); the point
       of light an eye is */
    const haloTex54 = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 2, 64, 64, 63);
      g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.25, 'rgba(255,255,255,0.5)'); g.addColorStop(0.55, 'rgba(255,255,255,0.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    /* (the mist: uneven, sixty soft dabs wider than tall from a stream of its own) */
    const mistTex54 = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); let q = 7331; const rnd = () => ((q = (q * 9301 + 49297) % 233280) / 233280);
      for (let i = 0; i < 60; i++) { const px = 128 + (rnd() - 0.5) * 150 * Math.sqrt(rnd()), py = 70 + (rnd() - 0.5) * 44, r = 14 + rnd() * 30, g = x.createRadialGradient(px, py, 0, px, py, r);
        g.addColorStop(0, 'rgba(255,255,255,' + (0.05 + rnd() * 0.09).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); }
      const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const eyeTex54 = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0.5, 32, 32, 31);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.16, 'rgba(255,255,255,0.9)'); g.addColorStop(0.4, 'rgba(255,255,255,0.22)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const poolG54 = new THREE.PlaneGeometry(1, 1); owned.push(poolG54);
    const SP_COLD = 0x9fc4ee;
    function spiritMake(G) { const Q = SPIRIT[G.kind]; G.U = G.U || spiritOwn();
      const mk = (map, color, blend, ro) => { const m = new THREE.SpriteMaterial({ map, color, blending: blend, depthWrite: false, transparent: true, fog: true, opacity: 0 }); mats.push(m);
        const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = ro; world.add(sp); return sp; };
      /* [its cold glow behind it, the mist at its feet]; its light on the ground under it */
      G.au = [mk(haloTex54, G.kind === 'redlady' ? 0xc8607a : SP_COLD, THREE.AdditiveBlending, 1), mk(mistTex54, 0xb9cfe8, THREE.NormalBlending, 6)];
      /* (the soldier has no head: where it was, a pale breath rises from his collar, again and again) */
      if (G.kind === 'soldier') G.au.push(mk(mistTex54, 0xd4e4f6, THREE.NormalBlending, 6));
      { const pmat = new THREE.MeshBasicMaterial({ map: haloTex54, color: G.kind === 'redlady' ? 0xb8566a : SP_COLD, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); mats.push(pmat);
        const q = new THREE.Mesh(poolG54, pmat); q.rotation.x = -Math.PI / 2; q.renderOrder = 2; q.visible = false; q.frustumCulled = false; world.add(q); G.gp = q; }
      G.ey = Q.eye ? [mk(eyeTex54, Q.eye, THREE.AdditiveBlending, 7), mk(eyeTex54, Q.eye, THREE.AdditiveBlending, 7)] : null; if (G.ey) for (const sp of G.ey) sp.material.fog = false; G.pm = G.pm || null; }
    const _spA = new THREE.Vector3(), _spF = new THREE.Vector3(), _spR = new THREE.Vector3(), _spQ = new THREE.Quaternion();
    /* laid where the ghost now is (the end of ghostPlace): its glow BEHIND it from his eye, so the body is drawn on it;
       the mist over its feet; its light on the ground under it; its eyes at its face; where its feet come out of
       nothing; its own light unsteady */
    function spiritAt(G) {
      if (!G.au) return;
      const Q = SPIRIT[G.kind], shown = G.on && G.st !== 'hid' && (G.P ? G.P.group.visible : G.g.visible), k = (shown ? (G.fade == null ? 1 : G.fade) : 0) * (G.die ? 1 - G.die.aura : 1), t = RG.t + (G.ph || 0);
      const ax = G.c1[0] - G.c0[0], ay = G.c1[1] - G.c0[1], az = G.c1[2] - G.c0[2], al = Math.hypot(ax, ay, az) || 1;
      const mx = (G.c0[0] + G.c1[0]) / 2, my = (G.c0[1] + G.c1[1]) / 2, mz = (G.c0[2] + G.c1[2]) / 2, hgt = Math.max(1.3, Math.min(2.1, al * (G.P ? 1.05 : 1.15)));
      const ex = yaw.position.x, ez = yaw.position.z, dx = mx - ex, dz = mz - ez, dl = Math.hypot(dx, dz) || 1, bx = dx / dl, bz = dz / dl;
      /* (its own numbers in its shader: the low end of its body's line and the line's way; its light breathing and catching) */
      spiritT.value = RG.t;
      const stood = !!G.P && !G.air, gyy = stood ? gy54(G.d) + (G.y || 0) : 0;
      { const U = G.U, f0 = Q.foot;
        if (stood) { U.uSpA.value.set(0, 1, 0); U.uSpF.value.set(G.c0[0], gyy, G.c0[2]); }
        else { U.uSpA.value.set(ax / al, ay / al, az / al); U.uSpF.value.set(G.c0[0] + ax / al * f0, G.c0[1] + ay / al * f0, G.c0[2] + az / al * f0); }
        U.uSpK.value = 0.9 + 0.1 * Math.sin(t * 2.3) + 0.16 * Math.sin(t * 17) * Math.sin(t * 5.3 + 1); }
      if (G.die) dieShade(G);
      const fx = stood ? mx : G.c0[0] + ax / al * Q.foot, fy = stood ? gyy : G.c0[1] + ay / al * Q.foot, fz = stood ? mz : G.c0[2] + az / al * Q.foot, low = fy - (G.air ? -99 : gy54(G.d)) < 0.6;
      { const sp = G.au[0], on = k > 0.01 && Q.halo > 0; sp.visible = on;
        if (on) { const sz = hgt * 1.75 * (1 + 0.05 * Math.sin(t * 1.3)); sp.position.set(mx + bx * 0.5, my + 0.1, mz + bz * 0.5); sp.scale.set(sz * 0.8, sz, 1); sp.material.opacity = Q.halo * k * (0.85 + 0.15 * Math.sin(t * 3.1)); } }
      { const sp = G.au[1], on = k > 0.01 && Q.mist > 0 && low; sp.visible = on;
        if (on) { sp.position.set(fx - bx * 0.18, fy + 0.2, fz - bz * 0.18); sp.scale.set(hgt * 1.2 * (1 + 0.08 * Math.sin(t * 0.7)), hgt * 0.5, 1); sp.material.rotation = Math.sin(t * 0.4) * 0.1; sp.material.opacity = Q.mist * k; } }
      { const q = G.gp, on = k > 0.01 && Q.pool > 0 && low; q.visible = on;
        if (on) { q.position.set(fx, gy54(G.d) + 0.035, fz); const sz = 2.9 * (1 + 0.06 * Math.sin(t * 2.3)); q.scale.set(sz, sz, 1); q.material.opacity = Q.pool * k * (0.8 + 0.2 * Math.sin(t * 17) * Math.sin(t * 5.3 + 1)); } }
      if (G.au[2]) { const sp = G.au[2], on = k > 0.01; sp.visible = on;
        if (on) { const u = ((t * 0.42) % 1 + 1) % 1; sp.position.set(G.c1[0], G.c1[1] + 0.06 + 0.3 * u, G.c1[2]); sp.scale.set(0.34 + 0.3 * u, 0.3 + 0.34 * u, 1); sp.material.rotation = 0.6 * Math.sin(t * 0.3); sp.material.opacity = 0.7 * k * Math.sin(Math.PI * u); } }
      if (G.ey) { let ok = k > 0.01 && !(G.die && !G.die.eyes); const E = Q;
        if (ok && G.P) { const P = G.P; ok = !!(P.ready && P.head && P.headRest);
          if (ok) { P.head.getWorldPosition(_spA); P.head.getWorldQuaternion(_spQ); _spF.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_spQ).normalize(); _spR.set(_spF.z, 0, -_spF.x).normalize();
            const A = E.eyeAt; for (let i = 0; i < 2; i++) { const sg = i ? 1 : -1; G.ey[i].position.set(_spA.x + _spF.x * A[1] + _spR.x * A[2] * sg, _spA.y + A[0] + _spF.y * A[1], _spA.z + _spF.z * A[1] + _spR.z * A[2] * sg); } } }
        else if (ok) { const A = E.eyeAt || [0.035, 0.045, 0.033]; for (let i = 0; i < 2; i++) { _spA.set((i ? 1 : -1) * A[2], RW.pocFace[0] + A[0], RW.pocFace[1] + A[1]); G.g.localToWorld(_spA); G.ey[i].position.copy(_spA); } }
        const dist = Math.hypot(mx - ex, mz - ez), sz = Math.max(E.eyeS, dist * 0.0042);
        for (let i = 0; i < 2; i++) { const sp = G.ey[i]; sp.visible = ok; if (ok) { sp.scale.set(sz, sz, 1); sp.material.opacity = k * (0.8 + 0.2 * Math.sin(t * 11 + i)); } } }
    }
    function spiritOff(G) { if (G.au) for (const sp of G.au) sp.visible = false; if (G.gp) G.gp.visible = false; if (G.ey) for (const sp of G.ey) sp.visible = false; }
    /* a take posed a few times a second (frames missing from a film): `n` poses to a second of the take */
    const stut = (t, n) => Math.round(t * n) / n;

    const POCONGS = [];
    /* (the cord a bundle hangs by in a crown, or is let down on: one thin dark line from its knot up into the leaves) */
    const tieG54 = new THREE.CylinderGeometry(0.011, 0.011, 1, 5), tieM54 = B({ color: 0x17120c }); owned.push(tieG54);
    for (let i = 0; i < 4; i++) {
      const pm = [], own = spiritOwn(), g = stand('w54pocong', 0, -40, 0, 0, { done(m) { m.traverse(q => { if (q.isMesh) { q.frustumCulled = false; for (const mm of [].concat(q.material)) { mm.transparent = true; mm.depthWrite = true; spiritPaint('pocong', [mm], own); pm.push(mm); } q.renderOrder = 3; } }); } });
      const tie = new THREE.Mesh(tieG54, tieM54); tie.visible = false; tie.frustumCulled = false; world.add(tie);
      g.visible = false; POCONGS.push({ kind: 'pocong', id: 'p' + i, g, tie, U: own, on: false, st: 'off', t: 0, s: 0, d: 0, y: 0, lean: 0, fade: 1, fast: false, from: [0, 0, 0], to: [0, 0, 0], hop: 0 });
      spiritMake(POCONGS[i]); POCONGS[i].pm = pm;
    }
    /* THE THREE THAT ARE PEOPLE of the chapter's own machinery (c_cast.js mkPerson; their files: masters/v32.0/people/
       ghosts.sh): each ONE BODY a copy, its take laid at an exact moment by pose() from the game's own clock (P.rate 0: the
       machinery's own step never runs it on), so slow motion slows it and a frame is one picture. No hand of any is bent
       by code (P.ht null). The soldier's far body is his 12,000 file, drawn by the machinery past its own distance */
    function ghostPerson(key, take, skins) {
      const P = mkPerson(key, 0, 0, 0, { y: 0, take, skins: skins || false, noBlob: true, pace: true });
      P.ht = null; P.rate = 0; P.stillTalk = true; P.hidden = true; P.group.visible = false;
      return P;
    }
    const SOLDIERS = []; for (let i = 0; i < 3; i++) SOLDIERS.push({ kind: 'soldier', id: 's' + i, P: ghostPerson('p54gsoldier', 'Walking', { 2: 'p54gsoldierfar' }), on: false, st: 'off', t: 0, s: 0, d: 0, y: 0, lean: 0, fade: 1, rank: i, g0: 0, from: [0, 0, 0], to: [0, 0, 0], walked: 0 });
    const PONTI = { kind: 'pontianak', id: 'pt', P: ghostPerson('p54gpontianak', 'Float'), on: false, st: 'off', t: 0, s: 0, d: 0, y: 0, lean: 0, fade: 1, pass: 0, hp: 2, side: 1, from: [0, 0, 0], to: [0, 0, 0] };
    const LADY = { kind: 'redlady', id: 'ld', P: ghostPerson('p54gredlady', 'Walking'), on: false, st: 'off', t: 0, s: 0, d: 0, y: 0, lean: 0, fade: 1, hp: 3, gap: 0, from: [0, 0, 0], to: [0, 0, 0] };
    const _zgA = new THREE.Vector3(), _zgB = new THREE.Vector3();
    /* a copy's own paint, made its own the first time it is faded (a clone shares its materials: v9.1) */
    function ghostPaint(G) { const out = []; G.P.group.traverse(q => { if (!q.isMesh) return;
      if (!q.userData.own54) { q.material = Array.isArray(q.material) ? q.material.map(m => m.clone()) : q.material.clone(); q.userData.own54 = 1; q.renderOrder = 3; for (const m of [].concat(q.material)) { m.transparent = true; mats.push(m); spiritPaint(G.kind, [m], G.U); } }
      for (const m of [].concat(q.material)) out.push(m); }); return out; }
    /* (its paint made its own as the body lands, under the curtain: never at its first fade, in play) */
    for (const G of SOLDIERS.concat([PONTI, LADY])) { spiritMake(G); whenReady(G.P, () => { G.pm = ghostPaint(G); }); }
    /* (a lighter or fuller body of a ghost's that lands after its first: given its look the frame it lands, under the
       curtain, never at its first appearing in play, where the new paint's program would be built on screen (v14.15):
       read on build 51, the soldier's far body stood unpainted until he was first sent. Run by the world's tick) */
    function spiritKeep() { for (const G of SOLDIERS) spiritKeep1(G); spiritKeep1(PONTI); spiritKeep1(LADY); }
    function spiritKeep1(G) { const P = G.P; if (!P || !P.ready || !P.model) return;
      const n = P.model.children.length + (P.lv[0] ? 100 : 0) + (P.lv[2] ? 1000 : 0) + (P.lv[3] ? 10000 : 0); if (n === G.lvN) return; G.lvN = n;
      G.pm = ghostPaint(G); const k = G.fade == null ? 1 : G.fade; for (const m of G.pm) m.opacity = k; }
    function ghostFade(G, k) { G.fade = k;
      if (G.P) { if (G.P.ready) { G.pm = ghostPaint(G); for (const m of G.pm) m.opacity = k; } return; }
      const m = G.g.userData.model; if (!m) return; m.traverse(q => { if (q.isMesh) for (const mm of [].concat(q.material)) mm.opacity = k; }); }
    /* A BODY'S HEAD READ IN THE BODY'S OWN FRAME, as its take has it at this moment (after pose()): how far it leads the
       body's own spot (`lead`), which way that lead points from the body's front (`hdir`, to its left), how high it rides
       (`hy`). A strike is composed on these (headTo, below), so a take that crouches, leans or turns as it lunges still
       brings its face to his */
    function ghMeasure(G) { const P = G.P; if (!P || !P.ready || !P.head) return;
      P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_zgA); P.group.worldToLocal(_zgA);
      G.lead = Math.hypot(_zgA.x, _zgA.z); G.hdir = Math.atan2(_zgA.x, _zgA.z); G.hy = _zgA.y;
      if (P.hips) { P.hips.getWorldPosition(_zgB); P.group.worldToLocal(_zgB); G.hipz = _zgB.z; } }
    /* THE HEAD BROUGHT TO HIS FACE: where a body's spot must stand, at the share `e` of its strike, for its head to end
       `hd` metres ahead of the lens and `drop` under his eye line (it rises off the ground for it where its take is low:
       a ghost comes UP at a face) */
    function headTo(G, e, hd, drop) { const lead = G.lead != null ? G.lead : 0.4, hy = G.hy != null ? G.hy : 1.3;
      /* (by the line it came on, to what it is after: from the road, the bank, behind; never round to the path in front of him) */
      const T = ghShort(G, hd + lead);
      G.s = G.from[0] + (T[0] - G.from[0]) * e; G.d = G.from[1] + (T[1] - G.from[1]) * e; G.y = G.from[2] + ((RW.eye - drop - hy) - G.from[2]) * e; }
    /* where a ghost is drawn; the line of its body a breath can land on (c0 to c1); where its ring stands (at); and its
       FACE (what the lens turns to as it strikes): for a body, read from its own head and hips where it is drawn */
    const GH_AT = { soldier: [-0.24, -0.08], pontianak: [-0.1, 0.09], redlady: [-0.2, -0.05] };      // [the ring, the face] from the head joint, metres up
    function ghostPlace(G) {
      /* (UNDER THE TREE he stands turned back, and what comes at him comes from the tree's side: every ghost keeps its own
         numbers, ahead being the smaller s, and is DRAWN the other side of him: RG.mirror) */
      const [x, z] = roadPos(RG.mirror ? 2 * RG.s - G.s : G.s, G.d), gy = G.air ? 0 : gy54(G.d);
      /* it faces what it is after (him, or the one of the nine it goes for); `turn` turns it from that (a back turned); a
         thing crossing his way faces where it is going (`ryFix`) */
      let fx = yaw.position.x, fz = yaw.position.z;
      if (G.tgt && G.tgt.P) { const p = G.tgt.P.group.position; fx = p.x; fz = p.z; }
      const ry = (G.ryFix != null ? G.ryFix : Math.atan2(fx - x, fz - z)) + (G.turn || 0), by = G.y + gy;
      if (!G.c0) { G.c0 = [0, 0, 0]; G.c1 = [0, 0, 0]; G.at = [0, 0, 0]; G.face = [0, 0, 0]; }
      if (G.P) {
        put(G.P, x, z, ry, by);
        if (G.P.ready && G.P.head && G.P.hips) { G.P.group.updateWorldMatrix(true, true); G.P.head.getWorldPosition(_zgA); G.P.hips.getWorldPosition(_zgB);
          const A = GH_AT[G.kind];
          G.c1[0] = _zgA.x; G.c1[1] = _zgA.y; G.c1[2] = _zgA.z;
          G.c0[0] = _zgB.x + (_zgB.x - _zgA.x) * 0.9; G.c0[1] = _zgB.y + (_zgB.y - _zgA.y) * 0.9; G.c0[2] = _zgB.z + (_zgB.z - _zgA.z) * 0.9;
          G.at[0] = _zgA.x; G.at[1] = _zgA.y + A[0]; G.at[2] = _zgA.z; G.face[0] = _zgA.x; G.face[1] = _zgA.y + A[1]; G.face[2] = _zgA.z; spiritAt(G); return; }
        G.c0[0] = x; G.c0[1] = by + 0.2; G.c0[2] = z; G.c1[0] = x; G.c1[1] = by + 1.45; G.c1[2] = z; G.at[0] = x; G.at[1] = by + 1.1; G.at[2] = z; G.face[0] = x; G.face[1] = by + 1.4; G.face[2] = z; spiritAt(G); return;
      }
      G.g.position.set(x, by, z); G.g.rotation.set(G.lean, ry, G.roll || 0, 'YXZ');
      /* (the bundle leans about its foot: its face and its middle go with the lean) */
      const fy = RW.pocFace[0], fz2 = RW.pocFace[1], sl = Math.sin(G.lean), cl = Math.cos(G.lean), sy = Math.sin(ry), cy = Math.cos(ry);
      const ff = fy * sl + fz2 * cl, fu = fy * cl - fz2 * sl, mf = 1.15 * sl, mu = 1.15 * cl;
      G.c0[0] = x; G.c0[1] = by + 0.2; G.c0[2] = z; G.c1[0] = x + sy * 1.72 * sl; G.c1[1] = by + 1.72 * cl; G.c1[2] = z + cy * 1.72 * sl;
      G.at[0] = x + sy * mf; G.at[1] = by + mu; G.at[2] = z + cy * mf; G.face[0] = x + sy * ff; G.face[1] = by + fu; G.face[2] = z + cy * ff;
      if (G.tie) { const up = (G.st === 'hangUp' || G.st === 'lower') && G.tieTop != null && G.g.visible; G.tie.visible = up;
        if (up) { const y0 = G.c1[1] + 0.06, len = Math.max(0.05, G.tieTop - y0); G.tie.position.set(G.c1[0], y0 + len / 2, G.c1[2]); G.tie.scale.set(1, len, 1); } }
      spiritAt(G);
    }
    function ghostShow(G, on) { if (G.P) { G.P.hidden = !on; G.P.group.visible = on && G.P.ready; } else { G.g.visible = on; if (!on) { G.g.position.y = -40; if (G.tie) G.tie.visible = false; } } if (!on) spiritOff(G); }
    function ghostStart(G, o) { Object.assign(G, { on: true, t: 0, y: 0, lean: 0, roll: 0, turn: 0, tgt: null, idle: false, air: false, ryFix: null, solo: false, bound: false, then: null, dropS: null, vaultTo: null, v: 0, chargeAt: null, goAt: null, dir: null, ring0: 0, stations: false, stn: 0, born: null, blinkAt: null, blink: 0, toldV: false, ph: RG.ghosts.length * 1.7 + RG.t }, o); ghostFade(G, 1); ghostShow(G, true); ghostPlace(G); if (!RG.ghosts.includes(G)) RG.ghosts.push(G); voSee(G.kind); return G; }
    /* (a pocong's entrances, the plan's 9.3.2: hopping in down the path; in from the side, `dTo` the line it comes onto;
       up out of the drain or down from the tree's limb, `y0` where it starts and `drop` its lowering; `lying`, a bundle
       in the road that sits up as he reaches it: the first fast one) */
    function ghostSpawn(s, d, fast, o = {}) {
      const G = POCONGS.find(p => !p.on); if (!G) return null;
      const st = o.st || (o.lying ? 'lie' : o.drop ? 'lower' : o.y0 < 0 ? 'rise' : 'come');
      return ghostStart(G, Object.assign({ st, s, d, fast: !!fast, hop: 0, dTo: null, y0: 0, tellAt: 2.4 + rgRnd() * 1.9, tieTop: st === 'hangUp' ? (o.y0 || 0) + 4.3 : st === 'lower' ? (o.y0 || 0) + 2.9 : null }, o, o.lying ? { lean: 1.42, y: 0.16 } : o.y0 ? { y: o.y0 } : null));
    }
    /* a file of three soldiers standing in the footway ahead, one behind another; the pontianak hung high to one side;
       the lady in red standing on the path */
    /* (`side` 1: the file comes onto the path from the road's side; the pontianak's `over`: straight down from overhead,
       at her fast pace from the first; the lady may be stood at a place of the road's own: under lamp B) */
    function soldiersSpawn(s, side = 0) { SOLDIERS.forEach((G, i) => { if (!G.on) { const dT = (i % 2 ? 0.22 : -0.22); ghostStart(G, { st: 'rank', s: s - i * 1.25, d: side ? side * (3.4 + i * 0.5) : dT, dTo: dT, rank: i, walked: 0 }); } }); }
    function pontiSpawn(side, over) { if (!PONTI.on) ghostStart(PONTI, { st: 'hang', s: RG.s - (over ? 8 : RW.hang[0]), d: side * RW.hang[1], y: over ? 5.4 : RW.hang[2], pass: over ? 1 : 0, hp: 2, side: side || 1, over: !!over }); }
    function ladySpawn(sAt, d, stations) { if (!LADY.on) ghostStart(LADY, { st: 'stand', s: sAt != null ? sAt : RG.s - RW.ladyAt, d: d != null ? d : 0.25, hp: RW.ladyHp, walked: 0, stations: !!stations, stn: 0, turn: stations ? Math.PI : 0, idle: !!stations, downT: 0, unseenT: 0, moved: false, calledOut: false }); }
    function ghostGone(G) { if (G.die) dieDone(G); G.on = false; G.st = 'off'; ghostShow(G, false); const i = RG.ghosts.indexOf(G); if (i >= 0) RG.ghosts.splice(i, 1); }
    /* how far a ghost is from what it is after (him, or the one of the nine it goes for), in the road's plane */
    const ghostGap = (G) => { const T = ghTgt(G); return Math.hypot(T[0] - G.s, T[1] - G.d); };

    /* ---------------------------------------------------------------- the golden breath, seen: a burst where it lands and a
       quick streak up to it from under his eyes (no hand, no thing in a hand: R17, R23). Two small textures, drawn once */
    /* (15 Dec 2026, his R57's lesson, seen in ending B's own picture of the breath landing on Ryan's face: a disc with a white
       core ADDED over a pale face and shirt burnt them to white, a white blob where a golden breath was meant. Gold is laid
       OVER what is behind it now, never added, so it stays gold on anything; and it is ragged gold mist, the smoke's own
       wisps, never a round disc) */
    const rgTex = rbWisp(5419);
    const BURSTS = [];
    for (let i = 0; i < 14; i++) {
      const m = new THREE.SpriteMaterial({ map: rgTex, color: 0xffbc48, depthTest: false, depthWrite: false, transparent: true, fog: false, opacity: 0 }); m.toneMapped = false; m.rotation = i * 2.4; mats.push(m);
      const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 9; world.add(sp); BURSTS.push({ sp, t0: -9, size: 1, life: 0.4, drift: [0, 0, 0] });
    }
    function burstAt(p, size, life, drift) {
      const B = BURSTS.reduce((a, b) => (a.t0 <= b.t0 ? a : b));
      B.t0 = RG.t; B.size = size; B.life = life; B.drift = drift || [0, 0.25, 0]; B.sp.position.set(p[0], p[1], p[2]); B.sp.visible = true;
    }
    function burstTick(dt) {
      chantWaveTick();
      for (const B of BURSTS) { if (!B.sp.visible) continue; const u = (RG.t - B.t0) / B.life;
        if (u >= 1 || u < 0) { B.sp.visible = false; B.sp.material.opacity = 0; continue; }
        const k = 0.35 + 0.65 * rgEase(Math.min(1, u * 1.6)); B.sp.scale.setScalar(B.size * k); B.sp.material.opacity = 0.8 * (1 - u) * (1 - u);
        B.sp.position.x += B.drift[0] * dt; B.sp.position.y += B.drift[1] * dt; B.sp.position.z += B.drift[2] * dt; }
    }
    /* ---------------------------------------------------------------- R97: THE MOTES of the ghosts' ends (and of a breath that finds
       nothing): ash, embers, flames, smoke and dust, each a soft dab facing the lens, every one of a kind drawn in ONE call (two
       kinds: laid OVER what is behind, as smoke and ash are; ADDED, as fire is). On the game's clock (a freeze freezes them, slow
       motion slows them), each with its own speed, fall, drag, growth, spin, colour and life; ash comes to rest on the road.
       Tested against the world's depth (a trunk hides what is behind it), never written into it; colours the picture's own, as
       the bursts' are (no tone mapping). Built with the world, so the curtain warms its program; idle, nothing is drawn */
    const DFX_N = 260;
    const DFX = [false, true].map((add) => {
      const base = new THREE.PlaneGeometry(1, 1), geo = new THREE.InstancedBufferGeometry();
      geo.index = base.index; geo.setAttribute('position', base.getAttribute('position')); geo.setAttribute('uv', base.getAttribute('uv'));
      const aP = new THREE.InstancedBufferAttribute(new Float32Array(DFX_N * 3), 3), aC = new THREE.InstancedBufferAttribute(new Float32Array(DFX_N * 4), 4), aS = new THREE.InstancedBufferAttribute(new Float32Array(DFX_N * 2), 2);
      for (const A of [aP, aC, aS]) A.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('iP', aP); geo.setAttribute('iC', aC); geo.setAttribute('iS', aS); geo.instanceCount = 0; owned.push(geo, base);
      const mat = new THREE.ShaderMaterial({ uniforms: { map: { value: add ? haloTex54 : rgTex } }, transparent: true, depthWrite: false, depthTest: true, fog: false,
        blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
        vertexShader: 'attribute vec3 iP; attribute vec4 iC; attribute vec2 iS; varying vec2 vU; varying vec4 vC;\nvoid main() { vU = uv; vC = iC; vec4 mv = modelViewMatrix * vec4(iP, 1.0); float c = cos(iS.y), s = sin(iS.y);\n  mv.xy += vec2(position.x * c - position.y * s, position.x * s + position.y * c) * iS.x; gl_Position = projectionMatrix * mv; }',
        fragmentShader: 'uniform sampler2D map; varying vec2 vU; varying vec4 vC;\nvoid main() { vec4 t = texture2D(map, vU); float a = vC.a * t.a; if (a < 0.004) discard; gl_FragColor = vec4(vC.rgb * t.rgb, a); }' });
      mats.push(mat);
      const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; mesh.renderOrder = add ? 9 : 8; world.add(mesh);
      return { geo, aP, aC, aS, list: [] };
    });
    function dfx(add, o) { const P = DFX[add ? 1 : 0]; if (P.list.length >= DFX_N) return;
      P.list.push(Object.assign({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 0, drag: 0, s0: 0.2, s1: 0.4, r: 0, vr: 0, c: [1, 1, 1], a0: 1, fin: 0.15, fout: 1, life: 1, t0: RG.t, floor: null }, o)); }
    function dfxTick(dt) {
      for (const P of DFX) { const L = P.list, ap = P.aP.array, ac = P.aC.array, as = P.aS.array; let n = 0;
        for (let i = L.length - 1; i >= 0; i--) { const q = L[i], u = (RG.t - q.t0) / q.life;
          if (u >= 1) { L[i] = L[L.length - 1]; L.pop(); continue; }
          if (u < 0) continue;
          if (dt > 0) { q.vy += q.g * dt; const dr = Math.exp(-q.drag * dt); q.vx *= dr; q.vy *= dr; q.vz *= dr; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.r += q.vr * dt;
            if (q.floor != null && q.y < q.floor) { q.y = q.floor; q.vy = 0; q.vx *= 0.3; q.vz *= 0.3; q.vr *= 0.3; } }
          const a = q.a0 * Math.min(1, u / q.fin) * Math.pow(1 - u, q.fout);
          ap[n * 3] = q.x; ap[n * 3 + 1] = q.y; ap[n * 3 + 2] = q.z; ac[n * 4] = q.c[0]; ac[n * 4 + 1] = q.c[1]; ac[n * 4 + 2] = q.c[2]; ac[n * 4 + 3] = a;
          as[n * 2] = q.s0 + (q.s1 - q.s0) * u; as[n * 2 + 1] = q.r; n++; }
        if (n || P.geo.instanceCount) { P.aP.needsUpdate = true; P.aC.needsUpdate = true; P.aS.needsUpdate = true; }
        P.geo.instanceCount = n; }
      shredTick(); }
    function dfxClear() { for (const P of DFX) { P.list.length = 0; P.geo.instanceCount = 0; } shredClear(); }

    /* ================================================================ R97 (16 Dec 2026, his tick "Every clear hits hard": "a split-second
       freeze on every clear, and each ghost dies its own way with its own scream: the pocong's cloth collapsing empty, the
       soldier crumbling to ash, the pontianak's hair burning off, the lady in red going up in red smoke"). EACH END, on the
       game's clock (a freeze freezes it; a probe's hold lays it at an instant):
         THE POCONG: knocked a step back, it folds: the cloth falls in on itself as if nothing were ever in it and slumps flat on
           the road with a soft burst of dust, its knot last; what was in it leaves as a dark breath; the empty cloth lies a
           moment and is gone.
         A SOLDIER: thrown back a stagger, his arms flying wide, he turns to charcoal with embers in its cracks; then he crumbles
           from the collar down, ash pouring off him to the road, a few embers rising; a little dark ash lies where he stood.
         THE PONTIANAK: flung up and back, she catches fire at the head: the flame runs down her hair and her body, flames and
           embers flying up and black smoke over her, until nothing of her is left.
         THE LADY IN RED: knocked back, she goes up from her feet in red smoke that rises turning and thins away.
       Each kind's own scream from where it is (sound/sfx.json: u54dpoc, u54dsol, u54dpon, u54dlady). Its cold glow, mist and
       eyes go out as it starts: what is left is a thing ending. Thrown no further than a stagger (the old end threw every kind
       three or four metres up and away, the same arc for all) */
    const DIE = { pocong: { secs: 1.45, cry: 'u54dpoc' }, soldier: { secs: 1.65, cry: 'u54dsol' }, pontianak: { secs: 1.55, cry: 'u54dpon' }, redlady: { secs: 1.9, cry: 'u54dlady' } };
    function ghostDie(G, o = {}) {
      const aw = ghAway(G), k = G.kind, j = o.j || 0, push = k === 'pocong' ? 0.75 : k === 'soldier' ? 1.25 : k === 'pontianak' ? 1.4 : 0.9;
      G.st = 'back'; G.t = -(o.delay || 0); G.idle = false; G.ryFix = null; G.popped = false; G.from = [G.s, G.d, G.y || 0];
      G.to = [G.s + aw[0] * push - aw[1] * j * 0.3, G.d + aw[1] * push + aw[0] * j * 0.3, k === 'pontianak' ? Math.max(0.6, (G.y || 0) - 0.3) : 0];   // (she sinks as she burns: thrown up, she burnt behind the top of the screen)
      G.die = { quiet: !!o.quiet, cried: false, dust: false, aura: 0, eyes: true, plane: null, sphere: null, ch: 0, em: 0, band: 0, col: [1, 0.4, 0.1], sp: 0, shred: 0 };
    }
    /* (one end's frame: false while it lasts; true the frame it is over and the ghost gone) */
    function dieTick(G, dt) {
      if (!G.die) { const t0 = G.t; ghostDie(G); G.t = t0; }              // (a probe that lays one mid-end: from where it is, at its time)
      const D = G.die, T = G.t;
      if (T < 0) return false;                                           // (a chant's wave reaches the far ones a moment later)
      if (!D.cried) { D.cried = true; if (!D.quiet) { const p = G.at || G.c1; sfx54(DIE[G.kind].cry, 0.95, p ? panTo(p[0], p[2]) : 0); } }
      D.aura = rg01(T / 0.3); D.eyes = T < 0.08;
      DIE_FN[G.kind](G, D, T, dt);
      if (T >= DIE[G.kind].secs) { ghostGone(G); return true; }
      return false;
    }
    function dieDone(G) { if (G.g) G.g.scale.set(1, 1, 1); G.roll = 0; if (G.U && G.U.uSpDie) G.U.uSpDie.value.set(0, 0, 0, 0); G.die = null; G.popped = false; }
    /* (laid on its look after spiritAt has said where its feet are: the edge it is going by, how charred, how its embers glow) */
    function dieShade(G) { const D = G.die, U = G.U; if (!D || !U || !U.uSpDie) return;
      /* (R98: the pocong's, from its knot) */
      if (D.sphere) { U.uSpF.value.set(D.sphere[0], D.sphere[1], D.sphere[2]); U.uSpA.value.set(D.sphere[3], 0, 0); }
      else if (D.plane) { U.uSpF.value.set(D.plane[0], D.plane[1], D.plane[2]); U.uSpA.value.set(D.plane[3], D.plane[4], D.plane[5]); }
      /* (all of it in the light until its end begins: no feet coming out of nothing) */
      else if (G.kind === 'pocong') { U.uSpF.value.set(0, -99, 0); U.uSpA.value.set(0, 1, 0); }
      U.uSpDie.value.set(D.ch, D.em, D.sphere || D.plane ? D.band : 0, D.sphere ? 2 : D.plane ? 1 : 0); U.uSpDieC.value.setRGB(D.col[0], D.col[1], D.col[2]); }
    /* (uSpDie.w: the edge glows only where the END is, never along the feet's own fade: build 109's picture had his feet alight) */
    /* (16 Dec 2026, their first pictures, build 108a: the pocong squashed down its height read as a pancake, a cartoon, not a cloth
       with nothing in it; the soldier's embers came out as cream blotches, the tone mapping washing a bright orange to cream; the
       lady thrown flat in the air by BeHit_FlyUp with her smoke left on the road under her. So: the pocong slumps and FALLS ON ITS
       SIDE, emptying flat as it lands; his embers are thin veins and dimmer; she recoils standing and goes up along her own body) */
    const DIE_FN = {
      /* (R98, 16 Dec 2026, Chad: "the pocong dying animation looks so lame, cant you do a better one?") THE SHROUD UNBOUND: a pocong is
         a soul held in its burial cloth by the ties nobody undid. His breath takes it a step back and lifts it a little off the
         road; the knot at its head bursts in gold; the cloth comes apart FROM THE KNOT OUTWARD, a gold edge going down it (the
         shader's sphere, uSpDie.w 2: cloth, never charred), strips of it peeling away at that edge, curling up and burning from
         their ends; soft white lights rise from where it stood: what was held in it let go. Its own scream, as before */
      pocong(G, D, T, dt) {
        const k1 = rg01(T / 0.16), e1 = 1 - (1 - k1) * (1 - k1), lift = Math.sin(Math.PI * rg01(T / 0.9)) * 0.16 * (1 - rg01((T - 0.9) / 0.4));
        G.s = G.from[0] + (G.to[0] - G.from[0]) * e1; G.d = G.from[1] + (G.to[1] - G.from[1]) * e1;
        /* (one met in the air comes down to the road, and is lifted a little) */
        G.y = G.from[2] * (1 - rgEase(rg01(T / 0.35))) + lift;
        G.lean = -0.22 * Math.sin(Math.PI * rg01(T / 0.5)); G.roll = 0;
        if (G.g) G.g.scale.set(1, 1, 1);
        const kn = [G.c1[0], G.c1[1] + 0.06, G.c1[2]], q = rg01((T - 0.08) / 1.12), R = 2.05 * Math.pow(q, 1.25);
        D.sphere = [kn[0], kn[1], kn[2], R]; D.band = 0.2; D.ch = 0; D.em = 0.85; D.col = [0.95, 0.66, 0.26];
        /* (the knot bursts) */
        if (!D.dust) { D.dust = true; pocKnot(G, kn); }
        /* the strips: each comes away as the edge passes its height, round the body in turn */
        for (let j = 0; j < SHRED_N; j++) { if (D.shred & (1 << j)) continue; const yj = kn[1] - 0.18 - j * 0.15; if (R < kn[1] - yj) break; D.shred |= 1 << j; shredGo(G, j, yj); }
        if (T > 0.22) pocMotes(G, kn, R, dt);
        ghostFade(G, 1 - rg01((T - 1.15) / 0.3));
      },
      soldier(G, D, T, dt) {
        const k1 = rg01(T / 0.5), e1 = 1 - (1 - k1) * (1 - k1);
        G.s = G.from[0] + (G.to[0] - G.from[0]) * e1; G.d = G.from[1] + (G.to[1] - G.from[1]) * e1;
        pose(G.P, 'Shot_and_Fall_Backward', 0.75 + 0.5 * e1);                   // (thrown back, his arms flying wide; held there as he crumbles)
        D.ch = rg01(T / 0.35); D.em = 0.9; D.col = [1, 0.3, 0.05];
        const q = rg01((T - 0.5) / 0.95);
        if (q > 0) { const top = G.c1[1] + 0.22, bot = gy54(G.d) - 0.08, hY = top + (bot - top) * rgEase(q);
          D.plane = [G.c0[0], hY, G.c0[2], 0, -1, 0]; D.band = 0.14; D.em = 1.0; ashFall(G, hY, dt); }
        if (T >= 1.35 && !D.dust) { D.dust = true; ashPile(G); }
      },
      pontianak(G, D, T, dt) {
        const k1 = rg01(T / 0.45), e1 = 1 - (1 - k1) * (1 - k1);
        G.s = G.from[0] + (G.to[0] - G.from[0]) * e1; G.d = G.from[1] + (G.to[1] - G.from[1]) * e1; G.y = G.from[2] + (G.to[2] - G.from[2]) * e1;
        pose(G.P, 'Hit_Reaction', 0.1 + 0.55 * rg01(T / 0.6));
        const q = rg01((T - 0.12) / 1.15);
        if (q > 0) { const ax = G.c1[0] - G.c0[0], ay = G.c1[1] - G.c0[1], az = G.c1[2] - G.c0[2], al = Math.hypot(ax, ay, az) || 1, ux = ax / al, uy = ay / al, uz = az / al;
          const m = 0.55 + (-(al + 0.4) - 0.55) * q, f = [G.c1[0] + ux * m, G.c1[1] + uy * m, G.c1[2] + uz * m];      // (along her own line, from over her hair to past her feet)
          D.plane = [f[0], f[1], f[2], -ux, -uy, -uz]; D.band = 0.2; D.ch = 0.55 * q; D.em = 1.1; D.col = [1, 0.42, 0.1]; fireAt(G, f, dt); }
      },
      redlady(G, D, T, dt) {
        const k1 = rg01(T / 0.4), e1 = 1 - (1 - k1) * (1 - k1), q = rg01((T - 0.32) / 1.1);
        G.s = G.from[0] + (G.to[0] - G.from[0]) * e1; G.d = G.from[1] + (G.to[1] - G.from[1]) * e1; G.y = 0.35 * rgEase(q);   // (she lifts as she goes up)
        pose(G.P, 'Hit_Reaction', 0.1 + 0.45 * rg01(T / 0.45));               // (she recoils standing, and is held there)
        if (q > 0) { const ax = G.c1[0] - G.c0[0], ay = G.c1[1] - G.c0[1], az = G.c1[2] - G.c0[2], al = Math.hypot(ax, ay, az) || 1, ux = ax / al, uy = ay / al, uz = az / al;
          const m = -0.12 + (al + 0.55) * rgEase(q), f = [G.c0[0] + ux * m, G.c0[1] + uy * m, G.c0[2] + uz * m];    // (from under her feet, up her own line, past her head)
          D.plane = [f[0], f[1], f[2], ux, uy, uz]; D.band = 0.24; D.em = 0.9; D.col = [0.8, 0.05, 0.09]; redSmoke(G, f, dt); }
      },
    };
    /* the pocong come down on its side: dust thrown out along it on the road, and a dark breath leaving it */
    /* (R98) THE KNOT BURSTS: a gold flash at its head, gold sparks thrown up and out, a few white scraps of the tie */
    function pocKnot(G, kn) {
      burstAt(kn, 1.5, 0.45, [0, 0.35, 0]);
      for (let i = 0; i < 16; i++) { const a = dRnd() * 6.283, v = 1.2 + dRnd() * 1.6, up = 0.6 + dRnd() * 1.4;
        dfx(true, { x: kn[0], y: kn[1], z: kn[2], vx: Math.cos(a) * v, vy: up, vz: Math.sin(a) * v, g: -2.2, drag: 1.6, s0: 0.07 + dRnd() * 0.04, s1: 0.015, c: [1.0, 0.72, 0.3], a0: 1, fin: 0.03, life: 0.45 + dRnd() * 0.4 }); }
      for (let i = 0; i < 7; i++) { const a = dRnd() * 6.283, v = 0.4 + dRnd() * 0.7;
        dfx(false, { x: kn[0] + Math.cos(a) * 0.05, y: kn[1], z: kn[2] + Math.sin(a) * 0.05, vx: Math.cos(a) * v, vy: 0.7 + dRnd() * 0.6, vz: Math.sin(a) * v, g: -0.9, drag: 1.4,
          s0: 0.06 + dRnd() * 0.04, s1: 0.05, c: [0.62, 0.6, 0.55], a0: 0.95, fin: 0.04, fout: 0.8, life: 0.8 + dRnd() * 0.5, r: dRnd() * 6.3, vr: (dRnd() - 0.5) * 12 }); }
      if (kit && kit.buzz) kit.buzz([18]); }
    /* (R98) WHAT WAS HELD IN IT, LET GO: soft white lights rising from the gold edge as it goes down it, and from where it stood */
    function pocMotes(G, kn, R, dt) { const D = G.die; D.sp += dt * 34;
      const y = Math.max(G.c0[1] + 0.1, kn[1] - R * 0.92);
      while (D.sp >= 1) { D.sp -= 1; const a = dRnd() * 6.283, r = 0.1 + dRnd() * 0.18;
        dfx(true, { x: kn[0] + Math.cos(a) * r, y: y + (dRnd() - 0.3) * 0.25, z: kn[2] + Math.sin(a) * r, vx: Math.cos(a) * 0.12, vy: 0.45 + dRnd() * 0.5, vz: Math.sin(a) * 0.12, g: 0.15, drag: 0.6,
          s0: 0.05 + dRnd() * 0.05, s1: 0.02, c: [0.78, 0.82, 0.9], a0: 0.85, fin: 0.12, life: 1.3 + dRnd() * 0.7 }); } }
    /* (R98) THE STRIPS OF ITS SHROUD: ten long thin strips (a cloth's soft edges across them), each coming away at the gold edge where
       it passes, its free end going out and up round the body while its other end is still on it, so it peels; then it is all off,
       curling up and burning from its free end, gold at the burn, until nothing is left. Every point a function of the game's
       clock from its start (RG.t), drawn by one small program; a probe that lays an end at an instant gets the same strips */
    const SHRED_N = 10, SHRED_SEG = 10;
    const SHRED = (() => { const L = [];
      const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
        vertexShader: 'attribute vec4 c4; varying vec4 vC; varying vec2 vU;\nvoid main() { vC = c4; vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'varying vec4 vC; varying vec2 vU;\nvoid main() { float e = smoothstep(0.0, 0.32, vU.y) * smoothstep(1.0, 0.68, vU.y); float a = vC.a * e; if (a < 0.004) discard; gl_FragColor = vec4(vC.rgb, a); }' });
      mats.push(mat);
      for (let i = 0; i < SHRED_N; i++) { const n = (SHRED_SEG + 1) * 2, g = new THREE.BufferGeometry();
        const pos = new Float32Array(n * 3), c4 = new Float32Array(n * 4), uv = new Float32Array(n * 2), idx = [];
        for (let k = 0; k <= SHRED_SEG; k++) { uv[k * 4] = k / SHRED_SEG; uv[k * 4 + 1] = 0; uv[k * 4 + 2] = k / SHRED_SEG; uv[k * 4 + 3] = 1;
          if (k < SHRED_SEG) { const a = k * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
        g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('c4', new THREE.BufferAttribute(c4, 4).setUsage(THREE.DynamicDrawUsage));
        g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); owned.push(g);
        const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.visible = false; m.renderOrder = 8; world.add(m);
        L.push({ m, g, pos, c4, on: false }); }
      return L; })();
    function shredGo(G, j, yj) { const S = SHRED[j]; if (!S) return;
      const a = j * 2.399 + (dRnd() - 0.5) * 0.5, ax = G.c0[0], az = G.c0[2];
      Object.assign(S, { on: true, t0: RG.t, cx: ax, cz: az, y0: yj, th: a, r0: 0.2 + dRnd() * 0.05, sg: j % 2 ? 1 : -1, w: 0.075 + dRnd() * 0.04, tw: dRnd() * 6.3, out: 0.7 + dRnd() * 0.5, up: 0.45 + dRnd() * 0.35 }); }
    const _shE = new THREE.Vector3();
    function shredAt(S, tau, o) { if (tau <= 0) tau = 0;
      const th = S.th + S.sg * (2.0 * tau + 1.4 * tau * tau), r = S.r0 + S.out * tau + 0.35 * tau * tau, y = S.y0 + S.up * tau + 0.85 * tau * tau;
      o[0] = S.cx + Math.cos(th) * r; o[1] = y; o[2] = S.cz + Math.sin(th) * r; return o; }
    function shredTick() {
      let any = false; camera.getWorldPosition(_shE); const p0 = [0, 0, 0], p1 = [0, 0, 0];
      for (const S of SHRED) { if (!S.on) { if (S.m.visible) S.m.visible = false; continue; }
        const tau = RG.t - S.t0; if (tau < 0) continue;
        if (tau > 1.35) { S.on = false; S.m.visible = false; continue; }
        any = true; const P = S.pos, C = S.c4, burn = (tau - 0.32) / 0.85 * (SHRED_SEG + 3);
        for (let k = 0; k <= SHRED_SEG; k++) {
          shredAt(S, tau - k * 0.05, p0); shredAt(S, tau - k * 0.05 - 0.02, p1);
          let tx = p0[0] - p1[0], ty = p0[1] - p1[1], tz = p0[2] - p1[2]; if (Math.hypot(tx, ty, tz) < 1e-5) { tx = 0; ty = 1; tz = 0; }
          const vx = _shE.x - p0[0], vy = _shE.y - p0[1], vz = _shE.z - p0[2];
          let sx = ty * vz - tz * vy, sy = tz * vx - tx * vz, sz = tx * vy - ty * vx; const sl = Math.hypot(sx, sy, sz) || 1;
          const w = S.w * (0.35 + 0.65 * Math.abs(Math.cos(S.tw + k * 0.55 + tau * 5))) * 0.5 / sl; sx *= w; sy *= w; sz *= w;
          P[k * 6] = p0[0] - sx; P[k * 6 + 1] = p0[1] - sy; P[k * 6 + 2] = p0[2] - sz; P[k * 6 + 3] = p0[0] + sx; P[k * 6 + 4] = p0[1] + sy; P[k * 6 + 5] = p0[2] + sz;
          const gone = k < burn - 1.2, edge = !gone && k < burn + 0.4, fin = rg01(tau / 0.08);
          const r = edge ? 1.0 : 0.6, gg = edge ? 0.62 : 0.58, b = edge ? 0.24 : 0.53, a = gone ? 0 : (edge ? 0.95 : 0.92) * fin;
          for (const o of [k * 8, k * 8 + 4]) { C[o] = r; C[o + 1] = gg; C[o + 2] = b; C[o + 3] = a; } }
        S.g.attributes.position.needsUpdate = true; S.g.attributes.c4.needsUpdate = true; S.m.visible = true; }
      return any; }
    function shredClear() { for (const S of SHRED) { S.on = false; S.m.visible = false; } }
    /* a soldier crumbling: ash pouring off where the edge has reached him (pale enough to be seen at night, a hand's width a
       flake), a grey cloud off the edge, falling to the road and lying there; a few embers up */
    function ashFall(G, hY, dt) { const D = G.die; D.sp += dt * 110;
      const a0 = G.c0, a1 = G.c1, u = rg01((hY - a0[1]) / Math.max(0.3, a1[1] - a0[1])), cx = a0[0] + (a1[0] - a0[0]) * u, cz = a0[2] + (a1[2] - a0[2]) * u, fl = gy54(G.d) + 0.02;
      while (D.sp >= 1) { D.sp -= 1; const a = dRnd() * 6.283, r = 0.08 + dRnd() * 0.18, g = 0.26 + dRnd() * 0.16;
        dfx(false, { x: cx + Math.cos(a) * r, y: hY + (dRnd() - 0.5) * 0.08, z: cz + Math.sin(a) * r, vx: Math.cos(a) * (0.15 + dRnd() * 0.45), vy: -0.1 + dRnd() * 0.5, vz: Math.sin(a) * (0.15 + dRnd() * 0.45),
          g: -6.5, drag: 1.6, s0: 0.07 + dRnd() * 0.08, s1: 0.04, c: [g, g * 0.96, g * 0.92], a0: 0.92, fin: 0.05, fout: 0.6, life: 0.8 + dRnd() * 0.45, r: dRnd() * 6.3, vr: (dRnd() - 0.5) * 9, floor: fl });
        if (dRnd() < 0.16) dfx(false, { x: cx + Math.cos(a) * r * 1.3, y: hY, z: cz + Math.sin(a) * r * 1.3, vx: Math.cos(a) * 0.35, vy: 0.3 + dRnd() * 0.3, vz: Math.sin(a) * 0.35, drag: 1.2,
          s0: 0.25, s1: 0.9 + dRnd() * 0.3, c: [0.32, 0.3, 0.28], a0: 0.32, fin: 0.15, life: 0.9 + dRnd() * 0.4, r: dRnd() * 6.3, vr: (dRnd() - 0.5) * 1.2 });
        if (dRnd() < 0.2) dfx(true, { x: cx + Math.cos(a) * r, y: hY, z: cz + Math.sin(a) * r, vx: (dRnd() - 0.5) * 0.5, vy: 0.5 + dRnd() * 0.9, vz: (dRnd() - 0.5) * 0.5, g: 0.2, drag: 1.1,
          s0: 0.08, s1: 0.02, c: [1.0, 0.42 + dRnd() * 0.2, 0.1], a0: 0.95, fin: 0.05, life: 0.5 + dRnd() * 0.6 }); } }
    function ashPile(G) { const gy = gy54(G.d) + 0.04;
      for (let i = 0; i < 7; i++) dfx(false, { x: G.c0[0] + (dRnd() - 0.5) * 0.5, y: gy + dRnd() * 0.03, z: G.c0[2] + (dRnd() - 0.5) * 0.5, s0: 0.16 + dRnd() * 0.12, s1: 0.22 + dRnd() * 0.14, c: [0.16, 0.15, 0.14], a0: 0.75, fin: 0.25, fout: 2, life: 1.8 + dRnd() * 0.6 });
      for (let i = 0; i < 6; i++) { const a = dRnd() * 6.283; dfx(false, { x: G.c0[0], y: gy + 0.05, z: G.c0[2], vx: Math.cos(a) * 0.7, vy: 0.15, vz: Math.sin(a) * 0.7, drag: 2.4, s0: 0.25, s1: 0.85, c: [0.3, 0.28, 0.26], a0: 0.35, fin: 0.1, life: 1.0 + dRnd() * 0.3 }); } }
    /* the pontianak burning: flames licking up off the edge the fire has reached, embers flying, black smoke over her */
    function fireAt(G, p, dt) { const D = G.die; D.sp += dt * 70;
      while (D.sp >= 1) { D.sp -= 1; const jx = (dRnd() - 0.5) * 0.45, jz = (dRnd() - 0.5) * 0.45, jy = (dRnd() - 0.5) * 0.15;
        dfx(true, { x: p[0] + jx, y: p[1] + jy, z: p[2] + jz, vx: jx * 0.6, vy: 0.9 + dRnd() * 0.8, vz: jz * 0.6, g: 1.4, drag: 1.6, s0: 0.34 + dRnd() * 0.22, s1: 0.06, c: [1.0, 0.48 + dRnd() * 0.22, 0.12], a0: 0.62, fin: 0.12, life: 0.34 + dRnd() * 0.26 });
        if (dRnd() < 0.5) dfx(true, { x: p[0] + jx, y: p[1], z: p[2] + jz, vx: (dRnd() - 0.5) * 1.6, vy: 1.0 + dRnd() * 1.4, vz: (dRnd() - 0.5) * 1.6, g: -0.6, drag: 0.9, s0: 0.06, s1: 0.015, c: [1.0, 0.6, 0.18], a0: 1, fin: 0.04, life: 0.7 + dRnd() * 0.7 });
        if (dRnd() < 0.3) dfx(false, { x: p[0] + jx, y: p[1] + 0.25, z: p[2] + jz, vx: (dRnd() - 0.5) * 0.3, vy: 0.75 + dRnd() * 0.5, vz: (dRnd() - 0.5) * 0.3, drag: 0.7, s0: 0.3, s1: 1.15 + dRnd() * 0.4, c: [0.1, 0.09, 0.09], a0: 0.55, fin: 0.2, life: 1.2 + dRnd() * 0.6, r: dRnd() * 6.3, vr: (dRnd() - 0.5) * 1.2 }); } }
    /* the lady going up: red smoke off the edge as it climbs her (round her own line), turning as it rises and thinning away; a
       red glow as it begins */
    function redSmoke(G, p, dt) { const D = G.die; D.sp += dt * 75;
      while (D.sp >= 1) { D.sp -= 1; const a = dRnd() * 6.283, r = 0.1 + dRnd() * 0.16, tv = 0.5 + dRnd() * 0.4, deep = dRnd() < 0.35;
        dfx(false, { x: p[0] + Math.cos(a) * r, y: p[1] + (dRnd() - 0.5) * 0.08, z: p[2] + Math.sin(a) * r, vx: -Math.sin(a) * tv + Math.cos(a) * 0.15, vy: 0.8 + dRnd() * 0.6, vz: Math.cos(a) * tv + Math.sin(a) * 0.15, drag: 0.6,
          s0: 0.22 + dRnd() * 0.14, s1: 0.75 + dRnd() * 0.45, c: deep ? [0.22, 0.015, 0.03] : [0.46 + 0.12 * dRnd(), 0.03, 0.055], a0: 0.58, fin: 0.12, fout: 1.3, life: 1.2 + dRnd() * 0.6, r: dRnd() * 6.3, vr: (dRnd() - 0.5) * 2.2 }); }
      if (!D.dust) { D.dust = true; for (let i = 0; i < 4; i++) dfx(true, { x: G.c1[0], y: G.c1[1] - 0.45, z: G.c1[2], vx: (dRnd() - 0.5) * 0.4, vy: 0.3, vz: (dRnd() - 0.5) * 0.4, drag: 1.2, s0: 0.5, s1: 1.6, c: [0.9, 0.16, 0.26], a0: 0.4, fin: 0.1, life: 0.55 }); } }
    /* a breath that found nothing: it goes out gold and breaks up grey a few metres off */
    function missFizzle(o, d) { const m = 5.5, x = o[0] + d[0] * m, y = o[1] - 0.1 + d[1] * m, z = o[2] + d[2] * m;
      for (let i = 0; i < 6; i++) dfx(false, { x: x + (dRnd() - 0.5) * 0.4, y: y + (dRnd() - 0.5) * 0.3, z: z + (dRnd() - 0.5) * 0.4, vx: d[0] * 1.2 + (dRnd() - 0.5) * 0.8, vy: 0.15 + dRnd() * 0.3, vz: d[2] * 1.2 + (dRnd() - 0.5) * 0.8, drag: 2.6,
        s0: 0.2 + dRnd() * 0.12, s1: 0.6 + dRnd() * 0.3, c: [0.62, 0.62, 0.6], a0: 0.32, fin: 0.1, life: 0.45 + dRnd() * 0.2, r: dRnd() * 6.3, vr: (dRnd() - 0.5) * 2 }); }
    /* THE CLEAR'S FREEZE (R97): the game's clock all but stopped for a few hundredths of a second of the wall's (its punch held
       on the lens through it, shaken out after); then back to what it was (a PERFECT's slow motion, a struggle's, or none) */
    function rgStop(secs, after) { if (!kit || !kit.railsSlow) return; RG.clrT = RG.t;
      if (RG.stopW > 0 && after == null && RG.stopTo != null) after = RG.stopTo;
      kit.railsSlow(0.05, { secs: 0 }); RG.stopW = Math.max(RG.stopW, secs); RG.stopTo = after; }
    function stopTick(wdt) { if (!(RG.stopW > 0)) return; RG.stopW -= wdt; if (RG.stopW > 0) return; RG.stopW = 0;
      const to = RG.stopTo != null ? RG.stopTo : RG.grab ? 0.32 : RG.slowT > RG.t ? 0.3 : null;
      if (kit && kit.railsSlow) kit.railsSlow(to, { secs: to == null ? 0.07 : 0 }); }
    /* THE STREAK (R97): a clear adds to it and pays (CHANT ALOUD fills faster from the third in a row); a miss or a hit loses it */
    function chantGain(perfect) { const m = 1 + 0.15 * Math.min(6, Math.max(0, RG.streak - 2)); RG.chant = Math.min(1, RG.chant + (perfect ? RN.chantPerfect : RN.chantPer) * m);
      /* (R100: the first time it is full, what it is for) */
      if (RG.chant >= 1 && !RG.chantTold && !RG.boss) { RG.chantTold = true; if (kit && kit.pop) kit.pop(W.rgChantReady, { screen: { sx: 0.5, sy: 0.4 }, tone: 'gold', secs: 3.0, key: 'nine54' }); } }
    function streakLost() { if (RG.streak >= 2) { RG.lostN = RG.streak; RG.lostT = RG.t; } RG.streak = 0; }
    function tapMarkAt(r, k) { if (!r || !Number.isFinite(r.sx)) return; RG.tapFx.push({ x: r.sx, y: r.sy, t0: RG.t, k }); if (RG.tapFx.length > 6) RG.tapFx.shift(); }
    /* WHERE A HIT CAME FROM (R97): the side of him it was first seen on (a pocong, a soldier), or where its strike began (the
       pontianak's dive, the lady's lunge); drawn the other side of him under the tree, as ghostPlace draws them */
    function hurtFrom(G) {
      const src = G.kind === 'pocong' || G.kind === 'soldier' ? (G.seen0 || G.from) : G.from; if (!src) return;
      const [x, z] = roadPos(RG.mirror ? 2 * RG.s - src[0] : src[0], src[1]), off = angN(Math.atan2(-(x - yaw.position.x), -(z - yaw.position.z)) - yaw.rotation.y);
      RG.hurt = { a: -off, t0: RG.t }; }

    /* ---------------------------------------------------------------- a tap: his breath goes where it was pointed. The
       nearest ghost whose body the ray passes (a hand-span's grace round it) is thrown back; a miss still spends the mark */
    function rayToGhost(r, G) {
      const o = r.origin, d = r.dir, a = G.c0, b = G.c1;
      /* the closest approach of the ray to the body's own line (its feet to its head; the flying one's hips to her head),
         taken at a few places along it (a short line: enough) */
      let best = 1e9, at = 0;
      if (a) for (let i = 0; i <= 6; i++) { const k = i / 6, vx = a[0] + (b[0] - a[0]) * k - o[0], vy = a[1] + (b[1] - a[1]) * k - o[1], vz = a[2] + (b[2] - a[2]) * k - o[2], t = vx * d[0] + vy * d[1] + vz * d[2];
        if (t < 0.4 || t > RW.reach) continue; const dx = vx - d[0] * t, dy = vy - d[1] * t, dz = vz - d[2] * t, dd = Math.hypot(dx, dy, dz); if (dd < best) { best = dd; at = t; } }
      return { miss: best, at };
    }
    /* which states of a ghost a breath can land on, and whether it is striking (a breath then is a PERFECT) */
    const GH_OPEN = { pocong: ['come', 'tell', 'strike', 'lie', 'situp', 'rise', 'lower', 'stand', 'hangUp', 'fall', 'cross', 'vault'], soldier: ['rank', 'march', 'halt', 'charge', 'grab', 'stand', 'mark'], pontianak: ['hang', 'dive', 'perch', 'arc'], redlady: ['stand', 'tell', 'strike'] };
    const ghStriking = (G) => G.st === 'tell' || G.st === 'strike' || G.st === 'grab' || (G.st === 'charge') || (G.st === 'dive' && ghRing(G) > 0);
    function breathAt(r) {
      /* (R97: the results card takes the tap that goes on; a soldier's hold takes every tap while it lasts, and spends no breath) */
      if (RG.card) { cardTap(); return; }
      if (!RG.on || RG.ended) return;
      if (RG.grab) { grabTap(r); return; }
      RG.taps++;
      if (RG.downK > 0.5) { rgSay(W.rgLift, 'lift54'); return; }
      if (RG.breath <= 0) { rgSay(W.rgNoBreath, 'nobr54'); voSay('nobreath', { pri: 2 }); if (kit && kit.buzz) kit.buzz([30]); return; }
      RG.breath--; RG.refT = 0; RG.shots++; RG.stShots++;
      let hit = null, hb = null;
      for (const G of RG.ghosts) { if (!GH_OPEN[G.kind].includes(G.st)) continue; const q = rayToGhost(r, G); if (q.miss < Math.max(0.42 + RW.grace, q.at * RW.far) && (!hb || q.at < hb.at)) { hit = G; hb = q; } }
      /* (under the tree: a pale light on a strand, or the tip of its hair on the ground, if that is nearer than any ghost) */
      const bh = RG.boss ? bossRay(r) : null;
      if (bh && (!hb || bh.at < hb.at)) { const o2 = r.origin, d2 = r.dir;
        burstAt([o2[0] + d2[0] * 1.1, o2[1] - 0.16 + d2[1] * 1.1, o2[2] + d2[2] * 1.1], 0.5, 0.22, [d2[0] * 6, d2[1] * 6, d2[2] * 6]); burstAt(bh.p, 1.9, 0.5, [0, 0.4, 0]);
        sfx54('u54breath', 0.9, 0); RG.tapT = RG.t; tapMarkAt(r, bh.S && bh.S.u < 0.5 ? 'miss' : 'hit'); bossStruck(bh); return; }
      const o = r.origin, d = r.dir, far = hit ? hb.at : 9, p = [o[0] + d[0] * far, o[1] + d[1] * far, o[2] + d[2] * far];
      burstAt([o[0] + d[0] * 1.1, o[1] - 0.16 + d[1] * 1.1, o[2] + d[2] * 1.1], hit ? 0.5 : 0.36, 0.22, [d[0] * 6, d[1] * 6, d[2] * 6]);
      if (hit) {
        burstAt(p, Math.max(2.3, far * 0.16), 0.5, [0, 0.4, 0]);
        /* (a far one: the breath is SEEN going out to it, a run of gold down its line) */
        if (far > 7) for (let m = 4; m < far - 1.5; m += 4) RG.fx.push({ at: RG.t + m * 0.004, p: [o[0] + d[0] * m, o[1] - 0.12 + d[1] * m, o[2] + d[2] * m], size: 0.8, life: 0.22 });
      /* (R97: a breath that found nothing breaks up grey; R100: under the last hold, why) */
      } else { missFizzle(o, d); if (RG.boss && RB.ph === 3 && RB.freed < 0) rgSay(W.rbNoBlow, 'noblow54'); }
      /* (his breath on the road: its two takes in turn and never at the same pitch twice running, by a count of its own,
         so nothing is drawn from the game's stream for a sound: v6.15. R97: higher as the streak climbs; a miss weak and low) */
      { const n = RG.blowN = (RG.blowN || 0) + 1, up = hit ? 1 + Math.min(0.3, 0.035 * RG.streak) : 0.84; sfx54(n % 2 ? 'u54blow' : 'u54blowb', hit ? 0.9 : 0.6, 0, BLOW_RATE[n % BLOW_RATE.length] * up); } RG.tapT = RG.t;
      if (!hit) { RG.misses++; streakLost(); tapMarkAt(r, 'miss'); return; }
      RG.landed++; RG.stLanded++;
      const perfect = ghStriking(hit);
      /* what a breath does to each: the pocong and a soldier go at once; the pontianak is turned back by the first and
         broken by the second (or by one as she strikes); the lady in red is pushed back, and broken by her third */
      /* (thrown AWAY FROM HIM, whichever side it came from) */
      let gone = true; const aw = ghAway(hit);
      if (hit.kind === 'pontianak' && !perfect && hit.hp > 1) { hit.hp--; gone = false; hit.st = 'reel'; hit.t = 0; hit.from = [hit.s, hit.d, hit.y]; hit.to = [hit.s + aw[0] * 7, hit.d + aw[1] * 7, hit.y + 4.5]; hit.side = -hit.side; }
      else if (hit.kind === 'redlady' && hit.hp > 1) { hit.hp--; gone = false; hit.st = 'pushed'; hit.t = 0; hit.from = [hit.s, hit.d, 0]; { const k = hit.stations ? 1.6 : RW.ladyPush; hit.to = [hit.s + aw[0] * k, hit.d + aw[1] * k, 0]; } }
      /* (R97: each kind's own end, ghostDie. The two numbers the old end drew from the game's stream are still drawn, so every
         draw after a clear is the one it always was: the first is no longer used, the second sets the end a little aside) */
      else { rgRnd(); const j = (rgRnd() - 0.5) * 1.6; ghostDie(hit, { j }); }
      if (gone) { RG.clears++; RG.stClears++; RG.streak++; RG.streakT = RG.t; rgNerve(perfect ? RN.perfect : RN.clear); chantGain(perfect); }
      /* (a PERFECT is a held instant: the game's clock at a third for a breath: R33. R97: EVERY clear freezes first, for a few
         hundredths of a second, the lens punched; a PERFECT longer, then its slow motion; one only turned or pushed, a touch) */
      if (perfect) { RG.perfects++; RG.stPerf++; RG.slowT = RG.t + 0.14; }
      rgStop(gone ? (perfect ? 0.1 : 0.065) : 0.035, perfect ? 0.3 : null);
      tapMarkAt(r, perfect ? 'perf' : 'hit');
      if (gone) voSay(perfect ? 'perfect' : 'clear', { pri: 1, wait: 0.5, cool: 'clear' });
      if (kit && kit.buzz) kit.buzz(perfect ? [20, 30, 60] : [25]);
      /* (the breath lands: one thrown back, whole; one only turned or pushed, lighter and higher; heard from its side. R97: higher with the streak) */
      { const hp = hit.at || p, pan = panTo(hp[0], hp[2]); if (gone) sfx54('u54clear', 0.85, pan, 1 + Math.min(0.2, 0.025 * RG.streak)); else sfx54('u54clear', 0.6, pan, 1.22); }
      if (perfect && kit && kit.pop) kit.pop(W.rgPerfect, { at: [p[0], p[1] + 0.5, p[2]], tone: 'gold', secs: 0.9, key: 'perf54' });
    }
    const BLOW_RATE = [1, 1.05, 0.96, 1.02, 0.94];
    let rgSaidAt = -9;
    function rgSay(text, key) { if (kit && kit.pop && RG.t - rgSaidAt > 1.6) { rgSaidAt = RG.t; kit.pop(text, { screen: { sx: 0.5, sy: 0.6 }, tone: 'white', secs: 1.5, key }); } }

    /* ---------------------------------------------------------------- a pocong's whole life, on the game's clock */
    function pocongTick(G, dt) {
      G.t += dt;
      if (G.st === 'hid') return;                                // (gone into the trees: nothing of it is drawn until its encounter brings it back)
      if (G.st === 'fadeout') { ghostFade(G, 1 - rg01(G.t / 0.7)); if (G.t >= 0.7) { ghostGone(G); return; } }
      else if (G.st === 'stand') {
        /* standing where it was put (far off under a lamp, along the far kerb): only there, until its encounter sends it */
        G.y = 0; G.lean = 0.03 * Math.sin(G.t * 1.1 + G.ph);
      } else if (G.st === 'hangUp') {
        /* strung up in a crown on its own ties: it turns a little and sways. Its tie lets go as he comes under it
           (`dropS`); one he has walked on past is gone */
        G.lean = 0.1 * Math.sin(G.t * 1.2 + G.ph); G.turn = 0.7 * Math.sin(G.t * 0.45 + G.ph);
        if (G.dropS != null && RG.s <= G.dropS) { G.st = 'fall'; G.t = 0; G.y0 = G.y; G.turn = 0; G.idle = false; sfx54('u54snap', 1, 0); camTo(G, { zoom: 1.1, secs: 1.6, how: 'whip' }); }
        else if (RG.s < G.s - 5) { G.st = 'fadeout'; G.t = 0; }
      } else if (G.st === 'fall') {
        /* its tie let go: straight down onto its feet, in under half a second; near him, it leans back at once */
        const u = rg01(G.t / 0.45); G.y = G.y0 * (1 - u * u); G.lean = 0.25 * (1 - u);
        if (u >= 1) { G.y = 0; G.air = false; G.lean = 0; sfx54('u54pocland', 0.9, 0); RG.kickA = 0.3; RG.kickT = RG.t;
          if (ghostGap(G) < 5) { G.st = 'tell'; G.t = 0; G.fast = true; G.ring0 = 0.5; sfx54('u54poctell', 0.9, 0); } else { G.st = 'come'; G.t = 0; } }
      } else if (G.st === 'cross') {
        /* bounding across his way, not at him: from where it was to `to`; then what its encounter says */
        const L = Math.hypot(G.to[0] - G.from[0], G.to[1] - G.from[1]) || 1, u = rg01(G.t * RW.bound / L), per = 0.62, a = (G.t % per) / per;
        G.s = G.from[0] + (G.to[0] - G.from[0]) * u; G.d = G.from[1] + (G.to[1] - G.from[1]) * u; G.y = 0.5 * Math.sin(Math.PI * a); G.lean = 0.18 * Math.sin(Math.PI * a);
        { const p0 = wp54(G.from[0], G.from[1], 0), p1 = wp54(G.to[0], G.to[1], 0); G.ryFix = Math.atan2(p1[0] - p0[0], p1[2] - p0[2]); }
        if (u >= 1) { G.y = 0; G.lean = 0; G.ryFix = null; const f = G.then; G.then = null; if (f) f(G); else { G.st = 'fadeout'; G.t = 0; } if (G.st === 'hid') return; }
      } else if (G.st === 'vault') {
        /* one high hop over the drain's rail, onto the verge */
        const u = rg01(G.t / 0.7); G.s = G.from[0] + (G.to[0] - G.from[0]) * u; G.d = G.from[1] + (G.to[1] - G.from[1]) * u; G.y = 1.55 * Math.sin(Math.PI * u); G.lean = 0.3 * Math.sin(Math.PI * u);
        if (u >= 1) { G.y = 0; G.lean = 0; G.st = 'come'; G.t = 0; sfx54('u54pochop', 0.8, 0); }
      } else if (G.st === 'lie') {
        /* a bundle lying across the path, still; it sits up as he reaches it, and it is a fast one */
        G.lean = 1.42; G.y = 0.16; if (ghostGap(G) < 5.4) { G.st = 'situp'; G.t = 0; sfx54('u54poctell', 0.9, 0); }
      } else if (G.st === 'situp') {
        const u = rg01(G.t / 0.42); G.lean = 1.42 * (1 - rgEase(u)); G.y = 0.16 * (1 - u);
        if (u >= 1) { G.st = 'tell'; G.t = 0; G.y = 0; G.fast = true; }
      } else if (G.st === 'rise') {
        /* up out of the drain: straight up from under the coping; then over its rail in one hop (`vaultTo`) */
        const u = rg01(G.t / 1.25); G.y = G.y0 * (1 - rgEase(u)); G.lean = 0.1 * Math.sin(G.t * 5) * (1 - u);
        if (u >= 1) { G.y = 0; G.t = 0; if (G.vaultTo) { G.st = 'vault'; G.from = [G.s, G.d, 0]; G.to = [G.vaultTo[0], G.vaultTo[1], 0]; } else G.st = 'come'; }
      } else if (G.st === 'lower') {
        /* lowered from the tree's limb on its own ties, turning a little as it comes */
        const u = rg01(G.t / 2.3); G.y = G.y0 * (1 - rgEase(u)); G.lean = 0.07 * Math.sin(G.t * 2.2);
        if (u >= 1) { G.st = 'come'; G.t = 0; G.y = 0; G.air = false; sfx54('u54pochop', 0.7, 0); }
      } else if (G.st === 'come') {
        /* hop, land, wait, hop, STRAIGHT FOR WHAT IT IS AFTER (a long bound for one with ground to cover): the bundle
           rises and comes down a stride nearer; it leans into each hop */
        const per = RW.hopUp + RW.hopDown, k = (G.fast ? 1.5 : 1) * (G.bound ? 1.25 : 1), len = G.bound ? RW.boundLen : RW.hopLen, u = (G.t * k) % per, air = u < RW.hopUp, a = air ? u / RW.hopUp : 0;
        /* (a bound never carries it past the place it draws itself back at: a fast one had landed 0.9 m from him before it
           could lean back at all: read in the false alarm's own numbers, 15 Dec 2026) */
        if (air) { const room = ghostGap(G) - ((G.tellAt || RW.tellAt) - 0.35); if (room > 0) ghStep(G, Math.min((len / RW.hopUp) * k * dt, room)); G.y = (G.bound ? 0.52 : RW.hopY) * Math.sin(Math.PI * a); G.lean = 0.16 * Math.sin(Math.PI * a); }
        else { if (G.y > 0) sfx54('u54pochop', 0.7, 0); G.y = 0; G.lean = 0; }
        /* (it is not always there: on its way it is gone for a tenth of a second, and a little nearer when it is back) */
        if (G.blinkAt == null) G.blinkAt = G.t + 1.1 + ((G.ph * 7.3) % 1) * 1.4;
        if (!G.blink && G.t >= G.blinkAt) { G.blink = G.t + 1e-6; ghostFade(G, 0); }
        else if (G.blink && G.t - G.blink > 0.1) { G.blink = 0; G.blinkAt = G.t + 1.3 + ((G.t * 3.7 + G.ph) % 1) * 1.6; ghostFade(G, 1); const room = ghostGap(G) - ((G.tellAt || RW.tellAt) + 0.4); if (room > 0.2) ghStep(G, Math.min(0.75, room)); }
        if (ghostGap(G) < (G.tellAt || RW.tellAt) && !air) { G.st = 'tell'; G.t = 0; G.y = 0; if (G.blink) { G.blink = 0; ghostFade(G, 1); } sfx54('u54poctell', 0.9, 0); }
      } else if (G.st === 'tell') {
        /* it draws itself back before it throws itself: the red ring closes over exactly this long */
        const T = G.fast ? RW.tellFast : RW.tell, u = rg01(G.t / T); G.lean = -0.3 * rgEase(u); G.y = 0.02 * Math.sin(G.t * 40);
        if (u >= 1) { G.st = 'strike'; G.t = 0; G.from = [G.s, G.d, 0]; }
      } else if (G.st === 'strike') {
        /* it throws itself at a face, by the line it came on: over in a fifth of a second */
        /* (its FACE ends in front of his: the bundle leans in about its foot and rises a hand, so the face, 1.54 up it,
           stands 0.42 m before the lens just under his eye line: read at 0.96 of the strike, tools/probes/e5c4ghosts.mjs) */
        const u = rg01(G.t / RW.strike), e = u * u, L = -0.3 + (RW.pocLean + 0.3) * e, fy = RW.pocFace[0], fz = RW.pocFace[1];
        const ff = fy * Math.sin(L) + fz * Math.cos(L), fu = fy * Math.cos(L) - fz * Math.sin(L), T = ghShort(G, RW.face.pocong[0] + ff);
        G.s = G.from[0] + (T[0] - G.from[0]) * e; G.d = G.from[1] + (T[1] - G.from[1]) * e;
        G.y = (RW.eye - RW.face.pocong[1] - fu) * e + 0.18 * Math.sin(Math.PI * u); G.lean = L;
        if (u >= 1) ghostLands(G);
      } else if (G.st === 'back') {
        /* its end (R97): it folds and slumps empty on the road (dieTick, DIE_FN.pocong) */
        if (dieTick(G, dt)) return;
      } else if (G.st === 'through') {
        /* it went through him, cold: on past him by its own line, fading; what was not cleared falls on the nine */
        const u = rg01(G.t / 0.5); ghPast(G, 6 * dt); ghostFade(G, 1 - u); if (u >= 1) { ghostGone(G); return; }
      }
      ghostPlace(G);
    }
    /* how far a ghost's red ring has closed, 0 to 1 (0: not red yet) */
    function ghRing(G) {
      if (G.st === 'tell') { const r0 = G.ring0 || 0; return r0 + (1 - r0) * rg01(G.t / (G.kind === 'redlady' ? RW.ladyTell : G.fast ? RW.tellFast : RW.tell)); }
      if (G.st === 'strike' || G.st === 'grab' || G.st === 'hold') return 1;
      if (G.st === 'fall') return 0.5 * rg01(G.t / 0.45);
      if (G.st === 'charge') return rg01(1 - (ghostGap(G) - RW.grabAt) / Math.max(0.5, G.g0 - RW.grabAt));
      if (G.st === 'dive') { const T = G.pass ? RW.diveFast : RW.dive, tell = G.pass ? RW.diveTellFast : RW.diveTell; return rg01((G.t - (T - tell)) / tell); }
      return 0;
    }
    /* a strike that has landed: on him (his eyes up) or through him (down) */
    function ghostLands(G) { ghDirSet(G); if (G.tgt && G.tgt.P) { lineHit(G); return; } if (RG.downK > 0.6) passThrough(G); else scare(G); }
    /* one that got to the nine: what reaches them costs them as one let past him does */
    function lineHit(G) { RG.through++; RG.stThrough++; G.st = 'through'; G.t = 0; sfx54('u54cry', 1, 0); if (kit && kit.buzz) kit.buzz([60, 40, 60]); if (RG.stg > 0) rgNerve(-RN.through);
      voSay('cryNine', { pri: 2 }); }                                        // (one of them cries out, if nobody is speaking: said now or not at all)
    /* THE HEADLESS SOLDIERS: a file standing in the footway; it marches on him in step; each in turn breaks ranks, runs
       and seizes with both hands. (Walking and Running are the rig's own; Grab a written take; thrown back, he stands
       to attention, his arms fly wide and he falls flat: Shot_and_Fall_Backward) */
    /* (the file's own order: the one at its head is the lowest rank still standing in it; while one of it is running at
       him or has hold of him the rest stand to attention where they are, and the next goes a beat after that one is
       settled, each a little faster than the one before: the third's ring closes in about a second) */
    function soldierLead() { let L = null; for (const G of SOLDIERS) if (G.on && !G.solo && (G.st === 'rank' || G.st === 'march' || G.st === 'halt') && (!L || G.rank < L.rank)) L = G; return L; }
    const soldierBusy = () => SOLDIERS.some(G => G.on && !G.solo && (G.st === 'charge' || G.st === 'grab' || G.st === 'hold'));
    function soldierGo(G) { G.st = 'charge'; G.t = 0; G.turn = 0; G.idle = false; G.g0 = ghostGap(G); G.walked = 0; G.runK = 1 + 0.22 * SOLDIERS.filter(o => !o.on || o.st === 'back' || o.st === 'through').length; sfx54('u54whistle', 0.9, 0); }
    function soldierTick(G, dt) {
      G.t += dt; const P = G.P, gap = ghostGap(G);
      if (G.st === 'hid') return;                               // (gone in the dark: not drawn until his encounter puts him somewhere)
      if (G.st === 'stand') pose(P, 'Shot_and_Fall_Backward', 0.12);           // at attention where he was put, until his encounter sends him
      else if (G.st === 'mark') {
        /* marking time far down the road, his back turned; near enough, he turns and runs */
        const pc = (P.pace && P.pace.Walking) || RW.march; G.walked += RW.march * dt; pose(P, 'Walking', stut(G.walked / pc, 8), true);
        if (gap < (G.goAt || 12)) soldierGo(G);
      }
      else if (G.st === 'rank') { pose(P, 'Shot_and_Fall_Backward', 0.12); if (G.t > 1.2 + G.rank * 0.15) { G.st = 'march'; G.t = 0; } }
      else if (G.st === 'march') {
        /* in step, straight for what he is after (him, or one of the nine: a file across the road at their side) */
        const pc = (P.pace && P.pace.Walking) || RW.march, v = G.v || RW.march; ghStep(G, v * dt); G.walked += v * dt; pose(P, 'Walking', stut(G.walked / pc, 8), true);
        if (!G.solo && soldierBusy()) { G.st = 'halt'; G.t = 0; }
        else if ((G.solo || G === soldierLead()) && gap < (G.chargeAt || RW.chargeAt)) soldierGo(G);
      } else if (G.st === 'halt') {
        pose(P, 'Shot_and_Fall_Backward', 0.12);
        if (!soldierBusy() && G === soldierLead() && G.t > 0.4) soldierGo(G);
      } else if (G.st === 'charge') {
        const pc = (P.pace && P.pace.Running) || RW.run, v = RW.run * (G.runK || 1); ghStep(G, v * dt); G.walked += v * dt; pose(P, 'Running', stut(G.walked / pc, 11), true);
        if (gap < RW.grabAt) { G.st = 'grab'; G.t = 0;
          /* (the take has already stepped in by its 0.9 s: his own spot goes back by that step, so the body does not jump) */
          pose(P, 'Grab', RW.grabT[0]); ghMeasure(G); ghStep(G, -(G.hipz || 0)); G.from = [G.s, G.d, 0]; }
      } else if (G.st === 'grab') {
        /* his hands rise and close on a face, the empty collar behind them: turned by the take's own swing to his
           left, and lifted so the collar ends at the eye line with a hand either side under it */
        const u = rg01(G.t / RW.grab), e = u * u * (3 - 2 * u); pose(P, 'Grab', RW.grabT[0] + (RW.grabT[1] - RW.grabT[0]) * u); ghMeasure(G);
        G.turn = -(G.hdir || 0); headTo(G, e, RW.face.soldier[0], RW.face.soldier[1]);
        if (u >= 1) { if (RG.downK > 0.6 || RG.grab || RG.ended || RG.failed) ghostLands(G); else grabBegin(G); }
      } else if (G.st === 'hold') {
        /* (R97: his hands closed on the lens; he hangs there on him while the fight to break his hold lasts: grabTick) */
        pose(P, 'Grab', RW.grabT[1]); ghMeasure(G); G.turn = -(G.hdir || 0); headTo(G, 1, RW.face.soldier[0], RW.face.soldier[1]);
      } else if (G.st === 'back') { if (dieTick(G, dt)) return; }               // (R97: he crumbles to ash: DIE_FN.soldier)
      else if (G.st === 'through') { const u = rg01(G.t / 0.5); ghPast(G, 6 * dt); ghostFade(G, 1 - u); if (u >= 1) { ghostGone(G); return; } }
      ghostPlace(G);
    }
    /* THE PONTIANAK: she hangs high ahead to one side, drifting; then she dives at his face. One breath turns her back
       up into the dark to come again from the other side, faster; a second, or one as she strikes, breaks her up. Three
       passes and she is gone. (Float, a written take, is her flight; BeHit_FlyUp her being turned back) */
    function pontiDive(G) { G.st = 'dive'; G.t = 0; G.from = [G.s, G.d, G.y]; sfx54('u54pcry', 1, 0); }
    /* (turned back or past him, she is out of sight; she comes again from somewhere else: high ahead on the road's side,
       round from behind over the bank, in over the road, or straight overhead: drawn, never the same twice running) */
    const PONTI_RE = [
      (G) => { G.st = 'hang'; G.over = false; G.side = 1; sfx54('u54plaugh', 0.5, 0.4); },
      /* (her ways through the air keep to the road's side and under the crowns: the road trees stand on the bank's side
         and reach over the path from about 5 m up; a limb lay across her in the overhead pass's own picture, 15 Dec 2026) */
      (G) => { G.st = 'arc'; G.path = [[-5, 9, 6.5], [9, 8, 4.5], [8, 3.0, 3.2]]; G.dur = 2.0; },
      (G) => { G.st = 'arc'; G.path = [[2, 12.6, 6.5], [13, 6, 4.5], [7, -0.9, 3.0]]; G.dur = 2.2; },
      (G) => { G.st = 'hang'; G.over = true; sfx54('u54plaugh', 0.55, 0); },
    ];
    function pontiRe(G) { let k = Math.floor(rgRnd() * PONTI_RE.length); if (k === G.reLast) k = (k + 1) % PONTI_RE.length; G.reLast = k;
      G.t = 0; ghostFade(G, 1); PONTI_RE[k](G);
      if (G.st === 'arc') { G.s = RG.s - G.path[0][0]; G.d = RG.d + G.path[0][1]; G.y = G.path[0][2]; } else { G.s = RG.s - (G.over ? 8 : RW.hang[0]); G.d = G.over ? 0 : G.side * RW.hang[1]; G.y = G.over ? 4.6 : RW.hang[2]; }
      ghostPlace(G); camTo(G, { zoom: 1.3, secs: 2.4, how: 'whip' }); }
    function pontiTick(G, dt) {
      G.t += dt; const P = G.P; G.air = true;
      if (G.st === 'perch') {
        /* hung where her encounter put her (over a lamp's head against the sky; low among the banana leaves): she only
           hangs there, her hair moving; then she comes the whole way */
        G.s = G.home[0]; G.d = G.home[1] + Math.sin(RG.t * 0.9) * 0.12; G.y = G.home[2] + Math.sin(RG.t * 1.3) * 0.1; pose(P, 'Float', stut(RG.t, 9), true);
        if (G.t > (G.wait || 2)) pontiDive(G);
      } else if (G.st === 'arc') {
        /* a long sweep round him, in his own frame so she keeps her distance as he walks ([ahead, toward the road, up]) */
        const u = rg01(G.t / G.dur), e = rgEase(u), a = G.path, q = (i) => (1 - e) * (1 - e) * a[0][i] + 2 * (1 - e) * e * a[1][i] + e * e * a[2][i];
        G.s = RG.s - q(0); G.d = RG.d + q(1); G.y = q(2); pose(P, 'Float', stut(RG.t, 9), true);
        if (u >= 1) pontiDive(G);
      } else if (G.st === 'hang') {
        if (G.over) { G.s = RG.s - 8; G.d = Math.sin(RG.t * 0.9) * 0.3; G.y = 4.6 + Math.sin(RG.t * 1.3) * 0.2; }
        else { G.s = RG.s - RW.hang[0]; G.d = G.side * RW.hang[1] + Math.sin(RG.t * 0.9) * 0.4; G.y = RW.hang[2] + Math.sin(RG.t * 1.3) * 0.25; }
        pose(P, 'Float', stut(RG.t, 9), true);
        if (G.t > (G.pass ? 1.4 : 2.4)) pontiDive(G);
      } else if (G.st === 'dive') {
        const T = G.pass ? RW.diveFast : RW.dive, u = rg01(G.t / T), e = u * u * (0.6 + 0.4 * u);
        /* (her HEAD comes to his face: how far it leads her own spot and how high it rides are read from her take) */
        pose(P, 'Float', RG.t, true); ghMeasure(G); headTo(G, e, RW.face.pontianak[0], RW.face.pontianak[1]);
        if (u >= 1) { const down = RG.downK > 0.6; ghostLands(G); G.st = 'round'; G.t = 0; G.from = [G.s, G.d, G.y]; if (down) ghostFade(G, 1); }
      } else if (G.st === 'reel') {
        /* turned back by a breath: up and away from him, and gone into the dark */
        const u = rg01(G.t / RW.reel), e = rgEase(u); G.s = G.from[0] + (G.to[0] - G.from[0]) * e; G.d = G.from[1] + (G.to[1] - G.from[1]) * e; G.y = G.from[2] + (G.to[2] - G.from[2]) * e; pose(P, 'BeHit_FlyUp', 0.2 + 0.9 * u);
        ghostFade(G, 1 - rg01((u - 0.55) / 0.45));
        if (u >= 1) { G.pass++; pontiRe(G); }
      } else if (G.st === 'round') {
        /* past him: up and on by her own line, out of sight; she comes again from somewhere else, or she is gone after her third pass */
        const u = rg01(G.t / 0.6); ghPast(G, 7 * dt); G.y += 3 * dt; ghostFade(G, 1 - u); pose(P, 'Float', RG.t, true);
        if (u >= 1) { G.pass++; if (G.pass >= RW.passes) { ghostGone(G); return; } pontiRe(G); }
      } else if (G.st === 'back') { if (dieTick(G, dt)) return; }               // (R97: her hair catches and she burns away: DIE_FN.pontianak)
      ghostPlace(G);
    }
    /* THE LADY IN RED: she stands on the path. She never moves while he looks: every moment his eyes are down she is
       nearer, and when they come up she is standing still again. Near enough, she opens her arms and comes. A breath
       pushes her back down the path; the third breaks her up. (Her stand is her Walking take's upright passing frame;
       her coming is Zombie_Scream) */
    /* HER STATIONS (the plan's 9.3.3b; the way back's last stretch): she is NEVER SEEN TO MOVE. Every time his eyes have
       been down a third of a second, or she has stood unseen for three, she is somewhere else and nearer: across the
       road abreast of him; behind the last of the nine, among their torches (one of them calls out: the lens turns);
       on the path ahead, her back to him; at his right hand, where her arms open. A breath sends her back one station;
       her third breaks her up. Each a place from him as he then stands: [s, d, her turn from facing him] */
    function ladyAt54(n) {
      if (n === 1) return [RG.s - 4.5, 9.6, 0];
      if (n === 2) { const F = FOL.length ? FOL.reduce((a, b) => (b.s > a.s ? b : a)) : null; return F ? [F.s + 1.35, 0.3, 0] : [RG.s + 9, 0.3, 0]; }
      if (n === 3) return [RG.s - 6.5, 0.3, Math.PI];
      return [RG.s - 1.7, -1.75, 0];
    }
    function ladyMove(G, n) { n = Math.max(1, Math.min(4, n)); const q = ladyAt54(n); G.stn = n; G.s = q[0]; G.d = q[1]; G.turn = q[2]; G.t = 0; G.unseenT = 0; G.walked = n * 0.43; ghostFade(G, 1); ghostPlace(G);
      if (n === 2 && !G.calledOut) { G.calledOut = true; rgAt(0.5, () => { if (!G.on || G.stn !== 2 || G.st !== 'stand') return;
        if (kit && kit.pop) kit.pop(W.rgWho, { screen: { sx: 0.5, sy: 0.4 }, tone: 'white', big: true, secs: 1.5, key: 'nine54' }); sfx54('u54cry', 0.8, 0); camTo(G, { zoom: 1.5, secs: 2.2, how: 'whip' }); }); } }
    function ladyTick(G, dt) {
      G.t += dt; const P = G.P, gap = ghostGap(G);
      if (G.st === 'stand') {
        if (G.stations) {
          if (RG.downK > 0.5) { G.downT = (G.downT || 0) + dt; if (G.downT >= 0.3 && !G.moved) { G.moved = true; ladyMove(G, G.stn + 1); } } else { G.downT = 0; G.moved = false; }
          if (G.stn < 4) { if (!ghSeen(G)) { G.unseenT = (G.unseenT || 0) + dt; if (G.unseenT > 3.2 && G.t > 5) ladyMove(G, G.stn + 1); } else G.unseenT = 0; }
          /* (she stands exactly as a step left her, a foot off the ground: a different step at every station) */
          pose(P, 'Walking', 0.03 + (G.walked || 0), true);
          if (G.stn >= 4 && RG.downK < 0.3 && G.t > 0.45) { G.st = 'tell'; G.t = 0; G.idle = false; sfx54('u54lady', 1, 0); }
        } else {
          /* (she walks only while his eyes are down, her own walk driven by the ground she covers; when they come up she is
             standing exactly as that step left her, a foot off the ground: never the same picture twice) */
          if (RG.downK > 0.5 && gap > RW.ladyNear) { const st = Math.min(RW.ladyStep * dt, gap - RW.ladyNear); ghStep(G, st); G.walked = (G.walked || 0) + st; }
          pose(P, 'Walking', 0.03 + (G.walked || 0) / ((P.pace && P.pace.Walking) || 1.17), true);
          if (ghostGap(G) <= RW.ladyNear + 0.05 && RG.downK < 0.3) { G.st = 'tell'; G.t = 0; sfx54('u54lady', 1, 0); }
        }
      } else if (G.st === 'tell') {
        /* her arms open and she sinks: the red ring closes over exactly this */
        const u = rg01(G.t / RW.ladyTell); pose(P, 'Zombie_Scream', RW.ladyTellT[0] + (RW.ladyTellT[1] - RW.ladyTellT[0]) * u);
        if (u >= 1) { G.st = 'strike'; G.t = 0; G.from = [G.s, G.d, 0]; }
      } else if (G.st === 'strike') {
        /* out of that crouch she comes UP at his face, her arms wide under it */
        const u = rg01(G.t / RW.ladyStrike); pose(P, 'Zombie_Scream', RW.ladyStrikeT[0] + (RW.ladyStrikeT[1] - RW.ladyStrikeT[0]) * u); ghMeasure(G);
        headTo(G, u * u, RW.face.redlady[0], RW.face.redlady[1]);
        if (u >= 1) { ghostLands(G); }
      } else if (G.st === 'pushed') {
        const u = rg01(G.t / 0.55), e = 1 - (1 - u) * (1 - u); G.s = G.from[0] + (G.to[0] - G.from[0]) * e; G.d = G.from[1] + (G.to[1] - G.from[1]) * e; pose(P, 'Hit_Reaction', 0.1 + 1.2 * u);
        if (G.stations) ghostFade(G, 1 - rg01((u - 0.5) / 0.5));
        if (u >= 1) { G.st = 'stand'; G.t = 0; if (G.stations) { G.idle = true; G.moved = true; ladyMove(G, G.stn - 1); } }
      } else if (G.st === 'back') { if (dieTick(G, dt)) return; }               // (R97: she goes up in red smoke: DIE_FN.redlady)
      else if (G.st === 'through') { const u = rg01(G.t / 0.5); ghPast(G, 6 * dt); ghostFade(G, 1 - u); if (u >= 1) { ghostGone(G); return; } }
      ghostPlace(G);
    }
    const GH_TICK = { pocong: (G, dt) => pocongTick(G, dt), soldier: soldierTick, pontianak: pontiTick, redlady: ladyTick };
    function passThrough(G) {
      RG.through++; RG.stThrough++; G.st = 'through'; G.t = 0; RG.coldT = RG.t;
      sfx54('u54cold', 0.8, 0);
      if (RG.stg > 0) rgNerve(-RN.through);                     // (what he lets past goes for the nine behind him)
    }
    /* WHAT A HIT AND A PASS DO TO HIS SIGHT, on the game's own clock like everything else (so slow motion slows them, a
       pause holds them, and a probe that holds the clock can photograph them): the red at the edges of his sight from
       the instant he is hit, gone in seven tenths of a second; the cold as one goes through him, gone in a second and
       a fifth. Each is asked of the engine only when its share has changed */
    function rgFx() {
      const ur = (RG.t - RG.redT) / 0.7, kr = ur >= 0 && ur < 1 ? +(0.55 * (1 - ur) * (1 - 0.5 * ur)).toFixed(3) : 0;      // (R97: 0.85 when the red all round was the only sign; the side's own mark is the sign now)
      if (kit && kit.edge && kr !== RG.redK) { RG.redK = kr; kit.edge(kr > 0.004 ? { color: [190, 24, 24], k: kr, secs: 0.01 } : null); }
      /* (R41: HIS SIGHT CHILLS AS ONE CLOSES ON HIM: how near the nearest thing that is after HIM is; and whether
         anything is landing this instant) */
      let near = 99, land = 0;
      for (const G of RG.ghosts) { if (G.idle || (G.tgt && G.tgt.P) || !GH_OPEN[G.kind].includes(G.st)) continue; const dd = Math.hypot(G.s - RG.s, G.d - RG.d); if (dd < near) near = dd;
        if (G.st === 'strike' || G.st === 'grab' || G.st === 'fall' || (G.st === 'dive' && ghRing(G) > 0.45)) land = 1; }
      if (RG.grab) { near = Math.min(near, 0.8); land = 1; }          // (R97: held by one: his sight as cold as it goes, and streaking)
      const nk = rg01((5.5 - near) / 4), uc = (RG.t - RG.coldT) / 1.2, kc = +Math.max(uc >= 0 && uc < 1 ? 0.55 * (1 - uc) : 0, Math.round(0.3 * nk * 25) / 25).toFixed(3);
      if (kit && kit.chill && kc !== RG.coldK) { RG.coldK = kc; kit.chill(kc, { secs: 0.01 }); }
      /* (R42: "some motion blur effect for the dramatic parts": THE PICTURE STREAKS while the lens whips to something,
         while a thing lands, and as he is hit, and at no other time: the engine's own after-image (the 35th seam), driven
         from how fast the lens is turning; asked of it only as its share changes) */
      { const w = Math.hypot(RG.cy.v, RG.cp.v), ku = (RG.t - RG.kickT) / 0.5, hit = ku >= 0 && ku < 1 ? (1 - ku) * (RG.kickA || 1) : 0;
        const sm = Math.round(Math.max(rg01((w - 1.4) / 5) * 0.62, land * 0.5, hit * 0.6) * 20) / 20;
        if (sm !== RG.smK) { RG.smK = sm; if (kit && kit.smear) kit.smear(sm, { secs: 0.06 }); } }
      /* (R41: A LAMP GUTTERS WHILE ONE STANDS NEAR IT, and burns again when it has gone) */
      for (let i = 0; i < LAMPS.length; i++) { const Lp = LAMPS[i]; if (Lp.st === 'dead' && !Lp.gh54) continue;
        let by = false; for (const G of RG.ghosts) if (G.on && G.at && G.st !== 'hid' && Math.hypot(G.at[0] - Lp.x, G.at[2] - Lp.z) < 7.5) { by = true; break; }
        if (by && Lp.st === 'on') { Lp.gh54 = true; lampSet(i, 'flick'); } else if (!by && Lp.gh54) { Lp.gh54 = false; if (Lp.st === 'flick') lampSet(i, 'on'); } }
    }
    function scare(G) {
      hurtFrom(G);                                              // (R97: where it came from, before anything moves it)
      RG.hits++; RG.stHits++; streakLost(); RG.kick = 1; RG.kickA = 1; RG.kickT = RG.t; RG.redT = RG.t; RG.hitT = RG.t; G.st = 'through'; G.t = 0;
      if (kit && kit.buzz) kit.buzz([90, 40, 180]);
      sfx54('u54scare', 1, 0); sfx54('u54msting', 0.9, 0);       // (the scare's own sound and the score's hit, together)
      /* (R103, 16 Dec 2026, Chad: "When the player gets hit by the entity during the minigame, there should be a big screen shake
         effect and a groan sound from the player": THE HIT'S SHAKE in rgPose, RG.hitT; his groan of pain, the 'groan' pool's,
         the old short cry only where none is voiced) */
      /* (a hit knocks his words out of him, and a cry: R41 of chapter 3; then what he says of it) */
      cutLine('zv'); VO.wait.length = 0; if (!voGrunt('groan')) voGrunt('ugh'); rgAt(1.4, () => voSay('hit', { pri: 2, wait: 1.5 }));
      if (RG.stg === 0) return;                                  // (the stair's foot cannot be failed: its scare costs nothing)
      /* (a scare takes a quarter of what the chant had gathered: half, as it was, left an ordinary player hit a few times in a
         stretch with no chant at the swarm that needs it, and the swarm then took the rest: build 111's bot, from stretch 2,
         13 hits and a faint without ever filling it) */
      rgNerve(-RN.hit); RG.chant *= 0.75;
      rgCost(RW.hitSanity);
    }
    /* what a hit takes from his Sanity (the minigame's price, v9.3); one that would take the last of it is the loss: he
       begins the stretch again as it stood, never the chapter (the plan's 9.3.1) */
    function rgCost(d) { const san = kit && kit.stat ? kit.stat('sanity') : 100;
      if (Number.isFinite(san) && san + d <= RN.faintAt) { rgFail('faint'); return; }
      if (kit && kit.award) kit.award('sanity', d, { minigame: true }); }
    /* THE NINE'S NERVE: a bar. It runs down while anything is coming and at every one that goes through him; a clear
       gives a little back. Empty, one of the nine stops (said by name, a mark goes dark, the bar half refills); at the
       fourth, they cannot go on */
    function rgNerve(d) { if (RG.failed || RG.ended) return; RG.nerve = Math.max(0, Math.min(1, RG.nerve + d));
      if (RG.nerve > 0 || RG.stg === 0) return;
      RG.broken++; RG.stBroken++; RG.nerve = RN.breakTo;
      if (kit && kit.pop) kit.pop(W.rgBroke.replace('{who}', NINE54[Math.min(NINE54.length - 1, RG.broken - 1)]), { screen: { sx: 0.5, sy: 0.36 }, tone: 'white', big: true, secs: 1.9, key: 'nine54' });
      sfx54('u54broke', 1, 0); if (kit && kit.buzz) kit.buzz([60, 60, 60]);
      if (RG.broken >= RN.maxBroken) rgFail('nine'); else voBroke(RG.broken - 1); }
    const rgLoss = () => ({ say: RG.failWhy === 'nine' ? W.rgLostNine : RG.failWhy === 'ryan' ? W.rgLostRyan : W.rgLostFaint, teaching: W.rgLostTeach, resume: true });
    function rgFail(why) { if (RG.failed) return; grabOff(); RG.stopW = 0; RG.failed = true; RG.failWhy = why; RG.held = false; RG.look = null; voStop(); voFaint();
      sfx54('u54mfall', 1, 0);                                 // (the loss is not silent either: a low swell and its tail)
      rgSightBack(); chantBtn();
      if (kit) { kit.railsMarks(null); kit.objective(null); if (kit.railsSlow) kit.railsSlow(null, { secs: 0 }); }
      RG.loseWait = !(kit && kit.lose && kit.lose(rgLoss())); }
    /* ================================================================ R97 (his tick "Tear free from a grab": "When a headless soldier grabs
       you, it becomes a struggle: tap fast to tear free before he pulls you down"). HIS HOLD: the soldier's hands close on the
       lens; the game's clock slows to a third; every tap (anywhere: no breath is spent) is a gold breath at his hands and fills
       the ring, which drains back; filled, the hold breaks and he is thrown off, crumbling to ash (a clear, the streak goes on);
       his time out (on the WALL's clock: slow motion does not lengthen it, a pause holds it), he drags him down and the hit
       lands. His eyes down as it ends: it goes through him, as any strike does */
    function grabBegin(G) {
      G.st = 'hold'; G.t = 0; RG.grab = { G, k: RW.grabK0, w: 0, taps: 0, tapT: -9 };
      if (kit && kit.railsSlow) kit.railsSlow(0.32, { secs: 0.08 });
      RG.kick = 1; RG.kickA = 0.55; RG.kickT = RG.t;
      cutLine('zv'); VO.wait.length = 0; voGrunt('ugh'); sfx54('u54scare', 0.75, 0, 0.82); if (kit && kit.buzz) kit.buzz([70, 40, 70]); }
    function grabTap(r) { const R = RG.grab, G = R.G; R.taps++; R.k = Math.min(1, R.k + RW.grabPer); R.tapT = RG.t; RG.tapT = RG.t;
      const p = G.face || G.at; if (p) burstAt([p[0] + (dRnd() - 0.5) * 0.3, p[1] - 0.2 + (dRnd() - 0.5) * 0.2, p[2]], 1.0, 0.3, [0, 0.3, 0]);
      sfx54(R.taps % 2 ? 'u54blow' : 'u54blowb', 0.55, 0, 0.9 + 0.5 * R.k); if (kit && kit.buzz) kit.buzz([14]); tapMarkAt(r, 'hit');
      if (R.k >= 1) grabEnd(true); }
    function grabTick(wdt) { const R = RG.grab; if (!R) return;
      if (!R.G.on || R.G.st !== 'hold') { grabOff(); return; }
      R.w += wdt; R.k = Math.max(0, R.k - RW.grabDrain * wdt);
      if (R.w >= RW.grabWin) grabEnd(false); }
    function grabEnd(won) { const R = RG.grab; if (!R) return; RG.grab = null; const G = R.G;
      if (kit && kit.railsSlow) kit.railsSlow(null, { secs: 0.15 });
      if (!G.on || G.st !== 'hold') return;
      if (!won) { ghostLands(G); return; }
      RG.clears++; RG.stClears++; RG.streak++; RG.streakT = RG.t; rgNerve(RN.perfect); chantGain(true);
      { const p = G.face || G.at; if (p) burstAt(p, 2.8, 0.55, [0, 0.6, 0]); }
      ghostDie(G); rgStop(0.12, null);
      if (kit && kit.pop) kit.pop(W.rgFree, { screen: { sx: 0.5, sy: 0.4 }, tone: 'gold', big: true, secs: 1.1, key: 'perf54' });
      sfx54('u54clear', 0.95, 0, 1.1); voSay('perfect', { pri: 1, wait: 0.5, cool: 'clear' }); if (kit && kit.buzz) kit.buzz([30, 40, 90]); }
    function grabOff() { if (!RG.grab) return; RG.grab = null; if (kit && kit.railsSlow) kit.railsSlow(null, { secs: 0.1 }); }
    const finger54 = () => TOUCHY || !(document.body && document.body.classList.contains('finePtr'));
    function rgCall(text) { if (kit && kit.pop) kit.pop(text, { screen: { sx: 0.5, sy: 0.3 }, tone: 'gold', big: true, secs: 1.25, key: 'call54' }); }
    /* THE TREE LOOKS (the plan's 9.3.3, stretch 4): a white ring opens from the top of his sight; when it has opened, his
       eyes must be down, and stay down until it has looked away. Seen: Sanity, hard, and the nine's nerve */
    function treeLook(fast) { RG.look = { t0: RG.t, warn: fast ? RN.lookWarnFast : RN.lookWarn, st: 'warn', t1: 0 }; sfx54('u54look', 1, 0); rgCall(W.rgLookCall); voSay('look', { pri: 3 }); }
    function lookLands() { const K = RG.look; K.st = 'seen'; K.t1 = RG.t; RG.hits++; RG.stHits++; RG.streak = 0; RG.kick = 1; RG.kickA = 1; RG.kickT = RG.t; RG.redT = RG.t; cutLine('zv'); VO.wait.length = 0; voGrunt('gasp');
      if (kit && kit.buzz) kit.buzz([200, 60, 200]); sfx54('u54seen', 1, 0);
      if (kit && kit.pop) kit.pop(W.rgSeen, { screen: { sx: 0.5, sy: 0.36 }, tone: 'white', big: true, secs: 1.6, key: 'nine54' });
      rgNerve(-RN.lookNerve); rgCost(RN.lookSanity); }
    function lookTick() { const K = RG.look; if (!K) return;
      if (K.st === 'warn') { if (RG.t - K.t0 >= K.warn) { if (RG.downK > 0.6) { K.st = 'held'; K.t1 = RG.t; } else lookLands(); } }
      else if (K.st === 'held') { if (RG.downK < 0.4) lookLands(); else if (RG.t - K.t1 >= RN.lookHold) { RG.look = null; rgNerve(0.05); sfx54('u54lookoff', 0.8, 0); rgSay(W.rgLookOff, 'lookoff54'); } }
      else if (RG.t - K.t1 > 0.9) RG.look = null; }
    /* CHANT ALOUD (the plan's 9.3.1: the genre's smart bomb): clean clears fill it; full, a gold button stands in the
       middle; pressed, he chants out loud and the nine take it up: gold rolls down the road, everything on it is
       thrown back, the nine's nerve lifts, and one who had stopped walks again. The game's clock slows for it */
    /* (15 Dec 2026, the tree fight's own picture: full, it stood 90 px across in the MIDDLE of the screen, on the path its hair
       runs along: "a minigame panel never covers what it asks the player to watch" (v18.0). It is now one of the engine's
       round buttons in the right column from the moment anything has gathered: its ring fills as the chant gathers (the
       button's own `wait`), it says why while it is not full (`locked`), and it beats when it is. The gauge once drawn
       at the screen's foot is gone with it: one thing in one place) */
    /* (R84, 16 Dec 2026, Chad: "The chant button also needs to be moved down to be beside the look down button , properly done to
       look nice, with its visual cues too, so that it is more obvious when the player needs to use it. Instead of being on the top
       right."): it stands at the screen's foot beside EYES DOWN, in its make (the engine's ninety-first seam, `foot`), its mark a
       voice going out, its ring filling as the chant gathers, beating and glowing gold the moment it is full) */
    /* (R87, 16 Dec 2026, Chad: "Why does the chant aloud icon look like that? Find a better icon and align the text better": its
       mark, a dot with three arcs, read as a radio's or a wifi sign.) A person's head and shoulders, his voice going out from his
       mouth: speaking aloud. Drawn as EYES DOWN's closed eye is (main.js railsHoldMake): lines of its weight in the button's own
       colour, made of the page's own elements, never markup or a picture; a new one each time the button is made */
    const chantIcon = () => { const NS = 'http://www.w3.org/2000/svg', sv = document.createElementNS(NS, 'svg');
      sv.setAttribute('viewBox', '0 0 40 40'); sv.setAttribute('width', '100%'); sv.setAttribute('height', '100%'); sv.setAttribute('aria-hidden', 'true'); sv.setAttribute('focusable', 'false');
      /* (its first picture, 16 Dec 2026: lighter and smaller than the eye beside it: the head a solid disc, the lines a little heavier) */
      { const hd = document.createElementNS(NS, 'circle'); hd.setAttribute('cx', '15.2'); hd.setAttribute('cy', '12.5'); hd.setAttribute('r', '6.2'); hd.setAttribute('fill', 'currentColor'); sv.appendChild(hd); }
      for (const [d, o] of [['M3.2 35 Q3.2 23.5 15.2 23.5 Q27.2 23.5 27.2 35', 1],
                            ['M26.19 10.92 A4.5 4.5 0 0 1 26.19 16.08', 1], ['M29.87 8.34 A9 9 0 0 1 29.87 18.66', 0.75], ['M33.56 5.76 A13.5 13.5 0 0 1 33.56 21.24', 0.5]]) {
        const pa = document.createElementNS(NS, 'path'); pa.setAttribute('d', d); pa.setAttribute('fill', 'none'); pa.setAttribute('stroke', 'currentColor');
        pa.setAttribute('stroke-width', '3'); pa.setAttribute('stroke-linecap', 'round'); pa.setAttribute('opacity', String(o)); sv.appendChild(pa); }
      return sv; };
    function chantBtn() { if (!kit || !kit.button) return;
      const k = RG.on && !RG.ended && !RG.failed ? Math.round(rg01(RG.chant) * 20) / 20 : -1;
      /* (one thing asks at a time: while EYES DOWN asks, the tree's look coming, CHANT ALOUD stands full and still) */
      const sig = k + (RG.urgeShown ? 'u' : '');
      if (sig === RG.chantShown) return; RG.chantShown = sig;
      if (k < 0.05) { kit.button('chant54', null); return; }
      kit.button('chant54', { icon: chantIcon, label: k >= 1 ? W.rgChantBtn : W.rgChantLbl, key: 'KeyC', down: true, foot: true, wait: 1 - k, pulse: k >= 1 && !RG.urgeShown, locked: k >= 1 ? null : W.rgChantNot, onPress: () => chantAloud() }); }
    /* (R84, 16 Dec 2026, Chad: "the look down button needs to have very obvious visual cues like growing and shrinking in size with
       glow effects to prompt the player to use it when its needed, in case player does not know what to do"): EYES DOWN asks (the
       engine's kit.railsHoldUrge: it beats and glows gold) when it is what he must do: the tree's look is coming, or he has no
       breath left to blow with (his eyes down are then his only safety, and they fill his breath again). It rests while he holds
       it, and at every other moment */
    function holdUrge() { if (!kit || !kit.railsHoldUrge) return;
      const want = !!(RG.on && !RG.ended && !RG.failed && !RG.held && ((RG.look && RG.look.st === 'warn') || RG.breath <= 0));
      if (want !== RG.urgeShown) { RG.urgeShown = want; kit.railsHoldUrge(want); } }
    /* (R100) THE SWARM COMES: four pocongs from four sides at once, and with them the soldiers (at the dead lamp) or the pontianak and
       two soldiers (at the banana clumps); a held instant, then the game slowed a second; the call; the chant's button asking */
    function swarmGo() {
      /* (the nine see it too and begin to chant under their breath: a quarter of the meter given at once, so a player who has
         blown well comes to the swarm with CHANT ALOUD ready; it is still only his to call) */
      RG.chant = Math.min(1, RG.chant + BN.swarmJoin);
      const k = RG.stg, full = RG.chant >= 1; RG.swarmT = RG.t;
      sfx54('u54msting', 1, 0); sfx54('u54cry', 0.85, 0); if (kit && kit.buzz) kit.buzz([60, 40, 60, 40, 140]);
      rgStop(0.16, 0.5); if (kit && kit.railsSlow) { kit.railsSlow(0.5, { secs: 0.1 }); RG.slowT = RG.t + 1.0; }
      if (kit && kit.pop) kit.pop(full ? W.rgSwarmChant : W.rgSwarm, { screen: { sx: 0.5, sy: 0.3 }, tone: 'gold', big: true, secs: 2.4, key: 'call54' });
      voSay('swarm', { pri: 3 });
      [[-8.5, 0.5, false], [-10.8, -1.3, true], [-6.6, -6.1, false], [-7.6, 7.6, true]].forEach(([a, d, fast], i) => rgAt(0.18 + i * 0.2, () => {
        const G = ghostSpawn(clearOfTrees(RG.s + a), d, fast, d < -4 ? { y0: -1.05 } : {}); if (G) { G.bound = true; G.tellAt = 1.1 + 0.3 * i; } }));
      const sol = (G, i, s0, d0) => rgAt(0.45 + i * 0.32, () => { if (G.on) return; ghostStart(G, { st: 'stand', s: s0, d: d0, rank: i, walked: 0, solo: true, turn: 0 }); soldierGo(G); });
      if (k === 2) SOLDIERS.forEach((G, i) => sol(G, i, RG.s - 4 - i * 2.6, 7.4 + i * 0.7));
      else { rgAt(0.35, () => { if (!PONTI.on) ghostStart(PONTI, { st: 'perch', home: [RG.s - 9, 3.0, 5.4], s: RG.s - 9, d: 3.0, y: 5.4, wait: 0.9, pass: 1, hp: 2, side: 1, over: false, air: true }); });
        SOLDIERS.slice(0, 2).forEach((G, i) => sol(G, i, clearOfTrees(RG.s - 5 - i * 2.2), -6.3)); }
      camTo(wp54(RG.s - 7.5, 0.6, 1.4), { zoom: 0.82, secs: 2.8, how: 'pan' });
      chantBtn(); }
    /* CHANT ALOUD (R100): pressed when full, he chants out loud and the nine take it up. A gold wave goes out along the road and round
       him; EVERY ghost on the road ends its own way (one that holds him lets go); the world slowed a moment, a flash of gold-white
       light, the lens jolted; the nine's flames flare; their nerve whole again and EVERY one who had stopped walks again. Under the
       tree it is the only thing that breaks its last hold on Ryan */
    function chantAloud() { if (!RG.on || RG.ended || RG.failed || RG.chant < 1) return;
      RG.chant = 0; chantBtn(); voSay('chantUp', { pri: 3 }); RG.chantT = RG.t; RG.flareT = RG.t;
      if (RG.grab) { const Gg = RG.grab.G; grabOff(); if (Gg && Gg.on && Gg.st === 'hold') { RG.clears++; RG.stClears++; ghostDie(Gg, { j: 0 }); } }
      { let n = 0; for (const G of RG.ghosts.slice()) { if (!G.on || G.st === 'back' || G.st === 'off' || G.st === 'hid' || G.st === 'through') continue;
          const dist = Math.hypot(G.s - RG.s, G.d - RG.d); if (dist > 42) continue;
          rgRnd(); const j = (rgRnd() - 0.5) * 1.6; ghostDie(G, { j, delay: 0.07 * Math.min(9, dist / 2.5), quiet: n++ > 1 }); RG.clears++; RG.stClears++; } }
      rgNerve(1);
      if (RG.broken > 0) { while (RG.broken > 0) { RG.broken--; voFreed(RG.broken); }
        if (kit && kit.pop) kit.pop(W.rgBackAll, { screen: { sx: 0.5, sy: 0.42 }, tone: 'white', secs: 2.0, key: 'nine54' }); }
      if (kit && kit.railsSlow) { kit.railsSlow(0.3, { secs: 0.08 }); RG.slowT = RG.t + 0.55; }
      if (kit && kit.edge) { kit.edge({ color: [1.0, 0.84, 0.5], k: 0.85, secs: 0.06 }); rgAt(0.3, () => { if (kit && kit.edge) kit.edge(null); }); }
      RG.kick = 1; RG.kickA = 0.45; RG.kickT = RG.t;
      rgCall(W.rgChantCall); sfx54('u54chantall', 1, 0); sfx54('u54mchantup', 0.95, 0); sfx54('u54clear', 0.8, 0, 0.8); if (kit && kit.buzz) kit.buzz([40, 30, 40, 30, 160]);
      for (let i = 1; i <= 10; i++) { const [x, z] = roadPos(RG.s - i * 2.6 * (RG.mirror ? -1 : 1), RG.d + (i % 2 ? 0.6 : -0.6)); RG.fx.push({ at: RG.t + i * 0.05, p: [x, 0.85, z], size: 1.6 }); }
      if (RG.boss) { for (const Q of RB.runners) if (Q.on) { Q.on = false; Q.burn = RG.t; RG.clears++; }
        if (RB.ph === 3 && RB.freed < 0) bossFreed(); } }
    /* (R100) THE CHANT'S WAVE on the road: a gold ring going out from where he stands, fast, and gone (laid with the bursts) */
    const CHW = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
      const g = x.createRadialGradient(128, 128, 96, 128, 128, 127); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.55, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 256, 256); const tx = new THREE.CanvasTexture(c); owned.push(tx);
      const m = new THREE.MeshBasicMaterial({ map: tx, color: 0xffc46a, transparent: true, depthWrite: false, opacity: 0, blending: THREE.AdditiveBlending, fog: false }); mats.push(m);
      const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); owned.push(q.geometry); q.rotation.x = -Math.PI / 2; q.renderOrder = 9; q.visible = false; q.frustumCulled = false; world.add(q); return q; })();
    function chantWaveTick() { const u = (RG.t - (RG.chantT == null ? -9 : RG.chantT)) / 0.9;
      if (u < 0 || u >= 1) { if (CHW.visible) CHW.visible = false; return; }
      const r = 1.2 + 30 * (1 - (1 - u) * (1 - u)); CHW.scale.set(r, r, 1); CHW.position.set(yaw.position.x, gy54(RG.d) + 0.06, yaw.position.z);
      CHW.material.opacity = 0.95 * (1 - u) * (1 - u); CHW.visible = true; }
    /* A STRETCH BEGUN, AND A STRETCH CLEARED: its rank from what it cost (S, A, B or C), the nerve lifted, the look back
       over his shoulder at the nine, and THE GAME'S PLACE KEPT: the mark says which stretch is next and how many of the
       nine have stopped, and the run is held as it stands (kit.losePoint), so a loss begins that stretch again */
    function stretchBegin(k) { RG.stg = k; RG.stDone = false; RG.called = false; RG.stClears = 0; RG.stHits = 0; RG.stThrough = 0; RG.stBroken = 0; RG.stPerf = 0; RG.stShots = 0; RG.stLanded = 0; }
    /* THE NINE STEADY HIM where the run is held (15 Dec 2026). A loss begins the stretch again AS IT STOOD (the plan's 9.3.1): a slow
       player reached the fourth stretch with Sanity 40 (build 54), and one who reaches a held place with almost none would begin it
       again and again with almost none: nothing soft-locks (v7.4). So before the run is held his Sanity is brought up to a floor:
       45 on the road, 60 at the tree (its fight takes more). Said on the screen in plain words; never a gift over the floor */
    function rgSteady(min) { const san = kit && kit.stat ? kit.stat('sanity') : 100; if (!Number.isFinite(san) || san >= min) return;
      if (kit && kit.award) kit.award('sanity', min - san);          // (a gain: nothing of a minigame's price, which a worn amulet would halve)
      if (kit && kit.pop) kit.pop(W.rgSteady, { screen: { sx: 0.5, sy: 0.42 }, tone: 'gold', secs: 2.0, key: 'nine54' }); }
    function rgCheckpoint(k) { rgSteady(45); play.found = new Set((k > 0 ? ['st' + k] : []).concat(RG.broken > 0 ? ['bk' + Math.min(3, RG.broken)] : [])); saveMark(); if (kit && kit.losePoint) kit.losePoint(); }
    function stretchDone() { RG.stDone = true;
      const cost = RG.stHits + RG.stBroken + (RG.stThrough >= 2 ? 1 : 0), r = ['S', 'A', 'B', 'C'][Math.min(3, cost)]; RG.ranks.push(r);
      RR.st[RG.stg] = { r, clears: RG.stClears, perf: RG.stPerf, shots: RG.stShots, landed: RG.stLanded, hits: RG.stHits };   // (R97: kept for the results card)
      rgNerve(RN.stretch); RG.glanceT = RG.t + 0.5;
      if (kit && kit.pop) kit.pop(W.rgRank.replace('{r}', r), { screen: { sx: 0.5, sy: 0.3 }, tone: 'gold', big: true, secs: 1.6, key: 'call54' });
      sfx54('u54cleared', 0.7, 0); sfx54('u54mswell', 0.9, 0);    // (the gong and the score's swell)
      { const k = RG.stg; rgAt(1.8, () => voSay('after' + k, { pri: 2, wait: 4 })); }             // (what he saw, and what he thinks it was: said as the road goes quiet)
      if (RG.stg + 1 < RST.length - 1) rgCheckpoint(RG.stg + 1); }

    /* ---------------------------------------------------------------- what the engine asks every frame: where his eyes
       are and how they look. He walks the footway toward the village; the lens turns a little toward what is coming for him
       (it guides: R32), and falls to the road at his feet while EYES DOWN is held */
    /* what is about to land (its ring red): the one furthest along; and, with nothing landing, the nearest thing that is
       coming (one that only stands there does not draw his eyes: the lady in red is never pointed out) */
    function rgHot() { let best = null, bu = 0; for (const G of RG.ghosts) { if (!G.at || !GH_OPEN[G.kind].includes(G.st)) continue; const u = ghRing(G); if (u > bu) { bu = u; best = G; } } return best; }
    function rgFocus() { let best = null, bs = 1e9;
      for (const G of RG.ghosts) { if (!G.at || G.idle || !GH_OPEN[G.kind].includes(G.st)) continue; const gp = ghostGap(G); if (gp < 0.3 || gp > 26) continue; if (gp < bs) { bs = gp; best = G; } }
      return best; }
    /* under the tree, with nothing landing: Ryan and the strands over him; then the nearest of its hair on the ground */
    function bossAim() {
      /* (15 Dec 2026, the fight's pictures on build 56: the lens followed the hair furthest along down to his own feet,
         and Ryan, the tree and the lady in red left the picture: the path alone for seconds at a time. ITS SECOND PART
         IS ONE HELD FRAME: a point on the path two fifths of the way to Ryan, so he and the tree's foot stand in the
         picture's upper half and the path runs down its lower half to the screen's foot, where the hair must be
         stopped; it leans a tenth of the way toward the hair that is furthest along, never more) */
      if (RB.ph === 2) { const [ax, az] = roadPos(RG.s + 5.2, RG.d - 0.5), o = [ax, 0.5, az];
        let best = null, bu = -1; for (const Q of RB.runners) if (Q.on && Q.u > bu) { bu = Q.u; best = Q; }
        if (best) { o[0] += (best.tip[0] - o[0]) * 0.12; o[2] += (best.tip[2] - o[2]) * 0.12; }
        return o; }
      /* (15 Dec 2026, the fight's first pictures: aimed straight over his head, Ryan stood in the middle and went under the
         EYES DOWN button whenever the lens tilted to what the tree sent. The lens now aims a fifth of the way from him toward
         the crown its strands come from: he stands right of the middle, the strands' lower halves in the clear) */
      const A = RB.strands.length ? RB.strands[2].a : RB.head; return [RB.head[0] + (A[0] - RB.head[0]) * 0.2, RB.head[1] + 1.9, RB.head[2] + (A[2] - RB.head[2]) * 0.2]; }
    /* WHILE NOTHING IS COMING THE LENS LOOKS ABOUT, as a walker at night does (R40): up through the crown he is coming
       under, across the road at the far lights, down at the drain, ahead to the next lamp. A stream of its own (v6.15).
       Never near THE TREE: there his eyes keep to the road (the chapter's own rule: don't look) */
    const idleRnd = () => ((RG.q2 = (RG.q2 * 9301 + 49297) % 233280) / 233280);
    function idleLook() {
      if (RG.boss || RG.t < RG.idleAt || RG.s < RS.limb[1] + 12 || rgLeft()) return;
      const nxt = rgWaves()[RG.wave]; if (nxt && RG.s - nxt.s < 3.2) return;
      const r = idleRnd(), T = treeAhead(RG.s, 3, 11), L = lampAhead(RG.s, 8, 30);
      if (r < 0.3 && T) camTo(wp54(T[0] - 0.5, T[1] + 1.5, 7.2), { zoom: 1.2, secs: 2.0, how: 'creep' });
      else if (r < 0.52) camTo(wp54(RG.s - 16, 13.5, 3.2), { zoom: 1.5, secs: 2.0, how: 'pan' });
      else if (r < 0.74) camTo(wp54(RG.s - 7, -6.6, 0.3), { zoom: 1.15, secs: 1.7, how: 'pan' });
      else if (L != null) camTo(wp54(L, 3.4, 6.6), { zoom: 1.7, secs: 1.8, how: 'pan' });
      else camTo(wp54(RG.s - 30, 0.4, 1.2), { zoom: 1.8, secs: 1.8, how: 'creep' });
      RG.idleAt = RG.t + 3.6 + idleRnd() * 3.2;
    }
    function rgPose(t, dt) {
      /* (faceOut turns a BODY, which faces +z, toward the village; the lens looks down -z, so its turn is that and a half turn: v5.0) */
      const [x, z] = roadPos(RG.s, RG.d), face = faceOut(RG.s) + Math.PI + (RG.mirror ? Math.PI : 0), C = RG.cam, hot = rgHot();
      /* ONE SUBJECT AT A TIME: what is about to land, at once, wherever it is; the shot an entrance asked for; under the
         tree, Ryan and what holds him; the nearest thing coming; the road ahead */
      let sub = null, w = 2.6, zoom = 1, roll = 0;
      if (RG.grab && RG.grab.G.on && RG.grab.G.face) { sub = RG.grab.G.face; w = CAMW.whip; zoom = 1.06; }          // (R97: held, his eyes on the one that has him)
      else if (hot) { sub = ghRing(hot) >= 1 && hot.face ? hot.face : hot.at; w = CAMW.whip; zoom = 1 + 0.1 * ghRing(hot); }
      else if (C.sub && RG.t < C.until && camLive(C.sub)) { sub = C.sub.kind ? C.sub.at : C.sub; w = C.w; zoom = C.zoom; roll = C.roll;
        /* (at the tree he looks only PART-WAY to what it sends: Ryan stays in the picture, and clear of the button) */
        if (RG.boss && sub) { const b = bossAim(); sub = [sub[0] * 0.55 + b[0] * 0.45, sub[1] * 0.55 + b[1] * 0.45, sub[2] * 0.55 + b[2] * 0.45]; zoom = 1 + (zoom - 1) * 0.5; } }
      else if (RG.boss) { sub = bossAim(); w = 2.4; }
      else { const F = rgFocus(); if (F) sub = F.at; }
      let wantYaw = RG.cy.x - angN(RG.cy.x), wantPitch = RG.boss ? 0.2 : RW.upPitch;
      if (sub) { const off = angN(Math.atan2(-(sub[0] - x), -(sub[2] - z)) - face), dist = Math.hypot(sub[0] - x, sub[2] - z);
        wantYaw = RG.cy.x + angN(off - RG.cy.x); wantPitch = Math.max(-1.05, Math.min(1.3, Math.atan2(sub[1] - RW.eye, Math.max(0.35, dist)))); }
      if (RG.camHold) { wantYaw = RG.camHold[0]; wantPitch = RG.camHold[1]; w = 30; zoom = RG.camHold[2] || 1; }      // (a probe's own aim)
      const sd = RG.frozen ? 0 : Math.min(0.25, Math.max(0, dt || 0));
      spr54(RG.cy, wantYaw, w, sd); spr54(RG.cp, wantPitch, w, sd); spr54(RG.cz, zoom, Math.max(3, w * 0.7), sd); spr54(RG.cr, roll, 3, sd);
      RG.cy.x = angN(RG.cy.x);
      const dk = rgEase(RG.downK), bob = Math.sin(RG.dist * (2 * Math.PI / 0.74)) * 0.022 * Math.min(1, RG.v / 0.6), sway = Math.sin(RG.dist * (Math.PI / 0.74)) * 0.012;
      const ku = (RG.t - RG.kickT) / 0.5, kick = ku >= 0 && ku < 1 ? (1 - ku) * (1 - ku) * (RG.kickA || 1) : 0;
      const portrait = innerHeight > innerWidth;
      /* (the film's means, R33, each a function of the game's clock: THE LOOK BACK over his shoulder once a stretch is
         cleared, the nine behind him, a second and a half; THE DIP as a lamp dies, his torch going toward his feet and coming
         back up the road (a glance of eleven degrees, a second long: at twenty-six, the first cut's, a phone showed only
         the path for a second while the row vanished: the parade's own picture, build 47); A SLOW CREEP IN of the lens while a ring is red; a hair's kick for each breath; and a long
         lens shows the hand that holds it: a breath's sway, never a bounce) */
      const gu = (RG.t - RG.glanceT) / RN.glance, gl = gu >= 0 && gu < 1 ? Math.pow(Math.sin(Math.PI * gu), 0.7) : 0;
      const du = (RG.t - RG.dipT) / 1.0, dip = du >= 0 && du < 1 ? Math.sin(Math.PI * du) : 0;
      const tu = (RG.t - RG.tapT) / 0.12, tk = tu >= 0 && tu < 1 ? 1 - tu : 0;
      const zk = Math.max(0.6, RG.cz.x) * (1 + 0.1 * RG.zoomK), fov = 2 * Math.atan(Math.tan((portrait ? 70 : 60) * Math.PI / 360) / zk) * 180 / Math.PI, hand = 0.0022 * zk * (1 - dk);
      /* (R97: THE CLEAR'S PUNCH, held through its freeze on the game's clock and shaken out after; SEIZED, the lens shaken in his
         hands and dragged down as his time goes, every tap jolting it back) */
      const cu = (RG.t - RG.clrT) / 0.26, cpk = cu >= 0 && cu < 1 ? (1 - cu) * (1 - cu) : 0, G2 = RG.grab, gw = G2 ? G2.w : 0,
            gpull = G2 ? 0.16 * rg01(gw / RW.grabWin) * (1 - G2.k) : 0, gsh = G2 ? 0.028 : 0;
      /* (R103) THE HIT'S SHAKE: the whole view thrown about for most of a second, hard at once and dying away (yaw, pitch and roll on
         three unrelated beats, the eye itself knocked a few centimetres), the lens punched in a little */
      const hu = (RG.t - (RG.hitT == null ? -9 : RG.hitT)) / 0.85, hs = hu >= 0 && hu < 1 ? (1 - hu) * (1 - hu) : 0;
      const pk = { yaw: cpk * 0.01 * Math.sin(cu * 41) + gsh * 0.5 * Math.sin(gw * 31) + hs * 0.055 * (Math.sin(hu * 61) + 0.5 * Math.sin(hu * 97 + 1.3)),
                   pitch: cpk * 0.008 * Math.sin(cu * 37 + 1) - gpull + gsh * 0.4 * Math.sin(gw * 27 + 2) + hs * 0.045 * Math.sin(hu * 67 + 0.7),
                   roll: cpk * 0.018 * Math.sin(cu * 29) + gsh * Math.sin(gw * 23) + hs * 0.11 * Math.sin(hu * 43 + 2.1), fov: (1 - 0.04 * cpk) * (1 - 0.06 * hs) };
      const hx = hs * 0.05 * Math.sin(hu * 73), hy = hs * 0.035 * Math.sin(hu * 59 + 1.1);
      return { x: x + sway * Math.cos(face) + hx * Math.cos(face), y: RW.eye + bob + hy, z: z - sway * Math.sin(face) - hx * Math.sin(face),
               yaw: face + RG.cy.x * (1 - dk) * (1 - gl) + RN.glanceYaw * gl + hand * Math.sin(RG.t * 1.7 + 1.3) + pk.yaw,
               pitch: (RG.cp.x * (1 - dk) + RW.downPitch * dk) * (1 - gl) - 0.06 * gl - 0.2 * dip * (1 - dk) + kick * 0.22 + tk * 0.012 + hand * Math.sin(RG.t * 2.3) + pk.pitch,
               roll: kick * 0.09 * Math.sin(ku * 26) + RG.cr.x * (1 - dk) + pk.roll, fov: (fov + 4 * gl) * pk.fov };
    }
    /* where the objective's box ends on the page, in px (null while it is not shown) */
    let _obEl = null;
    function rgObjBox() { if (!_obEl) _obEl = document.querySelector('#objective .obox') || document.getElementById('objective'); if (!_obEl) return null;
      const r = _obEl.getBoundingClientRect(); return r.height > 4 && r.bottom > 0 ? r.bottom : null; }
    /* the rings over what is coming, and his breath's five marks round the hold (the seam's canvas) */
    function rgMarks() {
      const L = RG.marks; L.length = 0;
      const ex = yaw.position.x, ez = yaw.position.z, T = RG.t, Ww = innerWidth, Hh = innerHeight;
      /* THE GAME'S OWN HUD FOLLOWS THE ENGINE'S ONE SCALE (v30.0, R81 to R92): the number the engine itself wrote on the
         page for its HUD (`--hudK` on the root's own style: absent at full size; main.js hudScaleSet), so the plate, the
         marks and the beads are a squeezed page's size with everything else on it (a 384 x 650 page: three quarters;
         its first picture had the plate at full size, wider than the objective over it). Never read from the hold
         button's drawn size: it is drawn a little smaller while it is pressed, and the plate would twitch with it */
      const S = kit.railsState(), Hd = S && S.holdAt, hk0 = parseFloat(document.documentElement.style.getPropertyValue('--hudK')), hk = hk0 > 0.3 && hk0 < 2 ? hk0 : 1;
      RG.hk = hk;
      const scaled = (fn) => (g, x, y, r, w, h) => { g.save(); g.translate(x, y); g.scale(hk, hk); fn(g, r / hk, w, h); g.restore(); };
      /* EVERY MARK IS DRAWN BY THE GAME'S OWN HAND (c_zhud.js; his R41): the seam only says where each stands.
         THE TREE'S LOOK first, under all the rest: its regard coming down from the top of his sight */
      /* HIS LIDS while his eyes are down, under everything else of the game's own (c_zhud.js lids) */
      if (RG.downK > 0.004) { const dk = rgEase(RG.downK); L.push({ sx: 0, sy: 0, r: 1, draw: (g, x, y, r, w, h) => H54.lids(g, w, h, { k: dk, t: T }) }); }
      if (RG.look) { const K = RG.look, st = K.st, u = st === 'warn' ? rg01((T - K.t0) / K.warn) : st === 'held' ? rg01((T - K.t1) / RN.lookHold) : rg01((T - K.t1) / 0.9);
        L.push({ sx: 0, sy: 0, r: 1, draw: (g, x, y, r, w, h) => H54.look(g, w, h, { st, u, t: T }) }); }
      /* THE RING ON EACH GHOST: pale while it only stands or hangs, amber as it comes, red and closing as it strikes.
         Sized by the ANGLE it takes of his sight, so a ring is the same ring at thirty metres and at arm's length (and
         a far one is never drawn smaller than a finger can find); it flies in as a thing is first seen */
      /* (where the nine's plate stands, read once a frame: 10 px under the objective's own box. THE CHEVRONS AT THE SCREEN'S EDGE KEEP
         UNDER IT: at the top of the screen they were drawn over the stat bars, seen in the tree fight's own picture on build 58) */
      const ob = rgObjBox(), nineTop = ob ? ob + 10 * hk : Hh * (Hh > Ww ? 0.22 : 0.28), edgeMin = (nineTop + 74 * hk) / Hh;
      for (const G of RG.ghosts) { if (!G.at || !GH_OPEN[G.kind].includes(G.st)) continue; const gp = ghostGap(G), u = ghRing(G), at = u >= 1 && G.face ? G.face : G.at;
        const dist = Math.max(0.3, Math.hypot(at[0] - ex, at[1] - RW.eye, at[2] - ez));
        if (G.born == null) { G.born = T; G.seen0 = [G.s, G.d]; }
        if (u > 0 && !G.toldV) { G.toldV = true; voSay('tell', { pri: 1 }); }
        const near = gp < 7 || G.st === 'dive' || G.st === 'arc', st = u > 0 ? 'red' : near ? 'near' : 'there', age = T - G.born, seed = G.ph || 0;
        L.push({ at, rm: u > 0 ? dist * 0.2 : Math.max(Math.min(0.55, dist * 0.16), dist * 0.045), draw: (g, x, y, r) => H54.reticle(g, x, y, r, { st, u, t: T, age, seed, k: hk }) });
        /* (one that is coming and is NOT in his sight: chevrons at the edge of the screen on its side, red if its ring is) */
        if ((u > 0 || !G.idle) && !ghSeen(G)) { const off = angN(Math.atan2(-(at[0] - ex), -(at[2] - ez)) - yaw.rotation.y), pv = Math.atan2(at[1] - RW.eye, Math.hypot(at[0] - ex, at[2] - ez)) - pitch.rotation.x;
          const vf = camera.fov * Math.PI / 360, hf = Math.atan(Math.tan(vf) * camera.aspect), kx = Math.max(-1, Math.min(1, off / hf)), ky = Math.abs(off) > 1.6 ? 0 : Math.max(-1, Math.min(1, pv / vf));
          const sx = 0.5 - kx * 0.45, sy = Math.max(Math.min(edgeMin, 0.45), 0.5 - ky * 0.43), ang = Math.atan2((0.5 - ky * 0.43 - 0.5) * Hh, (sx - 0.5) * Ww), red = u > 0;
          L.push({ sx, sy, r: 1, draw: scaled((g) => H54.edge(g, 0, 0, ang, { red, t: T })) }); } }
      /* THE NINE AND THEIR NERVE: a plate of dark glass under the objective (placed by measure: 10 px under the
         objective's own box where it really stands, read each frame: on a phone that box is one line or two); THE CHANT
         GATHERING at the screen's foot until its button stands in the middle */
      { const top = nineTop, nerve = RG.nerve, broken = RG.broken, pw = Math.min(236, Ww * 0.6 / hk);
        L.push({ sx: 0.5, sy: top / Hh, r: 1, draw: scaled((g) => H54.nine(g, 0, 0, { nerve, broken, t: T, w: pw, label: W.rgNine, flare: rg01(1 - (RG.t - (RG.flareT == null ? -9 : RG.flareT)) / 1.3) })) });
        /* (the chant's gauge is the engine's own button now: chantBtn) */ }
      if (RG.boss) bossMarks(L);
      /* (the tracker's 9 row 10, boss70 05: a ring on the tree's crown was drawn across THE NINE's plate at the top. Every mark
         that stands at a place in the world is cut away where the plate stands, the plate and 6 px round it: what is drawn
         over the HUD is the HUD's) */
      { const pw2 = Math.min(236, Ww * 0.6 / hk) * hk / 2 + 6, px0 = Ww / 2 - pw2, px1 = Ww / 2 + pw2, py0 = nineTop - 6, py1 = nineTop + (RG.streak >= 3 ? 108 : RG.streak >= 2 ? 92 : 74) * hk;
        for (const m of L) if (m.at && m.draw && !m.cut54) { const d0 = m.draw; m.cut54 = true;
          m.draw = (g, x, y, r, w, h) => { g.save(); g.beginPath(); g.rect(0, 0, Ww * 4, Hh * 4); g.rect(px0, py0, px1 - px0, py1 - py0); g.clip('evenodd'); d0(g, x, y, r, w, h); g.restore(); }; } }
      /* (R97) WHERE THE LAST HIT CAME FROM; THE MARKS HIS TAPS LEFT; THE STREAK under the nine's plate (with what it pays, from the
         third); SEIZED, the fight to break the hold. Drawn over the rings */
      if (RG.hurt) { const u = (T - RG.hurt.t0) / 1.25, a = RG.hurt.a; if (u >= 1 || u < 0) RG.hurt = null; else L.push({ sx: 0, sy: 0, r: 1, draw: (g, x, y, r, w, h) => H54.hurt(g, w, h, { a, u, k: hk }) }); }
      for (let i = RG.tapFx.length - 1; i >= 0; i--) { const f = RG.tapFx[i], u = (T - f.t0) / (f.k === 'miss' ? 0.5 : 0.34); if (u >= 1 || u < 0) { RG.tapFx.splice(i, 1); continue; }
        L.push({ sx: f.x / Ww, sy: f.y / Hh, r: 1, draw: (g, x, y) => H54.tapMark(g, x, y, { u, miss: f.k === 'miss', perfect: f.k === 'perf', k: hk, word: W.rgMiss }) }); }
      { const n = RG.streak, lu = RG.lostT > 0 ? (T - RG.lostT) / 0.7 : 9, lost = n >= 2 ? null : lu, lostN = RG.lostN, bump = (T - RG.streakT) / 0.3;
        if (n >= 2 || (lu >= 0 && lu < 1)) { const sub = n >= 3 ? W.rgRowChant : '', top2 = nineTop + 58 * hk;
          L.push({ sx: 0.5, sy: top2 / Hh, r: 1, draw: scaled((g) => H54.streak(g, 0, 0, { n, t: T, bump, lost, lostN, label: W.rgRow, sub })) }); } }
      if (RG.grab) { const R = RG.grab, u = rg01(R.w / RW.grabWin), bump = (T - R.tapT) / 0.18, word = finger54() ? W.rgGrabTap : W.rgGrabKey, k = R.k, gt = R.w;
        L.push({ sx: 0, sy: 0, r: 1, draw: (g, x, y, r, w, h) => H54.grab(g, w, h, { k, u, t: gt, s: hk, bump, word }) }); }
      /* HIS BREATH: five beads of gold over the hold; the next one seen coming back while his eyes are down */
      if (Hd) { const n = RG.breath, part = RG.held && RG.breath < RW.breath ? RG.refT / RW.refill : 0;
        L.push({ sx: Hd[0] / Ww, sy: Hd[1] / Hh, r: Hd[2], draw: scaled((g, r) => H54.breath(g, 0, 0, r, { n, of: RW.breath, part, t: T })) }); }
      kit.railsMarks(L);
    }
    /* ================================================================ THE ENTRANCES (the plan's 9.3.3b; his R38 to R40): each a
       way something comes, FROM ITS OWN SIDE, AT ITS OWN DISTANCE, with what the lens does for it. `side` is where it
       comes from (A ahead, L the road, R the bank, U above, B behind, X either, T the tree): no two in a row from one
       side. `can(s)`: whether the road has what it needs at that place. Each is fired alone by a probe
       (dbg.rails.beat). A `stand`, `hangUp` or `mark` thing can be blown from where it is: the breath reaches. */
    /* THE NINE LOOK ROUND at what comes for them: their heads only, within a neck's reach, eased on and off (the
       machinery's gaze, which follows the thing as it moves); the ones named, or the whole line */
    function nineLook(G, who) { const L = who || FOL.slice(); for (const F of L) if (F.P && F.P.ready) gaze(F.P, G.at, { secs: 0.5, reach: 0.9 });
      tick54(() => !G.on || !camLive(G), () => { for (const F of L) if (F.P) gaze(F.P, null, { secs: 0.8 }); }, 0.3); }
    const BEATS = {
      /* FAR LAMP: a figure stands under the lamp ahead; the lamp goes dark a moment; it is nearer; dark; nearer; it comes */
      farLamp: { side: 'A', kind: 'pocong', can: (s) => lampAhead(s, 16, 40) != null, go() {
        const ls = lampAhead(RG.s, 16, 40); if (ls == null) return BEATS.crosser.go();
        const li = lampAt(ls), st0 = LAMPS[li].st === 'dead' ? 'dead' : LAMPS[li].st, G = ghostSpawn(ls + 0.9, 1.1, false, { st: 'stand' }); if (!G) return;
        camTo(G, { zoom: 2.3, secs: 3.6, how: 'pan' }); sfx54('u54far', 0.8, 0);
        const jump = (a, last) => { if (!G.on || G.st !== 'stand') return; lampSet(li, 'dead'); sfx54('u54lampdie', 0.6, 0);
          rgAt(0.34, () => { lampSet(li, st0); if (!G.on || G.st !== 'stand') return; G.s = RG.s - a; G.d = last ? 0.35 : 0.8; ghostPlace(G);
            if (last) { G.st = 'come'; G.t = 0; G.bound = true; } camTo(G, { zoom: last ? 1.2 : 1.7, secs: 2.2, how: 'whip' }); }); };
        rgAt(1.8, () => jump(13.5, false)); rgAt(3.5, () => jump(7.5, true)); } },
      /* TRUNK: one hop out from behind the road tree he is passing; it leans back at once */
      trunk: { side: 'R', kind: 'pocong', can: (s) => !!treeAhead(s, 1.2, 4.4), go() {
        const T = treeAhead(RG.s, 1.2, 4.4); if (!T) return BEATS.drain.go();
        const G = ghostSpawn(T[0] - 1.25, T[1] - 0.1, false, { st: 'cross' }); if (!G) return;
        G.from = [G.s, G.d, 0]; G.to = [T[0] - 1.5, T[1] + 1.75, 0]; G.then = (g) => { g.st = 'tell'; g.t = 0; sfx54('u54poctell', 0.9, 0); };
        sfx54('u54knock', 0.9, 0); camTo(G, { zoom: 1.15, secs: 2.2, how: 'whip' }); } },
      /* DRAIN: up out of the trench, over its rail in one high hop, straight at him from the side */
      drain: { side: 'R', kind: 'pocong', can: (s) => Math.abs(s - 5.5 - RS.tree) > 9, go() {
        const s = clearOfTrees(RG.s - 5 - rgRnd() * 1.5); if (Math.abs(s - RS.tree) < 7) return BEATS.fake.go();
        const G = ghostSpawn(s, -5.65, false, { y0: -1.05 }); if (!G) return;
        G.vaultTo = [s + 0.5, -3.7]; sfx54('u54splash', 0.9, 0);
        camTo(wp54(s, -5.5, 0.1), { zoom: 1.3, secs: 1.3, how: 'whip' }); rgAt(1.15, () => { if (G.on) camTo(G, { zoom: 1.1, secs: 2.4, how: 'follow' }); }); } },
      /* ACROSS: three stand along the far kerb; one bounds across the road; then another, faster; the third is gone */
      across: { side: 'L', kind: 'pocong', go() {
        const Gs = [10.5, 15.5, 21].map((a, i) => ghostSpawn(RG.s - a, 9.25 - i * 0.2, false, { st: 'stand' })).filter(Boolean); if (!Gs.length) return;
        camTo(Gs[Math.min(1, Gs.length - 1)], { zoom: 1.5, secs: 2.6, how: 'pan' }); sfx54('u54far', 0.8, 0);
        const order = Gs.slice(); for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rgRnd() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; }
        const send = (G, fast) => { if (!G || !G.on || G.st !== 'stand') return; G.st = 'come'; G.t = 0; G.bound = true; G.fast = !!fast; camTo(G, { zoom: 1.2, secs: 2.6, how: 'follow' }); };
        rgAt(2.0, () => send(order[0], false)); rgAt(5.0, () => send(order[1], true));
        rgAt(7.5, () => { const G = order[2]; if (G && G.on && G.st === 'stand') { G.st = 'fadeout'; G.t = 0; } }); } },
      /* CROWN: two hang in the tree's crown on their ties, turning; one's tie lets go as he comes under it and it
         drops; the other is lowered, or only hangs there until he has passed */
      crown: { side: 'U', kind: 'pocong', can: (s) => !!treeAhead(s, 4.5, 9.2), go() {
        const T = treeAhead(RG.s, 4.5, 9.2); if (!T) return BEATS.across.go();
        const up = (ds, dd, y) => ghostSpawn(T[0] + ds, T[1] + dd, false, { st: 'hangUp', y0: y, air: true }), A = up(0.4, 2.3, 5.5), B2 = up(-1.2, 3.3, 6.2); if (!A) return;
        camTo(wp54(T[0] - 0.4, T[1] + 2.8, 6.0), { zoom: 1.3, secs: 3.4, how: 'pan' }); sfx54('u54creak', 0.8, 0);
        const first = B2 && rgRnd() < 0.5 ? B2 : A, other = first === A ? B2 : A;
        first.dropS = T[0] + 3.0 + rgRnd() * 0.8;
        if (other) { if (rgRnd() < 0.6) rgAt(2.4 + rgRnd() * 1.6, () => { if (other.on && other.st === 'hangUp') { other.st = 'lower'; other.t = 0; other.y0 = other.y; other.idle = false; } }); else other.idle = true; } } },
      /* CROSSER: one bounds across the road far off and into the trees; seconds later it comes out of them beside him */
      crosser: { side: 'A', kind: 'pocong', go() {
        const G = ghostSpawn(RG.s - 27, 9.4, false, { st: 'cross' }); if (!G) return;
        G.from = [G.s, G.d, 0]; G.to = [clearOfTrees(RG.s - 23.5), -7.4, 0];
        G.then = (g) => { g.st = 'hid'; g.t = 0; ghostShow(g, false);
          rgAt(2.0 + rgRnd() * 2.6, () => { if (!g.on || g.st !== 'hid') return; const s = clearOfTrees(RG.s - 4.2); if (Math.abs(s - RS.tree) < 7) { ghostGone(g); return; }
            g.s = s; g.d = -7.0; g.y = 0; ghostShow(g, true); ghostFade(g, 1); g.st = 'vault'; g.t = 0; g.from = [g.s, g.d, 0]; g.to = [s + 0.4, -3.6, 0]; g.fast = true;
            sfx54('u54rustle', 1, 0); camTo(g, { zoom: 1.1, secs: 2.4, how: 'whip' }); }); };
        sfx54('u54far', 0.8, 0); camTo(G, { zoom: 2.2, secs: 5.6, how: 'follow' }); } },
      /* FALSE ALARM: a rustle; the lens finds only leaves; it is already coming from his other side, fast */
      fake: { side: 'X', kind: 'pocong', go() {
        const flip = rgRnd() < 0.5;                              // (which side the noise is on: the bank's leaves, or the road's far hedge)
        sfx54('u54rustle', 1, 0); camTo(flip ? wp54(RG.s - 6, 10.6, 1.2) : wp54(RG.s - 5.5, -7.6, 1.5), { zoom: 1.2, secs: 1.2, how: 'whip' });
        rgAt(1.0, () => { const G = flip ? ghostSpawn(clearOfTrees(RG.s - 3.6), -4.4, true, {}) : ghostSpawn(RG.s - 3.4, 6.8, true, {}); if (!G) return;
          G.bound = true; sfx54('u54pochop', 1, 0); camTo(G, { zoom: 1.1, secs: 2.4, how: 'whip' }); }); } },
      /* TAIL: one comes up behind the last of the nine; a devotee calls out; the lens turns right round */
      tail: { side: 'B', kind: 'pocong', can: () => FOL.length > 0, go() {
        const F = FOL.length ? FOL.reduce((a, b) => (b.s > a.s ? b : a)) : null; if (!F) return BEATS.fake.go();
        const G = ghostSpawn(F.s + 6, F.d + 0.25, false, {}); if (!G) return; G.tgt = F; G.bound = true; G.tellAt = 2.2;
        if (kit && kit.pop) kit.pop(W.rgBehind, { screen: { sx: 0.5, sy: 0.4 }, tone: 'white', big: true, secs: 1.4, key: 'nine54' }); sfx54('u54cry', 0.9, 0);
        nineLook(G, FOL.slice().sort((a, b) => b.s - a.s).slice(0, 4));
        camTo(G, { zoom: 1.3, secs: 4.5, how: 'whip' }); } },
      /* FLANK: a file of three marches across the road at the nine's side: all three before the first reaches them */
      flank: { side: 'B', kind: 'soldier', can: () => FOL.length > 2, go() {
        if (SOLDIERS.some(G => G.on) || FOL.length < 3) return BEATS.tail.go();
        const byS = FOL.slice().sort((a, b) => a.s - b.s);                   // from the front of the line to its back
        SOLDIERS.forEach((G, i) => { const F = byS[Math.min(byS.length - 1, 1 + i * 3)]; ghostStart(G, { st: 'march', s: F.s + 0.6, d: 9.3 + i * 1.0, rank: i, walked: 0, tgt: F, v: 1.9, chargeAt: 3.4 }); });
        if (kit && kit.pop) kit.pop(W.rgFlank, { screen: { sx: 0.5, sy: 0.4 }, tone: 'white', big: true, secs: 1.6, key: 'nine54' }); sfx54('u54march', 1, 0);
        nineLook(SOLDIERS[0]);
        camTo(SOLDIERS[0], { zoom: 1.25, secs: 5.5, how: 'whip' }); } },
      /* THE PARADE: three headless men at attention in a row under the lamp; the lamp dies; one runs at him from the road,
         then one from behind on the verge, then one is standing in front of him: each a little faster */
      parade: { side: 'A', kind: 'soldier', can: (s) => s - RS.lampFlick > 6 && s - RS.lampFlick < 14, go() {
        if (SOLDIERS.some(G => G.on)) return BEATS.crosser.go();
        const ls = RS.lampFlick, li = lampAt(ls);
        /* (the row stands clear of the lamp's own post, which is 2.0 m toward the road: at 1.45 m apart its third man stood
           in front of the post and read as one thing with it: seen in the parade's own picture, 15 Dec 2026) */
        SOLDIERS.forEach((G, i) => ghostStart(G, { st: 'stand', s: ls + 0.7, d: -1.15 + i * 1.25, rank: i, walked: 0, solo: true }));
        camTo(SOLDIERS[1], { zoom: 1.6, secs: 2.2, how: 'pan' }); sfx54('u54far', 0.9, 0);
        rgAt(1.7, () => { lampSet(li, 'dead'); sfx54('u54lampdie', 0.9, 0); RG.dipT = RG.t;
          for (const G of SOLDIERS) if (G.on && G.st === 'stand') { G.st = 'hid'; G.t = 0; ghostShow(G, false); }
          const put1 = (G, s, d) => { if (!G.on || G.st !== 'hid') return; G.s = s; G.d = d; G.y = 0; ghostShow(G, true); ghostFade(G, 1); soldierGo(G); camTo(G, { zoom: 1.1, secs: 2.2, how: 'whip' }); };
          const quiet = () => !SOLDIERS.some(o => o.on && (o.st === 'charge' || o.st === 'grab' || o.st === 'hold' || o.st === 'back'));
          rgAt(1.15, () => { put1(SOLDIERS[0], RG.s - 2.4, 7.3);
            tick54(quiet, () => rgAt(0.4, () => { put1(SOLDIERS[1], clearOfTrees(RG.s + 4.4), -3.8);
              tick54(quiet, () => rgAt(0.35, () => put1(SOLDIERS[2], RG.s - 4.8, 0.35))); })); }); }); } },
      /* VERGE (R98, 16 Dec 2026, Chad: "Why repeat so many pocongs at the start?"): one headless soldier among the bank's trees
         beside him, at attention; a rustle, the lens finds him; he steps out and runs at him. The stair's foot teaches the far
         one (a pocong at the lamp) and the one from the side (this): two kinds before the bend, not two pocongs */
      verge: { side: 'R', kind: 'soldier', can: (s) => Math.abs(s - 6 - RS.tree) > 9, go() {
        const G = SOLDIERS.find(g => !g.on); if (!G) return BEATS.trunk.go();
        const s = clearOfTrees(RG.s - 6.2);
        ghostStart(G, { st: 'stand', s, d: -6.4, rank: 0, walked: 0, solo: true, turn: 0 });
        sfx54('u54rustle', 1, 0); camTo(wp54(s, -6.2, 1.4), { zoom: 1.35, secs: 1.3, how: 'whip' });
        rgAt(1.1, () => { if (!G.on || G.st !== 'stand') return; soldierGo(G); camTo(G, { zoom: 1.15, secs: 2.4, how: 'follow' }); }); } },
      /* THE SWARM (R100, 16 Dec 2026, Chad: "I also dont understand the point of the chant aloud button, when is it needed? I can clear
         the entire game without using it once ... If it is a mechanic, then it needs a reason to be utilized. It needs to be impactful
         and powerful and needed"): at the end of the lamp that dies and of the banana clumps, they come all at once from every side,
         more than his five breaths can answer, and at the nine. The game holds an instant and slows; "TOO MANY TO BLOW. CHANT
         ALOUD!"; the chant's button beats. What reaches the line costs the nine dearly (a hit, or one let past under his eyes down):
         without the chant one of them stops. With it, the road is cleared at a stroke */
      swarm: { side: 'X', kind: 'swarm', go() { swarmGo(); } },
      /* SENTRY: one marks time on the road's middle line far ahead, his back turned; then he turns and runs at him */
      sentry: { side: 'A', kind: 'soldier', go() {
        const G = SOLDIERS.find(g => !g.on); if (!G) return BEATS.crosser.go();
        ghostStart(G, { st: 'mark', s: RG.s - 24, d: 6.3, rank: 0, walked: 0, solo: true, goAt: 15 + rgRnd() * 3, turn: Math.PI, idle: true });
        camTo(G, { zoom: 2.2, secs: 2.8, how: 'pan' }); sfx54('u54march', 0.7, 0); } },
      /* PERCH: she hangs over the lamp's head against the sky; then she dives the whole way */
      perch: { side: 'U', kind: 'pontianak', can: (s) => lampAhead(s, 10, 18) != null, go() {
        const ls = lampAhead(RG.s, 10, 18); if (ls == null || PONTI.on) return BEATS.sea.go();
        ghostStart(PONTI, { st: 'perch', home: [ls + 0.1, 3.05, 6.95], s: ls + 0.1, d: 3.05, y: 6.95, wait: 2.3, pass: 0, hp: 2, side: 1, over: false, air: true });
        camTo(PONTI, { zoom: 2.0, secs: 2.8, how: 'pan' }); sfx54('u54pcry', 0.5, 0); } },
      /* THE SEA: she rises over the fence across the road and sweeps round in front of him to the bank's side; then dives */
      sea: { side: 'L', kind: 'pontianak', go() {
        if (PONTI.on) return BEATS.banana.go();
        ghostStart(PONTI, { st: 'arc', path: [[4, 12.6, 2.2], [17, 9, 8.0], [8.5, -0.9, 3.0]], dur: 3.4, s: RG.s - 4, d: 12.6, y: 2.2, pass: 0, hp: 2, side: -1, over: false, air: true });
        camTo(PONTI, { zoom: 1.8, secs: 3.8, how: 'whip' }); sfx54('u54pcry', 0.6, 0); } },
      /* BANANA: she stands low among the banana leaves on the bank; then rushes over the drain's rail */
      banana: { side: 'R', kind: 'pontianak', can: (s) => Math.abs(s - 7.5 - RS.tree) > 10, go() {
        if (PONTI.on) return BEATS.across.go(); const s = clearOfTrees(RG.s - 7.5);
        ghostStart(PONTI, { st: 'perch', home: [s, -8.4, 1.5], s, d: -8.4, y: 1.5, wait: 2.1, pass: 1, hp: 2, side: -1, over: false, air: true });
        camTo(PONTI, { zoom: 1.5, secs: 2.6, how: 'pan' }); sfx54('u54rustle', 0.8, 0); } },
      /* OVERHEAD: her shadow slides forward along the road beside him; she is above, going ahead; she turns and dives */
      overhead: { side: 'U', kind: 'pontianak', go() {
        if (PONTI.on) return BEATS.crosser.go();
        /* (over the ROAD beside him, clear of the crowns that reach over the path: her shadow goes along the tarmac at his left) */
        ghostStart(PONTI, { st: 'arc', path: [[-7, 5.4, 6.5], [1, 4.9, 5.0], [9, 4.2, 5.4]], dur: 1.8, s: RG.s + 7, d: 5.4, y: 6.5, pass: 1, hp: 2, side: 1, over: false, air: true });
        RG.shadow = RG.t; camTo(wp54(RG.s - 2.6, 4.9, RY54), { zoom: 1, secs: 0.8, how: 'whip' }); rgAt(0.75, () => { if (PONTI.on) camTo(PONTI, { zoom: 1.2, secs: 3, how: 'whip' }); }); sfx54('u54swoop', 1, 0); } },
      /* THE BUNDLE lying across the path, still: it sits up as he reaches it (the first fast one: as first built) */
      bundle: { side: 'A', kind: 'pocong', go() { const G = ghostSpawn(RG.s - 8.5, 0.05, true, { lying: true }); if (G) camTo(G, { zoom: 1.5, secs: 2.6, how: 'creep' }); } },
      /* THE LADY IN RED under lamp B, her back to him: from here on she is at her stations (ladyMove) */
      ladyLamp: { side: 'A', kind: 'redlady', go() { ladySpawn(RS.lampB + 1.4, 1.25, true); camTo(LADY, { zoom: 2.3, secs: 2.6, how: 'pan' }); sfx54('u54far', 0.9, 0); } },
      /* THE TREE LOOKS (as built); bundles let down from its limb on their ties, far ahead and high */
      look: { side: 'T', kind: 'look', over: true, go() { treeLook(false); } },
      lookFast: { side: 'T', kind: 'look', over: true, go() { treeLook(true); } },
      limb: { side: 'U', kind: 'pocong', over: true, go() {
        const A = ghostSpawn(RS.tree + 1.4, 0.35, false, { y0: 6.1, drop: true }), B2 = ghostSpawn(RS.tree + 0.4, -0.8, false, { y0: 6.1, drop: true });
        for (const G of [A, B2]) if (G) { G.air = true; G.bound = true; }
        camTo(wp54(RS.tree + 0.9, -0.2, 5.4), { zoom: 2.0, secs: 2.8, how: 'pan' }); sfx54('u54creak', 0.9, 0); } },
    };
    /* WHERE EACH STRETCH'S ENCOUNTERS BEGIN (the road's own metres; s falls as he walks), what is FIXED there (its
       signature), and THE POOL the rest are drawn from. A name ending in `!` is always played, at a drawn place that is
       not the stretch's first. The stretches (as 9.3.3 has them): 0 the stair's foot (it cannot be failed: it teaches the
       far one and the one from the side); 1 the bend; 2 the lamp that dies; 3 the banana clumps under the dead lamp;
       4 under the limb (the lady in red for the whole of it; the tree's two looks). */
    const SLOTS = [
      [[284.2, 'farLamp'], [277.6, 'verge']],
      [[266.4, null], [260, null], [253.6, null], [247, null], [241, null]],
      [[236.2, 'parade'], [229.5, null], [223.5, null], [218.5, null], [214.2, 'swarm']],
      [[210.6, null], [204.2, 'perch'], [197.6, null], [191, null], [186.4, null], [181.4, 'swarm']],
      [[176.5, 'ladyLamp'], [170, null], [162, 'look'], [155.5, 'limb'], [151, null], [147.5, 'lookFast']],
    ];
    /* (R98: stretch 1 was all pocongs, and so had been the stair's foot: seven encounters before anything else. Its pool takes the
       sentry and the pontianak's banana and overhead beside its single pocongs, and the many-at-once pocong beats, across and
       crown, wait for the stretches after it) */
    const POOL = [[], ['bundle!', 'drain', 'crosser', 'fake', 'tail', 'trunk', 'sentry', 'banana', 'overhead'], ['flank', 'sentry', 'across', 'crown', 'tail', 'fake', 'trunk'],
                  ['sea', 'banana', 'overhead', 'crosser', 'flank', 'tail', 'crown', 'drain'], ['flank', 'drain', 'fake', 'tail']];
    /* THE DRAW (R39: "This is so predictable"): for each free place, one of the pool that has not played in this stretch,
       that the road can stage there, and that does not come from the side the last one came from. The stream it draws
       from moves on with every attempt (railsBegin), so a second try is not the first again; a probe pins it */
    function planStretch(k) {
      const out = [], used = new Set(), pool = POOL[k] || [], must = pool.filter(n => n.endsWith('!')).map(n => n.slice(0, -1)), names = pool.map(n => n.replace('!', '')).filter(n => !must.includes(n));
      const free = SLOTS[k].map((q, i) => (q[1] ? -1 : i)).filter(i => i > 0), mustAt = {};
      for (const m of must) { if (!free.length) break; mustAt[free.splice(Math.floor(rgRnd() * free.length), 1)[0]] = m; }
      let prev = null, prevKind = k === 0 ? null : (out.length ? out[out.length - 1].kind : (RG.plan.length ? RG.plan[RG.plan.length - 1].kind : null));
      SLOTS[k].forEach(([s, fixed], i) => { let name = fixed || mustAt[i];
        if (!name) { const ok = (n) => !used.has(n) && (!BEATS[n].can || BEATS[n].can(s));
          /* (R98) a kind other than the last one's first, then a side other than the last one's, then anything the road can stage */
          let c = names.filter(n => ok(n) && BEATS[n].kind !== prevKind && BEATS[n].side !== prev);
          if (!c.length) c = names.filter(n => ok(n) && BEATS[n].kind !== prevKind);
          if (!c.length) c = names.filter(n => ok(n) && BEATS[n].side !== prev);
          if (!c.length) c = names.filter(ok);
          name = c.length ? c[Math.floor(rgRnd() * c.length)] : 'fake'; }
        used.add(name); const Bt = BEATS[name]; prev = Bt.side; prevKind = Bt.kind;
        out.push({ st: k, s: fixed ? s : s + (rgRnd() - 0.5) * 1.6, name, side: Bt.side, kind: Bt.kind, over: !!Bt.over || (k === 4 && name !== 'ladyLamp'), go: () => Bt.go() }); });
      return out; }
    function planAll() { RG.plan.length = 0; for (let k = 0; k < SLOTS.length; k++) for (const w of planStretch(k)) RG.plan.push(w); }
    const rgWaves = () => (RG.only ? RG.plan.filter(q => q.kind === RG.only) : RG.plan);
    /* BUSY: something is coming now (the next encounter waits for it; the walk slows). LEFT: anything of the stretch still
       there at all, a thing that only stands or hangs included (the stretch is not cleared, the game not over) */
    const GH_MID = ['reel', 'round', 'pushed', 'hid', 'fadeout'];
    const rgBusy = () => !!RG.look || RG.due.some(q => !q.quiet) || RG.ghosts.some(G => !G.idle && (GH_OPEN[G.kind].includes(G.st) || GH_MID.includes(G.st)));
    const rgLeft = () => !!RG.look || RG.due.some(q => !q.quiet) || RG.ghosts.some(G => GH_OPEN[G.kind].includes(G.st) || GH_MID.includes(G.st));
    /* her shadow on the path (OVERHEAD): a dark soft patch under her while she passes over, made once */
    let shadowQ = null;
    function shadowTick() {
      if (RG.shadow == null) { if (shadowQ && shadowQ.visible) shadowQ.visible = false; return; }
      const u = (RG.t - RG.shadow) / 2.2; if (u >= 1 || !PONTI.on) { RG.shadow = null; if (shadowQ) shadowQ.visible = false; return; }
      if (!shadowQ) { const m = new THREE.MeshBasicMaterial({ map: rgTex, color: 0x000000, transparent: true, depthWrite: false, opacity: 0 }); mats.push(m);
        shadowQ = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.7), m); owned.push(shadowQ.geometry); shadowQ.rotation.x = -Math.PI / 2; shadowQ.renderOrder = 3; world.add(shadowQ); }
      const p = wp54(PONTI.s, PONTI.d, gy54(PONTI.d) + 0.045); shadowQ.position.set(p[0], p[1], p[2]); shadowQ.rotation.z = faceOut(RG.s); shadowQ.material.opacity = 0.7 * Math.sqrt(Math.sin(Math.PI * u)); shadowQ.visible = true;
    }
    function rgFrame(t, dt, wdt) {
      /* (R97: the results card stands over the walk's end, on the wall's clock) */
      if (RG.card) { cardFrame(wdt || 0); return; }
      if (!RG.on || RG.ended) return;
      /* (a probe's hold: the clock stands, every ghost laid where its state has it, so a moment a fifth of a second
         long can be photographed: the chapter's dbg.rails) */
      if (RG.frozen) { if (RG.frozeAt == null) RG.frozeAt = t; for (const G of RG.ghosts.slice()) GH_TICK[G.kind](G, 0); burstTick(0); dfxTick(0); rgFx(); rgMarks(); return; }
      /* (held, the game's clock STOOD: the time the hold took is taken out of it, so what was to happen at a moment still
         happens at that moment, and a picture taken in a hold is of the instant it was asked for) */
      if (RG.frozeAt != null) { RG.tOff += t - RG.frozeAt; RG.frozeAt = null; }
      t -= RG.tOff;
      /* (the loss: asked of the engine until it takes it: a window was up) */
      if (RG.failed) { if (RG.loseWait && kit && kit.lose && kit.lose(rgLoss())) RG.loseWait = false; return; }
      stopTick(wdt || 0); grabTick(wdt || 0);                    // (R97: the clear's freeze let go; a soldier's hold, on the wall's clock)
      if (RG.boss) { bossFrame(t, dt); return; }
      RG.t = t;
      if (RG.slowT > 0 && RG.t >= RG.slowT) { RG.slowT = -9; if (kit && kit.railsSlow) kit.railsSlow(null, { secs: 0.25 }); }
      /* the walk: always forward (R32, R34). A walker's pace through what is coming, slower while a ring is red; a
         hurried one between waves with the road clear; a crawl where a wave is still standing as he comes to the next,
         and where the rail is running out: never a stop */
      const Wv = rgWaves(), nxt = Wv[RG.wave], alive = rgBusy(), glancing = RG.t >= RG.glanceT && RG.t - RG.glanceT < RN.glance;
      const tense = !!RG.look || RG.ghosts.some(G => ghRing(G) > 0), left = !!nxt || rgLeft();
      let want = tense ? RW.pace * 0.45 : alive ? RW.pace : (nxt && RG.s - nxt.s > 4) || !nxt ? RN.hurry : RW.pace;
      if (alive && nxt && !nxt.over) want *= Math.max(0.18, Math.min(1, (RG.s - nxt.s + 1.5) / 5));
      /* (past the last wave he walks UNDER THE TREE to lamp A: a walker's pace, the night's sound closed down round him) */
      if (!nxt && !alive) want = RW.pace * 1.2;
      { const under = !nxt && RG.s < RS.tree + 10 && RG.s > RS.tree - 9; if (under !== !!RG.hushed) { RG.hushed = under; if (kit && kit.hush) kit.hush(under ? 0.85 : 0, { secs: 1.4 }); } }
      if (left) want *= Math.max(0.16, Math.min(1, (RG.s - RW.to) / 6));
      RG.v += Math.max(-1.6 * dt, Math.min(1.2 * dt, want - RG.v)); RG.s -= RG.v * dt; RG.dist += RG.v * dt;
      RG.downK = rg01(RG.downK + (RG.held ? dt / RW.downSecs : -dt / RW.upSecs));
      RG.zoomK += Math.max(-2 * dt, Math.min(1.4 * dt, (tense ? 1 : 0) - RG.zoomK));
      if (RG.held && RG.breath < RW.breath) { RG.refT += dt; if (RG.refT >= RW.refill) { RG.refT -= RW.refill; RG.breath++; sfx54('u54refill', 0.5, 0); } }
      /* the next wave, as he reaches it with the road clear */
      if (nxt && RG.s <= nxt.s && (!alive || (nxt.over && !RG.look)) && !glancing) { RG.wave++; if (nxt.st !== RG.stg || RG.stDone) stretchBegin(nxt.st); nxt.go(); voWarn(nxt.name); if (!RG.called) { RG.called = true; rgCall(W.rgBlowCall); } }
      /* the nine's nerve runs down while anything is coming for him */
      if (RG.stg > 0) { let n = 0; for (const G of RG.ghosts) if (!G.idle && GH_OPEN[G.kind].includes(G.st) && (ghRing(G) > 0 || ghostGap(G) < 7)) n++; if (n) rgNerve(-RN.drain * n * dt); }
      for (const G of RG.ghosts.slice()) GH_TICK[G.kind](G, dt);
      lookTick(); rgDue();
      rgFxDue();
      if (RG.failed) return;
      voTick();
      idleLook(); shadowTick();
      burstTick(dt); dfxTick(dt); rgFx(); rgMarks(); holdUrge(); chantBtn();
      /* a stretch is cleared when its last wave has come and nothing of it stands */
      if (!RG.stDone && RG.wave > 0 && !rgLeft() && !Wv.slice(RG.wave).some(w => w.st === RG.stg)) { stretchDone(); rgCall(W.rgKeepCall); }
      const act = rgBusy();
      if (kit) kit.objective(RG.downK > 0.5 ? W.rgChant : act ? W.rgBlow : W.rgJobs[Math.min(W.rgJobs.length - 1, RG.stDone ? RG.stg + 1 : RG.stg)], { complete: false });
      /* (the rail's end: he does not walk on past it; and she who still stands comes for him now) */
      if (RG.s <= RW.to + 0.3 && !nxt && LADY.on && LADY.stations && LADY.st === 'stand' && LADY.stn < 4) ladyMove(LADY, 4);
      if (RG.s <= RW.to) { RG.s = RW.to; RG.v = 0; }
      if (RG.s <= RW.to + 0.05 && !left && !glancing && !RG.ghosts.some(G => G.st === 'back')) rgEnd();      // (R97: the last end plays out first)
    }
    function rgFxDue() { for (const f of RG.fx.slice()) if (RG.t >= f.at) { burstAt(f.p, f.size || 3.3, f.life || 0.75, f.life ? [0, 0.15, 0] : [0, 0.7, 0]); RG.fx.splice(RG.fx.indexOf(f), 1); } }

    /* ================================================================ THE TREE, AND RYAN UNDER IT (the plan's 9.3.4; his R26:
       "the devotee being stuck and enthralled by an entity on the treetop, and the player needs to fight it in a boss like
       moment"; his tap R28: the fight is FOR RYAN; the thing is never blown at and never beaten). He stands at lamp A
       turned back. Ryan stands at the lamp's edge with his face lifted to the tree. NOTHING OF THE THING IS DRAWN (the
       plan's first law): only what it does.
         1 · ITS HOLD. Five dark strands come down out of the crown, out of the frame's top, to Ryan's face. A PALE LIGHT
             slides down each; when one reaches him the strand pulls tight and he is drawn up a little. A breath on a
             light on the LOWER half of its strand snaps the strand (gold runs up it and out of sight). A moment after
             every snap IT LOOKS (the white ring: eyes down), and while his eyes are down what it sends arrives: pocongs
             let down from its limbs, the soldiers from behind its trunk. A snapped strand grows back: all five must be
             down at once. Four pulled tight together: it has him. A breath sent up the upper half of a strand is a look.
         2 · IT COMES DOWN. Ryan sags; the strands hold. Its hair runs out along the ground from the tree's foot toward
             the nine: each runner's tip is blown before it reaches him. It looks in pairs, the second fast. The lady
             in red stands by Ryan and is nearer each time his eyes come up.
       Then the picture holds, and the question (c_play.js turnBegin). The same hold, breath, rings, nerve, chant and loss
       as the way back's: this is its last part, and a loss begins it again here (the mark is `tree`) */
    /* (15 Dec 2026, THE FIGHT'S FIRST PLAY-THROUGH, tools/probes/e5c4boss.mjs on build 53: a player answering in 0.35 s snapped a
       strand every 4 s (the snap, its look 0.45 s after, 1.25 s of warning, 0.7 s held, his eyes back up, what it sent, the next
       strand) and so needed 20 s for five; a snapped strand grew back after 14, so its hold could NEVER be broken: 14 snaps in
       65 s, seven hits, Sanity 20, still its first part. A fight nobody can win is no fight: a strand now grows back after 24 s.
       One who does nothing still loses Ryan in 13 s (four pulled tight)) */
    const BN = { strands: 5, slide: 6.2, slideMin: 4.4, stagger: 1.5, regrow: 24, tightMax: 4, lookGap: 0.45, tightDrain: 0.02, lift: 0.055,
                 runSpeed: 1.9, runGap: [3.0, 1.7], runs: 14, p2: 40, pair: [7, 17, 27, 36], lady: 12, runNerve: 0.14,
                 /* (R100) ITS LAST HOLD: how long before it has him; the nine joining in, a second; how high he is drawn; their nerve going; its hair, slower */
                 p3: 26, p3Fill: 0.05, p3Lift: 0.5, p3Drain: 0.008, p3Gap: 2.8, swarmJoin: 0.25 };
    const RB = { on: false, ph: 0, t: 0, t2: 0, t3: 0, freed: -9, strands: [], runners: [], snaps: 0, tight: 0, lookDue: -1, lookN: 0, sendN: 0, pairStep: 0, pairSecond: -1, ladyDone: false, nextRun: 0, runN: 0, lift: 0,
                 made: false, g: null, head: [0, 0, 0], ends: [], fr: { bx: 0, bz: -1, rx: 1, rz: 0 }, torch: null };
    /* (15 Dec 2026, his R57: "Why is it white smoke? Does this make sense to you? And why it looks so ugly"; R58 to R61: "You
       cant be critical of your own work?") WHAT IT SENDS IS ITS OWN, AND ITS OWN IS DARK: BLACK SMOKE WITH A RED GLOW DEEP IN
       IT. Never a light: white is holy light in this game (Lersi Chin's, v25.5) and gold is the player's breath and Grandmaster
       Pho's, so the white glow of builds 68 and 69 said the opposite of what it is (R52 took its black hair away; its "small
       cold lights" then answered the wrong question, how small, never what). And never a round glowing disc: those read as
       what they were, sprites. Its smoke is episode 5 chapter 3's entity's, the one he named there ("some sort of red and
       black smoke entity", his R24 of that chapter), drawn here in the world's own picture: ragged wisps of value noise
       turning slowly, most nearly black, one in four a dark blood red, laid OVER what is behind them (normal blending: smoke
       darkens what it passes in front of; added, it could only brighten); the one thing added is a small EMBER of a brighter
       red at the head of each trail, which the eye follows down through the leaves.
       COMING DOWN: a trail of smoke curling under its ember, wider and thinner the further back, as smoke hangs.
       ON HIM: a slow smouldering knot on his shoulder or the back of his neck, wisps lifting off it and away from him, the
       ember a dull glow inside it; and HE goes cold: his colour drains toward a grey blue (nightTick, `cold54`), the more of
       it on him the colder, and he is drawn up onto his toes.
       BURNT BY HIS BREATH: it swells, its ember flares and it is gone in six tenths of a second.
       ON THE GROUND (the fight's second part): a low crawl of smoke along the path, its ember leading */
    /* (build 71's picture on a phone: still only a faint red haze inside the rings. The night's fog and the picture's tone took
       most of it: its wisps are drawn as they are coloured now, no fog, no tone, two in three a red that glows, and its ember
       a burning core with a wide glow round it, as a coal is seen at night) */
    const RBS = { black: 0x1a0b0b, red: 0xb02a16, ember: 0xff6a2a, halo: 0xb3200e };
    /* (a wisp's picture: value noise in four octaves under a soft round edge, its shape in the alpha, three seeds: episode 5
       chapter 3's svTexture as it stands, there drawn through the vision, here in the world) */
    function rbWisp(seed) {
      const N = 128, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d'), im = x.createImageData(N, N);
      let q = seed; const rnd = () => ((q = (q * 9301 + 49297) % 233280) / 233280);
      const G = 16, lat = []; for (let i = 0; i < (G + 1) * (G + 1); i++) lat.push(rnd());
      const at = (gx, gy) => lat[(gy % (G + 1)) * (G + 1) + (gx % (G + 1))];
      const vn = (u, v, f) => { const X = u * f, Y = v * f, x0 = Math.floor(X), y0 = Math.floor(Y), fx = X - x0, fy = Y - y0;
        const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
        const a0 = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * sx, a1 = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * sx;
        return a0 + (a1 - a0) * sy; };
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const u = i / N, v = j / N, r = Math.hypot(u - 0.5, v - 0.5) * 2;
        const n = 0.5 * vn(u, v, 2) + 0.25 * vn(u, v, 4) + 0.15 * vn(u, v, 8) + 0.1 * vn(u, v, 16);
        const edge = Math.max(0, 1 - r), soft = edge * edge * (3 - 2 * edge);
        const a = Math.max(0, Math.min(1, (n - 0.3) * 3.0)) * soft;
        const o = (j * N + i) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = Math.round(255 * a);
      }
      x.putImageData(im, 0, 0); return tex(new THREE.CanvasTexture(cv));
    }
    const rbWisps = [rbWisp(5401), rbWisp(54017), rbWisp(540171)];
    /* (an ember's picture: a soft round glow whose colour is its material's, a red; nothing white once tinted) */
    const rbEmberTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.22, 'rgba(255,255,255,0.6)'); g.addColorStop(0.5, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    /* WHERE ITS SMOKE SETTLES ON HIM (strandAt's u 1): on his two shoulders, at the back of his neck, on his upper back either
       side, never over his face, as his head stands now and he is turned (RB.fr his frame this frame: his back and his
       side). [side, up from his head's middle, back] */
    const CLING = [[-0.2, -0.24, 0.02], [0.2, -0.24, 0.02], [0, -0.14, 0.11], [-0.13, -0.36, 0.13], [0.13, -0.36, 0.13]];
    function rbEnds() {
      const P = cast.ryan, ry = P && P.group ? P.group.rotation.y : TURNAT.ryan.ry, H = RB.head, F = RB.fr;
      F.bx = -Math.sin(ry); F.bz = -Math.cos(ry); F.rx = Math.cos(ry); F.rz = -Math.sin(ry);
      for (let i = 0; i < RB.strands.length; i++) { const [sd, up, bk] = CLING[i % CLING.length], e = RB.ends[i] || (RB.ends[i] = [0, 0, 0]);
        e[0] = H[0] + F.rx * sd + F.bx * bk; e[1] = H[1] + up; e[2] = H[2] + F.rz * sd + F.bz * bk; }
    }
    function bossMake() {
      if (RB.made) return; RB.made = true;
      const g = new THREE.Group(); g.name = "the tree's hold on Ryan (the game's last part)"; g.visible = false; world.add(g); RB.g = g;
      const [tx, tz] = roadPos(RS.tree, RS.treeD + 1.2);
      let rs = 5441; const rq = () => ((rs = (rs * 9301 + 49297) % 233280) / 233280);
      /* a wisp of its smoke (`kind` 0 nearly black, 1 a blood red: half and half, so on the dark under the tree the red shows
         its shape and against a pale shirt or the lamps the black does) and an ember with its glow round it, all laid OVER
         what is behind them (build 70's pictures: an ember ADDED over his pale shirt came out white, and the black alone
         was invisible against the leaves and a stain on his shirt) */
      const puffOf = (kind) => { const m = new THREE.SpriteMaterial({ map: rbWisps[Math.floor(rq() * 3) % 3], color: kind ? RBS.red : RBS.black, transparent: true, depthWrite: false, depthTest: true, fog: false, opacity: 0 }); m.toneMapped = false; mats.push(m);
        const sp = new THREE.Sprite(m); sp.renderOrder = 7; sp.visible = false; g.add(sp);
        return { sp, kind, ph: rq(), sz: 0.75 + 0.5 * rq(), turn: (rq() - 0.5) * 1.6, rot: rq() * 6.28, ox: rq() - 0.5, oz: rq() - 0.5 }; };
      const glowOf = (color, order) => { const m = new THREE.SpriteMaterial({ map: rbEmberTex, color, transparent: true, depthWrite: false, depthTest: false, fog: false, opacity: 0 }); m.toneMapped = false; mats.push(m);
        const sp = new THREE.Sprite(m); sp.renderOrder = order; sp.visible = false; g.add(sp); return sp; };
      const emberOf = () => glowOf(RBS.ember, 9), haloOf = () => glowOf(RBS.halo, 6);
      const puffsOf = (n) => { const L = []; for (let j = 0; j < n; j++) L.push(puffOf(j % 3 === 0 ? 0 : 1)); return L; };
      for (let i = 0; i < BN.strands; i++) { const an = i * 1.26 + 0.4;
        RB.strands.push({ i, ember: emberOf(), halo: haloOf(), on: haloOf(), puffs: puffsOf(15), a: [tx + Math.cos(an) * 1.7, 13.2 + (i % 3) * 1.1, tz + Math.sin(an) * 1.7], st: 'off', t: 0, u: 0, dur: BN.slide, at: [0, 0, 0], round: 0 }); }
      /* (its second part: smoke dropped out of the crown to the ground, crawling along it under its ember) */
      /* (build 74's pictures: on the dark path a runner was a ring with almost nothing in it. Under each, the path lit red by
         it: a soft red stain on the ground going with its ember, so what crawls at him is seen on the path) */
      const stainOf = () => { const m = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xc4301c, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
        m.toneMapped = false; mats.push(m); const q = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); owned.push(q.geometry);
        q.rotation.x = -Math.PI / 2; q.renderOrder = 3; q.visible = false; g.add(q); return q; };
      for (let i = 0; i < 6; i++) RB.runners.push({ i, ember: emberOf(), halo: haloOf(), stain: stainOf(), puffs: puffsOf(10), on: false, u: 0, t0: -9, from: [0, 0], to: [0, 0], len: 1, tip: [0, 0, 0], seed: i * 1.7, burn: -9 });
      /* HIS TORCH, FALLEN AT HIS FEET (R57's picture: a pool of white light on the path with nothing to cast it, which read as
         part of the white hold): Chad's own flashlight of episode 2 chapter 3 (the torch the player picked up there: `reuse`)
         lying on the path by his right foot, still on, its lens toward the tree's roots ahead of him; the pool its beam lays on
         the ground ahead of the lens, long in its own direction, and a small warm glow at the lens (painted: never a light,
         v9.4). Its body's paint lifted as episode 2 lifts it (its sheet averages 33 of 255) */
      const R = TURNAT.ryan, ry = R.ry || 0, gy = ry + Math.PI + 0.5, dx = -Math.sin(gy), dz = -Math.cos(gy);
      const tx0 = R.x + Math.cos(ry) * 0.26 + Math.sin(ry) * 0.12, tz0 = R.z - Math.sin(ry) * 0.26 + Math.cos(ry) * 0.12;
      place('rbTorch', 'flashlight', tx0, 0.05, tz0, gy, { parent: g, done: (m) => m.traverse(q => { if (!q.isMesh) return;
        for (const mt of [].concat(q.material)) { if (mt.color) mt.color.setScalar(2.2); if (mt.emissive && !mt.emissiveMap) { mt.emissive.setHex(0x1a1614); mt.emissiveIntensity = 1; } } }) });
      const lx = tx0 + dx * 0.105, lz = tz0 + dz * 0.105;
      RB.torch = [beamLie54(g, lx, lz, gy, 3.4), glow(lx, 0.06, lz, 0.13, 0xfff0c8, 0.6, null, g), pool(lx + dx * 1.25, 0.034, lz + dz * 1.25, 1.05, 2.4, 0xffe6b0, 0.06, { parent: g, ry: gy })]; lampFall54.p = [lx + dx * 0.55, 0.07, lz + dz * 0.55];          // (v35.0: its light lies on the path and the grass as light on them, brighter than they are and no paler, where a white spindle lay on them and lit nothing; that card stays as the breath of light in the air over it)
    }
    /* a point of a trail's way at the share u of it, from the crown (0) to where it settles on him (1): it hangs and
       sways as it drifts, straight once it has him (`ph2` a phase of its own) */
    function strandAt(S, u, out, ph2 = 0) { const H = RB.ends[S.i] || RB.head, A = S.a, tight = S.st === 'tight' || S.st === 'held', env = Math.sin(Math.PI * u), ph = RB.t * 0.8 + S.i * 1.9 + u * 3.1 + ph2, sw = tight ? 0.02 : 0.3;
      const p = out || [0, 0, 0]; p[0] = A[0] + (H[0] - A[0]) * u + Math.sin(ph) * sw * env; p[1] = A[1] + (H[1] - A[1]) * u - (tight ? 0 : 0.55 * env); p[2] = A[2] + (H[2] - A[2]) * u + Math.cos(ph * 0.83) * sw * env; return p; }
    /* ITS SMOKE where its state puts it: gathering in the crown (grow), coming down under its ember (slide), on him (tight;
       held: smouldering, his body tested against it), burnt (gone: where it was, swelling and thrown up as it goes; lifted off
       him in a film: rising as it fades). `film`: laid by a film's clock (hairFilm) */
    const _lt = [0, 0, 0];
    function smokeHide(S) { S.ember.visible = false; S.ember.material.opacity = 0; S.halo.visible = false; S.halo.material.opacity = 0; S.on.visible = false; S.on.material.opacity = 0; for (const p of S.puffs) { p.sp.visible = false; p.sp.material.opacity = 0; } }
    function puffSet(p, x, y, z, size, op, T, front, asp = 1) { const sp = p.sp; if (!(op > 0.01)) { sp.visible = false; return; } sp.visible = true;
      sp.position.set(x, y, z); sp.scale.set(size * asp, size, 1); sp.material.opacity = Math.min(0.9, op * (p.kind ? 1.1 : 0.9)); sp.material.rotation = p.rot + p.turn * T; sp.material.depthTest = !front; }
    /* its ember's glow round it: a wide soft red, laid over */
    function haloSet(H, E, k, size) { H.visible = k > 0.01; if (!H.visible) { H.material.opacity = 0; return; } H.position.copy(E.position); H.scale.setScalar(size); H.material.opacity = Math.min(0.7, 0.55 * k); H.material.depthTest = E.material.depthTest; }
    /* IN A FILM NOTHING OF IT LIES ON HIM (v35.0, his R291; five who had never seen the story, of the four endings: "what are they, and why do they go?", "little lamps on his neck", "one sits on his back like a laser dot"). As long as the tree has him, sparks and
       thin smoke leave his shoulders and the back of his neck and go UP, off him, toward the branch, one after another, each dying on its way; let go (`burn` 0 to 1), all of them rise away together and nothing follows. No line of any kind (his R49, R52) */
    function rises54(S, T, burn) {
      const A = [0, 0, 0]; strandAt(S, 1, A); const [sd, , bk] = CLING[S.i % CLING.length], F = RB.fr; let ox = F.rx * sd + F.bx * bk, oz = F.rz * sd + F.bz * bk; const ol = Math.hypot(ox, oz) || 1; ox /= ol; oz /= ol;
      let ux = S.a[0] - A[0], uy = Math.max(1, S.a[1] - A[1]), uz = S.a[2] - A[2]; const ul = Math.hypot(ux, uy, uz); ux /= ul; uy /= ul; uz /= ul;
      const dk = Math.min(1.3, Math.max(0.4, Math.hypot(A[0] - _zgB.x, A[1] - _zgB.y, A[2] - _zgB.z) / 5)), up = 1.7 * burn * burn, left = 1 - burn, fr = (x) => x - Math.floor(x), ss = (a, z, x) => { const t = Math.min(1, Math.max(0, (x - a) / (z - a))); return t * t * (3 - 2 * t); };
      const at = (h, sw, amp, out) => [A[0] + ox * out + ux * h + Math.sin(sw) * amp, A[1] + 0.05 + uy * h, A[2] + oz * out + uz * h + Math.cos(sw * 0.83) * amp];
      [S.ember, S.on, RB.runners[S.i].ember].forEach((E, n) => { const age = fr(T * (0.165 + 0.03 * ((S.i * 3 + n) % 4)) + S.i * 0.381 + n * 0.353), k = Math.min(1, age / 0.07) * (1 - ss(0.5, 1, age)) * left * (burn > 0 ? 1 + 1.3 * Math.sin(Math.PI * Math.min(1, burn / 0.4)) : 1), P = at(0.13 + 3.1 * Math.pow(age, 1.3) + up, T * 1.9 + S.i * 2.1 + n * 3.3 + age * 5, 0.03 + 0.10 * age, 0.08 + 0.04 * age);
        E.visible = k > 0.01; E.material.opacity = Math.min(1, (0.80 + 0.2 * Math.sin(T * 7.3 + S.i * 1.7 + n * 2.9)) * k); E.position.set(P[0], P[1], P[2]); E.material.depthTest = true; E.material.color.setHex(RBS.ember); E.scale.setScalar((0.085 - 0.03 * age) * (n ? 0.75 : 1) * dk); });
      haloSet(S.halo, S.ember, S.ember.visible ? S.ember.material.opacity * 0.55 : 0, 0.26 * dk);
      S.puffs.forEach((p, j) => { const age = fr(T * 0.17 + p.ph), P = at(0.10 + 2.9 * Math.pow(age, 1.1) + up, T * 1.4 + p.ph * 6.0 + age * 3, 0.03 + 0.07 * age, 0.05 + 0.05 * age);
        puffSet(p, P[0], P[1], P[2], (0.09 + 0.22 * age) * p.sz * Math.min(1, dk), (p.kind ? 0.40 : 0.62) * left * Math.min(1, 0.25 + age / 0.12) * Math.pow(1 - age, 0.8), T, false, 0.42); });      // (a thin stream that goes up to the branch, never a fire on his head)
    }
    function smokeLay(S, film) {
      if (film) { rises54(S, RB.t, S.st === 'gone' ? rg01(S.t / 0.6) : 0); return; }
      const T = RB.t, held = S.st === 'tight' || S.st === 'held';
      let k = 0, burn = 0;
      if (S.st === 'grow') { k = rg01(S.t / 1.6); strandAt(S, 0, S.at); }
      else if (S.st === 'slide') { k = 1; strandAt(S, S.u, S.at); }
      else if (held) { k = 1; strandAt(S, 1, S.at); }
      else if (S.st === 'gone') { burn = rg01(S.t / 0.6); k = 1 - burn; if (film) { strandAt(S, 1, S.at); S.at[1] += 1.4 * burn * burn; } }
      if (!(k > 0.01)) { smokeHide(S); return; }
      const E = S.ember, A = S.at;
      /* (build 72's pictures: sized for the fight seen from five to twelve metres, the same wisps in a film's close shot a metre
         and a half behind him were blobs the size of his head. Everything of it is sized by how far the lens is from it) */
      const dk = Math.min(1.3, Math.max(0.4, Math.hypot(A[0] - _zgB.x, A[1] - _zgB.y, A[2] - _zgB.z) / 5));
      /* its ember: brighter coming down, a dull glow on him, a flare as his breath burns it */
      const flare = S.st === 'gone' ? (burn < 0.25 ? 1 + 3 * burn : (1 - burn) * 2.33) : 1;
      E.visible = true; E.position.set(A[0], A[1] + (held ? 0.06 : 0), A[2]); E.material.depthTest = held;
      E.material.opacity = Math.min(1, (held ? 0.7 + 0.2 * Math.sin(T * 4.3 + S.i * 1.7) : 1) * (S.st === 'gone' ? 1 : k) * flare);
      E.scale.setScalar((held ? 0.09 + 0.02 * Math.sin(T * 4.3 + S.i) : 0.24) * (1 + 0.8 * burn) * dk);
      /* (its wide glow is for the smoke coming down through the dark; on him, and as it burns off him, a small one: build 73's
         close picture of the breath, its burning-off glow a red haze over half the frame) */
      const onHim = held || S.st === 'gone';
      haloSet(S.halo, E, (S.st === 'gone' ? 1 - burn : k) * (onHim ? 0.7 : 1), (onHim ? 0.36 : 1.05) * (1 + 0.5 * burn) * dk);
      /* (its red laid ON his body was a blotch on his shirt, build 72's close picture: nothing of it is laid on him now; where it
         has him is its small burning point and the wisps lifting off above it) */
      S.on.visible = false; S.on.material.opacity = 0;
      /* where off him its smoke lifts away (his frame: his side and his back, for the place it has him by) */
      const [sd, , bk] = CLING[S.i % CLING.length], F = RB.fr; let ox = F.rx * sd + F.bx * bk, oz = F.rz * sd + F.bz * bk; const ol = Math.hypot(ox, oz) || 1; ox /= ol; oz /= ol;
      S.puffs.forEach((p, j) => {
        if (S.st === 'grow') { const a = p.ph * 6.28 + T * 0.4; puffSet(p, A[0] + Math.cos(a) * 0.35 * p.sz, A[1] - 0.15 + 0.3 * p.ph, A[2] + Math.sin(a) * 0.35 * p.sz, 0.55 * p.sz, 0.4 * k, T); return; }
        if (S.st === 'slide') {
          /* the trail: the newest wisps close under the ember and small, the oldest a metre and more back up its way, wider
             and thinner, each curling as it hangs */
          const u = S.u - 0.014 * (j + 1) * (1 + 0.2 * p.ph); if (u <= 0) { p.sp.visible = false; return; }
          strandAt(S, u, _lt); const f = (j + 1) / S.puffs.length, cur = T * 1.1 + p.ph * 6.28;
          puffSet(p, _lt[0] + Math.sin(cur) * 0.14 * f, _lt[1] + 0.1 * f, _lt[2] + Math.cos(cur * 0.9) * 0.14 * f, (0.36 + 0.6 * f) * p.sz * dk, 0.8 * (1 - 0.7 * f), T, j < 4); return; }
        if (S.st === 'gone') {
          /* burnt: all of it swelling and thrown up and out as its ember dies */
          const b = burn, r = (0.05 + 0.5 * b * p.sz) * dk;
          puffSet(p, A[0] + ox * r + p.ox * 0.45 * b * dk, A[1] + (0.1 + 0.6 * b + 0.1 * p.ph) * dk, A[2] + oz * r + p.oz * 0.45 * b * dk, (0.14 + 0.32 * b) * p.sz * dk, 0.5 * (1 - b) * (1 - b), T, false, 0.7); return; }
        /* on him: thin wisps, eight of its fifteen, each living a cycle of its own: born just ABOVE where it has him, lifting off
           and away into the air over his shoulder, drawn out tall as smoke rises, so they are seen against what is behind him
           and never laid on his shirt (build 70: a stain; build 72: red blobs round his head and blotches on his back) */
        if (j >= 8) { p.sp.visible = false; return; }
        const age = (T * 0.34 + p.ph) % 1, sw = T * 1.4 + p.ph * 6.0;
        puffSet(p, A[0] + ox * (0.06 + 0.16 * age) + Math.sin(sw) * 0.04 * age, A[1] + 0.2 + 0.5 * age, A[2] + oz * (0.06 + 0.16 * age) + Math.cos(sw) * 0.04 * age,
                (0.07 + 0.2 * age) * p.sz * dk, 0.6 * Math.pow(Math.sin(Math.PI * Math.min(1, age * 1.15)), 0.7), T, false, 0.55);
      });
    }
    /* a crawl of its smoke on the ground: where the share u of its way is (the road's own x and z), wavering less as it
       nears him */
    function runnerAt(Q, u) { const s = Q.from[0] + (Q.to[0] - Q.from[0]) * u, d = Q.from[1] + (Q.to[1] - Q.from[1]) * u + 0.38 * Math.sin(u * 9 + Q.seed) * (1 - u); return roadPos(s, d); }
    /* A CRAWL DRAWN: first its ember dropped out of the crown to where it begins (a third of a second, falling, a short
       trail of smoke above it), then the ember at its head creeping on along the ground, its smoke low on the ground behind
       it, curling up a little; burnt by his breath, it swells and lifts and is gone in half a second */
    const FALL = { top: 12.5, secs: 0.35 };
    function runnerHide(Q) { Q.stain.visible = false; Q.stain.material.opacity = 0; Q.ember.visible = false; Q.ember.material.opacity = 0; Q.halo.visible = false; Q.halo.material.opacity = 0; for (const p of Q.puffs) { p.sp.visible = false; p.sp.material.opacity = 0; } }
    function runnerLay(Q) {
      const burn = Q.burn > 0 ? rg01((RG.t - Q.burn) / 0.5) : 0, vis = Q.on || (Q.burn > 0 && burn < 1);
      if (!vis) { runnerHide(Q); return; }
      const fall = rg01((RG.t - Q.t0) / FALL.secs), k = 1 - burn, T = RB.t, E = Q.ember;
      E.visible = true;
      if (fall < 1 && Q.on) { const r0 = runnerAt(Q, 0), f = fall * fall, y = FALL.top + (0.2 - FALL.top) * f;
        E.position.set(r0[0], y, r0[1]); E.material.opacity = 0.95; E.scale.setScalar(0.16); haloSet(Q.halo, E, 1, 0.7);
        Q.stain.visible = true; Q.stain.position.set(r0[0], 0.025, r0[1]); Q.stain.scale.setScalar(0.5 + 0.7 * f); Q.stain.material.opacity = 0.5 * f;
        Q.puffs.forEach((p, j) => { if (j > 3) { p.sp.visible = false; return; } puffSet(p, r0[0], y + 0.35 * (j + 1), r0[1], (0.14 + 0.05 * j) * p.sz, 0.5 - 0.1 * j, T); });
        return; }
      const fl = burn < 0.25 ? 1 + 3 * burn : (1 - burn) * 2.33;
      Q.stain.visible = true; Q.stain.position.set(Q.tip[0], 0.025, Q.tip[2]); Q.stain.scale.setScalar((1.5 + 0.15 * Math.sin(T * 3 + Q.i)) * (1 + 0.8 * burn)); Q.stain.material.opacity = 0.8 * k;
      E.position.set(Q.tip[0], 0.16, Q.tip[2]); E.material.opacity = Math.min(1, 0.9 * fl); E.scale.setScalar((0.15 + 0.02 * Math.sin(T * 9 + Q.i)) * (1 + burn)); haloSet(Q.halo, E, k, 0.75 * (1 + burn));
      Q.puffs.forEach((p, j) => { const u = Q.u - (j + 1) * 0.028; if (u <= 0) { p.sp.visible = false; return; }
        const P = runnerAt(Q, u), f = (j + 1) / Q.puffs.length, cur = T * 1.3 + p.ph * 6.28;
        puffSet(p, P[0] + p.ox * (0.2 * f + 0.5 * burn), 0.1 + 0.12 * f + 0.06 * Math.sin(cur) + 0.6 * burn, P[1] + p.oz * (0.2 * f + 0.5 * burn),
                (0.32 + 0.42 * f) * p.sz * (1 + 1.2 * burn), 0.72 * (1 - 0.7 * f) * k * k, T); });
    }
    function bossBegin() {
      bossMake();
      phase = 'tree'; play.busy = true; lookAt0('TREE'); warm('tree');
      worldPhase('turn'); folReset();
      let b0 = 0; for (const c of play.found) if (/^bk\d$/.test(c)) b0 = Math.max(b0, +c[2]);
      for (const G of RG.ghosts.slice()) ghostGone(G);
      RG.fx.length = 0; dfxClear(); RG.tapFx.length = 0;
      Object.assign(RG, { on: true, boss: true, mirror: true, run: play.run, t: 0, tOff: 0, frozeAt: null, s: STATION.turn.at.s, d: STATION.turn.at.d, v: 0, dist: 0, held: false, downK: 0, breath: RW.breath, refT: 0, kick: 0, kickT: -9, hitT: -9, chantT: -9, flareT: -9, swarmT: -9, chantTold: false, yawOff: 0, pitchAim: 0.2,
                          ended: false, frozen: false, redT: -9, redK: 0, coldT: -9, coldK: 0, stg: 5, stDone: false, nerve: Math.max(0.6, RG.nerve || 1), broken: b0, chantShown: false, urgeShown: false, look: null, glanceT: -9, dipT: -9, tapT: -9, slowT: -9, zoomK: 0,
                          failed: false, failWhy: '', loseWait: false, stClears: 0, stHits: 0, stThrough: 0, stBroken: 0, stopW: 0, stopTo: null, grab: null, hurt: null, card: null });
      Object.assign(RB, { on: true, ph: 1, t: 0, t2: 0, t3: 0, freed: -9, snaps: 0, tight: 0, lookDue: -1, lookN: 0, sendN: 0, pairStep: 0, pairSecond: -1, ladyDone: false, nextRun: 0, runN: 0, lift: 0 });
      RB.strands.forEach((S, i) => { S.st = 'wait'; S.t = -(0.8 + i * BN.stagger); S.u = 0; S.round = 0; S.dur = BN.slide; smokeHide(S); });
      for (const Q of RB.runners) { Q.on = false; Q.burn = -9; Q.t0 = -9; runnerLay(Q); }
      RB.g.visible = true;
      { const R = TURNAT.ryan; RB.head[0] = R.x; RB.head[1] = 1.62; RB.head[2] = R.z; rbEnds(); }
      if (typeof gaze === 'function') gaze(cast.ryan, RB.strands[2].a, { reach: 0.9, secs: 1.4 });
      rgSaidAt = -9; rgCamReset(0.2); RG.due.length = 0; voReset(true); VO.ryanAt = 6; VO.nineAt = 3.2; rgAt(1.4, () => voSay('treeStart', { pri: 2, wait: 2 }));
      if (visOpen() && kit && kit.vision) kit.vision(false);
      const run = play.run;
      /* (a Continue lands under the card: asked again on the chapter's clock until play has him) */
      const open = () => { if (!live(run) || !RB.on) return; if (getState() !== 'play') { after(0.1, open); return; }
        rgSteady(60); if (kit && kit.losePoint) kit.losePoint();
        const ok = kit.rails({ pose: rgPose, onFrame: rgFrame, onTap: breathAt, hold: { label: W.rgHold, key: 'Space', icon: 'eye', onChange(down) { RG.held = down; sfx54(down ? 'u54eyesdn' : 'u54eyesup', 0.6, 0); if (down && !RG.look) voSay('down', { pri: 1 }); } } });
        if (!ok) { console.warn('e5c4: the rails would not open under the tree (state ' + getState() + ')'); RG.on = false; RB.on = false; turnBegin(); return; }
        play.busy = false; rgCall(W.rgBlowCall); };
      after(0.05, open);
    }
    /* what it sends while his eyes are down: pocongs let down from its limbs; every third time, the soldiers from behind
       its trunk (each kept to what is free: never more than he could answer) */
    function bossSend() { RB.sendN++; const n = RG.ghosts.filter(G => GH_OPEN[G.kind].includes(G.st)).length; if (n >= 2) return;
      if (RB.sendN % 3 === 0) { soldiersSpawn(RG.s - 13, -1); camTo(SOLDIERS[0], { zoom: 1.4, secs: 2.2, how: 'pan' }); }
      /* (let down under the limb, far behind Ryan and clear of where he stands: each comes by his side, never through him) */
      else { const G = ghostSpawn(RG.s - 15, RB.sendN % 2 ? 1.1 : -1.9, false, { y0: 5.2, drop: true }); if (G) { G.air = true; G.bound = true; camTo(G, { zoom: 1.5, secs: 2.4, how: 'pan' }); } } }
    function bossRay(r) { const o = r.origin, d = r.dir; let best = null;
      const test = (p, rad, what) => { const vx = p[0] - o[0], vy = p[1] - o[1], vz = p[2] - o[2], t = vx * d[0] + vy * d[1] + vz * d[2]; if (t < 0.4 || t > 26) return;
        const m = Math.hypot(vx - d[0] * t, vy - d[1] * t, vz - d[2] * t); if (m < rad && (!best || t < best.at)) best = Object.assign({ at: t, p: [p[0], p[1], p[2]] }, what); };
      if (RB.ph === 1) for (const S of RB.strands) if (S.st === 'slide' || S.st === 'tight') test(S.at, 0.45 + RW.grace, { S });
      if (RB.ph >= 2) for (const Q of RB.runners) if (Q.on) test(Q.tip, 0.55 + RW.grace, { Q });
      return best; }
    function bossStruck(h) {
      if (h.S) { const S = h.S;
        /* (a breath sent up the upper half of a strand goes nowhere, and counts as a look: the plan's 9.3.4) */
        if (S.u < 0.5) { RG.misses++; streakLost(); rgSay(W.rbHigh, 'high54'); if (!RG.look) treeLook(true); return; }
        const perfect = S.st === 'tight' || S.u > 0.86, u0 = S.u; S.st = 'gone'; S.t = 0; RB.snaps++; RG.clears++; RG.stClears++; RG.streak++; RG.streakT = RG.t;
        rgNerve(perfect ? RN.perfect : RN.clear); chantGain(false); rgStop(perfect ? 0.1 : 0.065, null);
        sfx54('u54snap', 1, 0); sfx54('u54mlift', 0.85, 0); if (kit && kit.buzz) kit.buzz([30, 20, 50]); voSay('snap', { pri: 1, wait: 0.4 });
        for (let k = 1; k <= 6; k++) RG.fx.push({ at: RG.t + k * 0.05, p: strandAt(S, u0 * (1 - k / 7)), size: 1.3 });
        if (RB.lookDue < 0) RB.lookDue = RG.t + BN.lookGap; return; }
      if (h.Q) { const Q = h.Q; Q.on = false; Q.burn = RG.t; RG.clears++; RG.stClears++; RG.streak++; RG.streakT = RG.t; rgNerve(RN.clear); chantGain(false); rgStop(0.065, null);
        sfx54('u54burn', 0.9, 0); if (kit && kit.buzz) kit.buzz([25]);
        for (let k = 1; k <= 6; k++) { const p = runnerAt(Q, Q.u * (1 - k / 7)); RG.fx.push({ at: RG.t + k * 0.05, p: [p[0], 0.25, p[1]], size: 1.6 }); } } }
    /* (R100) THE LAST HOLD BEGUN, AND BROKEN: its smoke whole on him again and tight; the call; his line. Broken by the chant: every
       strand of it burns away up into the tree with a gold run along it, he is let down, "HE IS FREE." and the fight is over */
    function bossPhase3() { RB.ph = 3; RB.t3 = RG.t; RB.freed = -9; RB.nextRun = RG.t + 1.4;
      for (const S of RB.strands) { S.st = 'held'; S.t = 0; S.u = 1; }
      if (cast.ryan) cast.ryan.cold54 = 1;
      rgCall(W.rbHold); sfx54('u54tight', 1, 0); sfx54('u54msting', 0.9, 0); if (kit && kit.buzz) kit.buzz([120, 60, 220]); RG.kick = 1; RG.kickA = 0.8; RG.kickT = RG.t;
      voSay('hold', { pri: 3 }); chantBtn(); }
    function bossFreed() { RB.freed = RG.t;
      for (const S of RB.strands) { if (S.st !== 'gone') for (let k = 1; k <= 6; k++) RG.fx.push({ at: RG.t + k * 0.06, p: strandAt(S, 1 - k / 7), size: 1.4 }); S.st = 'gone'; S.t = -999; }
      if (cast.ryan) cast.ryan.cold54 = 0.2;
      sfx54('u54snap', 1, 0); sfx54('u54mlift', 0.9, 0);
      if (kit && kit.pop) rgAt(0.35, () => { if (kit && kit.pop) kit.pop(W.rbFree, { screen: { sx: 0.5, sy: 0.34 }, tone: 'gold', big: true, secs: 1.8, key: 'call54' }); }); }
    function bossPhase2() { RB.ph = 2; RB.t2 = RG.t; RB.nextRun = RG.t + 1.4; RB.runN = 0; RB.pairStep = 0; RB.pairSecond = -1; RB.ladyDone = false; RB.lookDue = -1;
      for (const S of RB.strands) { S.st = 'held'; S.t = 0; S.u = 1; }             // (its hold on him is whole again, and nothing of it can be blown now)
      if (cast.ryan) cast.ryan.cold54 = 0.85;
      rgCall(W.rbDown); sfx54('u54down', 1, 0); if (kit && kit.buzz) kit.buzz([120, 60, 220]); RG.kick = 1; RG.kickA = 1; RG.kickT = RG.t; rgNerve(0.15); voSay('down2', { pri: 3 }); }
    function bossFrame(t, dt) {
      RG.t = t; RB.t = t;
      if (RG.slowT > 0 && RG.t >= RG.slowT) { RG.slowT = -9; if (kit && kit.railsSlow) kit.railsSlow(null, { secs: 0.25 }); }
      RG.downK = rg01(RG.downK + (RG.held ? dt / RW.downSecs : -dt / RW.upSecs));
      if (RG.held && RG.breath < RW.breath) { RG.refT += dt; if (RG.refT >= RW.refill) { RG.refT -= RW.refill; RG.breath++; sfx54('u54refill', 0.5, 0); } }
      /* where his face is now (the strands end at it), and how far he has been drawn up */
      { const P = cast.ryan; if (P && P.ready && P.head) { P.group.position.y = RB.lift; P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_zgA); RB.head[0] = _zgA.x; RB.head[1] = _zgA.y + 0.09; RB.head[2] = _zgA.z; } rbEnds(); }
      if (RB.ph === 1) {
        let tight = 0, gone = 0;
        for (const S of RB.strands) { S.t += dt;
          if (S.st === 'wait') { if (S.t >= 0) { S.st = 'grow'; S.t = 0; } }
          else if (S.st === 'grow') { if (S.t >= 1.6) { S.st = 'slide'; S.t = 0; S.u = 0; } }
          else if (S.st === 'slide') { S.u = S.t / S.dur; if (S.u >= 1) { S.u = 1; S.st = 'tight'; S.t = 0; sfx54('u54tight', 0.9, 0); if (kit && kit.buzz) kit.buzz([40]); rgSay(W.rbTight, 'tight54'); voSay('tight', { pri: 2, wait: 0.5 }); } }
          else if (S.st === 'tight') tight++;
          else if (S.st === 'gone') { gone++; if (S.t >= BN.regrow) { S.st = 'grow'; S.t = 0; S.round++; S.dur = Math.max(BN.slideMin, BN.slide - 0.6 * S.round); } } }
        RB.tight = tight; if (tight) rgNerve(-BN.tightDrain * tight * dt);
        if (cast.ryan) cast.ryan.cold54 = Math.min(1, 0.3 + 0.17 * tight);   // (him turning cold: the more of it on him, the colder)
        RB.lift += Math.max(-0.4 * dt, Math.min(0.4 * dt, tight * BN.lift - RB.lift));
        if (!RG.failed && tight >= BN.tightMax) rgFail('ryan');
        else if (gone === BN.strands && !RG.look) bossPhase2();
        else if (RB.lookDue >= 0 && RG.t >= RB.lookDue && !RG.look) { RB.lookDue = -1; RB.lookN++; treeLook(RB.lookN % 3 === 0); bossSend(); }
      } else if (RB.ph === 2) {
        const t2 = RG.t - RB.t2; RB.lift += Math.max(-0.4 * dt, Math.min(0.4 * dt, 0 - RB.lift));
        /* its hair along the ground, sooner and sooner, sometimes two at once */
        if (RB.runN < BN.runs && RG.t >= RB.nextRun) { const two = RB.runN % 4 === 3 ? 2 : 1;
          for (let k = 0; k < two; k++) { const Q = RB.runners.find(q => !q.on && !(q.burn > 0 && RG.t - q.burn < 0.5)); if (!Q) break;
            const side = (RB.runN + k) % 2 ? 1 : -1; Q.on = true; Q.u = 0; Q.t0 = RG.t; Q.burn = -9; Q.seed = RB.runN * 1.9 + k;
            Q.from = [RS.tree - 2.2 - rgRnd() * 1.5, -3.6 + rgRnd() * 3.4]; Q.to = [RG.s - 0.6, RG.d + side * (0.25 + rgRnd() * 0.7)]; Q.len = Math.abs(Q.from[0] - Q.to[0]); RB.runN++; }
          const kk = RB.runN / BN.runs; RB.nextRun = RG.t + BN.runGap[0] + (BN.runGap[1] - BN.runGap[0]) * kk; sfx54('u54hair', 0.8, 0); }
        for (const Q of RB.runners) { if (!Q.on) continue; if (RG.t - Q.t0 >= FALL.secs) Q.u += BN.runSpeed * (1 + 0.25 * (RB.runN / BN.runs)) * dt / Q.len;
          const p = runnerAt(Q, Math.min(1, Q.u)); Q.tip[0] = p[0]; Q.tip[1] = 0.12; Q.tip[2] = p[1];
          if (Q.u >= 1) { Q.on = false; Q.burn = -9; RG.through++; RG.stThrough++; RG.coldT = RG.t; sfx54('u54cold', 0.8, 0); rgNerve(-BN.runNerve); voSay('through', { pri: 1 }); } }
        /* it looks in pairs, the second fast; the lady in red, by Ryan */
        if (RB.pairStep < BN.pair.length && t2 >= BN.pair[RB.pairStep] && !RG.look) { RB.pairStep++; treeLook(false); RB.pairSecond = 0; }
        else if (RB.pairSecond === 0 && !RG.look) { RB.pairSecond = RG.t + 0.35; }
        else if (RB.pairSecond > 0 && RG.t >= RB.pairSecond && !RG.look) { RB.pairSecond = -1; treeLook(true); }
        if (!RB.ladyDone && t2 >= BN.lady) { RB.ladyDone = true; ladySpawn(RG.s - 8.0, -1.25); rgAt(0.8, () => voSay('ladyRyan', { pri: 2, wait: 2.5 })); }      // (beside him on the tree's side, a pace nearer: at 0.25 she stood ON him, her mark over his head: build 54's picture)
        if (!RG.failed && (t2 >= BN.p2 || RB.runN >= BN.runs) && !RB.runners.some(q => q.on) && !RG.look && RB.pairSecond < 0) { bossPhase3(); return; }
      } else {
        /* (R100) ITS LAST HOLD: nothing of it can be blown. While it holds him he is drawn up and the nine's nerve goes; the chant
           fills a little by itself as the nine join in, and by every runner of its hair he clears; CHANT ALOUD breaks it. Its time
           out, it has him (the fight begun again at its start) */
        const t3 = RG.t - RB.t3;
        if (RB.freed > 0) { RB.lift += Math.max(-1.1 * dt, -RB.lift); if (RG.t - RB.freed >= 1.7) { bossEnd(); return; } }
        else {
          RG.chant = Math.min(1, RG.chant + BN.p3Fill * dt);
          RB.lift += Math.max(-0.4 * dt, Math.min(0.12 * dt, BN.p3Lift * rg01(t3 / BN.p3) - RB.lift)); rgNerve(-BN.p3Drain * dt);
          if (RG.t >= RB.nextRun) { const Q = RB.runners.find(q => !q.on && !(q.burn > 0 && RG.t - q.burn < 0.5));
            if (Q) { const side = RB.runN % 2 ? 1 : -1; Q.on = true; Q.u = 0; Q.t0 = RG.t; Q.burn = -9; Q.seed = RB.runN * 1.9;
              Q.from = [RS.tree - 2.2 - rgRnd() * 1.5, -3.6 + rgRnd() * 3.4]; Q.to = [RG.s - 0.6, RG.d + side * (0.25 + rgRnd() * 0.7)]; Q.len = Math.abs(Q.from[0] - Q.to[0]); RB.runN++; sfx54('u54hair', 0.7, 0); }
            RB.nextRun = RG.t + BN.p3Gap; }
          for (const Q of RB.runners) { if (!Q.on) continue; if (RG.t - Q.t0 >= FALL.secs) Q.u += BN.runSpeed * dt / Q.len;
            const p = runnerAt(Q, Math.min(1, Q.u)); Q.tip[0] = p[0]; Q.tip[1] = 0.12; Q.tip[2] = p[1];
            if (Q.u >= 1) { Q.on = false; Q.burn = -9; RG.through++; RG.stThrough++; RG.coldT = RG.t; sfx54('u54cold', 0.8, 0); rgNerve(-BN.runNerve); } }
          if (!RG.failed && t3 >= BN.p3) { rgFail('ryan'); return; }
        }
      }
      RG.zoomK += Math.max(-2 * dt, Math.min(1.4 * dt, ((RG.look || RB.tight >= 2) ? 1 : 0) - RG.zoomK));
      { let n = 0; for (const G of RG.ghosts) if (!G.idle && GH_OPEN[G.kind].includes(G.st) && (ghRing(G) > 0 || ghostGap(G) < 7)) n++; if (n) rgNerve(-RN.drain * n * dt); }
      for (const G of RG.ghosts.slice()) GH_TICK[G.kind](G, dt);
      lookTick(); rgDue(); rgFxDue();
      if (RG.failed) return;
      voTick();
      /* its smoke coming down and on him, and crawling on the ground, drawn where it is now */
      camera.getWorldPosition(_zgB);
      for (const S of RB.strands) smokeLay(S, false);
      for (const Q of RB.runners) runnerLay(Q);
      burstTick(dt); dfxTick(dt); rgFx(); rgMarks(); holdUrge(); chantBtn();
      if (kit) kit.objective(RG.downK > 0.5 ? W.rgChant : RB.ph === 1 ? W.rbJob1 : RB.ph === 2 ? W.rbJob2 : W.rbJob3, { complete: false });
    }
    /* the rings under the tree: on each trail of its smoke (dim and small while it is too high to blow; amber on the lower half;
       red, and closing, as it reaches him; red and steady while it holds him), and on each runner's tip */
    function bossMarks(L) { const ex = yaw.position.x, ez = yaw.position.z, T = RG.t;
      if (RB.ph === 1) for (const S of RB.strands) { if (S.st !== 'slide' && S.st !== 'tight') continue; const dist = Math.max(0.3, Math.hypot(S.at[0] - ex, S.at[1] - RW.eye, S.at[2] - ez)), seed = S.i * 1.3;
        if (S.st === 'tight') L.push({ at: S.at, rm: dist * 0.11, draw: (g, x, y, r) => H54.reticle(g, x, y, r, { st: 'red', u: 0.72, t: T, seed, k: RG.hk || 1, small: true }) });
        /* (no ring while it is too high to blow: its own ember is seen now, and its ring up in the crown was drawn across THE
           NINE panel at the screen's top, build 70's picture; a ring is for what a breath can reach) */
        else if (S.u < 0.5) continue;
        else { const u = rg01((S.u - 0.72) / 0.28); L.push({ at: S.at, rm: u > 0 ? dist * 0.15 : dist * 0.075, draw: (g, x, y, r) => H54.reticle(g, x, y, r, { st: u > 0 ? 'red' : 'near', u, t: T, seed, k: RG.hk || 1, small: true }) }); } }
      else for (const Q of RB.runners) { if (!Q.on) continue; const dist = Math.max(0.3, Math.hypot(Q.tip[0] - ex, Q.tip[1] - RW.eye, Q.tip[2] - ez)), u = rg01((Q.u - 0.62) / 0.38), seed = Q.i;
        L.push({ at: Q.tip, rm: u > 0 ? dist * 0.16 : dist * 0.08, draw: (g, x, y, r) => H54.reticle(g, x, y, r, { st: u > 0 ? 'red' : 'near', u, t: T, seed, k: RG.hk || 1, small: true }) }); } }
    /* THE FIGHT'S END: the picture holds (its strands still on him: the question is asked under them), the rails closed,
       the mark the question's with how many of the nine had stopped */
    function bossEnd() {
      RB.on = false; RG.ended = true; rgSightBack(); voStop();
      if (kit) { kit.railsMarks(null); kit.rails(null, { back: true }); kit.objective(null); if (kit.railsSlow) kit.railsSlow(null, { secs: 0 }); }
      for (const G of RG.ghosts.slice()) ghostGone(G);
      for (const B of BURSTS) { B.sp.visible = false; B.sp.material.opacity = 0; }
      for (const Q of RB.runners) { Q.on = false; Q.burn = -9; runnerLay(Q); }
      chantBtn(); RG.on = false; RG.boss = false; RG.mirror = false;
      /* (F1 again: the run was held at the tree fight's start and never let go, so the decision and every ending saved as that
         start: a tab closed at the choice came back under the tree, the fight to fight again. Let go as the fight is won) */
      book('turn'); play.found = new Set(RG.broken > 0 ? ['bk' + Math.min(3, RG.broken)] : []);
      if (kit && kit.losePoint) kit.losePoint(null);
      saveMark();
      turnBegin();
    }
    /* put back whole (a restart, a Continue, another phase): nothing of the fight left drawn, Ryan on the ground */
    /* ITS HOLD ON HIM IN A FILM (15 Dec 2026, the endings after the fight, his R52: no line of any kind): the fight's own
       five knots of its smoke settled on him, laid by a film's frame (no play frame runs under a film), on his shoulders,
       the back of his neck and his upper back as the fight left them; `off` 0 on him to 1 lifted off him and gone (each
       rising as it fades, its 0.6 s spread over the share); `t` the film's clock, the smoke's turning. Called after the film's lens is placed
       (stubFilm's `post`). Its runners on the ground are the fight's alone: none in a film. (Its name is the one its callers
       have always used: the films call it where the hair once was) */
    function hairFilm(on, off, t) {
      if (!on) { if (RB.g) RB.g.visible = false; if (cast.ryan) cast.ryan.cold54 = 0; return; }
      bossMake(); RB.g.visible = true; RB.t = t;
      const P = cast.ryan;
      if (P && P.ready && P.head && P.group.visible) { P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_zgA); RB.head[0] = _zgA.x; RB.head[1] = _zgA.y + 0.09; RB.head[2] = _zgA.z; }
      else { const R = TURNAT.ryan; RB.head[0] = R.x; RB.head[1] = 1.62; RB.head[2] = R.z; }
      rbEnds();
      camera.getWorldPosition(_zgB);
      for (const Q of RB.runners) { Q.on = false; Q.burn = -9; runnerLay(Q); }          // (first: their embers are sparks here)
      for (const S of RB.strands) { S.st = off > 0.001 ? 'gone' : 'held'; S.t = 0.6 * Math.min(1, Math.max(0, off)); smokeLay(S, true); }
      if (P) P.cold54 = 0.85 * (1 - Math.min(1, Math.max(0, off)));
    }
    /* HIS BREATH IN A FILM (the endings: B's breath over Ryan's face): the game's own gold puffs laid by the film's clock
       (`t`, from `t0`) along the line from his mouth to the point it is blown at: a run of puffs going out and the bloom
       where it lands, each grown and faded as the game's are (burstTick's own curves); none of the game's clock */
    function breathFilm(t, t0, from, to) {
      for (const B of BURSTS) { B.sp.visible = false; B.sp.material.opacity = 0; }
      const u0 = t - t0; if (!(u0 >= 0 && u0 <= 1.3)) return;
      let n = 0;
      const lay = (p, size, life, age) => { const B = BURSTS[n++]; if (!B || age < 0 || age > life) return; const u = age / life, k = 0.35 + 0.65 * rgEase(Math.min(1, u * 1.6));
        B.sp.visible = true; B.sp.position.set(p[0], p[1] + 0.25 * age, p[2]); B.sp.scale.setScalar(size * k); B.sp.material.opacity = 0.6 * (1 - u) * (1 - u); };
      /* (its run of gold out from him, then a mist settling round the face it is blown at, never over all of it: the landing a
         wisp a little wider than a head, two more either side of it) */
      /* (build 72's close picture: at a metre from the lens a wisp the size of a head is a wall of colour: a veil now, its wisps a
         third of a head, its landing a little wider than his face and thin) */
      for (let i = 0; i < 6; i++) { const f = (i + 1) / 7; lay([lp(from[0], to[0], f), lp(from[1], to[1], f), lp(from[2], to[2], f)], 0.1 + 0.025 * i, 0.38, u0 - 0.045 * i); }
      lay(to, 0.36, 0.75, u0 - 0.27); lay([to[0] + 0.12, to[1] + 0.1, to[2]], 0.22, 0.9, u0 - 0.36); lay([to[0] - 0.12, to[1] + 0.06, to[2]], 0.22, 0.9, u0 - 0.42);
    }
    function bossStop() {
      RB.on = false; RG.boss = false; RG.mirror = false; voStop();
      if (RB.g) RB.g.visible = false;
      for (const Q of RB.runners) { Q.on = false; Q.burn = -9; runnerLay(Q); }
      for (const S of RB.strands) { S.st = 'off'; smokeLay(S, false); }
      if (cast.ryan && cast.ryan.group) cast.ryan.group.position.y = 0;
      if (cast.ryan) cast.ryan.cold54 = 0;
      if (typeof gaze === 'function' && cast.ryan) gaze(cast.ryan, null, { secs: 0.2 });
      RB.lift = 0;
    }

    /* A PROBE'S HANDLE (the chapter's dbg.rails): hold the game's clock; stand one kind alone; lay a ghost of a kind in a
       state at a share `u` of that state's length, `gap` metres ahead, so its tell, its strike's last frame and its
       being thrown back can each be photographed full size (the tracker's M6b.2). Nothing in play calls it */
    const RG_LEN = { pocong: { come: 1, tell: RW.tell, strike: RW.strike, back: DIE.pocong.secs, lie: 1, situp: 0.42, rise: 1.25, lower: 2.3, stand: 1, hangUp: 1, fall: 0.45, cross: 1, vault: 0.7 }, soldier: { rank: 1, march: 1, halt: 1, charge: 1, grab: RW.grab, hold: RW.grabWin, back: DIE.soldier.secs, stand: 1, mark: 1 },
                     pontianak: { hang: 1, dive: RW.dive, reel: RW.reel, back: DIE.pontianak.secs, perch: 1, arc: 1 }, redlady: { stand: 1, tell: RW.ladyTell, strike: RW.ladyStrike, pushed: 0.55, back: DIE.redlady.secs } };      // (R97: a death laid by a probe at a share of its own length)
    function rgLay(kind, st, u, o = {}) {
      const gap = o.gap != null ? o.gap : 3, d = o.d || 0;
      let G = null;
      if (kind === 'pocong') G = ghostSpawn(RG.s - gap, d, !!o.fast, st === 'lie' || st === 'situp' ? { lying: true } : st === 'rise' ? { y0: -1.0 } : st === 'lower' ? { y0: 6.1, drop: true } : {});
      else if (kind === 'soldier') { G = SOLDIERS.find(q => !q.on); if (G) ghostStart(G, { st: 'rank', s: RG.s - gap, d, rank: 0, walked: 0 }); }
      else if (kind === 'pontianak') { pontiSpawn(o.side || 1); G = PONTI; G.s = RG.s - gap; G.d = d; G.y = o.y != null ? o.y : RW.hang[2]; }
      else if (kind === 'redlady') { ladySpawn(); G = LADY; G.s = RG.s - gap; G.d = d; }
      if (!G) return null;
      G.st = st; G.t = (RG_LEN[kind][st] || 1) * (u || 0); G.g0 = o.g0 || gap + 3; G.walked = o.walked || 0;
      G.from = [G.s, G.d, G.y]; G.to = [G.s - 3.6, G.d + 0.5, 0.5];
      if (st === 'strike' || st === 'dive') G.from = [RG.s - (o.from != null ? o.from : gap), d, G.y];
      if (kind === 'soldier' && st === 'grab') { pose(G.P, 'Grab', RW.grabT[0]); ghMeasure(G); G.s -= (G.hipz || 0); G.from = [G.s, G.d, 0]; }
      GH_TICK[kind](G, 0);
      return { kind, st: G.st, gap: +ghostGap(G).toFixed(2), at: G.at && G.at.map(v => +v.toFixed(2)) };
    }
    const rgDbg = { freeze(on = true) { RG.frozen = !!on; return RG.frozen; }, only(kind) { RG.only = kind || null; return RG.only; }, lay: rgLay,
                    /* (a probe begins the game with no instructions window; sets a stretch to begin at; fills the chant's meter) */
                    score: () => scSnap(), voice: (all) => ({ n: VO.n, log: all ? VO.log.slice() : VO.log.slice(-40), waiting: VO.wait.length, on: VO.on }),
                    brief(on) { RG.noBrief = !on; return !RG.noBrief; }, card(on) { RG.noCard = !on; return !RG.noCard; },
                    cardHold(u) { const C = RG.card; if (!C || C.closing == null) return null; C.hold = u == null ? null : Math.max(0, Math.min(0.999, +u)); return { age: +C.age.toFixed(2), closing: +C.closing.toFixed(2), hold: C.hold }; }, RR, grabWin: () => RW.grabWin, at(k, b = 0) { RG.atOnce = [k, b]; return RG.atOnce; }, fill() { RG.chant = 1; return true; }, treeLook(fast) { treeLook(!!fast); return true; }, RN, RST,
                    /* (the held game stepped on by exactly `dt`: a strike a fifth of a second long, a twentieth at a time) */
                    step(dt) { RG.t += dt; RG.tOff -= dt; RG.downK = rg01(RG.downK + (RG.held ? dt / RW.downSecs : -dt / RW.upSecs)); for (const G of RG.ghosts.slice()) GH_TICK[G.kind](G, dt); rgDue(); rgFxDue(); burstTick(dt); dfxTick(dt); rgFx(); rgMarks(); return railsSnap(); },
                    clear() { for (const G of RG.ghosts.slice()) ghostGone(G); for (const B of BURSTS) { B.sp.visible = false; B.sp.material.opacity = 0; B.t0 = -9; } dfxClear(); grabOff(); RG.hurt = null; RG.tapFx.length = 0; return true; }, look(yawOff, pitch, zoom) { RG.camHold = yawOff == null ? null : [yawOff, pitch != null ? pitch : RW.upPitch, zoom || 1]; return true; },
                    /* (R38 to R40: one entrance fired alone where he stands; the draw pinned; he and the nine put at a place of the road; the lens and the plan read) */
                    /* (R97: one ghost laid in front and ended at once, its end stepped by `step`; a soldier's hold begun at a share of
                       its ring and its time; the hit's side, the streak and the taps' marks set for a picture; the stretches' results
                       set before the road is won) */
                    die(kind, gap = 5, d = 0, y) { const st = kind === 'pontianak' ? 'dive' : kind === 'pocong' ? 'come' : 'stand'; rgLay(kind, st, kind === 'pontianak' ? 0.55 : 0, { gap, d, y, from: gap });
                      const G = RG.ghosts.filter(q => q.kind === kind).pop(); if (!G) return null; ghostDie(G); G.t = 0; GH_TICK[kind](G, 0); return railsSnap(); },
                    hold(k = 0.4, w = 0.8) { rgLay('soldier', 'grab', 1, { gap: RW.grabAt }); if (!RG.grab) return null; RG.grab.k = k; RG.grab.w = w; return railsSnap(); },
                    /* (the hold's own clock moved by s seconds of the wall, by the game's own tick: a probe times real taps against it, the
                       standing rule's fake clock (v21.2), as this box draws a frame a second and no loop of its own keeps a thumb's pace) */
                    holdTick(s) { grabTick(+s || 0); return railsSnap(); },
                    hurt(a) { RG.hurt = a == null ? null : { a, t0: RG.t - 0.1 }; return !!RG.hurt; },
                    streak(n, lost) { if (lost) { RG.streak = 0; RG.lostN = n | 0; RG.lostT = RG.t - 0.15; } else { RG.streak = n | 0; RG.streakT = RG.t - 1; } return RG.streak; },
                    taps(list) { RG.tapFx.length = 0; for (const q of list || []) RG.tapFx.push({ x: q[0], y: q[1], t0: RG.t - (q[3] || 0.05), k: q[2] }); return RG.tapFx.length; },
                    results(list) { RR.st.length = 0; (list || []).forEach((q, i) => { RR.st[i] = q; }); return RR.st.length; },
                    beat(name) { const Bt = BEATS[name]; if (!Bt) return Object.keys(BEATS); Bt.go(); return name; }, seed(n) { RG.seedPin = n == null ? null : +n; return RG.seedPin; },
                    go(s) { RG.s = s; RG.v = 0; folSet(LINE.back, s + 2.4, 1); leadSet(s, -1); for (const F of FOL) { const [x, z] = roadPos(F.s, F.d); put(F.P, x, z, faceOut(F.s), 0); } return s; },
                    cam: () => [+RG.cy.x.toFixed(3), +RG.cp.x.toFixed(3), +RG.cz.x.toFixed(3)], RB, BN,
                    /* (R41: a kind's look changed while the game stands, so each number is set from pictures at several strengths) */
                    spirit(kind, o) { const Q = SPIRIT[kind]; if (!Q) return Object.keys(SPIRIT); if (o) { Object.assign(Q, o); spiritKind(kind); } const out = {}; for (const k in Q) if (k !== 'U') out[k] = Q[k]; return out; }, plan: () => RG.plan.map(w => [w.st, +w.s.toFixed(1), w.name, w.side]),
                    eyes(down) { RG.held = !!down; RG.downK = down ? 1 : 0; return RG.downK; }, people: () => ({ SOLDIERS, PONTI, LADY, POCONGS }), RW, RG,
                    /* (the code read's F1, proved by the real path: the fight under way WON at once, so a probe can read what is
                       saved after it: tools/probes/e5c4save.mjs) */
                    win() { if (RB.on) { bossEnd(); return 'tree'; } if (RG.on && !RG.ended && !RG.failed) { rgEnd(); return 'back'; } return null; } };
    /* THE GAME BEGUN: at the stretch the mark names (a Continue, a Retry: `st2,bk1` is the third stretch with one of the
       nine stopped; none: the stair's foot), the lamps as that stretch finds them, the nine behind him. Before the
       first stretch its instructions, with START (every minigame gives its instructions first: v8.7); the rails open
       as that window closes */
    function railsBegin(place = true) {
      phase = 'back'; play.busy = true; lookAt0('ROAD'); warm('back');
      let k0 = 0, b0 = 0; for (const c of play.found) { if (/^st\d$/.test(c)) k0 = Math.max(k0, +c[2]); else if (/^bk\d$/.test(c)) b0 = Math.max(b0, +c[2]); }
      if (RG.atOnce) { k0 = RG.atOnce[0]; b0 = RG.atOnce[1]; RG.atOnce = null; }             // (a probe's own start)
      const s0 = RST[Math.min(RST.length - 2, k0)];
      worldPhase('back'); folSet(LINE.back, s0 + 2.4, 1); leadSet(s0, -1);
      for (const G of RG.ghosts.slice()) ghostGone(G);
      RG.fx.length = 0; RG.ranks.length = 0; dfxClear(); RG.tapFx.length = 0;
      if (k0 === 0) RR.st.length = 0; else if (RR.st.length > k0) RR.st.length = k0;     // (R97: a stretch begun again keeps those before it)
      /* THE DRAW for this attempt (R39): the stream moves on with every attempt and with the sitting; a probe pins it */
      RG.tries++; RG.q = RG.seedPin != null ? RG.seedPin : (977 + 7919 * RG.tries + RG_BOOT) % 233280; RG.due.length = 0; RG.s = s0; RG.d = 0; planAll();
      Object.assign(RG, { on: true, run: play.run, t: 0, tOff: 0, frozeAt: null, s: s0, d: 0, v: 0, dist: 0, held: false, downK: 0, breath: RW.breath, refT: 0, kick: 0, kickT: -9, hitT: -9, chantT: -9, flareT: -9, swarmT: -9, chantTold: false, yawOff: 0, pitchAim: RW.upPitch,
                          clears: 0, hits: 0, through: 0, taps: 0, misses: 0, ended: false, wave: Math.max(0, rgWaves().findIndex(w => w.st >= k0)), frozen: false, redT: -9, redK: 0, coldT: -9, coldK: 0,
                          stg: k0, stDone: false, called: false, nerve: 1, broken: b0, chant: 0, chantShown: false, urgeShown: false, streak: 0, perfects: 0, look: null, glanceT: -9, dipT: -9, tapT: -9, slowT: -9, zoomK: 0,
                          failed: false, failWhy: '', loseWait: false, stClears: 0, stHits: 0, stThrough: 0, stBroken: 0,
                          stopW: 0, stopTo: null, clrT: -9, grab: null, hurt: null, streakT: -9, lostT: -9, lostN: 0, card: null, shots: 0, landed: 0, stPerf: 0, stShots: 0, stLanded: 0, q3: (6151 + 131 * RG.tries) % 233280 });
      rgSaidAt = -9; rgCamReset(); lampsAsRoad(); voReset(k0 > 0);
      if (k0 === 0) { rgAt(2.4, () => voSay('early', { pri: 1, wait: 1.5 })); rgAt(7.5, () => voSay('early', { pri: 1, wait: 1.5 })); }
      lampSet(lampAt(RS.lampLast), 'on'); lampSet(lampAt(RS.lampFlick), k0 >= 3 ? 'dead' : 'flick');
      if (visOpen() && kit && kit.vision) kit.vision(false);
      const run = play.run;
      const open = () => { if (!live(run) || !RG.on) return;
        if (kit && kit.losePoint) kit.losePoint();
        const ok = kit.rails({ pose: rgPose, onFrame: rgFrame, onTap: breathAt, hold: { label: W.rgHold, key: 'Space', icon: 'eye', onChange(down) { RG.held = down; sfx54(down ? 'u54eyesdn' : 'u54eyesup', 0.6, 0); if (down && !RG.look) voSay('down', { pri: 1 }); } } });
        if (!ok) { console.warn('e5c4: the rails would not open (state ' + getState() + ')'); RG.on = false; }
        play.busy = false; };
      const finger = TOUCHY || !(document.body && document.body.classList.contains('finePtr'));
      /* (a Continue or a Retry lands under the card: nothing opens until play has him: asked again on the chapter's own
         clock, which runs in play only) */
      const start = () => { if (!live(run) || !RG.on) return; if (getState() !== 'play') { after(0.1, start); return; }
        if (k0 === 0 && !RG.only && kit && kit.event && !RG.noBrief) kit.event({ kind: 'guard', label: W.rgTitle, demo: 'spot', brief: W.rgBrief + '\n' + (finger ? W.rgTouch : W.rgKey) }).then(open, open);
        else open(); };
      start();
    }
    function rgSightBack() { if (kit && kit.edge) kit.edge(null); if (kit && kit.chill) kit.chill(0, { secs: 0.2 }); if (kit && kit.smear) kit.smear(0, { secs: 0.1 }); RG.redK = 0; RG.coldK = 0; RG.smK = 0; RG.redT = -9; RG.coldT = -9; }
    function rgEnd() {
      RG.ended = true; rgSightBack(); voStop(); grabOff(); RG.stopW = 0; RG.hurt = null; RG.tapFx.length = 0;
      if (kit) { kit.railsMarks(null); kit.objective(null); }
      for (const G of RG.ghosts.slice()) ghostGone(G);
      for (const B of BURSTS) { B.sp.visible = false; }
      chantBtn(); if (kit && kit.railsSlow) kit.railsSlow(null, { secs: 0 });
      /* the way back's own rank: its stretches' ranks, the worst counted twice (one bad stretch is not hidden by four good).
         (R97: read from every stretch played in this sitting, RR: after a retry of a later stretch, RG.ranks held only those
         since; the card and the line say the same) */
      const v = { S: 0, A: 1, B: 2, C: 3 }, known = RR.st.filter(Boolean), a = (known.length ? known.map(q => q.r) : RG.ranks).map(r => v[r]),
            all = a.length ? Math.round((a.reduce((x, y) => x + y, 0) + Math.max(...a)) / (a.length + 1)) : 0, rank = ['S', 'A', 'B', 'C'][all];
      /* (the card's line: the kit takes it as a note: a bare string is dropped without a word) */
      if (kit && kit.conduct) kit.conduct({ note: W.rgLine.replace('{n}', String(RG.clears)).replace('{h}', String(RG.hits)).replace('{w}', String(9 - RG.broken)).replace('{r}', rank) });
      /* the walk is done. The mark is the tree's from here, with how many of the nine had stopped: booked and saved NOW, as the
         results card opens (a tab closed on the card comes back at the tree). (The code read of M9, F1: the run was held at the
         way back's last stretch and never let go, so every save after it was that stretch: let go here, as e4c4's and e5c3's
         fights are) */
      book('tree'); play.found = new Set(RG.broken > 0 ? ['bk' + Math.min(3, RG.broken)] : []);
      if (kit && kit.losePoint) kit.losePoint(null);
      saveMark();
      sfx54('u54mrank', 0.8, 0);                              // (the way back done: one firm chord)
      if (RG.noCard || !cardOpen(rank)) rgEndGo();
    }
    /* his line, THE TURN's film (his eyes go back down the path: Ryan), and then the tree (bossBegin) */
    function rgEndGo() {
      RG.card = null; if (kit) { kit.railsMarks(null); kit.rails(null); }
      RG.on = false; if (RG.hushed) { RG.hushed = false; if (kit && kit.hush) kit.hush(0, { secs: 0.8 }); }
      const run = play.run; play.busy = true;
      say('zv54b9');
      andThen(() => { if (!live(run)) return; folOff();
        film('turn', () => bossBegin(), { noSkip: !(ctx.sealedBefore && ctx.sealedBefore('e5c4')) }); });
    }
    /* ================================================================ R97 (his tick "Results screen", his note: "No need to add the way back
       replayable to the chapter list"). THE WAY BACK'S RESULTS: the walk's end held under a card (c_zhud.js card): each stretch's
       rank, what he cleared, how many PERFECT, how many of his breaths landed, how often he was hit, how many of the nine are
       still walking; its rank, and the best he has had (kept on this device: a browser that keeps nothing shows none). Opened
       on the rails again with no EYES DOWN (CONTINUE in its place, Enter its key); a tap, a click or CONTINUE goes on, never in
       its first 1.4 s (a tap meant for the last ghost must not skip it). Its pieces measured where they stand every frame: the
       stat bars over it, the round buttons beside it, CONTINUE under it */
    const BEST54 = 'mz.e5c4.waybackBest';
    function cardOpen(rank) {
      if (!kit || !kit.rails) return false;
      const ord = { S: 0, A: 1, B: 2, C: 3 }; let old = null; try { old = localStorage.getItem(BEST54); } catch (e) { old = null; }
      if (old && !(old in ord)) old = null;
      const newBest = !!old && ord[rank] < ord[old]; if (!old || newBest) { try { localStorage.setItem(BEST54, rank); } catch (e) { /* kept nowhere: shown none */ } }
      const st = RR.st, sum = (f) => st.reduce((a, q) => a + (q ? q[f] : 0), 0), shots = sum('shots'), ranks = [];
      for (let i = 0; i < RST.length - 1; i++) ranks.push(st[i] ? st[i].r : '');
      RG.card = { age: 0, rank, best: newBest ? null : old, newBest, ranks, ticks: 0, stamped: false,
                  rows: [[W.rgCardCleared, sum('clears')], [W.rgCardPerfect, sum('perf')], [W.rgCardLanded, shots ? Math.round(100 * sum('landed') / shots) : 0, '%'],
                         [W.rgCardHit, sum('hits')], [W.rgCardWalking, W.rgCardOf.replace('{n}', String(9 - RG.broken))]] };
      const ok = kit.rails({ pose: rgPose, onFrame: rgFrame, onTap: breathAt, hold: { label: W.rgCardBtn, key: 'Enter', onChange(down) { if (down) cardTap(); } } });
      if (!ok) { RG.card = null; return false; }
      return true;
    }
    /* (R98, 16 Dec 2026, Chad: "when the results card of the minigame comes up, and player closes it, have a nice animation to close
       it instead of just closing abruptly"): CONTINUE folds the card away: its words and rings go out as the panel closes to a gold
       line from top and bottom, the line flares across and is gone, the dimmed world comes back; then he walks on (0.75 s). Its
       button goes at once (the rails opened again without it), and nothing more is pressed on it */
    const CARD_CLOSE = 0.75;
    function cardTap() { const C = RG.card; if (!C || C.age < 1.4 || C.closing != null) return;
      C.closing = C.age; sfx54('u54eyesup', 0.6, 0); sfx54('u54swoop', 0.4, 0, 1.25); if (kit && kit.buzz) kit.buzz([16]);
      if (kit && kit.rails) kit.rails({ pose: rgPose, onFrame: rgFrame, onTap: breathAt }); }
    /* (a probe may hold the card's close at a share of its 0.75 s, rgDbg.cardHold: this box draws a frame a second, and the
       whole fold passed between two pictures) */
    function cardFrame(wdt) { const C = RG.card; if (C.hold != null && C.closing != null) C.age = C.closing + C.hold * CARD_CLOSE; else C.age += wdt; RG.t += wdt; dfxTick(wdt); burstTick(wdt);
      if (C.closing != null) { const u = C.age - C.closing; if (!C.flared && u >= 0.5) { C.flared = true; sfx54('u54refill', 0.5, 0, 1.35); }
        if (u >= CARD_CLOSE) { rgEndGo(); return; } }
      /* (its rings ticking in one by one; its rank set down) */
      while (C.ticks < 5 && C.age >= 0.25 + C.ticks * 0.12) { C.ticks++; sfx54('u54refill', 0.45, 0, 0.9 + 0.08 * C.ticks); }
      if (!C.stamped && C.age >= 1.6) { C.stamped = true; sfx54('u54clear', 0.85, 0, 0.92); if (C.newBest) sfx54('u54mswell', 0.7, 0); if (kit && kit.buzz) kit.buzz([30]); }
      cardMarks(); }
    function cardRoom() { const Ww = innerWidth, Hh = innerHeight, S = kit.railsState && kit.railsState(), Hd = S && S.holdAt; let top = 12, bot = Hh - 12, half = Ww / 2 - 12;
      const stt = document.getElementById('stats'); if (stt) { const q = stt.getBoundingClientRect(); if (q.height > 4 && q.bottom > 0 && q.bottom < Hh * 0.5) top = Math.max(top, q.bottom + 10); }
      if (Hd) bot = Math.min(bot, Hd[1] - Hd[2] - 12);
      for (const e of document.querySelectorAll('.soundBtn:not(.cMid):not(.cFoot)')) { const q = e.getBoundingClientRect(); if (q.width < 4 || q.height < 4) continue;
        const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) continue;
        if (q.bottom <= top || q.top >= bot) continue;
        if (q.left > Ww / 2) half = Math.min(half, q.left - 10 - Ww / 2); else if (q.right < Ww / 2) half = Math.min(half, Ww / 2 - q.right - 10); }
      return [Ww / 2 - half, top, Math.max(120, half * 2), Math.max(80, bot - top)]; }
    function cardMarks() { const C = RG.card, L = RG.marks; L.length = 0; const box = cardRoom(), age = C.age,
        words = { title: W.rgCardTitle, rank: W.rgCardRank, best: W.rgCardBest, newBest: W.rgCardNew, go: finger54() ? W.rgCardGo : W.rgCardGoKey };
      const cc = C.closing != null ? rg01((age - C.closing) / CARD_CLOSE) : 0;
      L.push({ sx: 0, sy: 0, r: 1, draw: (g, x, y, r, w, h) => { g.save(); g.fillStyle = 'rgba(0,0,0,' + (0.46 * rg01(age / 0.35) * (1 - rg01((cc - 0.5) / 0.5))).toFixed(3) + ')'; g.fillRect(0, 0, w, h); g.restore();
        const cx = box[0] + box[2] / 2, cy = box[1] + box[3] / 2;
        if (cc < 0.8) { const q = rg01((cc - 0.08) / 0.6), sy = 1 - 0.985 * q * q * (3 - 2 * q);
          g.save(); g.globalAlpha = 1 - rg01((cc - 0.4) / 0.38); g.translate(cx, cy); g.scale(1 + 0.035 * cc, Math.max(0.012, sy)); g.translate(-cx, -cy);
          H54.card(g, box[0], box[1], box[2], box[3], { age, t: age, ranks: C.ranks, rows: C.rows, rank: C.rank, best: C.best, newBest: C.newBest, words }); g.restore(); }
        if (cc > 0.25) { const k = rg01((cc - 0.25) / 0.35), f = rg01((cc - 0.66) / 0.34), half = box[2] * (0.42 + 0.14 * k + 0.22 * f), th = 2 + 5 * k * (1 - f), a = k * (1 - f * f);
          g.save(); g.globalCompositeOperation = 'lighter'; g.shadowColor = 'rgba(255,196,110,' + (0.9 * a).toFixed(3) + ')'; g.shadowBlur = 18 + 26 * f;
          const lg = g.createLinearGradient(cx - half, 0, cx + half, 0); lg.addColorStop(0, 'rgba(255,190,90,0)'); lg.addColorStop(0.5, 'rgba(255,236,190,' + a.toFixed(3) + ')'); lg.addColorStop(1, 'rgba(255,190,90,0)');
          g.fillStyle = lg; g.fillRect(cx - half, cy - th / 2, half * 2, th); g.restore(); } } });
      kit.railsMarks(L); }
    function railsStop() {
      scStop(); voStop();
      if (kit && kit.railsState && kit.railsState().on) { kit.railsMarks(null); kit.rails(null, { back: true }); }
      for (const G of RG.ghosts.slice()) ghostGone(G);
      for (const B of BURSTS) { B.sp.visible = false; B.sp.material.opacity = 0; }
      grabOff(); RG.card = null; RG.hurt = null; RG.tapFx.length = 0; RG.stopW = 0; dfxClear();          // (R97)
      if (RG.redK || RG.coldK || RG.smK) rgSightBack();
      RG.on = false; RG.ended = false; RG.held = false; RG.downK = 0; RG.failed = false; RG.loseWait = false; RG.look = null; RG.fx.length = 0;
      RG.due.length = 0; RG.hushed = false; RG.shadow = null; if (shadowQ) shadowQ.visible = false; RG.cam.sub = null; RG.camHold = null;
      chantBtn();
      /* (the lamps the game put out or set stuttering are as the road has them again: a replay never rebuilds) */
      lampsAsRoad();
    }
    const railsSnap = () => ({ on: RG.on, t: +RG.t.toFixed(2), s: +RG.s.toFixed(2), v: +RG.v.toFixed(2), held: RG.held, down: +RG.downK.toFixed(2), breath: RG.breath, clears: RG.clears, hits: RG.hits,
                               stg: RG.stg, nerve: +RG.nerve.toFixed(3), broken: RG.broken, chant: +RG.chant.toFixed(2), look: RG.look ? RG.look.st : null, failed: RG.failed ? RG.failWhy : '', ranks: RG.ranks.join(''), perfects: RG.perfects,
                               through: RG.through, taps: RG.taps, misses: RG.misses, wave: RG.wave, ended: RG.ended, streak: RG.streak, shots: RG.shots, landed: RG.landed, grab: RG.grab ? [+RG.grab.k.toFixed(2), +RG.grab.w.toFixed(2)] : null, card: RG.card ? +RG.card.age.toFixed(2) : null, closing: RG.card && RG.card.closing != null ? +RG.card.closing.toFixed(2) : null,
                               ghosts: RG.ghosts.map(G => [G.kind, G.st, +ghostGap(G).toFixed(2), +G.d.toFixed(2), +G.y.toFixed(2), +G.fade.toFixed(2), G.at ? G.at.map(v => +v.toFixed(2)) : null, +ghRing(G).toFixed(2), G.P ? !!G.P.ready : true, G.id]) });
