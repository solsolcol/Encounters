#!/usr/bin/env python3
# asks.py [page.html]: his asks of the past three days, each with its state (R102 and R103 of docs/V33.0-E5C5-PLAN.md). His words are read out of the plan itself, never typed again;
# each message is split here into its separate asks. States: live, now (in the build being made), open, you (waits on him), said (a question answered), rule (kept as a standing rule).
# Writes docs/V33.0-E5C5-ASKS.md, and the page he opens on his phone.
import re, sys, json, html
R = '/home/user/Encounters/'
NOW = '173'
A = {
 10: [('The street built in code, no flat picture', 'live', '122 on; its buildings themselves: R156')],
 11: [('The shops\' insides sharp', 'live', 'redrawn at twice the size; too bright on the street, brought down with 168')],
 12: [('The clipping through the whole chapter found and mended', 'live', 'measured film by film; the motion check has guarded it since 155')],
 13: [('What is not done yet', 'said', '')],
 14: [('Her sitting pose replaced by a proper one we already had', 'live', '122'), ('The "side by side" and snoring talk out', 'live', '122'), ('The carpet line out', 'live', '122')],
 15: [('Her sitting and head turn in the taxi', 'live', '122, again in 152')],
 16: [('Reuse old animations instead of buying new ones', 'rule', '')],
 17: [('An animation library, searched first', 'rule', 'kept in the project'), ('Its newest moves added: her natural walk, his walk, the driver\'s sit, each with what it was measured to do', 'live', 'in the library since 23 Dec')],
 18: [],
 19: [('The exercise-like sitting gone', 'live', '122')],
 20: [('The old armchair pose gone', 'live', '122')],
 21: [('Her hands rest on her legs, not in them', 'live', '123')],
 22: [('Her legs out of the chair', 'live', '124')],
 23: [('Her legs out of the chair, from every side', 'live', '124')],
 24: [('Moved back so she neither clips nor floats', 'live', '124')],
 25: [('The empty space in his room built', 'live', '125')],
 26: [('No more walking on the spot', 'live', '125')],
 27: [('"Zavier" in every line, never "Zav"', 'live', '125')],
 28: [('A better mirror game', 'live', '125'), ('No marching band', 'live', '125'), ('The whispered chant under it', 'live', '125'), ('The two spirit languages answering each other', 'live', 'I said this was live since 125: his own voice in it was SILENT for everyone who played from the start (only a Continue heard it). Found by the debug, mended in 170'), ('More exciting and engaging', 'live', 'hits, misses, streaks, shake and sound (153)')],
 29: [('Your pick: answer it beat for beat', 'live', '125')],
 30: [('The dark oval over the nine Prai film', 'live', '127'), ('Other chapters checked for it', 'live', 'none had it')],
 31: [('Spirit Vision music and sounds back in the tree chapter', 'live', '128'), ('Every other chapter checked and completed', 'live', '128'), ('Why it broke again', 'said', '')],
 32: [('A full review against Until Dawn', 'said', '23 upgrades put to you')],
 33: [('The film look, light and shadow in every room, people lit like film', 'live', '129 to 131'), ('The street alive', 'live', '168: cars, signs, people, stalls, a bus, tuk-tuks, sellers, riders and moving motorbikes'), ('The thing in the glass, the climax\'s camera', 'live', '130'), ('The game on the mirror, DON\'T MOVE by the phone, the room reacting, slow quick-moments', 'live', '131'),
      ('The moth, the decision as a scene, the night\'s map', 'live', '131'), ('The main theme, music that follows the danger, sound in the room', 'live', '132'), ('Faces that act', 'live', 'Cheryl and Zavier; the clerk is next (153)'), ('The season\'s close', 'live', '132')],
 34: [('Why the decision was see-through', 'said', '')],
 35: [('Your pick: solid dark behind the words', 'live', '133')],
 36: [('Blur by distance, natural', 'live', '134')],
 37: [('Strictly platonic, every line and picture', 'live', '135'), ('The new scenes and lines read again for it', 'live', 'a full metre between them, no long looks (153)')],
 38: [('Her properly into the lobby chair', 'live', '137')],
 39: [('The window text more formal', 'live', '136; the whole message taken out later')],
 40: [('The long pause in the intro', 'live', '139'), ('The blur toned down in the corridor and lift', 'live', '136')],
 41: [('The talk and narration of a real drama', 'live', '144 lines, written again and recorded (153)')],
 42: [('Until Dawn\'s gameplay studied', 'live', 'done')],
 43: [('They talk a lot more, and like people', 'live', '153')],
 44: [('Camera framing, angles, mood', 'live', 'every film shot again (153)')],
 45: [('Each shot chosen the way a film director would', 'live', '153')],
 46: [('Deliberate framing and zooms', 'live', '153')],
 47: [('Did I put in that effort', 'said', '')],
 48: [('The banging heard', 'live', '136'), ('Where to go is clear', 'live', '136'), ('The objective can be cleared', 'live', '136')],
 49: [('No gaps around the windows', 'live', '137')],
 50: [('The mirror shakes with each bang, with its sound', 'live', '168: live in his room since 136; in the mirror scenes and after "Hello?" with 168')],
 51: [('Framing and panning no longer dry', 'live', '153')],
 52: [('The camera follows her fall in slow motion', 'live', '138, made again in 153'), ('You make the catch', 'live', '138'), ('Scenes that flow into each other', 'live', '153')],
 53: [('Can I make it cinematic', 'said', '')],
 54: [('One connected movie, no jerky cuts or static faces', 'live', '168: live since 153; the last 66 small camera faults are gone in 168')],
 55: [('No made-up background stories', 'live', '138; the new talk checked for it')],
 56: [('Only what happens that night', 'live', '138')],
 57: [('Built with maximum effort', 'live', '153')],
 58: [('Her arms in the fall', 'live', '138')], 59: [('The lumps on her arms', 'live', '138')], 60: [('The same lump, from above', 'live', '138')], 61: [('The same lump, in the old fall', 'live', '138')],
 62: [('Pictures never hold up the work', 'rule', '')], 63: [('Work done in parallel', 'rule', '')],
 64: [('Her arms fixed at once', 'live', '141')],
 65: [('Every message carried to the end', 'live', 'this list (153)')],
 66: [('The stutter in the intro', 'live', '139')],
 67: [('The camera into the title', 'live', '149; the title is on black again since 152, as you asked')],
 68: [('The intro really improved', 'live', 'made again in 151, shot again in 153')],
 69: [('The taxi\'s inside fully built', 'live', '151'), ('What else is not done', 'said', 'this list')],
 70: [('Context window back to 1M', 'live', 'done')],
 71: [('Faces only if done properly', 'live', '151: Cheryl and Zavier'), ('The clerk\'s face', 'live', '154: it talks, blinks and looks up')],
 72: [('Every message really reread', 'live', 'this list (153)')],
 73: [('Zavier shown, the nine Prai model', 'live', '151 in the taxi, every film in 153')],
 74: [('Faces move at a natural, eased speed', 'live', '151')],
 75: [('Necks still in the car', 'live', '152')],
 76: [('Not looking at each other, more pensive', 'live', '152')],
 77: [('The longer pause at "I travelled with a friend"', 'live', '152')],
 78: [('The camera eased when it moves and turns', 'live', '168: live since 152; the last small faults gone in 168'), ('A small camera jump before every cut found and removed', 'live', '154')],
 79: [('"See you tomorrow"', 'live', '152'), ('Her head no longer vibrating', 'live', '152'), ('The breakfast line less cheerful', 'live', '168: said again, tired')],
 80: [('She thanks the clerk', 'live', '152')],
 81: [('Deliberate framing in every shot', 'live', '153')],
 82: [('The street picture out of his room', 'live', '152')],
 83: [('"Checked in safely" taken out', 'live', '152'), ('Every line and screen checked for sense', 'live', 'found one more: her suitcase was by the door when she tripped on it (153)')],
 84: [('The "room 916" label gone', 'live', '152')],
 85: [('Wide shots, close-ups, both of them from a distance', 'live', 'every film (153)')],
 86: [('Real cinematography learned', 'live', 'studied, and used shot by shot (153)')],
 87: [('The pillar through the taxi', 'live', '155: it was a street lamp post on the kerb, not the porch columns; the taxi drives clear of it'), ('The door through her body', 'live', '153'), ('Her body no longer snaps between poses', 'live', '168: the last three snaps gone in 168'), ('The fall slower, at one constant speed', 'live', '153'), ('Her shriek as she falls', 'live', '153'), ('The circle on her arm, not her face', 'live', 'I called this done in 153 and it was not: her arm hung under the picture, the circle in the corner of a phone. Mended in 171'), ('Zoomed out a little', 'live', '171: he stands further back, her face and arm both in the picture'), ('The moment refined further', 'live', 'her heel and the suitcase, the floor\'s view, the thud (153)')],
 88: [('The reflection stays when the mirror drops', 'live', '153')],
 89: [('Slow zooms, like on the mirror as it drops', 'live', '153'), ('Everything reviewed again by me', 'live', '153')],
 90: [('Spam tapping cannot win', 'live', '153'), ('Hits and misses, with timing accuracy', 'live', '153'), ('Seen on screen: PERFECT, GREAT, GOOD, TOO EARLY, MISSED', 'live', '153'), ('Screen shake', 'live', '153'), ('A sound for each hit and miss', 'live', '153')],
 91: [('Her poses eased at the door', 'live', '152')],
 92: [('The title card on black', 'live', '152')],
 93: [('A natural, slower walk', 'live', '168: every walk of hers at 1 metre a second, checked on every build')],
 94: [('The driver\'s shoulders relaxed', 'live', '152')],
 95: [('"It\'s strange.. come and listen for yourself"', 'live', '152')],
 96: [('Longer, real conversations with nothing skipped', 'live', '153')],
 97: [('What they say no longer mechanical', 'live', '153')],
 98: [('Her window line', 'live', '153')],
 99: [('Quick moments answer a hit', 'live', 'I said this was live since 152: its words and burst were never once drawn. Found by the debug, mended in 170'), ('Quick moments answer a miss', 'live', 'the same; the sounds and the shake were there, the picture never was')],
 100: [('His neck straight', 'live', '152')],
 101: [('She turns to what you press, eased', 'live', '152')],
 102: [('Nothing dropped or left half done', 'live', 'this list (153)')],
 103: [('This checklist', 'live', 'done')],
 104: [('Her body bent backwards in two test pictures', 'live', 'fixed, her back measured in every scene (153)')],
 105: [('Motion blur when she falls', 'live', '153')],
 106: [('Work done side by side, never waiting', 'rule', '')],
 107: [('Zavier and the driver shaking in the taxi near the hotel', 'live', '155; it was my own smoothing rule from build 152')],
 108: [('"Sure, see you tomorrow", no goodnight', 'live', '155'), ('She really walks with her suitcase', 'live', '155; the same rule had frozen her legs')],
 109: [('The opening gone through frame by frame, its problems fixed', 'live', '155; the new check finds nothing left in it'), ('The pause and stutter in it', 'you', '157 draws every shot of the opening under the loading screen first; 170 also unpacks its long sounds there, which it had been doing in the middle of the film. I cannot make the pause happen here, so only your phone can say if it is gone')],
 110: [('"We should be asleep" out; every line more formal', 'live', '155'), ('Each booked their own room', 'live', '155'), ('She walks a little behind him', 'live', '155; about two metres')],
 111: [('Both of them shaking as the taxi scene begins', 'live', '155')],
 112: [('A fixed check for jerking on every build before it goes live', 'live', '155; a build that has not passed it cannot be sent'), ('The pillar through the taxi', 'live', '155; it was a street lamp post on the kerb')],
 113: [('Her suitcase built properly, its handle joined to it', 'live', '155')],
 114: [('"It\'s so quiet up here" out', 'live', '155'), ('Every line read again: would a sensible person say it', 'live', '155; one more changed: "Stay where you are"')],
 115: [('More distance between the two of them, everywhere', 'live', '156: a metre and a half apart wherever both walk, in every film; standing and talking, about a metre')],
 116: [('Work side by side, never waiting on one thing', 'rule', '')],
 117: [('Routine work to sub agents; hard work in parallel', 'rule', 'three helpers used for the records and the text sheet')],
 118: [('She clips into her room\'s cupboard as she leaves the room', 'live', '156; the check had it on its list of known faults and I let 155 go live with it')],
 119: [('What else can be done while the checks run', 'said', 'answered at once, and done: the build, the phone pictures, the records and the stutter work all went on beside the check')],
 120: [('The white glitter in Zavier\'s pupils as he says "Sure, see you tomorrow"', 'live', '158: the light first, as you preferred: his face is lit from the camera side in that shot; the spark itself made soft in 159')],
 121: [('The ending credits scene taken out and kept safe', 'live', '158: out of the game; its film, words, music and sounds kept whole in the masters folder, with how to put it back'),
       ('The finale leads straight into season 2', 'live', 'the bridge plays after the season\'s last card, build 172; it ends on the title screen until season 2\'s first chapter is made'),
       ('A bridge into season 2: impressive, exciting, its own effects, sound and music', 'live', 'build 172, since 24 Dec, 13:33 your time'),
       ('Start building season 2', 'you', 'its plan is written; it starts with your answers')],
 122: [('The fourth ending: no fight and no resentment between two friends; neutral', 'live', '159: its seven lines written again as two friends would speak, said again, the ending retimed'), ('Its last card no longer says she went home', 'live', '168')],
 123: [('Zavier\'s eyelashes on the edges of his lids (not above and below them), and softer', 'live', '160: thin soft lashes on the edge of the lid itself, open and shut')],
 124: [('The points of light in Cheryl\'s and Zavier\'s eyes soft, with no distinct edge', 'live', '159: a soft glint in place of the hard white dot, in every shot of both')],
 125: [('Every ask of the past three days finished to the full, nothing dropped', 'live', 'all of it is live with 171; only what waits on you, and the faces, are in the list at the foot of this page'),
       ('Then a comprehensive bug test and debug of the whole chapter, everything found fixed', 'live', 'every line of the finale and of the engine under it read by five readers, each fault proved, mended and read again; then the whole night played by real taps'),
       ('The street built out much further, its horizon full', 'live', '162: the road and railway run on 620 m either way with the city round them and lamps to the far end; crossings, lane arrows, a fence down the middle, bins, hydrants, cabinets. More asked in R137'),
       ('The street from the room windows made real: layers, mist, depth, a sharper picture', 'live', '162: the real street under the window, low roofs, drifting mist, the far city picture twice as sharp and misty at its foot. More asked in R137')],
 126: [('The mirrors show the new street view exactly, as it is changed', 'live', '162: every layer is drawn in the mirrors\' own pass; seen in the glass on both floors')],
 127: [('Every cutscene that shows the street shows the updated one', 'live', '168: all of them draw the one same street')],
 128: [('Closed eyes look crumpled', 'live', '160: the closed lid is painted on the face itself, smooth, in the skin colour, on all three faces'),
       ('The eyelashes still bad', 'live', 'new lashes on the lids\' edges, thinner and softer, open and shut')],
 129: [('"It is getting worse and worse" (read as: the faces and eyes)', 'live', '160: seen full size in the game first: open, half shut and shut, phone and desktop, all three faces')],
 130: [('Eyelids blended into the face, no black outline', 'live', '160: nothing is laid over the eye any more: the lid is painted on the face itself, so it has no outline')],
 131: [('His arrows on my picture of the new lid: the dark edge round it, its two ends', 'live', '160: no edge and no ends: the lid is part of the face skin')],
 132: [('His eye area looks punched (too dark all round the eyes)', 'live', '160: half the dark was in his paint and half in the shape under his brow; both mended in his model (eye band 0.43 of his cheek, was 0.19; hers is 0.53)')],
 133: [('The dark arc standing over her closed lid', 'live', '160: the arc was a small wall of skin under her brow; the closed eye now comes forward onto one smooth surface')],
 134: [('Research how eyelids are done instead of brute forcing', 'live', '160: looked up and written down with sources, real closed eyes studied, the lid made to that; kept as a standing rule')],
 135: [('Search GitHub too', 'live', '160: public projects searched; what fits is in the same note')],
 136: [('Zavier\'s open eyes taller: they look very small now', 'live', '166: 1.8 mm taller (the black line taken off in build 160 had been the eye\'s outline)')],
 137: [('The street improved further', 'live', '168'), ('The view straight down from the windows improved', 'live', '168: real cars on the road, roofs, tanks, washing, plants, the back yard'), ('The buildings no longer basic', 'live', '168: the shophouses, the hotel and the blocks beside them')],
 138: [('Zavier has eyelashes again, soft', 'live', '166: many soft hairs that are seen at a film\'s distance'), ('A very faint thin dark line at the top and bottom of his eyes only', 'live', '166: far less than the old one')],
 139: [('His two eyes the same size', 'live', '166: both built to one measure (same height, same iris, the iris at the same place)')],
 140: [('A little more shading along his upper eyelid\'s edge', 'live', '166: a soft shade on the lid\'s own skin along the top of each eye')],
 141: [('(where: at the top of his eyes)', 'said', 'said with R140')],
 142: [('His eyes do not look right, they look weird (his ring round the whole eye area of the whole face)', 'said', 'what he wants is in R143')],
 143: [('The eyes\' shading a bit more', 'live', '166: then stronger still at his word (R145)'),
       ('His eyes a little wider', 'live', '166: then the widest of three at his pick (R144)')],
 144: [('The widest of the three eye widths shown (C)', 'live', '166: each open eye 3.7 mm wider than build 164\'s, and 0.7 more by the nose (R150)')],
 145: [('And its shading stronger still', 'live', '166: a clear step more than the strongest shown')],
 146: [('(said again: the widest, the strongest shade shown, and more shade on top)', 'said', 'said with R144 and R145')],
 147: [('His eyelashes slightly longer', 'live', '166: each hair a quarter longer'),
       ('His eyelashes along more of the eye, not stopping abruptly', 'live', '166: carried on toward both corners, shorter and finer there'),
       ('All of his eyelashes softer', 'live', '166: each paler to its tip, the line of their roots fainter')],
 148: [('No faint triangle over his shut eye from the shading', 'live', '166: the closed lid made from clean skin (measured: nothing of the shade left when shut); the shade kept on the open eye')],
 149: [('(the triangle is over both shut eyes)', 'said', 'said with R148: the mend is for both')],
 150: [('The eyes\' corners by the nose stretched a little more toward the nose', 'live', '166: 0.7 mm more at each inner corner')],
 151: [('The eye\'s round upper curve more like an almond, eased across the whole eye', 'live', '166: one even curve from corner to corner, at the height it had over the iris')],
 152: [('His eyebrows shaded a little more inward, toward his nose', 'live', '166: each brow\'s end by the nose drawn 2.5 mm further in, from its own paint')],
 153: [('The street no longer empty, on the ground and seen from above', 'live', '168: 37 people, sellers, riders, cars, stalls, signs'), ('The buildings no longer basic', 'live', '168: real fronts, nothing a plain box')],
 154: [('Why the driver clips through his seat', 'said', 'his sitting pose was changed on 22 Dec for his shoulders and he was never fitted to the seat again: his back stood up to 7 cm behind the seat back'), ('The driver no longer through his seat', 'live', 'fitted to his seat again, whole; measured clear at eight moments of the ride; the film check now reads every rider against their seat')],
 155: [('Why the driver is so bent', 'said', 'my own casting code, not his pose: a rule that calms a talking head was laid on his one sitting pose and pulled his chest and head half-way to a man leaning on his chin'), ('His back and neck straighter', 'live', 'he sits upright against the seat, neck straight, head level; that rule is off for him'), ('No clipping from any angle', 'live', 'every point of his skin measured against the seat, wheel, door, console, floor and roof at eight moments: nothing hard is touched; hands flat on his legs, feet on the floor')],
 156: [('The buildings themselves improved, not only things added to the street', 'live', '168: the shophouses, the hotel and the blocks beside them, on the ground and from above')],
 157: [('The new street things preloaded: no sudden stutter, pause or drop in speed', 'live', '168: everything loads under the loading screen; the opening\'s heaviest moment is a third lighter than in 167')],
 158: [('Work faster, more efficient, more in parallel', 'rule', 'bigger steps; the build, the speed measure and the pictures run behind while the next piece is written; routine write-ups go to a helper')],
 159: [('As many agents as possible in parallel, all on Opus 5.6 at max effort, with the full context and every rule', 'rule', 'the open work split into pieces that do not touch one another, each given to a full copy of this session')],
 160: [('Every agent\'s code and work reviewed', 'rule', 'each patch read line by line, its pictures opened full size and taken again on the merged game, its numbers run again; what does not pass goes back')],
 161: [('No name, label or code clashes, like those of the past', 'rule', 'a check of every name in the game stops any build that has one')],
 162: [('Zavier\'s eyes made right from the side as well', 'live', '168: a round eye between two lids, lashes standing forward, as deep as a real one')],
 163: [('The opening\'s title without "Master Z\'s": just "Encounters"', 'live', '168')],
 164: [('The same title on a desktop as well', 'live', '168')],
 165: [('His lashes stay on the lid through the whole blink, as soft as when the eye is open', 'live', '168: one set of lashes riding the lid\'s edge')],
 166: [('Every new face in later chapters gets all of this by itself: one recipe, a check that blocks a bad face, and a written rule', 'live', 'one command makes a new face to your own picks; one check of 37 limits refuses a bad one; proved on Grace, Ryan and the night clerk')],
 167: [('The new eyes, lashes and blinks on in every cutscene and in play, never dropping', 'live', '168: nine drops found by reading the code and closed; every build is now checked for it, frame by frame')],
 168: [('Answer from the code, not from photographs: are the eyes always on', 'said', 'yes, with one gap in wide shots, closed in 168')],
 169: [('Why the eyes and the white glint twitch from side to side', 'said', 'my own code: a random jump of the eyes every second or so, put in to make them look alive'), ('The eyes steady, in every scene and in later chapters', 'live', 'one rule in the one function every face uses: they move once, eased, when the person looks elsewhere, then rest; every build is checked for it')],
 170: [('Does it need its own expression engine, built into the game\'s engine? The best approach? The state of the art? How sure am I?', 'said', 'answered in full on 24 Dec, from the research (the plan is written)'), ('An exhaustive research on how it is really done, before anything is built', 'said', 'done, eight pieces with their sources, then what others use, measured'), ('Every face far more refined, reactive and expressive: brows, muscles, cheeks, lips, eyes, iris', 'live', 'the finale, build 173: Cheryl, Zavier and the clerk'), ('The same across every chapter and episode', 'open', 'the engine is the game’s own now; the other chapters’ people next, one chapter at a time')],
 171: [('Build 171 on the live site', 'live', 'since 24 Dec, 11:32 your time; every file on the site checked the same'), ('A checked build goes live by itself from now on, never asked', 'rule', '')],
 172: [('What else is waiting on you?', 'said', 'answered 24 Dec')],
 173: [('The bridge into season 2: liked', 'live', 'in the game after the season\'s last card, build 172'), ('Each chapter\'s picture in it its most memorable moment', 'live', 'twenty-four taken again; the nine Prai: the fight; the wheelchair one as it was'), ('What is on the phone at its end, plain to anyone', 'live', 'it opens on My mobile number, and he says so')],
 174: [('Not the peak of every chapter by rule', 'live', 'each chapter thought about by itself')],
 175: [('His anger at it', 'said', '')],
 176: [('The most memorable scene, not just the peak', 'live', 'what a player would tell a friend about each chapter')],
 177: [('What is special, memorable, iconic in each chapter', 'live', 'a line a chapter, sent to him; the pictures were taken from it')],
 178: [('Learn the faces from others: a library, or the values developers and animators use', 'live', 'build 173: every feeling as strong as actors were measured to make it, and a real person’s brows, lids and cheeks under every line, from an open library of thirty recorded people')],
 179: [('Master Zavier’s brows never joined: only slightly longer, as he asked', 'now', 'He is right: since build 173 a frown drew the two together until they met, over faint hair that lay between them before. A clear gap of plain skin at rest and in his deepest frown, each brow still the little longer he asked for')],
 180: [('The finale’s faces first, before any other chapter: more polished, more expressive, more nuanced', 'now', 'the other chapters’ faces wait; what the finale’s faces still lack is being listed from the pictures themselves and mended, one thing after another')],
}
LEFT = [('The faces far more expressive, in every chapter', 'live in the finale (build 173), one line sent to you four ways; next, the other chapters, one at a time', 'open'),
        ('Season 2', 'your answers on its first episode', 'you'), ('The opening\'s pause and stutter', 'one more cause found and taken out in 171: your word on your phone', 'you')]
WHEN = {13: '20 Dec', 32: '21 Dec', 69: '22 Dec', 136: '23 Dec', 171: '24 Dec'}
plan = open(R + 'docs/V33.0-E5C5-PLAN.md', encoding='utf-8').read(); W = {}
for l in plan.split('\n'):
    m = re.match(r'\| R(\d+) \| (.*)$', l)
    if m and int(m.group(1)) in A: W[int(m.group(1))] = m.group(2).split(' | ')[0].strip()
assert set(W) == set(A), set(A) ^ set(W)
def words(n):
    s = W[n]; m = re.match(r'^"(.*?)"(?: \((.*)\))?$', s, flags=re.S); q = m.group(1) if m else ''
    if not m:
        if s.startswith('(his tap'): return ('', 'your tap: ' + re.sub(r'^.*?"([^"]+)".*$', r'\1', s))
        if s.startswith('(tap)'): return ('', 'your tap: Solid dark behind words')
        return ('', 'three pictures, no words' if s.startswith('(three') else 'a picture, no words')
    x = m.group(2) or ''; return (q, 'with a picture' if 'picture' in x or 'screenshot' in x or 'copy' in x else '')
S = {'live': 'Live', 'now': 'In build ' + NOW, 'open': 'Not done', 'you': 'Needs you', 'said': 'Answered', 'rule': 'Always'}
rows, day = [], ''
for n in sorted(A):
    day = WHEN.get(n, day); q, x = words(n); rows.append({'n': n, 'd': day, 'q': q.replace(' / ', '\n'), 'x': x, 'a': [{'t': t, 's': s, 'b': b} for t, s, b in A[n]]})
C = {}
for r in rows:
    for a in r['a']: C[a['s']] = C.get(a['s'], 0) + 1
# (what is not done is counted off the one list of it, so the head of the page and the list always agree)
C['open'] = sum(1 for t, b, s in LEFT if s == 'open'); C['you'] = sum(1 for t, b, s in LEFT if s == 'you'); C['now'] = C.get('now', 0) + sum(1 for t, b, s in LEFT if s == 'now')
md = ['# The finale: every ask of the past three days, and where each one stands', '', 'R102 and R103 of docs/V33.0-E5C5-PLAN.md. MADE BY masters/v33.0/asks/asks.py (his words read out of the plan; the states kept there): run it again after a change, never edit this file. Build %s is the one being made.' % NOW, '',
      ' · '.join('%s: %d' % (S[k], C.get(k, 0)) for k in ('live', 'now', 'open', 'you', 'said', 'rule')), '', '| R | His words | The ask | State |', '|---|---|---|---|']
for r in rows:
    q = ('"%s"' % r['q'].replace('\n', ' / ')) if r['q'] else '(%s)' % r['x']
    if not r['a']: md.append('| R%d | %s | no ask in it | |' % (r['n'], q))
    for i, a in enumerate(r['a']): md.append('| %s | %s | %s | %s%s |' % ('R%d' % r['n'] if i == 0 else '', q if i == 0 else '', a['t'], S[a['s']], (' (%s)' % a['b']) if a['b'] else ''))
md += ['', '## Still to do, all together', '', '| What | Note | State |', '|---|---|---|'] + ['| %s | %s | %s |' % (t, b, S[s]) for t, b, s in LEFT] + ['']
open(R + 'docs/V33.0-E5C5-ASKS.md', 'w', encoding='utf-8').write('\n'.join(md))
print(C, sum(len(r['a']) for r in rows), 'asks in', len(rows), 'messages')
if len(sys.argv) > 1:
    T = open(R + 'masters/v33.0/asks/page.html', encoding='utf-8').read()
    j = lambda o: json.dumps(o, ensure_ascii=False).replace('<', '\\u003c')
    open(sys.argv[1], 'w', encoding='utf-8').write(T.replace('/*ROWS*/[]', j(rows)).replace('/*LEFT*/[]', j([{'t': t, 'b': b, 's': s} for t, b, s in LEFT])).replace('/*COUNT*/{}', j(C)).replace('/*NAMES*/{}', j(S)))
