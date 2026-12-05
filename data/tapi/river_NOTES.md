# Tapi river line — notes

## What this file is

The Tapi centreline (`tapi_river.geojson`, single
LineString) and the 10 km corridor buffer
(`tapi_corridor_buffer.geojson`, single Polygon), built from
OpenStreetMap relation **6048892**.

## How it was built

- Overpass API query `relation["name"="Tapi"]["waterway"="river"]`
  returns exactly one relation: **6048892** (name "Tapi",
  name:en "Tapti River", type=waterway, waterway=river, wikidata
  Q707056, wikipedia en:Tapti River). (Note: plain `curl` POSTs to
  overpass-api.de returned HTTP 406 from this VM; the same query
  succeeded via Python urllib with an explicit User-Agent — the
  relation id above is the Overpass result, not a guess.)
- The relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/6048892/full`
  — HTTP 200, 904,297 bytes, **27 ways, 4,552 nodes**, saved as
  `raw/osm_tapi_relation.xml` in this directory.
- Build script `build_river_tapi.py` (adapted from the
  Mahanadi `build_river_mahanadi.py`): parses the XML, chains the
  role=main_stream member ways, projects to Lambert
  Azimuthal Equal-Area centred on the line centroid (75.4893E /
  21.4131N), builds the 10 km buffer. Result: **one continuous
  chain of 26 ways, 4,544 points**, from Multai (Betul district,
  Madhya Pradesh) to the Gulf of Khambhat near Hazira / Dumas
  (Surat district, Gujarat). Stats in `river_stats.json`.

## Chaining facts, recorded honestly

1. **Members DO carry role tags.** 26 ways are role=main_stream,
   1 way is role=side_stream.
2. **No tolerance joins were needed.** The 26 main_stream ways
   chain end-to-end by exact endpoint matching, in member order,
   forming a single chain on the first pass — the cleanest
   chaining of any river in this program so far (Mahanadi needed
   two sub-kilometre connectors; Periyar/Narmada/Subarnarekha
   needed joins too). No straight connector segment was added
   anywhere.
3. **No splice, no island loop.** No two main_stream ways overlap
   the same reach, and no way has both endpoints on another way.
4. **One side_stream way excluded.** Way 755704118 (unnamed,
   10 pts) is a parallel trace of the same short reach as
   main_stream way 755704116 (11 pts): identical endpoints
   (72.9090714E/21.2599412N → 72.8927851E/21.2370624N, just
   upstream of Surat). Measured in LAEA the side_stream trace is
   3.17 km against 3.27 km for the main_stream trace of the same
   reach. Excluded; the chain follows 755704116. Including both
   would have double-counted ~3.2 km.
5. Simplification: 4,544 raw points → 978 points (simplify
   tolerance 0.0005 deg, as in the other river builds).
   Simplification shortens the drawn line slightly (792.9 km raw
   → 788.2 km at 0.0005 deg); the recorded centreline length
   (792.9 km) is the full-resolution LAEA length, not the
   simplified length. Sinuosity vs the source-to-mouth straight
   line (578.6 km geodesic) is 1.37 — plausible for a river that
   runs almost due west with broad meanders across the Deccan
   and the Gujarat plains.

## Mapped stretch — whole river, no clipping

The relation covers the whole river, so the full chained line IS the
mapped stretch:

- **FROM** — (78.1966E, 21.7020N), near Multai, Betul district,
  Madhya Pradesh (the source). The published source point is
  21°47′N / 78°15′E (21.7833N, 78.25E) at ~752 m elevation —
  the OSM headwaters end sits ~10.6 km west-south-west of that
  point, at the end of the mapped headwaters stream. The course
  confirms it is the right stream: it runs west from the Satpura
  hills exactly as published.
- **TO** — (72.6595E, 21.0545N), in the Gulf of Khambhat near
  Hazira / Dumas, Surat district, Gujarat (the mouth). The
  published mouth is Dumas, Surat — the OSM line ends ~2.8 km
  from Dumas, an exact match for an estuarine mouth (the river
  forms an estuary, not a delta).

## Length discrepancy — recorded honestly

| | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| Whole river (mapped) | **792.9 km** | **724 km** | +68.9 km (+9.5%) |

- The published 724 km is consistent across independent sources:
  Wikipedia's infobox (en:Tapti River, read 28 Nov 2026) says
  "724 km (450 mi) approx.", and the CWC / India-WRIS Tapi Basin
  report (Central Water Commission + National Remote Sensing
  Centre) states "the total length of this west flowing river
  from its origin to its out fall into the sea is 724 km"
  (basin 65,145 km²; source Multai, 752 m; first 282 km in
  Madhya Pradesh). There is no competing published figure in the
  700–730 km range — 724 km is the figure.
- The gap (+9.5%) is larger than the other rivers' OSM-vs-
  published gaps (Mahanadi +5.4%, Periyar +6.9%, Narmada +5.4%)
  but is NOT a chaining error: the chain is a single sequence of
  26 ways joined by exact endpoint matching with zero tolerance
  connectors, no splice and no excluded loop; the simplified line
  still measures 788.2 km (so the gap is not a node-density
  artefact); the line ends within ~2.8 km of the published mouth
  and starts ~10.6 km from the published source, and follows the
  published course shape (westward through Burhanpur, Bhusawal,
  Jalgaon, the Ukai reservoir, Surat). An independent OSM-based
  measure agrees with ours: waterwaymap.org lists the Tapi at
  **793 km** from OSM data — within 0.1 km of the 792.9 km
  computed here. The published 724 km is a smoothed/generalised
  course length whose measurement convention (where exactly the
  estuary ends, how the Ukai reservoir reach and the meanders
  are traced) is not stated.
- The 792.9 km figure is used as the centreline length, with
  this discrepancy flagged, not smoothed away.

## Ukai reservoir reach

The line passes through the Ukai (Vallabh Sagar) reservoir reach
in Gujarat (ways 202538086–202538087, ~74.09E–73.59E): the OSM
centreline traces a single channel through the reservoir, as
mapped. No special handling was needed — the ways chain exactly
there like everywhere else.

## Corridor buffer

10 km buffer around the centreline in LAEA: **14,283 km²**. Used for
the corridor population in `population.json`.
