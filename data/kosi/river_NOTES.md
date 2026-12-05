# Kosi river line — notes

## What this file is

The Kosi centreline (`kosi_river.geojson`, single
LineString) and the 10 km corridor buffer
(`kosi_corridor_buffer.geojson`, single Polygon), built from
OpenStreetMap relation **5702599** ("Koshi",
wikidata Q695610, wikipedia en:Kosi River) — **INDIAN
STRETCH ONLY**, from the India–Nepal border at Bhimnagar
(just below the Koshi Barrage) to the Ganga confluence
near Kursela, Katihar.

## The flood river, not a pollution river — read this first

The Kosi is Bihar's "Sorrow of Bihar" because it floods,
shifts channel and displaces people — not because
factories or city drains poison it. Its story is
embankments, avulsion and displacement:

- The river has shifted its course more than 120 km
  westward in 250 years (Wikipedia en:Kosi River), via at
  least twelve major channels across a megafan some
  15,000 km2 in extent, breaking into more than 12
  distinct shifting channels below the Siwaliks.
- Annual floods affect about 21,000 km2 of fertile
  agricultural land (Wikipedia). The 2008 breach at
  Kusaha (Nepal) put 95% of the flow into an abandoned
  channel, affected ~2.7 million people and was declared
  a national calamity.
- The Koshi Barrage (Bhimnagar, 1959–1963, 56 gates)
  and 246 km of embankments, kept 12–16 km apart as a
  silt trap, confine the river — the engineering is the
  story, and it is a story this map's drains/STP/WQ
  schema is **not built to tell**. There is no embankment
  layer, no breach layer and no displacement layer in
  this dataset; do not pretend the drains and STPs below
  summarise the Kosi. The short entry is honest about
  that: the Kosi's pollution load is thin (see
  `industries_NOTES.md` — one aggregate sand-mining row,
  zero effluent figures), and the river's real human
  cost is flood, which this file does not measure.

## How it was built

- Relation found via **Nominatim** search ("Kosi River
  Bihar" → relation 5702599, name "Koshi",
  type=waterway, waterway=river, alt_name "Sapta Kosi;
  Kosi River; Saptakoshi River", wikidata Q695610,
  wikipedia en:Kosi River; bbox 25.41–26.91N /
  86.44–87.26E). That bbox is the Bihar Kosi: the
  western Kosi in UP (Rampur/Ramganga system, ~28.7N /
  79.0E) is a different river — see "The western Kosi
  trap" below.
- The relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/5702599/full`
  — HTTP 200, 170,494 bytes, **11 ways**, saved as
  `raw/osm_kosi_relation.xml` in `work/river/`.
- Build script `build_river_kosi.py` (adapted from the
  Gandak `build_river_gandak.py`): parses the relation
  XML, chains the 8 Indian main_stream ways, clips at
  the published border crossing at the top and at the
  published mouth, projects to Lambert Azimuthal
  Equal-Area centred on the line centroid (86.7218E /
  25.8570N), builds the 10 km buffer. Result: **one
  continuous chain of 8 ways, 717 points** (444 after
  the two clips), from the border at Bhimnagar
  (86.9272E, 26.5261N) to the Ganga confluence near
  Kursela (87.2556E, 25.4074N, clipped). Stats in
  `river_stats.json`.

## Main_stream vs side_stream — the Kosi is braided

The relation has 11 member ways: **8 role=main_stream**
and **3 role=side_stream**. The side_stream ways are the
Kosi's parallel braid channels; they are NOT the
centreline and are not in this file. Only the
main_stream ways were used. The 8 main_stream ways
chain by EXACT endpoint matching (each way's start is
the previous way's end, 0.0 km gap — verified by the
build script, no tolerance joins, no splice):

| way | name | from | to | km (haversine) |
|---|---|---|---|---|
| 755909782 | Koshi | (87.1612E, 26.9102N) | (87.0890E, 26.7175N) | 26.2 |
| 148020902 | Koshi | (87.0890E, 26.7175N) | (86.9977E, 26.6135N) | 16.0 |
| 1025407781 | Koshi | (86.9977E, 26.6135N) | (86.9284E, 26.5276N) | 12.4 |
| 166018880 | Koshi | (86.9284E, 26.5276N) | (86.6729E, 26.3132N) | 40.9 |
| 45322552 | Koshi | (86.6729E, 26.3132N) | (86.5631E, 26.2097N) | 18.5 |
| 198730909 | Koshi | (86.5631E, 26.2097N) | (86.4709E, 25.7410N) | 57.6 |
| 198730916 | Koshi | (86.4709E, 25.7410N) | (86.6943E, 25.5663N) | 36.3 |
| 166018890 | Koshi | (86.6943E, 25.5663N) | (87.2586E, 25.4056N) | 72.0 |

The 3 excluded side_stream braid channels: way
755909781 (11.2 km, Nepal reach), way 516115768
(6.0 km, Nepal reach), way 1267981945 (24.4 km, lower
reach near the mouth, 25.42–25.47N).

## The relation covers more than the task's stretch — Nepal reach excluded

The 8 main_stream ways chain into two groups:

| group | ways | from | to | length (LAEA) |
|---|---|---|---|---|
| NEPAL reach — **excluded** | 755909782, 148020902, 1025407781 (part) | Triveni (87.1612E, 26.9102N — the Saptakoshi confluence) | India–Nepal border at Bhimnagar | 54.7 km |
| INDIAN reach — **this line** | remainder of 1025407781, 166018880, 45322552, 198730909, 198730916, 166018890 | border at Bhimnagar | Ganga confluence near Kursela | 224.5 km (clipped) |

- The Nepal reach (Tribeni/Chatra gorge to the border)
  is outside the task scope (Indian stretch only) and is
  NOT in this line.
- **Top clip — a trim to a published landmark, not
  invented geometry.** The line is clipped at the point
  on it nearest the published India–Nepal border
  crossing at Bhimnagar/Setobadha (26.5224N, 86.9296E,
  Logistics Capacity Assessment, Nepal border crossing
  Setobadha/Sunsari). That clip point (86.9272E,
  26.5261N) lies 0.48 km from the published crossing
  and **0.03 km from the Koshi Barrage**
  (26.5263N, 86.9269E, Wikipedia en:Koshi Barrage) —
  the line effectively starts at the barrage. It sits
  54.7 km along the line from Triveni, against
  Wikipedia's published "58 km from Barahakshetra to
  the border" (en:Kosi River) — agreement within 3.3 km
  (5.7%), which corroborates both the clip and the
  line's geometry. Reverse-geocoding (Nominatim, 28 Nov
  2026) confirms the geography: points on the line at
  26.91N, 26.72N, 26.61N and 26.53N all reverse to
  Nepal (Sunsari/Saptari), while points at 26.45N and
  below reverse to India (Supaul, Bihar) — the border
  crossing sits between 26.53N and 26.45N, exactly
  where the clip puts it.

## Mouth clip — a trim, not invented geometry

The OSM line ends 0.71 km south of the published mouth
(25.41194N, 87.25889E, Wikipedia en:Kosi River infobox,
"near Kursela"), in the Ganga channel. The line is
clipped at the point on it nearest the published mouth
(87.2556E, 25.4074N), 279.2 km along the line; the
0.4 km tail is dropped. The published mouth lies
0.60 km from the line before clipping.

## Length discrepancy — OSM 224.5 km vs published 260 km

| | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| Indian stretch (mapped, clipped) | **224.5 km** | **260 km** | −35.5 km (−13.7%) |

- The published 260 km is the Wikipedia figure for the
  border-to-Kursela course (en:Kosi River, read 28 Nov
  2026): "After flowing another 58 km (36 mi) it
  crosses into Bihar, India, near Bhimnagar and after
  another 260 km (160 mi) joins the Ganges near
  Kursela." KnowBihar (Rivers of Bihar) agrees:
  "260 km in Bihar".
- The gap is real and is reported, not smoothed over.
  Candidate explanations (hypotheses, not verified
  facts): (a) the 260 km figure may follow an older,
  more sinuous pre-embankment course or count
  distributary length — the Kosi's channel has been
  engineered and has avulsed repeatedly (notably 2008),
  so any single-centreline length is a snapshot of one
  channel vintage; (b) the published figure may be a
  rounded legacy measurement carried across sources.
  What argues against a gross error in the OSM line:
  the border-distance cross-check agrees well (54.7 km
  measured vs 58 km published, −5.7%), the mouth
  lands within 0.6 km of the published mouth, and the
  line is highly sinuous (sinuosity 1.75 vs the
  border-to-mouth straight line of 128.7 km) — this is
  not a straightened or simplified channel. The same
  −13% gap appears on the full line: Tribeni to mouth
  is 279.6 km LAEA against 58 + 260 = 318 km published
  (−12.1%).
- **The commonly cited ~729 km is the TOTAL river
  length and must NOT be compared with this line.**
  Wikipedia's infobox gives 729 km (453 mi) and the
  article text 720 km (450 mi) — the total from the
  Himalayan headwaters (Sun Kosi / Arun / Tamur in
  Tibet and Nepal) via Triveni. The basin is published
  as 74,500 km2. Only the 260 km Indian-stretch figure
  is comparable with this line.
- Simplification: 444 raw points → 214 points (simplify
  tolerance 0.0005 deg, as in the other river builds).
  Simplification shortens the drawn line negligibly
  (224.5 km raw → 224.2 km simplified); the recorded
  centreline length (224.5 km) is the full-resolution
  LAEA length, not the simplified length.

## Mapped stretch — Indian stretch, no clipping at the top beyond the border

- **FROM** — (86.9272E, 26.5261N), the India–Nepal
  border at Bhimnagar, 0.03 km from the Koshi Barrage
  (26.5263N, 86.9269E). Bhimnagar village (26.5129N,
  86.9616E, Nominatim) is 3.7 km from the line.
- **TO** — (87.2556E, 25.4074N), at the Ganga
  confluence near Kursela (clipped to the published
  mouth, 0.60 km from the line before clipping).
  Kursela town (25.4245N, 87.2846E, Nominatim) is
  3.5 km from the line.

Landmark checks (distance from the clipped line, 28 Nov
2026, Nominatim points in `work/river/raw/`):
Koshi Barrage 0.0 km; Bhimnagar village 3.7 km;
Kursela town 3.5 km; **Supaul town 10.1 km** (just
outside the 10 km corridor); **Saharsa town 16.6 km**;
**Madhepura town 33.3 km**; **Katihar town 42.7 km**;
**Khagaria town 4.2 km** (inside the corridor — flag
for the towns worker). Full geocode responses in
`work/river/raw/nominatim_*.json`.

## Corridor buffer

10 km buffer around the (clipped) centreline in LAEA:
**4,540 km²**. Used for the corridor population in
`population.json`. (The naive 20 km × 224.5 km strip
would be ~4,490 km²; the buffer is slightly larger
because the river's meanders make it overlap itself
less than a straight strip — the high sinuosity spreads
it out.)

## The western Kosi trap — do NOT re-row the Ganga file's Kosi drain

The Ganga file already holds **ONE Kosi drain course —
Rampur Drain, Rampur, Uttar Pradesh, 10.33 km**
(`data/ganga/drain_courses.geojson`, course_status
"mapped", source CPCB Pre-Monsoon 2023 + OSM; the drain
itself is in `data/ganga/drains.csv`: Rampur Drain,
Rampur, UP, Mixed, river "Kosi", 69.49 MLD, BOD 7.5 TPD,
at 28.75585N, 79.02199E). That is the **WESTERN Kosi**,
a Ramganga-system river in UP — a different river from
this Bihar Kosi (Saptakoshi). It is **NOT re-rowed**
here, in `drain_courses.csv` or anywhere else in this
file. The Ganga file holds no other Kosi row: a
case-insensitive grep over `data/ganga/` on 28 Nov 2026
found only the Rampur Drain rows (drains.csv +
drain_courses.geojson). Likewise `data/ganga/
industries.geojson` (25 features) holds **no**
Kosi/Katihar/Saharsa/Supaul/Madhepura row at all, so
there is nothing to de-duplicate against on the
industries side either. The coordinator must not merge
the Rampur Drain into the Kosi file: different river,
~1,000 km apart, different basin.

## The Nepal stretch monitoring gap

Everything upstream of the Bhimnagar clip — the
Saptakoshi in Nepal (Tribeni, Chatra gorge, the Koshi
Barrage's Nepalese catchment of 61,788 km2) — is
outside this file's scope, and that is a real gap, not
just a scope line:

- The Kosi's flood and sediment regime is made in
  Nepal: the catchment at the barrage is 61,788 km2
  (Wikipedia), ~10% snow-fed, carrying the silt that
  makes the Bihar channel avulse. A Bihar-only line
  cannot show where the water and silt come from.
- No Nepal water-quality, drain or STP data was
  collected for this build, and no Nepal monitoring
  station is rowed. The WQ worker should state this
  explicitly: the Kosi's Indian WQ record starts at
  the border, with nothing upstream of it.
- The 2008 Kusaha breach happened in Nepal, upstream
  of the barrage — the single most consequential Kosi
  event of the century sits outside the mapped stretch.
  If a future build adds a Nepal reach, the Triveni to
  border geometry already exists in relation 5702599
  (54.7 km, 3 main_stream ways, already chained in
  `build_river_kosi.py`).

## Priority / water quality — not verified in this layer

The task brief describes the Kosi as CPCB Priority V
at most (a flood river, not a pollution river). That
framing is consistent with everything found in this
layer — one aggregate sand-mining row, zero effluent
figures, no named industrial discharger — but **no CPCB
priority class for the Kosi was verified from a CPCB
source in this layer**, and none is asserted here. The
WQ worker owns the water-quality figures. One verified
context fact from the CPCB reply in NGT OA 1184/2024
(02.01.2025, para 6): BSPCB monitored 45 locations in
2023 on the Ganga and its tributaries "viz. Gandak,
Ghaghra, Mahananda, Parman, and Kosi" — the Kosi is a
monitored river, but the per-station Kosi figures are
in that reply's Annexure-E, not extracted here.

## Overlap check — Ganga

- Drains: exactly one Kosi row in the Ganga file
  (Rampur Drain, western Kosi, UP) — excluded, see
  above.
- Industries: zero Kosi-basin rows in the Ganga file.
- Towns/STPs/WQ: not this layer's check; the
  coordinator should confirm no Kosi-belt town is
  double-rowed when the towns/STP/WQ workers deliver.
- No files in `data/ganga/` or any other river
  directory were touched.
