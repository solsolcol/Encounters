/* Episode 3 · Chapter 3 · "The Dance On Buddha Day"
   ---------------------------------------------------------------------------
   THE THIRD CHAPTER OF CASE FILE 3, "How It All Began" — S1·08, "The Journey
   To Seek The Truth". Buddha Day, in Singapore, at an amulet shop he often
   visits. Paying respect to the main Buddha, something comes into his body:
   fully conscious, he cannot stop himself, and what the body performs is a
   traditional dance, "as though dancing for the god to see". People rush in
   and cannot stop him; they give up and let him dance for fifteen minutes;
   afterwards they urge him to see a medium that night. At the medium the same
   presence walks him forward and BOWS him; the medium says, without much
   hesitation, that it is a ghost possessing him — and the nature of it
   changes: something monkey-like comes through and he ROARS at the man.

   THE EPISODE'S AXIS IS CONTROL. Chapter 1 was ASKING, chapter 2 HANDS (the
   player could fight them). This is VOICE: the player cannot stop the body
   at all — only stay aware of what is around him (the STAY PRESENT minigame,
   the case file's own "I was conscious the whole time") — and at the medium
   his legs walk him forward on their own.

   TWO PLACES, one chapter (Chad, 19 Oct 2026: "The player still gets to
   browse the amulet shop in play, get the lp tim amulet. And then the buddha
   day celebration starts, and that's when the trance begins. Then cutscene
   takes over, and the staff and customers urge him to see a medium, and the
   player is then transported to the next playable section with the chinese
   medium scene"):
   - WORLD A, the amulet shop in an old Singapore mall, Buddha Day noon: the
     owner gives him the LP Tim Khun Paen, the celebration's chant, the trance
     beginning in play, and the cutscene taking over (`kit.film`, the
     twenty-sixth seam — a cutscene from PLAY that hands back to PLAY).
   - WORLD B, a shophouse shrine that night, a pocket past the far plane: the
     incense, the wait, two readings given with complete certainty, the walk
     he cannot stop, the bow, "It is a ghost possessing you", the roar.

   The four options are the approved plan's (docs/V16.0-EPISODE3-PLAN.md §3,
   chapter 3): accept it whole (bad), tell him he is wrong (worst), thank him
   and put it out of mind (good), thank him and hold his reading as one view,
   and keep seeking (best — the case file's own lesson). The teaching is
   S1·08's lesson, verbatim.

   docs/V21.0-E3C3-PLAN.md is the build's memory.                           */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    id: 3,
    episode: 3,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Dance On Buddha Day',
    cardLabel: 'Chapter 3',
    cardTitle: 'The Dance On Buddha Day',
    brief: 'Buddha Day, at the amulet shop you often visit in Singapore. Look around, see the owner at his counter, and join his chanting at the altar.',
    prompt: 'The medium has given his reading, and something roared back at him through you. What do you do with what he said?',
    /* v21.30 (Chad: "the taoist medium decision options, i think they are not distinct enough to account for various
       outcomes/learnings etc like in previous chapters"): four different KINDS of answer — hand the question over,
       certainty against certainty, collect a second answer, ask and keep seeking (docs/V21.30-PLAN.md §3) */
    choices: [
      { k: 'A', text: 'Ask him to drive it out, and do everything he says.',
        d: { sanity: -9, awareness: 6, wisdom: -12 }, verdict: 'bad',
        say: 'I handed it all to him... and stopped asking.',
        teach: 'A sincere reading is still one person\'s reading, through his own training. Take the first explanation whole, and the search ends before it begins.' },
      { k: 'B', text: 'Tell him he\'s wrong: it is not a ghost.',
        d: { sanity: -18, awareness: -9, wisdom: -27 }, verdict: 'worst', critical: true,
        say: 'I told him he was wrong. I couldn\'t say what was right.',
        teach: 'Rejecting what you cannot disprove is the same certainty, turned around. Respect the one who tries to help you, even when you see it differently.' },
      { k: 'C', text: 'Thank him, then get a second opinion from the shop owner.',
        d: { sanity: 9, awareness: 12, wisdom: 15 }, verdict: 'good',
        say: 'I asked for a second opinion, and got a second certainty.',
        teach: 'A second view is wiser than swallowing the first. But collecting answers is not the same as understanding.' },
      { k: 'D', text: 'Ask him why it grew angry — then seek the truth for yourself.',
        d: { sanity: 15, awareness: 24, wisdom: 30 }, verdict: 'best',
        say: 'I asked him honestly, and went to find the truth myself.',
        teach: 'Respect the one who reads for you, and hold what he says as one view. The truth is still yours to seek, learn and find.' }
    ],
    /* v21.8 (Chad: "The core lesson text is way too long, and why is that written from a first person perspective?
       None of the previous core lessons were ever written like that. It should be a real core lesson."): the case
       file's own lesson in the second person, a third of the length, no Pali tag — his pick of the three proposed */
    /* (v30.0, R91: the Pali line under the card his pick; AN 3.65 read at its source, docs/V30.0-E5C2-PLAN.md §9.2) */
    core: 'Not every practitioner reads the same experience the same way, and being called a master does not make a reading infallible. Do not simply accept the first explanation you are handed. If you want the truth, seek it, learn it, and find it for yourself.<br><i>Attanāva jāneyyātha — "know it for yourselves": not because the speaker seems able, not because he is your teacher (Kālāma Sutta, AN 3.65).</i>',

    /* units metres, y up. WORLD A, THE SHOP: its inner faces x -4.5…4.5,
       z -7 (the altar's wall) … 0 (the glass front onto the mall); the mall
       corridor past the glass, z 0…5. WORLD B, THE SHRINE: a pocket at
       x -250 (the far plane is 160 m: neither is ever drawn from the other,
       v8.9), its shutter front at z 0, the five-foot way z 0…2.2. */
    spawn:     { x: -0.4, y: 1.62, z: -1.0, rot: 0.1 },    // (0.25 cut the principal Buddha in half at a phone's edge on the first frame of play — GF-4)
    shrine:    { x: -0.9, z: -3.65 },         // the engine's anchor: his mat at the celebration (ghost: null; v21.8: the rows 0.95 m back, MAT)
    ghostHome: { x: -0.9, z: -3.65 },
    bounds:    { minX: -262, maxX: 4.3, minZ: -9.8, maxZ: 2.0 },

    /* NO HAUNTING (the eleventh leak). Nothing comes for him; something comes
       THROUGH him. */
    ghost: null,

    /* NOON, INDOORS. The shop is under a mall's roof; the sky is only ever
       seen through the film's pockets and the shrine's night (kit.daylight). */
    daylight: {
      stops: [[0.00, '#cfe2f2'], [0.10, '#b9d4ec'], [0.30, '#8fb8e0'],
              [0.60, '#6a9ad0'], [1.00, '#4a7cbc']],
      bg: 0xb8cde0,
      fog: [0xd8d2c4, 0.004],
      hemi: [0xfff4e2, 0x6a5a48, 0.95],
      key: [0xfff0dc, 0.85, 2, 8, 4],
      fill: [0xcfe0ff, 0.35],
      stars: 0, moon: 0,
      sun: 0, clouds: 0,
      vmHemi: [0xfff2e0, 0x6a5a48, 0.95],
      vmKey: [0xfff0dc, 0.80]
    },

    /* the stand-in cast (docs/V21.0-E3C3-PLAN.md §3) — each behind its own
       key, so a model of Chad's is a one-line swap */
    assets: ['p55zav', 'p55zavn', 'buddhahd', 'buddhalod', 'timkp', 'timkplod', 'thaikit', 'hanuman', 'medium', 'owner', 'staffman', 'hdb',
             'cg_woman2hd', 'cg_man2hd', 'sitclap', 'sitshout', 'botak',
             'sitman', 'sitwoman', 'sitwomantalk', 'wifewalk',
             /* v21.11: Chad's row of six Taoist deities on the medium's altar (in Guan Gong's place), and the two
                paintings on the shrine's walls (Wikimedia Commons, public domain, the files' own bytes).
                v22.5: the row is his updated one ("These are more accurate") — five images, the same key */
             'taoistrow', 'ptg_zhenwu', 'ptg_jade',
             /* v21.8: the monk who leads the chant (e3c1's, at full detail), Chad's row of altar statues (e3c1's Sak Yant
                room), and his five masters for the wall (the sources' own photographs, unaltered) */
             'ownerhf', 'e3c3faces', 'monkshop', 'altarrow', 'altarrowfar', 'lersimask', 'cars', 'mstr_somdejtoh', 'mstr_achanmun', 'mstr_lpthuad', 'mstr_lptimpray', 'mstr_lptimbench',
             'mstr_lpphiboon',                              // v21.10: LP Phiboon, the sixth on the wall (Chad's photograph, unaltered)
             'traynear', 'trayfar', 'amushelf'],
    items: ['timkp'],

    musicVol: 0,
    /* the mall's murmur through the glass; the radio's Thai music while he
       browses, until the owner turns it off for the monk's chant (v21.2: a
       chant until Chad turned it down — the bed keeps its name, `shopchant`;
       v21.8: on from the start, off for the chant); THE MELODY NOBODY ELSE
       HEARS, from the monk's last word through the trance and into its film;
       the dance's cloth and feet — driven every frame by mixBeds (e3c2's shape) */
    /* (the rites' drum and four more are COPIES under this chapter's own names — ritual3, drum3, drumroll3, gong3,
       candlelit3, incenselit3, matkneel3: a sound two chapters ask for is shared, and asking for ch3's, e3c1's and
       e3c2's by their names put all seven in every player's boot download — EN-2, the v4.2 split) */
    ambience: { beds: [['mallamb', 0.3], ['shopchant', 0], ['e3dance', 0], ['dancemove', 0],
                       ['lorongamb', 0], ['shrineamb', 0], ['e3shrine', 0], ['ritual3', 0],
                       ['galbed', 0],                       // v21.10: under the masters' gallery while it is open
                       ['shopair', 0], ['mallwalla', 0],    // v21.13: the shop's air and fans; the corridor's people
                       ['nightinsects', 0], ['shrinefan', 0],      // v21.13: the lorong's crickets; the shrine's ceiling fan
                       ['busnight', 0, 0]] },               // v21.17: the engine of the bus going by on the lorong — its third value its PAN, moved with it (busTick)
    voiceLine: null,

    words: {
      approach: '',
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to choose what you do',
      interactTouch: 'Tap to choose what you do',
      actLine: 'Press E to choose what you do',
      actLineTouch: 'Tap to choose what you do',
      objBrowse: 'Look around the shop · {n}/6',          // (v21.9: each one pressed is a beat; v22.5: six — the lersi masks and the shelf of Buddhas joined the four)
      objOwner: 'See the owner at his counter',
      objWear: 'Open your bag and wear the LP Tim Khun Paen',
      objJoin: 'Join the chanting at the altar',
      objChant: 'Chant with them',
      /* v21.30 · the chant's captions (Chad: "subtitles and translation at the bottom of the screen, to explain to the
         user how each line is pronounced and what each line means in english ... Use them as is without altering the
         words"): his chanting sheet's own lines, word for word — the Pali as it is said, then what it means — shown at
         the bottom of the screen as the monk chants each one (kit.captions) */
      chant1: 'Imina Sakarena Buddhaṁ Pujaymi',
      chant1en: 'With this offering, I worship the Buddha.',
      chant2: 'Imina Sakarena Dhammaṁ Pujaymi.',
      chant2en: 'With this offering, I worship the Dhamma.',
      chant3: 'Imina Sakarena Saṅghaṁ Pujaymi.',
      chant3en: 'With this offering, I worship the Saṅgha.',
      chant4: 'Arahaṁ sammā-sambuddho bhagavā.',
      chant4en: 'The Blessed One is Worthy & Rightly Self-awakened.',
      chant5: 'Buddhaṁ bhagavantaṁ abhivādemi.',
      chant5en: 'I bow down before the Awakened, Blessed One.',
      objIncense: 'Light incense at the urn',
      objWait: 'Sit and wait for your turn',
      objWatch: 'Wait for your turn',
      hotOwner: 'Talk to the owner',
      hotMat: 'Kneel on the mat',
      hotIncense: 'Take three joss sticks',
      hotStool: 'Sit on the stool',
      evAware: 'Stay present',
      evAwareBrief: 'Something has come into your body, and you cannot stop it. But you are still here. When a light shows on something around you, tap it (or click it) before its ring closes.',
      lookWall: 'The framed amulets',
      lookTim: 'The LP Tim on its stand',          // (v21.8: no glass case — on screen it may say LP; a VOICE says Luang Phu)
      lookAltar: 'The altar',
      lookMasters: 'The old masters',
      lookLersi: 'The lersi masks',                  // v22.5
      lookShelf: 'The shelf of Buddhas',             // v22.5 (Chad's own name for it)
      /* v21.10: THE MASTERS' GALLERY — one page a master, in Chad's order. Researched and sourced:
         docs/research/V21.10-MASTERS.md (what is legend is said to be legend; what is a guess, a guess).
         v21.22: researched again, every sentence checked by a second reader against its sources, and each page
         opens on why he is legendary and closes on what devotees believe — docs/research/V21.21-MASTERS.md */
      galLabel: 'The Old Masters',
      mThuadName: 'Luang Pu Thuad',
      mThuadAka: 'Somdet Chao Phako · “who stepped on the sea and made it fresh”',
      mThuadThai: 'หลวงปู่ทวด',
      mThuadLived: 'By tradition 1582 – 1682 (B.E. 2125 – 2225), about 100 years',
      mThuadEra: 'Ayutthaya — by tradition born under King Maha Thammarachathirat, died under King Narai',
      mThuadTemple: 'Wat Phako (Wat Ratchapraditsathan), Songkhla · Wat Chang Hai, Pattani',
      mThuadKnown1: 'One of Thailand’s most revered monks, honoured across the south, in Malaysia and Singapore',
      mThuadKnown2: 'The legend of the sea made fresh, for the very men who had wronged him',
      mThuadKnown3: 'Amulets bearing his figure, first made at Wat Chang Hai in 1954, worn for protection and comfort',
      mThuadSignificance: 'Luang Pu Thuad is among the most revered monks in Thailand, regarded with Somdej Toh as one of the country’s two great masters. Honoured especially in the south, he is revered too by Chinese Buddhists in Malaysia, Singapore and Indonesia, and pilgrims cross the border to his temples. Great statues of him stand across Thailand, and stupas and temples, some in Malaysia, are said to mark where his body rested on its way back to Wat Chang Hai.',
      mThuadStory1: 'Tradition places his birth in 1582 at Sathing Phra in Songkhla, a son of Hu and Chan, bonded servants of a rich man; he was named Pu. Legend says a king cobra coiled round his cradle and left a shining crystal on his chest; a crystal said to be that one is kept at Wat Phako. A novice at fifteen and a monk at twenty, named Samiramo, he studied the scriptures in Nakhon Si Thammarat and the Abhidhamma in Ayutthaya. “Thuad” is Thai for great-grandparent: he is honoured as a revered ancestor.',
      mThuadStory2: 'Two legends tell of his journey and his learning. Sailing to Ayutthaya, when the ship’s water ran out and its owner blamed him, he lowered his foot into the sea and the water round it turned sweet. At court, envoys from Lanka brought the Abhidhamma as loose golden letters to be set in order; he found seven missing and named them, sang vi dha pu ka ya pa, the syllables that stand for its seven books, and won a royal title, but declined the king’s other rewards. Together they paint a learned monk, unmoved by reward and kind to those who wronged him.',
      mThuadStory3: 'Old royal records kept at Wat Phako tell of a senior monk, believed to be him, who restored the temple with royal support about 1610. By tradition he died in Kedah, now in Malaysia, about 1682, his ashes in a stupa at Pattani’s Wat Chang Hai. Its abbot, Ajahn Tim Dhammadharo (not Luang Phu Tim of Wat Lahanrai), identified the stupa as his and in 1954 made the first amulets of him, to fund a new ordination hall. No likeness from his lifetime is known, and much of his story was first printed in the 1950s.',
      mThuadStory4: 'Popular belief adds more. It is told that he ended a plague in Ayutthaya with blessed water, and that one night he vanished from Wat Phako with a novice, two lights circling the temple, then drifting south. Devotees honour him as a bodhisatta, some as the future Buddha Maitreya, and believe he still comes in dreams and visions; the figure on the first amulets, and their name, are said to have come that way. They believe his image shields its wearer from harm, and tell of guns that would not fire.',
      mTimName: 'Luang Phu Tim Issariko',
      mTimAka: 'Phra Khru Phawanaphirat, “one who delights in meditation” · born Tim Ngamsri',
      mTimThai: 'หลวงปู่ทิม อิสริโก',
      mTimLived: '16 June 1879 – 16 October 1975 (B.E. 2422 – 2518), 96 years',
      mTimEra: 'Rattanakosin — the reigns of King Rama V to King Rama IX',
      mTimTemple: 'Wat Lahanrai (once Wat Rai Wari), Ban Khai, Rayong',
      mTimKnown1: 'Phong Prai Kuman powder, first made around B.E. 2505 or earlier, and the Khun Paen made with it',
      mTimKnown2: 'One meal a day, no meat, few belongings, and meditation every night from midnight until near dawn',
      mTimKnown3: 'Revered across eastern Thailand; with his villagers he built halls, a school and canal bridges',
      mTimSignificance: 'Luang Phu Tim is revered as one of the foremost masters of eastern Thailand. Once, two famous masters sent seekers to him; Luang Pho Ngoen of Wat Don Yai Hom told them, “Go to that monk. His concentration is exceedingly strong.” He initiated only a few disciples, and the Khun Paen made with his powder are known by his name. Wat Lahanrai, which he built up, keeps his relics and a golden image of him twelve metres across the lap, and remembers him every 16 October.',
      mTimStory1: 'Luang Phu Tim was born Tim Ngamsri on 16 June 1879, in the reign of King Chulalongkorn, at Ban Hua Thung Ta But in Tambon Lahan, Rayong, the second of three sons of a farming family. As a young man he hunted to feed his family and served over four years as a conscript in Bangkok. In 1906 he was ordained at Wat Lahanrai as Issariko, and studied the manuals of the old protective arts left there by its founder, Luang Phu Sang Thao — his grandfather, by the temple’s 1975 book; some later accounts say his uncle.',
      mTimStory2: 'After three years on thudong and rains retreats at Wat Na Matum in Chonburi, learning from monks and lay masters, he returned to Wat Lahanrai, studied insight meditation under several teachers, and became its abbot. For some fifty years he ate one meal a day and no meat; his room held only a bed, an old mat and a pillow. He spoke little and smiled at visitors, and every night, even when ill, he chanted and meditated from midnight until four or five. Made a Phra Khru in 1935 and Phra Khru Phawanaphirat in 1964, he told no one.',
      mTimStory3: 'Phong Prai Kuman means “spirit-child powder”: accounts of its making describe the remains of an unborn child who died with its mother, ground with yantra-inscribed chalk and sacred plants. A book for his 96th birthday in 1975 says he made it over ten years earlier, by the mid-1960s; in the early 1970s it went into Khun Paen amulets for donors to his new ordination hall. By 1975 he had stopped; the book reports him saying: “Back then I was eager to try what I had learned. Now I want none of it.” He died that October, aged 96.',
      mTimStory4: 'Later devotees explain the powder as an act of compassion: the spirits of the untimely dead, invited to share in merit rather than wander, are said to dwell in the Khun Paen and guard their wearers, bringing charm and goodwill (metta mahaniyom) and turning danger aside. It is told that fire flared in the mortar as the powder was pounded, and only he could quench it; that cameras would not work on him without his leave; and that he was seen on alms round in Chonburi while he stayed at his temple.',
      mTohName: 'Somdej Toh',
      mTohAka: 'Somdet Phra Phutthachan (To Phrommarangsi)',
      mTohThai: 'สมเด็จพระพุฒาจารย์ (โต พฺรหฺมรํสี)',
      mTohLived: '17 April 1788 – 22 June 1872 (B.E. 2331 – 2415), 84 years',
      mTohEra: 'Early Rattanakosin — born under King Rama I, died under King Rama V',
      mTohTemple: 'Wat Rakhang Khositaram, Bangkok — its abbot from 1852 to 1872',
      mTohKnown1: 'The Phra Somdej amulets he made, honoured as among the most famous in Thailand',
      mTohKnown2: 'The Chinabanchon, a protective chant older than him, yet bound up with his name',
      mTohKnown3: 'Witty, fearless sermons for villagers and kings alike',
      mTohSignificance: 'Somdej Toh is one of the most revered monks in Thai history — perhaps the most famous and widely loved of nineteenth-century Thailand. Mentor to the future King Mongkut, he rose to Somdet, the highest title a monk can hold below the Supreme Patriarch. His likeness sits in temples across the land, devotees still pay homage to it at Wat Rakhang and Wat Intharawihan, and the Chinabanchon linked to his name is among Thailand’s most popular protective chants.',
      mTohStory1: 'Somdej Toh was born in 1788, in the first years of Bangkok under King Rama I — by most accounts at Tha Ruea, in Ayutthaya province, though his earliest biography says Bangkok. Tradition says his father was royal — Rama I or Rama II, depending on the telling — but no record proves it. A novice at about twelve and a monk at about twenty, he became deeply learned in the scriptures and trained in meditation, yet under King Rama III he is said to have refused high monastic rank, slipping away on wandering (thudong) journeys.',
      mTohStory2: 'King Mongkut — taught by him as a boy novice, his earliest biography says — made him abbot of Wat Rakhang in 1852 and Somdet Phra Phutthachan in 1864. The biography tells how, asked in a sermon where anger arises, he feigned sleep and goaded his questioner into hurling a spittoon at him, then explained that it arises when the senses meet what displeases, but overpowers only a fool who lets mindfulness slip. At Wat Saket’s charnel ground he wrote: “Do not flaunt your courage before ghosts, nor your pride before death.”',
      mTohStory3: 'His Phra Somdej amulets are small tablets of white shell lime and blessed powders — by tradition 84,000, the number of the sections of the Dhamma. He raised giant Buddhas: reclining at Wat Sa Tue, seated at Wat Ket Chaiyo, standing at Wat Intharawihan. The Chinabanchon chant linked to his name places the Buddha on the chanter’s head, the Dhamma in the eyes and the Sangha in the chest. He died on 22 June 1872, aged 84 — by most accounts at Wat Intharawihan, its standing Buddha only navel-high.',
      mTohStory4: 'It is told that he sat at dusk by the grave of Mae Nak, perhaps Thailand’s most famous ghost, called up her spirit and wore a yantra-inscribed piece of her forehead bone at his waist, and her haunting died down. Another tale has a tiger watching over him all night where he lay across its path. Devotees believe his tablets guard against accidents, sickness, sorcery and ghosts, and that the Chinabanchon shields those who chant it regularly; pilgrims still collect holy water from his well at Wat Intharawihan, trusting it to keep evil spirits away.',
      mMunName: 'Luang Pu Mun Bhuridatto',
      mMunAka: 'Ajahn Mun · Phra Ajahn Mun Bhuridatta Thera · family name Kaenkaew',
      mMunThai: 'หลวงปู่มั่น ภูริทตฺโต',
      mMunLived: '20 January 1870 – 11 November 1949 (B.E. 2413 – 2492), 79 years',
      mMunEra: 'Rattanakosin — the reigns of King Rama V to King Rama IX',
      mMunTemple: 'No fixed temple — the forests · last years at Wat Pa Ban Nong Phue, Sakon Nakhon',
      mMunKnown1: 'With his teacher Ajahn Sao, founding the Thai Forest (Kammatthana) Tradition',
      mMunKnown2: 'A lifetime of dhutanga: alms food, rag robes, and meditation in forests and caves',
      mMunKnown3: 'Training a generation of forest masters: Ajahn Maha Bua, Ajahn Lee, Ajahn Thate',
      mMunSignificance: 'Luang Pu Mun is revered as the Great Teacher of the Thai Forest Tradition and father of its meditation monks; his biography’s translator calls him “a towering figure in contemporary Thai Buddhism”. His disciples, among them Ajahn Maha Bua, his pupil from 1942 until the master died in 1949, carried his way across Thailand, and the tradition has now spread to several countries abroad. A museum at Wat Pa Sutthawat keeps his robes and alms bowl.',
      mMunStory1: 'Mun was born on 20 January 1870 into the Kaenkaew family, rice farmers of Ban Kham Bong, a village in Ubon Ratchathani, in Thailand’s northeast. A novice at fifteen, he went home two years later at his father’s request. On 12 June 1893, in Ubon, he was ordained a monk with the name Bhuridatto, which Thai tradition explains as “one who gives wisdom”, and trained under the meditation master Ajahn Sao Kantasilo of Wat Liap.',
      mMunStory2: 'With Ajahn Sao, then mostly alone, he kept the strict dhutanga life: rag robes, one meal a day from the alms bowl, nights in forests, caves and cemeteries. For decades he roamed Isan, Laos, central Thailand and Burma, then spent some eleven years in the mountains of the north. Charms, he told the people of Nong Phue, are “external things”; the amulets that bear his image were made by others. When hill villagers asked him for a spell against ghosts, his biography tells, he gave them “Buddho, Dhammo, Sangho” to repeat silently: a meditation, not a spell.',
      mMunStory3: 'The mind, he taught, echoing the Buddha, is radiant by nature; defilements are passing visitors, like clouds drifting across the sun. He wrote very little; his teaching lives on in the monks he trained. Gravely ill at Ban Nong Phue, he asked to be carried to Sakon Nakhon town: in a village with no market, he said, animals would be slaughtered to feed the crowds at his funeral. He died at Wat Pa Sutthawat on 11 November 1949, aged 79. In 2020 UNESCO joined in marking his 150th birth anniversary.',
      mMunStory4: 'Devotees tell of wonders. Ajahn Maha Bua’s biography of him tells that devas came at night to hear him teach, and that a naga chief from beneath a mountain near Luang Prabang came almost nightly. Monks living with him believed he read their minds: a thought at night might draw a lecture the next morning. When he wondered how monks practised in the Buddha’s day, the book tells, a Buddha or an arahant appeared in his meditation and showed him. His disciples hold that he was himself an arahant, fully awakened; devotees believe his cremated bones became crystal-like relics.',
      mPhiboonName: 'Luang Pu Phiboon',
      mPhiboonAka: 'Born Phiboon Sae Tan · also Luang Phor Phiboon · “Luang Pu Ban Daeng”',
      mPhiboonThai: 'หลวงปู่พิบูลย์',
      mPhiboonLived: 'Birth date unrecorded – died 1946 (B.E. 2489)',
      mPhiboonEra: 'Rattanakosin — perhaps born under King Rama IV; died under King Rama VIII',
      mPhiboonTemple: 'Wat Phra Thaen, Ban Daeng, Phibun Rak district, Udon Thani',
      mPhiboonKnown1: 'Founding Wat Phra Thaen around 1900, and laying out the village of Ban Daeng',
      mPhiboonKnown2: 'Rice and cattle-and-buffalo banks for the poor; tending the sick with herbs and holy water',
      mPhiboonKnown3: 'Phibun Rak district, in Udon Thani, which bears his name',
      mPhiboonSignificance: 'Luang Pu Phiboon is counted among the prides of Udon Thani, widely known as a monk who built up his community, a saintly monk and a famous master. The district named for him opens its motto with him, “Luang Pu Phiboon, a name renowned far and wide”, and holds a festival of homage to him each December. Wat Phra Thaen, the temple he founded, is filled with images and murals of him, among them a statue some 25 metres tall.',
      mPhiboonStory1: 'Luang Pu Phiboon was born Phiboon Sae Tan at Ban Phra Chao, in Roi Et province, the son of Sa, a Chinese trader who had settled there, and Sopha, a Roi Et woman. No record of his birth date survives; some writers place it in the reign of King Mongkut. A prosperous man, remembered for giving, keeping the precepts and loving-kindness, he and his wife raised an adopted daughter. When she married, he handed everything he owned to her and her husband and, with his wife’s consent, became a monk.',
      mPhiboonStory2: 'He crossed the Mekong to meditate in the caves of Laos, trained there for years under a teacher, then returned to Isan. Around 1900 he came to an abandoned temple site in Udon Thani whose laterite Buddha pedestal stood without an image, and named his temple for it: Wat Phra Thaen, “temple of the holy pedestal”. He persuaded the villagers to move beside it, laid out Ban Daeng’s roads, and set up rice and buffalo banks for the poor. Devotees tell of crocodiles he sent away, and of a staff left for him by a stranger.',
      mPhiboonStory3: 'His temple’s record recalls his teaching: give up drink and gambling, keep the precepts, chant morning and evening, and take refuge in the Triple Gem, not in spirit shrines. But state and Sangha officials, wary of Isan’s “holy man” revolts and of the old Lao-style customs he kept, detained him more than once. From about 1931 he was held at Wat Phothisomphon in Udon Thani, where he died in 1946; no revolt was ever proved against him. Phibun Rak, a minor district from 1992 and a full one from 1997, bears his name.',
      mPhiboonStory4: 'Popular belief credits him with great powers. It is told that officials sank him in the sea off Ko Si Chang for seven days, and that he was drawn up alive, his robes dry. Villagers said they saw him rise in meditation to the ceiling of the ordination hall, and lift a golden boat from a pond to show them, then set it back. Devotees believe he turned French bombs away from Udon’s homes into Nong Prachak lake, where none exploded; many say that on holy days a light rises from his stupa to a bodhi tree and returns.',
      tgBuddha: 'The Buddha',
      tgCandle: 'A candle',
      tgOwner: 'Uncle',
      tgClock: 'The clock',
      tgAuntie: 'The auntie, praying',
      tgGirl: 'The girl\'s hands',
      presence: 'Something is moving your body.',
      presenceWarn: 'Sanity drops while it holds you.',
      noteTim: 'Wore the LP Tim Khun Paen the owner gave you.',
      noteAware: 'Stayed aware of what was around you, though your body was not yours.',
      noteLost: 'Lost track of where you were while your body danced.',
      noteIncense: 'Lit incense at the medium\'s urn before you sat.'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'z3'
  };

  /* the measured length of every line said OUTSIDE a cutscene
     (masters/v21.0: the installed files, ffprobe; v21.8's re-said and new lines, masters/v21.8) */
