import json
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/hunt2/'
d=json.load(open(S+'hunt-old.json')); by={r['n']:r['file'] for r in d}
V={}
def v(a,b,k,w):
    for n in range(a,b+1):
        if n in by: V[n]=(k,w)
v(1,1,'meant','the build number'); v(2,25,'sound','read whole: the memory is per file (size, moment, inode), a pack is read back every build, every search that finds nothing stops it')
v(26,29,'sound','each reads something today (SLIFTN stands in e5c5; tables and shade by name) and fails when it does not')
v(30,113,'sound','the test waits for frames and holds the clock; nothing asked was made weaker (the keeper under 25 stands aside for __noPin)')
v(114,122,'sound','HUD_ONLY runs parts, unset all; an unknown name stops it')
v(512,517,'sound','read in place: the bag, the short season card, the title kept back until it hears, the decision whole dark')
v(601,609,'sound','offsets moved once a parse in a table of its own; the rescue reads the same moved table; Safari and the single file go the old way; the note has no letters, so no font is missed')
v(610,634,'sound','the walk with what is hidden left out: every straight read of matrixWorld in the engine goes after a walk up; proved on the drawn pictures, see the table')
v(635,648,'sound','masks and flags given back in a finally; a mirror is always drawn')
v(649,677,'sound','edge pass made again with its size, freed with the look, warmed under the cover; no division by nothing; the seed is a whole number that changes each frame')
v(678,685,'sound','measured words; the mark held by its opened ring'); v(686,686,'sound','names are in the shared pack')
v(687,688,'sound','nobody in the finale names people'); v(689,689,'sound','kept as world sound when late')
v(690,693,'sound','the engine three are read before the first world; laid back for the next'); v(694,699,'sound','a late one-shot is dropped wherever another answered; every asker that asks again was read')
v(700,717,'sound','the bag: hold, push and double tap read against each other, with cancel and close'); v(718,722,'sound','')
v(723,726,'sound','names and dark only; filmLife worn by nobody'); v(727,733,'sound','her states still made under the curtain of a chapter she comes to')
v(734,740,'sound','no hook in any chapter keeps the shader it is handed, so a stand-in cannot take a uniform from the real paint')
v(741,751,'sound','dark first, then the change; the press again does nothing while it goes'); v(752,759,'sound','the forced frames are asked for by name; the count comes down once a wait')
v(760,767,'sound','probes and names')
miss=[n for n in by if n not in V]; print('without a verdict:',miss)
open(S+'hunt-old.verdicts.tsv','w').write(''.join(f'{n}\t{V[n][0]}\t{V[n][1]}\n' for n in sorted(V)))
