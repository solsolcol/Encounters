import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/patchthree.mjs',[
# the words at the top
("   `npm run build` runs it before esbuild bundles three.",
"""   WHO STANDS IN FRONT IS DRAWN FIRST. three draws the solid things in the order their materials were made: the room before the person in it, for a person lands last. So every point a person covers was first painted as wall, glass and street, and then painted
     over: in the finale's close shots 1.5 to 3.4 times over for each point seen, 1.2 where the people are drawn first (counted, tools/gpu/q/overdraw.js). Now a body with bones is drawn before the rest, and a thing may say its own place: `encFirst` on it, lower is
     sooner (a body is -2, everything else 0; -3 for a glass that draws a picture of its own, so that picture is made before the frame is begun and not in the middle of it, which a phone's card pays for with the whole frame stored and fetched again). The picture is
     the same to the point: solid things hide one another by their depth, never by their turn. Where that does not hold (a solid thing in the same list that takes no depth, keeps none, or adds itself to what is there), that whole drawing keeps three's own order.
     A phone or a card that leaves out what stands behind (all but Apple's do it only for what is drawn after) is spared the rest

   `npm run build` runs it before esbuild bundles three."""),
("  { what: 'a two-sided see-through thing turned over is not a new material',",
"""  { what: 'who stands in front is drawn first: the list begun',
    orig: '\\t\\trenderItemsIndex = 0;\\n\\n\\t\\topaque.length = 0;\\n',
    ours: '\\t\\trenderItemsIndex = 0;\\n\\t\\tranked = plain = false;      // encounters v34.0 (tools/patchthree.mjs)\\n\\n\\t\\topaque.length = 0;\\n' },
  { what: 'its place in the list',
    orig: '\\tconst opaque = [];\\n\\tconst transmissive = [];\\n\\tconst transparent = [];\\n',
    ours: `\\tconst opaque = [];
\\tconst transmissive = [];
\\tconst transparent = [];

\\t/* encounters v34.0 (tools/patchthree.mjs): WHO STANDS IN FRONT IS DRAWN FIRST: each solid thing's own place among those of one renderOrder. \\`plain\\`: something here is painted by its turn and not by its depth, so the whole drawing keeps three's order */
\\tlet ranked = false, plain = false;

\\tfunction placeOf( item, object, material ) {

\\t\\titem.first = 0;
\\t\\tif ( object.renderOrder !== 0 ) return;
\\t\\tif ( material.depthTest !== true || material.depthWrite !== true || material.colorWrite !== true || material.blending > 1 || material.stencilWrite === true || material.depthFunc !== 3 ) { plain = true; return; }      // (blending 0, 1: none, the plain one. depthFunc 3: LessEqualDepth)
\\t\\tconst own = object.encFirst;
\\t\\titem.first = own !== undefined ? own : object.isSkinnedMesh === true ? - 2 : 0;
\\t\\tif ( item.first !== 0 ) ranked = true;

\\t}

\\tfunction painterFirst( a, b ) {

\\t\\treturn a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || a.first - b.first || a.material.id - b.material.id || a.materialVariant - b.materialVariant || a.z - b.z || a.id - b.id;

\\t}
` },
  { what: 'each solid thing given it',
    orig: '\\t\\t\\topaque.push( renderItem );\\n',
    ours: '\\t\\t\\tplaceOf( renderItem, object, material );      // encounters v34.0 (tools/patchthree.mjs)\\n\\t\\t\\topaque.push( renderItem );\\n' },
  { what: 'and the list laid by it',
    orig: '\\t\\tif ( opaque.length > 1 ) opaque.sort( customOpaqueSort || painterSortStable );\\n',
    ours: '\\t\\tif ( opaque.length > 1 ) opaque.sort( customOpaqueSort || ( ranked === true && plain === false ? painterFirst : painterSortStable ) );      // encounters v34.0 (tools/patchthree.mjs)\\n' },
  { what: 'a two-sided see-through thing turned over is not a new material',"""),
])
