# Bharathapuzha river line — notes

## What this file is

The Bharathapuzha centreline
(`bharathapuzha_river.geojson`, single LineString) and the 10 km
corridor buffer (`bharathapuzha_corridor_buffer.geojson`, single
Polygon), built from OpenStreetMap relation **20748018**
("Bharathapuzha", type=waterway) — **Bharathapuzha proper only**,
from the Parli (Parali Sangamam) confluence of the Kannadipuzha
and Kalpathipuzha to the Ponnani mouth on the Arabian Sea
(Lakshadweep Sea).

## How it was built

- Relation found via **Overpass** API query
  `relation["name"="Bharathapuzha"]`, which returns **one**
  relation: **20748018** (name "Bharathapuzha",
  type=waterway). **The task brief's query
  `relation["name"="Bharathapuzha"]["waterway"="river"]`
  returns EMPTY** — the relation carries no `waterway` tag at
  all, so the `waterway` filter has to be dropped to find it
  (response saved as `raw/overpass_name_only.json`; the empty
  waterway-filtered response as
  `raw/overpass_name_waterway.json`). Spelling variant
  "Bharathappuzha" also returns empty; "Bharatapuzha" returned
  Overpass HTTP 502 (transient server error, no result).
  Overpass POST requests return HTTP 406 from this sandbox
  (same as the Periyar build notes); the working route is a
  GET with the query fully URL-encoded. The alternate Overpass
  mirrors (overpass.kumi.systems, overpass.private.coffee,
  overpass.nchc.org.tw) were unreachable from this sandbox.
- The relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/20748018/full`
  — HTTP 200, 476,369 bytes, **49 ways**, saved as
  `raw/osm_bharathapuzha_relation.xml` in `work/river/`.
- Build script `build_river_bharathapuzha.py` (adapted from the
  Brahmani `build_river_brahmani.py` generic chaining and the
  Kosi `build_river_kosi.py`): parses the relation XML, selects
  the main-stem ways (see below), chains them by **exact
  node-id matching** (no tolerance joins, no splice, no
  non-member ways), projects to Lambert Azimuthal Equal-Area
  centred on the line centroid (76.2167E / 10.7917N), builds
  the 10 km buffer. Result: **one continuous chain of 27
  ways, 747 points**, from Parli (76.5566E, 10.7952N) to the
  Ponnani mouth (75.9114E, 10.7874N). Stats in
  `river_stats.json`.

## The relation is a river-system relation — the one judgment call

This is the one judgment call in the build, and it is
documented in full. Relation 20748018 is **not** a main-stem
chain: it has **50 members — 49 ways (all with EMPTY roles,
so there is no role-based main/side split to apply) plus one
sub-relation, 8810862 "Malampuzha Lake"** (a reservoir
multipolygon on the Malampuzha tributary). The 49 ways are
the Bharathapuzha proper, its two formative tributaries and
their headwaters. The build therefore selects the main stem
by name + geometry + published course, exactly as the
Brahmani build selected by role + geometry:

**Kept — 27 ways, Parli → Ponnani (flow order):**

| way | name | from | to | km (haversine) |
|---|---|---|---|---|
| 842297146 | (unnamed) | (76.5566E, 10.7952N) | (76.5501E, 10.7971N) | 0.8 |
| 875244557 | Bharathapuzha | (76.5501E, 10.7971N) | (76.4139E, 10.7496N) | 17.8 |
| 1020200021 | Bharathapuzha | (76.4139E, 10.7496N) | (76.3946E, 10.7474N) | 2.3 |
| 971063031 | Bharathapuzha | (76.3946E, 10.7474N) | (76.3918E, 10.7569N) | 1.1 |
| 971063816 | Bharathapuzha | (76.3918E, 10.7569N) | (76.3887E, 10.7641N) | 0.9 |
| 203608645 | Bharathapuzha | (76.3887E, 10.7641N) | (76.3717E, 10.7666N) | 2.1 |
| 971062586 | Bharathapuzha | (76.3717E, 10.7666N) | (76.3693E, 10.7663N) | 0.3 |
| 971062001 | Bharathapuzha | (76.3693E, 10.7663N) | (76.3640E, 10.7644N) | 0.6 |
| 971061858 | Bharathapuzha | (76.3640E, 10.7644N) | (76.3581E, 10.7490N) | 1.9 |
| 971061370 | Bharathapuzha | (76.3581E, 10.7490N) | (76.3580E, 10.7474N) | 0.2 |
| 971061120 | Bharathapuzha | (76.3580E, 10.7474N) | (76.3543E, 10.7431N) | 0.6 |
| 971059520 | Bharathapuzha | (76.3543E, 10.7431N) | (76.3264E, 10.7453N) | 3.7 |
| 971058680 | Bharathapuzha | (76.3264E, 10.7453N) | (76.3058E, 10.7515N) | 2.6 |
| 971058021 | Bharathapuzha | (76.3058E, 10.7515N) | (76.2648E, 10.7520N) | 4.7 |
| 971057731 | Bharathapuzha | (76.2648E, 10.7520N) | (76.2425E, 10.7735N) | 5.6 |
| 971057105 | Bharathapuzha | (76.2425E, 10.7735N) | (76.2329E, 10.7730N) | 1.2 |
| 971049266 | Bharathapuzha | (76.2329E, 10.7730N) | (76.1857E, 10.7838N) | 6.1 |
| 971056889 | Bharathapuzha | (76.1857E, 10.7838N) | (76.1609E, 10.7956N) | 4.8 |
| 971056777 | Bharathapuzha | (76.1609E, 10.7956N) | (76.1381E, 10.8106N) | 2.5 |
| 971276687 | Bharathapuzha | (76.1381E, 10.8106N) | (76.1188E, 10.8079N) | 2.5 |
| 971050359 | Bharathapuzha | (76.1188E, 10.8079N) | (76.1183E, 10.8079N) | 0.1 |
| 971050045 | Bharathapuzha | (76.1183E, 10.8079N) | (76.1097E, 10.8093N) | 1.0 |
| 971050044 | Bharathapuzha | (76.1097E, 10.8093N) | (76.0943E, 10.8310N) | 3.4 |
| 971276379 | Bharathapuzha | (76.0943E, 10.8310N) | (76.0760E, 10.8377N) | 2.8 |
| 169319265 | Bharathapuzha | (76.0760E, 10.8377N) | (75.9184E, 10.7895N) | 28.0 |
| 1100715703 | Bharathapuzha | (75.9184E, 10.7895N) | (75.9142E, 10.7883N) | 0.5 |
| 1100715702 | Bharathapuzha | (75.9142E, 10.7883N) | (75.9114E, 10.7874N) | 0.3 |

Total haversine sum of the 27 kept ways is 98.9 km; the LAEA
length is **98.8 km**. The one unnamed kept way (842297146,
0.8 km) is the short reach from the Parli confluence node to
the first named way — it chains exactly on shared node IDs
and is geometrically the main stem, so it is kept on
geometry, not name (the same principle as the Periyar
build's geometry-based exclusion, in reverse).

**Excluded — the Chittur → Parli reach (6 ways, 32.5 km).**
OSM names these ways "Bharathapuzha", but every published
source assigns this reach to the Kannadipuzha
(Chitturpuzha):

| way | name | from | to | km |
|---|---|---|---|---|
| 82621679 | Bharathapuzha | (76.7442E, 10.6921N) | (76.7114E, 10.7305N) | 9.7 |
| 82621668 | Bharathapuzha | (76.7114E, 10.7305N) | (76.6780E, 10.7474N) | 4.8 |
| 1195562158 | Bharathapuzha | (76.6780E, 10.7474N) | (76.6778E, 10.7475N) | 0.0 |
| 1195562157 | Bharathapuzha | (76.6778E, 10.7475N) | (76.6527E, 10.7481N) | 3.0 |
| 203608663 | Bharathapuzha | (76.6527E, 10.7481N) | (76.5826E, 10.7705N) | 9.9 |
| 842297147 | (unnamed) | (76.5826E, 10.7705N) | (76.5566E, 10.7952N) | 5.2 |

The evidence: Wikipedia (en:Bharathappuzha, read 29 Nov
2026) — "At Parli, the Kannadipuzha and Kalpathipuzha River
merge and flow as Bharathappuzha"; Wikipedia
(en:Kannadipuzha River) — "At Parli, it merges with
Kalpathipuzha and flows as Bharathapuzha"; FOB Nila
(fobnila.org/about-bharathapuzha) — "From TN Border to
Parali Sangamam (Chittur Puzha) ... nearly 116 km", then
"From Parali Sangamam to Ponnani Azhimukham: the final
90.97 km"; and a basin study (academia.edu figure caption)
— "The Chitturpuzha, the most upstream tributary, joins
the Kalpathipuzha at Parali, and forms the river
Bharathapuzha". The mapped line therefore starts at the
Parli confluence node (76.5566E, 10.7952N) — the exact node
where the Kalpathy way 842297148 ends — and the Chittur
reach is excluded. The choice is reversible: the
Chittur-start alternative (kept line + this reach) measures
131.4 km haversine, recorded in `river_stats.json` as
`chittur_start_alternative_length_haversine_km`. If a
future check shows the Chittur reach is properly the
Bharathapuzha, the fix is a six-way addition in
`build_river_bharathapuzha.py`. Note the cost of the
opposite choice: starting at Chittur would put the line's
start at a mere name-change point mid-tributary (where the
named Kannadipuzha ends, 28.5 km from Chittur town), with
no published figure matching a 131 km line, and would pull
the Kannadipuzha valley into the corridor.

**Excluded — parallel duplicate thread (1 way, 0.8 km).**
Way 971061371 has the same endpoints as kept way 971061120
(nodes 8987156589 → 8987162062), the same tags (name
"Bharathapuzha", waterway=river, wikidata Q854841,
wikipedia en:Bharathappuzha), and mid-lines 120–170 m apart
— a braided/duplicate reach near Cheruthuruthy. Keeping
both would fork the LineString, so the shorter/straighter
971061120 (0.6 km, 10 pts) is kept and 971061371 (0.8 km,
16 pts) is excluded. Swapping them would change the total
length by only ~0.2 km.

**Excluded — all tributary arms (15 ways, 182.3 km):**
Kannadipuzha 203608626 (18.3 km), 843656278 (11.5 km),
1204240354 (9.1 km); Aliyar 82621766 (47.8 km); Kalpathy
River 842297148 (11.6 km); Walayar 370386284 (21.5 km),
1578432277 (0.0 km); unnamed Uppar/Palar headwaters
203611429 (26.9 km), 203608666 (13.0 km), 840910468
(4.4 km); unnamed Kalpathy-system ways 948736016 (7.7 km),
1065513935 (4.9 km), 961879008 (4.3 km), 961879010
(0.0 km); unnamed stream 1204359449 (1.5 km, joins the
Walayar). Plus the Malampuzha Lake sub-relation 8810862
(reservoir multipolygon, not a river line at all). The
full relation (all 49 member ways) measures 314.5 km
haversine — that figure is the whole river system, not a
river length, and must never be presented as one.

## Chaining facts, recorded honestly

1. **All 49 member ways carry EMPTY roles.** No main_stream /
   side_stream split exists in this relation, so selection is
   by name + geometry + published course (see above), not by
   role. (Contrast Brahmani: all 10 members role=main_stream.)
2. **The XML contains TWO relations.** The first relation in
   document order is 8810862 (Malampuzha Lake multipolygon),
   NOT this river — `root.find('relation')` would return the
   wrong one. The build selects relation 20748018 by id
   explicitly and asserts the file contains exactly these two
   relations.
3. **Member order in the relation is mouth-first, not flow
   order.** The build chains generically by exact node-id
   matching (Mahanadi method) and asserts the resulting order
   equals the Parli → Ponnani flow order.
4. **Zero gaps, zero tolerance joins.** All 27 chained ways
   join on shared node IDs; no straight connector segment was
   invented anywhere. No non-member way was spliced in (the
   relation reaches the Ponnani coast on its own — contrast
   Brahmani, which needed a mouth splice).
5. Simplification: 747 raw points → 158 points (simplify
   tolerance 0.0005 deg, as in the other river builds).
   Simplification shortens the drawn line slightly (98.8 km
   raw → 97.8 km at 0.0005 deg); the recorded centreline
   length (98.8 km) is the full-resolution LAEA length, not
   the simplified length. Sinuosity vs the source-to-mouth
   straight line (70.5 km geodesic) is 1.40 — plausible for
   a meandering lowland river.

## Mapped stretch — Bharathapuzha proper, no top clip

- **FROM** — (76.5566E, 10.7952N), at the Parli (Parali
  Sangamam) confluence of the Kannadipuzha (Chitturpuzha)
  and Kalpathipuzha. Parli town (Nominatim, 10.8094N,
  76.5572E) is **1.58 km** from the start point, and the
  town point is 1.4 km from the centreline. The relation
  does **not** start at a headwater source — the 209 km
  published total starts in the Anamalai Hills — so no
  headwater clip was needed or made; the "proper only"
  framing is the same as the Brahmani build (proper, not
  total).
- **TO** — (75.9114E, 10.7874N), on the Arabian Sea
  (Lakshadweep Sea) coast at the Ponnani mouth (azhi),
  the southern part of the estuary being Ponnani and the
  northern part Padinjarekkara (Wikipedia). Ponnani town
  (Nominatim, 10.7801N, 75.9189E) is **1.16 km** from the
  mouth point, and the town point is 1.0 km from the
  centreline. Wikipedia gives no mouth coordinates, so no
  published-coordinate check is possible at the mouth; the
  endpoint is where OSM's "Bharathapuzha" way 1100715702
  ends at the coast.

## Length discrepancy — OSM 98.8 km vs published 90.97 km (proper)

| | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| Bharathapuzha proper, Parli → Ponnani (mapped) | **98.8 km** | **90.97 km** (FOB Nila) | +7.8 km (+8.6%) |
| Whole system, Anamalai headwaters → Ponnani | 218.0 km (OSM, haversine sum: Aliyar 47.8 + Kannadipuzha 38.9 + Chittur–Parli reach 32.5 + proper 98.8) | **~209 km** (Wikipedia) / 206.97 km (FOB Nila) | +9.0 km (+4.3%) vs 209; +11.0 km (+5.3%) vs 206.97 |
| Full relation, all 49 member ways | 314.5 km (haversine) | — | not a river length |

- The published 90.97 km is the FOB Nila figure for the
  **same Parli → Ponnani stretch** ("From Parali Sangamam
  to Ponnani Azhimukham: the final 90.97 km journey"),
  so it is directly comparable with this line. The +8.6%
  gap is a little above the other rivers' OSM-vs-published
  gaps (Brahmani +4.9%, Mahanadi +5.4%, Periyar +6.9%,
  Narmada +5.4%) — FOB's segment figure is close to the
  straight-line distance for the stretch in places and its
  measurement convention is not stated, while the OSM
  thread follows every meander at full node density — but
  the gap is the same kind of smoothing difference, not a
  chaining error: the chain is a single sequence of 27 ways
  joined on shared node IDs with no tolerance joins, the
  simplified line still measures 97.8 km, and the line
  starts 1.6 km from Parli town and ends at the coast at
  the Ponnani mouth.
- The whole-system cross-check supports the Parli choice:
  the OSM Aliyar → Ponnani system total (218.0 km)
  overshoots the published ~209 km by +4.3%, and the OSM
  headwaters stretch Aliyar → Parli (119.2 km) matches
  FOB's "nearly 116 km" for TN border → Parali Sangamam
  (+2.8%). The published 209 km is the TOTAL including
  the headwaters — it must never be presented as the length
  of this Parli → Ponnani line, just as the Brahmani's
  799 km total must never be presented as the length of the
  Brahmani-proper line.
- The published ~209 km figure is the Wikipedia infobox
  figure ("Length 209 km", source Anamalai Hills, mouth
  Ponnani, Kerala — read 29 Nov 2026), repeated by FOB
  Nila as 206.97 km measured ("slightly less than the
  209 km reported in recent studies") and by the Kerala
  PSC master reference and other summaries. Basin 6,186
  km² (4,400 km² in Kerala, 1,786 km² in Tamil Nadu) is
  the commonly cited figure (Vajiram & Ravi summary);
  the drains worker should confirm the basin figure
  against a primary source before it is asserted on the
  map — it is NOT asserted here.

## Landmark checks (distance from the centreline, 29 Nov 2026, Nominatim points in `work/river/raw/`)

Kuttippuram 0.5 km; Pattambi 0.5 km; Ottappalam 0.6 km;
Ponnani town 1.0 km; Shoranur 1.2 km; Parli 1.4 km — all
six riverside towns sit inside the 10 km corridor, as
expected for a river that runs past them. **Chittur town
28.5 km** from the centreline — far outside the corridor,
as it should be: Chittur sits on the Kannadipuzha, on the
excluded reach, not on the Bharathapuzha proper. (The
towns worker should still test Palakkad town, which was
not geocoded here, and the Thuthapuzha/Gayathripuzha
confluence towns Pallipuram and Mayannur, before claiming
their corridor membership.) Full geocode responses in
`work/river/raw/nominatim_*.json`.

## Corridor buffer

10 km buffer around the (Parli → Ponnani) centreline in
LAEA: **1,971 km²**. Used for the corridor population in
`population.json`. (The naive 20 km × 98.8 km strip would
be ~1,976 km²; the buffer is essentially the same because
the river runs almost straight west with gentle meanders
and little self-overlap.)

## Traps for the next workers

- **Do NOT use the 209 km figure for this line.** It is the
  whole-system total from the Anamalai Hills. The mapped
  line is the 98.8 km Parli → Ponnani proper (published
  90.97 km for the same stretch).
- **Do NOT use relation 8810862 (Malampuzha Lake).** It is
  a reservoir multipolygon that happens to be a member
  sub-relation of 20748018, and it is also the FIRST
  relation in the OSM API full XML — any code that takes
  the first `<relation>` element gets the lake, not the
  river.
- **Do NOT present the Chittur → Parli reach as
  Bharathapuzha.** OSM names it so, but the published
  course puts it on the Kannadipuzha (Chitturpuzha).
  Chittur town is 28.5 km from the mapped line.
- **Do NOT sum the Bharathapuzha corridor population with
  the Periyar corridor population** without checking
  overlap — the two corridors are ~90 km apart at the
  coast (Ponnani vs Munambam mouths) and do not overlap,
  but the coordinator should confirm rather than assume.
- **The Tirur River joins at Ponnani** (Wikipedia) but no
  Tirur way is a member of relation 20748018 — the drains
  worker should not expect a Tirur arm in this file.

## Priority / water quality — not verified in this layer

No CPCB priority class, BOD figure, drain, STP or WQ
figure was verified from a source in this layer, and none
is asserted here. The WQ/STP/drains workers own those
figures. This file is the river line only.

## Overlap check — other rivers

- No other mapped river shares this corridor: the nearest
  mapped rivers are the Periyar (mouth at Munambam, ~90 km
  south of Ponnani along the coast) and the Chaliyar to the
  north (not yet built). No way in this chain belongs to
  any other river's relation.
- No files in `data/periyar/`, `data/brahmani/` or any
  other river directory were touched.
