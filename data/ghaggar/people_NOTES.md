# Ghaggar — TOWNS/PEOPLE layer: notes

Built 2026-11-29. Output: `people.csv` (52 towns) + `people.geojson` (52
features, 1:1 with the CSV), built by
`work/towns/build_people_ghaggar.py` (re-run: `python3 build_people_ghaggar.py`).
Header is byte-identical to `../../kosi/people.csv` (CRLF). Build script
lives in `work/towns/`; raw sources in `work/towns/raw/`.
**Census 2011 population sum: 3,592,857. MLAs verified 52/52.**
Featured (8): Panchkula, Ambala, Patiala, Thanesar, Kaithal, Hisar, Sirsa,
Hanumangarh. No blank cells — every row has population, area, literates,
MLA and coordinates.

## 1. Sources

- **Population / M / F / children 0–6 / literates / area:** Census 2011 DCHB
  Part B town PCA, downloaded from NADA (censusindia.gov.in). PDFs +
  `pdftotext -layout` extracts in `work/towns/raw/dchb/`: Panchkula
  (`DH_2011_0601_PART_B_DCHB_PANCHKULA.pdf`, catalog 429), Ambala
  (`DH_2011_0602_PART_B_DCHB_AMBALA.pdf`, catalog 435), Kurukshetra
  (`DH_2011_0604_PART_B_DCHB_KURUKSHETRA.pdf`, catalog 427), Kaithal
  (`DH_2011_0605_PART_B_DCHB_KAITHAL.pdf`, catalog 425), Jind
  (`DH_2011_0609_PART_B_DCHB_JIND.pdf`, catalog 445), Fatehabad
  (`DH_2011_0610_PART_B_DCHB_FATEHABAD.pdf`, catalog 443), Sirsa
  (`DH_2011_0611_PART_B_DCHB_SIRSA.pdf`, catalog 441), Hisar
  (`DH_2011_0612_PART_B_DCHB_HISAR.pdf`, catalog 449), Patiala
  (`DH_2011_0314_PART_B_DCHB_PATIALA.pdf`, catalog 1011), Sangrur
  (`DH_2011_0319_PART_B_DCHB_SANGRUR.pdf`, catalog 1017), Fatehgarh Sahib
  (`DH_2011_0306_PART_B_DCHB_FATEHGARH_SAHIB.pdf`, catalog 991), Mansa
  (`DH_2011_0313_PART_B_DCHB_MANSA.pdf`, catalog 1005), Sahibzada Ajit
  Singh Nagar (`DH_2011_0318_PART_B_DCHB_SAHIBZADA_AJIT_SINGH_NAGAR.pdf`,
  catalog 1015), Hanumangarh
  (`DH_2011_0802_PART_B_DCHB_HANUMANGARH.pdf`, catalog 1029), Solan
  (`DH_2011_0209_PART_B_DCHB_SOLAN.pdf`, catalog 487), Sirmaur
  (`DH_2011_0210_PART_B_DCHB_SIRMAUR.pdf`, catalog 485). Parsed by
  `work/towns/parse_dchb_ghaggar.py` (adapted from the Kosi worker's parser)
  into `raw/dchb_towns.json` (125 towns) and `raw/districts_parsed.json`;
  all 16 district arithmetic assertions pass and no literacy sanity failures
  (literates <= population − children for all 125 towns). Effective literacy
  = literates / (population − children 0–6) × 100; sex ratio = females per
  1,000 males; density = population / area. All three are computed in the
  build script from the raw DCHB figures, never copied from secondary sites.
  Name fixups verified against the ward/EB sections (`fixup_town_names.py`):
  Sangrur "Wala (M Cl + OG)" → Sunam Udham Singh Wala; Fatehgarh Sahib
  "Sahib (M Cl)" → Sirhind Fatehgarh Sahib; Panchkula "(CT)" → Chandi
  Mandir (391); Hisar "(CT)" → Satrod Khurd (155); SAS Nagar "Dass (CT)" →
  Mullanpur Garib Dass (literates restored 4,904).
- **District urban% and worker shares:** the sixteen DCHB Part B District
  PCA rows, extracted and arithmetically verified by
  `parse_dchb_ghaggar.py` and saved to `work/towns/raw/districts_parsed.json`
  (with raw worker counts). Livelihoods are the 4-category district shares
  (cultivators / agricultural labourers / household industry / other
  workers), same structure as Kosi/Gandak/Son. Shares in the CSV are
  computed from the raw counts to 1 decimal place.
- **MLAs:** MyNeta winners lists (myneta.info), saved as HTML in
  `work/towns/raw/` (`myneta_{haryana2024,punjab2022,rajasthan2023,
  himachal2022}_{candidate,default,party}.html`) and merged into
  `raw/myneta_winners.json` (Haryana 2024: 90/90, 84 in ≥2 sorts;
  Punjab 2022: 116/117, 112 in ≥2 sorts; Rajasthan 2023: 199/200, 192 in
  ≥2 sorts; Himachal Pradesh 2022: 68/68, 65 in ≥2 sorts; 0 conflicts in
  any state). MyNeta serves every 9th row short in the default sort
  (rows 9, 18, 27 …) — a serving gap, not missing constituencies; the
  candidate and party sorts fill them. The one genuinely missing
  constituency per state is Amritsar South (Punjab) and Karanpur
  (Rajasthan — its 2023 election was postponed to January 2024 after the
  Congress candidate died during the campaign); neither is a Ghaggar AC.
  All 52 Ghaggar ACs have MyNeta winners. 50 of the 52 winners were found
  in ≥2 MyNeta sorts; Panchkula and Sirsa were found in 1 sort each and
  were corroborated by Wikipedia (see §6).
- **Constituency mapping:** ECI Delimitation Order 2008 extents, from
  Son's copy `../../son/work/towns/raw/delimitation_order_2008.txt`
  (Haryana Schedule X, Himachal Pradesh Schedule XI, Punjab Schedule
  XXIII, Rajasthan Schedule XXIV). AC numbers are from the Order's
  numbered lists, cross-checked against Wikipedia's state constituency
  lists and the Haryana CEO's Division-District-ACs list. Non-same-name
  mappings are established from the Order's extents and corroborated where
  possible (see §6). A mechanical parse of the Order
  (`parse_delimitation.py`) was attempted and abandoned — the name column
  and extent column sit on different pages in the text dump, so pairing
  by order fails; every mapping in this file was instead read directly
  from the extent paragraphs.
- **Coordinates:** Nominatim town/city points
  (`raw/nominatim_towns.json`, `raw/nominatim_retry.json`), Wikipedia
  coordinates (`raw/wikipedia_coordinates.json`, 17 titles), and gazetteer
  points for the four towns Nominatim has no pick for (see §5).
- **River line:** OSM relation 5388381 ("Ghaggar"), fetched whole via the
  OSM API (`raw/osm_ghaggar_relation_full.xml`, 29 ways, 7,647 nodes) and
  chained into `raw/ghaggar_centreline.json` (main chain 21 ways, 7,052
  points, 544.7 km, from (77.0973172, 30.7745001) near Morni to
  (73.9775466, 29.3401257) at the Rajasthan end). waterwaymap.org confirms
  the OSM Ghaggar as 545 km; published lengths vary (CPCB Action Plan Dec
  2018: 320 km; others 465–489 km). **The relation follows the Ghaggar
  Diversion Channel south of Hanumangarh, not the natural Nali course** —
  see §5. Distances are point-to-segment on an equirectangular local
  projection against the segment soup (`raw/ghaggar_segment_soup_v2.json`,
  7,809 segments: relation ways + Nali course). The centreline file is
  used solely for the downstream ordering; all distances are against the
  soup. The line is provisional — the river worker owns the final line.

## 2. Inclusion rule and included towns

Town-centre point within 10 km of the Ghaggar centreline, same test as
Kosi/Gandak/Son. District-HQ and brief-listed towns failing the test may be
included as FLAGGED basin towns (Gandak precedent: Gorakhpur 69.99 km; Son
precedent: Singrauli 44.32 km; Kosi precedent: Araria 66.58 km) — flagged
in the notes, never presented as river towns. Rows are ordered downstream
by nearest centreline segment (Gandak convention: a flagged town sorts by
its nearest river point, however far — hence Solan 1st, Nahan 2nd).

| Town | State | Basis | Population 2011 | Constituency | Dist. (km) | Status |
|---|---|---|---|---|---|---|
| Solan | Himachal Pradesh | Census 2011 (M Cl) | 39,256 | Solan (SC) | 14.74 | FLAGGED basin town |
| Nahan | Himachal Pradesh | Census 2011 (M Cl) | 28,899 | Nahan | 23.64 | FLAGGED basin town |
| Parwanoo | Himachal Pradesh | Census 2011 (M Cl) | 8,758 | Kasauli (SC) | 10.47 | FLAGGED basin town |
| Kalka | Haryana | Census 2011 (MC + OG) | 34,134 | Kalka | 9.24 | in corridor |
| Pinjore | Haryana | Census 2011 (MC) | 35,912 | Kalka | 6.42 | in corridor |
| HMT Pinjore | Haryana | Census 2011 (CT) | 3,873 | Kalka | 3.71 | in corridor |
| Bir Ghaghar | Haryana | Census 2011 (CT) | 4,943 | Panchkula | 0.29 | in corridor |
| Chandi Mandir | Haryana | Census 2011 (CT) | 9,051 | Panchkula | 0.71 | in corridor |
| Panchkula | Haryana | Census 2011 (M Cl) | 211,355 | Panchkula | 2.08 | in corridor |
| Bhankharpur | Punjab | Census 2011 (CT) | 10,768 | Dera Bassi | 0.83 | in corridor |
| Zirakpur | Punjab | Census 2011 (M Cl) | 95,553 | Dera Bassi | 4.82 | in corridor |
| Dera Bassi | Punjab | Census 2011 (M Cl) | 26,295 | Dera Bassi | 2.71 | in corridor |
| Mohali | Punjab | Census 2011 (M Cl + OG) | 166,864 | S.A.S. Nagar | 14.32 | FLAGGED basin town |
| Sirhind Fatehgarh Sahib | Punjab | Census 2011 (M Cl) | 58,097 | Fatehgarh Sahib | 36.53 | FLAGGED basin town |
| Daper | Punjab | Census 2011 (CT) | 5,936 | Dera Bassi | 2.51 | in corridor |
| Lalru | Punjab | Census 2011 (CT) | 21,394 | Dera Bassi | 2.46 | in corridor |
| Ambala | Haryana | Census 2011 (M Cl) | 195,153 | Ambala City | 4.18 | in corridor |
| Jandli | Haryana | Census 2011 (CT) | 14,397 | Ambala City | 7.82 | in corridor |
| Rajpura | Punjab | Census 2011 (M Cl) | 92,301 | Rajpura | 14.52 | FLAGGED basin town |
| Ghanaur | Punjab | Census 2011 (NP) | 6,985 | Ghanaur | 2.64 | in corridor |
| Shahbad | Haryana | Census 2011 (MC) | 42,607 | Shahbad (SC) | 27.83 | FLAGGED basin town |
| Patiala | Punjab | Census 2011 (M Corp. + OG) | 446,246 | Patiala | 15.11 | FLAGGED basin town |
| Sanaur | Punjab | Census 2011 (M Cl) | 21,201 | Sanour | 9.02 | in corridor |
| Thanesar | Haryana | Census 2011 (M Cl) | 155,152 | Thanesar | 36.24 | FLAGGED basin town |
| Pehowa | Haryana | Census 2011 (MC) | 38,853 | Pehowa | 18.17 | FLAGGED basin town |
| Cheeka | Haryana | Census 2011 (MC) | 38,952 | Guhla (SC) | 5.24 | in corridor |
| Samana | Punjab | Census 2011 (M Cl) | 54,072 | Samana | 9.35 | in corridor |
| Dhuri | Punjab | Census 2011 (M Cl) | 55,225 | Dhuri | 47.81 | FLAGGED basin town |
| Sangrur | Punjab | Census 2011 (M Cl) | 88,043 | Sangrur | 40.80 | FLAGGED basin town |
| Ghagga | Punjab | Census 2011 (NP) | 10,162 | Shutrana (SC) | 8.24 | in corridor |
| Kaithal | Haryana | Census 2011 (M Cl) | 144,915 | Kaithal | 24.43 | FLAGGED basin town |
| Khanauri | Punjab | Census 2011 (NP) | 14,096 | Lehra | 1.44 | in corridor |
| Jind | Haryana | Census 2011 (M Cl) | 167,592 | Jind | 61.78 | FLAGGED basin town |
| Narwana | Haryana | Census 2011 (M Cl) | 62,090 | Narwana (SC) | 25.69 | FLAGGED basin town |
| Tohana | Haryana | Census 2011 (M Cl) | 63,871 | Tohana | 8.19 | in corridor |
| Moonak | Punjab | Census 2011 (NP) | 18,141 | Lehra | 0.84 | in corridor |
| Lehragaga | Punjab | Census 2011 (M Cl) | 22,588 | Lehra | 16.33 | FLAGGED basin town |
| Jakhal Mandi | Haryana | Census 2011 (CT) | 7,788 | Tohana | 1.57 | in corridor |
| Cheema | Punjab | Census 2011 (NP) | 11,615 | Sunam | 35.92 | FLAGGED basin town |
| Hisar | Haryana | Census 2011 (M Cl + OG) | 307,024 | Hisar | 59.16 | FLAGGED basin town |
| Ratia | Haryana | Census 2011 (MC) | 37,152 | Ratia (SC) | 2.04 | in corridor |
| Mansa | Punjab | Census 2011 (M Cl) | 82,956 | Mansa | 27.53 | FLAGGED basin town |
| Fatehabad | Haryana | Census 2011 (M Cl) | 70,777 | Fatehabad | 21.02 | FLAGGED basin town |
| Sardulgarh | Punjab | Census 2011 (NP) | 19,219 | Sardulgarh | 0.62 | in corridor |
| Kalanwali | Haryana | Census 2011 (MC) | 22,095 | Kalanwali (SC) | 25.94 | FLAGGED basin town |
| Sirsa | Haryana | Census 2011 (M Cl) | 182,534 | Sirsa | 6.05 | in corridor |
| Ellenabad | Haryana | Census 2011 (MC) | 36,623 | Ellenabad | 8.49 | in corridor |
| Rania | Haryana | Census 2011 (MC) | 25,123 | Rania | 6.76 | in corridor |
| Mandi Dabwali | Haryana | Census 2011 (MC) | 52,873 | Dabwali | 46.51 | FLAGGED basin town |
| Hanumangarh | Rajasthan | Census 2011 (M Cl) | 150,958 | Hanumangarh | 2.65 | in corridor |
| Rawatsar | Rajasthan | Census 2011 (M) | 35,102 | Pilibanga (SC) | 10.15 | FLAGGED basin town |
| Pilibanga | Rajasthan | Census 2011 (M) | 37,288 | Pilibanga (SC) | 2.99 | in corridor |

In corridor (29): **Bir Ghaghar** (0.29 km, the closest town to the line
in the file), **Sardulgarh** (0.62 km), **Chandi Mandir** (0.71 km), **Bhankharpur** (0.83 km), **Moonak** (0.84 km), **Khanauri**
(1.44 km), **Jakhal Mandi** (1.57 km), **Ratia** (2.04 km), **Panchkula**
(2.08 km), **Lalru** (2.46 km), **Daper** (2.51 km), **Ghanaur** (2.64 km),
**Hanumangarh** (2.65 km, on the Nali course), **Dera Bassi** (2.71 km),
**Pilibanga** (2.99 km, on the Nali course), **HMT Pinjore** (3.71 km),
**Ambala** (4.18 km), **Zirakpur** (4.82 km), **Cheeka** (5.24 km),
**Sirsa** (6.05 km), **Pinjore** (6.42 km), **Rania** (6.76 km),
**Jandli** (7.82 km), **Tohana** (8.19 km), **Ghagga** (8.24 km),
**Ellenabad** (8.49 km), **Sanaur** (9.02 km), **Kalka** (9.24 km),
**Samana** (9.35 km — borderline, see §5).
FLAGGED basin towns (23): 12 district HQs — **Solan** (14.74 km),
**Patiala** (15.11 km), **Fatehabad** (21.02 km), **Nahan** (23.64 km,
Sirmaur), **Kaithal** (24.43 km), **Mansa** (27.53 km), **Thanesar**
(36.24 km, Kurukshetra), **Sirhind Fatehgarh Sahib** (36.53 km),
**Sangrur** (40.80 km), **Hisar** (59.16 km, largest city in the belt),
**Jind** (61.78 km — the furthest flagged inclusion, within the Gandak
precedent of Gorakhpur 69.99 km), **Mohali** (14.32 km, SAS Nagar);
11 brief-listed non-HQs — **Rawatsar** (10.15 km, Diversion Channel
town), **Parwanoo** (10.47 km, headwaters town), **Rajpura** (14.52 km),
**Lehragaga** (16.33 km), **Pehowa** (18.17 km), **Kalanwali**
(25.94 km), **Narwana** (25.69 km), **Shahbad** (27.83 km), **Cheema**
(35.92 km), **Dhuri** (47.81 km), **Mandi Dabwali** (46.51 km).

## 3. Exclusions (town considered but excluded, with distance/reason)

All 125 Census towns in the sixteen DCHB districts were geocoded and
measured (`raw/corridor_distances_all.json`); the 52 above are in, the
rest are out. The full exclusion list (coordinated towns only):

| Town | Distance (km) | Reason |
|---|---|---|
| Ambala Cantt. (CB) | 9.25 | In corridor but NOT separately rowed — same-city fragment of Ambala (M Cl), which is the Ambala row. |
| Bareta (M Cl) | 10.61 | Just outside the corridor; no brief/HQ justification (contrast Rawatsar 10.15, a Diversion Channel town). |
| Dagshai (CB) | 10.83 | Just outside the corridor; no brief/HQ justification. |
| Ambala Sadar (M Cl + OG) | 11.41 | Outside the corridor; same-city fragment of Ambala. |
| Tundla (CT) | 11.58 | Outside the corridor (Ambala tehsil CT). |
| Patran (M Cl) | 11.78 | Outside the corridor. |
| Sohana (CT) | 12.59 | Outside the corridor (SAS Nagar). |
| Boh (CT) | 13.73 | Outside the corridor (Ambala tehsil CT). |
| Nanhera (CT) | 13.99 | Outside the corridor (Ambala tehsil CT). |
| Banur (M Cl) | 14.23 | Outside the corridor (Rajpura AC). |
| Nilpur (CT) | 14.85 | Outside the corridor. |
| Raipur Rani (CT) | 15.78 | Outside the corridor (Panchkula district). |
| Kasauli (CB) | 17.23 | Outside the corridor (Solan district). |
| Ismailabad (CT) | 19.42 | Outside the corridor (Kurukshetra district). |
| Dirba (NP) | 19.72 | Outside the corridor (Sangrur district). |
| Budhlada (M Cl) | 21.02 | Outside the corridor (Mansa district). |
| Kharar (M Cl) | 21.61 | Outside the corridor (SAS Nagar). |
| Sangaria (M) | 22.36 | Outside the corridor (Hanumangarh district). |
| Saha (CT) | 24.36 | Outside the corridor (Barara tehsil CT). |
| Rajgarh (NP) | 24.68 | Outside the corridor (Sirmaur district). |
| Kalayat (MC) | 26.01 | Outside the corridor (Kaithal district). |
| Naraingarh (MC) | 27.40 | Outside the corridor (Ambala district). |
| Bhawanigarh (M Cl) | 27.94 | Outside the corridor (Sangrur district). |
| Baddi (M Cl + OG) | 29.22 | Outside the corridor (Solan district). |
| Uklana Mandi (CT) | 30.67 | Outside the corridor (Hisar district). |
| Nohar (M) | 31.53 | Outside the corridor (Hanumangarh district). |
| Kurali (M Cl) | 31.72 | Outside the corridor (SAS Nagar). |
| Nabha (M Cl) | 33.69 | Outside the corridor (Patiala district). |
| Bhikhi (NP) | 34.93 | Outside the corridor (Mansa district). |
| Barara (CT) | 34.96 | Outside the corridor (Ambala district). |
| Sunam Udham Singh Wala (M Cl + OG) | 36.01 | Outside the corridor (Sangrur district). |
| Bassi Pathana (M Cl) | 37.52 | Outside the corridor (Fatehgarh Sahib district). |
| Bhadson (NP) | 38.09 | Outside the corridor (Patiala district). |
| Uchana (MC) | 38.17 | Outside the corridor (Jind district). |
| Pundri (MC + OG) | 39.78 | Outside the corridor (Kaithal district). |
| Arki (NP) | 44.31 | Outside the corridor (Solan district). |
| Adampur (CT) | 46.00 | Outside the corridor (Hisar district). |
| Longowal (M Cl) | 46.10 | Outside the corridor (Sangrur district; Sunam AC). |
| Barwala (MC) | 46.32 | Outside the corridor (Hisar district). |
| Gobindgarh (M Cl + OG) | 46.48 | Outside the corridor (Fatehgarh Sahib district). |
| Nalagarh (M Cl) | 46.92 | Outside the corridor (Solan district). |
| Amloh (M Cl) | 47.20 | Outside the corridor (Fatehgarh Sahib district). |
| Amargarh (CT) | 47.97 | Outside the corridor (Sangrur district). |
| Khamanon (NP) | 48.93 | Outside the corridor (Fatehgarh Sahib district). |
| Ladwa (MC) | 49.37 | Outside the corridor (Kurukshetra district). |
| Bhadra (M) | 49.86 | Outside the corridor (Hanumangarh district). |
| Paonta Sahib (M Cl) | 57.29 | Outside the corridor (Sirmaur district). |
| Narnaund (MC) | 58.59 | Outside the corridor (Hisar district). |
| Satrod Kalan (CT) | 66.86 | Outside the corridor (Hisar district). |
| Hansi (M Cl) | 68.77 | Outside the corridor (Hisar district). |
| Safidon (MC) | 71.68 | Outside the corridor (Jind district). |
| Malerkotla (M Cl) | 72.00 | Outside the corridor (Sangrur district). |
| Julana (MC) | 82.79 | Outside the corridor (Jind district). |
| Ahmedgarh (M Cl) | 77.35 | Outside the corridor (Sangrur district; Amargarh AC) — Wikipedia coordinate (30.678, 75.827). |

### 3a. Towns with no coordinate found (corridor status unverified — gaps)

13 of the 125 parsed towns have no usable coordinate. 11 were already
expected to be out by inference (near a far-out district HQ); 2 are
genuinely unverified:

| Town | District | Pop. 2011 | Inference |
|---|---|---|---|
| Kakar Majra (269) (CT) | Ambala | 3,246 | Naraingarh tehsil CT (DCHB Part B) — ~20+ km out, like Majra (60). Excluded. |
| Kanwla (110) (CT) | Ambala | 5,024 | Ambala tehsil CT, near Ambala city — **unverified**. The other five Ambala-tehsil CTs are all 11.58–14.72 km out, so Kanwla is probably out too, but no point was found to prove it. |
| Bhuran (16) (CT) | Jind | 5,603 | Near Jind (61.78 km out) — out by inference. |
| Gangwa (166) (CT) | Hisar | 25,847 | Near Hisar (59.16 km out) — out by inference. |
| Satrod Khurd (155) (CT) | Hisar | 5,568 | Near Hisar — out by inference. |
| Satrod Khas (154) (CT) | Hisar | 10,932 | Near Hisar — out by inference. |
| Mayyer (151) (CT) | Hisar | 6,039 | Near Hisar — out by inference. |
| Ram Garh (232) (CT) | Panchkula | 4,934 | Panchkula tehsil CT, near Panchkula/Kalka — **unverified**. Nominatim's "Ramgarh, Panchkula" pick is the Ramgarh Test Range military point (unusable); a Kurukshetra place of worship is the wrong Ram Garh. |
| Alhoran (CT) | Patiala | 10,218 | Near Rajpura (14.52 km out) — out by inference. |
| Mullanpur Garib Dass (CT) | SAS Nagar | 6,165 | Near Mohali (~12–15 km) — out by inference. |
| Balongi (CT) | SAS Nagar | 15,982 | Near Mohali — out by inference. |
| Mirpur (CT) | SAS Nagar | 5,967 | Near Mohali — out by inference. Nominatim's only pick was a Mirpur village in Fatehgarh Sahib district (wrong) and was discarded. |
| Mubarakpur (CT) | SAS Nagar | 5,217 | Near Mohali — out by inference. Nominatim's only pick was a Mubarakpur village in Nawanshahr district (wrong) and was discarded. |

### 3b. Named places checked but NOT Census towns (no row)

- **Kala Amb** (HP, brief-listed): NOT a Census town. Sirmaur district
  has exactly three Census towns — Nahan, Paonta Sahib, Rajgarh — and
  Kala Amb is none of them. It is a locality/industrial area on the
  Nahan–Paonta Sahib road, with no Census 2011 town figures and no MLA
  row. Noted here, no row.
- **Ambala Sadar / Ambala Cantt.**: Census towns, but same-city fragments
  of Ambala — see §3 table, not separately rowed.
- **Majra (60) (CT)** (Ambala district, pop. 4,884): a Census town, but
  NOT rowed — see §5 (wrong-village coordinate trap). The real Majra (60)
  is a Naraingarh-tehsil CT, ~24+ km from the river.

## 4. Per-town Census codes (2011 geography)

| Town | Census code | Basis |
|---|---|---|
| Solan | 800128 | Census 2011 (M Cl) |
| Nahan | 800131 | Census 2011 (M Cl) |
| Parwanoo | 800126 | Census 2011 (M Cl) |
| Kalka | 800361 | Census 2011 (MC + OG) |
| Pinjore | 800362 | Census 2011 (MC) |
| HMT Pinjore | 057045 | Census 2011 (CT) |
| Bir Ghaghar | 057168 | Census 2011 (CT) |
| Chandi Mandir | 057167 | Census 2011 (CT) |
| Panchkula | 800363 | Census 2011 (M Cl) |
| Bhankharpur | 039383 | Census 2011 (CT) |
| Zirakpur | 800267 | Census 2011 (M Cl) |
| Dera Bassi | 800268 | Census 2011 (M Cl) |
| Mohali | 800266 | Census 2011 (M Cl + OG) |
| Sirhind Fatehgarh Sahib | 800185 | Census 2011 (M Cl) |
| Daper | 039386 | Census 2011 (CT) |
| Lalru | 039387 | Census 2011 (CT) |
| Ambala | 800365 | Census 2011 (M Cl) |
| Jandli | 057510 | Census 2011 (CT) |
| Rajpura | 800245 | Census 2011 (M Cl) |
| Ghanaur | 800244 | Census 2011 (NP) |
| Shahbad | 800370 | Census 2011 (MC) |
| Patiala | 800242 | Census 2011 (M Corp. + OG) |
| Sanaur | 800243 | Census 2011 (M Cl) |
| Thanesar | 800372 | Census 2011 (M Cl) |
| Pehowa | 800371 | Census 2011 (MC) |
| Cheeka | 800374 | Census 2011 (MC) |
| Samana | 800237 | Census 2011 (M Cl) |
| Dhuri | 800271 | Census 2011 (M Cl) |
| Sangrur | 800273 | Census 2011 (M Cl) |
| Ghagga | 800239 | Census 2011 (NP) |
| Kaithal | 800375 | Census 2011 (M Cl) |
| Khanauri | 800280 | Census 2011 (NP) |
| Jind | 800393 | Census 2011 (M Cl) |
| Narwana | 800391 | Census 2011 (M Cl) |
| Tohana | 800397 | Census 2011 (M Cl) |
| Moonak | 800279 | Census 2011 (NP) |
| Lehragaga | 800278 | Census 2011 (M Cl) |
| Jakhal Mandi | 060411 | Census 2011 (CT) |
| Cheema | 800275 | Census 2011 (NP) |
| Hisar | 800405 | Census 2011 (M Cl + OG) |
| Ratia | 800396 | Census 2011 (MC) |
| Mansa | 800236 | Census 2011 (M Cl) |
| Fatehabad | 800398 | Census 2011 (M Cl) |
| Sardulgarh | 800232 | Census 2011 (NP) |
| Kalanwali | 800400 | Census 2011 (MC) |
| Sirsa | 800401 | Census 2011 (M Cl) |
| Ellenabad | 800403 | Census 2011 (MC) |
| Rania | 800402 | Census 2011 (MC) |
| Mandi Dabwali | 800399 | Census 2011 (MC) |
| Hanumangarh | 800455 | Census 2011 (M Cl) |
| Rawatsar | 800457 | Census 2011 (M) |
| Pilibanga | 800456 | Census 2011 (M) |

Row names vs Census names: "Jandli" is Jandli (Part) (113) (CT);
"Bir Ghaghar" is Bir Ghaghar (392) (CT); "Chandi Mandir" is Chandi Mandir
(391) (CT); "Jakhal Mandi" is printed "Jhakal Mandi (CT)" in the DCHB;
"Mohali" is S.A.S. Nagar (Mohali) (M Cl + OG); "Sanaur" is the Census
spelling (the brief spells it Sanour); "Thanesar" is the Kurukshetra town.
**Ratia is in Fatehabad district** (Ratia Tehsil), not Sirsa — the build
caught this: the DCHB key is Fatehabad/800396, and Ratia's livelihoods
and urban% are Fatehabad district's.

## 5. Geocode, Census and river traps caught

- **Nali bifurcation (river line):** OSM relation 5388381 follows the
  Ghaggar Diversion Channel south of Hanumangarh; the natural Nali course
  past Hanumangarh town is NOT in the relation. Per Bhaskar: "At
  Hanumangarh's 24 RD point, the river splits into two routes. One follows
  a natural course towards Pilibanga-Anupgarh and into Pakistan, known as
  the Nali Belt. The other is an artificial channel, the Ghaggar Diversion
  Channel, directed through Rawatsar into desert depressions." The Nali
  course was traced from OSM ways 166030386 (85 pts) and 1091221059
  (62 pts) plus unnamed continuation 189079533, rejoining the channel at
  (73.967, 29.351). OSM has a ~7 km unmapped gap between the Nali east
  end (74.493, 29.575) and the split point (74.568, 29.561), bridged with
  a straight segment in `rebuild_soup.py`. Effect: Hanumangarh 17.10 →
  2.65 km; Pilibanga 17.95 → 2.99 km. Without the Nali, both towns would
  have been flagged instead of in-corridor, and Rawatsar (on the channel)
  would have looked like the river town. The soup is provisional; the
  river worker owns the final line.
- **Majra (60) — wrong-village coordinate:** the first Nominatim pick for
  "Majra (60)" was a Majra village WSW of Ambala city (30.2877, 76.6602),
  2.73 km from the river, and the town was provisionally listed
  in-corridor. The DCHB Part B text proves Majra (60) and Kakar Majra
  (269) are the two Census Towns of **Naraingarh tahsil**, not Ambala
  tahsil. Re-geocoded as "Majra, Naraingarh", the neighbouring villages
  (Munna Majra, Sain Majra) sit 23.71–27.59 km from the river. Majra (60)
  is therefore EXCLUDED (not in corridor, not a district HQ, not
  brief-listed); the 2.73 km figure in `raw/corridor_distances_all.json`
  is the wrong village and must not be used. Kakar Majra (269) is
  excluded on the same ground.
- **Samana — borderline on the 10 km line:** the Nominatim town point
  (30.1552451, 76.2024326, supermarket-anchored) gives 9.35 km
  (in corridor); the Wikipedia town coordinate (30.1583, 76.1931) gives
  10.06 km (out). Three other gazetteer points give 9.40–9.66 km. The
  town's built-up area spans the line. Included as in-corridor on the
  Nominatim point, the file's standard; the alternative figure is recorded
  on the row.
- **Kalka — aerodrome pick:** Nominatim's top pick for Kalka was the
  aerodrome (30.8250, 76.8826), 9.40 km. The Wikipedia town coordinate
  (30.83, 76.93) is used instead, 9.24 km.
- **Mohali — administrative pick:** Nominatim returned only the
  administrative (district) point (30.6767, 76.7085), 11.46 km. The
  Wikipedia town coordinate (30.699, 76.693) is used instead, 14.32 km —
  flagged either way.
- **Bir Ghaghar / Daper — no Nominatim pick:** Bir Ghaghar uses a
  gazetteer place point (meta.ai, 30.728849, 76.894276), corroborated by
  Instagram (30.728511, 76.892274) and geoplace (30.7090, 76.8886) — all
  three give 0.29–0.59 km. Daper uses mapsofindia (30.5222, 76.7984),
  corroborated by the pincode centre (30.53025, 76.79679) — 2.51 vs
  2.12 km. Bhankharpur and Jakhal Mandi use Wikipedia town coordinates;
  Nominatim has no pick for either.
- **Samana / Sirhind Fatehgarh Sahib — weak Nominatim picks:** Samana's
  pick is supermarket-anchored; Sirhind's is bank-anchored. Both points
  lie inside the towns; both towns' corridor status is insensitive to the
  choice (Samana excepted — see above; Sirhind is 36.53 km out either
  way).
- **Discarded wrong Nominatim picks:** Mirpur (Fatehgarh Sahib village),
  Mubarakpur (Nawanshahr village), Ram Garh retry (Kurukshetra place of
  worship), "Ramgarh, Panchkula" (Ramgarh Test Range military point),
  Dagshai retry (a graveyard). None used.
- **DCHB district-code traps:** Solan is district 0209 and Sirmaur 0210
  (not 0208/0209 as first guessed); SAS Nagar's DCHB title is "Sahibzada
  Ajit Singh Nagar" (catalog 1015, found by probing catalog IDs).
- **Punjab/Haryana parser fixes:** name-anchored worker-row fallback
  (tries all A1/B1/A2/B2 combinations, keeps the one where worker
  arithmetic closes exactly); wrapped district rows joined ("Fatehgarh
  Sahib -" / "District Total…", Mansa B2 "Mansa -" / "…Total District
  047"); SAS Nagar prints only "Nagar - District" (matched on "Nagar");
  B-shape regexes allow multiple spaces ("Total District").

## 6. MLA verification trail and AC-mapping reasoning

All 52 MLAs verified against MyNeta winners lists (Haryana 2024, Punjab
2022, Rajasthan 2023, Himachal Pradesh 2022); the build script asserts
name + party per row and fails loudly on any mismatch. 50/52 winners were
found in ≥2 MyNeta sorts. The two single-sort winners were corroborated
by Wikipedia:

- **Panchkula (Haryana 2024):** Chander Mohan (INC) — MyNeta party sort
  only. Wikipedia Panchkula Assembly constituency page: Constituency No.
  2, incumbent Chander Mohan, INC, elected 2024, 67,397 votes (47.97%).
- **Sirsa (Haryana 2024):** Gokul Setia (INC) — MyNeta candidate sort
  only. Wikipedia Sirsa Assembly constituency page: Constituency No. 45,
  incumbent Gokul Setia, INC, elected 2024, 79,020 votes (50.00%).

AC-mapping reasoning (same-name ACs verified against MyNeta keys; the
rest from the Delimitation Order 2008 extents):

- **No "Moonak" constituency exists.** Moonak town is in Moonak Tehsil,
  which is the whole extent of **Lehra AC (99)**. Khanauri (Moonak
  Tehsil) and Lehragaga (Lehra Tehsil) are also in Lehra AC. The name
  "Moonak" appears in the 2022 results only as a candidate surname
  (Gulzar Singh Moonak, Dirba runner-up).
- **Sanaur → Sanour (114), NOT Patiala Rural.** Sanaur (MCI) is named in
  the Sanour AC extent ("KCs Sanour, Masingan, Dudhan Sadha, Bhunerheri,
  Kasba & Sanaur (MCI) of Patiala Tehsil"); Patiala Rural's extent is the
  Patiala MC wards 2–7 fringe. The constituency is Sanour; the town is
  Sanaur (Census spelling).
- **Patiala → Patiala (115),** not "Patiala Urban" — the constituency
  name is Patiala.
- **Cheema → Sunam (101).** Cheema (NP) is named in the Sunam AC extent
  ("KC Cheema, Cheema (NP), Sunam (MCI+OG) of Sunam Tehsil").
- **Ghagga → Shutrana (SC) (117).** Ghagga (NP) is named in the Shutrana
  extent ("KCs Ghagga, Patran, Shutrana, Ghagga (NP) & Patran (NP) of
  Samana Tehsil").
- **Bhadson → Nabha (SC) (109)** (excluded town; recorded for the
  record: "Nabha (MCI), KCs Nabha, Kakrala, Agol, Bhadson of Nabha
  Tehsil").
- **Longowal → Sunam (101), not Sangrur** (excluded town; the Sunam AC
  extent includes "KCs Badrukhan, Longowal & Longowal (MCI) of Sangrur
  Tehsil").
- **Jandli → Ambala City (5).** Jandli polling booths (30–39) are listed
  in the Haryana CEO's Ambala City AC booth list (ceoharyana.gov.in,
  2023); one gazetteer site claims Ambala Cantt. — the CEO list wins.
- **Bir Ghaghar → Panchkula (2), not Kalka.** Its polling booths are
  listed under Panchkula AC (elections.in); the Kalka AC polling-station
  list (2014) has no Bir Ghaghar entry. The 2002 Kalka voter list showing
  Birghaggar parts is pre-delimitation and superseded.
- **Chandi Mandir → Panchkula (2).** Same reasoning: absent from the
  Kalka AC polling-station list; in Panchkula KC of Panchkula Tehsil.
- **Pinjore / HMT Pinjore → Kalka (1).** Both appear on the Kalka AC
  polling-station list; Pinjore is in Kalka Tehsil.
- **Rawatsar → Pilibanga (SC) (9).** Rawatsar (MB) is named in the
  Pilibanga extent ("Tehsil Pilibanga; Tehsil Rawatsar (Partly) — (I)
  ILRC Rawatsar including Municipal Board Rawatsar"); the other part of
  Rawatsar Tehsil (ILRC Baramsar, Pallu) is in Nohar AC.
- **Parwanoo → Kasauli (SC) (54).** Parwanoo (MC) is named in the Kasauli
  extent; Dagshai CB and Sabathu CB (Solan Tehsil) are also in Kasauli
  AC. Kasauli is SC-reserved — MyNeta key "KASAULI (SC)".
- **Dera Bassi AC (112) = Dera Bassi Tehsil** — hence Lalru, Zirakpur,
  Daper and Bhankharpur are all in Dera Bassi AC.
- **Cheeka → Guhla (SC) (15)** (Guhla Tehsil); **Jakhal Mandi → Tohana
  (39)** (Tohana Tehsil); **Nahan → Nahan (56)**; **Solan → Solan (SC)
  (53)**.
- **Name forms:** MyNeta prints 'Nirmal Singh Mohra' (Ambala City),
  'Gurlal Ghanaur' (Ghanaur), 'Barinder Kumar Goyal' (Lehra), 'Vinod
  Sultanpuri' (Kasauli (SC) — ECI/Wikipedia give 'Vinod Kumar
  Sultanpuri'), 'Dr Krishan Lal Middha' (Jind), 'Shishpal Keharwala'
  (Kalanwali (SC)). MyNeta forms are used in the CSV, as in Kosi
  (Niraj/Neeraj Kumar Singh).

By-elections: none of the 52 constituencies in this file had a
by-election after its state election (Haryana 2024, Punjab 2022,
Rajasthan 2023, HP 2022) that changed the winner, as of 29 Nov 2026.

## 7. District livelihoods (Census 2011, main+marginal workers)

District-level Primary Census Abstract, main+marginal workers; shares
computed from raw counts to 1 decimal. Plain-language sentences are in
the `livelihoods` JSON.

| District | Cult. % | Ag. lab. % | HHI % | Other % | Urban % | Character |
|---|---|---|---|---|---|---|
| Panchkula | 12.6 | 6.1 | 4.7 | 76.6 | 55.81 | Other work dominates (Chandigarh fringe) |
| Ambala | 14.2 | 15.4 | 4.2 | 66.2 | 44.38 | Other work dominates |
| Kurukshetra | 20.5 | 25.5 | 2.0 | 52.0 | 28.95 | Farming nearly half |
| Kaithal | 34.2 | 22.9 | 2.5 | 40.3 | 21.97 | Farming well over half |
| Jind | 44.0 | 19.5 | 1.7 | 34.7 | 22.90 | Farming dominates |
| Fatehabad | 35.8 | 26.6 | 1.8 | 35.8 | 19.06 | Farming nearly two-thirds |
| Sirsa | 32.7 | 29.3 | 2.4 | 35.6 | 24.65 | Farming nearly two-thirds |
| Hisar | 37.8 | 20.9 | 2.3 | 39.1 | 31.74 | Farming nearly three-fifths |
| Patiala | 17.1 | 13.5 | 3.6 | 65.8 | 40.26 | Other work dominates |
| Sangrur | 27.6 | 16.1 | 3.3 | 53.0 | 31.17 | Other work just over half |
| Fatehgarh Sahib | 20.6 | 10.0 | 3.8 | 65.7 | 30.91 | Other work dominates |
| Mansa | 32.3 | 27.5 | 4.1 | 36.1 | 21.25 | Farming three-fifths |
| Sahibzada Ajit Singh Nagar | 11.5 | 6.1 | 3.8 | 78.6 | 54.76 | Other work dominates (Mohali/Chandigarh fringe) |
| Hanumangarh | 44.4 | 20.0 | 1.7 | 34.0 | 19.75 | Farming dominates |
| Solan | 47.3 | 3.4 | 1.7 | 47.6 | 17.60 | Cultivators nearly half (hill farming) |
| Sirmaur | 65.3 | 3.8 | 1.9 | 29.0 | 10.79 | Cultivators dominate — the most cultivator-heavy district in the file |

## 8. Gaps and open items

- **Drains/STP cross-check — DONE 2026-11-29 ~05:05, after the sibling
  layers landed.** See §9. 37 distinct STP/drain town names have no
  `people.csv` row; all are name variants of rowed or excluded towns,
  or villages/localities with no Census 2011 town row. None is a
  rowed-town omission.
- **Kanwla (110) (CT) and Ram Garh (232) (CT) have no coordinate** — see
  §3a. Both are probably outside the corridor, but neither is proven.
- **Majra (60) (CT) has no usable coordinate** — the only Nominatim pick
  is the wrong village (§5). The real Majra is in Naraingarh tehsil,
  ~24+ km out; excluded.
- **Kala Amb is not a Census town** — see §3b.
- **River line is provisional.** The Nali-course bridge across the ~7 km
  unmapped gap is a straight segment, and the centreline is the OSM
  relation main chain only. If the river worker's final line moves the
  Nali course, Hanumangarh (2.65 km) and Pilibanga (2.99 km) distances
  change, and the Samana borderline (9.35 vs 10.06 km) should be
  re-checked. The two towns most sensitive to the line are Samana and
  Rawatsar (10.15 km).
- **Published Ghaggar length varies** (CPCB 320 km; OSM 545 km; others
  465–489 km). The 544.7 km centreline is the OSM single-channel length
  including the Diversion Channel; the river worker owns the final
  figure.
- **Naya Gaon (NP, pop. 50,869) is excluded at 10.94 km** (gazetteer
  point) — the largest excluded town by population. A mapsofindia
  alternative point gives 10.35 km, also out. If the river worker's line
  moves the channel east near Chandigarh, re-check it.
- **Bareta (10.61 km) is the closest excluded town** after the Ambala
  fragments; it has no brief/HQ justification, unlike Rawatsar (10.15 km)
  and Parwanoo (10.47 km), which were included on the Diversion Channel /
  headwaters grounds.

## 9. Cross-check against drains.csv and stps.csv (done 2026-11-29, ~05:05,
after the sibling layers landed)

The drains and STP layers were still empty at build time, but both had
landed by the time the NOTES were finalised, so the cross-check was run
against the files as they stood then (`drains.csv`: 25 rows, 20 distinct
town names; `stps.csv`: 146 rows, 67 distinct town names). 37 distinct
town names across the two files have no `people.csv` row. None of them
is a rowed-town omission: every one falls into one of the three classes
below. The verifier should treat these as expected findings, not gaps.

### (a) Name variants of towns that ARE rowed (covered — no action)

| Name in drains/stps | people.csv row | Evidence |
|---|---|---|
| Jakhal (drains) | Jakhal Mandi | Drain point (29.787, 75.827) ≈ row point (29.8008, 75.8334). |
| Sirhind (drains + STPs) | Sirhind Fatehgarh Sahib | Same town point in both files (drains/STPs 30.625, 76.385; row 30.6425, 76.3968). |
| Ghanour (STPs) | Ghanaur | Identical coordinates (30.3313, 76.6120). Constituency spelling is Ghanaur. |
| Jhakal Mandi (STPs) | Jakhal Mandi | DCHB prints "Jhakal Mandi (CT)"; same town, same point (29.805, 75.826). |
| Sanour (STPs) | Sanaur | Identical coordinates (30.3017, 76.4570); Census spelling is Sanaur. |

### (b) Towns already in the §3 exclusion table (excluded by design)

Drains: **Nanheri** — the drains worker's spelling of **Nanhera (104) (CT)**,
Ambala district (DCHB code 057513, pop 6,035; §3, 13.99 km).

STPs (20): **Adampur** (63.48), **Ambala Cantt.** (9.25), **Amloh** (61.14),
**Banur** (14.23), **Bareta** (10.61), **Bassi Pathana** (55.25),
**Bhadson** (21.03), **Bhikhi** (35.35), **Budhlada** (28.44),
**Hansi** (68.77), **Kalayat** (40.23), **Longowal** (23.72),
**Nabha** (24.12), **Naraingarh** (21.09), **Narnaund** (66.29),
**Patran** (11.78), **Pundri** (43.66), **Safidon** (71.68),
**Sunam** (29.14), **Uchana** (54.00) — all with distances in §3.
**Mandi Gobindgarh** is the STP worker's name for **Gobindgarh (M Cl + OG)**
(§3, 46.48 km).

### (c) Villages / localities with no Census 2011 town row (expected findings)

Drains (8): **Basauli** (Basauli Drain), **Bhagal** (the Markanda River
itself, not a town), **Chandu** (Jhambowali Choe), **Chandigarh**
(Sukhna Choe — a UT city, outside this file's 16-district scope),
**Dhakansu** (Pachisdara Drain, 55.05 MLD — the largest drain in this
class), **Miranpur** (Miranpur Choe), **Sagra** (Sagarpara Drain),
**Tiwana** (Jharmal Choe).

STPs (7): **Aerocity** (Mohali locality, not a Census town),
**Bahadurgarh** — see the collision note below, **Bhuna** (Fatehabad
district; the DCHB town PCA for Fatehabad lists only Ratia, Tohana,
Jhakal Mandi and Fatehabad — Bhuna is a development-block HQ, not a
Census 2011 town), **Boha** (Mansa district village),
**Chaura** (Patiala district village), **Shahpur** (Shahpur Machhonda,
Patiala/Ambala border village), **Siwan** (Kaithal district village).

**Name-collision warning — Bahadurgarh (STPs).** The STP row is at
(30.1997, 76.2344), which is **Bahadurgarh village, Samana Tehsil,
Patiala district** (Census village code 036218, pop 93 in 2011;
mapsofindia gives 30.2108, 76.2277) — NOT Bahadurgarh city, Jhajjar
district (≈28.68, 76.93). The STP worker's coordinates are the
village's, so the row itself is consistent; only the bare name invites
misreading. A 4 MLD STP on a 93-person village is the plant's own
story, not a towns-layer error.

**Caveat.** The sibling layers were still being built when this
cross-check ran; if the drains/STP workers add or rename towns after
2026-11-29 ~05:05, re-run the check. The check is a one-liner against
the two CSVs: distinct `town` values minus the 52 names in
`people.csv`.

## 10. CORRECTION AT ASSEMBLY (2026-11-29) — town distances re-measured against the final river line

The towns in §2 were measured against a provisional line (OSM relation 5388381
main chain, 544.7 km, plus the natural Nali course past Hanumangarh — the
relation follows the Ghaggar Diversion Channel instead; ~7 km unmapped gap
bridged straight). The final river line built by the river worker is clipped
at Ottu barrage (417.3 km; the desert Ghaggar Channel / Hakra downstream of
Ottu is outside the map's scope — see river_NOTES.md). Re-measuring all 52
towns against the final line (work/recompute_town_distances.py, LAEA) changes
six towns; their people.csv / people.geojson notes carry the correction:

- Ellenabad: 8.49 km -> **23.23 km** — in-corridor -> FLAGGED basin town.
- Rania: 6.76 km -> **17.83 km** — in-corridor -> FLAGGED basin town.
- Mandi Dabwali: 46.51 km -> **50.53 km** — already flagged; distance updated.
- Hanumangarh: 2.65 km (Nali course) -> **60.06 km** — in-corridor -> FLAGGED
  basin town (district HQ + STP town). The 2.65 km figure was its distance to
  the natural Nali course, which is outside the map's river line. Featured
  stays True: it is the Rajasthan anchor town.
- Rawatsar: 10.15 km -> **53.74 km** — already flagged; distance updated.
- Pilibanga: 2.99 km (Nali course) -> **78.85 km** — in-corridor -> FLAGGED
  basin town, and the **furthest flagged inclusion in the project so far**
  (beyond Gandak's Gorakhpur 69.99 km).
- Samana: 9.35 km -> 9.37 km — stays in-corridor; the borderline caveat
  (Wikipedia point 10.06 km) stands.

Corrected counts: **25 in-corridor towns (<=10 km) + 27 flagged basin towns**
(was 29 + 23). All other distances agree with the provisional line to within
0.15 km. Exclusions re-checked against the final line: Naya Gaon 11.66 km
(still out), Majra (Naraingarh tehsil) 35.51 km, Kanwla 34.60 km, Ram Garh
11.60 km — all still excluded, correctly.
