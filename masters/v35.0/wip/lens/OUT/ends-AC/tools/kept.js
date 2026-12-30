const E = window.__enc, S = E.stage, out = {}, ks = () => (E.lifeKept('intro') || []), n = () => ks().filter(q => q[1]).length + ' of ' + ks().length;
out.before = n(); let i = 0; for (const v of S.preroll({ intro: true })) i++; out.steps = i; out.afterRoll = n(); out.missing = ks().filter(q => !q[1]).map(q => q[0]); out.owed = E.rollOwed(true);
const [film, T] = FILM('open'); for (const t of [2, 9, 14]) { film.frame(t); E.lifeAt('intro', t, T.end); } out.afterFilmBegins = n();
return JSON.stringify(out);
