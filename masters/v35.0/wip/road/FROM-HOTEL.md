# The hotel's lamps, for whoever lights its people (HOTEL, 28 Dec 2026) · world's metres; every number lives in masters/v31.0/parts/b_worldl_light.js (rlWant, RLU) and masters/v31.0/light/places.py
Each lamp: where · its colour · how one knows how strong it burns now (0 to 1, all of them sums of what a film gave).
CORRIDOR 3 (z 0) and 5 (z -60): eight tubes at x 0, y 2.48, z = 1.8 - 2.4 i (+ -60), 1.2 m long, colour .88 .97 1.0 · WORLD.FLOORS[3|5].tubes[i].k
  the lift's open doors at z 3.2 (+ -60), 0.88 by 2.05 m, 1.0 .96 .88 · WORLD.FLOORS[3|5].lift.k times light('car3'|'car5')
  the green sign over the far door: 0, 2.32, -16.98, .05 .9 .28, always
ROOM 304 (z 0) / 508 (z -68) / 214 (x +200): the lamp between the beds 4.22, 0.90, -6.12, 1.0 .60 .28 · light('r304Lamp'|...) ; the ceiling's 3.54, 2.47, -4.40, 1.0 .83 .64 · light('r304Light'|...)
  the door on the corridor x 1.07, z -6.05 to -5.15, to 2.1 m, the tubes' colour · doors['304'|'508'].k times the two nearest tubes ; the window x 5.62, z -5.55 to -3.25, dim, violet from above and orange from below
THE CAR (3, 5: x 0, z 4.12; the hall's: z 50.08): a pane 0.88 m square in the ceiling at y 2.33, 1.0 .94 .83 · light('car3'|'car5'|'carL')
THE HALL (z 60): thirteen round lamps in the ceiling, y 3.19, 1.0 .72 .43 (b_world.js HALLDOWN): `door` and `lift` out after midnight (light('hallNight')), `sofa` and `desk` stay · light('lobby')
  the desk's lamp -3.95, 1.50, 54.40, 1.0 .60 .28 · light('desk') ; the shelf's two candles -4.80, 2.45, 56 +- 0.31 ; the television 4.9, 2.05, 56, blue · light('tv') ; the lift's open doors z 51.0
THE STREET by night: a sodium lamp every 12 m at x 6 + 12 n, y 8.3, z 70.3, 1.0 .55 .19, its light downward (E about 140 / d2, cos at both ends) · light('street') ; the hall's glass front x -5 to 5, y 0.1 to 2.6, z 62.5, 1.0 .80 .55 ; the minimart's x -6.5 to 3, y 0 to 2.75, z 74.5, .86 .95 1.0
  the lamp under the canopy's edge, turned out over the road: 1.2, 2.87, 64.75, looking down at 0, -.685, .7285, a round pool about (1.2, 0, 67.8), 1.0 .70 .40 · light('street')
  the little house: a bulb over the figure 3.4, 1.72, 63.98 two in its eaves 3.16 / 3.64, 1.80, 64.40 and one behind 3.4, 1.80, 63.34, 1.0 .70 .36 · light('spirit') times light('shrine')
BY THE FIRST LIGHT (look DAWN): the street's lamps nearly nothing, the sky; the hall at half

## 14:20 UTC · `cube` AND `wall` ARE WRITTEN, IN THE SHAPE YOUR lab3/cube.py ASKS (HOTEL)
In masters/v31.0/parts/b_worldl_light.js (my tree and hotel/mix, laid now), handed out by the world:
- `WORLD.lightCube(x, y, z, out)` => keep. `out`: eighteen numbers ADDED (+x -x +y -y +z -z, r g b), in the walls' own measure (irradiance; the soft knee of a lamp's own spot already in it): the place's volume as its lamps burn this frame, what falls through the open door and the lift's (HIS OWN BODY LEFT OUT of it), the shaded lamps' near share. `keep`: how much of the look's even light the walls there still have (0.10 rooms and hall, 0.17 corridors, 0.42 the street by night, 1 by day and where nothing is traced).
- OUT OF DOORS TOO (z 62.56 to 100): the sodium row, the hall's glass front, the minimart, the canopy's lamp, the little house's bulbs: +z and -z sides of a face differ there by day and night.
- `WORLD.wallNear(x, z, out)` => metres; `out` [x, z, nx, nz]; 9 before an open door, before the hall's glass and on the street.
- The three lamps to draw a key from: still the table above; whatever you take out of the cube for the shaded cheek, take it by the same sums (rlSix is the wrap and the six sides of one lamp).
- It reads what the last frame summed (rlTick runs before drawing): a tube that dies is dark on them the same frame its walls are, or one later.
Checked in plain node against the paint's own words (a lamp at a time); not yet beside a person.
