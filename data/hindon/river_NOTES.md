# Hindon river line — notes

## What this file is

The Hindon centreline (`hindon_river.geojson`, single LineString) and the
10 km corridor buffer (`hindon_corridor_buffer.geojson`, single Polygon),
built from OpenStreetMap relation **10303405**.

## How it was built

- Nominatim search "Hindon River" returns osm_id 10303405 (relation,
  waterway=river, Uttar Pradesh, India).
- The OSM API `https://api.openstreetmap.org/api/0.6/relation/10303405/full`
  — HTTP 200, 1,052,334 bytes, **24 ways, 5,363 nodes**, saved as
  `raw/osm_hindon_relation.xml`. (The Overpass API returned HTTP 406, as it
  did for the Sabarmati build; a sibling worker's Overpass drain query also
  returned 406 — see `work/overpass_named_drains.json`.)
- Build script `work/build_river_hindon.py` (adapted from the Sabarmati
  `build_river_sabarmati.py`): parses the XML, follows the relation members
  in order, chains the ways, projects to Lambert Azimuthal Equal-Area
  centred on the river centroid, builds the 10 km buffer. Result: **1 chain,
  no gaps**, simplified to 886 points. Stats in `work/river_stats.json`.

## Length — an honest discrepancy

- **OSM centreline as built: 323.9 km** (LAEA).
- Published figure: **400 km** (Wikipedia "Hindon River", citing the
  Yamuna basin literature; also the NGT order of 17 Mar 2023 in OA 859/2022
  and the CPCB source-mapping report use ~400 km; catchment 7,083 sq km).
- The 76 km gap is NOT resolved here. Possible contributors: the OSM
  relation may start downstream of the true origin (its first node is at
  30.0457°N in the Shivalik foothills, while the river's named origin is
  around Barsani Falls / Pur ka Tanda, ~3–4 km upstream of the first
  perennial reach); the published 400 km may count the upper ephemeral
  reaches and the full meander; and OSM centrelines simplify meanders. The
  file reports 323.9 km and states the published 400 km here rather than
  forcing a match. The CPCB report's own chainages (e.g. Daya Sugar Mill
  drain ~48.5 km from origin, Titawi drain ~61.5 km downstream of Bajaj
  Sugar Mill drain) are consistent with a longer river than the OSM line.
- The mouth matches well: built end (77.4938°E, 28.4118°N) vs Wikipedia
  mouth (28.41389°N, 77.49611°E) at Sector-150, Noida — ~300 m apart.

## Identity (verified)

- Origin: Shakumbhari Devi Range (Upper Shivalik foothills), Saharanpur
  district, Uttar Pradesh. Start of the built line: (77.596967, 30.045651).
- Mouth: Yamuna river near Sector-150 / village Gharbara, Greater Noida,
  Gautam Buddh Nagar. End of the built line: (77.493782, 28.4118042).
- Length (published): 400 km; catchment: 7,083 sq km; states: Uttar Pradesh
  only (the Sheela drain catchment reaches into Uttarakhand, but the river
  itself is entirely in UP). Entirely rain-fed.
- Course (districts, upstream → downstream): Saharanpur → Muzaffarnagar →
  Shamli → Meerut → Baghpat → Ghaziabad → Gautam Buddh Nagar (Noida /
  Greater Noida) → Yamuna.
- Tributaries: left-bank Kali (West) (joins at Pithlokar near Sardhana,
  Meerut) and Krishni (joins near Barnawa, Baghpat); Dhamola (joins at
  Sharakthal/Sadoli Hariya, Saharanpur; Paondhoi is a sub-tributary of the
  Dhamola). Kali (East) is NOT a Hindon tributary — it carries Meerut/Hapur
  drains to the Ganga.
- Notable: the Upper Ganga Canal releases ~1,500 cusec of fresh water into
  the Hindon near Pura village (Meerut), which the river then carries to
  the Yamuna barrage at Ghaziabad for the Agra Canal (CPCB report §3.5).
  The river is dry in long stretches upstream of the Star Paper Mill drain
  in the non-monsoon season.
- Buffer area: **4,439 km²**.

## Gaps

- The 400 km vs 323.9 km length discrepancy above is unresolved.
- The river line is the OSM centreline; it is not a surveyed channel and
  carries no flow or width data.
- No gaps in chaining: all 24 member ways form a single chain.
