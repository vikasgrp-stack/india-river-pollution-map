# Son (Sone) — TOWNS/PEOPLE layer: notes

Built 2026-11-28. Output: `people.csv` (33 towns), built by
`work/towns/build_people_son.py` (re-run: `python3 build_people_son.py`).
Header is byte-identical to `../../betwa/people.csv` and `../../tapi/people.csv`
(CRLF). Files live in `work/towns/`; the coordinator assembles `data/son/`.
**Census 2011 population sum: 1,590,506. MLAs verified 33/33.**
Featured (13): Anuppur, Shahdol, Sidhi, Singrauli, Chopan, Obra, Aurangabad, Sasaram, Dehri-on-Sone, Daudnagar, Arrah, Koilwar, Maner. No blank cells — every row has population, area,
literates, MLA and coordinates.

## 1. Sources

- **Population / M / F / children 0–6 / literates / area:** Census 2011 Primary
  Census Abstract, DCHB Part B town tables, downloaded from NADA
  (censusindia.gov.in). PDFs + `pdftotext -layout` extracts in
  `work/towns/raw/dchb/`: Anuppur (`DH_2011_2344_PART_B_DCHB_ANUPPUR.pdf`),
  Shahdol (`DH_2011_2343_PART_B_DCHB_SHAHDOL.pdf`), Sidhi
  (`DH_2011_2345_PART_B_DCHB_SIDHI.pdf`), Singrauli
  (`DH_2011_2346_PART_B_DCHB_SINGRAULI.pdf`), Sonbhadra
  (`DH_2011_0969_PART_B_DCHB_SONBHADRA.pdf`), Palamu
  (`DH_2011_2013_PART_B_DCHB_PALAMU.pdf`), Aurangabad (Bihar)
  (`DH_2011_1033_PART_B_DCHB_AURANGABAD.pdf`), Rohtas
  (`DH_2011_1032_PART_B_DCHB_ROHTAS.pdf`), Bhojpur
  (`DH_2011_1029_PART_B_DCHB_BHOJPUR.pdf`), Patna
  (`DH_2011_1028_PART_B_DCHB_PATNA.pdf`). Parsed by `work/towns/parse_dchb.py`
  (v3) into `raw/dchb_towns.json` (99 towns) and `raw/districts_parsed.json`;
  all 10 district arithmetic assertions pass (total = main + marginal; main =
  sum of 4 categories; marginal likewise; non-workers + total = population),
  and no literacy sanity failures (literates <= population − children for all
  99 towns). Effective literacy = literates / (population − children 0–6) ×
  100; sex ratio = females per 1,000 males; density = population / area. All
  three are computed in the build script from the raw DCHB figures, never
  copied from secondary sites. Anuppur Part A (`DH_2011_2344_PART_A_DCHB_ANUPPUR.pdf`)
  supplied the tehsil of each Anuppur town (Administrative Setup table),
  Deohra's nearest station (Statement-II) and the Amlai split note.
- **District urban% and worker shares:** the ten DCHB Part B District PCA rows,
  extracted and arithmetically verified by `parse_dchb.py` and saved to
  `work/towns/raw/districts_parsed.json`. Livelihoods are the 4-category
  district shares (cultivators / agricultural labourers / household industry /
  other workers), same structure as Betwa/Tapi.
- **MLAs:** MyNeta winners lists (myneta.info), saved as HTML in
  `work/towns/raw/` (`myneta_mp2023_{candidate,default,party}.html`,
  `myneta_up2022_*.html`, `myneta_jharkhand2024_*.html`,
  `myneta_bihar2025_*.html`) and merged by `work/towns/parse_myneta.py` into
  `raw/myneta_winners.json` (MP 2023: 230/230 constituencies, 224 in ≥2 sorts;
  UP 2022: 403/403, 396 in ≥2; Jharkhand 2024: 80/81, 77 in ≥2; Bihar 2025:
  241/243, 234 in ≥2). Every winner in this file was found in ≥2 MyNeta sorts
  — all 33 rows are `verified: True` (2–3 sorts). **By-elections
  checked:** none of the 14 constituencies in this file had a by-election after
  the 2023 MP / 2022 UP / 2024 Jharkhand / 2025 Bihar elections that changed
  the winner (as of 28 Nov 2026). Bihar 2025 is the Nov 2025 Assembly election.
- **Constituency mapping:** ECI Delimitation Order 2008 Table-A extents, from
  `raw/delimitation_order_2008.txt` (archive.org copy of the Order, 56,976
  lines): Bihar Schedule VI, Jharkhand XIII, MP XVI, UP XXVIII. Extents were
  read manually per AC (the OCR two-column layout defeats a simple diff).
  onefivenine town/village pages and iCBSE/LGD school records corroborate most
  mappings; onefivenine's MLA field is STALE (pre-election winners) and is
  never used for the winner — only for tehsil/AC. Full per-town reasoning in §6.
- **Coordinates:** Wikipedia API (`raw/wikipedia_coordinates.json`, 41 titles),
  Nominatim town points (`raw/nominatim_towns.json`, `raw/nominatim_towns2.json`),
  Wikidata P625 (`raw/wikidata_geocode.py`), Overpass OSM place nodes
  (`raw/overpass_towns.json`). See §5 for traps.
- **River line:** `raw/son_segments.json` — segment soup of all 19 OSM ways of
  the Son (relation 12559166, 14 member ways, plus 5 upstream ways found by
  Overpass bbox search). The 15-way main chain (2,799 pts, ~821.5 km, from
  (82.0622, 22.7633) to (84.8713, 25.7106), all joins 0.00 km) is in
  `raw/son_centreline.json` and is used only for the downstream ordering.
  Distances are point-to-segment on an equirectangular local projection against
  the segment soup, so a town near either the main stem or the Bansagar west
  braid counts as near the river. Published Son length ~784 km; the OSM main
  chain is longer because it follows the meanders. The mapped line starts
  ~35 km downstream-east of Amarkantak, so Amarkantak fails the corridor test
  on that basis.

## 2. Inclusion rule and included towns

Town-centre point within 10 km of the Son centreline, same test as Betwa/Tapi.
District-HQ towns failing the test may be included as FLAGGED basin towns
(Mahanadi precedent: Raipur 35.5 km; Mahi precedent: Vadodara 20.86 km, Anand
16.23 km; Betwa precedent: Jhansi 11.28 km, Lalitpur 13.83 km) — flagged in the
notes, never presented as river towns. Rows are ordered downstream (source to
mouth); see ORDER in the build script.

| Town | District | Basis | Population 2011 | Constituency | Dist. (km) | Status |
|---|---|---|---|---|---|---|
| Pasan | Anuppur | Census 2011 (M) | 28,447 | Anuppur | 8.91 | in corridor |
| Jaithari | Anuppur | Census 2011 (NP) | 8,396 | Anuppur | 8.20 | in corridor |
| Bangawan | Anuppur | Census 2011 (CT) | 20,873 | Anuppur | 6.61 | in corridor |
| Anuppur | Anuppur | Census 2011 (M) | 19,899 | Anuppur | 4.86 | in corridor |
| Deori | Anuppur | Census 2011 (CT) | 5,127 | Anuppur | 1.46 | in corridor |
| Kelhauri | Anuppur | Census 2011 (CT) | 8,796 | Anuppur | 1.17 | in corridor |
| Deohra | Anuppur | Census 2011 (CT) | 9,686 | Anuppur | 5.64 | in corridor |
| Amlai | Shahdol | Census 2011 (CT (Part)) | 20,677 | Jaitpur | 4.73 | in corridor |
| Dhanpuri | Shahdol | Census 2011 (M) | 45,156 | Jaitpur | 6.13 | in corridor |
| Sabo | Shahdol | Census 2011 (CT) | 4,366 | Jaitpur | 2.28 | in corridor |
| Burhar | Shahdol | Census 2011 (NP) | 19,289 | Jaitpur | 5.19 | in corridor |
| Shahdol | Shahdol | Census 2011 (M) | 86,681 | Jaisinghnagar | 13.17 | FLAGGED basin town |
| Deolond | Shahdol | Census 2011 (NP) | 10,653 | Beohari | 1.17 | in corridor |
| Rampur Naikin | Sidhi | Census 2011 (NP) | 11,936 | Churhat | 4.73 | in corridor |
| Churhat | Sidhi | Census 2011 (NP) | 14,962 | Churhat | 2.78 | in corridor |
| Sidhi | Sidhi | Census 2011 (M) | 54,331 | Sidhi | 4.58 | in corridor |
| Singrauli | Singrauli | Census 2011 (M Corp.) | 220,257 | Singrauli | 44.32 | FLAGGED basin town |
| Robertsganj | Sonbhadra | Census 2011 (NPP) | 36,689 | Robertsganj | 16.61 | FLAGGED basin town |
| Chopan | Sonbhadra | Census 2011 (NP) | 14,302 | Obra | 1.46 | in corridor |
| Obra | Sonbhadra | Census 2011 (NP) | 46,574 | Obra | 6.36 | in corridor |
| Kota | Sonbhadra | Census 2011 (CT) | 13,409 | Robertsganj | 2.65 | in corridor |
| Hussainabad | Palamu | Census 2011 (NP) | 29,241 | Hussainabad | 6.02 | in corridor |
| Aurangabad | Aurangabad | Census 2011 (Nagar Parishad) | 102,244 | Aurangabad | 26.22 | FLAGGED basin town |
| Sasaram | Rohtas | Census 2011 (Nagar Parishad) | 147,408 | Sasaram | 15.56 | FLAGGED basin town |
| Dehri-on-Sone | Rohtas | Census 2011 (Nagar Parishad) | 137,231 | Dehri | 1.35 | in corridor |
| Nasriganj | Rohtas | Census 2011 (NP) | 23,819 | Nokha | 4.50 | in corridor |
| Daudnagar | Aurangabad | Census 2011 (NP) | 52,364 | Obra | 3.87 | in corridor |
| Bikram | Patna | Census 2011 (NP) | 22,486 | Bikram | 6.78 | in corridor |
| Arrah | Bhojpur | Census 2011 (M Corp.) | 261,430 | Arrah | 11.16 | FLAGGED basin town |
| Pareo | Patna | Census 2011 (CT) | 8,435 | Maner | 0.77 | in corridor |
| Koilwar | Bhojpur | Census 2011 (NP) | 17,725 | Sandesh | 0.56 | in corridor |
| Bihta | Patna | Census 2011 (NP) | 47,549 | Maner | 6.67 | in corridor |
| Maner | Patna | Census 2011 (NP) | 40,068 | Maner | 6.88 | in corridor |

FLAGGED basin towns (6): **Shahdol** (13.17 km, district HQ), **Robertsganj**
(16.61 km, district HQ), **Sasaram** (15.56 km, district HQ), **Arrah**
(11.16 km, district HQ), **Aurangabad** (26.22 km, district HQ),
**Singrauli** (44.32 km, district HQ and the basin's main industrial/power
hub — the furthest flagged inclusion in the project so far, beyond Mahanadi's
Raipur 35.5 km; included because it is the basin's largest town and the
district HQ, and the distance is stated on the row).

## 3. Exclusions (town considered but excluded, with distance/reason)

| Town | Distance (km) | Reason |
|---|---|---|
| Nabinagar (NP) | 10.93 | Just over the 10 km line (Aurangabad district) - AC HQ town (Nabinagar AC). |
| Badra (CT) | 10.96 | Just over the 10 km line (Anuppur district). |
| Hanspura (CT) | 11.71 | Outside the corridor (Aurangabad district). |
| Ghorawal (NP) | 12.67 | Outside the corridor (Sonbhadra district) - AC HQ town (Ghorawal AC). |
| Churk Ghurma (NP) | 13.07 | Outside the corridor (Sonbhadra district). |
| Obra (CT) | 13.94 | Outside the corridor (Aurangabad district) - Obra block HQ; NOT the Obra (NP) power town in Sonbhadra, UP, which is in the file. |
| Jaisinghnagar (NP) | 14.09 | Outside the corridor (Shahdol district) - AC HQ town (Jaisinghnagar (ST) AC). |
| Kotma (M) | 14.49 | Outside the corridor (Anuppur district) - AC HQ town (Kotma AC); largest town in Anuppur district. |
| Piro (NP) | 16.18 | Outside the corridor (Bhojpur district). |
| Majhauli (NP) | 16.38 | Outside the corridor (Sidhi district). |
| Dinapur Cantonment (CB) | 18.01 | Outside the corridor (Patna district) - Danapur's constituent town; Danapur itself is a Ganga town, 19.69 km. |
| Naubatpur (NP) | 18.01 | Outside the corridor (Patna district). |
| Bikramganj (NP) | 18.98 | Outside the corridor (Rohtas district). |
| Dumar Kachhar (CT) | 19.63 | Outside the corridor (Anuppur district). |
| Dinapur Nizamat (Nagar Parishad) | 19.69 | Outside the corridor (Patna district) - Danapur (Ganga town). |
| Beohari (NP) | 20.39 | Outside the corridor (Shahdol district) - AC HQ town (Beohari (ST) AC); on the Banas River, not the Son, despite Bansagar Dam being in Beohari tehsil (the dam is at Deolond). |
| Nokha (NP) | 21.28 | Outside the corridor (Rohtas district) - AC HQ town (Nokha AC). |
| Khagaul (Nagar Parishad) | 22.44 | Outside the corridor (Patna district). |
| Dola (CT) | 23.14 | Outside the corridor (Anuppur district). |
| Nohsa (CT) | 24.23 | Outside the corridor (Patna district) - Wikidata point Q17199111; the Nominatim 'Nohsa' points in Nalanda district (65.12 km) are a different town and were removed. |
| Phulwari Sharif (Nagar Parishad) | 25.07 | Outside the corridor (Patna district). |
| Koath (NP) | 25.33 | Outside the corridor (Rohtas district). |
| Colony (CT) | 25.56 | Outside the corridor (Patna district) - Census name is just 'Colony (CT)'; it is Pataliputra Housing Colony CT, Patna (census2011.co.in town page, pop 3,531). Point is the weak 'Patliputra Colony Main Field' point (type=park), not a verified town centre. |
| Masaurhi (Nagar Parishad) | 26.09 | Outside the corridor (Patna district) - AC HQ town (Masaurhi (SC) AC). |
| Bijuri (M) | 26.78 | Outside the corridor (Anuppur district). Two Bijuris: Anuppur's Bijuri (M) is at Wikipedia (23.2707, 82.1246); the Nominatim 'Bijuri, Jaitpur Tahsil, Shahdol' point is a different place and was removed. |
| Pipri (NP) | 29.26 | Outside the corridor (Sonbhadra district). |
| Renukoot (NP + OG) | 29.40 | Outside the corridor (Sonbhadra district). |
| Hindalco Industries Ltd. (Renukoot) (ITS) | 29.40 | Outside the corridor (Sonbhadra district) - industrial township area at the same Renukoot point as Renukoot (NP + OG), not a separate town. |
| Kanaudia Chamical & Industries Ltd. (Renukoot) (ITS) | 29.40 | Outside the corridor (Sonbhadra district) - industrial township area at the same Renukoot point, not a separate town. Spelling 'Chamical' is the DCHB's. |
| Jagdishpur (NP) | 29.55 | Outside the corridor (Bhojpur district). |
| Patna (M Corp. + OG) | 29.68 | Outside the corridor (Patna district) - state capital, on the Ganga, not the Son. |
| Hariharganj (CT) | 30.64 | Outside the corridor (Palamu district). |
| Saidpura (CT) | 31.51 | Outside the corridor (Patna district). |
| Bishrampur (NP) | 32.26 | Outside the corridor (Palamu district). The Wikipedia 'Bishrampur, Jharkhand' point (23.6771, 85.0043) is a Ranchi-district CT, not Palamu's Bishrampur, and was removed. |
| Amarkantak (NP) | 32.55 | Outside the corridor (Anuppur district) - the Son's source town, but the mapped centreline starts ~35 km downstream-east of it, so it fails the corridor test on the mapped line. Excluded, not flagged (not a district HQ). |
| Rafiganj (NP) | 34.76 | Outside the corridor (Aurangabad district). |
| Naudhia (CT) | 35.05 | Outside the corridor (Singrauli district). |
| Behea (NP) | 35.57 | Outside the corridor (Bhojpur district). |
| Shahpur (NP) | 36.56 | Outside the corridor (Bhojpur district). |
| Khariya (CT) | 38.45 | Outside the corridor (Sonbhadra district). |
| Dudhi (NP) | 38.96 | Outside the corridor (Sonbhadra district) - AC HQ town (Duddhi AC). |
| Anpara (CT) | 41.42 | Outside the corridor (Sonbhadra district). |
| Fatwah (NP) | 44.72 | Outside the corridor (Patna district). |
| Jamshila (CT) | 47.11 | Outside the corridor (Sonbhadra district). |
| Bijpur (CT) | 54.95 | Outside the corridor (Sonbhadra district). |
| Khusrupur (NP) | 57.62 | Outside the corridor (Patna district). |
| Rerma (CT) | 57.65 | Outside the corridor (Palamu district). |
| Shah Pur (CT) | 57.72 | Outside the corridor (Palamu district). |
| Medininagar (Daltonganj) (Nagar Parishad) | 58.16 | Outside the corridor (Palamu district) - district HQ, on the North Koel tributary, not the Son main stem. Its MLA (Daltonganj, Alok Kumar Chaurasiya, BJP, 2024) was verified only in the candidate-sort MyNeta file (single sort). |
| Chain Pur (CT) | 59.72 | Outside the corridor (Palamu district). |
| Bakhtiarpur (NP) | 68.82 | Outside the corridor (Patna district). |
| Barh (Nagar Parishad) | 88.13 | Outside the corridor (Patna district) - on the Ganga. |
| Mokameh (Nagar Parishad) | 108.05 | Outside the corridor (Patna district) - on the Ganga. |
| Dariapur (CT) | 132.75 | Outside the corridor (Patna district). |

### 3a. Towns with no coordinate found (corridor status unverified — gaps)

| Town | District | Population 2011 | Distance |
|---|---|---|---|
| Villimar Kundi (CT) | Sonbhadra | 21,082 | no coordinate found |
| Kakari (CT) | Sonbhadra | 5,221 | no coordinate found |
| Parasi (CT) | Sonbhadra | 23,966 | no coordinate found |
| Kurthaur (CT) | Patna | 9,880 | no coordinate found |
| Janpur (CT) | Patna | 10,614 | no coordinate found |
| Bhardua (CT) | Rohtas | 5,317 | no coordinate found |
| Chanari (CT) | Rohtas | 6,569 | no coordinate found |
| Saraiya (CT) | Rohtas | 8,260 | no coordinate found |
| Telkap (CT) | Rohtas | 4,504 | no coordinate found |
| Sundna (CT) | Palamu | 14,552 | no coordinate found |
| Baratola (CT) | Palamu | 14,880 | no coordinate found |

False matches removed during the sweep (do NOT re-add without a name match):
Villimar Kundi — Overpass fuzzy matched "Markundi" village (24.6232, 83.0416,
9.72 km) on the substring "kundi"; Parasi — Overpass ambiguous (PHC
Parasidubey vs Parasidhai relation); Kakari — Nominatim returned Mainpuri, UP
(388 km); Baratola — Nominatim returned Sahibganj, Jharkhand (305 km);
Saraiya (Rohtas) — Nominatim returned Muzaffarpur (50.59 km); Janpur —
Nominatim returned Gaya (67.88 km); Nohsa — Nominatim returned Nalanda
(65.12 km) twice (a different town; the Patna Nohsa point is Wikidata
Q17199111, 24.23 km, and IS in the file as an exclusion).

### 3b. Named places checked but NOT Census towns (no row)

- **Japla** (station point 24.539, 84.003, 4.04 km), **Son Nagar** (station
  point 24.882, 84.231, 2.85 km), **Barun** (admin point 24.849, 84.237,
  6.44 km), **Dalmianagar** (town point 24.927, 84.188, 2.83 km) — all within
  10 km of the river but none is a Census 2011 town in the 10 DCHBs, so none
  has a Census row. Dalmianagar is part of the Dehri urban area (Delimitation:
  Dehri AC includes "Nagar Parishad Dehri Dalmia Nagar").

## 4. Per-town Census codes (2011 geography)

| Town | District (2011) | Census code | Basis | Pop | M / F | Children 0–6 / Literates |
|---|---|---|---|---|---|---|
| Pasan | Anuppur | 802418 | Census 2011 (M) | 28,447 | 14,771 / 13,676 | 2,952 / 20,844 |
| Jaithari | Anuppur | 802420 | Census 2011 (NP) | 8,396 | 4,376 / 4,020 | 1,004 / 5,825 |
| Bangawan | Anuppur | 501952 | Census 2011 (CT) | 20,873 | 11,029 / 9,844 | 2,447 / 14,220 |
| Anuppur | Anuppur | 802419 | Census 2011 (M) | 19,899 | 10,412 / 9,487 | 2,360 / 14,834 |
| Deori | Anuppur | 501953 | Census 2011 (CT) | 5,127 | 2,695 / 2,432 | 645 / 3,615 |
| Kelhauri | Anuppur | 501950 | Census 2011 (CT) | 8,796 | 4,653 / 4,143 | 1,057 / 6,315 |
| Deohra | Anuppur | 501954 | Census 2011 (CT) | 9,686 | 5,100 / 4,586 | 939 / 7,269 |
| Amlai | Shahdol | 501529 | Census 2011 (CT (Part)) | 20,677 | 10,731 / 9,946 | 2,626 / 14,613 |
| Dhanpuri | Shahdol | 802415 | Census 2011 (M) | 45,156 | 23,257 / 21,899 | 5,142 / 32,137 |
| Sabo | Shahdol | 501530 | Census 2011 (CT) | 4,366 | 2,196 / 2,170 | 584 / 2,971 |
| Burhar | Shahdol | 802414 | Census 2011 (NP) | 19,289 | 10,020 / 9,269 | 2,307 / 14,220 |
| Shahdol | Shahdol | 802413 | Census 2011 (M) | 86,681 | 44,637 / 42,044 | 9,093 / 68,429 |
| Deolond | Shahdol | 802410 | Census 2011 (NP) | 10,653 | 5,672 / 4,981 | 1,318 / 7,013 |
| Rampur Naikin | Sidhi | 802422 | Census 2011 (NP) | 11,936 | 6,083 / 5,853 | 1,821 / 7,253 |
| Churhat | Sidhi | 802423 | Census 2011 (NP) | 14,962 | 7,809 / 7,153 | 2,164 / 9,403 |
| Sidhi | Sidhi | 802424 | Census 2011 (M) | 54,331 | 28,521 / 25,810 | 7,177 / 39,281 |
| Singrauli | Singrauli | 802426 | Census 2011 (M Corp.) | 220,257 | 116,867 / 103,390 | 30,079 / 143,148 |
| Robertsganj | Sonbhadra | 801249 | Census 2011 (NPP) | 36,689 | 19,294 / 17,395 | 4,678 / 26,881 |
| Chopan | Sonbhadra | 801251 | Census 2011 (NP) | 14,302 | 7,710 / 6,592 | 1,869 / 10,576 |
| Obra | Sonbhadra | 801252 | Census 2011 (NP) | 46,574 | 24,804 / 21,770 | 5,733 / 34,264 |
| Kota | Sonbhadra | 214385 | Census 2011 (CT) | 13,409 | 7,164 / 6,245 | 1,347 / 10,588 |
| Hussainabad | Palamu | 801784 | Census 2011 (NP) | 29,241 | 15,276 / 13,965 | 4,721 / 17,651 |
| Aurangabad | Aurangabad | 801401 | Census 2011 (Nagar Parishad) | 102,244 | 53,542 / 48,702 | 14,803 / 75,223 |
| Sasaram | Rohtas | 801397 | Census 2011 (Nagar Parishad) | 147,408 | 77,599 / 69,809 | 20,232 / 102,077 |
| Dehri-on-Sone | Rohtas | 801398 | Census 2011 (Nagar Parishad) | 137,231 | 72,372 / 64,859 | 19,010 / 95,990 |
| Nasriganj | Rohtas | 801395 | Census 2011 (NP) | 23,819 | 12,434 / 11,385 | 3,893 / 14,767 |
| Daudnagar | Aurangabad | 801399 | Census 2011 (NP) | 52,364 | 27,493 / 24,871 | 9,003 / 29,273 |
| Bikram | Patna | 801377 | Census 2011 (NP) | 22,486 | 11,657 / 10,829 | 3,194 / 14,751 |
| Arrah | Bhojpur | 801385 | Census 2011 (M Corp.) | 261,430 | 138,804 / 122,626 | 36,499 / 182,540 |
| Pareo | Patna | 245486 | Census 2011 (CT) | 8,435 | 4,480 / 3,955 | 1,500 / 4,789 |
| Koilwar | Bhojpur | 801386 | Census 2011 (NP) | 17,725 | 9,382 / 8,343 | 2,899 / 10,401 |
| Bihta | Patna | 801375 | Census 2011 (NP) | 47,549 | 24,823 / 22,726 | 7,694 / 29,714 |
| Maner | Patna | 801369 | Census 2011 (NP) | 40,068 | 21,046 / 19,022 | 6,658 / 22,756 |

Notes on the table: **Amlai (CT) (Part)** code 501529 appears in BOTH the
Anuppur DCHB (pop 9,677, area 7.80) and the Shahdol DCHB (pop 20,677, area
19.90) — one town split across two districts (DCHB Anuppur Part A note:
"spread over in District Shahdol in Sohagpur Tahsil and District Anuppur in
Anuppur Tahsil"). Only the Shahdol part is counted, as the row; the Anuppur
part is the same town's other part and is NOT double-counted. **Singrauli (M
Corp.)** area 284.46 km2 is the corporation's published area, so its density
(774/km2) is low for a city — the published figure. **Robertsganj** is Census
town Sonbhadra (NPP), code 801249. **Deolond** is Census town Khand (Bansagar)
(NP), code 802410. **Dehri-on-Sone** is Census town Dehri (Nagar Parishad),
code 801398. **Dhanpuri** is Census town Dhanpuri (Nargada Hari Dafai) (M),
code 802415. **Kelhauri** is Census town Kelhauri (Chachai) (CT), code 501950.

## 5. Geocode and Census traps caught

- **Bijuri, two places:** Anuppur's Bijuri (M) is at Wikipedia (23.2707,
  82.1246), 26.26 km OUT — NOT the Nominatim "Bijuri, Jaitpur Tahsil, Shahdol"
  point (23.471, 81.930, 39.93 km). Confirmed via Wikipedia: "Bijuri is a town
  and Municipality in Anuppur district".
- **Khand (Bansagar) = Deolond:** Wikipedia "Deolond also (Khand) is a town and
  Nagar Parishad in Shahdol district… site of Bansagar Dam". The Nominatim
  "Khand, Gohparu Tahsil" point (23.6355, 81.3453, 9.45 km) is a different
  village — replaced with Wikipedia Deolond (24.11, 81.17), 1.17 km.
- **Singrauli vs Waidhan:** Census town name is Singrauli (M Corp.) pop
  220,257; Waidhan is the Nagar Palika / district HQ town within it. The
  Nominatim "Singrauli" admin point (24.243, 82.383) is a district centroid,
  not the town. The row uses the Waidhan town point (24.1260, 82.6153).
- **Bishrampur (NP, Palamu):** Wikipedia "Bishrampur, Jharkhand" (23.6771,
  85.0043) is a Ranchi-district CT, NOT Palamu's Bishrampur — corrected via
  Nominatim bounded Palamu to (24.2432, 83.9140), 32.26 km OUT.
- **Deohra point is weak:** the only point found is OSM way 279875498
  "Deohara Road" (23.1485, 81.5937), a road way, not a town centre. It is
  consistent with DCHB Part A Statement-II (Deohra's nearest station is Amlai,
  3 km; the point is 3.4 km from Amlai), but it is the weakest coordinate in
  the file — re-verify if the map needs certainty.
- **Maner point is Nominatim-only:** no Wikipedia coordinate exists for Maner;
  the point (25.6596, 84.9105) is the Nominatim admin/town point, not
  independently verified. Daudnagar uses Wikipedia (25.03, 84.40), not the
  Nominatim admin point; Koilwar uses Wikipedia (25.578, 84.794), not the
  Nominatim admin point (3.68 km, also IN); Hussainabad's Nominatim town point
  (24.531, 84.000, 4.45 km) is closer than Wikipedia (6.02 km) — both IN.
- **Renukoot ITS rows are not separate towns:** Hindalco Industries Ltd.
  (Renukoot) (ITS) pop 41,792 and Kanaudia Chamical & Industries Ltd.
  (Renukoot) (ITS) pop 3,631 are industrial township areas at the same
  Renukoot point (29.40 km) as Renukoot (NP + OG) pop 20,076 — never count
  them as separate towns. Spelling "Chamical" is the DCHB's.
- **censusindia2011.com copy errors:** its "Pasan" page gives pop 9,677 (that
  is Amlai's Anuppur part) and its "Pareo" page gives pop 47,549 (that is
  Bihta) — do NOT use that site for these towns. Its "Barua Sagar" page does
  the same trick on the Betwa (see Betwa NOTES §5). The DCHB figures in §4
  are the authority.
- **Beohari tehsil vs the Son:** Bansagar Dam is in Beohari tehsil, but the
  dam is at Deolond and Beohari town (20.39 km, on the Banas River) is NOT on
  the Son — do not conflate them.
- **Amarkantak:** the Son's source town, but the mapped centreline starts
  ~35 km downstream-east of it, so it measures 32.55 km and is excluded.
- **Source failures:** Overpass returned 406 / 502 / timeouts repeatedly
  (including for the `is_in` tehsil query for Pasan, which failed on all three
  instances); the centreline was therefore built from OSM relation + way
  fetches directly. `census2011.co.in` town pages do not state the subdistrict
  (tehsil) — the DCHB Part B Administrative Setup table was used instead.

## 6. MLA verification trail and AC-mapping reasoning

All 14 constituencies' winners were verified individually in the MyNeta
winners lists (MP 2023 / UP 2022 / JH 2024 / Bihar 2025), each in ≥2 of the
three sorts (candidate / default / party). Town-to-AC mapping was established
as follows:

| Town | District | Code | Basis | MLA | Mapping evidence |
|---|---|---|---|---|---|
| Pasan | Anuppur | 802418 | Census 2011 (M) | Bisahu Lal Singh (BJP), 2023 | Delimitation: ECI Delimitation Order 2008 Table-A (MP), 87-Anuppur (ST) = Anuppur Tehsil + 9 Patwari Circles of Jaithari RI + Jaithari (NP). DCHB Anuppur Part B Administrative Setup table lists Pasan (M) under Anuppur tehsil (NOT Kotma tehsil - the post-office 'Kotma Taluka' is the postal taluka, not the revenue tehsil). |
| Jaithari | Anuppur | 802420 | Census 2011 (NP) | Bisahu Lal Singh (BJP), 2023 | Delimitation: 87-Anuppur (ST) names Jaithari (NP) in its extent. The Jaithari RI patwari circles split between Anuppur AC (9 circles) and Pushprajgarh AC (10 circles), but the TOWN itself is named under Anuppur AC. |
| Bangawan | Anuppur | 501952 | Census 2011 (CT) | Bisahu Lal Singh (BJP), 2023 | DCHB Anuppur Part B Administrative Setup table lists Bangawan (CT) under Anuppur tehsil -> 87-Anuppur (ST). Corroborated by onefivenine (Bangawan -> Anuppur AC). |
| Anuppur | Anuppur | 802419 | Census 2011 (M) | Bisahu Lal Singh (BJP), 2023 | Anuppur (ST) AC; town is the AC headquarters and district HQ (Anuppur tehsil). |
| Deori | Anuppur | 501953 | Census 2011 (CT) | Bisahu Lal Singh (BJP), 2023 | DCHB Anuppur Part B Administrative Setup table lists Deori (CT) under Anuppur tehsil -> 87-Anuppur (ST). Corroborated by onefivenine (Deori -> Anuppur AC). |
| Kelhauri | Anuppur | 501950 | Census 2011 (CT) | Bisahu Lal Singh (BJP), 2023 | DCHB Anuppur Part B Administrative Setup table lists Kelhauri (Chachai) (CT) under Anuppur tehsil -> 87-Anuppur (ST). |
| Deohra | Anuppur | 501954 | Census 2011 (CT) | Bisahu Lal Singh (BJP), 2023 | DCHB Anuppur Part B Administrative Setup table lists Deohra (CT) under Anuppur tehsil -> 87-Anuppur (ST). Point is the weakest in the file (OSM road way, not a town centre); DCHB Part A Statement-II puts Deohra 3 km from Amlai station, consistent with the point (3.4 km from Amlai). |
| Amlai | Shahdol | 501529 | Census 2011 (CT (Part)) | Jai Singh Maravi (BJP), 2023 | DCHB Anuppur Part A note: 'Amlai (CT) is spread over in District Shahdol in Sohagpur Tahsil and District Anuppur in Anuppur Tahsil.' The SHAHDOL part (pop 20,677, area 19.90) is used here; the Anuppur part (pop 9,677, area 7.80) is the same town's other part and is NOT double-counted. Delimitation: 85-Jaitpur (ST) = Jaitpur Tehsil + Burhar RI Circle of Sohagpur Tehsil + Burhar (NP) + Dhanpuri (M); Amlai is in the Burhar RI Circle area. Corroborated by onefivenine (Amlai village, Burhar tehsil -> Jaitpur AC). |
| Dhanpuri | Shahdol | 802415 | Census 2011 (M) | Jai Singh Maravi (BJP), 2023 | Delimitation: 85-Jaitpur (ST) names Dhanpuri Nargada Hari Dafai (M) in its extent. |
| Sabo | Shahdol | 501530 | Census 2011 (CT) | Jai Singh Maravi (BJP), 2023 | Sabo CT is in the Burhar RI Circle area (Sohagpur tehsil) -> 85-Jaitpur (ST). Corroborated by onefivenine (Sabo village, Burhar tehsil -> Jaitpur AC). |
| Burhar | Shahdol | 802414 | Census 2011 (NP) | Jai Singh Maravi (BJP), 2023 | Delimitation: 85-Jaitpur (ST) names Burhar (NP) in its extent. |
| Shahdol | Shahdol | 802413 | Census 2011 (M) | Manisha Singh (BJP), 2023 | FLAGGED basin town: district HQ, 13.17 km from the main stem - FAILS the 10 km corridor test, included only as the district HQ the drains/STP/WQ layers need, flagged, not as a river town. Delimitation: 84-Jaisinghnagar (ST) = Sohagpur No.1/No.2 + Gohparu RI of Sohagpur Tehsil + Shahdol (M) + part Jaisinghnagar RI + Jaisinghnagar (NP). There is NO Shahdol AC; Shahdol town -> Jaisinghnagar AC. Corroborated by onefivenine. |
| Deolond | Shahdol | 802410 | Census 2011 (NP) | Sharad Juglal Kol (BJP), 2023 | Census town Khand (Bansagar) (NP) IS Deolond town (Wikipedia: 'Deolond also (Khand) is a town and Nagar Parishad in Shahdol district, site of Bansagar Dam'). Deolond is in Beohari tehsil -> 83-Beohari (ST) = Beohari Tehsil + Amdih RI of Jaisinghnagar Tehsil + part Jaisinghnagar RI. Do NOT use the Nominatim 'Khand, Gohparu Tahsil' point (23.6355, 81.3453) - a different village. |
| Rampur Naikin | Sidhi | 802422 | Census 2011 (NP) | Ajay Arjun Singh (INC), 2023 | Delimitation: 76-Churhat = Rampur Naikin Tehsil + Churhat Tehsil. |
| Churhat | Sidhi | 802423 | Census 2011 (NP) | Ajay Arjun Singh (INC), 2023 | Churhat AC; town is the AC headquarters (Churhat tehsil). |
| Sidhi | Sidhi | 802424 | Census 2011 (M) | Riti Pathak (BJP), 2023 | Sidhi AC; town is the AC headquarters (Gopadbanas tehsil per Delimitation 77-Sidhi = Gopadbanas Tehsil + part Sihawal Tehsil). |
| Singrauli | Singrauli | 802426 | Census 2011 (M Corp.) | Ram Niwas Shah (BJP), 2023 | FLAGGED basin town: district HQ and the basin's main industrial/power hub, 44.32 km from the main stem - FAILS the 10 km corridor test, included only as a flagged basin town (Mahanadi Raipur precedent, 35.5 km). Census town Singrauli (M Corp.) pop 220,257; point is Waidhan, the district HQ town centre within the corporation (the Nominatim 'Singrauli' admin point is a district centroid, not the town). Delimitation: 80-Singrauli = Waidhan RI of Singrauli Tehsil + part Mada RI + Singrauli (M Corp.). DCHB area 284.46 km2 is the corporation's published area, so density (774/km2) is low for a city - the published figure, not an error. |
| Robertsganj | Sonbhadra | 801249 | Census 2011 (NPP) | Bhupesh Chaubey (BJP), 2022 | FLAGGED basin town: district HQ, 16.61 km from the main stem - FAILS the 10 km corridor test, included only as the district HQ the drains/STP/WQ layers need, flagged, not as a river town. Census town is Sonbhadra (NPP), code 801249 - Robertsganj is the district HQ name and the municipal body is Sonbhadra. Delimitation: UP Table-A, Robertsganj AC = KCs 3-Vijaigarh, 4-Nagawan, 5-Kon + PCs of 2-Robertsganj KC + Robertsganj MB + Churk Ghurma NP of Robertsganj Tehsil. |
| Chopan | Sonbhadra | 801251 | Census 2011 (NP) | Sanjeev Kumar (BJP), 2022 | Delimitation: UP Table-A, Obra (ST) AC = KC 6-Agori, Chopan NP & Obra NP of Robertsganj Tehsil + PCs of 1-Pipri KC + Renukoot NP & Pipri NP of Duddhi Tehsil. Corroborated by onefivenine (Chopan, Chopan block -> Obra AC). |
| Obra | Sonbhadra | 801252 | Census 2011 (NP) | Sanjeev Kumar (BJP), 2022 | Delimitation: UP Table-A, Obra (ST) AC names Obra NP in its extent. NOT the Obra block HQ in Aurangabad, Bihar (a different town, Obra (CT), 13.94 km from the Son, excluded). |
| Kota | Sonbhadra | 214385 | Census 2011 (CT) | Bhupesh Chaubey (BJP), 2022 | onefivenine (Kota village, Chopan block -> Robertsganj AC). NOT the 'Kota' Patwari Circle of 1-Pipri KC (Duddhi tehsil) in the Duddhi AC extent - a different, southern Kota village. Kota CT is in Robertsganj tehsil. |
| Hussainabad | Palamu | 801784 | Census 2011 (NP) | Sanjay Kumar Singh Yadav (RJD), 2024 | Hussainabad AC; town is the AC headquarters. Corroborated by onefivenine (Hussainabad -> Hussainabad AC; its MLA field is stale - Kamlesh Kumar Singh is the pre-2024 winner; 2024 winner Sanjay Kumar Singh Yadav, RJD, verified in all 3 MyNeta sorts). |
| Aurangabad | Aurangabad | 801401 | Census 2011 (Nagar Parishad) | Trivikram Narayan Singh (BJP), 2025 | FLAGGED basin town: district HQ, 26.22 km from the main stem - FAILS the 10 km corridor test, included only as the district HQ, flagged, not as a river town. Delimitation: Bihar Table-A, 223-Aurangabad = CD Block Aurangabad including Nagar Panchayat Aurangabad & Jamhore (NA) + GPs of Deo CD Block. |
| Sasaram | Rohtas | 801397 | Census 2011 (Nagar Parishad) | Snehlata (Rashtriya Lok Morcha), 2025 | FLAGGED basin town: district HQ, 15.56 km from the main stem - FAILS the 10 km corridor test, included only as the district HQ, flagged, not as a river town. Delimitation: Bihar Table-A, Sasaram AC = CD Blocks Sasaram & Tilouthu. |
| Dehri-on-Sone | Rohtas | 801398 | Census 2011 (Nagar Parishad) | Rajeev Ranjan Singh (Lok Janshakti Party (Ram Vilas)), 2025 | Dehri AC; town is the AC headquarters. Delimitation: Bihar Table-A, 212-Dehri = CD Block Akorhi Gola & CD Block Dehri including Nagar Parishad Dehri Dalmia Nagar. Dalmianagar is part of the Dehri urban area but is NOT a separate Census town - it has no row (see NOTES §5). |
| Nasriganj | Rohtas | 801395 | Census 2011 (NP) | Nagendra Chandravanshi (JD(U)), 2025 | Delimitation: Bihar Table-A, 211-Nokha = CD Blocks Nasriganj, Rajpur & Nokha. Corroborated by onefivenine (Nasriganj -> Nokha AC). |
| Daudnagar | Aurangabad | 801399 | Census 2011 (NP) | Prakash Chandra (Lok Janshakti Party (Ram Vilas)), 2025 | Delimitation: Bihar Table-A, 220-Obra = CD Blocks Obra & Daudnagar. Corroborated by onefivenine (Daudnagar -> Obra AC). |
| Bikram | Patna | 801377 | Census 2011 (NP) | Siddharth Saurav (BJP), 2025 | Delimitation: Bihar Table-A, Bikram AC = CD Blocks Naubatpur & Bikram + GPs of Bihta CD Block (Koudiya, Bindaul, Kunjwa, Machchhalpur Lai, Yamunapur & Taranagar). Corroborated by onefivenine (Bikram -> Bikram AC). |
| Arrah | Bhojpur | 801385 | Census 2011 (M Corp.) | Sanjay Singh (Tiger) (BJP), 2025 | FLAGGED basin town: district HQ (Bhojpur), 11.16 km from the main stem - FAILS the 10 km corridor test, included only as the district HQ, flagged, not as a river town. Delimitation: Bihar Table-A, Arrah AC = GPs of Arrah CD Block including Arrah (M). |
| Pareo | Patna | 245486 | Census 2011 (CT) | Bhai Birendra (RJD), 2025 | Pareo CT (code 245486) is in Parev Gram Panchayat (mapsofindia village page: 'Gram Panchayat Parev'). Delimitation: Bihar Table-A, Maner AC = CD Block Maner + GPs of Bihta CD Block including Parev. Corroborated by onefivenine (Parev village, Bihta block -> Maner AC) and iCBSE/LGD (Pareo (Ct) -> Maner AC). Weakest Bihar mapping - see NOTES §6. |
| Koilwar | Bhojpur | 801386 | Census 2011 (NP) | Radha Charan Sah (JD(U)), 2025 | There is NO Koilwar AC. Delimitation: Bihar Table-A, 192-Sandesh = CD Blocks Sandesh & Udwant Nagar + GPs of Koilwar CD Block including Koilwar (Nagar Panchayat). Corroborated by onefivenine (Koilwar -> Sandesh AC). MyNeta has no Koilwar AC in any sort - consistent. |
| Bihta | Patna | 801375 | Census 2011 (NP) | Bhai Birendra (RJD), 2025 | There is NO Bihta AC. Delimitation: Bihar Table-A, Maner AC = CD Block Maner + GPs of Bihta CD Block including Bihta. Corroborated by onefivenine (Bihta -> Maner AC). MyNeta has no Bihta AC in any sort - consistent. |
| Maner | Patna | 801369 | Census 2011 (NP) | Bhai Birendra (RJD), 2025 | Maner AC; town is the AC headquarters. Delimitation: Bihar Table-A, Maner AC = CD Block Maner + GPs of Bihta CD Block. Corroborated by onefivenine (Maner -> Maner AC; its Digha-AC result was wrong). At the Son-Ganga confluence (mouth). |

- **There is NO Koilwar AC and NO Bihta AC.** MyNeta Bihar 2025 has 241/243
  seats — Koilwar and Bihta are the two missing seats, because neither
  constituency exists under the 2008 delimitation. Koilwar (NP) is in Sandesh
  AC and Bihta (NP) is in Maner AC (Delimitation Order, Bihar Table-A, quoted
  in the rows above). The JagranJosh Bihar 2025 table (243 rows claimed) also
  omits Koilwar and Bihta — consistent, not an error in either source.
- **MyNeta parser caveats (not Son seats):** PIPRA appears twice in the Bihar
  2025 files with different winners — candidate sort says Shyam Babu Prasad
  Yadav (BJP), default + party sorts say Rambilash Kamat (JD(U)). The parser
  dropped PIPRA rather than pick a winner; it is not a Son constituency, but
  the conflict is recorded here. Jharkhand 2024 has 80/81 seats in MyNeta;
  Daltonganj appears only in the candidate sort (`verified: False`) — and
  Daltonganj is excluded anyway (§3).
- **Shahdol town -> Jaisinghnagar (ST), NOT a Shahdol AC.** There is no Shahdol
  assembly constituency: Delimitation 84-Jaisinghnagar (ST) explicitly includes
  Shahdol (M). Similarly **Raisen AC does not exist** on the Betwa (see Betwa
  NOTES §6) — the same pattern.
- **Jaithari town vs Jaithari villages:** Jaithari (NP) is named under
  87-Anuppur (ST), but the Jaithari RI patwari circles split between Anuppur
  AC (9 circles: Mauhari, Kyontaar, Leharpur, Kukur-Goda, Cholna, Jariyari,
  Padariya, Dhangawan, Jaithari) and Pushprajgarh AC (10 circles: Jhaitaal,
  Gaurella, Thodipani, ChorBhathi, Lapta, Munda, Khairi, Semarwar, Pondi,
  Venkat Nagar). The TOWN is Anuppur AC; surrounding Jaithari-tehsil villages
  may be Pushprajgarh AC. onefivenine's Jaithari-village pages say Pushprajgarh
  — that is the villages, not the town.
- **Pasan -> Anuppur (ST), NOT Kotma.** The post-office sites say "Kotma
  Taluka" (postal taluka), and mapsofindia says "Marwahi" (wrong). The DCHB
  Anuppur Part B Administrative Setup table lists Pasan (M) under Anuppur
  tehsil, as do Nominatim ("Anuppur Tehsil") and the census2011.co.in-derived
  Jatland list of Anuppur-tehsil towns (Pasan, Bangawan, Anuppur, Deohra,
  Amlai, Dumar Kachhar, Dola, Kelhauri, Deori, Badra). Kotma tehsil holds only
  Kotma (M) and Bijuri (M).
- **Pareo -> Maner is the weakest Bihar mapping.** It rests on the Pareo CT
  being in Parev Gram Panchayat (mapsofindia village page) + the Delimitation
  Order listing "Parev" GP under Maner AC + onefivenine (Parev village ->
  Maner AC) + iCBSE/LGD (Pareo (Ct) -> Maner AC). Four sources agree, but the
  Delimitation link is a name match (Pareo = Parev, a transliteration variant).
- **onefivenine wrong results (do NOT use):** Robertsganj page returned
  Ghorawal AC (Robertsganj town is Robertsganj AC per the Delimitation Order
  and MyNeta); Maner page returned Digha AC (Maner town is Maner AC per the
  Delimitation Order and MyNeta). onefivenine's MLA field is stale everywhere
  (e.g. Hussainabad still shows Kamlesh Kumar Singh, the pre-2024 winner).
- **Party names are the MyNeta values:** BJP, INC, JD(U), RJD,
  CPI(ML)(L) (not used in this file), Lok Janshakti Party (Ram Vilas),
  Rashtriya Lok Morcha, Hindustani Awam Morcha (Secular) (not used in this
  file). MyNeta's "Sanjay Singh (Tiger)" and "Arun Singh (Vill-Ajnap Tola)"
  name forms are used as printed.

## 7. District livelihoods (Census 2011, main+marginal workers)

| District | Urban % | Cultivators | Agr. labourers | Household industry | Other workers |
|---|---|---|---|---|---|
| Anuppur | 27.39 | 33.32 | 37.63 | 2.04 | 27.01 |
| Shahdol | 20.60 | 19.43 | 52.53 | 2.91 | 25.14 |
| Sidhi | 8.26 | 22.23 | 56.75 | 3.39 | 17.64 |
| Singrauli | 19.25 | 29.58 | 45.75 | 1.77 | 22.90 |
| Sonbhadra | 16.88 | 19.31 | 50.83 | 4.03 | 25.84 |
| Palamu | 11.65 | 18.73 | 53.42 | 2.79 | 25.06 |
| Aurangabad | 9.32 | 21.31 | 50.86 | 4.85 | 22.98 |
| Rohtas | 14.45 | 23.58 | 43.85 | 5.25 | 27.33 |
| Bhojpur | 14.29 | 23.21 | 44.36 | 5.83 | 26.59 |
| Patna | 43.07 | 14.41 | 34.98 | 4.54 | 46.08 |

Shares are the District PCA 4-category splits; the 1-decimal JSON values in
`livelihoods` round from these and may sum to 99.9–100.1. Patna is the only
district where "other workers" (46.08%) is the largest share — the urban
district (43.07% urban). All other nine districts are farming-dominated,
with agricultural labourers the largest share in every one of them; the
closest split in the file is Anuppur (labourers 37.63% vs cultivators
33.32%).

## 8. Gaps and open items

- **11 ungeocoded towns (§3a):** no town point found in Wikipedia, Nominatim,
  Wikidata or Overpass, so their corridor status is unverified and they are
  excluded. The two that matter most are **Parasi (CT)** (Sonbhadra, pop
  23,966 — in the Obra AC extent, "PC 5-Parasi of 1-Pipri KC", so likely near
  Chopan/Obra and possibly IN the corridor) and **Villimar Kundi (CT)**
  (Sonbhadra, pop 21,082). **Saraiya (CT)** (Rohtas, Tilouthu block, pop
  8,260) may also be near the river (Tilouthu village is ~11 km). A targeted
  geocode (DCHB Part A maps, or a local gazetteer) could add one or more of
  these as rows.
- **Weakest coordinates:** Deohra (OSM road way, §5) and Maner (Nominatim-only,
  §5). Re-verify both against a second source if the map needs certainty.
  Colony (CT) / Pataliputra Housing Colony (excluded, §3) also needs a proper
  town-centre point.
- **Weakest AC mapping:** Pareo -> Maner (§6). Re-verify against the CEO Bihar
  voter list if the map needs certainty.
- **Singrauli at 44.32 km** is the furthest flagged inclusion in the project so
  far. If the coordinator wants a stricter flagged cap (e.g. Raipur's 35.5 km),
  drop the Singrauli row — the file still has 32 towns.
- **Centreline is the TOWNS worker's provisional line** (OSM relation 12559166
  + 5 upstream ways). Distances must be re-measured against the river worker's
  line when it lands; borderline rows (Pasan 8.91 km, Jaithari 8.20 km, Arrah
  11.16 km flagged, Nabinagar 10.93 km excluded, Badra 10.96 km excluded) are
  the ones most sensitive to a line change.
- **No STP/drain/WQ cross-check yet:** this layer covers main-stem towns. The
  other workers' town lists should be checked against this file when they
  land — in particular, any drain/STP/WQ town named Japla, Son Nagar, Barun or
  Dalmianagar (§3b) is not a Census town and has no people.csv row.
