R='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/tree/'
p=R+'tools/patchthree.mjs'; s=open(p,encoding='utf-8').read()
def ed(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
ed("""function setValueV1fArray( gl, v ) {

	if ( listKept( this, v ) ) return;
	gl.uniform1fv( this.addr, v );
` },""","""/* the same asked of a list of vectors or colours as they stand, before anything is copied out of them (what is sent is kept in single precision, so that is what each is held against) */
function vectorsKept( uniform, v, size ) {

	const k = uniform.kept, n = uniform.size, f = v[ 0 ];
	if ( k === undefined || k.length !== n * size || v.length < n || typeof f !== 'object' || f === null ) return false;

	if ( size === 3 && f.isVector3 === true ) {

		for ( let i = 0, o = 0; i < n; i ++, o += 3 ) { const e = v[ i ]; if ( k[ o ] !== Math.fround( e.x ) || k[ o + 1 ] !== Math.fround( e.y ) || k[ o + 2 ] !== Math.fround( e.z ) ) return false; }
		return true;

	}

	if ( size === 3 && f.isColor === true ) {

		for ( let i = 0, o = 0; i < n; i ++, o += 3 ) { const e = v[ i ]; if ( k[ o ] !== Math.fround( e.r ) || k[ o + 1 ] !== Math.fround( e.g ) || k[ o + 2 ] !== Math.fround( e.b ) ) return false; }
		return true;

	}

	if ( size === 4 && f.isVector4 === true ) {

		for ( let i = 0, o = 0; i < n; i ++, o += 4 ) { const e = v[ i ]; if ( k[ o ] !== Math.fround( e.x ) || k[ o + 1 ] !== Math.fround( e.y ) || k[ o + 2 ] !== Math.fround( e.z ) || k[ o + 3 ] !== Math.fround( e.w ) ) return false; }
		return true;

	}

	return false;

}

function setValueV1fArray( gl, v ) {

	if ( listKept( this, v ) ) return;
	gl.uniform1fv( this.addr, v );
` },""")
ed("ours: `function setValue${k}Array( gl, v ) {\\n\\n\\tconst data = flatten( v, this.size, ${n} );\\n\\n\\tif ( listKept( this, data ) ) return;\\n\\t${call};\\n` })),",
   "ours: `function setValue${k}Array( gl, v ) {\\n\\n${k === 'V3f' || k === 'V4f' ? `\\tif ( vectorsKept( this, v, ${n} ) ) return;\\n` : ''}\\tconst data = flatten( v, this.size, ${n} );\\n\\n\\tif ( listKept( this, data ) ) return;\\n\\t${call};\\n` })),")
open(p,'w',encoding='utf-8').write(s); print('ok')
