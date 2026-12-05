# Betwa — TOWNS/PEOPLE layer: notes

Built 2026-11-28. Output: `people.csv` (24 towns), built by
`work/towns/build_people_betwa.py` (re-run: `python3 build_people_betwa.py`).
Header is byte-identical to `../../tapi/people.csv` (CRLF).
**Census 2011 population sum: 1,255,750. MLAs verified 24/24.**
Featured (8): Mandideep, Raisen, Vidisha, Basoda, Lalitpur, Orchha, Jhansi, Hamirpur. No blank cells — every row has population, area,
literates, MLA and coordinates.

## 1. Sources

- **Population / M / F / children 0–6 / literates / area:** Census 2011 Primary
  Census Abstract, DCHB Part B town tables, downloaded from NADA
  (censusindia.mha.gov.in). PDFs + `pdftotext -layout` extracts in
  `work/towns/raw/dchb/`: Vidisha (cat 771, `DH_2011_2326_PART_B_DCHB_VIDISHA.pdf`),
  Raisen (cat 737, `DH_2011_2329_PART_B_DCHB_RAISEN.pdf`), Tikamgarh (cat 765,
  `DH_2011_2307_PART_B_DCHB_TIKAMGARH.pdf`), Jhansi (cat 1231,
  `DH_2011_0935_PART_B_DCHB_JHANSI.pdf`), Lalitpur (cat 1249,
  `DH_2011_0936_PART_B_DCHB_LALITPUR.pdf`), Hamirpur (cat 1223,
  `DH_2011_0937_PART_B_DCHB_HAMIRPUR.pdf`). Jhansi Part A (cat 1230,
  `DH_2011_0935_PART_A_DCHB_JHANSI.pdf`) supplied the published town literacy
  rates, the sex-ratio table and each town's tehsil (Statement-II); Deogarh
  village figures are from the Lalitpur Part B village PCA. Effective literacy
  = literates / (population − children 0–6) × 100; sex ratio = females per
  1,000 males; density = population / area. All three are computed in the build
  script from the raw DCHB figures, never copied from secondary sites.
- **District urban% and worker shares:** the six DCHB Part B District PCA rows,
  extracted and arithmetically verified by `work/towns/parse_districts.py`
  (total workers = main + marginal; main = cult + agri + hh + other; marginal
  likewise; workers + non-workers = district population) and saved to
  `work/towns/raw/districts_parsed.json`. Livelihoods are the 4-category
  district shares (cultivators / agricultural labourers / household industry /
  other workers), same structure as Tapi.
- **MLAs:** MyNeta winners lists (myneta.info), saved as HTML in `work/towns/raw/`:
  `myneta_mp2023.html` (+ `sort=candidate` and default-sort fetches) and
  `myneta_up2022.html`. Every winner in this file was found in the MyNeta list
  except the Raisen AC, which does not exist (see §6) - no Betwa town maps to it.
  **By-elections checked:** the MyNeta/IndiaVotes listings consulted state they are
  updated for later by-elections (as of 27 Nov 2026); none of the 12 constituencies
  in this file had a by-election after the 2023 MP / 2022 UP elections that changed
  the winner (MP bypolls since 2023 were in Budhni, Vijaypur, Amarwara and Datia;
  UP bypolls since 2022 were in other seats).
- **Constituency mapping:** ECI Delimitation Order 2008 Table-A (Madhya Pradesh,
  via hindi.eci.gov.in / yumpu copy) for the MP seats; UP Delimitation Order 2008
  Table-A extent quoted verbatim for Mauranipur (SC) (kapitoshka.info election
  profile) and Lalitpur (Tryxyz constituency page); LGD (Local Government
  Directory) assembly-constituency tags as republished on iCBSE school pages
  (U-DISE+ / LGD ward records) for the Jhansi-district towns, Obedullaganj,
  Satlapur, Raisen, Swaroop Nagar and Mandideep; onefivenine village pages for
  Kurara block, Deogarh and the Orchha area. Full per-town reasoning in §6.
- **Coordinates:** Wikipedia API (`work/towns/raw/wikipedia_coordinates*.json`),
  Nominatim town points, mapsofindia PIN centroid (Swaroop Nagar only). See §5
  for traps.
- **River line:** `work/towns/raw/betwa_centreline.json` - OSM relation 6100712,
  18 main ways chained into a 2,804-point LineString from (77.58, 23.03) to
  (80.21, 25.92). This is the TOWNS worker's provisional measurement basis until
  the river worker's line exists; distances are point-to-segment on an
  equirectangular local projection, computed in the build script and asserted
  against the independently measured values in §2. One way (990936348,
  25.15–25.18N, 78.49–78.54E) did not chain - likely a parallel/braid channel.

## 2. Inclusion rule and included towns

Town-centre point within 10 km of the Betwa centreline, same test as Tapi.
District-HQ towns failing the test may be included as FLAGGED basin towns
(Tapi precedent: Betul 15.71 km, Jalgaon 12.16 km, Nandurbar 16.19 km,
Vyara 16.21 km) - flagged in the notes, never presented as river towns.
Rows are ordered downstream (source to mouth); see ORDER in the build script.

| Town | District | Basis | Population 2011 | Constituency | Dist. (km) | Status |
|---|---|---|---|---|---|---|
| Obedullaganj | Raisen | Census 2011 (NP) | 22,845 | Bhojpur | 2.94 | in corridor |
| Mandideep | Raisen | Census 2011 (M) | 59,654 | Bhojpur | 5.88 | in corridor |
| Satlapur | Raisen | Census 2011 (CT) | 14,755 | Bhojpur | 3.96 | in corridor |
| Raisen | Raisen | Census 2011 (M) | 44,162 | Sanchi | 8.91 | in corridor |
| Sanchi | Raisen | Census 2011 (NP) | 8,401 | Sanchi | 1.93 | in corridor |
| Vidisha | Vidisha | Census 2011 (M) | 155,951 | Vidisha | 2.15 | in corridor |
| Swaroop Nagar | Vidisha | Census 2011 (CT) | 7,258 | Basoda | 4.19 | in corridor |
| Basoda | Vidisha | Census 2011 (M + OG) | 78,289 | Basoda | 3.30 | in corridor |
| Kurwai | Vidisha | Census 2011 (NP) | 15,487 | Kurwai | 0.50 | in corridor |
| Deogarh | Lalitpur | Census 2011 (village) | 783 | Lalitpur | 1.22 | in corridor |
| Lalitpur | Lalitpur | Census 2011 (NPP) | 133,305 | Lalitpur | 13.83 | FLAGGED basin town |
| Talbehat | Lalitpur | Census 2011 (NP) | 14,176 | Lalitpur | 8.26 | in corridor |
| Babina | Jhansi | Census 2011 (CB) | 27,852 | Babina | 8.91 | in corridor |
| Orchha | Tikamgarh | Census 2011 (NP) | 11,511 | Niwari | 1.40 | in corridor |
| Prithvipur | Tikamgarh | Census 2011 (NP) | 26,883 | Prithvipur | 9.93 | in corridor |
| Barua Sagar | Jhansi | Census 2011 (NPP) | 25,028 | Babina | 4.87 | in corridor |
| Baragaon | Jhansi | Census 2011 (NP) | 8,585 | Babina | 1.61 | in corridor |
| Parichha | Jhansi | Census 2011 (CT) | 7,047 | Babina | 1.78 | in corridor |
| Jhansi | Jhansi | Census 2011 (M Corp.) | 505,693 | Jhansi Nagar | 11.28 | FLAGGED basin town |
| Chirgaon | Jhansi | Census 2011 (NPP) | 16,724 | Babina | 4.55 | in corridor |
| Moth | Jhansi | Census 2011 (NP) | 12,947 | Garautha | 6.93 | in corridor |
| Erich | Jhansi | Census 2011 (NP) | 9,531 | Garautha | 1.44 | in corridor |
| Kurara | Hamirpur | Census 2011 (NP) | 13,408 | Hamirpur | 8.17 | in corridor |
| Hamirpur | Hamirpur | Census 2011 (NPP) | 35,475 | Hamirpur | 0.33 | in corridor |

FLAGGED basin towns (2): **Jhansi** (11.28 km, district HQ) and **Lalitpur**
(13.83 km, district HQ). **Deogarh** is a village row (Tapi precedent: Nizar
village) - pop 783, on the right bank of the Betwa at the Rajghat Dam reservoir.

## 3. Exclusions (town considered but excluded, with distance/reason)

| Town | Distance (km) | Reason |
|---|---|---|
| Tondi Fatehpur (NP) | 21.83 (Wikipedia town point); 22.81 (Nominatim) | Fails the 10 km corridor test. Its MLA (Mauranipur (SC), Rashmi Arya, ADS, 2022) was verified, but the town is ~22 km from the Betwa. The 7.99 km figure that circulated earlier belongs to Tahrauli village/tehsil HQ (25.5517, 78.9958), a different place - Tahrauli is a village, not a Census town, so it has no row. |
| Sumerpur (NP) | 11.37 | Just over the 10 km line; NP in Hamirpur district on the Yamuna, not a district HQ. |
| Khailar (CT) | 10.98 | Just over the 10 km line (Jhansi district). |
| Niwari (NP) | 12.33 | Just over the 10 km line (Tikamgarh district, 2011; now Niwari district). |
| Tarichar Kalan (NP) | 13.11 | Outside the corridor (Tikamgarh district, 2011; now Niwari district). |
| Jeron Khalsa (NP) | 13.26 | Outside the corridor (Tikamgarh district, 2011; now Niwari district). |
| Gohand (NP) | 13.45 | Outside the corridor (Hamirpur district). |
| Pali (NP) | 14.66 | Outside the corridor (Lalitpur district). |
| Sarila (NP) | 13.81 | Outside the corridor (Hamirpur district). |
| Bina (NP) | 13.63 | Outside the corridor (Sagar district; on the Bina river, not the Betwa). |
| Gursarai (NPP) | 17.15 | Outside the corridor (Jhansi district). |
| Samthar (NPP) | 17.35 | Outside the corridor (Jhansi district). |
| Garautha (NP) | 21.87 | Outside the corridor (Jhansi district) - AC HQ town, but not a river town. |
| Pathari (NP) | 21.62 | Outside the corridor (Vidisha district). |
| Goharganj (village) | 12.78 | Village (Census code 484329, pop 4,659), not a town, and fails the corridor test. The Wikipedia 'Goharganj' point (23.02, 77.67, 8.81 km) is the tehsil point, not the village. |
| Rath (NPP) | 25.67 | Outside the corridor (Hamirpur district). |
| Maudaha (NPP) | 24.49 | Outside the corridor (Hamirpur district). |
| Gyaraspur (NP) | 23.94 | Outside the corridor (Vidisha district). |
| Bhopal (M Corp.) | 23.73 | Catchment town only - its runoff reaches the Betwa via the upper catchment, but it is 23.73 km from the main stem and is not a corridor town. |
| Sironj (M) | 31.58 | Outside the corridor (Vidisha district). |
| Berasia (M) | 36.67 | Outside the corridor (Bhopal district). |
| Shamshabad (NP) | 34.67 | Outside the corridor (Vidisha district). |
| Ranipur (NP) | 36.59 | Outside the corridor (Jhansi district). |
| Kathera (NP) | 27.78 | Outside the corridor (Jhansi district). |
| Lidhora Khas (NP) | 33.70 | Outside the corridor (Tikamgarh district, 2011; now Niwari district). |
| Gairatganj (NP) | 43.18 | Outside the corridor (Raisen district). |
| Rahatgarh (NP) | 42.88 | Outside the corridor (Sagar district) - named as an STP town by the STP worker. |
| Begamganj (M) | 47.38 | Outside the corridor (Raisen district). |
| Badi (NP) | 46.66 | Outside the corridor (Raisen district). |
| Baraily (NP) | 61.57 | Outside the corridor (Raisen district). |
| Silwani (NP) | 68.72 | Outside the corridor (Raisen district). |
| Sultanpur (NP) | 69.36 | Outside the corridor (Raisen district). |
| Mauranipur (NPP + OG) | 45.12 | Outside the corridor (Jhansi district; on the Dhasan, not the Betwa). |
| Mahroni (NP) | 45.75 | Outside the corridor (Lalitpur district). |
| Tikamgarh (M) | 57.24 | Outside the corridor (district HQ, Tikamgarh district). |
| Lateri (NP) | 52.74 | Outside the corridor (Vidisha district). |
| Jatara (NP) | 52.07 | Outside the corridor (Tikamgarh district). |
| Kari (NP) | 50.73 | Outside the corridor (Tikamgarh district). |
| Madawara (NP) | 53.49 | Outside the corridor (Lalitpur district). |
| Chhatarpur (M) | 98.46 | Far outside the corridor (district HQ, Chhatarpur district). |
| Banda (M) | 49.42 | Outside the corridor (district HQ, Banda district; on the Ken, not the Betwa). |
| Palera (NP) | 67.04 | Outside the corridor (Tikamgarh district). |
| Baldeogarh (NP) | 71.99 | Outside the corridor (Tikamgarh district). |
| Khargapur (NP) | 73.45 | Outside the corridor (Tikamgarh district). |
| Badagaon (NP, Tikamgarh) | 75.11 | Outside the corridor (Tikamgarh district) - a different Badagaon from Jhansi's Baragaon (NP). |
| Udaipura (NP) | 84.91 | Outside the corridor (Raisen district). |
| Banguwan Kalan (CT) | no coordinate found | Jhansi district CT (code 153038, pop 2,706). No coordinate found in Wikipedia, Nominatim or mapsofindia, so its corridor status is unverified - excluded, recorded as a gap. |
| Deori Singhpura (CT) | no coordinate found | Jhansi district CT (code 152726, pop 5,800) in Mauranipur block, ~8 km from Mauranipur town (DCHB Part A Statement-II); Mauranipur itself is 45.12 km from the Betwa, so the CT is far outside the corridor, but no town point was found to measure it - excluded, gap. |

## 4. Per-town Census codes (2011 geography)

| Town | District (2011) | Census code | Basis | Pop | M / F | Children 0–6 / Literates |
|---|---|---|---|---|---|---|
| Obedullaganj | Raisen | 802328 | Census 2011 (NP) | 22,845 | 12,000 / 10,845 | 2,999 / 15,989 |
| Mandideep | Raisen | 802327 | Census 2011 (M) | 59,654 | 32,390 / 27,264 | 9,002 / 42,427 |
| Satlapur | Raisen | 484481 | Census 2011 (CT) | 14,755 | 8,281 / 6,474 | 2,135 / 10,240 |
| Raisen | Raisen | 802323 | Census 2011 (M) | 44,162 | 22,972 / 21,190 | 6,098 / 31,206 |
| Sanchi | Raisen | 802322 | Census 2011 (NP) | 8,401 | 4,384 / 4,017 | 1,072 / 6,015 |
| Vidisha | Vidisha | 802310 | Census 2011 (M) | 155,951 | 81,488 / 74,463 | 20,053 / 115,730 |
| Swaroop Nagar | Vidisha | 481320 | Census 2011 (CT) | 7,258 | 3,844 / 3,414 | 1,154 / 4,449 |
| Basoda | Vidisha | 802308 | Census 2011 (M + OG) | 78,289 | 40,950 / 37,339 | 10,298 / 56,596 |
| Kurwai | Vidisha | 802307 | Census 2011 (NP) | 15,487 | 7,985 / 7,502 | 2,268 / 10,417 |
| Deogarh | Lalitpur | 153245 | Census 2011 (village) | 783 | 406 / 377 | 161 / 321 |
| Lalitpur | Lalitpur | 801035 | Census 2011 (NPP) | 133,305 | 69,529 / 63,776 | 17,005 / 95,820 |
| Talbehat | Lalitpur | 801034 | Census 2011 (NP) | 14,176 | 7,452 / 6,724 | 1,816 / 9,814 |
| Babina | Jhansi | 801033 | Census 2011 (CB) | 27,852 | 16,275 / 11,577 | 3,645 / 20,352 |
| Orchha | Tikamgarh | 802121 | Census 2011 (NP) | 11,511 | 6,076 / 5,435 | 1,641 / 7,004 |
| Prithvipur | Tikamgarh | 802123 | Census 2011 (NP) | 26,883 | 13,963 / 12,920 | 3,914 / 15,741 |
| Barua Sagar | Jhansi | 801028 | Census 2011 (NPP) | 25,028 | 13,038 / 11,990 | 3,252 / 15,596 |
| Baragaon | Jhansi | 801029 | Census 2011 (NP) | 8,585 | 4,561 / 4,024 | 1,072 / 5,781 |
| Parichha | Jhansi | 152869 | Census 2011 (CT) | 7,047 | 3,873 / 3,174 | 699 / 5,616 |
| Jhansi | Jhansi | 801030 | Census 2011 (M Corp.) | 505,693 | 265,449 / 240,244 | 55,824 / 373,500 |
| Chirgaon | Jhansi | 801020 | Census 2011 (NPP) | 16,724 | 8,766 / 7,958 | 2,026 / 12,472 |
| Moth | Jhansi | 801019 | Census 2011 (NP) | 12,947 | 6,827 / 6,120 | 1,434 / 9,611 |
| Erich | Jhansi | 801021 | Census 2011 (NP) | 9,531 | 5,038 / 4,493 | 1,266 / 6,050 |
| Kurara | Hamirpur | 801038 | Census 2011 (NP) | 13,408 | 7,211 / 6,197 | 1,689 / 8,944 |
| Hamirpur | Hamirpur | 801039 | Census 2011 (NPP) | 35,475 | 19,027 / 16,448 | 3,940 / 26,121 |

Notes on the table: Orchha and Prithvipur are in Tikamgarh district in Census
2011; both are in Niwari district now (created 2018). Swaroop Nagar is in
VIDISHA district (DCHB Vidisha Part B, code 481320, spelled "Swroop Nagar (CT)"
in the DCHB) - not Raisen district. Basoda's Census name is "Basoda (M + OG)".
Jhansi uses the town-proper M Corp. figure 505,693, NOT the UA figure 547,638
(UA = M Corp. 505,693 + Jhansi Cantonment 28,343 + Jhansi Railway Settlement
13,602). Prithvipur's DCHB area is only 0.55 km2, so its density
(48,878/km2) is the highest in the file by far - the published figure, not an
error in transcription (Baldeogarh 0.31 km2 and Khargapur 0.43 km2 in the same
DCHB table are the same pattern).

## 5. Geocode and Census traps caught

- **Babina is borderline:** Wikipedia point (25.25, 78.47) = 9.75 km IN;
  Nominatim town point (25.2394, 78.4699) = 8.90 km IN; mapsofindia PIN
  centroid (25.2465, 78.4511) = 10.53 km OUT. Included on the Wikipedia /
  Nominatim town points; the alternative is recorded here. Babina's sex ratio
  711 is the cantonment's male-heavy population, not a data error.
- **Goharganj, tehsil point vs village point:** the Wikipedia "Goharganj" point
  (23.02, 77.67, 8.81 km) is the tehsil point, not the village. The village
  (Census code 484329, pop 4,659) at the mapsofindia coordinate (23.0183,
  77.7088) measures 12.78 km - OUT, and it is a village, not a town.
- **Tondi Fatehpur vs Tahrauli:** the 7.99 km figure belongs to Tahrauli
  village / tehsil HQ (25.5517, 78.9958; Nominatim town point 25.5367, 78.9950
  = 8.33 km), a village, not a town. Tondi Fatehpur (NP) itself is at
  (25.4702, 79.1097) per Wikipedia = 21.83 km, and (25.4511, 79.1092) per
  Nominatim = 22.81 km - OUT either way. Do not conflate the two places.
- **Satlapur is Mandideep's eastern locality:** schools list "Satlapur,
  Mandideep" with PIN 462046 (Mandideep's PIN). It is still a separate Census
  Town (code 484481, pop 14,755) and is counted as its own row as published;
  the two markers are ~2 km apart.
- **Deogarh area unit trap:** Wikipedia's Geography text says Deogarh village
  has an area of "1,049.15 square kilometres" - wrong. The DCHB figure is
  1,049.15 HECTARES = 10.49 km2 (Lalitpur Part B village PCA, code 153245).
- **Baruasagar copy-error pages:** censusindia2011.com's "Barua Sagar" town page
  wrongly reproduces Babina's figures (27,852 / 16,275 / 11,577 / children
  3,645 / sex ratio 711) - do NOT use that page. Its Baragaon page does the
  same. Wikipedia's Baruasagar article text (22,075) is the stale 2001 figure.
  Barua Sagar (NPP) is 25,028 per the DCHB.
- **Vidisha Wikipedia literacy 86.88% is wrong:** computed effective literacy
  from DCHB literates is 85.16% (115,730 / 135,898).
- **Babina Wikipedia "35,165" is wrong:** the Census town figure is 27,852.
- **Chirgaon Wikipedia infobox 49,977 is wrong:** the town is 16,724.
- **Mandideep mapsofindia "where is" page gives 39,898** - the 2001 figure.
- **Moth mapsofindia "where is" page gives 13,029** - do not use (DCHB: 12,947).
- **Kurwai Wikipedia mixes tehsil figures** (tehsil pop 158,909) with the town
  (15,487). **Ganj Basoda mapsofindia PIN page figures (pop 7,258) are
  actually Swaroop Nagar (CT), not Basoda.** Kurara Wikipedia infobox 13,480
  is wrong (article text and DCHB agree on 13,408). Erich village (same tehsil,
  pop 10) is a different unit from Erich (NP) 9,531.
- **Source failures:** `census2011.co.in` database down (mysqli "Resource
  temporarily unavailable"); `populationindia.com` Cloudflare-blocked via curl;
  `villageinfo.in` returns 403 via curl (browser-search snippets used instead);
  ECI UP Delimitation Order 2008 Table-A full text not retrievable as a PDF
  (docslib download returned HTML); Overpass failed (406 / empty / HTML error)
  so the centreline was built from OSM directly.

## 6. MLA verification trail and AC-mapping reasoning

All 12 constituencies' winners were verified individually in the MyNeta winners
lists (MP 2023 / UP 2022). Town-to-AC mapping was established as follows:

| Town | District | Code | Basis | MLA | Mapping evidence |
|---|---|---|---|---|---|
| Obedullaganj | Raisen | 802328 | Census 2011 (NP) | Surendra Patwa (BJP), 2023 | LGD (iCBSE school records, Obedullaganj (NP) wards): Assembly Constituency Bhojpur. |
| Mandideep | Raisen | 802327 | Census 2011 (M) | Surendra Patwa (BJP), 2023 | Delimitation: ECI Delimitation Order 2008 Table-A (MP), 141-Bhojpur = Goharganj Tehsil; Mandideep town is in Goharganj tehsil. Corroborated by LGD (iCBSE: Mandideep (M) wards -> Bhojpur). |
| Satlapur | Raisen | 484481 | Census 2011 (CT) | Surendra Patwa (BJP), 2023 | LGD (iCBSE: schools in the Satlapur locality of Mandideep -> Bhojpur). Satlapur CT is the eastern locality of the Mandideep urban area (shared PIN 462046); counted as its own Census town as published. |
| Raisen | Raisen | 802323 | Census 2011 (M) | Prabhuram Choudhary (BJP), 2023 | Delimitation: ECI Delimitation Order 2008 Table-A (MP), 142-Sanchi (SC) = Raisen Tehsil + Gairatganj Tehsil; Raisen town is in Raisen tehsil. There is NO Raisen assembly constituency. Corroborated by LGD (iCBSE: Raisen (M) wards -> Sanchi). |
| Sanchi | Raisen | 802322 | Census 2011 (NP) | Prabhuram Choudhary (BJP), 2023 | Delimitation: 142-Sanchi (SC) = Raisen Tehsil + Gairatganj Tehsil; Sanchi town is in Raisen tehsil. |
| Vidisha | Vidisha | 802310 | Census 2011 (M) | Mukesh Tandan (BJP), 2023 | Vidisha AC; town is the AC headquarters. |
| Swaroop Nagar | Vidisha | 481320 | Census 2011 (CT) | Hari Singh Raghuwanshi (BJP), 2023 | LGD (iCBSE): 3 of 4 school records for Swroop Nagar (Ct) give Assembly Constituency Basoda; 1 gives Kurwai (with Parliamentary Constituency Sagar instead of Vidisha) and is treated as an iCBSE data error. Swaroop Nagar is a locality of Ganj Basoda (Basoda block, PIN 464221). See NOTES §6. |
| Basoda | Vidisha | 802308 | Census 2011 (M + OG) | Hari Singh Raghuwanshi (BJP), 2023 | Basoda AC; town is the AC headquarters. Listed as Ganj Basoda; Census name is Basoda (M + OG). |
| Kurwai | Vidisha | 802307 | Census 2011 (NP) | Hari Singh Sapre (BJP), 2023 | Kurwai (SC) AC; town is the AC headquarters. |
| Deogarh | Lalitpur | 153245 | Census 2011 (village) | Ramratan Kushwaha (BJP), 2022 | Village row (Tapi precedent: Nizar village). onefivenine Deogarh Village, Birdha Block: Assembly constituency Lalitpur, MLA Ramratan Kushwaha; villagedatabase.com confirms Deogarh is in Lalitpur Tehsil (Lalitpur AC includes Lalitpur tehsil KCs). Single secondary source - see NOTES §6. On the right bank of the Betwa at the Rajghat Dam reservoir. |
| Lalitpur | Lalitpur | 801035 | Census 2011 (NPP) | Ramratan Kushwaha (BJP), 2022 | FLAGGED basin town: district HQ, 13.83 km from the main stem - FAILS the 10 km corridor test, included only as the district HQ the drains/STP/WQ layers need, flagged, not as a river town. Lalitpur AC. |
| Talbehat | Lalitpur | 801034 | Census 2011 (NP) | Ramratan Kushwaha (BJP), 2022 | Delimitation: UP Delimitation Order 2008 Table-A, 226-Lalitpur = Talbehat Tehsil + KCs of Lalitpur Tehsil; Talbehat town is the Talbehat tehsil HQ. |
| Babina | Jhansi | 801033 | Census 2011 (CB) | Rajeev Singh Parichha (BJP), 2022 | Babina AC; town is the AC headquarters (cantonment town). Borderline corridor case: Wikipedia point 9.75 km, Nominatim town point 8.90 km, mapsofindia PIN centroid 10.53 km (OUT). Included on the Wikipedia/Nominatim town points; alternative recorded in NOTES §5. Sex ratio 711 is the cantonment's male-heavy population, not a data error. |
| Orchha | Tikamgarh | 802121 | Census 2011 (NP) | Anil Jain (BJP), 2023 | Delimitation: ECI Delimitation Order 2008 Table-A (MP), 46-Niwari = entire Niwari tehsil (+ part of Prithvipur tehsil). Orchha was in Niwari tehsil in Census 2001/2011 geography (DCHB Tikamgarh 2001 Town Directory: Orchha NP - Niwari); Orchha tehsil was carved from Niwari tehsil when Niwari district was created in 2018. Corroborated by onefivenine: Orchha-area villages (Orchha village, Niwari tehsil; Ragoli, Bhelsa, Mohanpura, Prithvipur tehsil, Orchha post office) -> Niwari AC, Anil Jain. NOT Prithvipur AC: Prithvipur AC covers only Prithvipur + Jeron Khalsa NPs and parts of Jatara and Prithvipur tehsils. District is Tikamgarh in Census 2011; now Niwari district (created 2018). |
| Prithvipur | Tikamgarh | 802123 | Census 2011 (NP) | Nitendra Singh Rathore (INC), 2023 | Prithvipur AC; town is the AC headquarters. 9.93 km - just inside the 10 km corridor. DCHB area is only 0.55 km2, so density is 48,878/km2 - the published figure, flagged in NOTES §5. District is Tikamgarh in Census 2011; now Niwari district (created 2018). |
| Barua Sagar | Jhansi | 801028 | Census 2011 (NPP) | Rajeev Singh Parichha (BJP), 2022 | LGD (iCBSE: Barua Sagar (MB) wards -> Babina). Spelled Barua Sagar in the DCHB, Baruasagar/Barwa Sagar elsewhere. |
| Baragaon | Jhansi | 801029 | Census 2011 (NP) | Rajeev Singh Parichha (BJP), 2022 | LGD (iCBSE: Bara Gaon (NP) wards, Bada Gaon-Town Panchayat -> Babina). Town is the Badagaon block HQ. NOT the Baragaon village in Mauranipur block (code 152695, pop 5,459, PIN 284204 -> Mauranipur AC) - different place, same name. DCHB Part A: the Betwa enters Jhansi district from Lalitpur passing through Baragaon, Parichha and Erich. |
| Parichha | Jhansi | 152869 | Census 2011 (CT) | Rajeev Singh Parichha (BJP), 2022 | LGD (iCBSE: Parichha (Ct) -> Babina); Datameet (smsmedia.net) lists Parichha (CT) as a major place in Babina AC. Parichha thermal power station town on the Betwa. DCHB Part A: the Betwa passes Baragaon, Pariksha (Parichha) and Erich. |
| Jhansi | Jhansi | 801030 | Census 2011 (M Corp.) | Ravi Sharma (BJP), 2022 | FLAGGED basin town: district HQ and largest city on the Betwa corridor, 11.28 km from the main stem - FAILS the 10 km corridor test, included only as the district HQ the drains/STP/WQ layers need, flagged, not as a river town. Town-proper M Corp. figure 505,693 used, NOT the UA figure 547,638 (UA = M Corp. 505,693 + Jhansi Cantonment 28,343 + Jhansi Railway Settlement 13,602). Jhansi Nagar AC. |
| Chirgaon | Jhansi | 801020 | Census 2011 (NPP) | Rajeev Singh Parichha (BJP), 2022 | LGD (iCBSE: Chirgaon (MB) wards, Chirgaon-Municipality -> Babina). Chirgaon town is the Chirgaon tehsil HQ (DCHB Part A Statement-II). Chir Gaon (Rural) village next to it is split across Babina / Jhansi Nagar / Mauranipur ACs - the TOWN is Babina throughout. NOT the Wikipedia infobox figure 49,977 (wrong; town is 16,724). |
| Moth | Jhansi | 801019 | Census 2011 (NP) | Jawahar Lal Rajput (BJP), 2022 | LGD (iCBSE: Moth (NP) wards, Moth-Town Panchayat -> Garautha). Moth town is the Moth tehsil HQ; DCHB Part A Statement-II: Moth (NP) -> MOTH tehsil. |
| Erich | Jhansi | 801021 | Census 2011 (NP) | Jawahar Lal Rajput (BJP), 2022 | LGD (iCBSE: Erich (NP) wards, Erich-Town Panchayat -> Garautha). DCHB Part A Statement-II: Erich (NP) -> GARAUTHA tehsil (35 km). NOT the Erich village in the same tehsil (pop 10) - different unit. DCHB Part A: the Betwa passes Baragaon, Parichha and Erich. |
| Kurara | Hamirpur | 801038 | Census 2011 (NP) | Dr. Manoj Kumar (BJP), 2022 | onefivenine Kurara-block villages (Siwni, Bindupuri, Debiganj, Bilota, Mangalpur, Bhitri, Haraulipur, Sikrohi Danda, Jamrehi Upper, Bhauli Danda, Badanpur) all give Assembly constituency Hamirpur, MLA Dr. Manoj Kumar; Kurara town is the block HQ. Wikipedia infobox 13,480 is wrong (article text and DCHB agree on 13,408). |
| Hamirpur | Hamirpur | 801039 | Census 2011 (NPP) | Dr. Manoj Kumar (BJP), 2022 | Hamirpur AC; town is the AC headquarters and district HQ. At the Betwa-Yamuna confluence (0.33 km from the centreline). |

- **Raisen AC does not exist.** Raisen district returns only 4 MLAs - Udaipura,
  Bhojpur, Sanchi (SC), Silwani. ECI Delimitation Order 2008 Table-A (MP):
  140-Udaipura = Udaipura Tehsil + Bareli circles + Bareli NP; **141-Bhojpur =
  Goharganj Tehsil + Itkhedi and Badi RI Circles of Bareli Tehsil + Badi (NP)**;
  **142-Sanchi (SC) = Raisen Tehsil + Gairatganj Tehsil**; 143-Silwani =
  Begamganj + Silwani Tehsils. Therefore Raisen town -> Sanchi (SC), Mandideep
  (Goharganj tehsil) -> Bhojpur, Sanchi town -> Sanchi (SC), Obedullaganj
  (Obedullaganj block, Goharganj tehsil area) -> Bhojpur (also LGD).
- **Orchha -> Niwari, NOT Prithvipur.** Prithvipur AC covers only Prithvipur
  and Jeron Khalsa NPs and parts of Jatara and Prithvipur tehsils (Wikipedia
  Prithvipur AC overview). Niwari AC (46) covers the entire Niwari tehsil per
  the 2008 delimitation; Orchha was in Niwari tehsil in Census 2001/2011
  geography and Orchha tehsil was carved from it in 2018. Corroborated by
  onefivenine Orchha-area villages -> Niwari AC, Anil Jain.
- **Tondi Fatehpur -> Mauranipur (SC)** (excluded town, but verified):
  UP Delimitation Order 2008 Table-A, 224-Mauranipur (SC) = Mauranipur Tehsil;
  KCs 2-Tahrauli, 3-Todi Fatehpur of Tahrauli Tehsil, including "Todi Fatehpur
  Nagar Panchayat of 3 Tahrauli Tehsil" (quoted verbatim in the constituency
  profile). MLA Rashmi Arya, Apna Dal (Soneylal), 2022.
- **Jhansi-district towns via LGD:** iCBSE school pages republish the LGD
  assembly-constituency tag per urban local body ward. Moth (NP) -> Garautha;
  Erich (NP) -> Garautha; Chirgaon (MB) wards -> Babina; Barua Sagar (MB) wards
  -> Babina; Bara Gaon (NP) wards -> Babina; Parichha (Ct) -> Babina; Babina
  (Rural) / Babina Cantt -> Babina; Jhansi (MB) wards -> Jhansi Nagar. Tehsils
  from DCHB Jhansi Part A Statement-II agree (Moth -> MOTH, Erich -> GARAUTHA,
  Chirgaon -> CHIRGAON, Baragaon/Barua Sagar/Parichha/Babina -> JHANSI).
- **Kurara -> Hamirpur:** eleven Kurara-block villages on onefivenine all give
  Assembly constituency Hamirpur, MLA Dr. Manoj Kumar; Kurara town is the
  block HQ.
- **Talbehat -> Lalitpur:** 226-Lalitpur = Talbehat Tehsil + KCs of Lalitpur
  Tehsil (Tryxyz delimitation page); Talbehat town is the tehsil HQ.
- **Deogarh -> Lalitpur** rests on a single secondary source (onefivenine
  Deogarh Village, Birdha Block: Lalitpur AC, Ramratan Kushwaha), corroborated
  only by villagedatabase.com placing Deogarh in Lalitpur Tehsil. Birdha block
  spans Lalitpur + Mehroni ACs, so this is the weakest UP mapping after
  Swaroop Nagar - flag if the river worker needs it.
- **Swaroop Nagar -> Basoda** rests on 3 of 4 iCBSE school records (Basoda)
  against 1 (Kurwai, which also wrongly gives Parliamentary Constituency Sagar
  instead of Vidisha and is treated as an iCBSE data error). Swaroop Nagar is a
  locality of Ganj Basoda (Basoda block, PIN 464221).
- **Name spellings:** Rajeev Singh Parichha (MyNeta/ECI spelling; also written
  Paricha / "Parichha"); Jawahar Lal Rajput (MyNeta "JAWAHAR LAL RAJPUT";
  Wikipedia "Jawahar Lal Rajpoot" variant); Nitendra Singh Rathore (IndiaVotes
  gives "Nitendra Brajendra Singh Rathore"); Hari Singh Raghuwanshi (Badda);
  Dr. Manoj Kumar (MyNeta candidate_id 2031, Hamirpur, BJP - no "Prajapati"
  surname in the MyNeta record; the "Manoj Kumar Prajapati" variant is
  unverified and NOT used). **Mehroni trap:** the Wikipedia Lalitpur-district
  article still says "Mannu Kori is the MLA from Mehroni" - stale/wrong; the
  2022 winner is Manohar Lal Panth (BJP), verified via the Wikipedia Mehroni AC
  page. No Betwa town is in Mehroni AC, so it does not affect any row.
- **Apna Dal (Soneylal)** is the party name as listed by MyNeta for Rashmi Arya
  (Mauranipur (SC)).

## 7. District livelihoods (Census 2011, main+marginal workers)

| District | Urban % | Cultivators | Agr. labourers | Household industry | Other workers |
|---|---|---|---|---|---|
| Vidisha | 23.28 | 30.63 | 41.48 | 2.25 | 25.63 |
| Raisen | 22.79 | 26.79 | 44.06 | 3.34 | 25.81 |
| Tikamgarh | 17.29 | 46.67 | 34.16 | 2.38 | 16.78 |
| Jhansi | 41.70 | 28.09 | 30.44 | 5.97 | 35.50 |
| Lalitpur | 14.36 | 53.16 | 26.10 | 2.96 | 17.79 |
| Hamirpur | 19.00 | 29.37 | 40.90 | 4.48 | 25.25 |

Shares are the District PCA 4-category splits; the 1-decimal JSON values in
`livelihoods` round from these and may sum to 99.9–100.1. District geography is
2011 geography (Orchha/Prithvipur in Tikamgarh district; Niwari district did not
exist yet).

## 8. Gaps and open items

- **Banguwan Kalan (CT)** and **Deori Singhpura (CT)**: no town point found in
  Wikipedia, Nominatim or mapsofindia, so their corridor status is unverified;
  both excluded (§3). Banguwan Kalan (pop 2,706) is in Jhansi district; Deori
  Singhpura (pop 5,800) is in Mauranipur block, ~8 km from Mauranipur town,
  which is itself 45.12 km from the Betwa.
- **Centreline is provisional:** built by this worker from OSM relation 6100712;
  one way (990936348, 25.15–25.18N, 78.49–78.54E) did not chain and may be a
  parallel/braid channel. Distances in §2 must be re-measured against the river
  worker's line when it lands; borderline rows (Prithvipur 9.93 km, Babina
  8.90 km, Raisen 8.91 km, Kurara 8.17 km, Talbehat 8.26 km) are the ones most
  sensitive to a line change.
- **Weakest AC mappings:** Swaroop Nagar -> Basoda (3-vs-1 iCBSE conflict, §6)
  and Deogarh -> Lalitpur (single secondary source, §6). Re-verify both against
  the ECI delimitation text or the CEO voter lists if the map needs certainty.
- **No STP/drain/WQ cross-check yet:** this layer covers main-stem towns. The
  other workers' town lists were checked against this file on 2026-11-28
  (drains.csv 13 rows, stps.csv 24 rows, water_quality.csv 13 rows,
  industries.csv 27 rows). Findings, not errors:
  - `drains.csv` and `water_quality.csv` name **Nayapura / Nayapur** (a drain
    and a WQ station near Mandideep). There are TWO Nayapura villages in Raisen
    district: Nayapura Mewati, Goharganj tehsil (code 484275, pop 1,206,
    Nominatim point 23.1149, 77.5652, **1.74 km** from the Betwa) and Nayapura,
    Raisen tehsil / Sanchi block (code 483793, pop 1,127, 18.15 km). The
    Mandideep-adjacent one (Mewati) is the likely match. Either way it is a
    VILLAGE, not a Census town, so it has no people.csv row; the parent can ask
    for a village row (Deogarh precedent) if wanted. The drains/WQ workers do
    not say which Nayapura they mean - the ambiguity is theirs to resolve.
  - `stps.csv` names **Baruasagar** and **Ganj Basoda**: spelling variants of
    Barua Sagar and Basoda, both in this file. Its other towns not in this file
    are all excluded on distance and listed in §3: Baldeogarh (71.99 km),
    Begamganj (47.38 km), Bina (13.63 km), Gairatganj (43.18 km), Khurai
    (28.52 km), Mauranipur (45.12 km), Rahatgarh (42.88 km), Tikamgarh
    (57.24 km). Tondi Fatehpur (21.83 km) is the known STP/drain town that
    fails the corridor test (§3).
  - `water_quality.csv` station places are mostly ghats / dams / tributaries,
    not towns (Bhojpur, Charantirghat, Kaliasot, Kanjia, Mahuta Ghat, Sukma-Dukma
    dam, Nayapur) - no rows expected for them.
  - `industries.csv` names only Mandideep and Vidisha, both in this file.
- **Jhansi area variants:** DCHB Part B area is 150.00 km2; globemetrics cites
  194.9 km2 "Census 2011 (A-4)" and the Wikipedia infobox says 160 km2. The
  DCHB Part B figure is used, as in Tapi.
- **No blank cells:** every row has a population, area, literacy, sex ratio,
  MLA and coordinates. The only non-town row is Deogarh (village), flagged as
  such in its basis and notes.
