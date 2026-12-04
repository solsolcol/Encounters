    /* ================================================================ THE FILMS' PICTURES (masters/v30.0/parts/c_yfilm.js:
       FILMS', M7; begun by WORDS as the skeleton's: every film a few held shots at its places, TODO-FILM). Each frame of each
       film is a PURE FUNCTION of the film's clock (v6.4): people posed at the moment the clock asks for, every place, light
       and effect a function of it, so a seek, a skip and a slow phone land on one picture. THE CLOCKS are z_tail.js's and
       y_endings.js's (built by tl() from SECS, so a measured take moves everything after it: v5.15).
       THE CAMERA'S GRAMMAR (episode 5 chapter 1's, the plan's 10): every shot is HIS EYES, but for the opening's outside
       and Thailand's (the phone's eye on Grandmaster Pho, framed as a video call frames a face); a shot is a track of keys
       (each key's eye, its aim and its lens for a phone, fp, and a desk, fd), eased between keys; a key marked `cut` is
       jumped to; a key may name what it must HOLD on this screen (chapter 5's solve, R25).
       THE MACHINERY, COPIED from episode 5 chapter 1's films (its F1: the looks by name, the lens, the aim, the hold solved
       for this screen and eased between keys, the tilt, the track with its flowing runs, the head of a person where the
       film stands him, never his living head), by the pinned range below; the one change (assemble.py EDITS): this
       chapter's looks for Grandmaster Pho's look D */
//@@COPY 9353-9512 :: const F1 = { s: null, lit: '', vis: false, shot: '', beds: null, film: '', once: new Set(), hands: false, press: false };

    /* ---------------------------------------------------------------- THE SKELETON'S FILMS (TODO-FILM: every one of these is
       a stand-in, a few held shots at the film's places with the people at their stations; FILMS builds each film the plan's
       5, 8 and 10 describe). A film here is { begin(api, s), frame(t), end() }; its clock is z_tail.js's or y_endings.js's */
    const FP = FILMPLACE;
    const key0 = (t, name, P, o = {}) => Object.assign({ t, name, eye: P.eye, at: P.at, fp: 60, fd: 50, cut: true }, o);
    function stubFilm(name, keys, looks, onFrame) {
      return {
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; },
        frame(t) {
          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;
          f1Look(lk);
          if (onFrame) onFrame(t);
          f1Track(t, keys);
          f1Levels();
        },
        end() { F1.film = ''; }
      };
    }
    /* THE OPENING (the plan's 5, beat 1): the café's last lights from the five-foot way; inside, Darren across the table */
    /* (its marks are its clock's, z_tail.js OP52: the cut inside after his voice over black) */
    const picOpen = stubFilm('open', [key0(0, 'outside', FP.outside), key0(OP52.in, 'inside', FP.inside)], [[0, 'STREET'], [OP52.in, 'CAFE']],
      (t) => { const P = cast.darren; if (!P) return;
        /* (the stand-in stands at the door turning the sign until the cut inside, where Darren sits: hidden) */
        if (t < OP52.in) { put(P, 2.0, 2.5, 0); f1Show(P, true); } else f1Show(P, false); });
    /* THE CALL (beat 4): his eye on the floor by the counter, Darren on the bench; the phone's eye on Grandmaster Pho */
    /* (its marks are its clock's, z_tail.js CL52: the cut to Thailand as Grandmaster Pho answers) */
    const picCall = stubFilm('call', [key0(0, 'floor', FP.floor), key0(CL52.thai, 'thailand', FP.phone, { fp: 46, fd: 40 })], [[0, 'CAFE'], [CL52.thai, 'THAI']],
      () => { f1Show(cast.darren, false); });
    /* THE TEACHING (beat 5): Grandmaster Pho on the call */
    const picTeach = stubFilm('teach', [key0(0, 'thailand', FP.phone, { fp: 46, fd: 40 })], [[0, 'THAI']], () => { f1Show(cast.darren, false); });
    /* THE ENDINGS' PICTURES (the plan's 8): A at the window toward first light, B on the two phones, C the back lane under
       one lamp, D the bus stop then back through the glass */
    const ENDPLACE = { A: [[0, FP.inside, 'CAFE'], [0.6, FP.window, 'FIRST']], B: [[0, FP.inside, 'CAFE']], C: [[0, FP.lane, 'LANE']],
                       D: [[0, FP.bus, 'STREET'], [0.75, FP.glass, 'STREET']] };
    function picEnd(k, len) {
      const E = ENDPLACE[k];
      return stubFilm('end' + k, E.map(([u, P], i) => key0(u * len, k + i, P)), E.map(([u, , lk]) => [u * len, lk]), () => { f1Show(cast.darren, false); });
    }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
    const FILMSAPI = {
      films: { open: picOpen, call: picCall, teach: picTeach },
      end: picEnd,
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels, head: f1Head, show: f1Show, bone: f1Bone, run: f1Run, env: f1Env, tilt: f1Tilt, floatAt: FLOAT52 },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit })
    };
