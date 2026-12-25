import re
s=open('/root/h-speed/g/game0.js',encoding='utf-8').read()
def ed(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:80],c); s=s.replace(a,b)
C='(window.__C||(window.__C={}))'
s='window.__C={};window.__c=function(k,n){window.__C[k]=(window.__C[k]||0)+(n===undefined?1:n)};\n'+s
i=s.index('function getProgram(material, scene2, object)') if 'function getProgram(material, scene2, object)' in s else s.index('function getProgram(material, scene')
j=s.index('{',i); s=s[:j+1]+'__c("getProgram");'+s[j+1:]
m=re.search(r'if \(materialProperties\.needsLights && materialProperties\.lightsStateVersion !== lights\.state\.version\) \{\s*needsProgramChange = true;',s); assert m; s=s[:m.end()]+'__c("why lights");'+s[m.end():]
m=re.search(r'\} else if \(materialProperties\.outputColorSpace !== colorSpace\) \{\s*needsProgramChange = true;',s); assert m; s=s[:m.end()]+'__c("why colour space");'+s[m.end():]
m=re.search(r'\} else if \(materialProperties\.toneMapping !== toneMapping\) \{\s*needsProgramChange = true;',s); assert m; s=s[:m.end()]+'__c("why tone");'+s[m.end():]
m=re.search(r'\} else \{\s*needsProgramChange = true;\s*materialProperties\.__version = material\.version;',s); assert m; s=s[:m.end()]+'__c("why version");(window.__V||(window.__V={}))[(material.name||material.type)+" "+(object.name||object.type)+" side"+material.side]=((window.__V||{})[(material.name||material.type)+" "+(object.name||object.type)+" side"+material.side]||0)+1;'+s[m.end():]
for k in ('V1f','V2f','V3f','V4f','M3','M4'):
    m=re.search(r'function setValue'+k+r'Array\(gl, v\) \{',s); assert m,k; s=s[:m.end()]+'__c("array '+k+'");'+s[m.end():]
m=re.search(r'O\.updateMatrixWorld = function\(force\) \{',s); assert m; s=s[:m.end()]+'__c("nodes visited by updateMatrixWorld");if(this.parent===null)__c("updateMatrixWorld from a root");'+s[m.end():]
m=re.search(r'\n(\s*)traverse\(callback\) \{',s); assert m; s=s[:m.end()]+'__c("nodes visited by traverse");if(!this.parent||this.parent===null){__c("traverse from a root");}'+s[m.end():]
m=re.search(r'function hdMouthSet\(Z, H\d*\) \{',s); assert m,'mouth'; s=s[:m.end()]+'__c("mouth asked");'+s[m.end():]
a=s.index('dz.fill(0)',m.end()); s=s[:a]+'__c("mouth made"),__c("mouth points",Z.n),__c("mouth numbers",Z.mv.reduce((q,x)=>q+x.id.length,0)),'+s[a:]
m=re.search(r'function projectObject\(object, camera\w*, groupOrder, sortObjects\) \{',s); assert m,'proj'; s=s[:m.end()]+'__c("nodes visited by projectObject");'+s[m.end():]
open('game-count.js','w',encoding='utf-8').write(s); print('counted build written')
