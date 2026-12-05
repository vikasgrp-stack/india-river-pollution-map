# Adyar river line — notes

## What this file is

The Adyar centreline (`adyar_river.geojson`, single LineString,
simplified) and the 10 km corridor buffer
(`adyar_corridor_buffer.geojson`, single Polygon), built from
OpenStreetMap relation **8336182** ("Adyar River", wikidata
Q2825422, wikipedia en:Adyar River). All 5 member ways are in
the relation — unlike the Cooum, no extra upstream way was
needed.

## How it was built

- Relation found via **Nominatim** search ("Adyar River Chennai"
  → relation 8336182, name "Adyar River", type=waterway,
  waterway=river, wikidata Q2825422, wikipedia en:Adyar River;
  bbox 12.843–13.029N / 79.982–80.277E).
- Fetched via the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/8336182/full` —
  HTTP 200, 113,281 bytes, **5 ways**, saved as
  `work/river/raw/osm_adyar_relation.xml`.
- Build script `work/river/build_river_adyar.py` (adapted from
  the Cooum `build_river_cooum.py`): the 5 Adyar River ways
  chain into ONE continuous line by EXACT endpoint matching
  (0.0 km gaps), from (79.9821856E, 12.8437178N) to
  (80.2774629E, 13.0126145N). **573 points** (119 after
  simplification at 0.0005°), projected to Lambert Azimuthal
  Equal-Area centred on the line centroid (80.1213E/12.9529N)
  for length and buffer.
- **No clips.** The whole river lies in Tamil Nadu, source to
  sea, so no border or mouth clip was needed or applied.

## The relation covers the whole line — and the source gap

- The relation has **5 member ways, all role=''** (empty role,
  not `main_stream`), all named "Adyar River",
  `waterway=river`, in source → mouth order:
  * 383852846, 256 pts, (79.9821856E, 12.8437178N) →
    (80.0589060E, 12.8967766N);
  * 202471872, 183 pts, (80.0589060E, 12.8967766N) →
    (80.1100221E, 12.9654194N);
  * 23110069, 37 pts, (80.1100221E, 12.9654194N) →
    (80.1612751E, 13.0014229N);
  * 178105896, 2 pts, (80.1612751E, 13.0014229N) →
    (80.1641855E, 13.0044866N);
  * 178105900, 99 pts, (80.1641855E, 13.0044866N) →
    (80.2774629E, 13.0126145N), the Bay of Bengal mouth at the
    Adyar estuary.
- **Overpass check (2026-11-29, bbox 12.75–13.10N /
  79.85–80.35E, name Adyar / அடையாறு)** returns the relation
  plus these 5 ways and no other "Adyar River" waterway (other
  hits are roads, a flyover, a pathway, a depot, buildings, and
  the Adyar Creek stream — see below). Saved as
  `work/river/raw/overpass_adyar.json`.
- **No further upstream extension.** West of the relation's
  start, Overpass (bbox 12.75–12.95N / 79.80–80.05E, all
  `waterway=*`; saved as `work/river/raw/overpass_west.json`)
  returns only UNNAMED drains/streams and the separate Palar,
  Cheyyaru and Ninjalamadu rivers. No Adyar-named way continues
  upstream of way 383852846, and no unnamed stream was adopted.

## The length gap — the OSM line is LONGER than published

- **OSM centreline: 50.4 km** (LAEA; 50.5 km haversine).
- **Published: 42.5 km** (Wikipedia en:Adyar River, article
  text; also Vajiram & Ravi, GKToday: "The 42.5-kilometre
  (26.4 mi) long river").
- **Gap: +7.9 km (+18.5%).** No clip was applied.
- **Alternate, recorded not used:** Wikipedia infobox 42 km
  (26 mi). (A separate figure in the news — a 44 km Adyar
  restoration stretch, GKToday — describes a project stretch,
  not the river's length, and is not used as an alternate.)
- **Where the extra length sits.** The published source is the
  Malaipattu tank (80.00°E, 12.93°N, Wikipedia) near
  Manimangalam village, Sriperumbudur taluk; the river "begins
  to resemble a stream only from the point where water released
  from Chembarambakkam Lake joins the river at Thiruneermalai"
  (Wikipedia). The OSM line's start (79.9821856E,
  12.8437178N) sits **6.78 km from the Malaipattu tank
  coordinates and 11.6 km along the line** — i.e. the OSM line
  includes a ~10 km headwater reach southwest of Malaipattu,
  in the Guduvancheri hills / Adhanur tank area. The Adyar
  restoration project is described as running "Adhanur Lake
  (origin) to Bay of Bengal (42 km)" (Neer Vazhvu), which
  names Adhanur as the origin but still gives 42 km — so the
  OSM headwater reach does NOT reconcile cleanly with either
  published figure, and the extra ~8 km is NOT explained away
  here. **The discrepancy is recorded, not fixed.** Possible
  causes for the WQ/verification worker to check: the OSM
  first way may follow a tank feeder / a more sinuous
  headwater channel than the conventionally measured course,
  or the published 42.5 km may be measured from Malaipattu
  rather than from the true headwater. No geometry was invented
  or removed to close the gap.
- **Source naming, recorded as found:** Wikipedia's infobox
  gives the source as "Adanur Tank, Manimangalam village,
  Kancheepuram"; its article text gives "the Malaipattu tank
  (80.00° longitude and 12.93° latitude) near Manimangalam".
  Neer Vazhvu gives "Adhanur Lake (origin)". Adanur / Adhanur
  / Malaipattu may be the same tank under variant spellings,
  but that was NOT verified — Nominatim returns nothing for
  Malaipattu tank, Manimangalam village, or Adhanur tank, so
  no Nominatim source point exists. The line's `from` field
  therefore says "near Adhanur / Malaipattu tank" and the
  start coordinates are the OSM way start, not a verified tank
  location. Do not present the line start as a verified tank.

## Geography the line encodes

- **Source end**: OSM way start (79.9821856E, 12.8437178N),
  southwest of Malaipattu tank, in the Guduvancheri hills /
  Adhanur area, Sriperumbudur taluk (see the gap note above).
- **Course**: headwater → Manimangalam / Malaipattu →
  Thiruneermalai (Chembarambakkam surplus joins, 0.44 km
  off-line at 25.1 km along) → Tambaram → Nandambakkam (enters
  Chennai) → Manapakkam → Guindy (past Guindy National Park
  and the IIT Madras campus) → Jafferkhanpet, Saidapet →
  Kotturpuram → Adyar → Bay of Bengal. About 24 km of the
  course lies in the Chennai Metropolitan Area, ~15 km within
  Chennai district (Wikipedia).
- **Mouth**: Bay of Bengal at the Adyar estuary, Chennai (line
  end 80.2774629E, 13.0126145N).
- **Landmarks on the line** (Nominatim points, 2026-11-29,
  except Malaipattu which uses published Wikipedia coords):
  Malaipattu tank 6.78 km off-line at 11.6 km along;
  Chembarambakkam Lake 7.35 km off-line at 27.5 km along (the
  lake feeds the river via its surplus at Thiruneermalai, it
  is not on the channel); Tambaram 2.80 km off-line at 20.8 km
  along; Thiruneermalai 0.44 km off-line at 25.1 km along;
  Ekkattuthangal 0.31 km off-line at 40.4 km along; Nandanam
  0.58 km off-line at 45.8 km along; Boat Club 0.45 km off-line
  at 46.5 km along. These are town/landmark centres, NOT PRS
  endpoints — their along-line positions do not define the PRS
  stretches below.
- **Sinuosity 1.36** (straight source-to-mouth 37.1 km).
- **Catchment (context, not computed here):** ~860 sq km,
  collecting surplus from about 200 tanks and lakes
  (Wikipedia en:Adyar River).

## PRS (context only — not used as a clip)

- **Priority I in both CPCB editions.** PRS 2022 stretch
  Tambaram to Nandanam, **30.10 km** (the WQ worker owns the
  PRS 2022 citation and its max BOD). PRS 2025 stretch
  Ekkattuthangal to near Boat Club (per task brief), with the
  headline maximum BOD **rising 40 → 62 mg/l** between the two
  editions — 40 is the earlier-edition figure, 62 the PRS 2025
  figure; do not attach 62 to the 2022 stretch.
- The PRS 2022 stretch (Tambaram → Nandanam) spans roughly
  20.8 → 45.8 km along this line by the landmark centres, i.e.
  ~25 km of along-line distance between town centres — the
  30.10 km PRS length is a stretch length, not a distance
  between these two Nominatim points, and the two must not be
  equated.

## Overlaps and traps

- **Adyar Creek: NOT in this line.** Way 111749073 ("Adyar
  Creek", `waterway=stream`, 41 pts, (80.2631657E,
  13.0211257N) → (80.2750270E, 13.0130658N); saved as
  `work/river/raw/overpass_adyar_creek.json`) is the estuary
  backwater formed by sandbars at the mouth (Wikipedia). It
  does NOT chain exactly onto the relation's mouth end, it is
  tagged stream not river, and the relation already reaches
  the Bay of Bengal. Way 354526379 ("Adyar creek", no
  waterway tag) is a closed loop, not a channel. Neither is
  merged. Do not row the creek as river length.
- **Buckingham Canal: NOT in this line.** The canal runs
  parallel to the Adyar through Chennai; it is a canal
  (`waterway=canal`), not a PRS river, and none of its ways is
  in relation 8336182 or named Adyar River. Do not merge it.
  (The Cooum build had the same trap; the Adyar's southern
  canal reach is the same waterway.)
- **Cooum River:** runs parallel to the north; a separate
  Priority I river, not this build. The two rivers must never
  share drains, STPs, or corridor population — their 10 km
  buffers overlap heavily across Chennai, so corridor totals
  for the two rivers double-count the same city population and
  must never be added together.
- **Chembarambakkam Lake:** a reservoir that feeds the Adyar
  via surplus release at Thiruneermalai; it is not on the
  channel (7.35 km off-line) and its shoreline is not river
  length. Do not present "originates from Chembarambakkam
  Lake" as the channel source — the published origin is the
  Malaipattu / Adhanur tank, with Chembarambakkam joining
  downstream.
- **Palar / Cheyyaru / Ninjalamadu:** separate rivers west of
  the line's start (Overpass west check); not tributaries of
  the Adyar. Do not row them as Adyar reaches.
- **No Ganga overlap.** The Adyar drains to the Bay of Bengal
  at Chennai and joins no Ganga-system river.
- **Spelling:** Adyar / Adayar / அடையாறு — same river.
  "Adyar" is also a Chennai neighbourhood at the mouth; the
  line's end is the estuary in that neighbourhood.
