# Chambal river line — notes

## What this file is

The Chambal centreline (`chambal_river.geojson`, single LineString) and the
10 km corridor buffer (`chambal_corridor_buffer.geojson`, single Polygon),
built from OpenStreetMap relation **8385364**.

## How it was built

- Nominatim search "Chambal" returns osm_id 8385364 (relation,
  type=waterway, waterway=river, wikidata Q1060631, name "Chambal").
  (Nominatim "Chambal River" returns only member ways, e.g. 664610826 and
  667754684 — the relation is found by searching the bare name "Chambal".)
- The Overpass API returned HTTP 406 for this build (as it did for the
  Hindon and Sabarmati builds — see `raw/op1.json`, `raw/overpass_chambal_relations.json`),
  and the alternate mirrors (overpass.kumi.systems, overpass.private.coffee,
  overpass.nchc.org.tw) were unreachable from this VM, so the relation was
  fetched via the OSM API `https://api.openstreetmap.org/api/0.6/relation/8385364/full`
  — HTTP 200, 1,183,961 bytes, **7 ways, 6,149 nodes**, saved as
  `raw/osm_chambal_relation.xml`.
- Build script `work/build_river_chambal.py` (adapted from the Hindon
  `build_river_hindon.py`): parses the XML, follows the relation members
  in order, chains the ways, projects to Lambert Azimuthal Equal-Area
  centred on the river centroid, builds the 10 km buffer. Result: **1 chain,
  no gaps**, simplified to 1,382 points. Stats in `work/river_stats.json`.
- The 7 member ways chain end-to-end in member order with zero gaps:
  184401889 (headwater stream, role empty) → 184405812 → 82453611 →
  1385918336 → 1385918337 (3-node tunnel=flooded segment) → 82449773 →
  184445944. Way 184401889 is tagged waterway=stream, not river — it is
  the headwater reach, included because it connects exactly to the first
  main_stream way; it is not a tributary.

## Length — an honest discrepancy (OSM is LONGER than published)

- **OSM centreline as built: 1,014.3 km** (LAEA).
- Published figure: **960 km** (Wikipedia "Chambal River"; Central Water
  Commission morphological study of the Yamuna, also cited by
  mapsofindia.com and currentaffairs.adda247.com).
- The 54 km gap is NOT resolved here. Unlike the Hindon (where OSM was
  shorter than published), here the OSM line is LONGER. Possible
  contributors: the published 960 km may be a rounded / straightened
  figure, while the OSM centreline follows every meander (the Chambal is
  famously meandering through its ravines); and published figures vary
  widely by source — 965 km (testbook), 1,024 km (testbook, second figure
  on the same page), ~1,050 km (testbook range "960 to 1,050 km"). The
  OSM 1,014.3 km sits inside that published range. The file reports
  1,014.3 km and states the published 960 km here rather than forcing a
  match.
- Reach breakdown (mapsofindia.com, consistent with the 960 km total):
  ~346 km in Madhya Pradesh, ~225 km in Rajasthan, ~217 km as the
  MP–Rajasthan boundary, ~145 km as the MP–UP boundary, ~32 km in UP
  before the confluence (sums to ~965 km).

## Identity (verified)

- Origin: Janapav hills (Singar Chouri crest), Vindhya Range, ~15 km
  west-southwest of Mhow, Indore district, Madhya Pradesh, ~843–854 m
  elevation. Start of the built line: (75.6898963, 22.4922709).
- Mouth: Yamuna near Sahon village, Etawah district, Uttar Pradesh
  (CWC morphological study); also described as Pachnada near Bhareh, at
  the meeting of the Kwari, Chambal, Sind, Yamuna and Pahuj. End of the
  built line: (79.2501569, 26.492497).
- Length (published): 960 km; catchment: 143,219 sq km (76,854 in MP,
  65,264 in Rajasthan, 1,101 in UP); states: Madhya Pradesh, Rajasthan,
  Uttar Pradesh. Longest tributary of the Yamuna; perennial, rain-fed.
- Course (upstream → downstream): Mhow/Janapav (MP) → Nagda → Gandhi
  Sagar → Rawatbhata / Rana Pratap Sagar → Jawahar Sagar → Kota
  (Rajasthan) → MP–Rajasthan boundary → Dholpur → MP–UP boundary →
  Yamuna near Etawah.
- Tributaries: left-bank Banas, Mej; right-bank Kalisindh, Parbati,
  Shipra, Kuno, Newaj. Dams/barrage downstream: Gandhi Sagar, Rana
  Pratap Sagar, Jawahar Sagar, Kota Barrage.
- Buffer area: **17,648 km²**.

## Gaps

- The 960 km vs 1,014.3 km length discrepancy above is unresolved (see
  above; published figures themselves span 960–1,050 km).
- The river line is the OSM centreline; it is not a surveyed channel and
  carries no flow or width data.
- No gaps in chaining: all 7 member ways form a single chain.
- The built mouth (79.2501569°E, 26.492497°N) vs the CWC "Sahon village"
  confluence has not been ground-checked against a gazetteer coordinate
  for Sahon; the OSM end is taken as the mouth as mapped.
