def edit(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:120]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
edit('src/main.js',[
 ("  startDecision,                   // a hoisted declaration, so naming it here is safe\n",
  """  /* v35.0 (Chad's R291, 28 Dec 2026) A FILM SHOT AGAIN, EVERY SHOT OF IT DRAWN ONCE UNDER THE CURTAIN (seam 107, a stage's `preroll`): `yield* ctx.rollShots('intro', film, end)`, `film` the chapter's own film as it works out its frames ({ begin, frame(t), end }). Each shot of `filmLife.<name>.shots` is staged by the
     film at that shot's first moment and drawn through that shot's own lens, with the film's look and its focus, then everything it has staged once into one pixel. A film that declares none has nothing drawn; and whatever it turned is put back */
  rollShots: function* (name, film, end) {
    const L = CH.filmLife && LIFE.list(CH.filmLife, name); if (!L || !L.length || !film) return;
    const at = yaw.position.clone(), own = camera.position.clone(), was = [yaw.rotation.y, pitch.rotation.x, camera.rotation.z, camera.fov], F = { name, t: 0, dark: true };
    try {
      if (film.begin) film.begin(null, null); LIFE.begin(name, LIFE.declOf(CH.filmLife, name)); lifeFilm = F; gradeSync();
      for (const q of L) { const c = { t: q.t0 + 0.04, dur: end, event: false, now: q.t0, black: true }; F.t = c.t; film.frame(c.t); gradeSync(); LIFE.lay(c); yield; LIFE.lay(c); yield 'all'; LIFE.off(); }
    } finally {
      LIFE.forget(); lifeFilm = null; gradeSync(); if (grade.film === 2) { grade.to = null; gradeSync(); } kitFocus(null, { secs: 0 });
      try { if (film.end) film.end(); } catch (err) { console.warn('rollShots: ' + name + ' could not be put back', err); }
      yaw.position.copy(at); camera.position.copy(own); yaw.rotation.y = was[0]; pitch.rotation.x = was[1]; camera.rotation.z = was[2]; if (camera.fov !== was[3]) { camera.fov = was[3]; camera.updateProjectionMatrix(); }
    }
  },
  startDecision,                   // a hoisted declaration, so naming it here is safe
"""),
])
edit('masters/v32.0/parts/d_play.js',[
 ("      ready: () => worldReady() && filmsKept(),       // (v35.0: and the endings' ways worked out: c_yfilm.js filmsKept)\n",
  """      ready: () => worldReady() && filmsKept(),       // (v35.0: and the endings' ways worked out: c_yfilm.js filmsKept)
      /* (Chad's R291, 28 Dec 2026) THE OPENING IS MANY PICTURES NOW, each from a lens the phone has never drawn from, and each a cut, where a pause would show: every one of them drawn once under the curtain, while the loading word is up (the engine's hundred-and-seventh seam and its ctx.rollShots). Once, and only before the film itself */
      preroll: (() => { let done = false; return function* (info) { if (done || !info || !info.intro || !worldReady() || !FILMSAPI || !FILMSAPI.open) return; done = true; yield* ctx.rollShots('intro', FILMSAPI.open(OP54), OP54.end); }; })(),
"""),
])
