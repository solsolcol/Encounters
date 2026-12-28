  /* ================================================================ THE OPENING, CUT FROM PERSON TO PERSON (masters/v32.0/parts/z_shots.js; 28 Dec 2026, Chad's R302: "everyone should have been standing up gathered in a loose circle like in the original, but vary the camera angles character to character instead of holding the wide shot throughout").
     THE CIRCLE IS THE ORIGINAL'S, to the centimetre: nine people in their arc, each where he always stood, turning to whom he talks to (c_yfilm.js RING, RING_TO: R112), Master Zavier closing it, where the film's own eyes have always been. Nobody is moved, seated, hidden or lit away for a picture.
     THE CAMERA IS ON WHOEVER SPEAKS, or on whoever is spoken to as it lands. EVERY LENS STANDS ON HIS SIDE of the two who talk: whoever is at the left of the wide is at the left of every close picture, and two who look at each other look opposite ways. The wide opens it; it comes back once, when they all look at him; and at the end his own eyes go from the light to the road, as they always did.
     (`eye`: where the lens stands; `size`: brow to chin, a share of the picture's height, [a phone's, a desktop's]: src/films/shots.mjs) */
  const SHOTS54 = {
    /* (every close picture is held still: the heads move in it, the lens does not go after them) */
    open: (O) => [
      { t: 0, wide: [[0.1, 6.0, 87.6], [1.0, 3.5, 88.7]], at: [[-0.12, 0.9, 96.7], [-0.15, 1.0, 97.6]], fov: [62, 37], to: { eye: [[0.1, 5.0, 88.3], [0.9, 3.0, 89.7]] }, focus: null, why: 'ten people standing in a loose circle after supper, the lit stalls behind them; he is the one with his back to us' },
      { t: O.bn54o1 + 0.45, only: 'desktop', wide: [-0.35, 1.5, 95.85], at: [-2.3, 1.36, 96.92], fov: 30, focus: ['benny', 'rose'], why: 'Uncle Benny, and his wife beside him' },
      { t: O.bn54o1 + 0.45, only: 'phone', face: 'benny', eye: [-0.2, 1.5, 97.3], size: 0.2, to: 'rose', why: 'Uncle Benny, to his wife (his voice first, over the ten of them: by the time we see him he has turned to her)' },
      { t: O.rs54o1 - 0.1, face: 'rose', eye: [[-0.95, 1.5, 96.05], [-0.95, 1.5, 96.3]], size: [0.19, 0.25], to: 'benny', why: 'her answer' },
      { t: O.ly54o1 - 0.1, face: 'lily', eye: [-0.12, 1.5, 98.3], size: [0.22, 0.27], to: 'ryan', why: 'an aunt looks after her nephew' },
      { t: O.ry54o1 - 0.15, face: 'ryan', eye: [-1.12, 1.5, 97.78], size: [0.25, 0.33], to: 'lily', why: 'the boy, polite, somewhere else' },
      { t: O.ly54o2 - 0.1, only: 'desktop', wide: [0.5, 1.52, 95.6], at: [-1.72, 1.4, 98.75], fov: 21, focus: ['lily', 'ryan'], why: 'she presents him: the two of them, to Master Zavier' },
      { t: O.ly54o2 - 0.1, only: 'phone', face: 'lily', eye: [0.3, 1.5, 95.9], size: 0.2, to: 'zavier', why: 'she presents him, to Master Zavier' },
      { t: O.ly54o2 + 2.45, only: 'phone', face: 'ryan', eye: [-0.6, 1.5, 97.2], size: 0.23, to: 'zavier', why: '"Ryan. First time follow us."' },
      { t: O.zv54o2 - 0.15, face: 'zavier', eye: [0.35, 1.5, 96.9], size: [0.24, 0.3], to: 'ryan', why: '"Welcome, Ryan.": the first time we see him' },
      { t: O.js54o1 - 0.2, face: 'jason', eye: [0.55, 1.5, 97.0], size: [0.2, 0.25], to: 'zavier', why: 'Jason does not want to go home' },
      { t: O.ml54o1 - 0.1, only: 'desktop', wide: [0.2, 1.5, 96.9], at: [0.24, 1.4, 99.24], fov: 26, focus: ['meiling', 'jason'], why: 'Mei Ling asks him; the two side by side' },
      { t: O.ml54o1 - 0.1, only: 'phone', face: 'meiling', eye: [-0.3, 1.5, 97.35], size: 0.2, to: 'jason', why: 'Mei Ling asks him' },
      { t: O.js54o2 - 0.1, face: 'jason', eye: [0.95, 1.5, 97.85], size: [0.22, 0.27], to: 'meiling', push: 1.1, why: '"Old Changi Hospital."' },
      { t: O.js54o2 + 1.95, only: 'desktop', wide: [0.5, 1.52, 95.6], at: [-1.72, 1.4, 98.75], fov: 21, focus: ['lily', 'ryan'], why: 'how it lands on an aunt who has brought a boy' },
      { t: O.js54o2 + 1.95, only: 'phone', face: 'lily', eye: [0.3, 1.5, 95.9], size: 0.22, to: 'jason', why: 'how it lands on an aunt who has brought a boy' },
      { t: O.ds54o1 - 0.15, face: 'desmond', eye: [-0.45, 1.5, 97.95], size: [0.22, 0.3], to: 'jason', why: 'the one who was in that hotel' },
      { t: O.js54o3 - 0.1, face: 'jason', eye: [1.0, 1.5, 97.5], size: [0.2, 0.25], to: 'desmond', why: 'he laughs it off' },
      { t: O.ly54o3 - 0.15, face: 'lily', eye: [-0.05, 1.5, 98.1], size: [0.26, 0.33], to: 'jason', why: 'she does not laugh: her rule' },
      { t: O.ly54o3 + 3.95, only: 'desktop', wide: [0.2, 1.5, 96.9], at: [0.24, 1.4, 99.24], fov: 26, focus: ['jason', 'meiling'], why: '"Don\'t anyhow point": the two who are told' },
      { t: O.ly54o3 + 3.95, only: 'phone', face: 'jason', eye: [0.2, 1.5, 96.9], size: 0.2, to: 'lily', why: '"Don\'t anyhow point": to whom it is said' },
      { t: O.ly54o3 + 5.55, face: 'lily', eye: [-0.05, 1.5, 98.1], size: [0.28, 0.36], to: 'jason', why: 'and her last word' },
      { t: O.js54o4 - 0.1, face: 'jason', eye: [[-1.32, 1.5, 97.45], [-1.18, 1.5, 97.92]], size: [0.22, 0.25], to: 'lily', why: '"Auntie, Brother is here what."' },
      { t: O.js54o4 + 1.65, wide: [[0.35, 2.75, 88.8], [0.85, 1.72, 92.4]], at: [[-0.12, 1.15, 97.0], [-0.1, 1.35, 98.4]], fov: [62, 38], focus: null, why: 'all of them turn and look at him: the whole circle' },
      { t: O.zv54o3 - 0.15, face: 'zavier', eye: [0.35, 1.52, 96.3], size: [0.3, 0.42], push: 1.08, why: 'it is his to say: his thought' },
      { t: O.zv54o4 - 0.1, face: 'zavier', eye: [0.6, 1.5, 96.7], size: [0.24, 0.3], to: 'jason', why: '"Okay. Outside only. Public road."' },
      { t: O.zv54o4 + 3.7, only: 'desktop', wide: [0.2, 1.5, 96.9], at: [0.24, 1.4, 99.24], fov: 26, focus: ['jason', 'meiling'], why: '"Nobody goes past any fence.": to whom it is said' },
      { t: O.zv54o4 + 3.7, only: 'phone', face: 'jason', eye: [0.2, 1.5, 96.9], size: 0.2, to: 'zavier', why: '"Nobody goes past any fence.": to whom it is said' },
      { t: O.zv54o4 + 5.75, face: 'zavier', eye: [0.6, 1.5, 96.7], size: [0.26, 0.33], why: '"And all of you walk behind me."' },
      { t: O.ds54o2 - 0.2, face: 'desmond', eye: [1.35, 1.5, 96.35], size: [0.22, 0.28], to: 'zavier', why: 'he gives in' },
      { t: O.turn - 0.15, wide: [[-1.5, 1.56, 96.7], [-1.2, 1.54, 96.7]], at: [[-1.68, 1.45, 99.4], [-1.7, 1.44, 99.4]], fov: [34, 20], focus: 'ryan', why: 'past his aunt\'s shoulder: the boy has not heard a word of it; he looks at the dark' },
      { t: O.ry54o2 - 0.1, face: 'ryan', eye: [-1.12, 1.5, 97.85], size: [0.31, 0.42], push: 1.05, why: '"Nothing, Auntie."' },
      { t: O.road - 0.6, eyes: true, why: 'and Master Zavier\'s own eyes go where the boy looked: from the light to the road' }
    ].map(C => (C.face ? { still: true, ...C } : C))
  };
