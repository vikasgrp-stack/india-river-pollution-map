# Ganga river line — notes (vikas.singh.76, 2026-12-06)

`data/ganga/ganga_river.geojson` is the rendered river layer
(`RIVERS.ganga.files.river` in app.js; the whole FeatureCollection is
drawn as one blue line, so a new feature needs no code change). It
holds three features: Ganga main stem, Hooghly branch, and the
Jalangi tributary (added 2026-12-06).

## Jalangi feature (added 2026-12-06)

- Source: OpenStreetMap relation 1383232 (Jalangi), single member
  way 95894946 (`main_stream`, tags `waterway=river`, `name=Jalangi`,
  `wikipedia=en:Jalangi River`, `wikidata=Q2561276`). Fetched via the
  OSM API (`api.openstreetmap.org/api/0.6/relation/1383232/full.json`),
  coordinates rounded to 5 decimals per the file's convention.
- Trace: the FULL channel, Padma offtake at Char Madhubona
  (88.39522, 24.37728) to the Bhagirathi confluence at Swarupganj
  (88.38149, 23.41228) — 1,763 vertices, ~273 km along the meandering
  channel (the ~233 km figure in the literature is the straighter
  measure). Largest gap between consecutive vertices is 1.65 km, the
  first segment at the offtake where OSM nodes are sparse; no
  connector was invented.
- Checks against repo data: NWMP station 2514 (23.410706, 88.456898)
  sits 23 m from the line; the line ends 67 m from the repo
  confluence figure (23.412005, 88.380906, recorded in the backlog
  2026-11-28 entry). The mouth figure used is the Wikipedia article
  text / repo figure (Swarupganj, 23.4117, 88.3806), NOT the article
  infobox coordinate (23.48972, 88.48250), which sits north of
  Krishnanagar and contradicts the article's own text.
- Caveat: the Jalangi's upper reach is moribund/dead in places (9.1 km
  erased from the map, 41.9 km dead per the literature). The line
  follows the channel as OSM maps it — no reach was deleted and no
  gap was bridged, per the repo convention of leaving gaps open
  rather than inventing connectors (cf. the 10.6 km Farakka gap in
  the Ganga line). If OSM later splits the dead reaches out of the
  main_stream way, this feature should be re-cut to match.
- Why it was missing: until now the file had only the Ganga main stem
  and the Hooghly, so station 2514 (added 2026-11-28) plotted with no
  river drawn beneath it and the Bhagirathi–Jalangi confluence at
  Mayapur/Nabadwip was not drawn. This is the repo's first tributary
  river line; no tributary line exists for any other river yet.
