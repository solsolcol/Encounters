# The map round Aljunied station (R52, R54)

`aljunied.osm`: OpenStreetMap's data for lat 1.3130 to 1.3200, lon 103.8795 to 103.8865 (about 780 m square round the
station), fetched 6 Dec 2026 from api.openstreetmap.org. Map data © OpenStreetMap contributors, under the Open Database
Licence (ODbL 1.0, opendatacommons.org/licenses/odbl): openstreetmap.org/copyright. The contributors' account names, ids,
changesets and edit times are taken out of this copy; the roads, buildings and their tags are as fetched.

`city.py` reads it into the game's frame (the café's front centre at (0, 3), x along Lorong 25A to the south, z out of the
café's door to the west: the transform of docs/research/V30.0-ALJUNIED.md) and writes the city the chapter draws round the
street (masters/v30.0/parts/b_world.js, THE CITY ALL ROUND). The game credits the map in its credits panel.
