# Kosi — TOWNS/PEOPLE layer: notes

Built 2026-11-28. Output: `people.csv` (10 towns), built by
`work/towns/build_people_kosi.py` (re-run: `python3 build_people_kosi.py`).
Header is byte-identical to `../../gandak/people.csv` (CRLF). Build script
lives in `work/towns/`; raw sources in `work/towns/raw/`.
**Census 2011 population sum: 1,017,152. MLAs verified 10/10.**
Featured (6): Birpur, Supaul, Saharsa, Naugachhia, Purnia, Katihar. No blank
cells — every row has population, area, literates, MLA and coordinates.

## 1. Sources

- **Population / M / F / children 0–6 / literates / area:** Census 2011 DCHB
  Part B town PCA, downloaded from NADA (censusindia.mha.gov.in). PDFs +
  `pdftotext -layout` extracts in `work/towns/raw/dchb/`: Supaul
  (`DH_2011_1006_PART_B_DCHB_SUPAUL.pdf`, catalog 321), Araria
  (`DH_2011_1007_PART_B_DCHB_ARARIA.pdf`, catalog 249), Purnia
  (`DH_2011_1009_PART_B_DCHB_PURNIA.pdf`, catalog 303), Katihar
  (`DH_2011_1010_PART_B_DCHB_KATIHAR.pdf`, catalog 277), Madhepura
  (`DH_2011_1011_PART_B_DCHB_MADHEPURA.pdf`, catalog 285), Saharsa
  (`DH_2011_1012_PART_B_DCHB_SAHARSA.pdf`, catalog 307), Khagaria
  (`DH_2011_1021_PART_B_DCHB_KHAGARIA.pdf`, catalog 279), Bhagalpur
  (`DH_2011_1022_PART_B_DCHB_BHAGALPUR.pdf`, catalog 259). Parsed by
  `work/towns/parse_dchb_kosi.py` (adapted from the Gandak worker's parser,
  same DCHB structure) into `raw/dchb_towns.json` (28 towns) and
  `raw/districts_parsed.json`; all 8 district arithmetic assertions pass
  (total = main + marginal; main = sum of 4 categories; marginal likewise;
  non-workers + total = population), and no literacy sanity failures
  (literates <= population − children for all 28 towns). Effective literacy =
  literates / (population − children 0–6) × 100; sex ratio = females per 1,000
  males; density = population / area. All three are computed in the build
  script from the raw DCHB figures, never copied from secondary sites.
- **Cross-check:** the NADA state Town Release
  (`raw/dchb/DH_2011_DCHB_Town_Release_1000.xlsx`, Bihar, 199 towns) gives
  population, M/F, area, density and sex ratio per town. All 10 included
  towns match it exactly on population, M/F, area, sex ratio and density
  (to rounding). The roster also settles the town list: Supaul district has
  exactly 3 Census towns, Saharsa exactly 1 — see §3b.
- **District urban% and worker shares:** the eight DCHB Part B District PCA
  rows, extracted and arithmetically verified by `parse_dchb_kosi.py` and
  saved to `work/towns/raw/districts_parsed.json` (with raw worker counts).
  Livelihoods are the 4-category district shares (cultivators / agricultural
  labourers / household industry / other workers), same structure as
  Gandak/Son/Betwa/Tapi. Shares in the CSV are computed from the raw counts
  to 1 decimal place.
- **MLAs:** MyNeta winners lists (myneta.info), saved as HTML in
  `work/towns/raw/` (`myneta_bihar2025_{candidate,default,party}.html`) and
  merged into `raw/myneta_winners.json` (Bihar 2025: 241/243, 234 in ≥2
  sorts, 1 conflict: PIPRA — candidate sort Shyam Babu Prasad Yadav (BJP)
  vs default+party Rambilash Kamat (JD(U)); the same conflict Gandak
  recorded; PIPRA is not a Kosi constituency). 9 of the 10 Kosi winners were
  found in ≥2 MyNeta sorts; Nirmali was found in 1 sort (candidate) and was
  corroborated by two independent ECI-derived sources (Wikipedia Nirmali AC
  page; IndiaVotes Nirmali 2025 page: 118,904 votes, 54.81%). **By-elections
  checked:** none of the 10 constituencies in this file had a by-election
  after the 2025 Bihar election that changed the winner (as of 28 Nov 2026).
  The only Bihar by-election since Nov 2025 was Bankipur (Jul 2026) — not a
  Kosi AC. Bihar 2025 is the Nov 2025 Assembly election.
- **Constituency mapping:** ECI Delimitation Order 2008 Table-A extents, from
  Son's copy `../../son/work/towns/raw/delimitation_order_2008.txt`
  (archive.org copy of the Order): Bihar Schedule VI. AC numbers are from
  the Order's numbered list (Nirmali 41, Supaul 43, Chhatapur 45, Araria 49,
  Purnia 62, Katihar 63, Madhepura 73, Saharsa 75, Khagaria 149, Gopalpur
  153). Two towns have no AC of their own name — Birpur → Chhatapur,
  Naugachhia → Gopalpur — both established from the Order's extents and
  corroborated by independent pages (see §6).
- **Coordinates:** Nominatim town/city points (`raw/nominatim_towns.json`)
  and Wikipedia coordinates (`raw/wikipedia_coordinates.json`, 17 titles).
  See §5 for traps.
- **River line:** OSM relation 5702599 ("Koshi"), fetched whole via the OSM
  API (`raw/osm_kosi_relation_full.xml`, 11 ways, 839 nodes) and chained
  into `raw/kosi_centreline.json` (717 points; all 8 joins 0.00 km). The
  main chain runs from (87.1612, 26.9102) in Nepal to (87.2586, 25.4056) at
  the Ganga confluence near Kursela: 279.9 km total, 225.3 km Indian stretch
  (Bhimnagar → Kursela). Three ways are parallel braids, kept in the soup
  for distances (Son convention): way 516115768 + way 755909781 near the
  barrage, way 1267981945 near the mouth. Distances are point-to-segment on
  an equirectangular local projection against the segment soup
  (`raw/kosi_segment_soup.json`, all 11 ways). Overpass was blocked from
  this VM (406 on overpass-api.de; timeouts on kumi/private.coffee/nchc
  mirrors) and the OSM map-API tiles returned 400 even at 0.14° in the
  barrage reach, so the relation fetch is the line source — it is the same
  relation the river worker used (`kosi_river.geojson`: osm_relation
  5702599, 224.5 km clipped Indian stretch). Cross-check: sampled river-line
  vertices deviate 0.00 km from this soup (max and mean), so no inclusion
  decision changes on the river worker's line. The 0.8 km length difference
  (225.3 vs 224.5) is only the clip points at Bhimnagar/the mouth.
  Published Indian stretch is 260 km (Wikipedia, Kosi River) — the OSM
  single-channel line is ~13% shorter than the published figure; the river
  worker owns the final line.

## 2. Inclusion rule and included towns

Town-centre point within 10 km of the Kosi centreline, same test as
Gandak/Son/Betwa/Tapi. District-HQ towns failing the test may be included as
FLAGGED basin towns (Gandak precedent: Gorakhpur 69.99 km; Son precedent:
Singrauli 44.32 km) — flagged in the notes, never presented as river towns.
Rows are ordered downstream by nearest centreline segment (Gandak
convention: a flagged town sorts by its nearest river point, however far —
hence Araria 2nd, like Gandak's Gorakhpur 2nd).

| Town | District | Basis | Population 2011 | Constituency | Dist. (km) | Status |
|---|---|---|---|---|---|---|
| Birpur | Supaul | Census 2011 (NP) | 19,932 | Chhatapur | 6.59 | in corridor |
| Araria | Araria | Census 2011 (Nagar Parishad) | 79,021 | Araria | 66.58 | FLAGGED basin town |
| Nirmali | Supaul | Census 2011 (NP) | 20,189 | Nirmali | 2.19 | in corridor |
| Supaul | Supaul | Census 2011 (Nagar Parishad) | 65,437 | Supaul | 7.22 | in corridor |
| Madhepura | Madhepura | Census 2011 (Nagar Parishad) | 54,472 | Madhepura | 34.49 | FLAGGED basin town |
| Saharsa | Saharsa | Census 2011 (Nagar Parishad) | 156,540 | Saharsa | 14.59 | FLAGGED basin town |
| Khagaria | Khagaria | Census 2011 (Nagar Parishad) | 49,406 | Khagaria | 15.19 | FLAGGED basin town |
| Naugachhia | Bhagalpur | Census 2011 (NP) | 49,069 | Gopalpur | 2.77 | in corridor |
| Purnia | Purnia | Census 2011 (M Corp.) | 282,248 | Purnia | 45.94 | FLAGGED basin town |
| Katihar | Katihar | Census 2011 (M Corp. + OG) | 240,838 | Katihar | 34.70 | FLAGGED basin town |

In corridor (4): **Birpur** (6.59 km, the barrage town), **Nirmali**
(2.19 km), **Supaul** (7.22 km, district HQ), **Naugachhia** (2.77 km, at
the Kosi–Ganga confluence).
FLAGGED basin towns (6, all district HQs): **Saharsa** (14.59 km),
**Khagaria** (15.19 km), **Madhepura** (34.49 km), **Katihar** (34.70 km,
confluence district), **Purnia** (45.94 km, largest city in the Kosi belt),
**Araria** (66.58 km — the furthest flagged inclusion in the file, within
the Gandak precedent of Gorakhpur 69.99 km).

## 3. Exclusions (town considered but excluded, with distance/reason)

All 28 Census towns in the eight DCHB districts were geocoded and measured
(`raw/corridor_distances_all.json`); the 10 above are in, the rest are out:

| Town | Distance (km) | Reason |
|---|---|---|
| Gogri Jamalpur (NP) | 13.95 | Outside the corridor (Khagaria district) — on the Ganga, not the Kosi. |
| Colgong (NP) / Colgong (CT) | 16.09 | Outside the corridor (Bhagalpur district) — Kahalgaon, on the Ganga south bank downstream of the confluence. |
| Bhagalpur (M Corp.) | 18.33 | Outside the corridor — Ganga city on the south bank, not a Kosi town. |
| Habibpur (CT) | 21.29 | Outside the corridor (Bhagalpur district; police point only). |
| Sabour (CT) | 21.41 | Outside the corridor (Bhagalpur district; administrative point only). |
| Sultanganj (NP) | 24.35 | Outside the corridor (Bhagalpur district; station point only) — Ganga town. |
| Puraini (CT) | 30.25 | Outside the corridor (Bhagalpur district; health-subcentre point only). |
| Singhesar Asthan (CT) | 30.92 | Outside the corridor (Madhepura district; administrative point for Singheshwar only). |
| Jogbani (NP) | 34.58 | Outside the corridor (Araria district) — Nepal-border town, Mahananda side. |
| Manihari (NP) | 37.00 | Outside the corridor (Katihar district) — Ganga town. |
| Forbesganj (Nagar Parishad) | 39.77 | Outside the corridor (Araria district) — largest town in Araria district but not a district HQ; on the Parman/Mahananda side of the fan. |
| Murliganj (NP) | 46.16 | Outside the corridor (Madhepura district). |
| Banmankhi Bazar (NP) | 49.65 | Outside the corridor (Purnia district). |
| Kasba (NP) | 59.28 | Outside the corridor (Purnia district; administrative point only). |
| Jhanjharpur (NP) | 23.82 | Outside the corridor (Madhubani district) — and on the Kamla, a separate river; excluded on routing as well as distance. |
| Kishanganj (M Corp.) | 103.48 | Outside the corridor (control) — Mahananda basin, far east. |

### 3a. Towns with no coordinate found (corridor status unverified — gaps)

| Town | District | Population 2011 | Distance |
|---|---|---|---|
| Raghunathpur (CT) | Katihar | 6,355 | no verified coordinate — Nominatim's only pick is a village in Barsoi (71.22 km), likely the wrong Raghunathpur; the CT has no verified point |
| Nurpur (CT) | Bhagalpur | 5,595 | no coordinate found |
| Shahjangi (CT) | Bhagalpur | 3,866 | no coordinate found |

All three are Bhagalpur/Katihar CTs in districts whose towns are far from
the river, but that is an inference, not a measurement. Raghunathpur's
plausible locations (near Katihar city, or Barsoi) are both far out.

### 3b. Named places checked but NOT Census towns (no row)

- **Kursela** — NOT a Census 2011 town (no row in the Katihar DCHB or the
  Town Release). It is the confluence place-name (block HQ / village), so it
  cannot be given a Census population. The confluence town in the file is
  Naugachhia, 2.77 km from the mouth.
- **Simri Bakhtiarpur** — NOT a Census 2011 town (Saharsa district has
  exactly one Census town: Saharsa itself). It became a Nagar Panchayat
  after 2011. No row.
- **Triveniganj** — NOT a Census 2011 town (Supaul district has exactly
  three Census towns: Nirmali, Birpur, Supaul). It became a Nagar Panchayat
  after 2011. No row.
- **Bhimnagar** — hamlet at the barrage (Nominatim hamlet point 3.68 km
  from the line), not a Census town; no Census row. The river's entry town
  cannot be given a population from Census 2011 (same situation as Gandak's
  Valmiki Nagar).
- **Salkhua, Mahishi, Sonbarsa** — villages / block HQs in Saharsa district
  (4.00 / 1.05 / 16.86 km from the line), not Census towns; no rows. Mahishi
  at 1.05 km is the closest non-town place to the river in the sweep.
- **Rampur (UP) and any western-Kosi town** — the other Kosi (Uttarakhand/
  UP, Ramganga tributary) is a different river; no town from it is in the
  file. **Kamla / Bagmati towns** (Jhanjharpur and the Darbhanga–Madhubani
  belt) are separate rivers and are not in-corridor towns.
- **Nepal stretch:** the Kosi's Nepal stretch is unmonitored in Indian
  public data — no Nepal-side towns were invented or included.

## 4. Per-town Census codes (2011 geography)

| Town | District (2011) | Census code | Basis | Pop | M / F | Children 0–6 / Literates |
|---|---|---|---|---|---|---|
| Birpur | Supaul | 801303 | Census 2011 (NP) | 19,932 | 10,691 / 9,241 | 2,974 / 13,551 |
| Araria | Araria | 801307 | Census 2011 (Nagar Parishad) | 79,021 | 42,136 / 36,885 | 13,560 / 47,396 |
| Nirmali | Supaul | 801302 | Census 2011 (NP) | 20,189 | 10,676 / 9,513 | 3,641 / 11,533 |
| Supaul | Supaul | 801304 | Census 2011 (Nagar Parishad) | 65,437 | 34,421 / 31,016 | 11,039 / 38,855 |
| Madhepura | Madhepura | 801316 | Census 2011 (Nagar Parishad) | 54,472 | 28,980 / 25,492 | 8,491 / 35,244 |
| Saharsa | Saharsa | 801318 | Census 2011 (Nagar Parishad) | 156,540 | 83,291 / 73,249 | 25,748 / 98,919 |
| Khagaria | Khagaria | 801349 | Census 2011 (Nagar Parishad) | 49,406 | 26,594 / 22,812 | 7,273 / 35,124 |
| Naugachhia | Bhagalpur | 801351 | Census 2011 (NP) | 49,069 | 26,202 / 22,867 | 8,648 / 27,279 |
| Purnia | Purnia | 801312 | Census 2011 (M Corp.) | 282,248 | 148,077 / 134,171 | 43,050 / 174,658 |
| Katihar | Katihar | 801314 | Census 2011 (M Corp. + OG) | 240,838 | 127,240 / 113,598 | 34,533 / 162,501 |

Notes on the table: **Khagaria** area is only 2.97 km2 for 49,406 people,
so its density is 16,635/km2 — the published DCHB/Town Release figure, not
an error. **Katihar** is "M Corp. + OG" (Municipal Corporation plus
outgrowth) in the Census. **Purnia** town is Purnia (M Corp.); the
delimitation calls its block Purnia East. **Singhesar Asthan (CT)** is the
Census name for Singheshwar town. **Supaul district** is spelled "SUPAUL *"
in the Town Release (asterisk = boundary note).

## 5. Geocode, Census and river traps caught

- **Nirmali point is the weakest in the file:** the only point found is the
  Nominatim administrative point (26.3789, 86.7324) — a block-HQ point, not
  a verified town centre. It is 2.19 km from the line, so the town is IN
  either way, but re-verify the point if the map needs certainty.
- **Supaul: Wikipedia beats Nominatim:** the Nominatim administrative point
  (26.0846, 86.5785) is a district centroid; the Wikipedia town coordinate
  (26.126, 86.605) is used.
- **Araria point discrepancy:** Nominatim town point (26.1346, 87.4654) vs
  Wikipedia (26.15, 87.52), ~5.5 km apart. The Nominatim point is used;
  the town is 66.58 km out either way.
- **Simri Bakhtiarpur / Triveniganj / Kursela are not 2011 towns** (§3b) —
  the three names the brief listed as candidates have no Census row. Do not
  re-add them without a 2011 town code.
- **Birpur → Chhatapur, Naugachhia → Gopalpur:** neither town has an AC of
  its own name (§6). A naive same-name lookup returns NOT FOUND in MyNeta
  for both.
- **Purnia routing:** Purnia stands on the Kosi's OLD course, ~46 km east
  of the present main stem and near the Mahananda. It is a flagged district
  HQ, not a river town — do not present it as on the Kosi.
- **Khagaria routing:** Khagaria town sits on the Burhi Gandak near the
  Ganga, west of the Kosi mouth. Flagged as district HQ only.
- **Naugachhia routing:** the town sits at the Kosi–Ganga confluence on the
  Ganga's north bank, 2.77 km from the Kosi's final reach. In-corridor by
  the rule (same treatment as Gandak's Sonepur/Hajipur), with the routing
  stated on the row.
- **Centreline length:** OSM single-channel Indian stretch 225.3 km (this
  worker's clip) / 224.5 km (river worker's clip) vs 260 km published
  (Wikipedia). The published 260 km is the border-to-Kursela course; the
  720/729 km figures are the whole river from the Himalayan headwaters and
  are never to be compared with the Indian stretch.
- **PIPRA conflict (MyNeta Bihar 2025):** candidate sort says Shyam Babu
  Prasad Yadav (BJP); default+party sorts say Rambilash Kamat (JD(U)) — the
  same conflict Gandak recorded. PIPRA is not a Kosi constituency; no Kosi
  winner is affected.
- **Chhatapur name form:** MyNeta prints "Niraj Kumar Singh"; Wikipedia and
  onefivenine print "Neeraj Kumar Singh" — same person, MyNeta form used in
  the file.
- **Saharsa's MLA party** is printed by MyNeta as "Indian Inclusive Party"
  (Indrajeet Prasad Gupta) — used exactly as printed.

## 6. MLA verification trail and AC-mapping reasoning

All 10 constituencies' winners were verified in the MyNeta Bihar 2025
winners lists (9 in ≥2 of the three sorts; Nirmali in 1 sort +
corroboration). Town-to-AC mapping was established as follows:

| Town | District | Code | Basis | MLA | Mapping evidence |
|---|---|---|---|---|---|
| Birpur | Supaul | 801303 | Census 2011 (NP) | Niraj Kumar Singh (BJP), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), 45-Chhatapur = CD Blocks Basantpur & Chhatapur. Birpur town is in Basantpur CD Block (school records: "Birpur-Town Panchayat, Assembly Constituency, Chhatapur"); Wikipedia Chhatapur AC page confirms the same extent. MyNeta CHHATAPUR verified in 3 sorts. |
| Araria | Araria | 801307 | Census 2011 (Nagar Parishad) | Abidur Rahman (INC), 2025 | Delimitation: 49-Araria = CD Block Araria incl. Nagar Parishad Araria. MyNeta ARARIA verified in 3 sorts. |
| Nirmali | Supaul | 801302 | Census 2011 (NP) | Aniruddha Prasad Yadav (JD(U)), 2025 | Delimitation: 41-Nirmali = CD Blocks Nirmali, Raghopur & Saraigarh Bhaptiyahi. MyNeta NIRMALI in 1 sort (candidate); corroborated by Wikipedia Nirmali AC page (incumbent, JD(U), elected 2025) and IndiaVotes (118,904 votes, 54.81%). |
| Supaul | Supaul | 801304 | Census 2011 (Nagar Parishad) | Bijendra Prasad Yadav (JD(U)), 2025 | Delimitation: 43-Supaul = CD Block Marauna + GPs of Supaul CD Block incl. Supaul (M). MyNeta SUPAUL verified in 3 sorts. |
| Madhepura | Madhepura | 801316 | Census 2011 (Nagar Parishad) | Chandra Shekhar (RJD), 2025 | Delimitation: 73-Madhepura = CD Blocks Ghamharia, Ghailadh, Madhepura + GPs. MyNeta MADHEPURA verified in 2 sorts (default, party). |
| Saharsa | Saharsa | 801318 | Census 2011 (Nagar Parishad) | Indrajeet Prasad Gupta (Indian Inclusive Party), 2025 | Delimitation: 75-Saharsa = CD Block Kahara incl. Nagar Parishad Saharsa + CD Block Saur. MyNeta SAHARSA verified in 3 sorts. |
| Khagaria | Khagaria | 801349 | Census 2011 (Nagar Parishad) | Bablu Kumar (JD(U)), 2025 | Delimitation: 149-Khagaria = Khagaria CD Block incl. Khagaria (M). MyNeta KHAGARIA verified in 2 sorts (candidate, party). |
| Naugachhia | Bhagalpur | 801351 | Census 2011 (NP) | Shailesh Kumar Alias Bulo Mandal (JD(U)), 2025 | Delimitation: 153-Gopalpur = CD Blocks Gopalpur, Naugachhia, Rangra Chowk & Ismailpur. Naugachhia town is in Naugachhia CD Block; Wikipedia Gopalpur AC page confirms the same extent. MyNeta GOPALPUR verified in 3 sorts. |
| Purnia | Purnia | 801312 | Census 2011 (M Corp.) | Vijay Kumar Khemka (BJP), 2025 | Delimitation: 62-Purnia = CD Block Purnia East incl. Nagar Parishad Purnia East. MyNeta PURNIA verified in 2 sorts (default, party). |
| Katihar | Katihar | 801314 | Census 2011 (M Corp. + OG) | Tarkishore Prasad (BJP), 2025 | Delimitation: 63-Katihar = CD Block Katihar incl. Nagar Parishad Katihar. MyNeta KATIHAR verified in 3 sorts. |

## 7. District livelihoods (Census 2011, main+marginal workers)

| District | Urban % | Cultivators % | Agri labourers % | Household industry % | Other workers % | Plain language |
|---|---|---|---|---|---|---|
| Supaul | 4.74 | 23.0 | 63.2 | 2.6 | 11.3 | Farming dominates — agricultural labourers nearly two-thirds, cultivators nearly a quarter; other work just over a tenth. |
| Saharsa | 8.24 | 25.3 | 54.9 | 2.9 | 16.9 | Farming dominates — agricultural labourers over half, cultivators a quarter; other work under a fifth. |
| Madhepura | 4.42 | 24.5 | 62.3 | 2.1 | 11.1 | Farming dominates — agricultural labourers nearly two-thirds, cultivators a quarter; other work just over a tenth. |
| Khagaria | 5.23 | 18.6 | 58.1 | 3.7 | 19.6 | Farming dominates — agricultural labourers nearly three-fifths, other work a fifth; cultivators under a fifth. |
| Araria | 6.00 | 20.8 | 64.7 | 2.3 | 12.2 | Farming dominates — agricultural labourers nearly two-thirds, cultivators a fifth; other work just over a tenth. |
| Purnia | 10.51 | 17.3 | 65.2 | 2.5 | 15.1 | Farming dominates — agricultural labourers two-thirds, other work a seventh; cultivators under a fifth. |
| Katihar | 8.92 | 16.7 | 66.3 | 2.0 | 15.0 | Farming dominates — agricultural labourers two-thirds, the most farm-labour-dominated district in the file; cultivators a sixth. |
| Bhagalpur | 19.83 | 13.7 | 48.3 | 6.1 | 31.8 | Farming dominates but other work is nearly a third — agricultural labourers nearly half, household industry the highest in the file; cultivators under a seventh. |

Every Kosi district is farm-labour-dominated (agricultural labourers
48–66% of all workers); household industry is negligible everywhere except
Bhagalpur (6.1%). District populations (Census 2011): Supaul 2,229,076;
Araria 2,811,569; Purnia 3,264,619; Katihar 3,071,029; Madhepura 2,001,762;
Saharsa 1,900,661; Khagaria 1,666,886; Bhagalpur 3,037,766.

## 8. Gaps and open items

- **3 towns have no coordinate** (§3a) — Raghunathpur (CT), Nurpur (CT),
  Shahjangi (CT). Corridor status formally unverified; all three are
  inferred far from the river.
- **Nirmali coordinate is weak** (§5) — administrative point only.
- **Araria point discrepancy** (§5) — Nominatim 26.1346, 87.4654 vs
  Wikipedia 26.15, 87.52; out either way, but the true town point is
  unverified.
- **Araria at 66.58 km** is the furthest flagged inclusion in the file; its
  justification (district HQ) is on the row, within the Gandak precedent
  (Gorakhpur 69.99 km).
- **Kursela / Simri Bakhtiarpur / Triveniganj / Bhimnagar have no Census
  row** (§3b) — the confluence and barrage place-names cannot be given a
  2011 population. If a later Census (or the STP/drains layers) needs them,
  they need a non-Census population source stated as such.
- **Provisional centreline** (§1) — OSM relation 5702599, 225.3 km Indian
  stretch by this worker's clip vs 224.5 km by the river worker's clip vs
  260 km published; distances agree to 0.00 km on the river worker's line,
  but the river worker owns the final line and distances will shift if it
  moves.
- **No MLA blanks:** all 10 MLAs verified (9 in ≥2 MyNeta sorts, Nirmali
  in 1 sort + 2 independent corroborations).
- **Nepal stretch unmonitored** — no Nepal-side towns in the file.
