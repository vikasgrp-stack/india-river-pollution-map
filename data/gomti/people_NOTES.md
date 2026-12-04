# Gomti towns dataset — people_NOTES.md

Built 27 Nov 2026 (river-map project, Gomti river). Companion files:
`people.csv` (36 rows), `people.geojson` (36 features), build script
`work/build_people_gomti.py`. Do not compute the GHSL corridor population
from this file — the coordinator does that at assembly.

## Headline numbers

- **36 towns** (35 distinct towns + Lucknow as two Census rows: M Corp. and
  Cantonment Board) whose centres fall within 10 km of the Gomti centreline.
- **Census 2011 population sum: 3,704,748** (includes both Lucknow rows:
  2,817,105 + 63,003).
- **MLAs verified: 36/36** — Tier 1 (MyNeta/ADR UP 2022 winners list): 30;
  Tier 2 (ECI-compiled UP 2022 results table): 6. No blank `mla_name`.
- **Featured (6):** Lucknow, Jaunpur, Sultanpur, Lucknow Cantonment,
  Bakshi Ka Talab, Mohammadi.
- Candidates examined: **148** (120 in the 10 core districts + 28 in the
  2 border districts checked for completeness). IN 36, OUT 99, could not be
  geocoded 13.

## 1. Method (Ganga v2 / Yamuna towns-expansion method)

- Census 2011 **town-proper** figures only, from the populationindia.com
  Primary Census Abstract (PCA) town rows. **Never** urban agglomeration
  (UA) figures. `population_basis` names the town row and status
  (M Corp. / CB / NPP / NP / CT) for every row.
- Effective literacy (literates aged 7+ as a share of population aged 7+),
  taken from the PI row and cross-checked by recomputation
  (literates / (population − children 0–6)); all 36 rows agree within
  0.05 points.
- Sex ratio = females per 1,000 males, recomputed from the PI M/F figures
  (round half up, whole number).
- `urban_pct` / `rural_pct` and the `livelihoods` 4-category worker shares
  are the **district** Census 2011 figures (2011 district geography), from
  the populationindia.com district PCA pages. `livelihoods` uses the
  district main+marginal worker split: cultivators, agricultural
  labourers, household industry, other workers. See §12.
- Coordinates: Wikipedia article coordinates preferred where they exist
  and agree with a second source; otherwise Nominatim, Wikidata P625, or
  a verified mapsofindia.com point. `coord_source` is recorded per row.
  Distances are equirectangular at the town latitude (same method as the
  Yamuna `buffer_test.py`), measured to the nearest point of the OSM
  centreline.
- MLA: every row verified against MyNeta (ADR) UP 2022 winners (Tier 1)
  or, where the seat is missing from the MyNeta table as served on
  27 Nov 2026, the ECI-compiled UP 2022 results table (Tier 2,
  topanalytica.in). `mla_election_year` is 2022 for all rows.
  `mla_source` is recorded for every row. No MLA was guessed.
- `featured` is the string "True"/"False" in the CSV and in the GeoJSON
  properties (never JSON true/false). GeoJSON feature count equals the CSV
  row count (36 = 36). Numbers are numbers in the GeoJSON; blank fields
  are "".

## 2. River and corridor

- River: the Gomti, a Ganga tributary in Uttar Pradesh — origin Gomat Taal
  near Madhotanda, Pilibhit; flows through Shahjahanpur, Lakhimpur Kheri,
  Sitapur, Hardoi, Lucknow, Barabanki, Sultanpur, Jaunpur; joins the Ganga
  near Saidpur/Kaithi, Ghazipur.
- Centreline: OSM relation 325822, fetched via the Overpass API
  (`raw/overpass_gomti_relation_325822.json`); 23 `main_stream` ways in
  `gomti_river.geojson`. Projected main-stem length 898.8 km (published
  length per Wikipedia is 960 km). Corridor: 10 km buffer around the
  centreline (`gomti_corridor_buffer.geojson`), built by equirectangular
  projection at mean latitude 27.40 (not EPSG:3857). Bounds
  lat 25.49–28.37, lon 80.14–83.17.

## 3. Candidate enumeration

- District PCA pages (populationindia.com) for the 10 core districts
  (PI/Census codes in brackets): Pilibhit (151), Shahjahanpur (152),
  Lakhimpur Kheri (153), Sitapur (154), Hardoi (155), Lucknow (157),
  Bara Banki (176), Sultanpur (179), Jaunpur (194), Ghazipur (195) —
  120 towns. Plus 2 border districts as a completeness check, Unnao (156)
  and Ambedkar Nagar (178) — 28 towns. Total 148 candidates
  (`work/candidates.json`). Raw district HTML is under `raw/`.
- Geocoding: Nominatim structured query first (77 OK), then Wikipedia
  search API + loose Nominatim + Wikidata P625 fallbacks, then manual
  verification of the hard cases. Scripts: `work/step2_geocode.py`,
  `work/step2b_fallback_coords.py`, `work/step2c_wikidata.py`,
  `work/step2d_consolidate_coords.py`, `work/step3_buffer_test.py`,
  `work/step4_fetch_pi_towns.py`.
- Note on Sultanpur district geography: the PI Sultanpur district
  (pop 3,797,117) is the **undivided 2011 district**, including the Amethi
  tehsil towns (Amethi, Musafirkhana, Kathaura, Korwa, etc.). District
  urban/rural and worker figures are internally consistent with that
  geography; the district figures attached to Sultanpur-district towns use
  it. Amethi district was carved out in 2010 but the 2011 PCA still
  reports the undivided district.

## 4. Towns included (36 rows)

Distances are to the nearest point of the Gomti centreline, after the
final coordinate switches (§8) and the Kursath correction (§7). Sorted by
population, as in `people.csv`.

| Town | District | Status | Pop 2011 | Dist km | Constituency | MLA | Party | Tier |
|---|---|---|---|---|---|---|---|---|
| Lucknow | Lucknow | M Corp. | 2817105 | 1.42 | Lucknow Central | Ravidas Mehrotra | Samajwadi Party (SP) | 2 |
| Jaunpur | Jaunpur | NPP | 180362 | 0.25 | Jaunpur | Girish Chandra Yadav | Bharatiya Janata Party (BJP) | 1 |
| Sultanpur | Sultanpur | NPP | 107640 | 1.38 | Sultanpur | Vinod Singh | Bharatiya Janata Party (BJP) | 1 |
| Lucknow Cantonment | Lucknow | CB | 63003 | 2.26 | Lucknow Cantonment | Brajesh Pathak | Bharatiya Janata Party (BJP) | 2 |
| Bakshi Ka Talab | Lucknow | NP | 49166 | 3.80 | Bakshi Ka Talab | Yogesh Shukla | Bharatiya Janata Party (BJP) | 1 |
| Mohammadi | Lakhimpur Kheri | NPP | 44968 | 4.57 | Mohammadi | Lokendra Pratap Singh | Bharatiya Janata Party (BJP) | 2 |
| Pihani | Hardoi | NPP | 36014 | 9.56 | Gopamau | Shyam Prakash | Bharatiya Janata Party (BJP) | 1 |
| Zaidpur | Barabanki | NP | 34443 | 8.59 | Zaidpur | Gaurav Kumar | Samajwadi Party (SP) | 1 |
| Barel | Barabanki | CT | 27207 | 9.61 | Barabanki | Dharmraj Singh Yadav | Samajwadi Party (SP) | 1 |
| Sidhauli | Sitapur | NP | 24976 | 9.50 | Sidhauli | Manish Rawat | Bharatiya Janata Party (BJP) | 1 |
| Saidpur | Ghazipur | NP | 24338 | 4.78 | Saidpur | Ankit Bharti | Samajwadi Party (SP) | 2 |
| Khetasarai | Jaunpur | NP | 19438 | 6.40 | Jaunpur | Girish Chandra Yadav | Bharatiya Janata Party (BJP) | 1 |
| Kakori | Lucknow | NP | 19403 | 7.40 | Malihabad | Jai Devi | Bharatiya Janata Party (BJP) | 1 |
| Misrikh-cum-Neemsar | Sitapur | NPP | 18388 | 8.47 | Misrikh | Ramkrishna Bhargava | Bharatiya Janata Party (BJP) | 1 |
| Khutar | Shahjahanpur | NP | 17423 | 9.17 | Powayan | Chetram | Bharatiya Janata Party (BJP) | 1 |
| Haidergarh | Barabanki | NP | 17200 | 4.70 | Haidergarh | Dinesh Rawat | Bharatiya Janata Party (BJP) | 1 |
| Gopamau | Hardoi | NP | 15526 | 3.85 | Gopamau | Shyam Prakash | Bharatiya Janata Party (BJP) | 1 |
| Barwar | Lakhimpur Kheri | NP | 14196 | 2.96 | Mohammadi | Lokendra Pratap Singh | Bharatiya Janata Party (BJP) | 2 |
| Subeha | Barabanki | NP | 13772 | 1.17 | Haidergarh | Dinesh Rawat | Bharatiya Janata Party (BJP) | 1 |
| Amethi | Lucknow | NP | 13530 | 1.97 | Mohanlalganj | Amresh Kumar | Bharatiya Janata Party (BJP) | 1 |
| Kerakat | Jaunpur | NP | 13525 | 0.29 | Kerakat | Tufani Saroj | Samajwadi Party (SP) | 1 |
| Siddhaur | Barabanki | NP | 12438 | 9.39 | Zaidpur | Gaurav Kumar | Samajwadi Party (SP) | 1 |
| Satrikh | Barabanki | NP | 12107 | 7.56 | Barabanki | Dharmraj Singh Yadav | Samajwadi Party (SP) | 1 |
| Maigalganj | Lakhimpur Kheri | CT | 11325 | 4.99 | Mohammadi | Lokendra Pratap Singh | Bharatiya Janata Party (BJP) | 2 |
| Jafarabad | Jaunpur | NP | 10792 | 3.23 | Zafrabad | Jagdish Narayan | Suheldev Bharatiya Samaj Party (SBSP) | 1 |
| Sarsawan | Lucknow | CT | 10655 | 2.27 | Bakshi Ka Talab | Yogesh Shukla | Bharatiya Janata Party (BJP) | 1 |
| Beniganj | Hardoi | NP | 10173 | 5.61 | Balamau | Rampal Verma | Bharatiya Janata Party (BJP) | 1 |
| Gosainganj | Lucknow | NP | 9649 | 3.84 | Mohanlalganj | Amresh Kumar | Bharatiya Janata Party (BJP) | 1 |
| Koeripur | Sultanpur | NP | 8927 | 5.03 | Lambhua | Sitaram Verma | Bharatiya Janata Party (BJP) | 1 |
| Mahona | Lucknow | NP | 8557 | 8.26 | Bakshi Ka Talab | Yogesh Shukla | Bharatiya Janata Party (BJP) | 1 |
| Kadipur | Sultanpur | NP | 8010 | 3.65 | Kadipur | Rajesh Kumar Gautam | Bharatiya Janata Party (BJP) | 1 |
| Musafirkhana | Sultanpur | NP | 7999 | 1.38 | Gauriganj | Rakesh Pratap Singh | Samajwadi Party (SP) | 1 |
| Itaunja | Lucknow | NP | 7305 | 7.93 | Bakshi Ka Talab | Yogesh Shukla | Bharatiya Janata Party (BJP) | 1 |
| Mahimapur | Jaunpur | CT | 5280 | 7.17 | Malhani | Lucky Yadav | Samajwadi Party (SP) | 1 |
| Banjarepur | Jaunpur | CT | 5108 | 6.19 | Kerakat | Tufani Saroj | Samajwadi Party (SP) | 1 |
| Sadatmasaura | Jaunpur | CT | 4800 | 6.56 | Malhani | Lucky Yadav | Samajwadi Party (SP) | 1 |

**Borderline IN towns (within 1 km of the 10 km edge — the coordinate
choice could flip inclusion):** Barel 9.61, Pihani 9.56, Sidhauli 9.50,
Siddhaur 9.39, Khutar 9.17. Each is flagged in its row's `notes`. Their
coordinates are each corroborated by two independent sources (Wikipedia
article coordinates + Nominatim, or mapsofindia + a second site), except
Barel, whose mapsofindia point (Census code 164845) is corroborated by a
housing.com point 0.8 km away. Kakori moved from 9.05 to 7.40 km when its
coordinate was switched to the Wikipedia article point (26.88, 80.80).

## 5. Towns excluded — near misses (10–20 km)

| Town | District | Dist km |
|---|---|---|
| Powayan | Shahjahanpur | 10.40 |
| Malihabad | Lucknow | 11.68 |
| Banki | Barabanki | 12.01 |
| Nagram | Lucknow | 13.50 |
| Kalli Pashchim | Lucknow | 14.27 |
| Dhakauli | Barabanki | 14.49 |
| Nawabganj | Barabanki | 14.97 |
| Shahganj | Jaunpur | 15.65 |
| Maholi | Sitapur | 15.94 |
| Puranpur | Pilibhit | 16.26 |
| Mariahu | Jaunpur | 17.05 |
| Mailani | Lakhimpur Kheri | 17.64 |
| Dostpur | Sultanpur | 17.99 |
| Kachhauna Patseni | Hardoi | 19.57 |

Powayan (10.40 km) is the closest miss. **Nawabganj (14.97 km) is the
Barabanki district HQ town** (the municipality is Nawabganj, commonly
called Barabanki); only Barel CT (9.61 km) of the Barabanki urban area
falls inside the corridor. The full OUT list (99 towns with distances) is
in `work/buffer_test.json`: 17 towns at 20–30 km, 44 at 30–50 km, 24
beyond 50 km.

## 6. Other notable exclusions (checked, not assumed)

- **District HQs are all OUT.** The Gomti passes its district
  headquarters towns at a distance: Pilibhit 44.18 km, Shahjahanpur
  35.20 km, Lakhimpur 46.50 km, Sitapur 29.10 km, Hardoi 24.11 km,
  Ghazipur 42.83 km, Barabanki (Nawabganj) 14.97 km. Only smaller
  riverside towns are IN — the corridor is a ribbon of small towns, not
  the big cities, except Lucknow, Jaunpur and Sultanpur.
- **Gola Gokarannath 22.26 km — OUT.** Wikipedia says it sits on the
  banks of the Sarayan river, a Gomti tributary: in the Gomti catchment,
  but not on the main stem.
- **Lambhua — excluded with reason.** In Census 2011 Lambhua was a
  **village** (pop 8,201), not a town; its Nagar Panchayat was
  established in 2019. Lambhua tehsil's only 2011 town is Koeripur (NP,
  8,927), which is IN. Lambhua AC still appears in the file because
  Koeripur town votes in it.
- **Mogra Badshahpur 44.68 km** — on the Sai river, not the Gomti.
- **Machhlishahr 22.90 km, Mariahu 17.05 km, Dildarnagar ~51 km,
  Bahadurganj 39.99 km, Tambaur-cum-Ahamdabad 68.71 km** — all OUT.
- **Kursath (Hardoi) — OUT, 30.57 km** after the coordinate correction.
  See §7; this is the single largest correction in the dataset.
- **Amethi (Sultanpur district) 25.52 km — OUT.** This is the Amethi
  district HQ town. It must not be confused with Amethi NP in Lucknow
  district (IN, 1.97 km, Mohanlalganj AC) — two different towns with the
  same name.

## 7. The Kursath correction — Wikipedia coordinates were wrong

Kursath NP (Census code 800924, pop 5,924) was initially IN at 3.55 km
on the Wikipedia article coordinates (27.5491, 80.2833) — a point
essentially on top of Gopamau. That point is **wrong**, and the town is
OUT:

- The Census 2011 town directory (via the Hardoi district article's town
  table) places Kursath NP in **Bilgram tehsil** — a town in Bilgram
  tehsil cannot sit at 27.55 (that is Hardoi tehsil, Gopamau pargana).
- mapsofindia.com's Kursath page (Census code 800924, PIN 241302
  Madhoganj) gives **27.1308, 80.2449**, Bilgram tehsil — saved as
  `raw/mapsofindia_kursath_bilgram.html`.
- Corroboration: Kursath Khurd village (Census code 140618) lists its
  nearest town as "Kursath (NP), 3 km"; Kursath Buzurg village sits at
  27.1417, 80.2485; Madhoganj town (PIN 241302) is at 27.12, 80.15.
  The NP's own post office is Kursath BO, PIN 241126 (Madhoganj area).
- There is **no OSM place node** for the Hardoi Kursath NP at either
  location; the only OSM "Kursath" node in the region is the Unnao
  Kursath CT (26.8705, 80.4108, 41.95 km OUT). Nominatim's 27.5492 point
  simply repeats the Wikipedia article coordinates.
- Corrected distance to the centreline: **30.57 km — OUT**.
- Consequence: the IN set is 36 rows, not 37. Kursath's MLA question is
  moot (its tehsil, Bilgram, votes in Bilgram-Mallanwan AC; the village
  next door, Kursath Khurd, is recorded as "Bilgram Assembly"). The
  original (wrong) buffer test is preserved as
  `work/buffer_test_before_kursath_fix.json`; the corrected table is
  `work/buffer_test.json`.

## 8. Coordinate switches and traps

Where Wikipedia article coordinates exist and agree with a second source
within ~2 km, the build switches to them (per the task preference) and
recomputes the distance. Switched in the final build: Sidhauli, Misrikh,
Pihani, Gopamau, Lucknow (M Corp.), Bakshi Ka Talab, Kakori, Amethi
(Lucknow), Zaidpur, Haidergarh, Siddhaur, Sultanpur, Kadipur, Kerakat,
Saidpur. Notable moves: Bakshi Ka Talab 7.51 → 3.80 km (the Nominatim
point sat ~3.7 km east of the town centre); Saidpur 5.91 → 4.78 km (the
Wikipedia point is the old town centre; the Nominatim point sat at the
Gomti–Ganga confluence); Kakori 9.05 → 7.40 km; Haidergarh 4.17 → 4.70 km.

Traps found and handled (do not reintroduce):

- **Kanth (Shahjahanpur):** Nominatim/Wikidata point 29.07, 78.63 is
  Kanth in Moradabad district — the wrong town. Correct point 27.807040,
  79.790400 (schoolrank.in GPS for Kant Town Area). Kanth is OUT either
  way; the point is recorded for the record.
- **Barwar:** Wikipedia article coordinates 25.50583, 79.13972 are a
  different Barwar (Hamirpur/Jhansi area). The Kheri town's point is
  27.8342, 80.2778 (mapsofindia.com, Mohammadi tehsil). The Barwar
  article itself says "The Gomti river flows through the town".
- **Barel:** Wikipedia "Barel" article coordinates (26.9668, 81.1899) do
  not match the town's mapsofindia point (26.9061, 81.1829, Census code
  164845), corroborated by housing.com (26.9046, 81.1902). The
  mapsofindia point is used.
- **Sarsawan (Lucknow):** Wikidata's first hit (30.016, 77.4) is Sarsawa
  in Haryana. The Lucknow CT point is 26.8086, 80.9842 (mapsofindia).
  Other Sarsawans exist in Saharanpur (Nakur AC) and Barabanki
  (Kursi AC) — neither is this town.
- **Dhakauli:** Wikidata's first hit is the Dhakauli Distributary canal
  in Haryana. The Barabanki Dhakauli point is landmark-based
  (onefivenine.com, Banki block) and approximate; the town is OUT at
  14.49 km either way. A second Dhakauli village exists in Fatehpur
  tehsil, 42 km from Barabanki HQ — a different village.
- **Banki:** mapsofindia point 26.9332, 81.1754 (Census code 801097);
  Wikipedia rounds to 27.00, 81.20. OUT at 12.01 km.
- **Jaunpur:** the Wikipedia article carries no coordinates property and
  Wikidata Q1211827 has no P625 claim, so the Nominatim point
  (25.7472, 82.6890) is kept. At 0.25 km from the river the town cannot
  fall out on a coordinate error.
- **Gosainganj:** the article has no coordinates property and Wikidata
  Q3773600 has no P625; the recorded point (26.77, 81.12) is the
  previously verified town-centre point and is kept as recorded.
- **Wikidata-only points** (no Wikipedia article coordinates; flagged in
  the row notes via `coord_source`): Koeripur, Khetasarai, Mahimapur,
  Banjarepur, Sadatmasaura. Misrikh's Wikidata point (27.45, 80.5167)
  is identical to the Wikipedia article coordinates and is recorded as
  Wikipedia.

## 9. Population notes

- **Lucknow — the UA trap.** The Wikipedia infobox population 2,902,601
  is the **urban agglomeration** figure and is NOT used. The file uses
  the Lucknow M Corp. town-proper figure **2,817,105** (PI row 800951).
  The article area 631.0 km² is UA/district-scale and is not used either:
  both Lucknow rows have blank area and density. The Cantonment is a
  separate Census town row (CB, 63,003, PI row 800952) and is kept as its
  own row, "Lucknow Cantonment" — the two rows must not be merged.
- **Misrikh:** PI population 18,388 vs Wikipedia infobox 18,390 — a
  2-person difference. The PI (Census) figure is used; the alternate is
  recorded in the row notes.
- **Wikipedia areas** are used for density only where the infobox gives
  one (10 towns): Bakshi Ka Talab 41.9, Barel 5.0, Beniganj 4.5,
  Gopamau 3.05, Kadipur 4.0, Kerakat 5.0, Musafirkhana 0.59, Pihani 5.0,
  Saidpur 5.21, Sidhauli 12.0 km². All other rows have blank area/density
  rather than a guessed figure.
- **Musafirkhana area flag:** the Wikipedia area 0.59 km² looks
  suspiciously small for a town of 7,999, giving a density of
  13,558/km². The figure is used as published but flagged in the row
  notes; treat the density with caution.
- **Saidpur area:** `wiki_towns.json` has no Saidpur entry, but the
  "Saidpur, Ghazipur" infobox carries `area_total_km2 = 5.21`, verified
  via the Wikipedia API on 27 Nov 2026 and hard-coded with its source in
  `work/build_people_gomti.py` (density 4,671/km²).
- Older Wikipedia populations are 2001 figures for Koeripur (7,268),
  Mahona (6,967), Mohammadi (38,427) and Kursath (5,654) — consistent
  with the higher 2011 PI figures used here, not a conflict.
- PI populations match the Wikipedia 2011 infobox figures exactly for
  19 towns (Bakshi Ka Talab, Barel, Beniganj, Gopamau, Haidergarh,
  Itaunja, Jafarabad, Kadipur, Kakori, Kerakat, Khutar, Pihani, Saidpur,
  Satrikh, Siddhaur, Sidhauli, Sultanpur, Zaidpur, Musafirkhana) — a
  useful cross-check that the PI town rows are the right towns.

## 10. MLA method, mapping table and name variants

- **Tier 1** = MyNeta (ADR) UP 2022 winners list (369 of 403 seats — every
  9th serial is missing from the HTML as served). **Tier 2** = the
  ECI-compiled UP 2022 results table (403/403, via topanalytica.in).
  Tier 1 and Tier 2 agree for every seat where both have a record.
  `work/mla_tier1_norm.json` and `work/mla_tier2.json` are copies of the
  files used for the Yamuna audit.
- **Tier counts in this file:** Tier 1 = 30 rows, Tier 2 = 6 rows
  (Mohammadi, Barwar, Maigalganj — Mohammdi AC; Lucknow — Lucknow
  Central; Lucknow Cantonment; Saidpur — Saidpur AC).
- **Constituency display names:** "Mohammadi" is used in the CSV although
  ECI/MyNeta spell it "Mohammdi" (noted in `mla_source` for those rows);
  "Lucknow Cantonment" is used although the Tier 2 key is "LUCKNOW
  CANTT."; "Zafrabad" is the constituency spelling for Jafarabad town.
- **Mapping confidence:** high = the town is named in the ECI
  Delimitation Order 2008 extent for the constituency, the town is the AC
  HQ, or a direct LGD town-page mapping corroborated by surrounding
  villages. Medium = tehsil/geography + surrounding-village evidence;
  those rows say "confirm against the ECI delimitation schedule" in their
  notes. Medium-confidence mappings (5): Beniganj → Balamau,
  Subeha → Haidergarh, Musafirkhana → Gauriganj, Mahimapur → Malhani,
  Sadatmasaura → Malhani. All other 31 mappings are high confidence.
- **Evidence used for the mappings** (per town, in the row notes):
  Delimitation Order 2008 extents as quoted in the constituency articles
  (Powayan, Misrikh, Sidhauli, Mohammdi — "Barbar NP of Mohammdi
  Tehsil"; Kerakat — "KCs 1 Muftiganj, 3 Thanagaddi, 4 Kerakat, 5
  Bajrangnagar, 6 Dobhi and Kerakat Nagar Panchayat"); the Lucknow
  district election plan 2012 (Kakori → Malihabad; Itaunja/Mahona →
  Bakshi Ka Talab); LGD-based bharatsurvey.org town pages (Pihani →
  Gopamau, Gosainganj → Mohanlalganj, Satrikh → Barabanki, Koeripur →
  Lambhua, Jafarabad → Zafrabad, Musafirkhana → Gauriganj, Beniganj →
  Balamau); onefivenine.com village/locality pages for the town itself or
  for all surrounding villages (Khetasarai → Jaunpur; Mahimapur/
  Sadatmasaura → Malhani; Banjarepur → Kerakat; Sarsawan → Bakshi Ka
  Talab; Amethi (Lucknow) → Mohanlalganj; Maigalganj → Mohammdi;
  Siddhaur → Zaidpur; Subeha → Haidergarh — see §11); smsmedia.net
  constituency profile (Barel CT listed among Barabanki AC's major
  localities).
- **Name variants recorded, not silently normalised:** Kerakat MLA
  "Tufani Saroj" (MyNeta/ECI) vs Wikipedia "Toofani Saroj"; Kadipur MLA
  "Rajesh Kumar Gautam" (MyNeta) vs Wikipedia "Rajesh Gautam"; Zaidpur
  MLA "Gaurav Kumar" (MyNeta/ECI) vs "Gaurav Kumar Rawat" in some
  sources; Mohanlalganj MLA "Amresh Kumar" (MyNeta) vs "Amresh Kumar
  Rawat" / "Amaresh Kumar" elsewhere; Sandila MLA "Alka Singh" vs "Alka
  Singh Arkvanshi" (not in this file — Sandila AC is not used, but the
  variant was seen while checking neighbours). Zafrabad MLA Jagdish
  Narayan is Suheldev Bharatiya Samaj Party (SBSP); the Tier 1 party
  string is "Suheldev Bharatiya Samaj Party" and the "(SBSP)"
  abbreviation follows the Tier 2 rendering.
- **Lucknow East bypoll (not in this file):** the 2022 winner Ashutosh
  Tandon (BJP) was replaced by O. P. Srivastava (BJP) at the 2024
  by-election. No row in this file maps to Lucknow East, so no row is
  affected; the 2024 bypoll seats otherwise do not overlap this file's
  constituencies.
- **Earlier wrong guess corrected:** Saidpur's 2022 winner is Ankit
  Bharti (SP, Tier 2). "Subhash Pasi" was the 2017 winner, not 2022.

## 11. The Subeha correction — a bharatsurvey.org error

bharatsurvey.org (LGD-based) maps Subeha NP to **Zaidpur** AC. That
answer is rejected: Subeha is in Haidergarh tehsil (pargana Subeha), and
every surrounding Haidargarh-block village with Subeha as its post
office (PIN 227302 — Chiraiya, Ali Khan Purwa and others) is in
**Haidergarh** AC (onefivenine.com), as are the Sidhaur-block villages
immediately north of the town (Gautam Purwa). The Zaidpur/Haidergarh
boundary cuts through Sidhaur block (Sahabad and Pure Suhklal, also in
Sidhaur block, are Zaidpur AC), so the town's own tehsil and its
immediate neighbours decide it: **Subeha → Haidergarh AC (Dinesh Rawat,
BJP, Tier 1)**. This is the second bharatsurvey.org town mapping found
wrong in this build (the first was Kursath → Safipur, §7 — Safipur town
is ~90 km south of Kursath, an impossible AC span; the page evidently
covers the Unnao Kursath, not the Hardoi NP). bharatsurvey.org answers
were therefore only accepted where a second source agreed, and the
rejected ones are recorded here. Siddhaur → Zaidpur, by contrast, is
confirmed by uniform surrounding-village evidence (all Sidhaur-block
villages are Zaidpur AC) and the bharatsurvey answer agrees there.

## 12. Livelihoods and urban/rural shares

- District 4-category worker shares (main+marginal workers, Census 2011,
  populationindia.com district PCA). Shares sum to 100.0 in every district
  except Hardoi (99.9) and Lucknow/Sultanpur (100.1) — rounding in the
  published 1-dp shares; used as published.

| District | Urban % | Cultivators % | Agri labourers % | Household industry % | Other workers % |
|---|---|---|---|---|---|
| Shahjahanpur | 19.8 | 38.7 | 30.8 | 3.5 | 27.0 |
| Lakhimpur Kheri | 11.5 | 41.8 | 33.4 | 3.8 | 21.0 |
| Sitapur | 11.8 | 40.1 | 33.3 | 5.0 | 21.6 |
| Hardoi | 13.2 | 45.2 | 30.8 | 4.5 | 19.4 |
| Lucknow | 66.2 | 11.4 | 13.2 | 6.5 | 69.0 |
| Barabanki | 10.1 | 38.4 | 35.4 | 6.5 | 19.7 |
| Sultanpur (2011 geography) | 5.3 | 27.3 | 40.4 | 6.9 | 25.5 |
| Jaunpur | 7.7 | 37.6 | 30.4 | 6.2 | 25.8 |
| Ghazipur | 7.6 | 30.6 | 36.2 | 5.7 | 27.5 |

- `urban_rural_basis` names the district for every row. The district
  shares are a district-level proxy, not a town-level measurement — the
  same caveat as the Yamuna file. Lucknow district is 66.2% urban, which
  is why the Lucknow rows carry the highest urban share; Sultanpur
  district (5.3% urban) is the most rural.
- `livelihoods` JSON keys: `cultivators_pct`,
  `agricultural_labourers_pct`, `household_industry_pct`,
  `other_workers_pct`, `basis`, `plain_language`.

## 13. Featured towns

`featured` = True for Lucknow, Jaunpur, Sultanpur + the next 3 largest
towns in the file: Lucknow Cantonment (63,003), Bakshi Ka Talab (49,166),
Mohammadi (44,968). Pihani (36,014) is 7th and is not featured.

## 14. Files

In `data/gomti/`:

- `people.csv` — 36 rows, header identical to `data/hindon/people.csv`.
- `people.geojson` — 36 Point features; properties mirror the CSV
  (latitude/longitude in the geometry only); `featured` is "True"/"False".
- `people_NOTES.md` — this file.
- `gomti_river.geojson`, `gomti_corridor_buffer.geojson` — centreline and
  10 km buffer.
- `raw/` — Overpass Gomti relation, populationindia.com district (12) and
  town (37) pages, plus the new evidence saved for this build:
  `mapsofindia_kursath_bilgram.html` (Kursath correction),
  `onefivenine_sarsawan_bkt.html` (Sarsawan → BKT),
  `onefivenine_banjarepur_kerakat.html` (Banjarepur → Kerakat),
  `smsmedia_barabanki_ac.html` (Barel CT in Barabanki AC),
  `wikipedia_mohammdi_ac_wikitext.txt` (Mohammdi extent naming "Barbar NP"),
  `wikipedia_ac_extents_mohammdi_zaidpur_lucknoweast.txt`.
  (Other files under `raw/` belong to the parallel drains/STPs/WQ work.)
- `work/` — build and intermediate scripts and data:
  `step1_river_and_candidates.py`, `step2_geocode.py`,
  `step2b_fallback_coords.py`, `step2c_wikidata.py`,
  `step2d_consolidate_coords.py`, `step3_buffer_test.py`,
  `step4_fetch_pi_towns.py`, `build_people_gomti.py` (this build),
  `candidates.json` (148), `pi_district_data.json` (12 districts),
  `pi_towns_gomti.json` (37 town rows — includes Kursath, now OUT),
  `wiki_towns.json`, `ac_extents.json`, `mla_tier1_norm.json`,
  `mla_tier2.json`, `buffer_test.json` (final, corrected),
  `buffer_test_before_kursath_fix.json` (pre-correction table, for audit),
  `fallback_coords_final.json`, `geocode_results.json`.

## 15. Gaps and open items

- **13 towns could not be geocoded** after Nominatim + Wikipedia +
  Wikidata + OSM node search + loose Nominatim + web search, so their
  buffer status is unknown and the true town count may be above 36:

  | Town | District | Note |
  |---|---|---|
  | Pakriya Naugwan Mustqil | Pilibhit | Almost certainly OUT on district geography (Pilibhit district is far north of the river's Pilibhit reach), unproven |
  | Barha | Pilibhit | As above |
  | Saidhari | Lakhimpur Kheri | Kheri district, likely OUT; unproven |
  | Lalhapur | Lakhimpur Kheri | As above |
  | Suthana Barsola | Lakhimpur Kheri | As above |
  | Naiparapur | Sitapur | Sitapur district; unproven |
  | Obaree | Barabanki | **Most likely IN** — a Barabanki-city CT listed with Barel among Barabanki AC's major localities; adjacent to Barel (9.61 km IN). Its coordinates could not be found anywhere (no Wikipedia article, no mapsofindia page, no OSM node). If located it would very probably be the 37th row |
  | Kathaura | Sultanpur | Cluster of 5 Sultanpur CTs around Jagdishpur/Amethi/Sultanpur tehsils, near the river's course — could plausibly be IN |
  | Kasba Sultanpur | Sultanpur | Adjacent to Sultanpur town — could plausibly be IN |
  | Nihal Garh Chak Jangla | Sultanpur | As above |
  | Korwa | Sultanpur | As above |
  | Palpur | Sultanpur | As above |
  | Katri Piper Khera | Unnao | Border-district check; almost certainly OUT, unproven |

  Censusindia2011.com town pages for these carry no coordinates. The
  5 Sultanpur CTs are the biggest gap: they cluster near the river and
  one or more may belong inside the corridor. Resolving them needs a
  Census town-directory map or a local gazetteer, not another web search.
- **Medium-confidence AC mappings (5)** need confirmation against the
  ECI Delimitation Order 2008 schedule: Beniganj → Balamau,
  Subeha → Haidergarh, Musafirkhana → Gauriganj, Mahimapur → Malhani,
  Sadatmasaura → Malhani. The Delimitation Order PDF could not be
  fetched (indiacode.nic.in returns an empty reply; the yumpu copy is a
  scanned document that does not yield text to curl).
- **Musafirkhana → Gauriganj** carries a weak conflicting signal: the
  2012 electoral-college list shows the then Jagdishpur MLA residing in
  Musafirkhana. Residence is not constituency, and the LGD-based mapping
  says Gauriganj, but a second corroborating source would settle it.
- **No town-level livelihood data** is compiled: `livelihoods` and the
  urban/rural shares are district-level proxies (same as the Yamuna
  file). Town-level worker splits would need the Census town PCA tables.
- **No areas for 26 of 36 towns** (Wikipedia infoboxes do not carry
  them); densities are blank rather than guessed.
- **Corridor population (GHSL buffer total) is NOT computed here** — the
  coordinator computes it at assembly once the river geometry is wired.
