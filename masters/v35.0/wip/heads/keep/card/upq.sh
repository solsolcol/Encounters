# upq.sh : mine (q) made anew from in/heads-card.diff.txt over the commit p stands on
. /root/env.sh; cd /root/heads/q; exec > ../upq.log 2>&1; date; git checkout -q -f HEAD; git clean -fdq -e node_modules -e dist .; git apply --whitespace=nowarn --exclude='masters/v32.0/people/*' /root/heads/in/heads-card.diff.txt && echo LAID; for f in /workspace/fcast/keep3/heads/*.glb /workspace/fcast/keep3/heads/faces-e5c4.json; do cp --remove-destination $f assets/; done; python3 -I tools/assemble.py --chapter e5c4 2>&1 | tail -1; cp /root/heads/hvar.mjs tools/gpu/; cp /root/heads/in/pagemem.mjs.txt tools/gpu/pagemem.mjs
python3 - <<'P'
s=open('tools/gpu/heads.mjs',encoding='utf-8').read()
a="await p.evaluate(() => window.__one()); await p.evaluate(() => window.__one()); const j = await p.evaluate(() => window.__one(1)); fs.writeFileSync(`${OUT}/${n}-${KIND}-${st}.jpg`, Buffer.from(j, 'base64')); }"
assert s.count(a)==1
s=s.replace(a,"const VR = process.env.VARS ? JSON.parse(fs.readFileSync(process.env.VARS, 'utf8')) : { '': '1' }; for (const [tag, js] of Object.entries(VR)) { if (js[n] === undefined && typeof js !== 'string') continue; await ev(typeof js === 'string' ? js : js[n]); await p.evaluate(() => window.__one()); await p.evaluate(() => window.__one()); const j = await p.evaluate(() => window.__one(1)); fs.writeFileSync(`${OUT}/${n}-${KIND}-${st}${tag ? '~' + tag : ''}.jpg`, Buffer.from(j, 'base64')); } }")
open('tools/gpu/headsv.mjs','w',encoding='utf-8').write(s)
P
rm -rf dist; ENC_NOZIP=1 ENC_DISTLINK=1 npm run build > ../q.log 2>&1; echo "q BUILT $?"; cd ..; node door1.mjs /root/heads/q /root/heads/q/dist ch-q.js; date; echo UP_DONE
