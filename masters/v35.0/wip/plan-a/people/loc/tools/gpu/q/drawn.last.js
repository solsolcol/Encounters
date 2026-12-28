/* (drawn.js's answer, one line for drawn.py) */
(() => { const D = window.__drawn; return 'DRAWN ' + JSON.stringify({ drawings: D.drawings, things: D.things, places: D.places, bad: [...D.bad].sort((a, b) => (a[0] < b[0] ? -1 : 1)) }); })()
