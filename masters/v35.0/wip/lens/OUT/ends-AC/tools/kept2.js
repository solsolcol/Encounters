/* the same with no place found beforehand: is each kept by the roll? and is every place used the one found? */
const E = window.__enc, S = E.stage, out = {}, ks = () => (E.lifeKept('intro') || []), n = () => ks().filter(q => q[1]).length + ' of ' + ks().length;
const D = E.CH ? E.CH.filmLife : (window.__CHAPTERS__ && (Array.isArray(window.__CHAPTERS__) ? window.__CHAPTERS__.find(c => c.key === 'e5c4') : window.__CHAPTERS__.e5c4) || {}).filmLife; out.hasFound = !!(D && D.found); if (D) delete D.found;
let i = 0; for (const v of S.preroll({ intro: true })) i++; out.steps = i; out.afterRoll = n(); out.missing = ks().filter(q => !q[1]).map(q => +q[0].toFixed(2));
return JSON.stringify(out);
