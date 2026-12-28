# people2.py: a look goes from one thing to the next (chapter 1 and chapter 2 of episode 4): (old, new) pairs, laid after people1's
A = "    const turnGlide = (P, dt) => {"
FRAME = ("      frame(key, t, api) {\n", """      /* (v35.0) ON A CUT'S OWN PICTURE THE HEADS ARE LAID BEFORE THE LENS READS THEM: it read them as the picture before had left them, and after every cut to a face
         it stood a degree or two aside for one picture and sprang */
      frame(key, t, api) { films.draw(key, t, api); if (lensFar()) { peopleTick(wallNow(), 0); films.draw(key, t, api); } },
      draw(key, t, api) {
""")
PAIRS2 = [
 (A, """    /* (v35.0) A LOOK GOES FROM ONE THING TO THE NEXT. A film's look was laid whole on the picture it was asked for in (so that a seek lands on it): his head was thrown
       round by 10 to 42 degrees in one picture as he turned to speak to the lens. It is laid whole only where the lens itself has just gone somewhere else (a cut, a seek,
       a film's first picture) or where a film turns the head itself by its own clock (`lookK`); else his head goes there, eased at both ends, over the time its angle wants */
    const LENSW = { p: new THREE.Vector3(1e9, 0, 0), q: new THREE.Quaternion(), cut: true }, _lwp = new THREE.Vector3(), _lwq = new THREE.Quaternion(), _lkd = new THREE.Vector3(), _lka = new THREE.Quaternion(), _lkb = new THREE.Quaternion();
    function lensFar() { camera.getWorldPosition(_lwp); camera.getWorldQuaternion(_lwq); return _lwp.distanceTo(LENSW.p) > 0.35 || (getState() !== 'play' && _lwq.angleTo(LENSW.q) > 0.25); }
    function lensWent() { LENSW.cut = lensFar(); LENSW.p.copy(_lwp); LENSW.q.copy(_lwq); }
    function lookTo(P, x, y, z, dt) {
      _lkd.set(x, y, z); const G = P.lookGo || (P.lookGo = { on: false, u: 0, secs: 1, from: new THREE.Vector3(), to: new THREE.Vector3() });
      if (LENSW.cut || P.lookK != null || !(P.lookW > 0.03)) { G.on = false; G.to.copy(_lkd); P.lookDir.copy(_lkd); return; }
      if (G.to.lengthSq() > 0.5 && G.to.angleTo(_lkd) > Math.max(0.07, 3.2 * dt)) { G.from.copy(P.lookDir); G.on = true; G.u = 0; G.secs = 0.3 + 0.5 * P.lookDir.angleTo(_lkd); }
      G.to.copy(_lkd); if (!G.on) { P.lookDir.copy(_lkd); return; }
      G.u = Math.min(1, G.u + dt / G.secs); _lka.setFromUnitVectors(G.from, _lkd); P.lookDir.copy(G.from).applyQuaternion(_lkb.identity().slerp(_lka, G.u * G.u * (3 - 2 * G.u))); if (G.u >= 1) G.on = false;
    }
""" + A),
 ("P.lookDir.set(Math.sin(yy) * Math.cos(pp), Math.sin(pp), Math.cos(yy) * Math.cos(pp));", "lookTo(P, Math.sin(yy) * Math.cos(pp), Math.sin(pp), Math.cos(yy) * Math.cos(pp), wdt);"),
 ("P.lookW = glideW(P, 'lookW', want, 2.4, wdt);", "{ if (P.lookHold && want > 0 && LENSW.cut) P.lookW = 1; else P.lookW = glideW(P, 'lookW', want, P.lookHold ? 5 : 2.4, wdt); }\n          P.lookHold = false;"),
 ("    function peopleTick(now, wdt) {\n", "    function peopleTick(now, wdt) {\n      lensWent();\n"),
]
