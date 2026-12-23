import sys,json; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from lp import *
base()
def q(tag):
    src=r"""(()=>{ const C=cast.cheryl,Z=cast.zavier; const g=(typeof GR!=='undefined')?GR:null; const L=[]; scene.traverse(l=>{ if(l.isLight){ let vis=true; for(let q=l;q;q=q.parent) if(!q.visible) vis=false; if(vis&&l.intensity>0) L.push(l.type+' '+l.intensity.toFixed(2)+' '+l.color.getHexString()); } });
      return JSON.stringify({shot:F1.shot,look:WORLD.lookName(),kc:FLU.kc.value.toArray().map(v=>+v.toFixed(3)),rc:FLU.rc.value.toArray().map(v=>+v.toFixed(3)),fc:C.faceU.c.value.toArray().map(v=>+v.toFixed(3)),fd:C.faceU.d.value.toArray().map(v=>+v.toFixed(2)),fp:C.faceU.p.value.toArray().map(v=>+v.toFixed(2)),kd:FLU.kd.value.toArray().map(v=>+v.toFixed(2)),flShot:!!flShot,cab:C.cabU?C.cabU.on.value:null,ph:PHL.c.value.toArray(),L}); })()"""
    print(tag, ask(LAB,'x1',{'js':'return String(window.__labEval('+json.dumps(src)+'));'},150)[:1500].replace('\\"',"'"))
pic('MB',8.75,'mbq_her'); q('her')
