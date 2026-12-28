# mend28.py <folder>/ : people first too only where a chapter asks for it (render.frontFirst: true, metres, or 'people'): a chapter that says nothing keeps three's order whole
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/patchthree.mjs',[
("item.first = own !== undefined ? own : object.isSkinnedMesh === true ? - 2 : 0;","item.first = own !== undefined ? own : limit > 0 && object.isSkinnedMesh === true ? - 2 : 0;"),
("Now a body with bones is drawn before the rest, and a thing may say its own place:","Now, where the engine asks for it (`renderer.encFront`; main.js, `render: { frontFirst }`, a chapter's own word: one that says nothing keeps three's order whole, for where a skin and a thing meet to the last bit the last drawn is seen: 14 of 286 moments of thirteen older chapters had 1 to 6 such points of 1.3 million), a body with bones is drawn before the rest; and a thing may say its own place:"),
("     AND THE NEAR BEFORE THE FAR, where the engine asks for it (`renderer.encFront`, metres; main.js, `render: { frontFirst }`): the things that end nearer than that","     AND THE NEAR BEFORE THE FAR (`renderer.encFront` is how far, in metres): the things that end nearer than that"),
])
edit('src/main.js',[
("The people first is every chapter's, declared or not (tools/patchthree.mjs, where both are done). The same picture to the point\n","And the people before everything (tools/patchthree.mjs, where both are done); `'people'` asks for that alone. The same picture to the point\n"),
("return f === true ? FRONT_FIRST : f > 0 ? f : 0; }","return f === true ? FRONT_FIRST : f === 'people' ? 1e-6 : f > 0 ? f : 0; }"),
])
edit('docs/SEAMS.md',[
("PEOPLE FIRST is every chapter's, declared or not: a body with bones is drawn before the rest, and a thing may say its own place (`encFirst`; -3 asks for a picture of its own before the frame is begun).",
 "AND THE PEOPLE BEFORE EVERYTHING: a body with bones is drawn before the rest (`'people'` asks for that alone); a thing may say its own place, declared or not (`encFirst`; -3 asks for a picture of its own before the frame is begun)."),
])
edit('fixturetest.mjs',[
("The body is first always; with the seam the cup, the table, the shell, and the wall, which reaches past\n   the limit, last; without it three's order;","With the seam the body is first, then the cup, the table, the shell, and the wall, which reaches past\n   the limit, last; asked for the people alone, the body and then three's order; without it three's order;"),
("f({ render: { frontFirst: 60 } }) === 60 && was === 0;","f({ render: { frontFirst: 60 } }) === 60 && f({ render: { frontFirst: 'people' } }) === 1e-6 && was === 0;"),
("try { const A = ask(0), B = ask(25), odd =","try { const N = ask(0), A = ask(1e-6), B = ask(25), odd ="),
("const o = { said, people: A[0] === 'body shell far table cup',","const o = { said, nothing: N[0] === 'shell far table cup body', people: A[0] === 'body shell far table cup',"),
("back: Z[0] === A[0], picture: same(A[1], B[1]) && same(A[1], Z[1])","back: Z[0] === N[0], picture: same(A[1], B[1]) && same(A[1], Z[1]) && same(A[1], N[1])"),
("{ o, l: [A[0], B[0], D[0], Z[0]] };","{ o, l: [N[0], A[0], B[0], D[0], Z[0]] };"),
])
