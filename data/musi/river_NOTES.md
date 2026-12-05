# Musi river line — notes

## What this file is

The Musi centreline (`musi_river.geojson`, single LineString) and the
10 km corridor buffer (`musi_corridor_buffer.geojson`, single Polygon),
built from OpenStreetMap relation **11083180**.

## How it was built

- Nominatim search "Musi" returns osm_id **11083180** (relation,
  "Musi, Telangana, India"). Corroborated by teluguhistory.org, which cites
  "Musi river (waterway relation 11083180)".
- The OSM API `https://api.openstreetmap.org/api/0.6/relation/11083180/full`
  — HTTP 200, 891,853 bytes, **22 ways, 4,559 nodes**, saved as
  `raw/osm_musi_relation.xml`. (The Overpass API returned HTTP 406, as it
  did for the Sabarmati and Hindon builds, so the OSM API relation/full
  endpoint was used instead. Alternate Overpass mirrors were not needed
  once the relation id was confirmed.)
- Relation tags: name=Musi, waterway=river, type=waterway,
  destination=Krishna, wikidata=Q185720, wikipedia=en:Musi River (India).
- Build script `work/build_river_musi.py` (adapted from the Hindon
  `build_river_hindon.py`): parses the XML, follows the relation members
  in order, chains the ways, projects to Lambert Azimuthal Equal-Area
  centred on the river centroid, builds the 10 km buffer. Result: **1 chain,
  no gaps**, simplified to 460 points. Stats in `work/river_stats.json`.

## Length — an honest discrepancy (OSM LONGER than published)

- **OSM centreline as built: 295.7 km** (LAEA; haversine segment sum on the
  simplified line gives 290.9 km, consistent — simplification shortens it
  slightly).
- Published figures: **250 km** (Wikipedia "Musi River (India)" infobox);
  **~240 km** in other published summaries (e.g. Ensure IAS current-affairs
  brief; the task brief's "~240 km"). waterwaymap.org (OSM-derived) lists a
  "Musi River" of 214 km alongside shorter same-named reaches (47/32/23/5 km),
  i.e. a different/older grouping of the OSM ways, not an independent survey.
- The ~46–56 km gap is NOT resolved here. Possible contributors: the OSM
  relation counts the full meander (start-to-end straight line is only
  ~199 km, so sinuosity ~1.49); the published 240–250 km figures are rounded
  and may be measured along a straighter course or exclude the winding
  headwater reach in the Ananthagiri Hills (the line's westernmost point,
  77.9132°E, is reached ~20 points in, i.e. the headwaters meander west
  before turning east) and the southward bend of the lower reach; and the
  relation may include headwater stream length (the Musi is formed by the
  Musa and Esi streams meeting near Langar Houz) that the published figure
  counts from the confluence instead. The file reports 295.7 km and states
  the published 240–250 km here rather than forcing a match.
- The course matches the published description throughout: the line runs
  east from the Ananthagiri Hills, passes Hyderabad at ~78.49°E/17.38°N,
  turns south after ~79.4°E (Wikipedia: "turning south at Chittaloor"), and
  ends at the Krishna confluence.
- The mouth matches well: built end (79.6739°E, 16.6925°N) vs the published
  confluence at Vadapally/Wazirabad near Miryalaguda, Nalgonda district
  (~16.69°N, 79.67°E).

## Identity (verified)

- Origin: Ananthagiri Hills, near Vikarabad, Vikarabad district, Telangana.
  Start of the built line: (77.9985108, 17.3166885).
- Mouth: Krishna River at Vadapally (Wazirabad) near Miryalaguda, Nalgonda
  district, Telangana. End of the built line: (79.6739408, 16.6924558).
- Length (published): 240–250 km (Wikipedia infobox 250 km); OSM centreline
  295.7 km — see discrepancy above.
- Other names: Muchukunda / Musunuru river.
- States: Telangana only. Tributary of the Krishna.
- Course (upstream → downstream): Ananthagiri Hills (Vikarabad) → Osman
  Sagar / Himayat Sagar reservoirs → Hyderabad (divides the Old City from
  the newer city) → east across Ranga Reddy / Nalgonda districts, turning
  south at Chittaloor → Krishna at Vadapally.
- Reservoirs: Osman Sagar (Gandipet, built 1920, on the Musi) and Himayat
  Sagar (built 1927, on the Esi tributary).
- Buffer area: **5,646 km²**.

## Gaps

- The 250 km (published) vs 295.7 km (OSM) length discrepancy above is
  unresolved.
- The river line is the OSM centreline; it is not a surveyed channel and
  carries no flow or width data.
- No gaps in chaining: all 22 member ways form a single chain.
