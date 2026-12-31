/* door.mjs · A DOOR INTO A CHAPTER'S OWN CLOSURE, for a check or a lab: openDoor(source) gives the chapter back with window.__labEval (code evaluated inside its scope) and F1.curFilm (the film being played), or throws.
   ANY OTHER CHAPTER (v35.0, 24 Dec 2026, R238: the older chapters' turn) is opened at the head of its build(), which every one of the twenty-five has once: what is asked there is asked long after build() has run, and sees everything in it.
   A chapter whose people play by the engine's cast module (src/faces/cast.mjs) keeps a named mark at its end, and its curFilm by itself; one built before that (up to build 173) is opened where its films were wrapped */
/* (31 Dec 2026: a chapter is sent without its comments and its spaces (build.py, R373): the same two places as they stand there: SENT, SENTHEAD) */
const SENT = 'lateWrap(FILMSAPI.films,FILMSAPI)', SENTHEAD = 'function build(ctx){', NEW = '/* FILMS-DOOR */', OLD = "FILMSAPI.end = wrap(FILMSAPI.end, 'end'); }", HEAD = '\n  function build(ctx) {\n', FRAME = 'X.frame = (t) => { const r = f0.call(X, t);', EVAL = '\n    window.__labEval = (src) => eval(src);\n', HOOK = '    if (window.__play) window.__play.hook(ctx);\n';      // (HOOK: where the motion check plays a chapter's films by the game itself, tools/filmcheck/play.js; nothing where nobody laid it)
export function openDoor(s, more = '') {
  if (s.includes('window.__labEval')) return s; const one = (a) => s.split(a).length === 2;
  if (one(SENT)) return s.replace(SENT, () => SENT + ';' + EVAL + more + ';'); if (one(SENTHEAD) && !more) return s.replace(SENTHEAD, () => SENTHEAD + EVAL + HOOK);
  if (one(NEW)) return s.replace(NEW, () => NEW + EVAL + more); if (!one(OLD)) { if (!one(HEAD) || more) throw new Error('the door has no place in this chapter'); return s.replace(HEAD, () => HEAD.slice(0, -1) + EVAL + HOOK); } if (one(FRAME)) s = s.replace(FRAME, () => 'F1.curFilm = X; ' + FRAME); return s.replace(OLD, () => OLD + EVAL + more);
}
