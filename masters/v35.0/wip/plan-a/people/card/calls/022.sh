cd /root/pla; cat > nine.json <<'E'
[["if (ctx.lib) ctx.lib.people(THREE, { most: 9, who: {", "const LIBP = ctx.lib && ctx.lib.people(THREE, { most: 9, who: {"], ["seed: 67, leg: 0.75 } } });", "seed: 67, leg: 0.75 } } }); window.__X = Object.fromEntries(NINE.map(n => [n, () => LIBP.of(n)]));"]]
E
cp nine.json run/nine.json; echo '[]' > run/none.json
sed -i "s#if (f.startsWith(ch + '.')) for#if (f.startsWith(ch + '.') \&\& process.env.CHAP) c = fs.readFileSync(process.env.CHAP, 'utf8'); if (f.startsWith(ch + '.')) for#" run/lab.mjs run/cost.mjs; grep -c "process.env.CHAP" run/lab.mjs run/cost.mjs
sed -i "s#page.patch = (f, c) => f.startsWith(CH + '.') ? hooked : c;#page.patch = (f, c) => f.startsWith('game.') ? fs.readFileSync(process.env.GAME, 'utf8') : f.startsWith(CH + '.') ? hooked : c;#" fc/fc.mjs; grep -c "process.env.GAME" fc/fc.mjs
cat > env.sh <<'E'
export PATH=/workspace/node/bin:$PATH ENC_ROOT=/root/farm/base ENC_DIST=/root/pla/dist GAME=/root/pla/out/game.js
E
cat > fcall.sh <<'E'
#!/bin/bash
# fcall.sh <chapter file> <tag>: the motion check's own words on every film, both frames, a film a process
. /root/pla/env.sh; cd /root/pla/fc; mkdir -p ../out; for fr in desk phone; do for f in intro fence turn endA endB endC endD endAhold; do echo "$fr $f"; done; done | xargs -P 10 -L 1 bash -c 'x=; [ $1 = phone ] && export FRAME=phone && x=-phone; LIST=1 STAND=1 timeout 400 nice -n 5 node --max-old-space-size=3000 fc.mjs '$1' '$2'-$2 $2 > ../out/fc-'$2'-$2$x.log 2>&1' _
echo ALL > ../out/fc-$2.done
E
chmod +x fcall.sh; rm -f out/fc-*; (nohup ./fcall.sh /root/pla/out/e5c4.5.js five > /dev/null 2>&1; nohup ./fcall.sh /root/pla/out/e5c4.nine.js nine > /dev/null 2>&1) > /dev/null 2>&1 &
. /root/pla/env.sh; cd /root/pla/run; export CHAP=/root/pla/out/e5c4.nine.js DECL=/root/pla/run/none.json; (timeout 80 node cost.mjs e5c4 intro 30 2>&1 | tail -n 2 | cut -c1-900) & (timeout 80 node cost.mjs e5c4 fence 25 2>&1 | tail -n 2 | cut -c1-900) & (PH=ask timeout 80 node cost.mjs e5c4 endD 22 2>&1 | tail -n 2 | cut -c1-900) & wait %2 %3 %4