import sys
d=sys.argv[1]
def ed(p,pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
ed(d+'/net.mjs',[("     node tools/net/net.mjs diff <a.json.gz> <b.json.gz>               two kept files\n","     node tools/net/net.mjs diff <a.json.gz> <b.json.gz>               two kept files\n     node tools/net/net.mjs first [keys] [--wait <ms>,<ms a second of it>]     a first sitting's ears: what is asked for before it is unpacked and never heard, and a line begun twice (README, \"A first sitting\")\n")])
ed(d+'/README.md',[("## THE SAME PICTURE, of any chapter\n","""## A FIRST SITTING

A chapter here is stepped in one page, so its sounds are mostly unpacked by the time a part asks for them; a player hears each for the first time. `node tools/net/net.mjs first [keys]` lets go, before every part, of whatever had not been unpacked as play began, steps at a phone's sixty frames a second, and lets unpacking take its time (`--wait 60,12`: 60 ms and 12 a second of sound, a slow phone; `--wait 2,0`: a fast machine). It tells what is asked for and never heard, and every line begun twice within a second and a half (then it ends with 1). Run it slow AND fast: a double of 24 Dec 2026 was heard only where a sound was unpacked in under ten thousandths of a second. A game's own course beyond its first seconds is not in it: that is the exam's (tools/exam).

## THE SAME PICTURE, of any chapter
""")])
print('ok')
