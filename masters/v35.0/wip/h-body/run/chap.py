# chap.py <chapter.sh as it is> <chapter.sh out> : the fourth step, the bodies, in the recipe that makes a chapter's face file
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
one("""# A LINE SAID AGAIN:""","""#   4 the bodies                act/pack4.mjs               data/<key>-bodies.json.gz (the same stretches' chest, shoulders and hips, their strokes kept: act/act4.py's) and data/<key>-answers.json (where a listener nods, chosen by what is
#                                                             said). Without them a chapter's lines have the bodies of step 3 and nobody answers
# A LINE SAID AGAIN:""")
one("for q in rows beds acts rows-held; do if has $q;","for q in rows beds acts rows-held bodies; do if has $q;")
one("""if [ ! -f "$R/assets/faces-$K.json" ]; then echo "the game has no""","""if [ -f "$W/bodies.json" ] && [ -f "$W/acts.json" ]; then N=$F/data/$K-answers.json; [ -f "$N" ] || { N=$W/answers.json; echo '{}' > "$N"; }; node "$F/act/pack4.mjs" "$W/bodies.json" "$N" "$W/faces-$K.json" "$W/faces4.json"; mv "$W/faces4.json" "$W/faces-$K.json"; fi
if [ ! -f "$R/assets/faces-$K.json" ]; then echo "the game has no""")
open(sys.argv[2],'w',encoding='utf-8').write(s)
