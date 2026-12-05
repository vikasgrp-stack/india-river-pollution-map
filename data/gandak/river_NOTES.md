# Gandak river line — notes

## What this file is

The Gandak centreline (`gandak_river.geojson`, single
LineString) and the 10 km corridor buffer
(`gandak_corridor_buffer.geojson`, single Polygon), built from
OpenStreetMap relation **4839382** ("Narayani river",
wikidata Q849494, wikipedia en:Gandaki River) — **INDIAN
STRETCH ONLY**, from the India–Nepal border at Triveni to the
Ganga confluence at Sonepur/Hajipur.

## How it was built

- Relation found via **Nominatim** search ("Narayani River" →
  relation 4839382, name "Narayani river", type=waterway,
  waterway=river, alt_name "Bari Gandak; Narayani Nadi",
  destination "Ganga", wikidata Q849494, wikipedia
  en:Gandaki River). The Overpass API was unusable from this VM on
  28 Nov 2026 — plain `curl` POSTs to overpass-api.de returned
  HTTP 406, overpass.kumi.systems and overpass.private.coffee both
  returned HTTP 000 (connection failure) — so the relation id
  above is the Nominatim result, verified against the relation
  tags in the fetched XML, not a guess and not an Overpass result.
- The relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/4839382/full`
  — HTTP 200, 844,209 bytes, **112 ways, 4,106 nodes**, saved as
  `raw/osm_gandak_relation.xml` in `work/river/`.
- Build script `build_river_gandak.py` (adapted from the
  Son `build_river_son.py`): parses the relation XML, chains the
  9 Indian main_stream ways, clips at the published mouth,
  projects to Lambert Azimuthal Equal-Area centred on the line
  centroid (84.5111E / 26.5763N), builds the 10 km buffer.
  Result: **one continuous chain of 9 ways, 427 points** (423
  after the mouth clip), from the border at Triveni
  (83.8854E, 27.4334N) to the Ganga confluence at Sonepur
  (85.1893E, 25.6511N, clipped). Stats in `river_stats.json`.

## Main_stream vs side_stream — the Gandak is braided

The relation has 112 member ways: **14 role=main_stream** and
**98 role=side_stream**. The side_stream ways are the Gandak's
parallel braid channels; they are NOT the centreline and are not
in this file. Only the main_stream ways were used, and of those
only the 9 Indian ones (see below). A builder who chains all 112
ways would get a nonsense line.

## The relation covers more than the task's stretch — Nepal reach excluded

The 14 main_stream ways chain into three groups:

| group | ways | from | to | length (LAEA) |
|---|---|---|---|---|
| NEPAL reach — **excluded** | 25708647, 173960001, 44688760, 656598864 | Devghat (84.4220E, 27.7413N — the Trishuli confluence) | India–Nepal border at Triveni (83.8854E, 27.4334N) | 95.5 km |
| INDIAN reach — **this line** | 44689643, 404382513, 656611400, 656611393, 329076391, 329016885, 656598922, 878061921, 44690664 | border at Triveni | Ganga confluence at Sonepur | 298.6 km (clipped) |
| Dangling spur — **excluded** | 127655486 (15 pts, 1.5 km) | (84.1268E, 27.5663N) | (84.1189E, 27.5555N) | — |

- The Nepal reach (Devghat to the border) is outside the task
  scope (Indian stretch only) and is NOT in this line. Its
  southern end meets the Indian reach's northern end exactly at
  the border point (83.8854E, 27.4334N), verified by the build
  script.
- The spur, way 127655486, is a main_stream-tagged braid segment
  in the Nepal reach: its southern endpoint lies 0.12 km from
  the nearest main-chain vertex and its northern endpoint
  1.46 km away — it chains to nothing exactly. Excluded.
- Every joint in the Indian chain is an exact shared endpoint
  (0.0 m gap), verified by the build script's chaining — no
  tolerance joins were needed anywhere, no splice.

The 9 Indian ways (haversine lengths, border → mouth):

| way | name | from | to | km |
|---|---|---|---|---|
| 44689643 | Gandak River | (83.8854E, 27.4334N) | (83.8568E, 27.3555N) | 11.9 |
| 404382513 | — | (83.8568E, 27.3555N) | (83.8416E, 27.3028N) | 6.9 |
| 656611400 | — | (83.8416E, 27.3028N) | (83.9609E, 27.1886N) | 20.4 |
| 656611393 | — | (83.9609E, 27.1886N) | (83.9782E, 27.1688N) | 3.4 |
| 329076391 | — | (83.9782E, 27.1688N) | (84.1549E, 26.9592N) | 35.5 |
| 329016885 | — | (84.1549E, 26.9592N) | (84.4328E, 26.6929N) | 50.2 |
| 656598922 | Gandak | (84.4328E, 26.6929N) | (84.4476E, 26.5763N) | 14.2 |
| 878061921 | Gandak | (84.4476E, 26.5763N) | (84.5684E, 26.4848N) | 18.2 |
| 44690664 | Gandak | (84.5684E, 26.4848N) | (85.2048E, 25.6178N) | 142.6 |

## Mouth clip — a trim, not invented geometry

The OSM way 44690664 continues 4.3 km past the confluence
into the Ganga channel (its unclipped end is 85.2048E,
25.6178N). The published mouth (25.65250N, 85.18444E,
Wikipedia infobox) lies 0.52 km from the line. The line is
clipped at the point on it nearest the published mouth
(85.1893E, 25.6511N), 298.6 km along the line; the 4.3 km tail
is dropped. Unclipped length 302.9 km LAEA; clipped length
**298.6 km**.

## Length discrepancy — the 652 km figure is the TOTAL river, not the Indian stretch

| | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| Indian stretch (mapped, clipped) | **298.6 km** | **300 km** | −1.4 km (−0.5%) |

- The published 300 km is the Wikipedia figure for the Indian
  course (en:Gandaki River, read 28 Nov 2026): "The Gandak
  flows southeast 300 km (190 mi) across the Gangetic plain of
  Bihar state". Cross-checks for the Indian stretch: FMIS
  (Bihar WRD) gives **260 km in Bihar alone** (excluding the
  ~25 km UP border stretch in Maharajganj/Kushinagar);
  WII-GACMC (2022) gives **292 km from the Gandak Barrage to
  the confluence** (120 km middle zone + 172 km lower zone),
  i.e. ~302 km with the border-to-barrage reach — all
  consistent with 298.6 km.
- **The commonly cited ~652 km is the TOTAL river length and
  must NOT be compared with this line.** A Ganges-system note
  lists "Gandak – 652 km (405 miles)"; the Great Soviet
  Encyclopedia gives 650 km. Other published totals: Wikipedia
  infobox **814 km** (whole Gandaki/Narayani from the Nhubine
  Himal Glacier), Britannica **765 km**, FMIS/SciELO **640 km**,
  and ~630 km in many Indian references. The spread (630–814
  km) reflects different source definitions (Kali Gandaki
  headwaters vs Devghat) and measurement conventions; the
  Indian-stretch figure (300 km) is the only one comparable
  with this line, and it agrees to within 0.5%.
- Simplification: 423 raw points → 232 points (simplify
  tolerance 0.0005 deg, as in the other river builds).
  Simplification shortens the drawn line negligibly (298.6 km
  raw → 298.4 km simplified); the recorded centreline length
  (298.6 km) is the full-resolution LAEA length, not the
  simplified length. Sinuosity vs the border-to-mouth straight
  line (236.8 km geodesic) is 1.26 — low, as expected for a
  braided plains river that runs fairly straight SE.

## Mapped stretch — Indian stretch, no clipping at the top

- **FROM** — (83.8854E, 27.4334N), the India–Nepal border at
  Triveni. The line starts 2.0 km from Valmikinagar village
  (Nominatim 27.4301N, 83.9057E) and 1.6 km from Triveni
  approx. (83.90E, 27.44N; no Nominatim hit for "Triveni").
  The Gandak Barrage stands at Valmikinagar (Bhaisalotan);
  no separate barrage coordinate was verified, so no sub-km
  barrage distance is asserted — the village point (2.0 km
  from the line) is the landmark.
- **TO** — (85.1893E, 25.6511N), at the Ganga confluence at
  Sonepur/Hajipur (clipped to the published mouth, 0.52 km
  from the line before clipping).

Landmark checks (distance from the clipped line, 28 Nov 2026,
Nominatim points in `work/river/raw/geocode_gandak_raw.json`):
Valmikinagar village 2.0 km; Bagaha town 4.4 km; Sonepur town
3.5 km; Hajipur city 1.6 km. **Harinagar station 25.0 km** —
the mill town is nowhere near the main stem (see
`industries_NOTES.md` §9: Harinagar Sugar Mills is excluded
from the industries layer partly on this distance).

## Corridor buffer

10 km buffer around the (clipped) centreline in LAEA:
**5,810 km²**. Used for the corridor population in
`population.json`. (The naive 20 km × 298.6 km strip would be
~5,970 km²; the buffer is slightly smaller where the river's
meanders make it overlap itself.)

## Priority / water quality — not verified in this layer

The task brief describes the Gandak as CPCB Priority IV–V
(2024 data: Priority IV). Context only, from the Bihar MPR
Nov 2025: the Gandak was Priority V on 2018 and 2019/2021
data (stretch Sonepur to Gopalganj, CPCB 2018 concept plan)
and **Priority IV on 2024 data** (Bihar MPR Nov 2025). The WQ
worker owns the water-quality figures; nothing here is a WQ
finding of this layer.

## Overlap check — Ganga (and Yamuna)

`grep -ri "gandak"` over `data/ganga/` (all .csv, .json, .md)
and `data/yamuna/`, run 28 Nov 2026. **Zero matches in
either** — unlike the Son, which has 16 Sone drains already
rowed in the Ganga file, the Gandak has NO presence in the
Ganga dataset at all. Consequences for the coordinator:
- The Gandak's drains/STPs/towns are NOT already rowed
  anywhere in the Ganga file; nothing needs de-duplicating
  against it.
- Sonepur (the mouth town) and Hajipur are not in the Ganga
  `people.csv` on a Gandak basis — the towns worker should
  not assume a Ganga row exists for them.
- No files in `data/ganga/` or `data/yamuna/` were touched.
