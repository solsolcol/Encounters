# the two mended tests into a tree
import sys,shutil
T=sys.argv[1]; D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/fx/'
for f in ('fixturetest.mjs','steptest.mjs'): shutil.copyfile(D+f,T+f)
