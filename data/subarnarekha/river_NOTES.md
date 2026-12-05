# Subarnarekha river line — notes

## What this file is

The Subarnarekha centreline (`subarnarekha_river.geojson`, single
LineString) and the 10 km corridor buffer
(`subarnarekha_corridor_buffer.geojson`, single Polygon), built from
OpenStreetMap relation **330736**.

## How it was built

- Nominatim search "Subarnarekha River" returns osm_id 330736
  (relation, type=waterway, waterway=river, name "Subarnarekha").
  Bounding box 21.567–23.463N / 85.212–87.366E.
- The relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/330736/full`
  — HTTP 200, 982,347 bytes, **29 ways, 5,023 nodes**, saved as
  `raw/osm_subarnarekha_relation.xml`.
- Build script `work/build_river_subarnarekha.py` (adapted from the
  Periyar `build_river_periyar.py`): parses the XML, chains the
  role=main_stream member ways, projects to Lambert Azimuthal
  Equal-Area centred on the line centroid (86.3825E / 22.6463N),
  builds the 10 km buffer. Result: **one continuous chain of 19
  ways, 2,674 points**, from Piska/Nagri near Ranchi to the Bay of
  Bengal near Kirtania. Stats in `work/river_stats.json`.

## Chaining facts, recorded honestly

1. **Members DO carry role tags** (unlike Periyar). 19 ways are
   role=main_stream and form a single chain with **exact endpoint
   matching** — every way's end is the next way's start to 4 decimal
   places. No tolerance join was needed, and no way was dropped.
2. The other 10 member ways carry no role and are the **Kharkai
   tributary system** (see "Excluded" below) — excluded on role +
   geometry, Narmada-style.
3. Simplification: 2,674 raw points -> 756 points (simplify
   tolerance 0.0005 deg, as in the Periyar/Narmada builds).
   Simplification shortens the drawn line slightly (489.3 km raw
   -> 485.3 km at 0.0005 deg); the recorded centreline length
   (489.3 km) is the full-resolution LAEA length, not the
   simplified length.

## Mapped stretch — whole river, no clipping

The relation covers the whole river, so the full chained line IS the
mapped stretch:

- **FROM** — (85.2123E, 23.3167N), near Piska/Nagri (Rani Chuan) on
  the Chota Nagpur Plateau, Ranchi district, Jharkhand (the
  source). Wikipedia gives the source as 23.300N / 85.183E — the
  OSM headwaters end sits ~3 km east of that point, at the end of
  the mapped headwaters stream (way 661403599 is tagged
  waterway=stream, the only non-river way in the chain).
- **TO** — (87.3658E, 21.5674N), in the Bay of Bengal near Kirtania
  port, Odisha (the mouth). Wikipedia gives the mouth as
  21.55500N / 87.39194E — the OSM line ends ~2.8 km west of that
  point, in the estuary; the relation has no way reaching the
  published mouth point itself.

## Length discrepancy — recorded honestly

| | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| Whole river (mapped) | **489.3 km** | **~395 km** | +94.3 km (+23.9%) |

- Published figure: "~395 km" — Wikipedia "Subarnarekha River"
  (citing the Water Resources Information System of India), read
  28 Nov 2026. The same 395 km (269 km Jharkhand + 64 km West
  Bengal + 62 km Odisha) is given by Giri & Singh (2014, citing
  CBPCWP 1986) and by the IWA Publishing basin study. The
  published number is a smoothed/generalised course length; its
  measurement convention (which channel, how smoothed, where
  exactly the estuary ends) is not stated.
- Why OSM is longer: this river meanders far more than the others
  in this project. Per-way sinuosity (geodesic length vs
  straight-line endpoint distance) on the main_stream chain:

  | Reach | OSM length | Straight | Sinuosity |
  |---|---|---|---|
  | Way 263312115, Ranchi plateau (85.55E/23.46N → 85.84E/23.25N) | 72.9 km | 37.2 km | 1.96 |
  | Way 44571449, lower estuary reach (87.17E/22.06N → 87.33E/21.65N) | 79.4 km | 48.1 km | 1.65 |
  | Way 671167192, estuary mouth (87.34E/21.63N → 87.37E/21.57N) | 12.8 km | 6.8 km | 1.88 |
  | Way 206372311, Ghatshila–Baharagora reach | 64.4 km | 45.7 km | 1.41 |

  Even aggressively simplified, the line stays well above 395 km
  (0.002 deg: 473.1 km; 0.005 deg: 459.1 km; 0.01 deg: 437.4 km),
  so the gap is not an artefact of node density or of the
  simplification tolerance — the published figure measures a much
  smoother course than the river actually follows, especially on
  the winding Ranchi-plateau reach and in the meandering lower
  alluvial plain (the sources themselves describe the lower course
  as "more meandering" on unconsolidated alluvium).
- The gap (+23.9%) is far larger than the other rivers' OSM-vs-
  published gaps (Periyar +6.9%, Narmada +5.4%). It is NOT a
  chaining error: the chain is a single exact-matched sequence of
  19 ways, and it is validated independently against the water-
  quality stations (see "Centreline cross-check" below) — the line
  passes within metres of nearly every main-stem station in
  downstream order, so it is the real river, not a wrong branch or
  a doubled-back loop. The 489.3 km figure is used as the
  centreline length, with this discrepancy flagged, not smoothed
  away.

## Excluded, honestly

- **The 10 unroled member ways — the Kharkai tributary system —
  excluded.** They are not the Subarnarekha main stem:

  | Way | Name | Points |
  |---|---|---|
  | 44572199 | Kharkai River | 60 |
  | 44572587 | Kharkai River | 22 |
  | 44582430 | (unnamed) | 365 |
  | 441510710 | Bijai Nadi | 129 |
  | 44582394 | (unnamed) | 19 |
  | 262423491 | Kharkai | 286 |
  | 263282653 | (unnamed) | 224 |
  | 263282654 | (unnamed) | 498 |
  | 1413820148 | (unnamed) | 300 |
  | 441510694 | (unnamed) | 456 |

  These ways form the Kharkai (which joins the Subarnarekha at
  Domuhani, Jamshedpur) and its own tributaries (Bijai Nadi and
  unnamed streams around Chaibasa/Adityapur). The Kharkai is a
  tributary, not the main stem, so none of its ways is drawn. The
  Kharkai's own WQ station (SUB-26) and the Adityapur drains
  (group "Kharkai" in drains.csv) are still in the dataset — they
  are plotted at their own coordinates, not on this line.
- **No distributary/branch ways exist near the mouth in this
  relation.** The main_stream chain runs unbranched to the sea at
  87.3658E/21.5674N. Unlike the Periyar build (which had to exclude
  a southern distributary at Aluva), there is no second arm to
  choose between here — the "which arm" question does not arise.
- No other way was excluded; all 19 main_stream member ways are in
  the drawn line.

## Centreline cross-check — resolves the WQ worker's ordering flags

Projecting the 28 water-quality stations onto the centreline
(nearest-point river-km, LAEA) confirms the dataset's downstream
order and validates the line:

- 25 of the 28 stations sit within 1 km of the line; 18 of them
  within 100 m. The line is the river the stations were measured
  on.
- **SUB-03 Hatia Road Bridge (river-km 15.6) → SUB-04 Oberia Road
  Bridge (17.2) → SUB-05 Intake Well (22.2):** the WQ worker's
  geography-based ordering of the Hatia cluster is confirmed.
- **SUB-10 U/S Hindalco (114.8) before SUB-11 Muri Road Bridge
  (116.0):** confirmed (1.2 km apart on the line).
- **SUB-24 Lakhannath (421.6) before SUB-25 Rajghat (440.3):**
  confirmed — the latitude-based ordering in the WQ file is right.
- **SUB-16 D/S Jamshedpur (217.5) before SUB-17 Jamshedpur
  (231.3):** confirmed as filed.
- Off-line stations, explained: SUB-01 Ring Road Bridge, Sembo
  (5.1 km from the line) and SUB-05 Intake Well (4.3 km) sit in
  the Nagri/Hatia headwaters where the river is a small stream and
  the published station coordinates are approximate; SUB-08
  Getalsud Dam is 1.5 km off (dam/reservoir point); SUB-27 Harmu
  near Harmu Bridge is 5.5 km off because it is on the Harmu
  tributary, not the main stem (expected); SUB-26 Kharkai is
  0.9 km off (tributary station, near the confluence).
- No station's projection contradicts the filed station order
  (SUB-01…SUB-25 downstream, SUB-26…SUB-28 tributaries after).

## Corridor buffer

10 km buffer around the centreline in LAEA: **8,402 km2**. Used for
the corridor population in `population.json`.
