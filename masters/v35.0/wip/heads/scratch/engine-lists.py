# engine-lists.py <main.js> : LENS' lists in the engine, only them (for trying my piece before his lands)
import sys; D=sys.argv[1]; s=open(D).read(); L=open('/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/src/main.js').read()
def cut(a,b): i=L.index(a); j=L.index(b,i); return L[i:j]
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
rep("class GLTFLoaderMO extends GLTFLoader {", cut("/* v35.0 · A MESH'S LIGHTER LISTS","class GLTFLoaderMO extends GLTFLoader {")+"class GLTFLoaderMO extends GLTFLoader {")
rep("try { picsParsed(g); } catch {} done(onLoad, g);","try { picsParsed(g); } catch {} listsParsed(g); done(onLoad, g);")
rep("depthLod: true, preroll: true","depthLod: true, depthLists: true, preroll: true")
rep("lod: 0, skins: [] };","lod: 0, skins: [], listed: [], light: null };")
rep("const focusFace = (o) =>", cut("/* v35.0: AND WHICH OF A MESH'S LIGHTER LISTS","const focusFace = (o) =>")+"const focusFace = (o) =>")
rep("focus.hide = []; focus.skins = []; focus.hideN = n;","focus.hide = []; focus.skins = []; focus.listed = []; focus.hideN = n;")
rep("focus.hide.push(o); else if (focusFace(o)) focus.skins.push(o); });","focus.hide.push(o); else { if (focusFace(o)) focus.skins.push(o); const u = o.geometry && o.geometry.userData; if (u && Array.isArray(u.lists) && u.lists.length > 1 && o.geometry.index) focus.listed.push(o); } });")
rep("  let paint = null;\n  try {\n    paint = focusSkins(true);\n","  let paint = null, lists = null;\n  try {\n    paint = focusSkins(true); lists = focusLists();\n")
rep("    if (paint) focusSkins(false, paint);\n","    if (paint) focusSkins(false, paint); if (lists) focusLists(lists);\n")
open(D,'w').write(s); print('the lists laid in',D)
