"""e5c3-inventory.py [folder of records] · two entries of episode 5 chapter 3's record that were never cuts (25 Dec 2026, E5-MOVE; the stop was found by PLAN-B)
The guard (tools/inventory-run.mjs) looks at a film ten times a second and calls a leap of the lens a cut. Looked at again a hundredth of a second at a time, in the live build itself (e5c3.ec5ec8d63b.js): in 33 of this
chapter's 38 entries the whole leap falls inside one hundredth, which is a cut; in the other 5 no hundredth holds more than 8 parts in 100 of it, which is a lens thrown inside one shot. Two of those are the seconds the motion
check listed as faults: ending C at 32.5 s, the blow that throws him out through the doorway into the corridor's wall, 2 m in half a second; ending D at 32.7 s, his turn back as the wail comes, 109 degrees in three tenths.
Eased they are the same shots, between the same places at the same moments, and nothing is gone. (The other three, ending D at 25.9, 31.8 and 35.4 s, are read as cuts in both and stay on the record.) After this the record holds
what the guard counts in the mended chapter, one for one: a real cut lost still stops it."""
import sys
f = (sys.argv[1] if len(sys.argv) > 1 else 'docs/inventory') + '/e5c3.json'
s = open(f, encoding='utf-8').read()
for a, b in (('"ending C":{"secs":64.5,"cuts":[4.9,32.5,39.3,44.8]', '"ending C":{"secs":64.5,"cuts":[4.9,39.3,44.8]'),
             ('"ending D":{"secs":87.5,"cuts":[5.3,20.5,22.5,25.9,31.8,32.7,35.4,41.1,48.3,54.7,64]', '"ending D":{"secs":87.5,"cuts":[5.3,20.5,22.5,25.9,31.8,35.4,41.1,48.3,54.7,64]')):
    if s.count(a) != 1: sys.exit('STOP: the record is not the one this was written for: ' + a[:60])
    s = s.replace(a, b)
open(f, 'w', encoding='utf-8').write(s); print('e5c3: two entries that were never cuts taken off its record')
