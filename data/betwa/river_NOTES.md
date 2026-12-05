# Betwa river line — notes

## What this file is

The Betwa centreline (`betwa_river.geojson`, single
LineString) and the 10 km corridor buffer
(`betwa_corridor_buffer.geojson`, single Polygon), built from
OpenStreetMap relation **6100712**.

## How it was built

- Relation found via **Nominatim** search ("Betwa River" →
  relation 6100712, name "Betwa", name:en "Betwa River",
  type=waterway, waterway=river, wikidata Q1334522, wikipedia
  en:Betwa River). The Overpass API was unusable from this VM on
  28 Nov 2026 — plain `curl` POSTs to overpass-api.de returned
  HTTP 406, then HTTP 502 ("at capacity"), then empty responses;
  overpass.kumi.systems timed out — so the relation id above is
  the Nominatim result, verified against the relation tags in the
  fetched XML, not a guess and not an Overpass result.
- The relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/6100712/full`
  — HTTP 200, 559,241 bytes, **20 ways, 2,837 nodes**, saved as
  `raw/osm_betwa_relation.xml` in this directory.
- Build script `build_river_betwa.py` (adapted from the
  Tapi `build_river_tapi.py`): parses the XML, chains the
  un-roled member ways, projects to Lambert
  Azimuthal Equal-Area centred on the line centroid (78.6289E /
  24.8645N), builds the 10 km buffer. Result: **one continuous
  chain of 17 ways, 2,804 points**, from Jhirri village (Sehore
  district, Madhya Pradesh) to the Yamuna confluence near
  Hamirpur (Uttar Pradesh). Stats in `river_stats.json`.

## Chaining facts, recorded honestly

1. **Members do NOT carry role=main_stream.** 18 ways carry no
   role at all and 2 ways are role=side_stream. The un-roled ways
   ARE the main stem — unlike Tapi, where members were tagged
   main_stream. The build treats role '' as main.
2. **No tolerance joins were needed.** The 17 main ways chain
   end-to-end by exact endpoint matching, forming a single chain
   on the first pass. No straight connector segment was added
   anywhere.
3. **No splice.** No two main ways overlap the same reach.
4. **One island loop excluded.** Way 990936348 (unnamed, 16 pts,
   6.03 km) has BOTH endpoints lying exactly on main way
   945240033 (78.4924436E/25.1521897N and 78.5351668E/25.1807276N,
   gap 0.0 m) while its intermediate points diverge from it — a
   parallel channel around an island near 78.49–78.54E /
   25.15–25.18N. Only 2 of its 16 points lie on the main way (the
   endpoints). Excluded; the chain follows 945240033 (26.94 km
   for that way). Including both would have double-counted
   ~6.0 km.
5. **Two side_stream ways excluded.** Way 998715975 (unnamed,
   13 pts) parallels main way 168426734 near 78.265E/24.45N, and
   way 999077089 (unnamed, 10 pts) parallels main way 173773949
   near 79.14E/25.81N. Both excluded; including them would have
   double-counted short reaches.
6. Simplification: 2,804 raw points → 878 points (simplify
   tolerance 0.0005 deg, as in the other river builds).
   Simplification shortens the drawn line slightly (628.1 km raw
   → 624.4 km at 0.0005 deg); the recorded centreline length
   (628.1 km) is the full-resolution LAEA length, not the
   simplified length. Sinuosity vs the source-to-mouth straight
   line (417.6 km geodesic) is 1.50 — plausible for a river that
   runs north-east through Bundelkhand with broad meanders and
   the Lalitpur–Orchha–Jhansi bends.

## Mapped stretch — whole river, no clipping

The relation covers the whole river, so the full chained line IS the
mapped stretch:

- **FROM** — (77.5822E, 23.0277N), near Jhirri village, Sehore
  district, Madhya Pradesh (the source). The published source is
  Jhirri/Jhiri village, Raisen district, at ~576 m elevation
  (WII-GACMC 2025; the MPPCB plan says "village Jhirri (District
  Sehore) about 20 Km from the Capital"). The OSM headwaters end
  sits at the end of the mapped headwaters stream in exactly that
  area, and the course confirms it is the right stream: it runs
  north-east from the Vindhya foothills through Mandideep exactly
  as published.
- **TO** — (80.2149E, 25.9198N), at the Yamuna confluence near
  Hamirpur, Uttar Pradesh (the mouth). The published mouth is the
  Yamuna near Hamirpur at ~106 m elevation (WII-GACMC 2025); the
  OSM line ends at the confluence itself.

## Length discrepancy — recorded honestly

| | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| Whole river (mapped) | **628.1 km** | **590 km** | +38.1 km (+6.5%) |

- The published 590 km is consistent across independent sources:
  Wikipedia's infobox (en:Betwa River, read 28 Nov 2026) says
  "The length of the river from its origin to its confluence with
  Yamuna is 590 kilometres (370 mi), out of which 232 kilometres
  (144 mi) lies in Madhya Pradesh and the balance of 358
  kilometres (222 mi) in Uttar Pradesh"; the NWDA Ken-Betwa link
  report gives the same 590 km with the same 232/358 split; and
  the WII-GACMC Rapid Biodiversity Assessment (2025) also gives
  590 km (232 km MP / 358 km UP). 590 km is the figure used.
- **Conflicting published figure:** the MPPCB Betwa Action Plan
  (2019, §II) says the river "traverses a long distance of about
  654 Kms" — 64 km longer than the 590 km consensus, with the same
  232 km in MP. The OSM centreline (628.1 km) sits between the
  two published figures (+6.5% over 590, −4.0% under 654). The
  654 km figure is recorded here, not used, and not smoothed away.
- The gap vs 590 km (+6.5%) is in line with the other rivers'
  OSM-vs-published gaps (Mahanadi +5.4%, Periyar +6.9%, Narmada
  +5.4%) and is NOT a chaining error: the chain is a single
  sequence of 17 ways joined by exact endpoint matching with zero
  tolerance connectors, no splice and one excluded island loop;
  the simplified line still measures 624.4 km (so the gap is not
  a node-density artefact); the line ends at the published mouth
  and starts at the published source area, and follows the
  published course shape (north-east through Mandideep, Bhojpur,
  Vidisha, Orchha, Lalitpur to Hamirpur). The published 590 km is
  a smoothed/generalised course length whose measurement
  convention (how the reservoir reaches and the meanders are
  traced) is not stated.
- The 628.1 km figure is used as the centreline length, with
  this discrepancy flagged, not smoothed away.

## Dams on the course

The line passes the Rajghat and Matatila dam reaches on the
Lalitpur–Jhansi stretch as mapped (the OSM centreline traces a
single channel through them); no special handling was needed —
the ways chain exactly there like everywhere else. The Ken-Betwa
link's Daudhan Dam is proposed on the Ken, not the Betwa, and
does not affect this line.

## Corridor buffer

10 km buffer around the centreline in LAEA: **11,002 km²**. Used for
the corridor population in `population.json`.

## Overlap check — Yamuna and Ganga (Task D)

`grep -ri betwa` over `data/yamuna/` and `data/ganga/` (all .csv,
.json and .md files), run 28 Nov 2026: **zero matches in either
directory — no file mentions "Betwa" at all.** The Betwa is a Yamuna
tributary joining at Hamirpur, but neither the Yamuna nor the Ganga
dataset rows it (no shared drains, STPs, towns or industries), so
there is nothing to de-duplicate. Recorded here; no files in those
directories were touched.
