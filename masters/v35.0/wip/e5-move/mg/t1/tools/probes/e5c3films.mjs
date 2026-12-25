/* e5c3films.mjs (v31.0, CP7.4) · EPISODE 5 CHAPTER 3'S FILMS MEASURED AS MOVES: tools/probes/e5c2films.mjs made for this
   chapter (its rows the same, so tools/probes/e4c5filmread.py reads them): the opening (Start pressed), the door and the lift
   (play's own films, kit.film from his room, as e5c3ends' FILM does), the four endings (the lift's phase, the decision
   opened, the answer pressed as a finger or a click presses it). The people through the films' own handle
   (stage.films.people()). Darren's own checks (HANDX, TWINS, FOLDS, MATS) are chapter 2's and are not run here.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... VIEW=both|phone|desktop [MODE=seek|play|pics] [STEP=0.1] JOBS=open,door,lift,end:A
       OUT=<dir> sh tools/bslot.sh node tools/probes/e5c3films.mjs
   THE HEAD IT WAS MADE FROM:
/* v29.0 · EPISODE 5 CHAPTER 1'S FILMS (FILMS-1: the opening, the keepsake, the cord, home; FILMS-2's films by their keys too),
   MEASURED AS MOVES AND PHOTOGRAPHED: tools/probes/e4c5films.mjs made for e5c2 (its rows the same, so
   tools/probes/e4c5filmread.py and framebounce-style reads take them). The people through the stage's films handle
   (stage.films.people()). Each film from play reached by its phase's bookmark and kit.film; the keepsake by the room with
   all four found (the play hands to it itself).
   ORIGINAL HEAD: v28.0 · EPISODE 4 CHAPTER 5'S FILMS, MEASURED FOR R25 (Chad, 21 Nov 2026: "There are alot of serious clipping issues with
   characters and objects throughout the entire chapter, from intro cutscene, to gameplay, till the end of the ending
   cutscenes. There are also alot of jerky character motions, disappearing and reappearing characters , characters jerking
   and reappearing in a split second, and serious camera framing issues on mobile phone. The framing needs to be fixed so
   that both desktop and mobile looks perfect at the same time."). One browser; every film in turn, each from a fresh page
   (the browser's cache keeps the second boot short): the opening (Start pressed), each film from play (its bookmark
   applied, the kit's film started once the black is down), an ending (the ask's bookmark, the option pressed as a finger or
   a click presses it). Each film is measured one of three ways:
     MODE=seek  sought from its start to its end in STEP s steps (every picture is a function of the film's clock, v5.30's
                law; a seek poses the bodies);
     MODE=play  PLAYED on a slowed clock (STEP_MS a drawn frame, filmlive.mjs's clock), one row a drawn frame: what a seek
                cannot see (a look laid on after the mixer, a level chosen by the frame, a body drawn for a frame where it
                stood before a track moved it);
     MODE=pics  only photographed, at PICS' moments (the frame drawn, SETTLE ms): DPR=2 for a phone's real pictures.
   A ROW holds the lens (its angle, its shape, where it stands and looks, the film's black) and EVERY PERSON the chapter made
   (its people and its crowd, through the films' probe handle `stage.films.people()`; on a build without it the handle is
   laid into the served chapter, nothing else changed): shown or not, the mark, the hips and the head in the world, the drawn
   body's extent on this screen (every ninth point of every shown skin, posed: NDC, -1..1 across and up) and the level
   drawn; and every named THING under the world whose shown state or place changed since the row before (with where it
   stands on this screen then).
   CLIP=<s> (seek mode): at every CLIP s of each film and at its last moment, clipscan's own measure (its ANALYSE, read from
   tools/probes/clipscan.mjs so the two never differ) over R m round the lens: the pairs whose surfaces cross.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... VIEW=phone|desktop [MODE=seek|play|pics] [STEP=0.1] [STEP_MS=50] [CLIP=9] [R=14]
       [JOBS=open,devotee,prepare,together,bagtied,collector,end:A,end:B,end:C,end:D] [FROM=s] [UNTIL=s] [SURGE=1]
       [PICS='devotee@10.5,25;end:A@5'] [DPR=1] [SETTLE=1200] [OUT=dir] [LIMBS=1] node tools/probes/e4c5films.mjs
   LIMBS=1 (R76): every row also carries the limbs' own check (K: tools/probes/limbclip.js), read by tools/probes/limbread.py.
   Read by tools/probes/e4c5filmread.py. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const VIEW = process.env.VIEW || 'phone', PHONE = VIEW !== 'desktop', MODE = process.env.MODE || 'seek';
/* (VIEW=both: a phone's page whose seeks are each measured twice, at a phone's shape and at a desk's (rowsD): one boot a film) */
const BOTH = VIEW === 'both';
const STEP = +(process.env.STEP || 0.1), STEP_MS = +(process.env.STEP_MS || 50), CLIP = +(process.env.CLIP || 0), R = +(process.env.R || 14);
const FROM = +(process.env.FROM || 0), UNTIL = +(process.env.UNTIL || 1e9), DPR = +(process.env.DPR || 1), SETTLE = +(process.env.SETTLE || 1200);
const JOBS = (process.env.JOBS || 'open,door,lift,end:A,end:B,end:C,end:D').split(',').filter(Boolean);
const OUT = process.env.OUT || '/tmp/e5c3films'; fs.mkdirSync(OUT, { recursive: true });
const PICS = {}; for (const it of (process.env.PICS || '').split(';').filter(Boolean)) { const i = it.lastIndexOf('@'); PICS[it.slice(0, i)] = it.slice(i + 1).split(',').map(Number); }
const WAY = { door: 'room', lift: 'room' };   // (v31.0: play's own films, begun from his room as play begins them)
const WAY2 = { call: 'tug', teach: 'tug', turn: 'close:a,b,k,m,v' };   // (v30.0, episode 5 chapter 2: the call and the teaching from the tug of war's phase; build 13: the turn from closing up's last order)
const LIMBS = process.env.LIMBS === '1', LIMBSRC = LIMBS ? fs.readFileSync(new URL('./limbclip.js', import.meta.url), 'utf8') : '';
/* (v30.0, build 4: HANDX=1: every row also carries Darren's HANDS against his table and his cup (H): his skin's points
   (every second, his near body) bound most to a hand bone, read against the table's top (a disc 4 cm thick where the table
   stands now) and his cup (a cylinder 6.5 cm round from its saucer to 10 cm over it): [the hands' least x, the deepest of his
   points in the table top, how many, the nearest of his hands to the cup's side (negative: inside), how many inside]) */
const HANDX = process.env.HANDX === '1';
const MATS = (process.env.MATS || '').split(',').filter(Boolean);
/* (v30.0, build 5: TWINS=1: at each picture's moment, Darren's points that share one place in his bind (a seam's two sides)
   read where his pose puts each: the groups whose points come apart, the worst first, with where they are and the bone each
   follows most: a seam that opens as he moves) */
const TWINS = process.env.TWINS === '1';
/* (FOLDS=1: at each picture's moment, Darren's shown body's triangles within 14 cm of his throat that his pose turns inside out:
   each triangle's face as posed against its face in the bind carried by the bone it follows most (negative: turned over), the
   worst first, with where it is) */
const FOLDS = process.env.FOLDS === '1';
const HEADX = process.env.HEADX === '1';   // (R28's checks: each person's head's own drawn extent, the row's last field)
/* clipscan's own measure, its text read and made a function here */
const CS = fs.readFileSync(new URL('./clipscan.mjs', import.meta.url), 'utf8'), A0 = CS.indexOf('const ANALYSE = '), A1 = CS.indexOf('\n};\n', A0);
const ANALYSE = (0, eval)('(' + CS.slice(A0 + 'const ANALYSE = '.length, A1 + 2) + ')');
/* the chapter as served, with the films' probe handle laid in when it is missing */
/* (CHFILE=<file.js>: the chapter served from that file instead, src/chapters/e4/e4c5.js as just assembled: a chapter file
   is copied into the build byte for byte, so a change to the chapter alone is measured with no build, filmshots' SWAPJS) */
const DIST = process.env.ENC_DIST || 'dist', CHF = process.env.CHFILE || fs.readdirSync(DIST + '/assets').find(f => /^e5c3\.[0-9a-f]+\.js$/.test(f));
let CHSRC = fs.readFileSync(process.env.CHFILE || DIST + '/assets/' + CHF, 'utf8');
const HOOKED = true;
const b = await chromium.launch(LAUNCH);
/* (VIEW=low: a low phone, 360 x 780 points, its faces judged there too: CLAUDE.md, v26.1; DPR=2 for its real pictures) */
const ctx = await b.newContext(PHONE ? { viewport: VIEW === 'low' ? { width: 360, height: 780 } : { width: 390, height: 844 }, deviceScaleFactor: DPR, hasTouch: true, isMobile: true }
                                     : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: DPR });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
log(VIEW, MODE, 'chapter', CHF, HOOKED ? '(its own handle)' : '(handle laid in)', 'jobs', JOBS.join(','));
const frames = (p, n = 3) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);

/* the row, made in the page (installed once a page) */
const INSTALL = () => {
  const E = window.__enc, S = E.stage, cam = E.camera, V3 = cam.position.constructor;
  const v = new V3(), n = new V3(), d = new V3(), w = new V3();
  const seen = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const who = () => { const F = S.films || {}, P0 = F.people ? F.people() : [], P = Array.isArray(P0) ? P0 : Object.values(P0).filter(Boolean);
    return P.map(x => ({ x, key: x.key })); };
  const last = new Map();
  const things = () => { const out = [], W = S.world; if (!W) return out;
    const walk = (o, dep) => { for (const c of o.children) { if (c.isBone || c.isSkinnedMesh || c.isCamera || c.isLight) continue;
      if (c.name) out.push(c); if (dep < 3 && c.children && c.children.length && !c.children.some(q => q.isSkinnedMesh)) walk(c, dep + 1); } };
    walk(W, 0); return out; };
  let people = null;
  window.__labels = () => (people || (people = who())).map((q, i) => q.key + '#' + i);
  window.__row = (t, noThings) => {
    if (!people) people = who();
    cam.updateMatrixWorld(true); cam.getWorldPosition(w); cam.getWorldDirection(d);
    const fd = document.getElementById('cineFade');
    const L = [+t.toFixed(3), +cam.fov.toFixed(3), +cam.aspect.toFixed(4), +w.x.toFixed(3), +w.y.toFixed(3), +w.z.toFixed(3),
               +(Math.atan2(-d.x, -d.z) * 180 / Math.PI).toFixed(3), +(Math.asin(Math.max(-1, Math.min(1, d.y))) * 180 / Math.PI).toFixed(3),
               +(parseFloat(fd && fd.style.opacity) || 0).toFixed(3), S.films && S.films.shot ? S.films.shot() : ''];
    const P = people.map(({ x: Q }) => { const g = Q.group; if (!g) return null;
      const vis = seen(g) ? 1 : 0; g.updateWorldMatrix(true, true);
      const hip = Q.hips ? Q.hips.getWorldPosition(v).toArray().map(q => +q.toFixed(3)) : null;
      const head = Q.head ? Q.head.getWorldPosition(v).toArray().map(q => +q.toFixed(3)) : null;
      if (!Q.__hands) { Q.__hands = [null, null]; for (const q in (Q.bone || {})) { if (/^(mixamorig:?)?LeftHand$/.test(q)) Q.__hands[0] = Q.bone[q]; if (/^(mixamorig:?)?RightHand$/.test(q)) Q.__hands[1] = Q.bone[q]; } }
      const hands = Q.__hands.map(h => h ? h.getWorldPosition(v).toArray().map(q => +q.toFixed(3)) : null);
      let ext = null;
      if (vis) { let a = [9, -9, 9, -9], any = false;
        g.traverse(m => { if (!m.isSkinnedMesh || !seen(m)) return; if (m.skeleton) m.skeleton.update(); const N = m.geometry.attributes.position.count;
          for (let i = 0; i < N; i += 9) { m.getVertexPosition(i, v); m.localToWorld(v); n.copy(v).project(cam); if (n.z >= 1 || n.z <= -1) continue; any = true;
            if (n.x < a[0]) a[0] = n.x; if (n.x > a[1]) a[1] = n.x; if (n.y < a[2]) a[2] = n.y; if (n.y > a[3]) a[3] = n.y; } });
        if (any) ext = a.map(q => +q.toFixed(3)); }
      /* (R75's debug: the face's own facing, its yaw in the world and its angle off the lens, 0 facing it: a look is read as a
         number, not from a picture of one moment) */
      let face = null;
      if (Q.head && Q.headRest) { const hq = Q.head.getWorldQuaternion(new cam.quaternion.constructor()), f = new v.constructor(0, 0, 1).applyQuaternion(Q.headRest).applyQuaternion(hq).normalize();
        const hp = Q.head.getWorldPosition(new v.constructor()), tl = cam.getWorldPosition(new v.constructor()).sub(hp).normalize();
        /* (R175: and its nod, up positive, so a look's turn is read both ways) */
        face = [+(Math.atan2(f.x, f.z) * 180 / Math.PI).toFixed(1), +(Math.acos(Math.max(-1, Math.min(1, f.dot(tl)))) * 180 / Math.PI).toFixed(1),
                +(Math.asin(Math.max(-1, Math.min(1, f.y))) * 180 / Math.PI).toFixed(1)]; }
      /* (HEADX=1, R28's checks: where the HEAD is drawn on this screen, read from its own bones: the middle of the head (half
         way from its root to its crown, head_end) and its face's front (headfront), each in NDC, and the crown's; a face's place
         read from where the head's roll takes it, not from its root alone. The skin's own points are not read on the CPU here:
         this rig's skinned points come back offset from where they are drawn) */
      let hx = null;
      if (vis && window.__HEADX && Q.head) {
        if (!Q.__hb) { Q.__hb = {}; Q.head.traverse(o => { if (/head_?end$/i.test(o.name)) Q.__hb.end = o; if (/headfront$/i.test(o.name)) Q.__hb.front = o; }); }
        const pr = (o) => { if (!o) return null; o.getWorldPosition(v); n.copy(v).project(cam); return [+n.x.toFixed(3), +n.y.toFixed(3)]; };
        const root = Q.head.getWorldPosition(new V3()), crown = Q.__hb.end ? Q.__hb.end.getWorldPosition(new V3()) : null;
        let mid = null; if (crown) { v.copy(root).add(crown).multiplyScalar(0.5); n.copy(v).project(cam); mid = [+n.x.toFixed(3), +n.y.toFixed(3)];
          /* the head's half width on screen: 11 cm at the middle's distance */
          const dd = v.distanceTo(w), hw = 0.11 / (dd * Math.tan(cam.fov * Math.PI / 360) * cam.aspect); mid.push(+hw.toFixed(3)); }
        hx = { mid, crown: pr(Q.__hb.end), front: pr(Q.__hb.front) }; }
      return [vis, +g.position.x.toFixed(3), +g.position.z.toFixed(3), hip, head, ext, Q.lvShown != null ? Q.lvShown : -9, hands[0], hands[1], face, hx]; });
    const T = {};
    if (!noThings)
    for (const o of things()) { const vis = seen(o) ? 1 : 0; o.getWorldPosition(v); const k = o.name + '|' + o.uuid.slice(0, 4);
      const s = [vis, +v.x.toFixed(2), +v.y.toFixed(2), +v.z.toFixed(2)], was = last.get(k);
      if (!was || was[0] !== s[0] || Math.abs(was[1] - s[1]) + Math.abs(was[2] - s[2]) + Math.abs(was[3] - s[3]) > 0.02) {
        n.copy(v).project(cam); T[k] = s.concat([+n.x.toFixed(3), +n.y.toFixed(3), n.z < 1 && n.z > -1 ? 1 : 0]); last.set(k, s); } }
    /* (the place's solids as they stand at this row, recorded only when they change: a door that opens, a gate shut by a
       phase; read by tools/probes/e4c5bodies.py, which before read every row against the solids of the film's first frame) */
    const BB = S.blockers || []; let bs = BB.length;
    for (const b of BB) bs = (Math.imul(bs, 31) + (b.isEmpty() ? 7 : Math.round(b.min.x * 97 + b.max.z * 89 + b.max.x * 13 + b.min.z * 7))) | 0;
    let BL = null;
    if (bs !== window.__bsig) { window.__bsig = bs; BL = BB.map(b => b.isEmpty() ? null : [b.min.x, b.max.x, b.min.z, b.max.z].map(q => +q.toFixed(3))); }
    /* (build 118, R188: each row's film bars, the top one's height in CSS px: kit.bars' --barX over the letterbox's own) */
    const bt = document.getElementById('barTop'), bar = bt ? +bt.getBoundingClientRect().height.toFixed(1) : -1;
    return BL ? { L, P, T, B: BL, bar } : { L, P, T, bar };
  };
};

async function reach(p, job) {
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  p.on('console', m => { if (m.type() === 'error' || /failed|threw/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 240)); });
  if (process.env.CHFILE) await p.route(new RegExp('/assets/e5c3\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: CHSRC }));
  await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 240000 });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });
  await p.evaluate(() => document.getElementById('startBtn').click());
  if (job !== 'open') {
    await toPlay(p, 1500000); await p.waitForTimeout(8000);
    /* (R83: the chapter's first frame in play applies its own phase (d_play.js, booted), so a phase applied before it was put
       back on the walkway the moment it came: on a box that draws a frame in seconds, eight seconds was not always enough,
       and the Naga film was photographed from the walkway, the front door shut. Wait for the chapter's own start first) */
    await p.waitForFunction(() => window.__enc.stage && window.__enc.stage.phase != null, null, { timeout: 900000, polling: 500 });
    if (job.startsWith('end:')) {
      /* (build 6 on: the question opens once he has looked at the amulet through Spirit Vision, its receipt `e`; the bare
         phase waits for that look, so the endings are reached by the phase with the look already taken) */
      await p.evaluate(() => window.__enc.stage.applyPhase('lift'));
      await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 900000, polling: 500 });
      await p.waitForTimeout(2500);
      await p.waitForFunction(() => { const P = document.querySelector('#decide .panel'); return P && P.getAnimations().every(a => a.playState === 'finished'); }, null, { timeout: 120000, polling: 200 });
      const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect();
        return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(job.slice(4)));
      if (PHONE) await p.touchscreen.tap(Math.round(bt.x), Math.round(bt.y)); else await p.mouse.click(bt.x, bt.y);
    } else {
      const ph = WAY[job];
      await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), ph);
      if (job === 'keepsake') { await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.getState() === 'cine', null, { timeout: 900000, polling: 300 }); }
      else {
      await p.waitForFunction((ph) => window.__enc.stage.phase === ph.split(':')[0] && window.__enc.getState() === 'play', ph, { timeout: 600000, polling: 500 });
      await p.evaluate(() => { window.__fsClear = 0; });
      await p.waitForFunction(() => { const o = parseFloat(getComputedStyle(document.getElementById('cineFade')).opacity) || 0, now = performance.now();
        if (o >= 0.02) { window.__fsClear = 0; return false; } if (!window.__fsClear) window.__fsClear = now; return now - window.__fsClear > 2500; }, null, { timeout: 900000, polling: 250 });
      await p.waitForTimeout(1500);
      /* SURGE=1 (R75's debug): the Naga's film begun as a real fight begins it, five Prai gathered and three in the tall shape
         (the chapter's lab.toSurge), where a bookmark of the fight's start left every Prai of its start standing, burning */
      if (process.env.SURGE === '1' && job === 'together') { log(job, 'surge', JSON.stringify(await p.evaluate(() => {
        const L = window.__enc.stage.snap().story.fight.lab; return L && L.toSurge ? L.toSurge() : 'no toSurge'; }))); await p.waitForTimeout(1500); }
      log(job, 'film started', await p.evaluate((k) => window.__enc.kit.film(k), job));
      }
    }
  }
  await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.getState() === 'cine' && window.__enc.cine.t() > 0.2, null, { timeout: 1500000, polling: 250 });
  return errs;
}

for (const job of JOBS) {
  const p = await ctx.newPage(); let errs = [];
  try {
    errs = await reach(p, job);
    const ready = await p.waitForFunction(() => { try { return !!window.__enc.stage.ready(); } catch { return true; } }, null, { timeout: 300000, polling: 500 }).then(() => true, () => false);
    await p.evaluate(INSTALL); if (HEADX) await p.evaluate(() => { window.__HEADX = true; });
    /* (LIMBS=1, R76: every row carries the limbs' own check, K: tools/probes/limbclip.js, read by limbread.py) */
    if (LIMBS) { await p.evaluate(LIMBSRC); await p.evaluate(() => { const r0 = window.__row; window.__row = (t, nt) => { const r = r0(t, nt); r.K = window.__limbs(); return r; }; }); }
    if (HANDX) await p.evaluate(() => {
      window.__handx = () => { const S = window.__enc.stage, P = S.dbg.cast.darren; if (!P || !P.ready || !P.group.visible) return null;
        const W = S.plan.WORLD.things, TB = S.plan.TABLE, V3 = P.group.position.constructor, v = new V3(), tw = new V3(), cw = new V3();
        W.table.updateWorldMatrix(true, false); W.table.getWorldPosition(tw); W.cupDarren.updateWorldMatrix(true, false); W.cupDarren.getWorldPosition(cw);
        let hx = 9, inT = 0, deepT = 0, cupGap = 9, inCup = 0; P.group.updateMatrixWorld(true);
        for (const q of [].concat(...P.lv.map(l => l || []))) { if (!q.visible) continue; const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si) continue;
          const names = q.skeleton.bones.map(b => b.name); q.skeleton.update();
          for (let i = 0; i < pos.count; i += 2) { let best = -1, bw = -1; for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c); if (w > bw) { bw = w; best = si.getComponent(i, c); } }
            q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld);
            const hand = /Hand/.test(names[best] || '');
            const rT = Math.hypot(v.x - tw.x, v.z - tw.z);
            if (rT < TB.r && v.y < TB.top + 0.003 && v.y > TB.top - 0.045) { inT++; deepT = Math.max(deepT, Math.min(TB.top + 0.003 - v.y, TB.r - rT)); }
            if (hand) { hx = Math.min(hx, v.x); if (v.y > cw.y - 0.005 && v.y < cw.y + 0.10) { const d = Math.hypot(v.x - cw.x, v.z - cw.z) - 0.065; if (d < 0) inCup++; cupGap = Math.min(cupGap, d); } } } }
        const r3 = (x) => +x.toFixed(3);
        return [r3(hx), r3(deepT), inT, r3(cupGap), inCup]; };
      const r0 = window.__row; window.__row = (t, nt) => { const r = r0(t, nt); r.H = window.__handx(); return r; }; });
    const dur = await p.evaluate(() => window.__enc.cine.dur()), labels = await p.evaluate(() => window.__labels());
    log(job, 'dur', dur.toFixed(2), 'people', labels.length, ready ? 'all ready' : 'NOT ALL READY');
    const res = { view: VIEW, mode: MODE, job, dur, labels, step: STEP, rows: [], rowsD: BOTH ? [] : undefined, clips: [], errs };
    /* (R29, 21 Nov: the place's solids as the film begins, each [x0, x1, z0, z1] as the blockers hold them (grown 0.14 m for
       his eye) or null where made empty, so tools/probes/e4c5bodies.py can read every body against them; and the walkable
       map's counts where the build has one, stage.nav5) */
    res.solids = await p.evaluate(() => (window.__enc.stage.blockers || []).map(b => b.isEmpty() ? null : [b.min.x, b.max.x, b.min.z, b.max.z]));
    res.nav = await p.evaluate(() => { const n = window.__enc.stage.nav5; return n ? { on: n.on, r: n.r, rOf: n.rOf, counts: n.counts() } : null; });
    if (MODE === 'seek') {
      /* forward only: a seek applies the tracks it passes and undoes none, so every scan is made on the way through */
      const marks = []; if (CLIP) { for (let m = 0; m < dur - 0.3; m += CLIP) marks.push(+m.toFixed(2)); marks.push(+(dur - 0.3).toFixed(2)); }
      const end = dur - 0.05, rowsTo = async (a, z, incl) => {
        const kA = Math.ceil(Math.max(a, FROM) / STEP - 1e-6), kZ = incl ? Math.floor(Math.min(z, UNTIL) / STEP + 1e-6) + 1 : Math.ceil(Math.min(z, UNTIL) / STEP - 1e-6);
        /* (BOTH SHAPES FROM ONE BOOT: at each moment the film is sought with the lens's shape a phone's, then a desk's
           (camera.aspect set, the film's own frame choosing its lens and its fit by it: isNarrow), then put back. A seek is a
           pure function of the clock, so the same moment is the same world twice; only the frame differs) */
        if (kZ > kA) { const two = await p.evaluate(([kA, kZ, step, aD]) => { const E = window.__enc, C = E.cine, cam = E.camera, aP = cam.aspect, out = [], outD = [];
            for (let k = kA; k < kZ; k++) { const t = +(k * step).toFixed(3);
              cam.aspect = aP; cam.updateProjectionMatrix(); C.seek(t); out.push(window.__row(t));
              if (aD) { cam.aspect = aD; cam.updateProjectionMatrix(); C.seek(t); outD.push(window.__row(t, true)); } }
            cam.aspect = aP; cam.updateProjectionMatrix(); return [out, outD]; }, [kA, kZ, STEP, BOTH ? 1280 / 800 : 0]);
          res.rows.push(...two[0]); if (BOTH) res.rowsD.push(...two[1]); } };
      let t0 = 0;
      for (const m of marks) {
        await rowsTo(t0, m, false); t0 = m;
        if (m < FROM || m > UNTIL) continue;
        await p.evaluate((t) => window.__enc.cine.seek(t), m); await frames(p, 3);
        const c = await p.evaluate(() => { const E = window.__enc, v = E.camera.position.clone(); E.camera.getWorldPosition(v); return [v.x, v.z]; });
        const r = await p.evaluate(ANALYSE, [0.1, R, 0.05, c[0], c[1]]);
        /* (v30.0, build 19, R63: a PERSON'S crossing is never dropped: the list was cut to its first 60 pairs, ranked by hits, and
           a room's own walls meeting fill those 60, so a man walked through a chair could fall off it unseen. Every pair with a
           person in it is kept, then the first 60 of the rest) */
        const isP = (q) => /(^| )person( |$)/.test(q.a.label) || /(^| )person( |$)/.test(q.b.label), allP = (r.pairs || []);
        res.clips.push({ t: m, cam: c, objects: r.objects, people: r.people, pairs: [...allP.filter(isP), ...allP.filter(q => !isP(q)).slice(0, 60)] });
        log(job, 'clip scan at', m, r.objects, 'objects,', (r.pairs || []).length, 'pairs');
      }
      await rowsTo(t0, end, true);
    } else if (MODE === 'play') {
      await p.evaluate(({ FROM, UNTIL, STEP_MS }) => {
        const E = window.__enc, rows = window.__live = []; window.__liveDone = false;
        const realNow = performance.now.bind(performance), realRaf = window.requestAnimationFrame.bind(window);
        let virt = 0, slow = false;
        const slowDown = () => { slow = true; virt = realNow(); performance.now = () => virt;
          window.requestAnimationFrame = (cb) => realRaf(() => cb(virt + 5000));
          const tick = () => { virt += STEP_MS; realRaf(tick); }; realRaf(tick); };
        const f = () => { if (!E.cine.active()) { window.__liveDone = true; return; }
          const t = E.cine.t(); if (t > UNTIL) { window.__liveDone = true; return; }
          if (!slow && t >= FROM - 0.5) slowDown();
          if (t >= FROM) { const r = window.__row(t); r.w = Math.round(realNow()); rows.push(r); }
          realRaf(f); };
        realRaf(f); }, { FROM, UNTIL, STEP_MS });
      await p.waitForFunction(() => window.__liveDone, null, { timeout: 5400000, polling: 1000 });
      res.rows = await p.evaluate(() => window.__live);
    }
    if (PICS[job]) {
      await p.addStyleTag({ content: '#caption{display:none !important}' }).catch(() => {});
      for (const t of PICS[job]) { await p.evaluate((t) => window.__enc.cine.seek(t), t); await frames(p, 3); await p.waitForTimeout(SETTLE);
        const f = `${OUT}/${job.replace(':', '')}-${VIEW}-${String(t.toFixed(2)).padStart(6, '0')}.png`; await p.screenshot({ path: f, timeout: 240000 }); log(job, 'picture', f);
        if (FOLDS) log(job, 'folds at', t, JSON.stringify(await p.evaluate(() => { const P = window.__enc.stage.dbg.cast.darren, V3 = P.group.position.constructor, M4 = P.group.matrixWorld.constructor;
          P.group.updateMatrixWorld(true); const nk = new V3(); const neck = P.bone && (P.bone.Neck || P.bone.neck); (neck || P.head).getWorldPosition(nk);
          const out = [];
          for (const [li, lv] of P.lv.entries()) for (const q of (lv || [])) { if (!q.isSkinnedMesh || !q.visible) continue; q.skeleton.update();
            const pos = q.geometry.attributes.position, idx = q.geometry.index, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight;
            const bones = q.skeleton.bones, inv = q.skeleton.boneInverses, n = idx ? idx.count : pos.count;
            const pa = new V3(), pb = new V3(), pc = new V3(), ba = new V3(), bb = new V3(), bc = new V3(), m = new M4(), e = new V3();
            let near = 0, over = 0; const worst = [];
            for (let t = 0; t < n; t += 3) { const ia = idx ? idx.getX(t) : t, ib = idx ? idx.getX(t + 1) : t + 1, ic = idx ? idx.getX(t + 2) : t + 2;
              q.getVertexPosition(ia, pa).applyMatrix4(q.matrixWorld); if (pa.distanceTo(nk) > 0.14) continue;
              q.getVertexPosition(ib, pb).applyMatrix4(q.matrixWorld); q.getVertexPosition(ic, pc).applyMatrix4(q.matrixWorld); near++;
              const fp = pb.clone().sub(pa).cross(pc.clone().sub(pa)); if (fp.length() < 1e-12) continue; fp.normalize();
              ba.fromBufferAttribute(pos, ia).applyMatrix4(q.bindMatrix); bb.fromBufferAttribute(pos, ib).applyMatrix4(q.bindMatrix); bc.fromBufferAttribute(pos, ic).applyMatrix4(q.bindMatrix);
              let best = 0, bw = -1; for (let c = 0; c < 4; c++) { const w = sw.getComponent(ia, c); if (w > bw) { bw = w; best = si.getComponent(ia, c); } }
              m.multiplyMatrices(bones[best].matrixWorld, inv[best]);
              const fb = bb.clone().sub(ba).cross(bc.clone().sub(ba)); if (fb.length() < 1e-12) continue; fb.transformDirection(m);
              const d = fp.dot(fb); if (d < 0.2) { over++; worst.push([+d.toFixed(2), pa.clone().add(pb).add(pc).multiplyScalar(1 / 3).toArray().map(x => +x.toFixed(3)), bones[best].name, t / 3]); } }
            worst.sort((x, y) => x[0] - y[0]); out.push({ level: li, near, turned: over, worst: worst.slice(0, 6), ids: worst.filter(w => w[0] < 0).map(w => w[3]), at: worst.filter(w => w[0] < 0).map(w => [w[3], ...w[1]]) }); }
          return { neck: nk.toArray().map(x => +x.toFixed(3)), out }; })));
        if (TWINS) log(job, 'twins at', t, JSON.stringify(await p.evaluate(() => { const P = window.__enc.stage.dbg.cast.darren, V3 = P.group.position.constructor, v = new V3(), out = [];
          P.group.updateMatrixWorld(true);
          for (const [li, lv] of P.lv.entries()) for (const q of (lv || [])) { if (!q.isSkinnedMesh) continue; const shown = q.visible;
            const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight, names = q.skeleton.bones.map(b => b.name);
            q.skeleton.update(); const groups = new Map();
            for (let i = 0; i < pos.count; i++) { const k = Math.round(pos.getX(i) * 1e4) + ',' + Math.round(pos.getY(i) * 1e4) + ',' + Math.round(pos.getZ(i) * 1e4); let g = groups.get(k); if (!g) groups.set(k, g = []); g.push(i); }
            let n2 = 0, worst = []; for (const g of groups.values()) { if (g.length < 2) continue; n2++;
              const ps = g.map(i => { q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); return v.clone(); });
              let d = 0; for (let a = 0; a < ps.length; a++) for (let b = a + 1; b < ps.length; b++) d = Math.max(d, ps[a].distanceTo(ps[b]));
              if (d > 0.001) { let best = -1, bw = -1; for (let c = 0; c < 4; c++) { const w = sw.getComponent(g[0], c); if (w > bw) { bw = w; best = si.getComponent(g[0], c); } }
                worst.push([+(d * 1000).toFixed(1), ps[0].toArray().map(x => +x.toFixed(3)), names[best] || '?', g.length]); } }
            worst.sort((a, b) => b[0] - a[0]);
            out.push({ level: li, shown, verts: pos.count, twinGroups: n2, apart: worst.length, worst: worst.slice(0, 12) }); }
          return out; })));
        /* (v30.0, build 5: MATS=unlit,normals: the same moment again with Darren drawn by his paint alone (unlit) and by his
           shape alone (grey, lit, no paint), to tell a mark in his paint from one in his surface; his own materials put back) */
        for (const mode of MATS) {
          await p.evaluate((mode) => { const P = window.__enc.stage.dbg.cast.darren, keep = window.__keepMats = window.__keepMats || new Map();
            P.group.traverse(q => { if (!q.isMesh) return; if (!keep.has(q)) keep.set(q, q.material); const m0 = keep.get(q), m = m0.clone();
              if (mode === 'unlit') { if (m.emissive) { m.emissive.setRGB(1, 1, 1); m.emissiveMap = m0.map; m.emissiveIntensity = 1; } if (m.color) m.color.setRGB(0, 0, 0); }
              else { m.map = null; if (m.color) m.color.setRGB(0.75, 0.75, 0.75); m.roughness = 1; m.metalness = 0; }
              q.material = m; }); }, mode);
          await p.evaluate((t) => window.__enc.cine.seek(t), t); await frames(p, 3); await p.waitForTimeout(SETTLE);
          const g = f.replace(/\.png$/, '-' + mode + '.png'); await p.screenshot({ path: g, timeout: 240000 }); log(job, 'picture', g);
          await p.evaluate(() => { const keep = window.__keepMats; if (keep) for (const [q, m] of keep) q.material = m; }); }
      }
    }
    if (MODE !== 'pics') { const f = `${OUT}/${VIEW}-${MODE}-${job.replace(':', '')}.json`; fs.writeFileSync(f, JSON.stringify(res)); log(job, res.rows.length, 'rows,', res.clips.length, 'clip scans ->', f); }
    if (errs.length) log(job, 'errs', JSON.stringify(errs.slice(0, 6)));
  } catch (e) { log(job, 'FAILED', String(e).slice(0, 300), JSON.stringify(errs.slice(0, 4))); }
  await p.close();
}
log('done');
await b.close();
