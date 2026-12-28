/* states — THE GAME STATES AND PAGE SIZES the HUD's checks run over, in one place (docs/HUD-LAYOUT-PLAN.md §3 C; v30.0,
   7 Dec 2026). tools/hud/hudsweep.mjs (every thing against every other) and tools/hud/samestyle.mjs (two builds, every
   element's computed style) both drive the page through these, so a state added here is checked by both.
   Each state is set by the engine's own verbs on the FIXTURE chapter (no location, no models: it boots in seconds). */
import { PAGE } from '../../testlib.mjs';
import { pageBars } from './pagebars.mjs';
import { nightMap } from './nightmap.mjs';

/* pairs MEANT to meet, each with its reason (reviewed against the code; an unknown meeting is never silently allowed) */
export const ALLOW = [
  ['#reticle', '*', 'the aim point is drawn at the middle of the picture, over whatever is there'],
  ['#aimDot', '*', 'the aim dot likewise'],
  ['.winCue', '*', 'the mark that says a window scrolls is laid over the foot of what scrolls, on purpose (and a press goes through it)'],
  /* one instrument drawn in several pieces (the page finds each piece as a thing, because the instrument's own box is
     the whole page): its pieces are drawn together on purpose */
  ['#evSeesaw *', '#evSeesaw *', 'the seesaw: its plank lies on its pivot and across its level line'],
  ['#evTug *', '#evTug *', 'the tug of war: its line ends at its grip'],
  ['#evRhythm *', '#evRhythm *', 'the rhythm game: its lanes, circles and words are one picture'],
  ['#evPick *', '#evPick *', 'the choice (v33.0): its two answers and the ring of time between them are one picture'],
  ['#evQuick *', '#evQuick *', 'the catch (v33.0): its ring closes on its mark, its word under them'],
  ['#evStill *', '#evStill *', "DON'T MOVE (v33.0): its ring is round the finger and its dot is the finger"],
  ['#evEcho *', '#evEcho *', 'ANSWER IT (v33.0, R29): its dots and its light lie on its line, its word over them'],
  ['#moth *', '#moth *', 'the moth (v33.0): its lamp, its glow, the moth landing on the lamp and the words beside it are one picture'],
  ['#barTop, #barBot', '*', "a film's two black bars: the Skip button, a drawn phone and a film's titles stand over them on purpose"],
];

/* things that follow a point in the 3D world (main.js writes their place every frame from a projected point): a meeting
   with one of them is reported apart, as `world`. Read from the HUD's one registry (src/hudlayout.json) */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
export const LAYOUT = JSON.parse(fs.readFileSync(fileURLToPath(new URL('../../src/hudlayout.json', import.meta.url)), 'utf8'));
export const WORLD = LAYOUT.world;
/* THINGS PARKED OFF THE PAGE ON PURPOSE, each with its reason (the check reports a thing wholly off the page as `gone`
   since build 39; these are not that). A row here is a claim, reviewed like the pairs that are meant to meet */
export const PARKED = [
  ['#barTop, #barBot', "the film's two black bars wait just off the page's top and foot in play, and slide in for a film"],
];
/* the STATES: each is set by the engine's own verbs on the fixture, and undone. A later state does not lean on an earlier.
   `grid` says which page sizes a state is run on: 'all' (every size) or 'few' (FEW below: the minigames, whose own
   panels are not what the first groups of the layout change; they are read for what stands beside them) */
const OBJ2 = 'FIRE at the Prai with Grandmaster Pho.';
const OBJ4 = 'BIND a Prai with Zavier, then FIRE and BAG it with Pho. 8 left.';
const CAP = { text: 'The fire only chases them. They hide, and they come back.', sub: 'Grandmaster Pho' };
const CAPL = { text: 'I told him to keep it because the shop was doing well, and I never once asked what it was still owed for all of that.', sub: '' };
const J = JSON.stringify;
const capJs = (c) => `K.captions([{ at: 0, end: 6000, text: ${J(c.text)}, sub: ${J(c.sub)} }]);`;
/* standing him `d` metres before the pile, looking at it (the game shows the badge and the prompt only while the pile is
   in his picture: the fixture's lies on the floor 1.2 m aside of its shrine and 1.55 before it; he looks down at it from
   his own height), remembering where he stood and how he looked; and putting him back */
const STAND = (d) => `window.__hudHome = window.__hudHome || { x: E.yaw.position.x, y: E.yaw.position.y, z: E.yaw.position.z, r: E.yaw.rotation.y, p: E.pitch.rotation.x }; { const c = E.chapter; E.yaw.position.set(c.shrine.x + 1.2, 1.62, c.shrine.z + 1.55 + ${d}); E.yaw.rotation.y = 0; E.pitch.rotation.x = -Math.atan(1.62 / ${d}); }`;
const HOMEJS = `if (window.__hudHome) { const h = window.__hudHome; E.yaw.position.set(h.x, h.y, h.z); E.yaw.rotation.y = h.r; E.pitch.rotation.x = h.p; }`;
/* THE WALK HINT HELD UP WHILE ITS STATE IS READ. The game puts the hint away on timers of its own (7 s after a run
   begins, 5 s after a step back from a decision), and one of them, set before the state began, took the hint away in
   the middle of three cases of one run (8 Dec 2026: the hint "gone" on three sideways pages of one build and there on
   the other's, by nothing but when each run reached them). While the state is on, the class that hides it is taken
   off again the moment anything sets it */
const HINT_ON = `{ const h = document.getElementById('hint'); h.classList.remove('hide'); if (window.__hintHold) window.__hintHold.disconnect(); window.__hintHold = new MutationObserver(() => { if (h.classList.contains('hide')) h.classList.remove('hide'); }); window.__hintHold.observe(h, { attributes: true, attributeFilter: ['class'] }); }`;
const HINT_OFF = `{ if (window.__hintHold) { window.__hintHold.disconnect(); window.__hintHold = null; } document.getElementById('hint').classList.add('hide'); }`;
/* (the 120th seam's words for a page that has none of its own: a line as long as any piece of a real one, and a short one, each standing for as long as its state is read; the fixture declares the seam while the state is up, and is given back as it was) */
const SAID_ON = `window.__wasMuted = document.getElementById('mute').classList.contains('muted'); E.said().clear(); E.chapter.captions = 'films'; E.said().words.chtest = { net_long: ['The auntie at the stall', 6000, 0, 'For the first time in my life I had found the teacher who could guide me to the real answers,'], net_mid: ['Zavier', 6000, 0, "Someone's been burning offerings. Is it Seventh Month already?"], net_short: ['Pong', 6000, 0, 'Strong, right?'] };`;
/* (up, or taken away because on this page a thing of play's own would lose its place to them: main.js saidRoom) */
const SAID_SETTLED = `(document.getElementById('caption').classList.contains('on') || ((E.said().log.slice(-1)[0] || [])[3] || '').startsWith('no room'))`;
const SAID_OFF = `E.said().clear(); E.setMuted(!!window.__wasMuted); delete E.chapter.captions; delete E.said().words.chtest;`;
const SHOWN = (id) => `!document.getElementById('${id}').classList.contains('hide')`, HIDDEN = (id) => `document.getElementById('${id}').classList.contains('hide')`;
/* THE REFUSAL'S WORDS HELD UP WHILE THEIR STATE IS READ (9 Dec 2026, docs/HUD-LAYOUT-PLAN.md section 6.1 row 43). The
   game takes them away 2.2 s after it raises them. A state that raises them (a refused shot; a hold of his sight,
   said once on the frame after it begins) showed them on the first page it was read on and, by how fast the machine
   ran, on the next page or not: two runs of one build disagreed about two cases (build 40's desktop sweep, with a
   deploy's check running beside it), and on every later page the words, a row of the placing logic, were never read at
   all. From the moment a state raises them they stay up until the state is left (enter and leave, below): the class
   that shows them is put back in the same task anything takes it off, so their own entry is not played again */
const NOFIRE_ARM = `{ const n = document.getElementById('nofire'); window.__nofireSeen = false; if (window.__nofireHold) window.__nofireHold.disconnect(); window.__nofireHold = new MutationObserver(() => { if (n.classList.contains('on')) window.__nofireSeen = true; else if (window.__nofireSeen) n.classList.add('on'); }); window.__nofireHold.observe(n, { attributes: true, attributeFilter: ['class'] }); }`;
const NOFIRE_FREE = `{ if (window.__nofireHold) { window.__nofireHold.disconnect(); window.__nofireHold = null; } window.__nofireSeen = false; const n = document.getElementById('nofire'); if (n) n.classList.remove('on'); }`;
/* (the broken amulet's banner, raised by its own classes as main.js wardBroke raises it, with no timer to take it away) */
const WARD_ON = `{ const w = document.getElementById('wardBreak'); w.classList.remove('hide', 'out'); void w.offsetWidth; w.classList.add('on'); }`;
const WARD_OFF = `{ const w = document.getElementById('wardBreak'); w.classList.remove('on', 'out'); w.classList.add('hide'); }`;
/* (v33.0: THE MOTH, called by the engine's own verb with the sheet's words, held as a player sees it at its fullest: its
   animations stopped at four fifths of their length (the moth on the lamp, the lamp lit, the words up) and its classes
   held against the engine's own timer, which takes it away after a few seconds) */
const MOTH_ON = `{ K.moth({ say: true, secs: 6 }); const m = document.getElementById('moth'); for (const a of m.getAnimations({ subtree: true })) { try { a.pause(); a.currentTime = (a.effect.getComputedTiming().duration || 0) * 0.8; } catch (e) {} } if (window.__mothHold) window.__mothHold.disconnect(); window.__mothHold = new MutationObserver(() => { if (!m.classList.contains('on')) m.classList.add('on', 'said'); }); window.__mothHold.observe(m, { attributes: true, attributeFilter: ['class'] }); }`;
const MOTH_OFF = `{ if (window.__mothHold) { window.__mothHold.disconnect(); window.__mothHold = null; } const m = document.getElementById('moth'); m.classList.remove('on', 'said'); }`;
/* (build 41: THE NUMBER A POINT OF SANITY LEAVES AS, thrown down the game's own path (the kit's award) and held as it is
   at its plainest, three tenths into its second and a half, with no animation left on it: the check puts every
   animation that ends at its end, where this number is at nothing, so it had never seen one. And A WORN AMULET'S
   PROTECTION written after sanity's number, "+15", the most the game's amulet holds: set as the game sets it, on the
   number and on the piece the short form draws it in) */
const TICK_ON = `{ const h0 = document.getElementById('ticks'); if (h0) h0.innerHTML = ''; E.stats.sanity = 100; E.hudFit(true); K.award('sanity', -12); const t = document.querySelector('#ticks span:last-child'); if (t) { for (const a of t.getAnimations()) { a.pause(); a.currentTime = 450; } const tf = getComputedStyle(t).transform; t.style.animation = 'none'; t.style.transform = tf; t.style.opacity = '1'; } }`;
const TICK_OFF = `{ const h = document.getElementById('ticks'); if (h) h.innerHTML = ''; E.stats.sanity = 100; K.award('awareness', 1); K.award('awareness', -1); }`;
const ARM_ON = `{ const v = document.getElementById('vSan'), bA = document.getElementById('bArm'), vA = document.getElementById('vArm'); v.dataset.arm = '+15'; if (vA) vA.textContent = '+15'; if (bA) { bA.classList.add('on'); bA.style.left = '85%'; bA.style.width = '15%'; } window.dispatchEvent(new Event('resize')); }`;
const ARM_OFF = `{ const v = document.getElementById('vSan'), bA = document.getElementById('bArm'), vA = document.getElementById('vArm'); delete v.dataset.arm; if (vA) vA.textContent = ''; if (bA) bA.classList.remove('on'); window.dispatchEvent(new Event('resize')); }`;
export const STATES = {
  play: { on: `K.objective(null, { complete: false }); K.captions(null);`, off: `` },
  obj: { on: `K.objective(${J(OBJ2)}, { complete: false });`, off: `K.objective(null, { complete: false });` },
  /* (the decision: play's own HUD with a sheet over its foot. The stats, the objective and the round buttons stay up
     over it, and must stay placed: until build 31 they were put back to their rest for as long as it was open) */
  decision: { on: `K.objective(${J(OBJ4)}, { complete: false }); E.decide();`, off: `E.dismissDecision(); K.objective(null, { complete: false });`, wait: `E.getState() === 'decide'` },
  objLong: { on: `K.objective(${J(OBJ4)}, { complete: false }); K.timer(600, () => {});`, off: `K.objective(null, { complete: false }); K.timer(null);` },
  caps: { on: `K.objective(${J(OBJ2)}, { complete: false }); ${capJs(CAP)}`, off: `K.objective(null, { complete: false }); K.captions(null);` },
  capsLong: { on: `K.objective(${J(OBJ4)}, { complete: false }); ${capJs(CAPL)}`, off: `K.objective(null, { complete: false }); K.captions(null);` },
  buttons: { on: `K.objective(${J(OBJ4)}, { complete: false }); K.button('hudA', { label: 'SMELL', key: 'KeyN', onPress() {} }); K.button('hudB', { label: 'LOOK', key: 'KeyL', onPress() {} });`,
             off: `K.objective(null, { complete: false }); K.button('hudA', null); K.button('hudB', null);` },
  /* her banner (a chapter's kit.presence), alone and with everything that can stand beside it */
  presence: { on: `K.presence(1);`, off: `K.presence(0);`, wait: `document.body.classList.contains('haunted') || !!document.querySelector('#haunt:not(.hide)')` },
  presenceFull: { on: `K.presence(1); K.objective(${J(OBJ4)}, { complete: false }); K.timer(600, () => {}); K.button('hudA', { label: 'SMELL', key: 'KeyN', onPress() {} }); K.button('hudB', { label: 'LOOK', key: 'KeyL', onPress() {} }); ${capJs(CAP)}`,
                  off: `K.presence(0); K.objective(null, { complete: false }); K.timer(null); K.captions(null); K.button('hudA', null); K.button('hudB', null);` },
  weapon: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.weaponOut(true);`, off: `K.objective(null, { complete: false }); K.weaponOut(false);` },
  /* (v32.0, R84, 16 Dec 2026: THE RAILS' HOLD AND A BUTTON AT ITS FOOT, both asking. The hold (the 89th seam's #railsHold) had no
     state in the net since the seam was made, and the foot button (the 91st, the registry's `fixed` .cBtn.cFoot) is new: the rails
     opened where the player stands, the hold beating, the button beside it beating, the objective up; with a caption too) */
  railsFoot: { on: `K.objective(${J(OBJ2)}, { complete: false }); { const b = E.rails(); K.rails({ pose: () => ({ x: b.pos[0], y: b.pos[1], z: b.pos[2], yaw: b.ry, pitch: 0, roll: 0, fov: 60 }), hold: { label: 'EYES DOWN', icon: 'eye', key: 'Space', onChange() {} } }); } K.button('hudF', { label: 'CHANT ALOUD', key: 'KeyC', foot: true, pulse: true, onPress() {} }); K.railsHoldUrge(true);`,
               off: `K.railsHoldUrge(false); K.button('hudF', null); K.rails(null, { back: true }); K.objective(null, { complete: false });`,
               wait: `!!document.getElementById('railsHold') && !!document.querySelector('.cBtn.cFoot')` },
  railsFootCaps: { on: `K.objective(${J(OBJ4)}, { complete: false }); { const b = E.rails(); K.rails({ pose: () => ({ x: b.pos[0], y: b.pos[1], z: b.pos[2], yaw: b.ry, pitch: 0, roll: 0, fov: 60 }), hold: { label: 'EYES DOWN', icon: 'eye', key: 'Space', onChange() {} } }); } K.button('hudF', { label: 'CHANT ALOUD', key: 'KeyC', foot: true, pulse: true, onPress() {} }); ${capJs(CAP)}`,
                   off: `K.button('hudF', null); K.rails(null, { back: true }); K.captions(null); K.objective(null, { complete: false });`,
                   wait: `!!document.getElementById('railsHold') && !!document.querySelector('.cBtn.cFoot')` },
  weaponNo: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.weaponOut(true); K.weaponBlock('Not in here. Somebody is praying.'); K.fire(); ${capJs(CAP)}`,
              off: `K.objective(null, { complete: false }); K.captions(null); K.weaponBlock(null); K.weaponOut(false);` },
  sight: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.vision({ r: 3, moving: false }); K.visionStrain(0.9, { warn: 0.85 }); K.visionUrge('close');`,
           off: `K.objective(null, { complete: false }); K.visionStrain(null); K.visionUrge(false); K.vision(null);` },
  /* (THE EYE ASKING, AND THE BROKEN AMULET'S BANNER: found on 9 Dec 2026 by reading the stylesheet rule by rule, not by a
     sweep. The eye's two words hung under it as a generated layer no check could read, and the banner is drawn at a
     height written for an empty page: neither had a state. The eye is asked to open while it is shut and not held;
     the banner is raised as the game raises it (its classes) and held up, alone and with everything it can meet) */
  sightAsk: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.visionUrge('open');`, wait: `document.getElementById('visionBtn').classList.contains('urge')`,
              off: `K.objective(null, { complete: false }); K.visionUrge(false);` },
  sightAskFull: { on: `K.objective(${J(OBJ4)}, { complete: false }); K.button('hudA', { label: 'SMELL', key: 'KeyN', onPress() {} }); K.weaponOut(true); ${capJs(CAP)} K.visionUrge('open');`, wait: `document.getElementById('visionBtn').classList.contains('urge')`,
                  off: `K.objective(null, { complete: false }); K.captions(null); K.button('hudA', null); K.weaponOut(false); K.visionUrge(false);` },
  /* (thrown only once the rest of the page stands, as in play: the number is placed as it is made, against what is there) */
  tick: { on: `K.objective(${J(OBJ2)}, { complete: false });`, wait: `!!document.querySelector('#objective .obox') && document.querySelector('#objective .obox').getBoundingClientRect().height > 4`,
          then: TICK_ON, wait2: `!!document.querySelector('#ticks span')`, off: `K.objective(null, { complete: false }); ${TICK_OFF}`, fresh: true },
  tickFull: { on: `K.presence(1); K.objective(${J(OBJ4)}, { complete: false }); K.timer(600, () => {}); ${capJs(CAP)}`,
              wait: `(document.body.classList.contains('haunted') || !!document.querySelector('#haunt:not(.hide)')) && !!document.querySelector('#objective .obox') && document.querySelector('#objective .obox').getBoundingClientRect().height > 4`,
              then: TICK_ON, wait2: `!!document.querySelector('#ticks span')`,
              off: `K.presence(0); K.objective(null, { complete: false }); K.timer(null); K.captions(null); ${TICK_OFF}`, fresh: true },
  arm: { on: `K.objective(${J(OBJ2)}, { complete: false }); ${ARM_ON}`, off: `K.objective(null, { complete: false }); ${ARM_OFF}` },
  ward: { on: `K.objective(${J(OBJ2)}, { complete: false }); ${WARD_ON}`, off: `K.objective(null, { complete: false }); ${WARD_OFF}` },
  moth: { on: `K.objective(${J(OBJ2)}, { complete: false }); ${MOTH_ON}`, wait: `document.getElementById('moth').classList.contains('on')`, off: `K.objective(null, { complete: false }); ${MOTH_OFF}` },
  wardFull: { on: `K.presence(1); K.objective(${J(OBJ4)}, { complete: false }); K.timer(600, () => {}); ${capJs(CAP)} ${WARD_ON}`,
              off: `K.presence(0); K.objective(null, { complete: false }); K.timer(null); K.captions(null); ${WARD_OFF}` },
  wardFight: { on: `S.fightOpen({ party: true, arrow: { y: 2 } }); K.tagCount(8, 9); K.objective(${J(OBJ4)}, { complete: false }); ${WARD_ON}`,
               off: `K.objective(null, { complete: false }); ${WARD_OFF} S.fightEnd();`, wait: `K.tagState().on` },
  life: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.health({ label: 'Her', k: 0.6, at: () => ({ x: 0, y: 1.5, z: 4 }) }); K.bar(0.5);`, off: `K.objective(null, { complete: false }); K.health(null); K.bar(null);` },
  way: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.waypoint({ x: 0, y: 1, z: 0 });`, off: `K.objective(null, { complete: false }); K.waypoint(null);` },
  /* (each word has a key, so laying it again takes the old one's place; taken off by a word that lasts no time) */
  pops: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.pop('4 of 9', { screen: { sx: 0.5, sy: 0.3 }, tone: 'gold', big: true, secs: 9000, key: 'a' }); K.pop('CAUGHT', { screen: { sx: 0.5, sy: 0.12 }, tone: 'white', secs: 9000, key: 'b' });`,
          off: `K.objective(null, { complete: false }); K.pop('.', { screen: { sx: 0.5, sy: 0.3 }, secs: 0.01, key: 'a' }); K.pop('.', { screen: { sx: 0.5, sy: 0.12 }, secs: 0.01, key: 'b' });`, redo: true, gone: `!document.querySelector('#popLayer .popW')` },
  fight: { on: `S.fightOpen({}); K.objective(${J(OBJ2)}, { complete: false });`, off: `K.objective(null, { complete: false }); S.fightEnd();`, wait: `K.tagState().on` },
  fightParty: { on: `S.fightOpen({ party: true, arrow: { y: 2 } }); K.tagCount(8, 9); K.objective(${J(OBJ2)}, { complete: false });`, off: `K.objective(null, { complete: false }); S.fightEnd();`, wait: `K.tagState().on` },
  fightPartyLong: { on: `S.fightOpen({ party: true, arrow: { y: 2 } }); K.tagCount(8, 9); K.objective(${J(OBJ4)}, { complete: false }); ${capJs(CAP)}`,
                    off: `K.objective(null, { complete: false }); K.captions(null); S.fightEnd();`, wait: `K.tagState().on` },
  fightCall: { on: `S.fightOpen({ party: true, arrow: { y: 2 } }); K.tagCount(8, 9); K.objective(${J(OBJ4)}, { complete: false }); K.tagAct('zap', { call: true, wide: true, fill: 0.6 }); ${capJs(CAP)}`,
               off: `K.objective(null, { complete: false }); K.captions(null); S.fightEnd();`, wait: `K.tagState().on` },
  /* (THE WALK HINT, on purpose. It is up for the first seven seconds of a run and for five after a decision is stepped
     back from: until 8 Dec 2026 it was in whichever states and pages a run happened to reach in those seconds, so
     two runs of the same build disagreed about it (38 "unexplained" boxes in one comparison, every one the hint),
     and what it met was found only by luck (§6.1 row 31). Now every state begins with the hint put away (enter,
     below), and these two show it: alone, and over a foot with everything on it) */
  hint: { on: `K.objective(${J(OBJ2)}, { complete: false }); ${HINT_ON}`,
          off: `K.objective(null, { complete: false }); ${HINT_OFF}` },
  /* (AND THE TWO OTHER THINGS OF THE FOOT, which no state showed until 8 Dec 2026: the interact badge and the prompt were
     made rows of the placing logic in build 37 and went live with no state of the sweep ever having shown either.
     A row of the registry with no state that shows it is not in the net. The game shows and hides both on every
     frame from where he stands, so each state stands him there, as fixturetest's own walk to the pile does: within
     reach of the pile for the badge, a few steps short of it for the prompt; and puts him back) */
  interact: { on: `K.objective(${J(OBJ2)}, { complete: false }); ${STAND(2.2)}`, wait: SHOWN('interact'),
              off: `K.objective(null, { complete: false }); ${HOMEJS}`, gone: HIDDEN('interact') },
  interactFull: { on: `K.objective(${J(OBJ4)}, { complete: false }); K.button('hudA', { label: 'SMELL', key: 'KeyN', onPress() {} }); K.button('hudB', { label: 'LOOK', key: 'KeyL', onPress() {} }); K.weaponOut(true); ${capJs(CAP)} ${STAND(2.2)}`, wait: SHOWN('interact'),
                  off: `K.objective(null, { complete: false }); K.captions(null); K.button('hudA', null); K.button('hudB', null); K.weaponOut(false); ${HOMEJS}`, gone: HIDDEN('interact') },
  prompt: { on: `K.objective(${J(OBJ2)}, { complete: false }); K.weaponOut(true); ${STAND(5.6)}`, wait: SHOWN('prompt'),
            off: `K.objective(null, { complete: false }); K.weaponOut(false); ${HOMEJS}`, gone: HIDDEN('prompt') },
  /* (A FILM, held still at one moment of its clock. Until 24 Dec 2026 no state of the net was a film, though a film has pieces of
     its own: the black bars, the subtitle over the lower one, the Skip button, a drawn phone's chat, titles. Each is a small
     film of the fixture's, stopped by the engine's own seek: past its phone, with a long line of subtitle and the Skip button up;
     with the phone's chat and the Skip button up; and under its titles. Found by reading the stylesheet:
     docs/HUD-CODEREVIEW.md section 3c, L22) */
  film: { grid: 'few', on: `K.film('phone'); E.cine.seek(3.3); ${capJs(CAPL)}`, wait: `E.getState() === 'cine' && !document.getElementById('cineSkip').classList.contains('hide') && document.getElementById('caption').classList.contains('on')`,
          off: `K.captions(null); E.cine.skip();`, gone: `window.__enc.getState() === 'play'` },
  filmPhone: { grid: 'few', on: `K.film('phone'); E.cine.seek(3.1);`, wait: `E.getState() === 'cine' && !document.getElementById('filmPhone').classList.contains('hide') && document.querySelectorAll('#filmPhone .fpMsg').length >= 2`,
               off: `E.cine.skip();`, gone: `window.__enc.getState() === 'play'` },
  filmTitle: { grid: 'few', on: `K.film('titles'); E.cine.seek(1.0);`, wait: `E.getState() === 'cine' && !document.getElementById('cineTitle').classList.contains('hide')`,
               off: `E.cine.skip();`, gone: `window.__enc.getState() === 'play'` },
  /* (v35.0, the 120th seam, 28 Dec 2026: THE WORDS OF A LINE, which any film may now hold and play too where nobody can hear it: laid by the engine's own verb, said by a name of the net's own. In a film past its phone with the Skip button up; UNDER ITS DRAWN PHONE, where they rested on it; under its titles; one that is short
     and one as long as any piece the build makes (tools/said.mjs HARD). And in play, muted, with everything up at once) */
  filmSaid: { grid: 'few', on: `${SAID_ON} K.film('phone'); E.cine.seek(3.3); E.said().show('net_long');`, wait: `E.getState() === 'cine' && !document.getElementById('cineSkip').classList.contains('hide') && document.getElementById('caption').classList.contains('on')`,
              off: `E.cine.skip(); ${SAID_OFF}`, gone: `window.__enc.getState() === 'play'` },
  filmSaidPhone: { grid: 'few', on: `${SAID_ON} K.film('phone'); E.cine.seek(3.1); E.said().show('net_long');`, wait: `E.getState() === 'cine' && document.querySelectorAll('#filmPhone .fpMsg').length >= 2 && document.getElementById('caption').classList.contains('on')`,
                   off: `E.cine.skip(); ${SAID_OFF}`, gone: `window.__enc.getState() === 'play'` },
  filmSaidTitle: { grid: 'few', on: `${SAID_ON} K.film('titles'); E.cine.seek(1.0); E.said().show('net_short');`, wait: `E.getState() === 'cine' && !document.getElementById('cineTitle').classList.contains('hide') && document.getElementById('caption').classList.contains('on')`,
                   off: `E.cine.skip(); ${SAID_OFF}`, gone: `window.__enc.getState() === 'play'` },
  said: { on: `${SAID_ON} E.setMuted(true); K.objective(${J(OBJ2)}, { complete: false }); K.said('net_short');`, wait: `document.getElementById('caption').classList.contains('on')`, off: `K.objective(null, { complete: false }); ${SAID_OFF}` },
  saidFull: { on: `${SAID_ON} E.setMuted(true); K.presence(1); K.objective(${J(OBJ4)}, { complete: false }); K.timer(600, () => {}); K.button('hudA', { label: 'SMELL', key: 'KeyN', onPress() {} }); K.button('hudB', { label: 'LOOK', key: 'KeyL', onPress() {} }); K.weaponOut(true); K.health({ label: 'Her', k: 0.6, at: () => ({ x: 0, y: 1.5, z: 4 }) }); K.bar(0.5); K.waypoint({ x: 0, y: 1, z: 0 }); K.said('net_long'); ${STAND(2.2)}`,
              wait: `${SAID_SETTLED} && !document.getElementById('interact').classList.contains('hide')`,
              off: `K.presence(0); K.objective(null, { complete: false }); K.timer(null); K.button('hudA', null); K.button('hudB', null); K.weaponOut(false); K.health(null); K.bar(null); K.waypoint(null); ${SAID_OFF} ${HOMEJS}`, gone: HIDDEN('interact'), fresh: true },
  /* (and what the first two episodes really show at once: her banner, the badge at the thing he has come to, a line said) */
  saidGhost: { on: `${SAID_ON} E.setMuted(true); K.presence(1); K.said('net_mid'); ${STAND(2.2)}`, wait: `${SAID_SETTLED} && !document.getElementById('interact').classList.contains('hide') && !!document.querySelector('#haunt:not(.hide)')`,
               off: `K.presence(0); ${SAID_OFF} ${HOMEJS}`, gone: HIDDEN('interact'), fresh: true },
  hintFull: { on: `K.objective(${J(OBJ4)}, { complete: false }); K.button('hudA', { label: 'SMELL', key: 'KeyN', onPress() {} }); K.button('hudB', { label: 'LOOK', key: 'KeyL', onPress() {} }); K.weaponOut(true); ${HINT_ON}`,
              off: `K.objective(null, { complete: false }); K.button('hudA', null); K.button('hudB', null); K.weaponOut(false); ${HINT_OFF}` },
};
/* the minigames: each kind's briefing window, and the kind running. The numbers are fixturetest's own, with the clock long */
const EVS = {
  tap: `{ kind: 'tap', secs: 900 }`, timed: `{ kind: 'timed', open: 600, close: 900 }`,
  mash: `{ kind: 'mash', secs: 900, start: 0.5, decay: 0, gain: 0.02 }`, hold: `{ kind: 'hold', secs: 900, grace: 900 }`,
  heartbeat: `{ kind: 'heartbeat', n: 400, bpm: 30, win: 0.34, zone: 1, lead: 600 }`,
  resist: `{ kind: 'resist', secs: 900, rate0: 0, rate1: 0, window: 1, grace: 900, lead: 600, empty: 9000 }`,
  steady: `{ kind: 'steady', secs: 900, amp0: 0, amp1: 0, tug0: 0, tug1: 0, grace: 900, lead: 600 }`,
  seesaw: `{ kind: 'seesaw', secs: 900, push0: 0, push1: 0, inst: 0, flipGap0: 900, flipGap1: 900, grace: 900, lead: 600 }`,
  focus: `{ kind: 'focus', targets: [{ sx: 0.5, sy: 0.5 }, { sx: 0.3, sy: 0.4 }], secs: 900 }`,
  /* (HELD AT ONE ITEM, `each`, since 24 Dec 2026: an item left alone is let pass after a second and a bit, and its word
     ("Missed") makes the panel 3 px taller: the sweep read 242 px or 245 by how fast it got there, two cases a run, never the
     same two (docs/HUD-LAYOUT-PLAN.md section 6.1 row 52). Read now with no word yet, and, as `sequenceSaid`, with the word up) */
  sequence: `{ kind: 'sequence', items: [{ label: 'Light the candle' }, { label: 'Pour the water' }, { label: 'Tie the thread' }], each: 900, secs: 900 }`,
  match: `{ kind: 'match', pairs: [{ id: 'a', label: 'The bowl', to: 'On the mat' }, { id: 'b', label: 'The thread', to: 'Round his wrist' }], secs: 900 }`,
  craft: `{ kind: 'craft', at: { sx: 0.5, sy: 0.5 }, steps: [{ g: 'twist', turns: 40 }] }`,
  yield: `{ kind: 'yield', fill: 9000, at: { sx: 0.5, sy: 0.5 } }`,
  breath: `{ kind: 'breath', breaths: [{ enough: 600, edge: 900, told: true }] }`,
  gate: `{ kind: 'gate', breaths: [{ enough: 600, edge: 900, told: true }] }`,
  tug: `{ kind: 'tug', at: { sx: 0.5, sy: 0.3 }, secs: 900, gap0: 600, gap1: 700, drain: 0 }`,
  rhythm: `{ kind: 'rhythm', at: { sx: 0.5, sy: 0.3 }, chart: [{ lane: 1, t0: 600, t1: 601 }], secs: 900 }`,
  surface: `{ kind: 'surface', secs: 900, start: 0.3, sink: 0, pull: 0, goal: 0.99, hold: 600, lead: 600 }`,
  /* (v33.0, episode 5 chapter 5's night: the choice (the `pick` kind), the catch (the timed kind's `ring`), and the three
     pictures its own moments are briefed with: DON'T MOVE (the hold kind, `still`), HOLD YOUR BREATH (the breath kind,
     `breathhold`), and the night's own card (`night`)) */
  pick: `{ kind: 'pick', options: ['Answer her', 'Stay quiet'], quiet: 1, secs: 900 }`,
  quick: `{ kind: 'timed', ring: true, demo: 'quick', at: { sx: 0.5, sy: 0.42 }, word: 'Catch her', open: 0, close: 900 }`,
  still: `{ kind: 'hold', demo: 'still', ring: true, drift: 8, secs: 900, grace: 900 }`,
  /* (v33.0: and DON'T MOVE as the night really opens it, its panel at the foot (`low`): the rule that stands it there is new
     with episode 5 chapter 5's build 36, so it is in the net the day it is written) */
  stillLow: `{ kind: 'hold', demo: 'still', ring: true, low: true, drift: 8, secs: 900, grace: 900 }`,
  breathhold: `{ kind: 'breath', demo: 'breathhold', breaths: [{ enough: 600, edge: 900, told: true }] }`,
  night: `{ kind: 'tap', demo: 'night', secs: 900 }`,
  /* (v33.0, R29: ANSWER IT, the knock-and-answer of episode 5 chapter 5's exchange (the ninety-third seam), in the net the day it
     is written: its line and its dots, waiting to be knocked (a lead of 600 s)) */
  echo: `{ kind: 'echo', beats: [0, 0.5, 0.75, 1.25], lead: 600 }`,
  /* (AS THE CHAPTERS REALLY OPEN THEM: the kinds above stand their dial in the middle of the page, this file's own
     choice. A chapter says where its dial stands and how its words rest, and a fault can live only there. These are
     the chapters' own numbers: e5c1's circle (a twist at 0.56 of the page's height), e4c3's breath (the lotus look,
     its words at the foot, the lotus at 0.7), e3c4's locket (the steady kind, a ring of 0.16)) */
  circle: `{ kind: 'craft', at: { sx: 0.5, sy: 0.56 }, steps: [{ g: 'twist', turns: 40, fast: 1e9 }] }`,
  lotus: `{ kind: 'breath', look: 'lotus', low: true, at: { sx: 0.5, sy: 0.7 }, whereWord: 'Hold anywhere', openWord: 'OPEN', closeWord: 'CLOSE', restWord: '', breaths: [{ enough: 600, edge: 900, told: true }] }`,
  locket: `{ kind: 'steady', secs: 900, ring: 0.16, amp0: 0, amp1: 0, tug0: 0, tug1: 0, grace: 900, lead: 600 }`,
};
for (const k of Object.keys(EVS)) {
  const o = EVS[k].replace(/^\{/, `{ label: 'KEEP THE WATER STILL', brief: 'Keep the light inside the ring. When it drifts, draw it back with one finger.',`);
  /* (the briefing is up once the event has started and is still briefing; START is the engine's own press, as fixturetest's) */
  const EVD = `(E.kitDebug().event || {})`;
  STATES['ev_' + k + '_brief'] = { grid: 'few', on: `K.objective(${J(OBJ2)}, { complete: false }); window.__hudEv = K.event(${o});`, off: `K.abortEvent(); K.objective(null, { complete: false });`,
                                   wait: `${EVD}.started && ${EVD}.briefing`, gone: `!window.__enc.kit.eventActive()` };
  STATES['ev_' + k + '_run'] = { grid: 'few', on: `K.objective(${J(OBJ2)}, { complete: false }); window.__hudEv = K.event(${o});`, off: `K.abortEvent(); K.objective(null, { complete: false });`,
                                 wait: `${EVD}.started && ${EVD}.briefing`, then: `E.evPress(); E.evRelease();`, wait2: `${EVD}.started && !${EVD}.briefing`, gone: `!window.__enc.kit.eventActive()` };
}
/* (the sequence with its first item pressed too soon: its word up under the next item, both held) */
STATES.ev_sequenceSaid_run = { ...STATES.ev_sequence_run, then2: `E.evPress(); E.evRelease();`, wait3: `!!document.getElementById('evNote').textContent.trim()` };
/* (THE NIGHT'S MAP: the one briefing that is a road of rows, episode 5 chapter 5's card, at its longest; its words from the
   chapter's own file, and a word that is not found stops the sweep: tools/hud/nightmap.mjs) */
{ const q = nightMap(fileURLToPath(new URL('../../src/chapters', import.meta.url)));
  STATES.ev_nightMap_brief = { grid: 'few', on: `K.objective(${J(OBJ2)}, { complete: false }); window.__hudEv = K.event(${J({ kind: 'guard', label: q.label, demo: 'night', brief: q.text, briefButton: q.go, map: q.map })});`, off: `K.abortEvent(); K.objective(null, { complete: false });`,
                               wait: `(E.kitDebug().event || {}).started && (E.kitDebug().event || {}).briefing && document.querySelectorAll('#evMap .mrow').length === ${q.map.length}`, gone: `!window.__enc.kit.eventActive()` }; }
export const SIZES_PHONE = [];
for (const w of [320, 360, 375, 384, 393, 412, 430, 480, 600]) for (const h of [480, 553, 600, 650, 672, 704, 740, 785, 832, 880, 932]) SIZES_PHONE.push([w, h]);
/* (pages turned sideways. 8 Dec 2026, R97 to R99: three more, after a sideways page was found never to have been looked
   at with everything on it: a browser's own bar over a sideways page (780 x 304: Chrome's on a 360 x 780 phone), and
   two of today's commonest phones on their sides (844 x 390, 915 x 412)) */
for (const [w, h] of [[568, 320], [640, 360], [667, 375], [740, 340], [780, 304], [832, 340], [844, 390], [852, 393], [915, 412], [932, 430]]) SIZES_PHONE.push([w, h]);
export const SIZES_DESK = [[800, 600], [1024, 640], [1024, 768], [1280, 720], [1280, 800], [1366, 768], [1440, 900], [1920, 1080], [2560, 1440], [640, 480], [500, 800], [1600, 500]];
export const FEW_PHONE = [[320, 553], [360, 650], [384, 650], [375, 553], [390, 844], [412, 785], [430, 932], [740, 340], [780, 304], [852, 393]];
export const FEW_DESK = [[800, 600], [1280, 720], [1920, 1080]];

/* ---- driving the page ---------------------------------------------------------------------------------------------- */
export const UA = 'Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Mobile Safari/537.36';
export const HOME = { phone: [390, 844], desk: [1280, 800] };
/* a page of the fixture chapter in play, the ghost stood down. `touch`: a phone (a touch device), else a desktop */
export async function openPlay(browser, touch, errs, dpr = 1) {
  const [w0, h0] = touch ? HOME.phone : HOME.desk;
  const ctx = await browser.newContext(touch ? { viewport: { width: w0, height: h0 }, deviceScaleFactor: dpr, hasTouch: true, isMobile: true, userAgent: UA } : { viewport: { width: w0, height: h0 }, deviceScaleFactor: dpr });
  await pageBars(ctx, process.env.BARS);      // (BARS=<px>: the page a browser with bars leaves, tools/hud/pagebars.mjs)
  const p = await ctx.newPage();
  if (errs) p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  p.setDefaultTimeout(120000);
  await p.goto(PAGE + '?ch=chtest', { waitUntil: 'load', timeout: 300000 });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
  await p.evaluate(() => document.getElementById('startBtn').click());
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 300000, polling: 200 });
  return p;
}
export const run = (p, js) => p.evaluate((js) => { const E = window.__enc, K = E.kit, S = E.stage; return (new Function('E', 'K', 'S', js))(E, K, S); }, js);
export const until = (p, js) => p.waitForFunction((js) => { const E = window.__enc, K = E.kit, S = E.stage; return (new Function('E', 'K', 'S', 'return (' + js + ')'))(E, K, S); }, js, { timeout: 20000, polling: 100 });
/* THE SAME EVERY RUN: the fixture's ghost is stood down (her banner is a state of its own, through kit.presence), and his
   numbers are put back to full before every case, so nothing drains into a faint or a film in the middle of a run */
export const steady = (p) => p.evaluate(() => { const E = window.__enc; if (E.ghostOff) E.ghostOff(true); E.stats.sanity = 100; E.stats.awareness = Math.max(E.stats.awareness, 50); return E.getState(); });
/* into a state (from none), and out of it with nothing of it left on the page */
export async function enter(p, st) {
  const S = STATES[st];
  /* (the walk hint put away first: it is a state of its own, never a leftover of a run's first seconds) */
  await p.evaluate(() => { const h = document.getElementById('hint'); if (h) h.classList.add('hide'); });
  /* (and the refusal's words: none left over from the state before, and held from the moment this one raises them) */
  await run(p, NOFIRE_FREE + NOFIRE_ARM);
  await run(p, S.on);
  if (S.wait) await until(p, S.wait);
  if (S.then) await run(p, S.then);
  if (S.wait2) await until(p, S.wait2);
  if (S.then2) await run(p, S.then2);
  if (S.wait3) await until(p, S.wait3);
}
export async function leave(p, st) {
  const S = STATES[st];
  await run(p, NOFIRE_FREE);
  if (S.off) await run(p, S.off);
  if (S.gone) await p.waitForFunction((js) => (new Function('return (' + js + ')'))(), S.gone, { timeout: 15000, polling: 100 });
}
