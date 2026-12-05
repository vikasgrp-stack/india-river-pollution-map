# Son (Sone) river line — notes

## What this file is

The Son centreline (`son_river.geojson`, single
LineString) and the 10 km corridor buffer
(`son_corridor_buffer.geojson`, single Polygon), built from
OpenStreetMap relation **12559166** plus six upstream Son ways
that belong to no relation (see "The relation is incomplete at
the headwaters" below).

## How it was built

- Relation found via **Nominatim** search ("Son River India" →
  relation 12559166, name "Son", name:en "Son River",
  type=waterway, waterway=river, wikidata Q1418174, wikipedia
  en:Son River). The Overpass API was unusable from this VM on
  28 Nov 2026 — plain `curl` POSTs to overpass-api.de returned
  HTTP 406, overpass.kumi.systems returned HTTP 502, and
  overpass.private.coffee timed out — so the relation id above
  is the Nominatim result, verified against the relation tags in
  the fetched XML, not a guess and not an Overpass result.
- The relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/12559166/full`
  — HTTP 200, 375,708 bytes, **14 ways, 1,900 nodes**, saved as
  `raw/osm_son_relation.xml` in this directory.
- Build script `build_river_son.py` (adapted from the
  Betwa `build_river_betwa.py`): parses the relation XML and
  the six map-API tile files, chains the 16 main-stem ways,
  projects to Lambert Azimuthal Equal-Area centred on the line
  centroid (82.5891E / 24.2458N), builds the 10 km buffer.
  Result: **one continuous chain of 16 ways, 2,878 points**,
  from Sonmuda near Amarkantak (Madhya Pradesh) to the Ganga
  confluence near Maner/Danapur (Bihar). Stats in
  `river_stats.json`.

## The relation is incomplete at the headwaters — six upstream ways added

This is the single most important fact about this build. The
relation on its own does NOT cover the whole river:

- Its southernmost point is (80.6770E, 23.6984N) — the head of
  the Chhoti Mahanadi tributary, not the Son — and its Son
  main-stem ways start only at (81.1107E, 23.9662N), roughly
  150 km downstream of the published source at Sonmuda near
  Amarkantak (82.0586E, 22.7300N). Used as-is, the relation
  would lop off the entire Anuppur–Shahdol headwaters reach,
  including Anuppur town.
- The upstream Son IS mapped in OSM, but its ways belong to NO
  relation — verified 28 Nov 2026 via
  `/api/0.6/way/<id>/relations` for each of the six ways below
  (all returned NONE). They were retrieved tile by tile with
  the OSM map API (`/api/0.6/map?bbox=...`, max 0.25 deg per
  call, smaller tiles where node-dense — the Shahdol tile
  returned 10 MB) and chain onto the relation's southern end
  by EXACT endpoint matching. The six tiles are saved in
  `raw/` as `osm_son_upstream_tile1..6_*.osm`:

  | way | name | from | to |
  |---|---|---|---|
  | 1097340500 | Son | (82.0581E, 22.7286N) | (82.0622E, 22.7633N) |
  | 274635816 | Son | (82.0622E, 22.7633N) | (81.9069E, 23.0841N) |
  | 210989909 | Son | (81.9069E, 23.0841N) | (81.6913E, 23.1446N) |
  | 1383750763 | Son | (81.6913E, 23.1446N) | (81.3869E, 23.4273N) |
  | 835101591 | Son | (81.3869E, 23.4273N) | (81.3756E, 23.4245N) |
  | 210963707 | Son | (81.3756E, 23.4245N) | (81.1107E, 23.9662N) |

  …then relation member 77087869 ('Son River') onwards to the
  mouth. Every joint in this table is an exact shared endpoint
  (0.0 m gap), verified by the build script's single-chain
  result — no tolerance joins were needed anywhere.
- The first upstream way starts at (82.0581E, 22.7286N),
  ~150 m from the published source coordinates (82.05861E,
  22.73000N, Wikipedia infobox) — i.e. at Sonmuda, the source
  spring. A cluster of small `waterway=stream` ways named
  'Sone'/'Son' converges just south of that point (e.g. way
  1097331993 'Sone', ending (82.0628E, 22.7124N)); those are
  headwater feeder streams, not the river, and are not part
  of the line. The mapped river starts where OSM's
  `waterway=river` mapping starts, at the published source.
- This extension is a deliberate, documented deviation from
  "relation only": a relation-only line would have measured
  ~566 km against a published 784 km (−28%) and missed the
  whole headwaters corridor. The extension is OSM data, not
  invented geometry — every metre of it is a named-'Son' OSM
  way, chained exactly.

## Chaining facts, recorded honestly

1. **Member roles are mixed.** 10 relation ways carry no role
   and 4 carry role=main_stream. Unlike Betwa, the un-roled
   ways are NOT all main stem: four of them are the Chhoti
   Mahanadi tributary system (see §2). The build selects main
   ways by id, not by role alone.
2. **No tolerance joins were needed.** All 16 main ways chain
   end-to-end by exact endpoint matching, forming a single
   chain on the first pass. No straight connector segment was
   added anywhere.
3. **No splice.** No two main ways overlap the same reach.
4. **Four tributary ways excluded (Chhoti Mahanadi).** The
   "Mahanadi" here is the **Chhoti Mahanadi** ("Little
   Mahanadi"), a real tributary of the Son — distinct from the
   big Mahanadi that flows east to the Bay of Bengal
   (Wikipedia "Chhoti Mahanadi": originates at Tordara in the
   Satpura hills, Dindori district; flows NW along the
   Umaria–Katni boundary; joins the Sone at the Bansagar Dam;
   the Katni and Umrara are its tributaries). The four ways:
   - 210998644, named 'Mahanadi', 321 pts, 87.3 km — the
     tributary's main reach, south → north from (80.6770E,
     23.6984N) to the junction (80.8966E, 24.0639N). Its name
     tag is correct for the Chhoti Mahanadi, not an error.
   - 261266460, unnamed, 91 pts, 16.2 km — joins the Mahanadi
     at that junction from the west; its western end
     (80.7615E, 24.0731N) dangles (its own upstream
     continuation is not in the relation and is not the Son).
   - 203151438, unnamed, 6 pts, 6.6 km — east from the
     junction; its eastern end (80.9554E, 24.0640N) lies
     EXACTLY on way 210994849 (0.000 km), i.e. it joins that
     way mid-way rather than at an endpoint.
   - 210994849, unnamed, 20 pts, 17.3 km — the tributary's
     lower reach, from (80.9097E, 24.0074N) north-east to the
     Son main stem at (81.0098E, 24.0898N).
   That triple junction — main ways 77087869 (from the SE)
   and 203151430 (to the NE) plus tributary 210994849 (from
   the SW) — is the Son's sharp turn from NNW to NE at the
   Kaimur front, in the Bansagar reservoir backwater (Bansagar
   Dam itself is at 24.1917N, 81.2875E, on the 203151430 /
   77626292 joint; the line passes 0.2 km from the published
   dam coordinates).
5. **One nearby waterway checked and NOT used.** Way 155471961
   (unnamed, `waterway=river`, 306 pts) runs north from near
   Shahdol town (81.3176E, 23.2905N) to (81.3044E, 23.4533N),
   roughly parallel to and ~6 km west of the Son, and its
   northern end dangles — it touches no main-stem way. It is
   a separate river (a Son tributary, identity not
   established — NOT guessed here) and is not part of the
   centreline either way.
6. Simplification: 2,878 raw points → 1,044 points (simplify
   tolerance 0.0005 deg, as in the other river builds).
   Simplification shortens the drawn line slightly (827.7 km
   raw → 823.9 km at 0.0005 deg); the recorded centreline
   length (827.7 km) is the full-resolution LAEA length, not
   the simplified length. Sinuosity vs the source-to-mouth
   straight line (437.4 km geodesic) is 1.89 — high, but the
   Son is a famously meandering river: a winding Maikal
   headwaters course, the NNW leg, then the long eastward
   run with big Bihar-plain meanders. Cross-check: the
   per-way haversine lengths sum to 828.2 km, 0.5 km from
   the LAEA figure, so the length is not a projection or
   chaining artefact.

## Mapped stretch — whole river, no clipping

The chained line covers the whole river, source to mouth:

- **FROM** — (82.0581E, 22.7286N), Sonmuda, near Amarkantak,
  Madhya Pradesh (the source). The published source is
  Sonmuda, nearest Amarkantak, at 22.73000N, 82.05861E
  (Wikipedia infobox); the OSM line starts ~150 m from that
  point. Amarkantak town itself (81.76E, 22.68N) is 33.6 km
  west of the source spring — the spring sits east of the
  town, near the MP–Chhattisgarh border.
- **TO** — (84.8713E, 25.7106N), at the Ganga confluence near
  Maner/Danapur, Patna district, Bihar (the mouth). The
  published mouth is the Ganges at Maner, 25.70583N,
  84.86222E; the OSM line ends ~1.0 km east of that point,
  at the confluence itself.

Landmark checks (distance from the line, 28 Nov 2026):
Anuppur town 4.4 km; Bansagar Dam 0.2 km; Dehri-on-Sone
1.0 km (site of the Indrapuri Barrage); Maner 0.4 km.
Shahdol town is 14.3 km east of the line — the town sits
east of the river, which the line's course confirms.

## Length discrepancy — recorded honestly

| | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| Whole river (mapped) | **827.7 km** | **784 km** | +43.7 km (+5.6%) |

- The published 784 km is consistent across independent
  sources: Wikipedia's infobox (en:Sone River, read 28 Nov
  2026) says "Length 784 km (487 mi)"; Rao (1975) / India
  WRIS give the same 784 km as 500 km in Madhya Pradesh +
  82 km in Uttar Pradesh + 202 km in Jharkhand and Bihar.
  784 km is the figure used.
- **Conflicting published figure:** a studyiq MP-rivers note
  says the Son "is 780 km long" — 4 km shorter than the
  784 km consensus. The OSM centreline (827.7 km) is +5.6%
  over 784 km and +6.1% over 780 km. The 780 km figure is
  recorded here, not used, and not smoothed away.
- The gap vs 784 km (+5.6%) is in line with the other
  rivers' OSM-vs-published gaps (Mahanadi +5.4%, Periyar
  +6.9%, Narmada +5.4%, Betwa +6.5%) and is NOT a chaining
  error: the chain is a single sequence of 16 ways joined by
  exact endpoint matching with zero tolerance connectors, no
  splice and four excluded tributary ways; the per-way
  haversine sum (828.2 km) agrees with the LAEA length
  (827.7 km); the simplified line still measures 823.9 km
  (so the gap is not a node-density artefact); the line ends
  at the published mouth and starts at the published source,
  and follows the published course shape (north from
  Amarkantak through Anuppur and Shahdol, sharp eastward
  turn at the Kaimur front, east-north-east through
  Uttar Pradesh, Jharkhand and Bihar to Maner). The
  published 784 km is a smoothed/generalised course length
  whose measurement convention is not stated.
- The 827.7 km figure is used as the centreline length, with
  this discrepancy flagged, not smoothed away.

## Dams on the course

The line passes the Bansagar Dam reach as mapped (the OSM
centreline traces a single channel through the reservoir;
the dam sits on the 203151430 / 77626292 joint, 0.2 km from
its published coordinates) and Dehri-on-Sone, site of the
Indrapuri Barrage (1.0 km). No special handling was needed
— the ways chain exactly there like everywhere else.

## Corridor buffer

10 km buffer around the centreline in LAEA: **15,166 km²**.
Used for the corridor population in `population.json`.
(The naive 20 km × 827.7 km strip would be ~16,900 km²;
the buffer is smaller because the river's meanders make
the buffer overlap itself — consistent with sinuosity 1.89.)

## Priority / water quality — not verified in this layer

The task brief describes the Son as CPCB Priority IV–V
(BOD ~4.3 in older data) — "the big tributary that is still
mostly OK". That is a water-quality-layer figure; it was NOT
independently verified here and the WQ worker owns it. It is
recorded here only as context, not as a finding of this
layer.

## Overlap check — Ganga (and Yamuna)

`grep` for whole-word "Son"/"Sone" over `data/ganga/` and
`data/yamuna/` (all .csv, .json and .md files), run 28 Nov
2026. Yamuna: **zero matches** — as expected, the Son is
not a Yamuna tributary.

Ganga: the Son IS already present, in one file only:

- **`ganga/drains.csv`: 16 rows** carry `tributary` =
  "Sone" (14 rows) or "Sone canal" (2 rows) — drains at
  Arwal (8), Rohtas (5), Maner (2) and Behta (1) that
  discharge to the Sone (e.g. Ram Ghat Drain and Ram Nagina
  Singh College drain, Maner; Main Bazar Drain, Rohtas;
  Burhwa Mahadev Drain, Arwal; all CPCB Pre-Monsoon 2023).
  These are Son-basin drains already rowed in the Ganga
  dataset. **The Son drains worker must NOT re-row them in
  the Son dataset** — they stay in the Ganga file (they
  reach the Ganga via the Son); if the Son dataset lists
  them at all it must be by reference, not as new rows.
- `ganga/people.csv` has **zero** "Sone" mentions, but it
  DOES row **Maner, Bihar** (Nagar Parishad, 40,068, Census
  2011) — the Son's mouth town, already in the Ganga
  dataset. The Son towns worker should note this: whether
  the Son `people.csv` duplicates Maner or references the
  Ganga row is the coordinator's call — flag it, don't
  silently duplicate it.
- No other Ganga file mentions the Son
  (`stp_accountability.csv`, `water_quality.csv`,
  `standards_comparison.csv`, `population.json`: all zero).
- No files in `data/ganga/` or `data/yamuna/` were touched.
