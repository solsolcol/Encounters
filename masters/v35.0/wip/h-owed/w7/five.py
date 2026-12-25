# w7/five.py · CONTINUE'S CARD GOES OVER THE PLACE AS IT WILL BE PLAYED, in the five sister chapters (25 Dec 2026, H-OWED; the finale's is hand/28): one small diff a chapter, from the commit -> $S/accepted/continue-<key>.diff
import subprocess, difflib, sys, hashlib
R='/home/user/Encounters'; S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad'; W=S+'/ag/h-owed/w7/five'
import os; os.makedirs(W,exist_ok=True); os.makedirs(S+'/accepted',exist_ok=True)
def show(p): return subprocess.run(['git','-C',R,'show','HEAD:'+p],capture_output=True,text=True,check=True).stdout
def rep(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:110]); return s.replace(a,b)
WHY="""    /* (25 Dec 2026, H-OWED's exam: the card watched as it goes, a save at a time) CONTINUE'S CARD GOES OVER THE PLACE AS IT WILL BE PLAYED. The saved phase was laid on play's first frame alone, and play begins only when the card has
       gone: for the nine tenths of a second of its going he saw the place from the spot he had saved at, in another phase's light%s, and was then thrown to where the phase puts him. The phase is laid while the card is still black
       (UC.on: no order is given there and no window opens; its lines and timers, which play alone runs, are let go; the save's own words are left as they were), again if a body lands meanwhile, and play's first frame lays it once
       more, the same, and begins it. (Before an opening film there is no card yet, and over its last picture the film still runs: the card alone, in no film, is a Continue's) */
    const UC = { key: '', on: false };
    const cardUp = () => { const e = typeof document !== 'undefined' && document.getElementById('chapter'); return !!(e && !e.classList.contains('hide')); };
    function underCard() {
      if (!cardUp()) return;
%s      const p = kit ? kit.getPhase() : null, k = p + '|' + people.filter(P => P && P.ready).length;
      if (k === UC.key) return; UC.key = k; UC.on = true;
      try { applyPhase(p); } finally { UC.on = false; }
      lineQ.length = 0; speakReset(); dropTodo(); if (kit) { kit.setPhase(p); if (kit.pulse) kit.pulse(null); }
    }
    function applyPhase(saved) {
"""
FRAME="""      if (st !== 'play') { if (!pausedAt) pausedAt = now; lastWall = 0; return; }
"""
def frame(d,after): 
    d=rep(d,FRAME,"      if (st === 'chapter' && !booted) underCard();             // (a Continue: beside applyPhase)\n"+FRAME)
    return rep(d,"      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); }\n","      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); "+after+"UC.key = ''; }\n")
HAND=", with a bare hand of his in the corner"; ARMS="      flNoArms('play');\n"; HELD="if (UC.key) for (const H of FL.held.values()) H.k = 1; "      # (what he carries is in his hand already: it does not rise a second time)
APPLY="    function applyPhase(saved) {\n"
OUT0="      } else if (st === 'cine') WORLD.trainsAt(WORLD.trainFilmT());\n"
OUT1="""      else if (st === 'chapter' && UC.key) {                   // (under Continue's card: the trains, the cars and the people outside stand there too, and move on as it goes)
        const e = document.getElementById('chapter'), goes = !!e && !e.classList.contains('in');
        if (goes) mrt52.t += Math.min(0.1, wdt || 0);
        if (goes || !WORLD.extrasT || WORLD.extrasT() == null) { WORLD.trainFilm(null); WORLD.trainsAt(mrt52.t); if (WORLD.extrasAt) WORLD.extrasAt(mrt52.t); }
      }
"""
def TRAINS(c):      # (the night's trains are decoded with `close` and `safe`; continued into a later phase, the first of them went by without a sound)
    c=rep(c,"      tug: ['u52creak', 'u52yank',","      tug: ['u52mrtin', 'u52mrtout', 'u52creak', 'u52yank',"); c=rep(c,"      sit: ['u52tap', 'u52glass',","      sit: ['u52mrtin', 'u52mrtout', 'u52tap', 'u52glass',")
    return rep(c,"      ask: ['u52moto', 'u52bus',","      ask: ['u52mrtin', 'u52mrtout', 'u52moto', 'u52bus',")
def e4c5(F):
    c=F['c_story.js']; c=rep(c,APPLY,WHY%('','')); c=rep(c,"      if (!kit || play.busy) return;\n      let o = null, wp = null;\n","      if (!kit || play.busy || UC.on) return;\n      let o = null, wp = null;\n")
    # the fight's court and its mode stand under the card; its brief and the surge taken up again wait for play
    c=rep(c,"      if (resume && fightResume5()) return;\n","      if (UC.on) { fightUnder5(resume); return; }              // (under Continue's card: the court stands, the brief waits for play)\n      if (resume && fightResume5()) return;\n")
    g=F['c_fightstage.js']; a="    /* START: the lesson's Prai rises in the middle of the court; the other eight sink back into the paving to wait their turn */\n"
    F['c_fightstage.js']=rep(g,a,"""    /* (25 Dec 2026, H-OWED) UNDER CONTINUE'S CARD the court as the fight's own frame has it, and not as the film leaves it: the glow behind Grandmaster Pho at a third, the picture's own light on; and with the surge reached (`gone`) none of the nine stands there any more */
    function fightUnder5(gone) {
      TRANCE5.gold(0.35); FSG.visible = true;
      if (gone) PRAI5.list.forEach((P, i) => { const V = fsVis[i]; if (V) { V.y = FS_SUNK; V.a = 0; } P.hidden = true; PRAI5.alpha(P, 0); if (P.group) P.group.visible = false; });
    }
"""+a)
    c=rep(c,"      if (kit.pose) kit.pose('lying', { y: SIT5.y, yaw: STATION.table.at.ry, span: SIT5.span, pitchLo: SIT5.lo, pitchHi: SIT5.hi, secs: 0.05 });\n      if (kit.root) kit.root(true);\n","      if (kit.pose) kit.pose('lying', { y: SIT5.y, yaw: STATION.table.at.ry, span: SIT5.span, pitchLo: SIT5.lo, pitchHi: SIT5.hi, secs: 0.05 });\n      if (UC.on) yaw.position.y = SIT5.y;                      // (under Continue's card nothing is eased: he sits there already)\n      if (kit.root) kit.root(true);\n")
    F['c_story.js']=c; F['d_play.js']=frame(F['d_play.js'],'')
    F['src/main.js']=rep(F['src/main.js'],"  if (state !== 'play' || cine || fainting) return false;\n  const seen = new Set(['switch', 'target']), bodies = [];\n","  /* (25 Dec 2026: and under Continue's card while it is black, so that it goes over the picture the mode is played in: the lens on its boom, never a first person's that is then thrown there) */\n  if ((state !== 'play' && !(state === 'chapter' && ui.chapter.classList.contains('in'))) || cine || fainting) return false;\n  const seen = new Set(['switch', 'target']), bodies = [];\n")
def e5c1(F):
    c=F['c_play.js']; c=rep(c,APPLY,WHY%('',''))
    c=rep(c,"      if (!kit || play.busy) return;                           // a line is handing off: the order waits for it\n      let o = null, wp = null, urge = false;\n","      if (!kit || play.busy || UC.on) return;                  // a line is handing off: the order waits for it\n      let o = null, wp = null, urge = false;\n")
    c=rep(c,"      holdBowl(false); holdPhone(false); flReset(); unseat();\n","      if (booted && UC.key) unseat(); else { holdBowl(false); holdPhone(false); flReset(); unseat(); }      // (laid under Continue's card already: what floats before him stays)\n")
    c=rep(c,"      if (kit.lens) kit.lens(isNarrow() ? 50 : 44, { secs: 0.6 });\n      if (kit.vision) { kit.vision(true); kit.vision({ lock: true, why: W.visionHeld }); }\n","      if (kit.lens) kit.lens(isNarrow() ? 50 : 44, { secs: 0.6 });\n      if (kit.lens && UC.key) kit.lens(isNarrow() ? 50 : 44, { secs: 0 });      // (laid under Continue's card: the lens is there already)\n      if (kit.vision) { kit.vision(true); kit.vision({ lock: true, why: W.visionHeld }); }\n")
    c=rep(c,"      holdBowl(true);\n      if (kit.lens)","      holdBowl(true); if (brk.held && things.holyBowl) things.holyBowl.visible = false;      // (taken up already, under Continue's card: it stands on the cloth no more)\n      if (kit.lens)")
    F['c_play.js']=c; F['d_play.js']=frame(F['d_play.js'],'')
def e5c2(F):
    c=F['c_play.js']; c=rep(c,APPLY,WHY%(HAND,ARMS)); c=rep(c,"      if (!kit || play.busy) return;                           // a line is handing off: the order waits for it\n      let o = null, wp = null;\n","      if (!kit || play.busy || UC.on) return;                  // a line is handing off: the order waits for it\n      let o = null, wp = null;\n"); c=rep(c,OUT0,OUT0+OUT1); c=TRAINS(c)
    F['c_play.js']=c; F['d_play.js']=frame(F['d_play.js'],HELD)
def e5c3(F):
    c=F['c_play.js']; c=rep(c,APPLY,WHY%(HAND,ARMS)); c=rep(c,"    function objectiveFor(opts) {\n      if (!kit || play.busy) return;\n","    function objectiveFor(opts) {\n      if (!kit || play.busy || UC.on) return;\n")
    c=rep(c,"yaw.position.set(A.x, EYE, A.z); yaw.rotation.y = A.ry; pitch.rotation.x = -0.02;\n      const run = play.run;\n","yaw.position.set(A.x, EYE, A.z); yaw.rotation.y = A.ry; pitch.rotation.x = -0.02;\n      if (UC.on) return;                                       // (under Continue's card: its brief waits for play)\n      const run = play.run;\n")
    F['c_play.js']=c; F['d_play.js']=frame(F['d_play.js'],HELD)
def e5c4(F):
    c=F['c_play.js']; c=rep(c,APPLY,WHY%(HAND,ARMS)); c=rep(c,"      if (kit) { kit.objective(W.objBack); kit.waypoint(SPOT.village); }\n","      if (kit && !UC.on) { kit.objective(W.objBack); kit.waypoint(SPOT.village); }\n")
    c=rep(c,"      try { applyPhase(p); } finally { UC.on = false; }\n","      try { applyPhase(/^fence/.test(p || '') ? 'back' : p); } finally { UC.on = false; }      // (the stair's foot is played for one frame: the way back's game begins there)\n")
    c=rep(c,"      lineQ.length = 0; speakReset(); dropTodo(); if (kit) { kit.setPhase(p); if (kit.pulse) kit.pulse(null); }\n    }\n","""      lineQ.length = 0; speakReset(); dropTodo(); if (kit) { kit.setPhase(p); if (kit.pulse) kit.pulse(null); }
      underRails();
    }
    /* (the way back taken up at a later stretch: its rails open on play's first frame, a hundred metres up the road for the last of them. The lens stands where they begin under the card too, with their own width of view; what it was before is given back to the rails as they open) */
    function underRails() {
      if (phase !== 'back' || !RG.on || !RG.stg) return;
      const q = rgPose(0, 0); yaw.position.set(q.x, q.y, q.z); yaw.rotation.y = q.yaw; pitch.rotation.x = q.pitch; camera.rotation.z = q.roll;
      if (!UC.fov) UC.fov = camera.fov;
      if (camera.fov !== q.fov) { camera.fov = q.fov; camera.updateProjectionMatrix(); }
    }
    function underRailsOff() { if (!UC.fov) return; camera.rotation.z = 0; camera.fov = UC.fov; camera.updateProjectionMatrix(); UC.fov = 0; }
""")
    c=rep(c,"HOLD54.live && phase === 'turn' && HOLD_ST.has(st))","HOLD54.live && phase === 'turn' && (HOLD_ST.has(st) || (st === 'chapter' && UC.key)))")
    F['c_play.js']=c; F['d_play.js']=rep(frame(F['d_play.js'],"if (UC.key) { for (const H of FL.held.values()) H.k = 1; underRails(); UC.fov = 0; } "),"booted = true; applyPhase(","booted = true; underRailsOff(); applyPhase(")
ALL={'e4c5':('v28.0',['c_fightstage.js','c_story.js','d_play.js','src/main.js'],e4c5),'e5c1':('v29.0',['c_play.js','d_play.js'],e5c1),'e5c2':('v30.0',['c_play.js','d_play.js'],e5c2),'e5c3':('v31.0',['c_play.js','d_play.js'],e5c3),'e5c4':('v32.0',['c_play.js','d_play.js'],e5c4)}
for key in (sys.argv[1:] or ALL):
    v,files,f=ALL[key]; A={n:show(n if '/' in n else f'masters/{v}/parts/{n}') for n in files}; B=dict(A); f(B); out=''
    for n in files:
        p=n if '/' in n else f'masters/{v}/parts/{n}'; assert A[n]!=B[n],n; out+=f'diff --git a/{p} b/{p}\n'+''.join(difflib.unified_diff(A[n].splitlines(True),B[n].splitlines(True),'a/'+p,'b/'+p))
    q=f'{W}/continue-{key}.diff'; open(q,'w').write(out); print(key,len(out),'bytes',hashlib.sha1(out.encode()).hexdigest()[:12], subprocess.run(['git','-C',R,'apply','--check',q],capture_output=True,text=True).stderr.strip() or 'applies')
