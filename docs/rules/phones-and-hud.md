# PHONES, BROWSERS, THE HUD

(Moved here from CLAUDE.md on 1 Jan 2027, word for word, at his word: "You got so many rules now that everything is over convoluted and way too big for your context". The short form of what matters most is CLAUDE.md.)

- Objectives complete by a press (tap, click or E), never an auto timer for looking. (v21.9)
- The order's mark stands on what the order is about (while "Something tall is standing by the door." had no mark, the
  one mark left, the light switch's across the door, read as the order's, pointing the wrong way). (v25.5)
- The next place to go is always marked and visible once it is the goal; from episode 2 the objective line names it,
  with a waypoint where the premise lives. (v14.8)
- Nothing is offered while a line it hands off to is playing; the next objective appears only after that line and all
  before it. (v21.21)
- A fault in one browser or device is fixed in the game, never left to a player's setting ("It is not like i can control
  my players settings"); a player-side setting is named only as his stopgap (Samsung Internet's forced dark,
  docs/OPEN-ITEMS.md C14). (v26.18) A fix for one browser runs in that browser ALONE, every other browser bit for bit as
  before and proved so ("find a way to fix it for Samsung browser without affecting any other browsers in any way", R66 of
  docs/V30.0-E5C2-PLAN.md: main.js `SAMSUNG`); his fallback if a fault cannot be fixed: the browser's players asked to use
  Chrome. (v30.0)
- Every phone, in every browser, held to one standard ("I want you to also think of more ways to force all phones to have
  a consistent high res high quality experience, i see other phones using other browsers may have a very varied
  difference in experience, especially samsung browser"; of the options he picked "Full sharpness", "Smooth edges" and
  "Lock text size"): every chapter draws two pixels a point on a phone (main.js `PHONE_RATIO`; a chapter may ask more,
  `render.phoneRatio`), antialiasing on, the page's text measured at boot and divided out where a browser enlarges it
  (`textZoom`, `text-size-adjust`). The renderer asks for the high-performance chip, which a phone ignores: no page can
  switch off a phone's battery saver, and he was told so. (v26.1)
- THE HUD IS ONE DYNAMIC LAYOUT, NEVER A FIX AIMED AT ONE PHONE ("the UI endgame is to make all ui elements size and layout and placement completely and
  fully dynamic and responsive to all kinds of scenarios with a powerful collision and clipping logic ... regardless of phones, browsers or dekstop at all possible
  kinds of resolutions and aspect ratio , landscape or portrait ... even in the most extreme edge case"; his fear, "whether doing so will break many things silently until
  i find out by myself"; R81 to R111 of docs/V30.0-E5C2-PLAN.md). THE WHOLE LAW, with what every build of it taught, is docs/HUD-LAYOUT-PLAN.md section 11, READ BEFORE
  the HUD, a window or the stylesheet is touched. Its bones: (1) shell.html is written at full size, never for a phone: one scale worked out from the page as it is
  makes every length (tools/hud/unitize.py, main.js `hudScaleSet`); how much it gives and its floor, a finger's 0.75, are HIS picks. (2) A HUD thing is a ROW of
  `src/hudlayout.json`, placed by one logic that measures what is really drawn; a collision found is mended there, never by a rule about two things. (3) A window is
  fitted to its page by measure, no sentence under 11 px; a short form is taken by measure, never by a page's name. (4) A thing is placed before it is first drawn and
  does not move after. (5) A new thing, state or window goes into the net (tools/hud) the day it is written; a change is proved against a baseline of the build before
  it, case by case, and one unexplained difference refuses it. (6) What is seen in a picture is said the moment it is seen. (v30.0)
- THE THREE STAT BARS ARE COMPACT ON EVERY PHONE ("I think for all phones across all mobile browsers across all mobile OS,
  can all use the compact version of 'sanity, awareness, wisdom' hud layout across both landscape and portrait
  orientation. Rationale is all phones are space constraint.", 9 Dec 2026, R100 of docs/V30.0-E5C2-PLAN.md): one line a
  row (the mark, the name, the bar, the number) on every phone, upright and turned sideways, in every browser, whatever
  the measure says (the registry's `phone`; main.js `hudPhone`: its main pointer a finger, the page's shorter side
  under 600 px; until build 40 the test also asked "no hover", which every Samsung phone answers wrongly: the rule
  below). A tablet and a desktop keep the full rows unless the measure gives them the short form (R99). The
  three bars start and end on one line in a box of any width (`even`, main.js `hudFormEven`: one bar width worked out
  from the fullest row): the first cut pushed the AWARENESS row out to the right on every phone width but his own
  page's, seen in its own pictures before it went anywhere. (v30.0, R100) The names and numbers carry a close dark
  edge with a soft fall-off, so they read over a bright ceiling (his tap "Only the dark edge", 9 Dec 2026, R101, of
  three looks put to him); the heartbeat line beside SANITY and the party tile's small title stay as they are: closed
  at his word, never asked again. (v30.0, R101)
- A PHONE IS TOLD BY ITS POINTER, NEVER BY WHETHER IT SAYS IT CAN HOVER ("Why does it still look like this on Samsung
  browser", 9 Dec 2026, R102 of docs/V30.0-E5C2-PLAN.md, with a screenshot of his Samsung phone still drawing the tall
  stat rows and the desktop's big subtitle). The game's one phone test was "(hover:none) and (pointer:coarse)"; a
  Samsung touchscreen tells Android it is a touchpad too, so Chromium on EVERY Samsung phone answers "can hover" for a
  finger, and none was given the phone's subtitle (builds 21 to 39) or the compact rows (build 39). The fault was mine,
  and no lab picture could see it: every lab phone answers as an honest one does. So: (1) "a phone or a tablet" is ONE
  answer, main.js `touchFirst()`: its main pointer is a finger (`PHONE_Q`, the same words on shell.html's one phone
  block), with a net under it for a mobile browser wrong about its pointer as well (`touchNetSync`: a touch screen, a
  browser that calls itself mobile, no real mouse); a new phone-only rule asks that answer, never a media query of its
  own about hovering. (2) A FEATURE THAT ASKS THE BROWSER WHAT KIND OF DEVICE IT IS gets a probe that gives the page the
  answers a real device gives (tools/hud/phonetest.mjs: Blink's own settings, no faked matchMedia), the day it is
  written; it is the HUD harness's fifth check. (3) A REPRODUCTION IS ONE ONLY WHEN IT MATCHES HIS PICTURE IN
  EVERYTHING: my first had key labels and a volume slider his screenshot has not (a desktop wearing a Samsung name),
  and what his picture lacked was itself the evidence of what his phone answers. (4) What only his device can say (a
  real Samsung Internet, a real Safari) is asked of him in one line, with `?diag`, whose "Phone test" row says what the
  browser answers and what the game made of it. (v30.0, R102) SINCE BUILD 41 (R103 to R109, the rule below): the pointer is
  the first of several signs, never the only one; and the mouse's own test (FINE_PTR) is never true on a device the game
  treats as a phone.
- EVERY SAMSUNG BROWSER IS A PHONE, AND NONE MAY ESCAPE ("To play it safe, as long as it is samsung it should be treated
  a s a phone. No one is going to play this on a tv, and dex is a useless trash"; "You should be much more aggressive in
  covering samsung browsers in all possible scenarios that will escape detection"; "No samsung browsers can escape, catch
  them all", 9 Dec 2026, R105 to R107 of docs/V30.0-E5C2-PLAN.md; R103 before them: "Why didn't your browser detection use
  user agent, or some other way more reliable techniques?", and R104, his link to Samsung's own page on its browser's
  name). (1) A Samsung browser, or any browser on a Samsung device, is a phone to the game whatever it says of its
  pointer, its screen or itself, DeX, Windows and television included: main.js `SAM` and `samsungAny()`, known by ANY of
  four signs (the name's "SamsungBrowser"; a client-hint brand with "Samsung" in it; a Samsung model in the name; the
  model asked of the client hints), at the top of EVERY question the game asks about its device. (2) A DEVICE IS KNOWN
  BY MORE THAN ONE SIGN, each covering where another fails: its pointer first (the device's own answer, right where a
  name is not: an iPad calls itself a Mac, a phone asked for the "desktop site" a desktop); then its name (client
  hints' `mobile`, "Mobile", "Android": a touch screen in a browser that calls itself mobile is a phone whatever it
  says of its pointer); then a real finger on a device with no real mouse (`touchNetWant`). (3) EVERY PLACE THE GAME
  DECIDES "A PHONE OR NOT" IS LISTED FROM THE SOURCE before one more is written, and a new one asks `touchFirst()` or
  `samsungAny()`, never a media query of its own: R106's audit found the one that could still let a phone escape,
  FINE_PTR ("it hovers with a fine pointer"), which would have given a phone the pointer lock that swallows its taps;
  the lock and the mouse's extras (key labels, the volume slider) are never given to a device the game treats as a
  phone (`tryLock`, `finePtrSync`). (4) WHEN HE SENDS A SOURCE IT IS READ AT ONCE, WHOLE: Samsung's page found two
  faults of mine before they went anywhere (the word "SamsungBrowser" counted as "mobile", and it is also Samsung's
  Windows browser's name). WHERE A SOURCE AND HIS RULING DISAGREE (the page says the brand must never mean a phone),
  HIS RULING STANDS and its cost is said to him once (Samsung's browser on a Windows PC or a DeX desk gets the phone's
  subtitle and no key labels; a mouse still looks and clicks). Proved by tools/hud/phonetest.mjs: every form of a
  Samsung with its worst answers, another maker's phone, a phone hiding its name, a touch laptop, a desktop. (v30.0,
  R103 to R107)
- A SPIRIT IS NEVER A CLEAN, EVENLY LIT MODEL, AND A GAME'S OWN HUD IS DESIGNED ("The ghosts dont look ghostly or scary
  enough, and the hud ui looks so bad, cant you polish it to look better? This is the best you can do?", 15 Dec 2026, R41
  of docs/V32.0-E5C4-PLAN.md, of four clean models stood in a night road and of thin plain circles, a flat bar and dots).
  A ghost drawn in play has a look of its own, laid by a shader on its own paint (less of the place's light and none of
  its colour, its own cold light, a light along its edges, its feet coming out of nothing, eyes), each number set from
  pictures at several strengths without a rebuild (tools/probes/e5c4spirit.mjs is the shape) and judged in the game's
  own pictures near, far and at its face, a phone and a desktop. The living beside it are lit by the place they stand
  in: painted light falls on the ground only, so a person lit by the sky's lights alone looks lit by a flash at night
  (the lamps' light is laid on the people too: c_cast.js NIGHT54). A game's own HUD (its marks, gauges, counts and
  buttons) is designed and drawn, first alone on a page (masters/v32.0/hud/), never left as placeholder circles and
  bars; a mark frames its target and is sized as a mark, never as the thing it is on. (v32.0, R41)
- WHAT HE WOULD NOT SEE AT A GLANCE, PLAYING ON HIS PHONE, IS NOT MADE ("I barely see any improvements"; "Why waste time if its just such imperceptible differences? You are wasting the gpu time", 28 Dec 2026, R297 and R298 of docs/V33.0-E5C5-PLAN.md, after a day in which a village was cut three times over while every scene that was live was still shot the old way): a judge with two pictures side by side finds a winner in things nobody sees in play, so a won pair is no reason to make more of the same. Before a piece is begun: would he notice it, playing, untold? If not, it is not begun. What he sees comes first: scenes shot from new places, Master Zavier in them, faces that speak, people who move; AND EACH SCENE GOES LIVE BY ITSELF the moment it clearly beats the live one, never held for its chapter. The rented machine is on only while such a scene is drawn or filmed on it. (v35.0, R297/R298)
