# lay.py · what a judge saw in both versions, mended: ch5 ending B's release and shake, e2c1's sleeper, e2c3's friend. Run in the private copy (cwd). Unique strings only
import sys
def ed(p, pairs):
    p='masters/up/'+p; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1, (p, s.count(a), a[:70]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
# ---- ch5, ending B
ed('ch5/parts/endings.js', [
("""    tr(7.0, 15.5, (k, t2) => {
      camera.rotation.z = (Math.sin(t2 * 8.5) * 0.022 + Math.sin(t2 * 23.0) * 0.006) * k;
    }, rawK);
""","""    /* (v35.0) as strong as before and as quick, and never twice the same: it went from side to side like a clock, once every three quarters of a second */
    const shake = (t) => Math.sin(t * 8.5 + 1.5 * Math.sin(t * 1.7) + 0.9 * Math.sin(t * 3.3 + 1.1)) * (0.021 + 0.008 * Math.sin(t * 2.3 + 0.6)) + Math.sin(t * 23.0 + 2.0 * Math.sin(t * 2.9)) * 0.006;
    tr(7.0, 15.5, (k, t2) => { camera.rotation.z = shake(t2) * k; }, rawK);
"""),
("""    step(19.5, () => {
      duck('v5room', 1); duck('clock', 1);
      stage.setFogDensity(0.008);
      stage.duskFill.intensity = 0.15;
      stage.altLight.intensity = 0.9;
      camera.rotation.z = 0;
    });
""","""    /* (v35.0) a TRACK, half a second long: as a step it let go for one frame (the window flashed) and the drain and the shake above, which a film applies again on
       every frame, wrote themselves back on the next, so the bright, still, unchanged room never came, nor its clock */
    tr(19.5, 20.0, (k, t2) => {
      duck('v5room', 0.05 + 0.95 * k); duck('clock', k);
      stage.setFogDensity(0.05 - 0.042 * k);
      stage.duskFill.intensity = 0.04 + 0.11 * k;
      stage.altLight.intensity = 0.15 + 0.75 * k;
      camera.rotation.z = shake(t2) * (1 - k);
    }, smoothK);
""")])
# ---- e2c1, ending C: the sleeper stirs into the groan
ed('e2c1/parts/play_frame.js', [
("""    function sleepTake(rig, name, rate) {
""","""    function sleepTake(rig, name, rate, ease) {      // (v35.0) `ease`: seconds he takes to stir into it, on a man the film is looking at
"""),
("""      for (const k in rig.acts) if (rig.acts[k] !== nx) rig.acts[k].stop();
      nx.reset();
      nx.setEffectiveTimeScale(rate || rig.rate || 0.85);
      nx.play();
""","""      const was = ease ? Object.values(rig.acts).find(a => a !== nx && a.isRunning()) : null;
      for (const k in rig.acts) if (rig.acts[k] !== nx && rig.acts[k] !== was) rig.acts[k].stop();
      nx.reset();
      nx.setEffectiveTimeScale(rate || rig.rate || 0.85);
      nx.play();
      if (was) nx.crossFadeFrom(was, ease, false);
""")])
ed('e2c1/parts/endings.js', [
("""       speaking." The take changes on the same frame the line does — a hard
       cut, because a sleeping man shifting has no blend to make — so the
       groan is his ANSWER rather than a thing he was doing anyway.
""","""       speaking." The take changes on the same frame the line does, so the
       groan is his ANSWER rather than a thing he was doing anyway. (v35.0)
       He stirs into it, nine tenths of a second: as a hard cut his arm was
       somewhere else in one picture, with the lens on him.
"""),
("""stage.sleepTake(nb.rig, stage.NB_WAKE, 0.85); });""","""stage.sleepTake(nb.rig, stage.NB_WAKE, 0.85, 0.9); });""")])
# ---- e2c3, ending C: the friend turns to the one who whispers, looks at the leg, and faces the front again when he says so
ed('e2c3/parts/cast.js', [
("""    const kneelLook = { x: 0, y: 0, w: 0, want: 0, saved: new THREE.Quaternion(), hasSaved: false };
""","""    const kneelLook = { x: 0, y: 0, w: 0, want: 0, saved: new THREE.Quaternion(), hasSaved: false };
    const buddyLook = { x: 0, y: 0, w: 0, low: 0, saved: new THREE.Quaternion(), hasSaved: false };      // (v35.0) his head in ending C, set by the film: `w` how much of it, `low` how far under the eyes he looks, in metres (the leg)
    function buddyHome() { buddyLook.w = buddyLook.low = buddyLook.x = buddyLook.y = 0; headUndo(buddy, buddyLook); buddyLook.hasSaved = false; buddy.group.rotation.y = BUDDY.ry; }
"""),
("""      camera.getWorldPosition(_lookP); head.getWorldPosition(_lookH);
""","""      camera.getWorldPosition(_lookP); head.getWorldPosition(_lookH); _lookP.y -= st.low || 0;
""")])
ed('e2c3/parts/play.js', [
("""      headUndo(kneel1, kneelLook);   // v11.4: the clip's head back before the mixer writes (or does not)
""","""      headUndo(kneel1, kneelLook);   // v11.4: the clip's head back before the mixer writes (or does not)
      headUndo(buddy, buddyLook);
"""),
("""headLook(kneel1, kneelLook, dt); else kneelLook.hasSaved = false;
""","""headLook(kneel1, kneelLook, dt); else kneelLook.hasSaved = false;
      if (buddyLook.w > 0.002) headLook(buddy, buddyLook, dt); else buddyLook.hasSaved = false;
"""),
("""      talkReset(); if (buddy.acts) buddy.play('Idle_3', 1, 0);   // v11.4: a scene's talking take ends with the scene
""","""      talkReset(); if (buddy.acts) buddy.play('Idle_3', 1, 0);   // v11.4: a scene's talking take ends with the scene
      buddyHome();
"""),
("""      talkReset(); kneelSaid = false; kneelLook.want = 0; kneelLook.w = 0; kneelLook.x = 0; kneelLook.y = 0;
""","""      talkReset(); kneelSaid = false; kneelLook.want = 0; kneelLook.w = 0; kneelLook.x = 0; kneelLook.y = 0;
      buddyHome();
"""),
("""      cmd, buddy, kneel1, kneel2, lie, runner, cmdFilm, file, riders, ghostAlpha, patch,
""","""      cmd, buddy, buddyLook, kneel1, kneel2, lie, runner, cmdFilm, file, riders, ghostAlpha, patch,
""")])
ed('e2c3/parts/endings.js', [
("""    const { step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK, stage, handsRoot, kit } = api;
    const P0 = P(s), BD = stage.BUDDY;
    const Y_B = faceFrom(P0.x, P0.z, BD.x, BD.z);
""","""    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK, stage, handsRoot, kit } = api;
    const P0 = P(s), BD = stage.BUDDY;
    const Y_B = faceFrom(P0.x, P0.z, BD.x, BD.z);
"""),
("""    sfx(1.4, 'n3C1');                            // "Eh. You feel that?"
""","""    /* (v35.0) HE TURNS TO THE ONE WHO WHISPERS, as a man does, and it was his ear that answered: his head first, then the rest of him, most of the way round; when the
       leg is spoken of he looks down at it, so his "Nothing there" has something to say it of; and at "Face the front. I face mine" he does. */
    const BY = BD.ry, IN = Math.atan2(Math.sin(Y_B - BY), Math.cos(Y_B - BY)) * 0.8, look = stage.buddyLook;
    tr(2.4, 3.6, k => { look.w = k; }, smoothK);
    tr(2.7, 4.3, k => { stage.buddy.group.rotation.y = BY + IN * k; }, smoothK);
    tr(7.3, 8.2, k => { look.low = 1.35 * k; }, smoothK);
    tr(10.4, 11.4, k => { look.low = 1.35 * (1 - k); }, smoothK);
    tr(15.4, 16.5, k => { look.w = 1 - k; }, smoothK);
    tr(15.6, 17.4, k => { stage.buddy.group.rotation.y = BY + IN * (1 - k); }, smoothK);
    sfx(1.4, 'n3C1');                            // "Eh. You feel that?"
""")])
# ---- ch3, ending C: the auntie as she stops folding
ed('ch3/parts/endings.js', [
("""    step(23.3, () => { stage.auntie.rotation.y = TO_AUNT + 0.62; });
""","""    /* (v35.0) a TRACK, and a little of it: as a step it threw her round for one picture (thirty-five degrees), and her turn to him above, which a film lays
       again on every picture, had her back on the next. She stirs, and stays with him: it is him she warns */
    tr(23.3, 24.3, k => { stage.auntie.rotation.y = TO_AUNT + 0.2 * k; }, smoothK);
""")])
print('laid')
