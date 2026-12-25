for (const name of NAMES) { let F, T; try { [F, T] = FILM(name); } catch (e) { continue; } const end = T.end ?? T.stop; for (let i = 0; i / 30 < end - 0.05; i++) { const t = i / 30; F.frame(t); camera.updateMatrixWorld(true); E.peopleLay({ film: true, id: name, t }); take(name, t, Object.fromEntries(WHO.map(n => [n, cast[n]]))); E.peopleOff(); } if (F.end) F.end(); }
return JSON.stringify(out);
