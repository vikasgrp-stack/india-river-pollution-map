# Gomti river line — notes

## What this file is

The Gomti centreline (`gomti_river.geojson`, single LineString) and the
10 km corridor buffer (`gomti_corridor_buffer.geojson`, single Polygon),
built from OpenStreetMap relation **325822**.

## How it was built

- Nominatim search "Gomti River" returns osm_id 325822 (relation,
  waterway=river, Uttar Pradesh, India). The Gujarat "Gomti River" ways
  (Devbhumi Dwarka) are a different river and were not used.
- The Overpass API was tried first, as specified: overpass-api.de returns
  HTTP 406 via this VM's egress proxy, and the kumi / private.coffee /
  nchc mirrors fail the same way — the same block the Hindon build hit.
  The failed query and 406 response are saved as
  `raw/overpass_gomti_relation.json`.
- Fallback, exactly as for Hindon: the OSM API
  `https://api.openstreetmap.org/api/0.6/relation/325822/full` — HTTP 200,
  2,091,324 bytes, **23 ways, 10,792 nodes**, saved as
  `raw/osm_gomti_relation.xml`.
- Build script `work/build_river_gomti.py` (adapted from the Hindon
  `build_river_hindon.py`): parses the XML, follows the relation members
  in order, chains the ways, orients the line origin → mouth, projects to
  Lambert Azimuthal Equal-Area centred on the river centroid, builds the
  10 km buffer. Result: **1 chain, no gaps**, simplified to 2,084 points.
  Stats in `work/river_stats.json`.

## Length — an honest discrepancy

- **OSM centreline as built: 902.3 km** (LAEA).
- Published figures disagree with each other:
  - **940 km** — the most commonly cited figure (Wikipedia "Gomti River"
    pollution section; IJSRD 2016 Gomti paper; CPCB restoration-plan
    literature). Also given as the length in most reference works.
  - **960 km** — Wikipedia infobox ("Length 960 km (600 mi)") and the
    CPCB/Academia restoration-plan paper ("entire course of 960 kms").
  - **821 km** — the UPPCB action plan itself ("during its journey, it
    traverses approximately 821 Kms"), unexplained and inconsistent with
    the other two; possibly measured only over the Sitapur–Kaithi polluted
    stretch, but the plan does not say so.
- The OSM line is 37.7 km short of 940 km and 57.7 km short of 960 km.
  The gap is NOT resolved here. Possible contributors: the OSM relation
  may start at the perennial reach rather than the lake itself; the
  published figures may count the full meander and upper ephemeral
  reaches; and OSM centrelines simplify meanders. The file reports
  902.3 km and states the published figures here rather than forcing a
  match.
- The endpoints match the published geography well: the built start
  (80.1449°E, 28.3667°N) is Gomat Taal / Fulhar Jheel near Madho Tanda,
  Pilibhit (published 28.37°N, 80.14°E); the built end (83.1726°E,
  25.5076°N) is the confluence with the Ganga at Kaithi, Ghazipur, near
  Saidpur (published ~25.50°N, 83.17°E). Note the Wikipedia infobox
  source coordinates (25.61222°N, 80.11647°E) are plainly wrong — they
  point near Jaunpur, not Pilibhit — and were not used.
- **Buffer area: 11,345 km²** (10 km buffer, LAEA).
- Catchment (published): 30,437 sq km (CPCB restoration plan). Average
  discharge at Kaithi: 234 m³/s (Wikipedia).

## Identity (verified)

- Origin: Gomat Taal (Gomath Tal / Fulhar Jheel), near Madho Tanda,
  Pilibhit district, Uttar Pradesh, in/near the Pilibhit Tiger Reserve,
  elevation ~185–200 m. Start of the built line: (80.1448526, 28.3667065).
- Mouth: Ganga at Kaithi, Ghazipur district (near Saidpur, bordering
  Varanasi), elevation ~61–62 m. End of the built line:
  (83.1726051, 25.5075781). The Markandey Mahadeo temple stands at the
  confluence.
- States: Uttar Pradesh only. Entirely rain-fed / groundwater-fed
  (monsoon + groundwater); an alluvial river of the Ganga Plain.
- Course (districts, upstream → downstream): Pilibhit → Shahjahanpur →
  Lakhimpur Kheri → Sitapur → Hardoi → Lucknow → Barabanki → Amethi →
  Sultanpur → Jaunpur → Ghazipur → Ganga.
- Tributaries: Sai (the major tributary, joins near Jaunpur; drains
  ~12,900 sq km, ~43% of the basin) is right-bank; Kathina (joins at
  Mailani), Sarayan (joins in Sitapur district), Gon, Reth, Kalyani,
  Chowka, Bhainsi, Pili. The Gaihaaee joins ~20 km from the origin.
- Polluted stretch (CPCB/UPPCB): Priority-III, Sitapur → Kaithi
  (Ghazipur). The UPPCB action plan counts 68 drains and 30 industries
  discharging ~865 MLD (835 MLD sewage + ~30 MLD industrial effluent)
  in that stretch.
- Notable: 25 city drains pour into the river in the Lucknow area
  (Wikipedia); the Gomti barrage at Lucknow converts the river into a
  lake at the downstream end of the city; the 345 MLD Bharwara STP was
  laid in 2008 as "Asia's largest" and was running at ~10% of capacity
  in 2014.

## Gaps

- The 940/960 km vs 902.3 km length discrepancy above is unresolved,
  and the UPPCB plan's own 821 km figure is unexplained.
- The river line is the OSM centreline; it is not a surveyed channel and
  carries no flow or width data.
- No gaps in chaining: all 23 member ways form a single chain.
- Overpass is unreachable from this VM, so no basin-wide Overpass query
  for drain ways was possible (see drain_courses_NOTES.md).
