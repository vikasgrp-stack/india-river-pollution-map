# Cooum river line — notes

## What this file is

The Cooum centreline (`cooum_river.geojson`, single LineString,
simplified) and the 10 km corridor buffer
(`cooum_corridor_buffer.geojson`, single Polygon), built from
OpenStreetMap relation **11901885** ("Cooum", wikidata Q1129931,
wikipedia fr:Cooum) plus the one Cooum-named way upstream of the
relation.

## How it was built

- Relation found via **Nominatim** search ("Cooum River Chennai"
  → relation 11901885, name "Cooum", type=waterway,
  waterway=river, wikidata Q1129931, wikipedia fr:Cooum; bbox
  13.055–13.114N / 79.843–80.291E).
- Fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/11901885/full` —
  HTTP 200, 93,100 bytes, **2 ways**, saved as
  `work/river/raw/osm_cooum_relation.xml`.
- Build script `work/river/build_river_cooum.py` (adapted from the
  Vaigai `build_river_vaigai.py`): the 3 Cooum-named ways chain
  into ONE continuous line by EXACT endpoint matching (0.0 km
  gaps), from (79.7598584E, 13.0211546N) to (80.2912636E,
  13.0668058N). **512 points** (104 after simplification at
  0.0005°), projected to Lambert Azimuthal Equal-Area centred on
  the line centroid (80.0361E/13.0776N) for length and buffer.
- **No clips.** The whole river lies in Tamil Nadu, source to
  sea, so no border or mouth clip was needed or applied.

## The relation covers only the lower ~2/3 — and the fix

- The relation has only **2 member ways, both role=''** (empty
  role, not `main_stream`):
  * 202505379 ("கூவம் ஆறு" / Cooum), 434 pts, (79.8434449E,
    13.0551190N) → (80.2688760E, 13.0706195N);
  * 1571020191 (same names), 41 pts, (80.2688760E,
    13.0706195N) → (80.2912636E, 13.0668058N), the Bay of Bengal
    mouth.
- **Overpass check (2026-11-29, bbox 12.95–13.20N /
  79.60–80.35E, name Cooum / கூவம்)** returns exactly two
  objects: this relation and ONE more way, **164799200**
  ("கூவம்" / Cooum, waterway=river), 39 pts, (79.7598584E,
  13.0211546N) → (79.8434449E, 13.0551190N). Its end is EXACTLY
  the relation's first way's start. Fetched via the OSM API
  (way/164799200/full, HTTP 200, 8,136 bytes, saved as
  `work/river/raw/osm_way_164799200.xml`) and included: it is
  Cooum-named, it chains exactly, and its start sits **0.08 km**
  from the published source, the Kesavaram Anaicut (Nominatim
  13.0217640N, 79.7611235E) at Cooum village, Tiruvallur
  district. Without it the line would start ~9 km downstream of
  the source and miss Poonamallee/Thiruvallur's upper reach.
- **No further upstream extension.** West of way 164799200's
  start, Overpass (bbox 12.95–13.10N / 79.55–79.90E, all
  `waterway=*`; saved as `work/river/raw/overpass_west.json`)
  returns only UNNAMED intermittent streams/drains, the
  Kosasthalaiyar River (a separate river to the north), and the
  Kesavaram Anaicut weir itself (way 132476836). No Cooum-named
  way continues upstream, and no unnamed stream was adopted:
  the headwater above Kesavaram is the Kallar /
  Kosasthalaiyar system feeding the anaicut, not a mapped Cooum
  channel. No headwater extension was invented.

## The length gap — small, recorded, not fixed

- **OSM centreline: 73.1 km** (LAEA; 73.2 km haversine).
- **Published: 72 km** (Wikipedia en:Cooum River, article text;
  also The Hindu 09.12.2009; CEEW: "Flowing 72 km from its
  origin at Kesavaram Anicut").
- **Gap: +1.1 km (+1.6%).** The closest agreement of any river
  built so far; no clip was applied.
- **Alternates, recorded not used:** Wikipedia infobox 64 km
  (40 mi); the CRRT / SWAT modelling paper ("Hydrological
  Modelling of Cooum River Basin using GIS and SWAT Model")
  gives ~65 km — and the main course is conventionally counted
  from Sattarai village, ~65 km from Chennai (Wikipedia). The
  64–65 km figures measure the main course from Sattarai, not
  the full Kesavaram-to-sea line; the 72 km figure is the one
  used as `published_length_km`.

## Geography the line encodes

- **Source**: Kesavaram Anaicut, Cooum village, Tiruvallur
  district (line start 0.08 km from the anaicut, 0.1 km along
  the line). The river's main course starts at Sattarai village.
- **Course**: Cooum village → Thiruverkadu → Avadi /
  Pattabiram → Poonamallee → Arumbakkam (enters Chennai
  district) → Choolaimedu, Chetpet, Egmore, Chintadripet →
  Island Grounds (the river forks into northern and southern
  arms near Egmore and rejoins near Napier Bridge) → Bay of
  Bengal. About 32 km of the course lies inside Chennai city.
- **Mouth**: Bay of Bengal south of Fort St George, just below
  Napier Bridge (line end 0.03 km from Napier Bridge, 72.4 km
  along the line).
- **Landmarks on the line** (Nominatim points, 2026-11-29):
  Kesavaram Anaicut 0.08 km off-line at 0.1 km along; Avadi
  1.77 km off-line at 42.6 km along; Sathya Nagar 4.10 km
  off-line at 44.3 km along; Poonamallee 2.96 km off-line at
  47.9 km along; Napier Bridge 0.03 km off-line at 72.4 km
  along. These are town/landmark centres, NOT PRS endpoints —
  their along-line positions do not define the PRS stretches
  below.
- **Sinuosity 1.27** (straight source-to-mouth 57.8 km).

## PRS (context only — not used as a clip)

- **Priority I in both CPCB editions.** PRS 2022 stretch Avadi
  to Sathya Nagar, 31.70 km, max BOD **345 mg/l** — the highest
  BOD of any PRS in the country in that edition (Lok Sabha
  Starred Q.15, 22.07.2024, CPCB 2022 list of 311 PRS; also
  widely reported). PRS 2025 stretch Poonamalle to near Central
  Jail (per task brief; not independently re-verified here —
  the WQ worker owns the PRS 2025 citation).
- The 345 mg/l figure is the Cooum's defining number and the
  temples-backlog lead (Chennai–Cooum BOD 345 = 115× the 3 mg/l
  bathing criterion).

## Overlaps and traps

- **Buckingham Canal: NOT in this line.** The canal runs
  parallel to the Cooum through Chennai; its northern part
  joins the Cooum near the old Central Jail and its southern
  part leaves the river behind the University of Madras
  (Wikipedia en:Cooum River). It is a canal
  (`waterway=canal`), not a PRS river, and none of its ways is
  in relation 11901885 or named Cooum. Do not merge it.
- **Elambore / North River:** flows into the Cooum at its
  mouth, near the former Central Jail opposite Chennai Central
  (Wikipedia). A separate watercourse; not part of this line.
- **Kosasthalaiyar River:** a separate river to the north that
  trifurcates Chennai with the Cooum and the Adyar; its surplus
  feeds the Cooum at the Kesavaram Anaicut via the Old Bangaru
  Channel. Not part of this line, and not a tributary in the
  usual sense — do not row it as one.
- **Adyar River:** runs parallel to the south; a separate
  Priority I river, not this build.
- **No Ganga overlap.** The Cooum drains to the Bay of Bengal
  at Chennai and joins no Ganga-system river.
- **Spelling:** Cooum / Koovam / கூவம் — same river. "Cooum
  village" (the source village in Tiruvallur district) is not
  "Cooum" the Chennai locality; the line's start is the village
  end.
