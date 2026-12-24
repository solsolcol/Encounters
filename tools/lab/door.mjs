/* door.mjs · A DOOR INTO A CHAPTER'S OWN CLOSURE, for a check or a lab: openDoor(source) gives the chapter back with window.__labEval (code evaluated inside its scope) and F1.curFilm (the film being played), or throws.
   A chapter whose people play by the engine's cast module (src/faces/cast.mjs) keeps a named mark at its end, and its curFilm by itself; one built before that (up to build 173) is opened where its films were wrapped */
const NEW = '/* FILMS-DOOR */', OLD = "FILMSAPI.end = wrap(FILMSAPI.end, 'end'); }", FRAME = 'X.frame = (t) => { const r = f0.call(X, t);', EVAL = '\n    window.__labEval = (src) => eval(src);\n';
export function openDoor(s, more = '') {
  if (s.includes('window.__labEval')) return s; const one = (a) => s.split(a).length === 2;
  if (one(NEW)) return s.replace(NEW, () => NEW + EVAL + more); if (!one(OLD)) throw new Error('the door has no place in this chapter'); if (one(FRAME)) s = s.replace(FRAME, () => 'F1.curFilm = X; ' + FRAME); return s.replace(OLD, () => OLD + EVAL + more);
}
