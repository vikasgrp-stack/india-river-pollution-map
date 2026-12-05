# Mahi river line — notes

## What this file is

The Mahi centreline (`mahi_river.geojson`, single
LineString) and the 10 km corridor buffer
(`mahi_corridor_buffer.geojson`, single Polygon), built from
OpenStreetMap relation **11891250**.

## How it was built

- Relation found via **Nominatim** search ("Mahi River" →
  relation 11891250, name "Mahi River", type=waterway,
  waterway=river, wikidata Q542539, wikipedia en:Mahi River).
  Bounding box 22.21–23.92N / 72.77–75.03E. The relation id
  is the Nominatim result, verified against the relation tags
  in the fetched XML, not a guess.
- The relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/11891250/full`
  — HTTP 200 on the first try, 251,539 bytes, **8 ways, 1,283
  nodes**, saved as `raw/osm_mahi_relation.xml` in this
  directory. Overpass was not needed (the OSM API worked);
  no Overpass call was made.
- Build script `build_river.py` (adapted from the Betwa
  `build_river_betwa.py`): parses the XML, chains the
  un-roled member ways, projects to Lambert Azimuthal
  Equal-Area centred on the line centroid (74.0576E /
  23.1455N), builds the 10 km buffer. Result: **one continuous
  chain of 8 ways, 1,283 points**, from near Minda village,
  south of Sardarpur, Dhar district, Madhya Pradesh, to the
  Gulf of Khambhat near Kathana, Anand district, Gujarat.
  Stats in `river_stats.json`.

## Chaining facts, recorded honestly

1. **All 8 member ways carry NO role.** There are no
   role=main_stream, role=side_stream or any other roled
   members. The un-roled ways ARE the main stem.
2. **No tolerance joins were needed.** The 8 ways chain
   end-to-end by exact endpoint matching, forming a single
   chain on the first pass. No straight connector segment was
   added anywhere.
3. **No splice.** No two ways overlap the same reach.
4. **No exclusions.** There are no island loops and no
   side-stream ways in this relation — all 8 members are used.
5. **One 2-point tunnel segment is kept.** Way 202929898
   (layer=-1, tunnel=yes, 0.1 km, 2 points) joins the two long
   upper-course ways 174083476 and 202929899 at
   74.5472E/23.6280N. It is part of the main stem, not a
   side channel, and is included in the chain.
6. Simplification: 1,283 raw points → 617 points (simplify
   tolerance 0.0005 deg, as in the other river builds).
   Simplification shortens the drawn line slightly (555.3 km
   raw → 554.1 km at 0.0005 deg); the recorded centreline
   length (555.3 km) is the full-resolution LAEA length, not
   the simplified length. Sinuosity vs the source-to-mouth
   straight line (236.9 km geodesic) is 2.34 — high, but this
   is the Mahi's real shape, not a chaining error: the river
   runs ~262 km north from its source to ~23.92N (the
   northernmost point, near Banswara), then turns and runs
   ~294 km south-west to the Gulf of Khambhat, a giant U-turn
   that makes the straight-line distance short relative to
   the course length. The line follows the published course
   (north through MP, U-loop in the Vagad region of
   Rajasthan, south-west through Gujarat past Vadodara to
   Khambhat).

## Mapped stretch — whole river, no clipping

The relation covers the whole river, so the full chained line IS the
mapped stretch:

- **FROM** — (75.0254E, 22.6350N), near Minda village, just
  south of Sardarpur, Dhar district, Madhya Pradesh (the
  source). The published source is Minda village, Dhar
  district, on the northern slopes of the Vindhyas at ~500 m
  elevation, just south of Sardarpur (Wikipedia en:Mahi
  River, read 28 Nov 2026: "The Mahi River originates near
  Minda village, which is situated in Dhar district of Madhya
  Pradesh"; "rises in the western Vindhya Range, just south of
  Sardarpur"). The OSM headwaters end sits at the end of the
  mapped headwaters stream in exactly that area (Sardarpur
  town is at ~22.66N/74.98E), and the course confirms it is
  the right stream: it runs north from the Vindhya foothills
  exactly as published. Note the published origin coordinates
  quoted in some secondary sources (22°35′N, 74°58′E) are
  ~4 km west of the OSM line start — well within headwaters
  mapping tolerance, and the OSM start is the end of the
  mapped stream, not a surveyed spring.
- **TO** — (72.7661E, 22.2129N), at the Gulf of Khambhat near
  Kathana, Anand district, Gujarat (the mouth). The published
  mouth is the Gulf of Khambhat near Kathana railway station,
  Anand district (Wikipedia infobox, read 28 Nov 2026). The
  OSM line ends at the estuary mouth in exactly that area.

## Length discrepancy — recorded honestly

| | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| Whole river (mapped) | **555.3 km** | **583 km** | −27.7 km (−4.7%) |

- The published 583 km is the Central Water Commission
  figure: 167 km in Madhya Pradesh, 174 km in Rajasthan,
  242 km in Gujarat. Sources: Patel et al., Journal of
  Rangeland Science 2010 ("Total length of the Mahi River is
  583 Km. Out of which 167 km in Madhya Pradesh, 174 km in
  Rajasthan and 242 km in Gujarat"); CWC-based summaries
  (e.g. aspirant.academy Mahi River guide, read 28 Nov 2026:
  "The river reaches the Gulf of Khambhat after a total course
  of 583 km"; "The CWC places its origin on the northern slope
  of the Vindhyas, near Sardarpur in Dhar district"). 583 km
  is the figure used.
- **Conflicting published figure:** the Wikipedia infobox
  (en:Mahi River, read 28 Nov 2026) says "Length 580 km
  (360 mi) approx." — 3 km shorter than the CWC figure, and
  the article text says "after about a 360-mile (580-km)
  course". The 580 km figure is recorded here, not used.
- The gap vs 583 km (−4.7%) runs the OPPOSITE way from the
  other rivers' OSM-vs-published gaps (Betwa +6.5%, Mahanadi
  +5.4%, Periyar +6.9%, Narmada +5.4% — OSM longer than
  published). A shorter OSM line is consistent with the
  headwaters and the wide estuary mouth being mapped more
  coarsely than the surveyed course, and with the published
  figure tracing the full meandering channel including the
  estuary reach; it is NOT a chaining error: the chain is a
  single sequence of 8 ways joined by exact endpoint matching
  with zero tolerance connectors, no splice and no exclusions;
  the simplified line still measures 554.1 km (so the gap is
  not a node-density artefact); the line ends at the published
  mouth and starts at the published source area, and follows
  the published course shape (north through MP, U-loop in
  Rajasthan, south-west through Gujarat). The published 583 km
  is a surveyed course length whose measurement convention
  (how the estuary and the headwaters are traced) is not
  stated.
- The 555.3 km figure is used as the centreline length, with
  this discrepancy flagged, not smoothed away.

## Dams on the course

The line passes the Mahi Bajaj Sagar and Kadana dam reaches
on the Rajasthan–Gujarat stretch as mapped (the OSM
centreline traces a single channel through them); no special
handling was needed — the ways chain exactly there like
everywhere else.

## Corridor buffer

10 km buffer around the centreline in LAEA: **10,215 km²**.
Used for the corridor population in `population.json`.

## Overlap check — other rivers

Not part of this worker's scope (river geometry + corridor
population only). The Mahi flows to the Gulf of Khambhat and
shares no course with any other mapped river; the Sabarmati
is the neighbouring Gulf of Khambhat river but the two
centrelines do not overlap. No other river's files were
touched.
