# Brahmani river line — notes

## What this file is

The Brahmani centreline (`brahmani_river.geojson`, single
LineString) and the 10 km corridor buffer
(`brahmani_corridor_buffer.geojson`, single Polygon), built from
OpenStreetMap relation **8829511** ("Brahmani",
wikidata Q2639171, wikipedia or:Brahmani River) — **Brahmani
proper only**, from the Vedvyas confluence of the Sankh and
South Koel near Rourkela to the Dhamra mouth on the Bay of
Bengal.

## How it was built

- Relation found via **Overpass** API query
  `relation["name"="Brahmani"]["waterway"="river"]`, which
  returns **two** relations — see "The other Brahmani trap"
  below. The Odisha one is **8829511** (name "Brahmani",
  int_name "Brahmani", type=waterway, waterway=river,
  wikidata Q2639171, wikipedia or:Brahmani River).
  Nominatim search ("Brahmani River Odisha") returns only an
  individual way (77354987, the mouth reach), not the
  relation, so Overpass was the finder here.
- The relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/8829511/full`
  — HTTP 200, 468,120 bytes, **10 ways**, saved as
  `raw/osm_brahmani_relation.xml` in `work/river/`.
- Build script `build_river_brahmani.py` (adapted from the
  Mahanadi `build_river_mahanadi.py` generic chaining and the
  Kosi `build_river_kosi.py`): parses the relation XML, chains
  the member ways by **exact node-id matching** (no tolerance
  joins, no splice), projects to Lambert Azimuthal Equal-Area
  centred on the line centroid (85.6530E / 21.1031N), builds
  the 10 km buffer. Result: **one continuous chain of 11
  ways, 2,395 points**, from Vedvyas (84.7976E, 22.2383N) to
  the Dhamra mouth (87.0025E, 20.7048N). Stats in
  `river_stats.json`.

## The delta fork — the relation does NOT end at the Dhamra mouth

This is the one judgment call in the build, and it is
documented in full. The relation's 10 member ways (all
role=main_stream, all named "Brahmani") chain exactly to a
delta junction at **(86.7497E, 20.6593N)** — node 910545831,
where the Kharsua (Kharasrota) tributary also ends — and
then the relation's last two ways turn **south**:

| way | from | to | km (haversine) |
|---|---|---|---|
| 77354995 | (86.7497E, 20.6593N) node 910545831 | (86.7443E, 20.6151N) node 910546188 | 5.3 |
| 77354956 | (86.7443E, 20.6151N) node 910546188 | (86.7584E, 20.5020N) node 910546245 | 17.2 |

That southern arm ends at 20.5020N in the Bhitarkanika
mangrove coast south of Rajkanika/Aali (reverse-geocode
returns just "India" — no settlement). It is a
**distributary**, not the main stem: Wikipedia
(en:Brahmani River) says "a distributary called Maipara
branches off here to join the Bay of Bengal a short
distance away while the main stream proceeds northward for
a few km more before ultimately meeting the sea near
Chandbali at Palmyras Point". The main stem to the Dhamra
mouth runs **north-east** from the same fork, via two ways
that are NOT relation members but are tagged
"Brahmani River" and chain by exact shared node IDs:

| way | from (node) | to (node) | km |
|---|---|---|---|
| 456223213 | (86.7443E, 20.6151N) 910546188 | (86.7722E, 20.6477N) 910545631 | 5.7 |
| 77354987 | (86.7722E, 20.6477N) 910545631 | (87.0025E, 20.7048N) 910546457 | 37.2 |

The fork geometry was verified from a second OSM API map
extract (bbox 86.68–87.05E / 20.48–20.80N, saved as
`raw/osm_brahmani_mouth_ways.xml`); node IDs are global
OSM IDs and match across both files. The build therefore
uses **9 relation ways + the 2 mouth ways** (11 ways
total) and **excludes relation way 77354956** (17.2 km).
The fork's second node (910545631) is also where the
"Dhambra River" way 77354962 starts, running north to
(86.8209E, 20.7507N) — the Dhamra/Baitarani-side channel;
it is NOT part of the Brahmani proper and is excluded.
The "Maipara" identification of the southern arm is by
Wikipedia's course description + geometry, **not** by an
OSM tag — OSM tags way 77354956 only "Brahmani" — so the
notes say "southern distributary arm (Maipara by
Wikipedia's course description)", never "OSM calls it
Maipara".

What the choice costs: the full relation (all 10 ways,
south arm included) measures 478.4 km haversine — almost
exactly the published 480 km. The Dhamra-mouth line
measures **503.5 km LAEA** (+23.5 km, +4.9%). The task
brief names the Dhamra mouth as the endpoint, and
Wikipedia's course description names the northward arm as
the main stream, so the Dhamra-mouth line is the honest
"Brahmani proper" even though it overshoots the rounded
published figure. A +5% OSM-vs-published gap is in line
with the other rivers (Mahanadi +5.4%, Periyar +6.9%,
Narmada +5.4%). If a future check shows the southern arm
is the main stem after all, the fix is a one-way swap in
`build_river_brahmani.py` (drop 456223213 + 77354987,
restore 77354956) — the excluded way's length and
endpoints are recorded in `river_stats.json`.

## Chaining facts, recorded honestly

1. **All 10 relation members carry role=main_stream.**
   No side_stream or unroled members.
2. **Member order in the relation is NOT flow order.**
   The relation lists 77354958 before 178746737, but in
   the flow 178746737 (ending 86.0568E, 20.8805N) precedes
   77354958 (starting at the same node). The build chains
   generically by exact node-id matching (Mahanadi method)
   and asserts the resulting order equals the flow order.
3. **Zero gaps, zero tolerance joins.** All 11 chained
   ways join on shared node IDs; no straight connector
   segment was invented anywhere.
4. The 9 kept relation ways, in flow order:

| way | name | from | to | km (haversine) |
|---|---|---|---|---|
| 44582574 | Brahmani | (84.7976E, 22.2383N) | (85.0334E, 21.2770N) | 156.0 |
| 44583139 | Brahmani | (85.0334E, 21.2770N) | (85.2429E, 20.9488N) | 59.4 |
| 671169292 | Brahmani | (85.2429E, 20.9488N) | (85.2636E, 20.8906N) | 8.1 |
| 77355001 | Brahmani | (85.2636E, 20.8906N) | (85.4225E, 20.7855N) | 24.2 |
| 206866238 | Brahmani | (85.4225E, 20.7855N) | (85.7349E, 20.8671N) | 46.1 |
| 178746737 | Brahmani | (85.7349E, 20.8671N) | (86.0568E, 20.8805N) | 39.9 |
| 77354958 | Brahmani | (86.0568E, 20.8805N) | (86.1862E, 20.7870N) | 24.0 |
| 77354966 | Brahmani | (86.1862E, 20.7870N) | (86.7497E, 20.6593N) | 98.3 |
| 77354995 | Brahmani | (86.7497E, 20.6593N) | (86.7443E, 20.6151N) | 5.3 |

   plus the mouth splice (456223213, 5.7 km; 77354987,
   37.2 km) above. Total haversine sum of the 11 chained
   ways is 504.2 km; the LAEA length is 503.5 km.
5. Simplification: 2,395 raw points → 644 points
   (simplify tolerance 0.0005 deg, as in the other river
   builds). Simplification shortens the drawn line
   slightly (503.5 km raw → 500.3 km at 0.0005 deg); the
   recorded centreline length (503.5 km) is the
   full-resolution LAEA length, not the simplified length.
   Sinuosity vs the source-to-mouth straight line
   (284.8 km geodesic) is 1.77 — plausible for a river
   that runs ~200 km south, then east across the coastal
   plain to the delta.

## Mapped stretch — Brahmani proper, no top clip

- **FROM** — (84.7976E, 22.2383N), at Vedvyas just
  downstream of the Sankh–South Koel confluence. The
  published confluence is 22.24583N, 84.78389E (Wikipedia
  infobox); the OSM line starts **1.64 km** from it, and
  2.0 km from the Vedvyas point itself (Nominatim,
  22.2375N, 84.7787E). The relation does **not** extend
  upstream into the Sankh or the South Koel, so no top
  clip was needed or made — the trap the brief warned
  about (presenting a tributary-inclusive length) does
  not arise in the geometry.
- **TO** — (87.0025E, 20.7048N), on the Bay of Bengal
  coast at the Dhamra mouth, east of Dhamra port. Dhamra
  town (20.7956N, 86.9010E, Nominatim) is 14.6 km from
  the mouth point; Chandbali town (20.7732N, 86.7376E)
  is 28.6 km away. Wikipedia gives no mouth coordinates
  — it names the sea meeting only as "near Chandbali at
  Palmyras Point" — so no published-coordinate check is
  possible at the mouth; the endpoint is where OSM's
  "Brahmani River" way 77354987 ends at the coast.

## Length discrepancy — OSM 503.5 km vs published ~480 km

| | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| Brahmani proper (mapped) | **503.5 km** | **~480 km** | +23.5 km (+4.9%) |
| Full relation, south arm (not mapped) | 478.4 km (haversine) | ~480 km | −1.6 km (−0.3%) |
| Total incl. Sankh + South Koel | — (not mapped) | **799 km** | not comparable |

- The published ~480 km is the Wikipedia figure for the
  Brahmani proper ("Length and catchment": "At about 480
  kilometres long, the Brahmani is the second longest
  river in Odisha after the Mahanadi", citing
  Britannica). The 799 km figure is the Wikipedia
  infobox total **including the constituent rivers**
  (Sankh + South Koel headwaters), "of which 541
  kilometres are in Odisha".
- **The brief's "~480 km in Odisha" conflates the two
  framings slightly.** As Wikipedia actually words it:
  480 km is the Brahmani proper's length, and 541 km is
  the Odisha share of the 799 km total. Only the 480 km
  figure is comparable with this line. The verification
  note's "799 km total length, ~480 km in Odisha" should
  be read as "799 km total, ~480 km proper" — the
  distinction is recorded here so the coordinator does
  not present 480 km as "the Odisha stretch of the
  799 km" nor 799 km as the length of this line.
- The +4.9% gap is not a chaining error: the chain is a
  single sequence of 11 ways joined on shared node IDs
  with no tolerance joins, the simplified line still
  measures 500.3 km (so the gap is not a node-density
  artefact), the line starts 1.6 km from the published
  confluence and ends at the coast at the Dhamra mouth,
  and it follows the published course shape (south past
  Rourkela/Bonaigarh, Rengali dam, Talcher, Dhenkanal,
  east past Jajpur Road/Dharmasala/Pattamundai to the
  delta). The published 480 km is a rounded,
  generalised figure whose measurement convention (which
  delta arm, where exactly the estuary ends) is not
  stated. The 503.5 km figure is used as the centreline
  length, with this discrepancy flagged, not smoothed
  away.

## Landmark checks (distance from the clipped line, 29 Nov 2026, Nominatim points in `work/river/raw/`)

Rengali Dam 0.1 km (on the line — way 44582574 ends at
the dam, 85.0334E, 21.2770N, against the dam's published
point 85.0325E, 21.2768N); Vedvyas 2.0 km; Pattamundai
1.1 km; Talcher 3.2 km; Dharmasala 3.1 km; Dhenkanal
4.0 km; Rourkela town 5.2 km; Jajpur Road 9.2 km; Dhamra
town 9.6 km (just inside the 10 km corridor);
**Chandbali town 11.9 km (just outside the corridor)**.
Bonaigarh town point NOT verified — Nominatim returned a
road hit near Kuchinda, not the town, so no distance is
claimed; the towns worker must geocode Bonaigarh
properly. Full geocode responses in
`work/river/raw/nominatim_*.json`.

## Corridor buffer

10 km buffer around the (Dhamra-mouth) centreline in
LAEA: **8,704 km²**. Used for the corridor population in
`population.json`. (The naive 20 km × 503.5 km strip
would be ~10,070 km²; the buffer is smaller because the
river's meanders make it overlap itself, and because the
line doubles back in the delta reach.)

## The other Brahmani trap — do NOT use relation 11118158

Overpass `relation["name"="Brahmani"]["waterway"="river"]`
returns a second relation, **11118158** (name "Brahmani",
type=waterway, waterway=river, destination "Chambal").
That is a different Brahmani — a tributary of the Chambal
in Madhya Pradesh, ~1,000 km away. It is NOT this river
and none of its geometry is in this file.

## Priority / water quality — not verified in this layer

No CPCB priority class, BOD figure, drain, STP or WQ
figure was verified from a source in this layer, and none
is asserted here. The WQ/STP/drains workers own those
figures; the verification note
(`data/second_wave_verification/brahmani.md`) records
Priority V in both PRS 2022 (max BOD 5.7) and PRS 2025
(max BOD 4.8), the 47-station WQ network, the single
40 MLD Rourkela STP, and the "no per-drain inventory"
finding. Do not quote any of those from this file — this
file is the river line only.

## Overlap check — Mahanadi

- The Brahmani and Mahanadi deltas interleave (the
  Kimiria/Birupa distributary system links them), but
  this line follows the Brahmani proper only; no Mahanadi
  way is in the chain. The coordinator should confirm no
  delta town is double-rowed when the towns workers
  deliver (Pattamundai/Dharmasala sit between the two
  systems).
- No files in `data/mahanadi/`, `data/ganga/` or any
  other river directory were touched.
