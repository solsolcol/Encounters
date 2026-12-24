P=/home/user/mpenv/bin/python
m() { [ -s npz/$1.npz ] || sh /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/heavy.sh $P -I measure.py ../vid/$2.mp4 $3 $4 npz/$1.npz 2>/dev/null; }
m l01-matt hill6 65.5 84; m l02-ashley hill3 274 303; m l03-ashley hill3 238 248.5; m l04-ashley hill3 187.5 198; m l05-ashley hill3 103.5 113; m l06-ashley hill3 115.5 122.5; m l07-ashley hill3 157.5 162.5; m l08-chris hill2 323.5 329; m l09-chris hill2 168.5 178; m l10-chrisidle hill2 274 304; m l11-joshidle josh-idle 3 58
m s01-josh hill3 252 258; m s02-josh hill3 268 273; m s03-chris hill3 318 324.5; m s04-josh hill3 334 348; m s05-matt matt1 10 24; m s06-matt matt1 34 60; m s07-josh josh1 8 40; m s08-sam sam1 2 22; m s09-mike mike1 6 20; m s10-mike mike2 4 18
echo LIS DONE
