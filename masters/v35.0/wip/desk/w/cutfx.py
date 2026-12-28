# cutfx.py <fixturetest.mjs> <out> : the engine's test cut down to its boot and the people's proof, three times over (the file itself is read as it stands, so a proof added to it is in the cut)
import sys
s=open(sys.argv[1],encoding='utf8').read(); a=s.index("out.reachesPlay = true;"); head=s[:a+len("out.reachesPlay = true;")]
i=s.index("{ const peopleProof = await p.evaluate("); j=s.index("console.log('people proof parts:', JSON.stringify(peopleProof)); }",i)+len("console.log('people proof parts:', JSON.stringify(peopleProof)); }")
block=s[i:j].replace("if (!(K.peopleAbsent && K.peopleLaid)) console.log(","console.log(")
head=head.replace("from './testlib.mjs'","from '../testlib.mjs'")
open(sys.argv[2],'w',encoding='utf8').write(head+"\nconst K = {}; let bad = 0;\nfor (let z = 0; z < 3; z++) "+block.replace("{ const peopleProof","{ const peopleProof",1)[:-1]+" console.log('round ' + (z + 1) + ': absent ' + K.peopleAbsent + ', laid ' + K.peopleLaid); if (!(K.peopleAbsent && K.peopleLaid)) bad++; }\nconsole.log(errs.length ? 'errors: ' + errs.slice(0, 3).join(' | ') : 'errors: none'); await b.close(); console.log(bad ? bad + ' ROUNDS NOT WHOLE' : 'PASSED: the people proof whole, three times'); process.exit(bad ? 1 : 0);\n")
