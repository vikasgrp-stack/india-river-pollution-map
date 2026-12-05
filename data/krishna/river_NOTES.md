# Krishna river line — notes

## What this file is

The Krishna centreline (`krishna_river.geojson`, single LineString) and
the 10 km corridor buffer (`krishna_corridor_buffer.geojson`, single
Polygon), built from OpenStreetMap relation **337204**.

## How it was built

- Nominatim search "Krishna River" returns osm_id 337204 (relation,
  type=waterway, waterway=river, name "Krishna").
  (Nominatim "Krishna" alone also returns the relation first, ahead of
  villages named Krishna.)
- The Overpass API returned HTTP 406 for earlier river builds (Hindon,
  Sabarmati, Chambal), so the relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/337204/full`
  — HTTP 200, 917,887 bytes, **49 ways, 4,628 nodes**, saved as
  `raw/osm_krishna_relation.xml`.
- Build script `work/build_river_krishna.py` (adapted from the Chambal
  `build_river_chambal.py`): parses the XML, chains the **45 main_stream**
  member ways by shared endpoints, projects to Lambert Azimuthal
  Equal-Area centred on the river centroid, builds the 10 km buffer.
  Result: **main chain of 42 ways, no gaps**, simplified to 1,415 points.
  Stats in `work/river_stats.json`.

## The delta distributaries — excluded, honestly

- The relation has **4 side_stream members** (1467228730, 1467228731,
  204417990, 987791352), excluded: tributary/anabranch segments, not
  the main stem.
- Three further **main_stream** ways near the mouth do NOT chain onto
  the main line: way 1528967478 (15 pts, 80.8403E/16.1815N →
  80.8724E/16.1266N), way 987791353 (33 pts, 80.8619E/16.1260N →
  80.8734E/15.8460N) and way 204418031 (27 pts, 80.8953E/15.8810N →
  81.0039E/15.7637N). These are the **western delta distributaries**
  around Hamsaladeevi. Way 1528967478 starts exactly ON the main line
  (distance 0.0°) — it branches off the main stem just downstream of
  Vijayawada — but it joins the main stem at a mid-way node, not at a
  way endpoint, so endpoint chaining cannot attach it; and the three
  ways are separated from each other by 1.1 km and 4.5 km gaps and from
  the main chain's end by ~27 km. No straight-line connectors were
  invented across those gaps (Chambal convention). The built line is
  therefore the main stem to its **eastern mouth** at (81.1336E,
  15.9701N); the western distributaries are not drawn.
- **Coordinator flag:** the sibling towns worker's
  `work/krishna_centreline.json` (4,537 pts, ending 81.0039E/15.7637N)
  concatenates all four chains, i.e. it bridges those gaps with
  straight segments including a ~27 km jump across the delta. That file
  is the towns worker's working file, not this river file; the two
  centrelines differ in the delta only, and town-distance results for
  Vijayawada-area towns should be checked against the main-stem line
  in `krishna_river.geojson` where they are borderline.

## Length — an honest discrepancy (OSM is SHORTER than published)

- **OSM centreline as built: 1,362.9 km** (LAEA).
- Published figure: **~1,400 km** (cKrishna / cGanga / NRCD, Krishna
  River at a Glance, 2024: "Spanning approximately 1,400 kilometres";
  the KSPCB action plan says "almost 1,300 kilometre").
- The 37 km gap is NOT resolved here. Possible contributors: the
  published 1,400 km is an approximation ("approximately"), and the
  published figures themselves span 1,300–1,400 km; the OSM line
  follows the main stem only and excludes the western distributaries
  (which run in parallel and would not add main-stem length anyway).
  The file reports 1,362.9 km and states the published ~1,400 km here
  rather than forcing a match.

## Identity (verified)

- Origin: Mahabaleshwar, Satara district, Maharashtra, Western Ghats.
  Start of the built line: (73.6380261, 17.9887184).
- Mouth: Bay of Bengal near Hamsaladeevi, Krishna district, Andhra
  Pradesh (eastern distributary mouth of the built line:
  81.133604, 15.9700556).
- Length (published): ~1,400 km; catchment: 258,948 sq km (RAG 2024);
  states: Maharashtra, Karnataka, Telangana, Andhra Pradesh.
- Course (upstream → downstream): Mahabaleshwar → Wai → Karad →
  Sangli → Jamkhandi / Rabakavi-Banahatti → Gadwal → Kurnool
  (Tungabhadra confluence) → Srisailam → Nagarjuna Sagar → Vijayawada
  (Prakasam Barrage) → Bay of Bengal.
- Major tributaries: Bhima, Tungabhadra, Musi, Koyna, Panchganga,
  Ghataprabha, Malprabha, Dindi, Haliya, Paleru, Munneru (folded in as
  groups in the drains/STPs files, not drawn here).
- Buffer area: **23,926 km²**.

## Gaps

- The ~1,400 km vs 1,362.9 km length discrepancy above is unresolved
  (published figures themselves span 1,300–1,400 km).
- The river line is the OSM centreline; it is not a surveyed channel
  and carries no flow or width data.
- The western delta distributaries (3 main_stream ways, 75 pts) are
  excluded as described above; the built mouth is the eastern
  distributary mouth, not the Hamsaladeevi mouth.
- The built mouth (81.1336°E, 15.9701°N) has not been ground-checked
  against a gazetteer coordinate for the Krishna mouth; the OSM end is
  taken as the mouth as mapped.
