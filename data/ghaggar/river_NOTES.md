# Ghaggar river line — notes

## What this file is

The Ghaggar centreline (`ghaggar_river.geojson`, single
LineString) and the 10 km corridor buffer
(`ghaggar_corridor_buffer.geojson`, single Polygon), built from
OpenStreetMap relation **5388381** ("Ghaggar",
wikidata Q798422, wikipedia en:Ghaggar-Hakra River) —
**SOURCE TO OTTU BARRAGE ONLY**, from the Shivalik Hills near
Dagshai/Parwanoo (Himachal Pradesh) to Ottu barrage, Sirsa
(Haryana), where the Ghaggar ends and the river downstream is
the Hakra.

## How it was built

- Relation found via **Nominatim** search ("Ghaggar River" →
  relation 5388381, name "Ghaggar", type=waterway,
  waterway=river, wikidata Q798422, wikipedia
  en:Ghaggar-Hakra River; bbox 29.14–30.77N / 73.14–77.12E).
  That bbox is the Haryana/Punjab Ghaggar: it spans HP,
  Haryana, Punjab and Rajasthan, and the line passes
  Panchkula, Ambala, Patiala, Kaithal and Sirsa. No other
  Ghaggar namesake turned up in Nominatim.
- The relation was fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/5388381/full`
  — HTTP 200, 1,482,352 bytes, **29 ways**, saved as
  `raw/osm_ghaggar_relation.xml` in `work/river/`.
- Build script `build_river_ghaggar.py` (adapted from the Kosi
  `build_river_kosi.py`):
  parses the relation XML, chains the Ghaggar-named
  main_stream ways, clips at Ottu barrage, projects to
  Lambert Azimuthal Equal-Area centred on the line centroid
  (76.1102E / 30.0560N), builds the 10 km buffer. Result:
  **one continuous chain of 16 ways in full plus the first
  ~0.1 km of a 17th, 6,455 points** (1,010 after
  simplification), from the source (77.0973E, 30.7745N) to
  Ottu barrage (74.8921E, 29.4879N, clipped). Stats in
  `work/river/river_stats.json`.

## The relation covers more than the task's stretch — clipped at Ottu barrage

The relation has 29 member ways: **26 role=main_stream** and
**3 role='' (no role)**. They split into two named groups:

| group | ways | from | to | length |
|---|---|---|---|---|
| Ghaggar / Ghagar, main_stream — **this line (clipped)** | 16 in full + ~0.1 km of a 17th | source (77.0973E, 30.7745N) | Ottu barrage (74.8921E, 29.4879N) | **417.3 km** (LAEA) |
| Ghaggar / Ghagar, main_stream — **excluded, downstream of Ottu** | remainder of 132558289, 255707831, 1093154694 | Ottu barrage | (74.5681E, 29.5606N) | 37.2 km |
| Ghaggar Channel, main_stream — **excluded** | 115653832, 132606240, 189080435, 673876421, 132606239, 551709352, 189079537 | (74.5681E, 29.5606N) | (73.5626E, 29.2295N) | 137.0 km |
| Ghaggar Channel, no role — **excluded** | 132606238, 1227346733, 1227346732 | (73.5630E, 29.2304N) | (73.1390E, 29.2205N) | 52.7 km |

- **The clip — a trim to a published landmark, not invented
  geometry.** The line is clipped at the point on it nearest
  the published Ottu barrage coordinate, 29.4875N, 74.8925E
  (Wikipedia en:Ghaggar-Hakra River, article text: "Ottu
  barrage at 29°29′15″N 74°53′33″E"). The clip point
  (74.8921E, 29.4879N) lies **0.05 km** from the published
  coordinate, 417.3 km along the line — essentially at the
  junction of ways 168858719 and 132558289. The Ottu
  reservoir (Nominatim) is 0.3 km from the line.
- **Why the line stops at Ottu.** Britannica ("Ghaggar
  River"): the river "flows about 320 km southwest through
  Haryana State ... Beyond the Ottu Barrage, the Ghaggar
  River is known as the Hakra River which loses itself in
  the Thar Desert." The Ghaggar as a river ends at the
  barrage; downstream is the Hakra / Ghaggar Channel, a
  largely dry desert channel under a different name, with
  a different character (its OSM ways change waterway type
  river → canal → stream, and the channel is mapped with
  small gaps of 0.07 / 0.75 / 0.80 / 0.11 km between
  successive ways). Including it would add ~190 km of
  desert paleochannel and push the corridor into the Thar.
  The geometry exists in relation 5388381 if a future
  build extends the scope past Ottu — nothing was deleted,
  only scoped out, and the excluded ways are listed above
  with their lengths.
- **The Wikipedia infobox mouth coordinate is NOT used.**
  The infobox gives the mouth as "Ottu, 29.28972N
  74.13639E". That point lies **0.13 km from the Ghaggar
  Channel line, 67.7 km along the channel from the
  74.5681E junction — 522.4 km from the source, ~105 km
  downstream of Ottu barrage**. It cannot be the barrage,
  so it was not used as a clip; the article-text barrage
  coordinate was. (The infobox coordinate appears to mark
  a point on the desert channel, not Ottu itself.)

## The 19 Ghaggar-named main_stream ways

All 19 chain by EXACT endpoint matching (each way's start is
the previous way's end, 0.0 km gap — verified by the build
script, no tolerance joins, no splice). The first 16 are in
this line in full; the clip falls ~0.1 km into the 17th
(132558289); the last two are excluded (downstream of Ottu).

| way | name | from | to | km (haversine) |
|---|---|---|---|---|
| 44631203 | (no name) | (77.0973E, 30.7745N) | (77.1116E, 30.7217N) | 7.5 |
| 165931478 | Ghagar | (77.1116E, 30.7217N) | (76.9984E, 30.7442N) | 22.2 |
| 165931477 | Ghagar | (76.9984E, 30.7442N) | (76.4819E, 30.1653N) | 116.9 |
| 255706955 | Ghagar | (76.4819E, 30.1653N) | (76.3938E, 30.0904N) | 18.1 |
| 255682495 | Ghaggar | (76.3938E, 30.0904N) | (76.2121E, 30.0482N) | 30.0 |
| 255696110 | Ghaggar | (76.2121E, 30.0482N) | (76.1966E, 29.9670N) | 16.2 |
| 255695250 | Ghaggar | (76.1966E, 29.9670N) | (76.0328E, 29.8280N) | 31.8 |
| 255695249 | Ghaggar | (76.0328E, 29.8280N) | (75.9338E, 29.7855N) | 14.4 |
| 1196514101 | Ghaggar | (75.9338E, 29.7855N) | (75.9113E, 29.7981N) | 4.4 |
| 1196514102 | Ghaggar | (75.9113E, 29.7981N) | (75.8570E, 29.7921N) | 8.5 |
| 255691533 | Ghaggar | (75.8570E, 29.7921N) | (75.6336E, 29.6956N) | 36.5 |
| 255683602 | Ghaggar | (75.6336E, 29.6956N) | (75.4300E, 29.7468N) | 30.3 |
| 255683611 | Ghaggar | (75.4300E, 29.7468N) | (75.1820E, 29.6768N) | 38.1 |
| 42020715 | Ghaggar | (75.1820E, 29.6768N) | (75.1137E, 29.6229N) | 11.6 |
| 168858712 | Ghaggar | (75.1137E, 29.6229N) | (74.9669E, 29.5648N) | 18.4 |
| 168858719 | Ghaggar | (74.9669E, 29.5648N) | (74.8931E, 29.4885N) | 12.6 |
| 132558289 | Ghaggar | (74.8931E, 29.4885N) | (74.7774E, 29.4875N) | 12.5 (only ~0.1 km used) |
| 255707831 | Ghaggar | (74.7774E, 29.4875N) | (74.5690E, 29.5603N) | 24.7 (excluded) |
| 1093154694 | Ghaggar | (74.5690E, 29.5603N) | (74.5681E, 29.5606N) | 0.1 (excluded) |

The 7 excluded Ghaggar Channel main_stream ways: 115653832
(canal, 48.7 km), 132606240 (river, 41.2 km), 189080435
(river, 1.5 km), 673876421 (stream, 8.1 km), 132606239
(river, 4.4 km), 551709352 (stream, 5.7 km), 189079537
(stream, 27.4 km). The 3 excluded no-role Channel ways:
132606238 (stream, 39.9 km), 1227346733 (stream, 1.5 km),
1227346732 (stream, 11.3 km). Unlike the Kosi's side_stream
braid channels (parallel channels, excluded as not the
centreline), these Channel ways are a downstream
CONTINUATION, excluded on scope (past Ottu), not on
parallelism — the distinction matters if the scope is ever
extended.

## Length discrepancy — OSM 417.3 km vs published ~320 km

| | OSM centreline (LAEA) | Published | Difference |
|---|---|---|---|
| Source to Ottu barrage (mapped, clipped) | **417.3 km** | **~320 km** | +97.3 km (+30.4%) |

- The published ~320 km is the Britannica figure for the
  Shivalik-to-Ottu course ("Ghaggar River", read 29 Nov
  2026): "flows about 320 km southwest through Haryana
  State, where it receives the Saraswati River. Beyond the
  Ottu Barrage, the Ghaggar River is known as the Hakra
  River which loses itself in the Thar Desert." Other
  published figures exist for other scopes — 465 km
  (textbook figure, "lost in the dry sands of Rajasthan
  near Hanumangarh", i.e. including the desert channel)
  — but only the ~320 km Britannica figure is comparable
  with this source-to-Ottu line.
- The gap is real and is reported, not smoothed over.
  Candidate explanations (hypotheses, not verified facts):
  (a) the 320 km figure may follow a straighter or older
  course, or be a rounded legacy measurement — the OSM
  line is highly sinuous (sinuosity 1.63 against the
  255.8 km source-to-Ottu straight line; the single way
  165931477 in the Panchkula–Ambala foothill reach is
  116.9 km along for ~81 km straight), and a 320 km
  figure implies a sinuosity of only 1.25; (b) the
  published figure may exclude the meandering Shivalik
  foothill reach or measure to a different endpoint.
  What argues against a gross error in the OSM line: the
  19 ways chain with zero gaps; the line passes within
  2.1 km of Panchkula, 4.2 km of Ambala, 6.1 km of Sirsa
  and 0.3 km of the Ottu reservoir; the Ottu clip lands
  0.05 km from the published barrage coordinate; and the
  long way 165931477 was checked for anomalies — 1,369
  points, all unique, simple (non-self-intersecting),
  max segment 0.72 km — it is a genuinely meandering
  reach, not a mapping artefact.
- **The whole-relation figures must NOT be compared with
  this line.** Waterwaymap.org gives 545 km and Wikidata
  Q798422 484 km for the relation INCLUDING the desert
  Ghaggar Channel / Hakra — different scopes. The
  full Ghaggar-named chain alone (source to 74.5681E) is
  454.6 km LAEA; with the Channel main_stream ways it is
  ~592 km.
- Simplification: 6,455 raw points → 1,010 points (simplify
  tolerance 0.0005 deg, as in the other river builds).
  Simplification shortens the drawn line more than on the
  Kosi (417.3 km raw → 408.6 km simplified, −2.1%),
  because this line is denser and more sinuous; the
  recorded centreline length (417.3 km) is the
  full-resolution LAEA length, not the simplified length.

## Source — the OSM line starts below the named source villages

- **FROM** — (77.0973E, 30.7745N), the start of the OSM
  line. The published source is the village of Dagshai in
  the Shivalik Hills (Wikipedia: 1,927 m elevation), near
  Parwanoo. Nominatim points: Dagshai ~10.9 km from the
  line (the only Dagshai hit returned was a graveyard,
  30.8684N, 77.0651E — a weak anchor, recorded as such),
  Parwanoo town 10.5 km. The OSM line therefore starts
  ~10–15 km downstream of the named source villages; the
  headwaters above the line start are unmapped in this
  relation and no headwater extension was invented.
- **TO** — (74.8921E, 29.4879N), at Ottu barrage, Sirsa
  (clipped to the published barrage coordinate, 0.05 km
  from the line before clipping).

Landmark checks (distance from the clipped line, 29 Nov
2026, Nominatim points in `work/river/raw/`):
Ottu reservoir 0.3 km; Panchkula city 2.1 km; Ambala city
4.2 km; Sirsa city 6.1 km; **Patiala city 15.1 km**;
**Kaithal city 24.4 km**; Parwanoo town 10.5 km (just
outside the 10 km corridor); Dagshai ~10.9 km (just
outside); **Hanumangarh city 60.1 km** — it stands on the
desert Channel reach downstream of Ottu, NOT on the
Ghaggar as mapped here (see "Hanumangarh trap" below).
Full geocode responses in `work/river/raw/nominatim_*.json`.

## Corridor buffer

10 km buffer around the (clipped) centreline in LAEA:
**6,592 km²**. Used for the corridor population in
`population.json`. (The naive 20 km × 417.3 km strip would
be ~8,346 km²; the buffer is ~21% smaller because the
river's meanders bring the channel within 20 km of itself
in places, so the buffer overlaps itself — the opposite
sign to the Kosi, whose buffer was slightly larger than
its naive strip.)

## The Markanda — a separate tributary, not this centreline

The Markanda joins the Ghaggar at Kaithal (task brief).
It is a SEPARATE river: its own OSM ways (e.g. way
255711785 at Shahbad, Kurukshetra; way 148585038 at
Barara, Ambala) are **not members of relation 5388381**,
and none of its length is in this centreline. The exact
confluence coordinate was not pinned in this layer — the
Markanda's southernmost mapped way ends around 30.07N,
upstream of Kaithal town — so the towns/WQ workers should
not assume the confluence is at Kaithal town itself. The
other named tributaries (Kaushalya, Sarsuti, Tangri,
Chautang) are likewise not in this relation and not in
this line.

## The Hanumangarh trap — do NOT row Hanumangarh as a Ghaggar-corridor town

Hanumangarh (Rajasthan) is routinely described as a town
"on the Ghaggar", and the textbook 465 km figure ends the
river "near Hanumangarh". But Hanumangarh city
(29.6217N, 74.2916E, Nominatim) is **60.1 km from the
clipped Ghaggar line** — it stands on the desert Ghaggar
Channel reach downstream of Ottu barrage, which is
outside this file's scope. Its district administrative
centroid (29.3660N, 74.2984E) sits near the channel, but
the town point does not touch the 10 km Ghaggar corridor.
The towns worker must NOT row Hanumangarh as a
Ghaggar-corridor town unless the coordinator extends the
scope past Ottu. The same applies to any Rajasthan town
downstream of Ottu: it belongs to the Channel/Hakra, not
to this file.

## The intermittent river — read this first

The Ghaggar is an intermittent, monsoon-fed river of
inland drainage: it "flows in force only during the
monsoon season" (Wikipedia en:Ghaggar-Hakra River) and
ends in the Thar Desert — it reaches no sea. That shapes
what this dataset can and cannot say: the drains/STP/WQ
schema records point pollution along a channel that is
dry for much of the year, and the Ottu barrage (which
feeds two irrigation canals into Rajasthan) means
downstream flow is regulated, not natural. No flow,
seasonality or barrage-release layer exists in this
dataset; do not present the corridor population or the
drain loads as if the river carried water year-round.

## Priority / water quality — not verified in this layer

No CPCB priority class for the Ghaggar was verified from
a CPCB source in this layer, and none is asserted here.
The WQ worker owns the water-quality figures.

## Overlap check — Ganga and Yamuna

- Case-insensitive grep for "ghaggar" over
  `~/workspace/river-maps-vercel/data/ganga/` and
  `~/workspace/river-maps-vercel/data/yamuna/` on 29 Nov
  2026 returned **0 hits in both trees**: neither file
  holds any Ghaggar row (drain, STP, town, industry or
  WQ). There is nothing to de-duplicate against, and no
  Ghaggar row was moved or copied anywhere.
- No files in `data/ganga/`, `data/yamuna/` or any other
  river directory were touched. Only files under
  `data/ghaggar/` were written.
