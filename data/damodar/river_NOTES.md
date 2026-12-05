# Damodar river line — notes

## What this file is

The Damodar centreline (`damodar_river.geojson`, single LineString) and the
10 km corridor buffer (`damodar_corridor_buffer.geojson`, single Polygon),
built from OpenStreetMap relation **12559153**.

## How it was built

- Nominatim search "Damodar" returns osm_id 12559153 (relation,
  type=waterway, waterway=river, wikidata Q1971511, wikipedia
  en:Damodar River, destination=Hooghly, name "Damodar").
  (Nominatim "Damodar River" returns the same relation plus member ways.)
- The Overpass API returned HTTP 406 for this build (as it did for the
  Hindon, Sabarmati and Chambal builds — see `raw/overpass_damodar_406.json`),
  and the kumi mirror returned HTTP 429, so the relation was fetched via
  the OSM API `https://api.openstreetmap.org/api/0.6/relation/12559153/full`
  — HTTP 200, 383,580 bytes, **17 ways, 1,964 nodes**, saved as
  `raw/osm_damodar_relation.xml`. Nominatim responses saved as
  `raw/nominatim_damodar.json` and `raw/nominatim_damodar_river.json`.
- Build script `work/build_river_damodar.py` (adapted from the Chambal
  `build_river_chambal.py`): parses the XML, follows the relation members
  in order, chains the ways, projects to Lambert Azimuthal Equal-Area
  centred on the river centroid, builds the 10 km buffer. Result: **1 chain,
  no gaps**, simplified to 713 points. Stats in `work/river_stats.json`.
- All 17 member ways chain end-to-end in member order with zero gaps
  (all role empty, all tagged waterway=river, name=Damodar), including
  five 2-node tunnel=culvert segments near Beguahana (ways 1042212847,
  1042212848, 1042212850, 1042216724, 1042216725) where the river passes
  under structures. No tributary ways are members of the relation.
- Overpass ambiguity: the Overpass query could not be run (406/429), so
  other "Damodar" relations could not be enumerated that way. The
  relation used is confirmed as the main stem by its tags (name=Damodar,
  waterway=river, destination=Hooghly, wikidata Q1971511 = the Damodar
  River article), its 17 ways running continuously from Chulhapani
  (Latehar) to the Hooghly, and its Nominatim display name "Damodar,
  India". No other Damodar river relation was found in the Nominatim
  results (the only other hit was a railway station node in Burnpur).

## Length — an honest discrepancy (OSM is SHORTER than published)

- **OSM centreline as built: 560.5 km** (LAEA).
- Published figure: **592 km** (Wikipedia "Damodar River"; Encyclopaedia
  Britannica "Damodar River", "368 miles (592 km)"; also mapsofindia.com
  and Vajiram & Ravi).
- The 31.5 km gap is NOT resolved here. Possible contributors: the OSM
  line follows the Amta channel to the Hooghly, while the published
  592 km may measure the historic main channel, or include the lower
  Mundeswari/Rupnarayan distributary reach; the published figure may
  also be a rounded textbook value. The file reports 560.5 km and states
  the published 592 km here rather than forcing a match.
- Unlike the Chambal (OSM longer than published), here OSM is shorter —
  the same direction as the Hindon build.

## Identity (verified)

- Origin: Chulhapani (Chandwa/Tori), Khamarpat Hill, Chota Nagpur
  Plateau, Latehar district, Jharkhand. Start of the built line:
  (84.6998525, 23.6522967).
- Mouth: Hooghly River, Howrah district, West Bengal (Wikipedia infobox;
  Britannica: "join the Hugli (Hooghly) River southwest of Kolkata").
  End of the built line: (88.0942857, 22.35538) — the Amta-channel mouth
  area, south of Uluberia. The Damodar bifurcates at Beguahana in its
  lower course: the main flow passes through the Mundeswari channel and
  discharges into the Rupnarayan, while the Amta channel carries flood
  discharge to the Hooghly (testbook/mapsofindia summaries of the
  bifurcation). The OSM relation follows the Amta channel to the Hooghly;
  the Mundeswari/Rupnarayan distributary is NOT in this centreline.
  The built mouth has not been ground-checked against a gazetteer
  coordinate for the Amta-channel outfall; the OSM end is taken as the
  mouth as mapped.
- Length (published): 592 km; basin/command area: 24,235 sq km
  (Wikipedia); states: Jharkhand, West Bengal. Rain-fed; known as the
  "Sorrow of Bengal" / "River of Sorrows" for its floods. Average
  discharge 296 m³/s (Wikipedia, citing UNH/GRDC Rhondia station).
- Course (upstream → downstream): Chandwa/Latehar (Jharkhand) →
  Ramgarh → Tenughat → Bokaro → Dhanbad/Jharia coalfield → Panchet →
  Asansol → Raniganj → Durgapur → Bardhaman → (bifurcation at
  Beguahana) → Amta channel → Hooghly near Uluberia/Shyampur.
- Tributaries: left-bank Barakar (largest tributary), Konar, Jamunia,
  Nunia; right-bank Sali (West Bengal); also Bokaro, Haharo, Ghari,
  Guaia, Khadia and Bhera (Wikipedia "Damodar River", tributaries
  section). The Damodar and the Barakar trifurcate the Chota Nagpur
  plateau.
- Dams/barrages downstream: Tenughat Dam (1978, outside DVC control);
  DVC dams — Tilaiya (Barakar, 1953), Konar (1955), Maithon (Barakar,
  1957), Panchet (Damodar, 1958); Durgapur Barrage (1955). DVC came
  into being 7 July 1948 (Act No. XIV of 1948), the first multipurpose
  river valley project of independent India.
- Buffer area: **10,102 km²**.

## Gaps

- The 592 km vs 560.5 km length discrepancy above is unresolved (see
  above; the bifurcation means "the Damodar's length" depends on which
  lower channel is measured).
- The Mundeswari/Rupnarayan distributary is not in the centreline; the
  towns worker / coordinator should decide whether it needs a separate
  line or a note on the map, since most of the lower-course flow goes
  that way.
- The river line is the OSM centreline; it is not a surveyed channel and
  carries no flow or width data.
- No gaps in chaining: all 17 member ways form a single chain.
- The built mouth (88.0942857°E, 22.35538°N) vs the "Hooghly, Howrah
  district" mouth has not been ground-checked against a gazetteer
  coordinate for the Amta-channel outfall.
