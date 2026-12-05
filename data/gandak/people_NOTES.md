# Gandak — TOWNS/PEOPLE layer: notes

Built 2026-11-28. Output: `people.csv` (20 towns), built by
`work/people/build_people_gandak.py` (re-run: `python3 build_people_gandak.py`).
Header is byte-identical to `../../son/people.csv`, `../../tapi/people.csv`
and `../../betwa/people.csv` (CRLF). Build script lives in `work/people/`;
raw sources in `work/people/raw/`.
**Census 2011 population sum: 2,388,653. MLAs verified 20/20.**
Featured (7): Gorakhpur, Bettiah, Deoria, Motihari, Muzaffarpur, Sonepur, Hajipur. No blank cells — every row has population, area,
literates, MLA and coordinates.

## 1. Sources

- **Population / M / F / children 0–6 / literates / area:** Census 2011 Primary
  Census Abstract, DCHB Part B town tables, downloaded from NADA
  (censusindia.gov.in). PDFs + `pdftotext -layout` extracts in
  `work/people/raw/dchb/`: Mahrajganj (`DH_2011_0956_PART_B_DCHB_MAHRAJGANJ.pdf`),
  Gorakhpur (`DH_2011_0957_PART_B_DCHB_GORAKHPUR.pdf`), Kushinagar
  (`DH_2011_0958_PART_B_DCHB_KUSHINAGAR.pdf`), Deoria
  (`DH_2011_0959_PART_B_DCHB_DEORIA.pdf`), Pashchim Champaran
  (`DH_2011_1001_PART_B_DCHB_PASHCHIM_CHAMPARAN.pdf`), Purba Champaran
  (`DH_2011_1002_PART_B_DCHB_PURBA_CHAMPARAN.pdf`), Muzaffarpur
  (`DH_2011_1014_PART_B_DCHB_MUZAFFARPUR.pdf`), Gopalganj
  (`DH_2011_1015_PART_B_DCHB_GOPALGANJ.pdf`), Siwan
  (`DH_2011_1016_PART_B_DCHB_SIWAN.pdf`), Saran
  (`DH_2011_1017_PART_B_DCHB_SARAN.pdf`), Vaishali
  (`DH_2011_1018_PART_B_DCHB_VAISHALI.pdf`). Parsed by
  `work/people/parse_dchb_gandak.py` into `raw/dchb_towns.json` (83 towns) and
  `raw/districts_parsed.json`; all 11 district arithmetic assertions pass
  (total = main + marginal; main = sum of 4 categories; marginal likewise;
  non-workers + total = population), and no literacy sanity failures
  (literates <= population − children for all 83 towns). Effective literacy =
  literates / (population − children 0–6) × 100; sex ratio = females per 1,000
  males; density = population / area. All three are computed in the build
  script from the raw DCHB figures, never copied from secondary sites.
- **District urban% and worker shares:** the eleven DCHB Part B District PCA rows,
  extracted and arithmetically verified by `parse_dchb_gandak.py` and saved to
  `work/people/raw/districts_parsed.json`. Livelihoods are the 4-category
  district shares (cultivators / agricultural labourers / household industry /
  other workers), same structure as Son/Betwa/Tapi.
- **MLAs:** MyNeta winners lists (myneta.info), saved as HTML in
  `work/people/raw/` (`myneta_up2022_{candidate,default,party}.html`,
  `myneta_bihar2025_{candidate,default,party}.html`) and merged by
  `work/people/parse_myneta_gandak.py` into `raw/myneta_winners.json`
  (UP 2022: 403/403 constituencies, 396 in ≥2 sorts, 0 conflicts; Bihar 2025:
  241/243, 234 in ≥2 sorts, 1 conflict: PIPRA — candidate sort Shyam Babu
  Prasad Yadav (BJP) vs default+party Rambilash Kamat (JD(U)); PIPRA is not a
  Gandak constituency). Every winner in this file was found in ≥2 MyNeta sorts
  — all 20 rows are `verified: True` (2–3 sorts). **By-elections checked:**
  none of the 20 constituencies in this file had a by-election after the 2022
  UP / 2025 Bihar elections that changed the winner (as of 28 Nov 2026).
  UP by-elections 2022–2025 were Gola Gokrannath, Suar, Chhanbey, Ghosi,
  Dadraul, Lucknow East, Gainsari, Duddhi, Meerapur, Kundarki, Ghaziabad,
  Khair, Karhal, Sishamau, Phulpur, Katehari, Majhawan, Milkipur. The only
  Bihar by-election since Nov 2025 was Bankipur (Jul 2026, Prashant Kishor,
  Jan Suraaj) — not a Gandak AC. Bihar 2025 is the Nov 2025 Assembly election.
- **Constituency mapping:** ECI Delimitation Order 2008 Table-A extents, from
  Son's copy `../../son/work/towns/raw/delimitation_order_2008.txt`
  (archive.org copy of the Order, 56,976 lines): Bihar Schedule VI, UP
  Schedule XXVIII. Extents were read manually per AC (the OCR two-column
  layout defeats a simple diff). onefivenine town/village pages corroborate
  some mappings; onefivenine's MLA field is STALE (pre-election winners) and
  is never used for the winner — only for tehsil/AC. Full per-town reasoning
  in §6.
- **Coordinates:** Nominatim town/city/village points
  (`raw/nominatim_towns.json`, `raw/nominatim_towns2.json`,
  `raw/nominatim_towns3.json`, `raw/nominatim_merged.json`) and Wikipedia
  coordinates (`raw/wikipedia_coordinates.json`, 26 titles). See §5 for traps.
- **River line:** `raw/gandak_segment_soup.json` — segment soup of all 10 OSM
  ways of the Gandak main stem (11 ways found; Chhoti Gandak way 319459271
  excluded — tributary, not main stem). The 6-way main chain (644 pts,
  301.7 km, from (83.8854, 27.4334) near Tribeni/Valmiki Nagar to (85.2048,
  25.6178) at Sonepur/Hajipur; all joins 0.00 km) is in
  `raw/gandak_centreline.json` and is used only for the downstream ordering.
  Distances are point-to-segment on an equirectangular local projection
  against the segment soup, so a town near either the main stem or a parallel
  braid counts as near the river (Son convention). The soup's 4 extra ways
  are parallel braids, not tributaries: way 404382516 duplicates 404382513
  (same endpoints), way 656611393 is a 3.3 km parallel spur, and ways
  878737697 (31.0 km) + 656598922 (14.1 km) form a parallel channel in the
  26.6–26.8° N reach. The corridor sweep measured against the centreline
  only; the build re-measures against the soup. Only one town differs
  materially: Bettiah is 12.83 km from the parallel channel vs 18.35 km from
  the main chain — still flagged, still out. No excluded town comes within
  12 km of any soup way (nearest is Nichlaul at 11.22 km), so no inclusion
  decision changes.
  Indian stretch vs published ~445 km in India / 630–814 km total (sources
  differ); the river worker owns the final line — distances here are against
  this provisional towns-worker line. Overpass was blocked from this VM (406
  on overpass-api.de; 429 on kumi/private.coffee), so the line was built from
  OSM map-API small tiles (0.14° boxes) along 19 waypoints. Tiles 0, 15, 18
  failed with HTTP 400 (>50,000 nodes) but are covered by the long ways.

## 2. Inclusion rule and included towns

Town-centre point within 10 km of the Gandak centreline, same test as
Son/Betwa/Tapi. District-HQ towns failing the test may be included as FLAGGED
basin towns (Son precedent: Singrauli 44.32 km; Mahanadi precedent: Raipur
35.5 km; Mahi precedent: Vadodara 20.86 km, Anand 16.23 km; Betwa precedent:
Jhansi 11.28 km, Lalitpur 13.83 km) — flagged in the notes, never presented
as river towns. Rows are ordered downstream (source to mouth); see ORDER in
the build script.

| Town | District | Basis | Population 2011 | Constituency | Dist. (km) | Status |
|---|---|---|---|---|---|---|
| Maharajganj | Mahrajganj | Census 2011 (NPP) | 33,930 | Maharajganj (SC) | 31.62 | FLAGGED basin town |
| Gorakhpur | Gorakhpur | Census 2011 (M Corp.) | 673,446 | Gorakhpur Urban | 69.99 | FLAGGED basin town |
| Khadda | Kushinagar | Census 2011 (NP) | 16,117 | Khadda | 5.68 | in corridor |
| Bagaha | Pashchim Champaran | Census 2011 (Nagar Parishad) | 112,634 | Bagaha | 0.97 | in corridor |
| Padrauna | Kushinagar | Census 2011 (NPP) | 49,723 | Padrauna | 18.62 | FLAGGED basin town |
| Sewarhi | Kushinagar | Census 2011 (NP) | 23,077 | Tamkuhi Raj | 8.49 | in corridor |
| Bettiah | Pashchim Champaran | Census 2011 (Nagar Parishad) | 132,209 | Bettiah | 12.83 | FLAGGED basin town |
| Deoria | Deoria | Census 2011 (NPP) | 129,479 | Deoria | 57.76 | FLAGGED basin town |
| Gopalganj | Gopalganj | Census 2011 (Nagar Parishad) | 67,339 | Gopalganj | 7.56 | in corridor |
| Siwan | Siwan | Census 2011 (Nagar Parishad) | 135,066 | Siwan | 32.77 | FLAGGED basin town |
| Barauli | Gopalganj | Census 2011 (NP) | 41,877 | Barauli | 4.97 | in corridor |
| Areraj | Purba Champaran | Census 2011 (NP) | 26,014 | Govindganj | 8.61 | in corridor |
| Motihari | Purba Champaran | Census 2011 (Nagar Parishad) | 126,158 | Motihari | 30.62 | FLAGGED basin town |
| Kesaria | Purba Champaran | Census 2011 (NP) | 18,984 | Kesaria | 4.94 | in corridor |
| Sahebganj | Muzaffarpur | Census 2011 (NP) | 23,224 | Sahebganj | 8.46 | in corridor |
| Chapra | Saran | Census 2011 (Nagar Parishad) | 202,352 | Chapra | 36.10 | FLAGGED basin town |
| Muzaffarpur | Muzaffarpur | Census 2011 (M Corp.) | 354,462 | Muzaffarpur | 35.47 | FLAGGED basin town |
| Lalganj | Vaishali | Census 2011 (NP) | 37,098 | Lalganj | 3.81 | in corridor |
| Sonepur | Saran | Census 2011 (NP) | 37,776 | Sonepur | 3.52 | in corridor |
| Hajipur | Vaishali | Census 2011 (Nagar Parishad) | 147,688 | Hajipur | 1.55 | in corridor |

FLAGGED basin towns (9): **Maharajganj** (31.62 km, district HQ),
**Gorakhpur** (69.99 km, division HQ and the largest city in the basin's UP
reach — the furthest flagged inclusion in the project so far, beyond Son's
Singrauli 44.32 km; included because the other layers will name it),
**Padrauna** (18.62 km, Kushinagar district HQ), **Bettiah** (12.83 km,
Pashchim Champaran district HQ), **Deoria** (57.76 km, district HQ),
**Siwan** (32.77 km, district HQ), **Motihari** (30.62 km, Purba Champaran
district HQ), **Chapra** (36.10 km, Saran district HQ), **Muzaffarpur**
(35.47 km, district HQ and the largest city in the basin's Bihar reach).

## 3. Exclusions (town considered but excluded, with distance/reason)

| Town | Distance (km) | Reason |
|---|---|---|
| Nichlaul (NP) | 11.22 | Outside the corridor (Mahrajganj district) — just 1.22 km past the 10 km line. |
| Marhaura (NP) | 13.25 | Outside the corridor (Saran district). |
| Dighwara (NP) | 17.39 | Outside the corridor (Saran district) — on the Ganga, not the Gandak. |
| Siswa Bazar (NP) | 14.96 | Outside the corridor (Mahrajganj district). Nominatim town point 14.96 km; Wikipedia point (27.09, 83.46) 43.42 km — points disagree, out either way. |
| Ramnagar (NP) | 22.65 | Outside the corridor (Pashchim Champaran district). |
| Narkatiaganj (Nagar Parishad) | 31.71 | Outside the corridor (Pashchim Champaran district; administrative point only). |
| Chanpatia (NP) | 29.7 | Outside the corridor (Pashchim Champaran district). |
| Sugauli (NP) | 33.37 | Outside the corridor (Purba Champaran district; administrative point only). |
| Dhaka (NP) | 51.55 | Outside the corridor (Purba Champaran district). |
| Chakia (NP) | 25.11 | Outside the corridor (Purba Champaran district). |
| Mehsi (NP) | 25.13 | Outside the corridor (Purba Champaran district). |
| Madhuban (NP) | 33.05 | Outside the corridor (Purba Champaran district; station point only). |
| Pakri Dayal (NP) | 38.9 | Outside the corridor (Purba Champaran district; administrative point only). |
| Mirganj (NP) | 22.13 | Outside the corridor (Gopalganj district). |
| Hathua (CT) | 28.38 | Outside the corridor (Gopalganj district; administrative point only). |
| Kanti (NP) | 34.85 | Outside the corridor (Muzaffarpur district). |
| Motipur (NP) | 104.87 | Outside the corridor (Muzaffarpur district). Nominatim's best pick is a wrong village in Darbhanga; the Baruraj (Motipur) block-HQ admin point is 20.14 km — out either way. |
| Raxaul Bazar (Nagar Parishad) | 57.52 | Outside the corridor (Purba Champaran district; Wikipedia point — no Nominatim result). |
| Mahnar Bazar (NP) | 28.06 | Outside the corridor (Vaishali district; Wikipedia point — no Nominatim result). |
| Pipiganj (NP) | 65.87 | Outside the corridor (Gorakhpur district; Wikipedia point — no Nominatim result). |
| Sahjanwan (NP) | 84.35 | Outside the corridor (Gorakhpur district; Wikipedia point — no Nominatim result). |
| Fazi Nagar (CT) | 34.12 | Outside the corridor (Kushinagar district; Wikipedia point — no Nominatim result). |
| Gaura Barhaj (NPP) | 74.53 | Outside the corridor (Deoria district; Wikipedia point — no Nominatim result). |
| Lar (NP) | 62.3 | Outside the corridor (Deoria district; health-centre point only). |
| Bhatpar Rani (NP) | 49.09 | Outside the corridor (Deoria district). |
| Salempur (NP) | 58.25 | Outside the corridor (Deoria district). |
| Rudrapur (NP) | 74.88 | Outside the corridor (Deoria district). |
| Gola Bazar (NP) | 102.11 | Outside the corridor (Gorakhpur district). |
| Bansgaon (NP) | 91.14 | Outside the corridor (Gorakhpur district). |
| Barhalganj (NP) | 93.29 | Outside the corridor (Gorakhpur district). |
| Mundera Bazar (NP) | 65.02 | Outside the corridor (Gorakhpur district; health-centre point only). |
| Pipraich (NP) | 56.2 | Outside the corridor (Gorakhpur district; station point only). |
| Bargo (CT) | 75.61 | Outside the corridor (Gorakhpur district; health-centre point only). |
| Air Force Area (CT) | 69.09 | Outside the corridor (Gorakhpur district; suburb point, part of Gorakhpur city). |
| Nautanwa (NPP) | 42.5 | Outside the corridor (Mahrajganj district). |
| Ghughuli (NP) | 25.63 | Outside the corridor (Mahrajganj district; station point only). |
| Kaptanganj (NP) | 38.19 | Outside the corridor (Kushinagar district; station point only). |
| Ramkola (NP) | 28.78 | Outside the corridor (Kushinagar district). |
| Hata (NP) | 47.18 | Outside the corridor (Kushinagar district). |
| Kushinagar (NP) | 31.13 | Outside the corridor (Kushinagar district). |
| Mairwa (NP) | 45.61 | Outside the corridor (Siwan district). |
| Maharajganj (NP, Siwan) | 36.41 | Outside the corridor (Siwan district) — not to be confused with Maharajganj (UP), which IS in the file. |
| Revelganj (NP) | 42.18 | Outside the corridor (Saran district). |
| Damodarpur (CT) | 30.13 | Outside the corridor (Muzaffarpur district). Nominatim's best pick is a wrong village in Nalanda — the Muzaffarpur CT has no verified point. |
| Shahjahan (CT) | 37.11 | Outside the corridor (Muzaffarpur district; hospital point only — no town point found). |
| Shekhpura (CT) | 30.32 | Outside the corridor (Muzaffarpur district). Nominatim's only pick is Siwan town itself (wrong-Shekhpura pick) — no verified point. |

### 3a. Towns with no coordinate found (corridor status unverified — gaps)

| Town | District | Population 2011 | Distance |
|---|---|---|---|
| Tola Mansaraut (CT) | Pashchim Champaran | 6,451 | no coordinate found |
| Kargahia Purab (CT) | Pashchim Champaran | 9,995 | no coordinate found |
| Hat Saraiya (CT) | Pashchim Champaran | 6,863 | no coordinate found |
| Jugauli (CT) | Mahrajganj | 6,286 | no coordinate found |
| Anandnagar (NP) | Mahrajganj | 10,113 | no coordinate found |
| Piprayli Bujurg (CT) | Gorakhpur | 6,270 | no coordinate found |
| Harsewakpur No.2 (CT) | Gorakhpur | 8,534 | no coordinate found |
| Jangl Hakeem No 2 (CT) | Gorakhpur | 8,328 | no coordinate found |
| Lahsari (CT) | Gorakhpur | 5,051 | no coordinate found |
| Rampur Karkhana (NP) | Deoria | 9,943 | no coordinate found |
| Bhatni Bazar (NP) | Deoria | 15,352 | no coordinate found |
| Majhauliraj (NP) | Deoria | 20,818 | no coordinate found |
| Majhauli Khetal (CT) | Muzaffarpur | 6,820 | no coordinate found |
| Yehiapur (CT) | Muzaffarpur | 4,919 | no coordinate found |
| Sanrha (CT) | Saran | 11,362 | no coordinate found |

False matches removed during the sweep (do NOT re-add without a name match):
Motipur — Nominatim returned a village in Darbhanga (104.87 km); Damodarpur
(CT) — Nominatim returned a village in Nalanda (30.13 km); Shekhpura (CT) —
Nominatim returned Siwan town itself (30.32 km, district match False);
Siswa Bazar — Nominatim town point (14.96 km) and Wikipedia point (43.42 km)
disagree by ~28 km; both are out, but the town point is unverified. Raxaul
Bazar — no Nominatim result at all (Wikipedia point 57.52 km used for the
exclusion). Kataiya — only hits are Satar Kataiya, Saharsa (143.74 km, wrong
town). Anandnagar — Nominatim hits are Pune/MP (wrong). Mahnar Bazar —
Nominatim returned nothing; Wikipedia point 28.06 km used. Pipiganj,
Sahjanwan, Fazi Nagar, Gaura Barhaj — no Nominatim result; Wikipedia points
used (65.87, 84.35, 34.12, 74.53 km).

### 3b. Named places checked but NOT Census towns (no row)

- **Valmiki Nagar / Tribeni / Susta** — not in the Pashchim Champaran DCHB
  town list of 8; no Census 2011 town row, so no population figure. Valmiki
  Nagar AC (1-Valmiki Nagar) exists in the delimitation, but the town has no
  Census row. The river line starts near Tribeni/Valmiki Nagar.
- **Nepal stretch:** the Gandak's Nepal stretch is unmonitored in Indian
  public data — no Nepal-side towns were invented or included.

## 4. Per-town Census codes (2011 geography)

| Town | District (2011) | Census code | Basis | Pop | M / F | Children 0–6 / Literates |
|---|---|---|---|---|---|---|
| Maharajganj | Mahrajganj | 801157 | Census 2011 (NPP) | 33,930 | 17,656 / 16,274 | 4,255 / 22,920 |
| Gorakhpur | Gorakhpur | 801160 | Census 2011 (M Corp.) | 673,446 | 353,907 / 319,539 | 69,596 / 506,694 |
| Khadda | Kushinagar | 801166 | Census 2011 (NP) | 16,117 | 8,402 / 7,715 | 2,306 / 9,653 |
| Bagaha | Pashchim Champaran | 801279 | Census 2011 (Nagar Parishad) | 112,634 | 59,614 / 53,020 | 20,061 / 55,400 |
| Padrauna | Kushinagar | 801167 | Census 2011 (NPP) | 49,723 | 25,700 / 24,023 | 6,786 / 33,912 |
| Sewarhi | Kushinagar | 801172 | Census 2011 (NP) | 23,077 | 12,110 / 10,967 | 3,220 / 16,550 |
| Bettiah | Pashchim Champaran | 801281 | Census 2011 (Nagar Parishad) | 132,209 | 69,529 / 62,680 | 18,995 / 91,298 |
| Deoria | Deoria | 801175 | Census 2011 (NPP) | 129,479 | 67,462 / 62,017 | 14,779 / 99,562 |
| Gopalganj | Gopalganj | 801327 | Census 2011 (Nagar Parishad) | 67,339 | 34,603 / 32,736 | 10,017 / 46,237 |
| Siwan | Siwan | 801329 | Census 2011 (Nagar Parishad) | 135,066 | 70,756 / 64,310 | 18,282 / 92,967 |
| Barauli | Gopalganj | 801328 | Census 2011 (NP) | 41,877 | 20,806 / 21,071 | 7,095 / 23,582 |
| Areraj | Purba Champaran | 801286 | Census 2011 (NP) | 26,014 | 13,779 / 12,235 | 4,671 / 15,701 |
| Motihari | Purba Champaran | 801285 | Census 2011 (Nagar Parishad) | 126,158 | 67,861 / 58,297 | 16,870 / 92,798 |
| Kesaria | Purba Champaran | 801287 | Census 2011 (NP) | 18,984 | 10,072 / 8,912 | 3,629 / 9,444 |
| Sahebganj | Muzaffarpur | 801321 | Census 2011 (NP) | 23,224 | 12,117 / 11,107 | 4,054 / 11,886 |
| Chapra | Saran | 801333 | Census 2011 (Nagar Parishad) | 202,352 | 106,501 / 95,851 | 29,100 / 135,951 |
| Muzaffarpur | Muzaffarpur | 801324 | Census 2011 (M Corp.) | 354,462 | 187,564 / 166,898 | 44,280 / 257,663 |
| Lalganj | Vaishali | 801337 | Census 2011 (NP) | 37,098 | 19,671 / 17,427 | 5,749 / 22,544 |
| Sonepur | Saran | 801336 | Census 2011 (NP) | 37,776 | 19,995 / 17,781 | 5,273 / 25,893 |
| Hajipur | Vaishali | 801338 | Census 2011 (Nagar Parishad) | 147,688 | 78,047 / 69,641 | 20,899 / 97,372 |

Notes on the table: **Chapra** is Census town Chapra (Nagar Parishad), code
801333 — the display spelling "Chapra" follows the DCHB; "Chhapra" is the
common spelling. **Maharajganj** town is in **Mahrajganj** district — the
district is spelled with one 'a' in the Census, the town with two. **Sewarhi**
is Census town Sewarhi (NP), code 801172; the delimitation spells it Seorahi.
**Bagaha** area 46.83 km2 is the Nagar Parishad's published area, so its
density is low for a town of 112,634 — the published figure, not an error.
**Gorakhpur** area 141.02 km2 is the Municipal Corporation's published area.
**Jangl Hakeem No 2 (CT)** was parsed as name "(CT)" by the parser (its
wrapped name fragment contains a digit) and corrected in
`raw/dchb_towns.json`; it is the only suspect name among the 83 towns.

## 5. Geocode and Census traps caught

- **Bettiah and the parallel braid:** Bettiah's Nominatim city point is
  18.35 km from the 6-way main chain but 12.83 km from way 878737697, a
  31 km parallel Gandak channel in the 26.6–26.8° N reach. The file uses the
  soup distance (12.83 km, Son convention) — the town is flagged either way.
- **Sahebganj point is the weakest in the file:** the only point found is the
  Nominatim administrative point (26.2979, 84.928) — a block-HQ point, not a
  verified town centre. It is 8.46 km from the line, so the town is IN either
  way, but re-verify the point if the map needs certainty.
- **Sewarhi is Wikipedia-only:** no Nominatim result; the point (26.7246,
  84.2254) is the Wikipedia coordinate, 8.49 km from the line.
- **Kesaria point is administrative:** the Nominatim administrative point
  (26.3543, 84.824) is used; no town/city point was returned. 4.93 km, IN.
- **Barauli / Lalganj / Areraj are Nominatim village points:** these are
  Nagar Parishad towns whose Nominatim place type is "village" — the points
  are in the towns (district match True, distances 4.97 / 3.81 / 8.60 km).
- **Bagaha: Nominatim beats Wikipedia:** Nominatim town point (27.0979,
  84.0894) is 0.97 km from the line; Wikipedia (27.13, 84.07) is 2.06 km.
  The Nominatim point is used.
- **Gorakhpur: Wikipedia beats Nominatim:** the Nominatim city point (26.76,
  83.3668) is 72.76 km from the line; the Wikipedia city coordinate (26.7637,
  83.4039) is 69.99 km. Both are inside the city; Wikipedia is used.
- **Chapra: Wikipedia beats Nominatim:** the Nominatim administrative point
  (25.7733, 84.785) is 33.25 km; the Wikipedia city coordinate (25.7848,
  84.7274) is 36.10 km. Wikipedia is used.
- **Bihar has no CHAKIA AC:** Chakia town's Assembly constituency is not
  named Chakia; Chakia (NP) is excluded on distance (25.11 km) in any case.
- **PIPRA conflict (MyNeta Bihar 2025):** candidate sort says Shyam Babu
  Prasad Yadav (BJP); default+party sorts say Rambilash Kamat (JD(U)) — the
  same conflict Son recorded. PIPRA is not a Gandak constituency; no Gandak
  winner is affected.
- **Maharajganj name form:** MyNeta prints "Jay Mangal"; testbook prints
  "Jaimangal Kanojiya" — same person, MyNeta form used in the file.
- **Gorakhpur Urban AC number:** 322 in the Delimitation Order (the
  constituency list at p. 504 of the Order); the extents section confirms the
  ward list. Khadda 329, Padrauna 330, Tamkuhi Raj 331, Deoria 337,
  Maharajganj (SC) 318.
- **DCHB parser fixes (Bihar):** `parse_dchb_gandak.py` merges district-name
  wraps in 3 shapes and collects B-shape worker-category rows in 3 shapes,
  taking the first consecutive pair satisfying all arithmetic assertions
  (self-validating). All 11 districts parse with all assertions passing.
- **Source failures:** Overpass returned 406 / 429 / unreachable repeatedly;
  the centreline was therefore built from OSM map-API tiles (see §1).
  Nominatim rejects "Pashchim Champaran district" as a district name (it
  knows "West Champaran"); the retry used simpler queries.

## 6. MLA verification trail and AC-mapping reasoning

All 20 constituencies' winners were verified individually in the MyNeta
winners lists (UP 2022 / Bihar 2025), each in ≥2 of the three sorts
(candidate / default / party). Town-to-AC mapping was established as follows:

| Town | District | Code | Basis | MLA | Mapping evidence |
|---|---|---|---|---|---|
| Maharajganj | Mahrajganj | 801157 | Census 2011 (NPP) | Jay Mangal (BJP), 2022 | Delimitation: ECI Delimitation Order 2008 Table-A (UP), 318-Maharajganj (SC) = KCs 1-Sadar, 2-Ghughuli, 4-Bhitauli, Mahrajganj MB & Ghughuli NP of 4-Maharajganj Tehsil. MyNeta prints the winner 'Jay Mangal'; testbook prints 'Jaimangal Kanojiya' — same person, MyNeta form used. |
| Gorakhpur | Gorakhpur | 801160 | Census 2011 (M Corp.) | Adityanath (BJP), 2022 | Delimitation: ECI Delimitation Order 2008 Table-A (UP), 322-Gorakhpur Urban = Ward Nos. 1-4, 6, 7, 8, 11-13, 16-21, 23, 25-28, 30, 32, 34, 37, 40-45, 47-49, 54, 55 & 57-60 in Gorakhpur (M Corp.) of 3-Sadar Tehsil. Wikipedia: the constituency covers the city of Gorakhpur. |
| Khadda | Kushinagar | 801166 | Census 2011 (NP) | Viveka Nand Pandey (Nirbal Indian Shoshit Hamara Aam Dal), 2022 | Delimitation: ECI Delimitation Order 2008 Table-A (UP), 329-Khadda = KCs 1-Khadda, 2-Bhujauli, 3-Kotwa & Khadda NP of 1-Padrauna Tehsil. |
| Bagaha | Pashchim Champaran | 801279 | Census 2011 (Nagar Parishad) | Ram Singh (BJP), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Bagaha AC = CD Block Bagaha incl. NP Bagaha. |
| Padrauna | Kushinagar | 801167 | Census 2011 (NPP) | Manish Kumar Alias Mantu (BJP), 2022 | Delimitation: ECI Delimitation Order 2008 Table-A (UP), 330-Padrauna = KCs 4-Vishunpura, 5-Padrauna & Padrauna NPP of 1-Padrauna Tehsil. |
| Sewarhi | Kushinagar | 801172 | Census 2011 (NP) | Asim Kumar (BJP), 2022 | Delimitation: ECI Delimitation Order 2008 Table-A (UP), 331-Tamkuhi Raj = KCs 3-Tamkuhi Raj, 4-Taraya, PCs 147-154 of 1-Dudahi KC & Seorahi NP of 4-Tamkuhi Raj Tehsil. Census spells the town Sewarhi; the delimitation spells it Seorahi — same town. |
| Bettiah | Pashchim Champaran | 801281 | Census 2011 (Nagar Parishad) | Renu Devi (BJP), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Bettiah AC = CD Block Bettiah. |
| Deoria | Deoria | 801175 | Census 2011 (NPP) | Shalabh Mani Tripathi (BJP), 2022 | Delimitation: ECI Delimitation Order 2008 Table-A (UP), 337-Deoria = KCs 1-Gauribazar, 6-Deoria, Gauribazar NP & Deoria MB of 1-Deoria Tehsil. |
| Gopalganj | Gopalganj | 801327 | Census 2011 (Nagar Parishad) | Subhash Singh (BJP), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Gopalganj AC = CD Blocks Thawe & Gopalganj. |
| Siwan | Siwan | 801329 | Census 2011 (Nagar Parishad) | Mangal Pandey (BJP), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Siwan AC = CD Block Siwan incl. NP Siwan. |
| Barauli | Gopalganj | 801328 | Census 2011 (NP) | Manjeet Kumar Singh (JD(U)), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Barauli AC = Barauli CD Block + Barauli NA. |
| Areraj | Purba Champaran | 801286 | Census 2011 (NP) | Raju Tiwari (Lok Janshakti Party (Ram Vilas)), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Govindganj AC = CD Blocks Paharpur & Areraj. Areraj town has no AC of its own name; it falls in Govindganj. |
| Motihari | Purba Champaran | 801285 | Census 2011 (Nagar Parishad) | Pramod Kumar (BJP), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Motihari AC = CD Block Motihari incl. NP Motihari + Piprakothi. |
| Kesaria | Purba Champaran | 801287 | Census 2011 (NP) | Shalini Mishra (JD(U)), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Kesaria AC = CD Block Kesaria. |
| Sahebganj | Muzaffarpur | 801321 | Census 2011 (NP) | Raju Kumar Singh (BJP), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Sahebganj AC = CD Block Sahebganj. |
| Chapra | Saran | 801333 | Census 2011 (Nagar Parishad) | Chhoti Kumari (BJP), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Chapra AC = Chapra (M) of Chapra CD Block. |
| Muzaffarpur | Muzaffarpur | 801324 | Census 2011 (M Corp.) | Ranjan Kumar (BJP), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Muzaffarpur AC = Muzaffarpur M Corp. of Musahari CD Block. |
| Lalganj | Vaishali | 801337 | Census 2011 (NP) | Sanjay Kumar Singh (BJP), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Lalganj AC = CD Blocks Lalganj & Bhagwanpur. |
| Sonepur | Saran | 801336 | Census 2011 (NP) | Vinay Kumar Singh (BJP), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Sonepur AC = CD Blocks Dighwara & Sonepur. |
| Hajipur | Vaishali | 801338 | Census 2011 (Nagar Parishad) | Awadhesh Singh (BJP), 2025 | Delimitation: ECI Delimitation Order 2008 Table-A (Bihar), Hajipur AC = CD Block Hajipur. |

## 7. District livelihoods (Census 2011, main+marginal workers)

| District | Urban % | Cultivators % | Agri labourers % | Household industry % | Other workers % | Plain language |
|---|---|---|---|---|---|---|
| Mahrajganj | 5.02 | 23.1 | 53.6 | 4.3 | 19.0 | Farming dominates — agricultural labourers over half, cultivators nearly a quarter; other work under a fifth. |
| Gorakhpur | 18.83 | 18.9 | 33.7 | 6.1 | 41.3 | Mixed livelihoods — other work the largest share at two-fifths, agricultural labourers a third; cultivators under a fifth. |
| Kushinagar | 4.72 | 23.8 | 47.3 | 5.1 | 23.8 | Farming dominates — agricultural labourers nearly half, cultivators nearly a quarter; other work nearly a quarter. |
| Deoria | 10.22 | 27.2 | 33.2 | 5.8 | 33.9 | Mixed — other work and agricultural labourers each about a third, cultivators over a quarter. |
| Pashchim Champaran | 9.99 | 14.7 | 67.5 | 2.6 | 15.1 | Farming dominates — agricultural labourers over two-thirds, the most farm-labour-dominated district in the file; cultivators under a sixth. |
| Purba Champaran | 7.87 | 20.1 | 60.9 | 2.7 | 16.4 | Farming dominates — agricultural labourers three-fifths, cultivators a fifth; other work under a sixth. |
| Muzaffarpur | 9.86 | 17.7 | 49.7 | 4.2 | 28.4 | Farming dominates — agricultural labourers half, other work over a quarter; cultivators under a fifth. |
| Gopalganj | 6.35 | 28.7 | 46.5 | 3.6 | 21.2 | Farming dominates — agricultural labourers nearly half, cultivators over a quarter; other work a fifth. |
| Siwan | 5.49 | 28.4 | 40.4 | 3.3 | 27.9 | Farming dominates — agricultural labourers two-fifths, cultivators over a quarter; other work over a quarter. |
| Saran | 8.94 | 22.3 | 47.4 | 4.1 | 26.2 | Farming dominates — agricultural labourers nearly half, cultivators over a fifth; other work over a quarter. |
| Vaishali | 6.67 | 24.1 | 47.4 | 3.5 | 25.1 | Farming dominates — agricultural labourers nearly half, cultivators nearly a quarter; other work a quarter. |

## 8. Gaps and open items

- **15 towns have no coordinate** (§3a) — corridor status formally unverified.
  Three are Pashchim Champaran CTs under Bettiah/Bairia CD blocks (Tola
  Mansaraut, Kargahia Purab, Hat Saraiya), so they are likely ~18 km out like
  Bettiah; the rest are in districts/towns far from the river, but that is an
  inference, not a measurement.
- **Sahebganj coordinate is weak** (§5) — administrative point only.
- **Siswa Bazar point discrepancy** (§3) — Nominatim 14.96 km vs Wikipedia
  43.42 km; out either way, but the true town point is unverified.
- **Provisional centreline** (§1) — 301.7 km OSM chain vs ~445 km published
  for the Indian stretch; the river worker owns the final line, and distances
  here will shift if the line moves.
- **Gorakhpur at 69.99 km** is the furthest flagged inclusion in the project
  so far; its justification (division HQ + largest city in the basin's UP
  reach) is on the row.
- **Valmiki Nagar has no Census row** (§3b) — the river's entry town cannot be
  given a population from Census 2011.
- **Nepal stretch unmonitored** — no Nepal-side towns in the file.
- **No MLA blanks:** all 20 MLAs verified in ≥2 MyNeta sorts.
