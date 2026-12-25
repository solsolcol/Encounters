# cutA.py <tree> : NOTHING IS MADE FOR A LIGHT THAT NEVER FALLS. (1) episode 5 chapter 5's light state with no light at all, out of the shipped seeds and never taken from a device's memory; (2) the whole scene no longer compiled in HER light as her file lands, in a chapter she never comes to
from cutlib import *
import json
s=get('src/lightseeds.json'); D=json.loads(s); NO='0,0,0,0,0,0,0,0'
for k in ('e5c5','e5c5:low'): assert NO in D[k]; 
n=s.count('"'+NO+'"'); assert n==2,n
import re
t=re.sub(r',\s*"'+NO+'"','',s); assert t.count(NO)==0; E=json.loads(t); assert {k:[x for x in v if x!=NO] for k,v in D.items()}==E; put('src/lightseeds.json',t)
s=get('src/main.js')
s=rep(s,"""  try { const all = JSON.parse(localStorage.getItem(LIGHTMEM_KEY) || '{}'); const l = all[lightMemKey()]; if (Array.isArray(l)) out.push(...l); }
  catch { /* storage blocked: the seeds alone */ }
  return [...new Set(out)];
}
""","""  try { const all = JSON.parse(localStorage.getItem(LIGHTMEM_KEY) || '{}'); const l = all[lightMemKey()]; if (Array.isArray(l)) out.push(...l.filter(k => k !== NO_LIGHT || !noLightPlay())); }
  catch { /* storage blocked: the seeds alone */ }
  return [...new Set(out)];
}
""")
s=rep(s,"const lightMemKey = () => CH_KEY + (LOW ? ':low' : '');\n","""const lightMemKey = () => CH_KEY + (LOW ? ':low' : '');
/* (24 Dec 2026, the wait before the finale's opening measured: 4.3 s of its 18.9 went on ONE state, no light of any kind. The finale's play is drawn with every light hidden, and says so (`render: { noLight: true }`); its rooms' own programs are
   made by the mirrors' pass under the same curtain, and asked for by name ahead of it (THE PROGRAMS ASKED FOR AHEAD, below). This list made the WHOLE scene over again in that state besides, everything a film alone shows with it, 36 programs nothing is ever
   drawn with. So a chapter that says it has its state of none from there: its seeds have it no longer, and a device neither remembers it nor asks for one an older visit left. Every other chapter's list is what it always was) */
const NO_LIGHT = '0,0,0,0,0,0,0,0', noLightPlay = () => !!(CH.render && CH.render.noLight);
""")
s=rep(s,"function lightMemAdd(sigStr) {\n  try {\n","function lightMemAdd(sigStr) {\n  if (sigStr === NO_LIGHT && noLightPlay()) return;\n  try {\n")
s=rep(s,"""  ghost.visible = true;
  for (const m of ghostMats) {
    for (const slot of ['map', 'emissiveMap', 'normalMap']) {
      if (m[slot]) renderer.initTexture(m[slot]);
    }
  }
  renderer.compile(scene, camera);
  ghost.visible = false;
""","""  /* (24 Dec 2026, the wait before the finale's opening measured: this compiles the WHOLE scene, everything in it in the light of a frame with her in, and in the twenty-two chapters she never comes to not one of those programs is ever
     drawn with: 49 of them in episode 5 chapter 5, made while its curtain is down. There she is warmed with the rest under the curtain, as everything hidden is, and nothing is made for her light) */
  if (sheMayCome()) {
    ghost.visible = true;
    for (const m of ghostMats) {
      for (const slot of ['map', 'emissiveMap', 'normalMap']) {
        if (m[slot]) renderer.initTexture(m[slot]);
      }
    }
    renderer.compile(scene, camera);
    ghost.visible = false;
  }
""")
s=rep(s,"  if (CH.ghost !== null || (OPT.lightSets && chText().includes('ghostOpacity('))) states.push('ghost', 'ghostSolid');\n","  if (sheMayCome()) states.push('ghost', 'ghostSolid');\n")
s=rep(s,"function lightCounts() {             // [dir, point, spot, rect, hemi, dirShadow, pointShadow, spotShadow] drawn now\n","""/* does she ever stand in this chapter: she haunts it, or one of its films or scenes shows her */
function sheMayCome() { return CH.ghost !== null || (OPT.lightSets && chText().includes('ghostOpacity(')); }
function lightCounts() {             // [dir, point, spot, rect, hemi, dirShadow, pointShadow, spotShadow] drawn now
""")
put('src/main.js',s)
for p in ('masters/v33.0/parts/a_head.js','src/chapters/e5/e5c5.js'):
    if not os.path.exists(R+p): continue
    t=get(p); t=rep(t,"    render: { freePictures: true, grade: GRADES.ROOM, far: 1700 },","    render: { freePictures: true, grade: GRADES.ROOM, far: 1700, noLight: true },"); put(p,t)
print('A laid')
