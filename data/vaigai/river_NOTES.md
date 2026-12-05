# Vaigai river line — notes

## What this file is

The Vaigai centreline (`vaigai_river.geojson`, single LineString,
simplified) and the 10 km corridor buffer
(`vaigai_corridor_buffer.geojson`, single Polygon), built from
OpenStreetMap relation **11546811** ("Vaigai River", wikidata
Q2744225, wikipedia en:Vaigai River).

## How it was built

- Relation found via **Nominatim** search ("Vaigai River Tamil Nadu"
  → relation 11546811, name "Vaigai River", type=waterway,
  waterway=river, wikidata Q2744225, wikipedia en:Vaigai River).
- Fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/11546811/full` —
  HTTP 200, 344,630 bytes, **10 ways**, saved as
  `work/river/raw/osm_vaigai_relation.xml`.
- Build script `work/river/build_river_vaigai.py` (adapted from the
  Kosi `build_river_kosi.py`): all 10 ways are role=main_stream and
  chain into ONE continuous line by EXACT endpoint matching (each
  way's start is the previous way's end, 0.0 km gap), from the
  Varusanadu hills (77.3760E, 9.5281N) to the Palk Bay coast
  (79.0001E, 9.3457N). **1,765 points** (499 after simplification at
  0.0005°), projected to Lambert Azimuthal Equal-Area centred on the
  line centroid (78.0605E/9.7664N) for length and buffer.
- **No clips.** Unlike Kosi/Gandak, the whole river lies in Tamil
  Nadu, source to sea, so no border or mouth clip was needed or
  applied.

## The length gap — recorded, not fixed

- **OSM centreline: 304.7 km** (LAEA; 305.2 km haversine).
- **Published: 258 km** (Wikipedia en:Vaigai River; TN textbooks;
  Brainkart; AndEdge; Testbook).
- **Gap: +46.7 km (+18.1%).** Unresolved, and deliberately NOT
  fixed by clipping: the published figure is conventionally measured
  to the **Ramnad Big Tank**, into which the Vaigai discharges (the
  tank surplus is then released into the Palk Strait near
  Ramanathapuram), while the OSM line continues past Ramanathapuram
  to the Palk Bay coast — the line runs 286.2 km along to its nearest
  point to Ramanathapuram town and a further ~19 km to the coast.
  The upper course in the Varusanadu hills is also highly sinuous
  (sinuosity 1.70 over the whole line; straight-line source-to-mouth
  is only 179.3 km), and published lengths of hill rivers commonly
  smooth that out. Either the published figure stops at the tank or
  it generalises the hill meanders; the dataset keeps the OSM line
  as the line and states the gap wherever the length is quoted.

## Geography the line encodes

- **Source**: eastern slopes of the Varusanadu hills, Western Ghats,
  Theni district (~1,200 m elevation, near Kottaimalai).
- **Course**: Kambam Valley, Vaigai Dam, then south-east through
  Theni → Sholavandan → Madurai → Manamadurai → Ramanathapuram.
  The line passes Madurai town 0.48 km off-line at 169.6 km along,
  Sholavandan 0.63 km off-line at 147.1 km, Ramanathapuram 4.48 km
  off-line at 286.2 km.
- **Mouth**: the river discharges into the Ramnad Big Tank and small
  tanks; surplus water reaches the Palk Strait. The OSM line ends at
  the coast (79.0001E, 9.3457N) — effectively the surplus channel to
  the sea, not a single river mouth in the Ganga/Yamuna sense.
- **Basin**: ~7,741 km² (Brainkart/TNPSC; other sources 7,031–7,121
  km² — the spread is a secondary-source disagreement, not resolved
  here), entirely in Tamil Nadu, five districts (Theni, Dindigul,
  Madurai, Sivaganga, Ramanathapuram).
- **Tributaries** (for orientation only, not mapped): Suruliyaru,
  Mullaiyaru, Varaganadhi, Manjalaru, Kottagudi, Kridhumaal, Upparu.
  The Periyar diversion (Mullaperiyar) feeds the Vaigai via tunnel —
  the river's flow is substantially regulated/diverted, which is part
  of why it runs dry.

## The seasonal river — read this first

The Vaigai is a **seasonal river, dry for much of its length for
much of the year**. That is not a footnote: it is the reason the
official monitoring network returned "No Flow" at both its stations
(TN MPR Aug 2026), and it complicates this map's flow-based
presentation — a flow arrow on a dry channel misleads. The dataset
states this plainly in `analysis.json`, `wq_NOTES.md` and
`COVERAGE_AND_GAPS.md`, and the wiring worker should lead with it:
the Vaigai's story is sewage entering a river that often has no
water to dilute it, not a perennial flow carrying a measured load.
There is no flow layer, no dam-release layer and no "dry reach"
layer in this dataset; do not pretend the drains and STPs below
summarise the Vaigai. The short entry is honest about that.

## Overlaps and traps

- **No Ganga overlap.** The Vaigai is not a Ganga tributary and does
  not join any Ganga-system river. Ganga-file grep (2026-11-28):
  zero "Vaigai" hits.
- **Not the Pennar, not the Palar.** The Vaigai is a separate
  Tamil Nadu river; do not merge with the Pennar build (same backlog
  rank, separate river).
- **"Solavandan" vs "Sholavandan"**: the MPR spells the PRS-stretch
  start "Solavandan"; Census/Wikipedia spell the town "Sholavandan".
  Same place.
- **Madurai vs the river**: the Meenakshi temple town is on the
  Vaigai, but the river at Madurai is the same river as at Theni and
  Ramanathapuram — one line, one file.
