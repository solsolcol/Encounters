D='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/motion/parts/'
def rep(f, pairs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    open(D+f,'w',encoding='utf-8').write(s)
rep('c_cast.js',[
("      cheryl: { rest: 'Rest', mix: [['Rest', 'Idle_3', 'Idle', 0]],",
 "      /* (23 Dec 2026, the phone pictures of every film read full size: SHE STOOD WITH HER ARMS HELD OUT FROM HER SIDES and her hands bent away from her, in the corridor, at his door, at hers.\n"
 "         Measured on her own posed skin (tools/probes/armhang.mjs): Idle_3 holds her arms 15 to 20 degrees off her sides, her hands 54 cm apart and 7 cm clear of her clothes, bent outward at the\n"
 "         wrist; her talk the same; the library's calm Idle hangs them straight down through her loose shirt, 7 cm inside it, the wrists bent the other way. Between the two is how a person\n"
 "         stands: `Idle_Calm` and `Talk_Calm`, Idle_3 and Listening_Gesture with the arms leaned 0.45 of the way to Idle, both playing (written into her file by tools/takeblend.mjs,\n"
 "         people/calm.sh): 6 to 13 degrees, her hands 2 cm from her trousers, no wrist bent more than 7, nothing inside her) */\n"
 "      cheryl: { rest: 'Rest', mix: [['Rest', 'Idle_Calm', 'Idle', 0]],"),
("Walking: [0.0333, 1.0667, 0] }, talk: 'Listening_Gesture', back: 'Step_Back', seat: 'Chair_Sit_Idle_M', doze: 'Sit_and_Doze_Off', full: 'p55cherylh' },",
 "Walking: [0.0333, 1.0667, 0] }, talk: 'Talk_Calm', back: 'Step_Back', seat: 'Chair_Sit_Idle_M', doze: 'Sit_and_Doze_Off', full: 'p55cherylh' },"),
("         Walking and the library's laid on his rig (tools/retarget.mjs same --align --hips). Seen in the films only; play is his eyes */\n",
 "         Walking and the library's laid on his rig (tools/retarget.mjs same --align --hips). Seen in the films only; play is his eyes.\n"
 "         (23 Dec 2026: that fight's fingers came with its two takes, a hand hooked at the knuckles as he walks and a finger bent 20 degrees sideways as he stands: both takes leave his fingers as\n"
 "         he was modelled now, together and a little bent, and his wrists as he stands: people/calm.sh) */\n"),
])
rep('c_yfilm.js',[("      const HER = 'Listening_Gesture', walkZ = TAKES.zavier.walk,", "      const HER = TAKES.cheryl.talk, walkZ = TAKES.zavier.walk,")])
