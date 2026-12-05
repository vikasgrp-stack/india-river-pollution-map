# Tapi — TOWNS/PEOPLE layer: notes

Built 2026-11-28. Output: `people.csv` (38 towns), built by
`build_people_tapi.py` (re-run: `python3 build_people_tapi.py`).
Header is byte-identical to `../../mahanadi/people.csv` (CRLF).
**Census 2011 population sum: 6,222,517. MLAs verified 38/38.**
Featured (8): Multai, Betul, Burhanpur, Bhusawal, Jalgaon, Nandurbar,
Vyara, Surat. No blank cells — every row has population, area,
literates, MLA and coordinates.

## 1. Sources

- **Population / M / F / children 0–6 / literates / area:** Census 2011
  Primary Census Abstract, DCHB Part B town tables, downloaded from
  NADA (censusindia.mha.gov.in). PDFs + text extracts in `raw/dchb/`:
  Surat (cat 423), Jalgaon (797), Nandurbar (813), Tapi (421), Dhule
  (789), Betul (683), Khandwa (721). Burhanpur Part B (cat 689) is a ZIP
  of .xls tables (`raw/dchb/burhanpur_zip/`), so the three Burhanpur
  towns' PCA comes from populationindia.com town pages, cross-checked
  against the DCHB Town Release xlsx (MP 2300) populations, which match
  exactly. Areas cross-checked against the Town Release xlsx files
  (MP 2300, Maharashtra 2700, Gujarat 2400) in `raw/dchb/`.
- **Cross-check:** populationindia.com town pages (31 towns,
  `raw/populationindia_towns/`, parsed to `raw/towns_parsed.json`)
  vs DCHB Part B (`raw/partb_pca.json`): **0 mismatches** on
  population / M / F / children / literates across the 25 towns present
  in both sources. populationindia began returning 403 (Cloudflare)
  after ~40 fetches on 2026-11-28, so Hajira (802630) and Shahade
  (802641) were never fetched there — DCHB Part B supplied them.
- **District urban% and worker shares:** populationindia.com district
  pages (Census 2011 PCA, main+marginal workers), parsed to
  `raw/districts_parsed.json`. Livelihoods are the 4-category
  district shares, same structure as Mahanadi.
- **Villages:** Nizar village PCA from the Gujarat DCHB Village Release
  xlsx (`raw/dchb/DH_2011_DCHB_Village_Release_2400_Gujarat.xlsx`)
  and Tapi Part B text.
- **MLAs:** MyNeta winners lists (myneta.info), 5 sorts each, saved as
  HTML in `raw/` and parsed to `raw/myneta_maharashtra2024_rows.json`
  (286 regular + 2 by-election rows), `raw/myneta_mp2023_rows.json`
  (230 + 4 by-election rows), `raw/myneta_gujarat2022_rows.json`
  (182 + 8 by-election rows). **By-elections checked: none affects a
  Tapi town** (MP: Datia, Amarwara, Vijaypur, Budhni; MH: Rahuri,
  Baramati; GJ: Porbandar, Manavadar, Khambhat, Vaghodia, Vijapur, Kadi,
  Manjalpur, Vav).
- **Constituency mapping:** ECI Delimitation Order No. 33 (Gujarat)
  2008 (`raw/eci_gujarat_delimitation2008.pdf` + `.txt`); CEO
  Maharashtra Delimitation Notification Order No. 21, 2006, Table-A
  (read as search-result text — the PDF download failed twice:
  Wayback returned an HTML wrapper, `raw/eci_maharashtra_delimitation2008.pdf`
  and `raw/mh_delim.pdf` are 4,695-byte HTML wrappers, NOT PDFs, do not
  use them); ECI Delimitation Order 2008, Madhya Pradesh Table-A
  (`raw/mp_delimitation_betul_extract.txt`).
- **Coordinates:** Wikipedia API (`raw/wikipedia_geocode.json`,
  `raw/wikipedia_coordinates.json`), Nominatim, citypopulation.de map
  centres, mapsofindia.com. See §5 for traps.
- **River line:** `../river/tapi_river.geojson` (OSM relation 6048892,
  978 simplified points, 792.9 km). Distances are haversine
  point-to-segment from the town point to the centreline, computed in
  `raw/final_distances.json`. The 10 km corridor buffer is in
  `../river/tapi_corridor_buffer.geojson`.

## 2. Inclusion rule and flagged towns

Include every town whose centre point is within 10 km of the Tapi
centreline, plus four flagged district-headquarter towns that fail the
10 km test but are needed by the drains/STPs/WQ layers (Mahanadi
Raipur precedent — flagged in the notes, not presented as river towns):

| Town | Dist (km) | Basis |
|---|---|---|
| Jalgaon | 12.16 | District HQ, on the Girna |
| Betul | 15.71 | District HQ |
| Nandurbar | 16.19 | District HQ, south of the river |
| Vyara | 16.21 | Tapi district HQ, on the Mindhola |

All other included towns are ≤ 10 km: Kandari 0.64, Amboli 0.64,
Hajira 0.85, Burhanpur 1.02, Surat 1.44, Mora 1.67, Bhusawal 2.19,
Shahpur 2.26, Nepanagar 2.48, Limla 2.78, Bhurivel 2.78, Ukai 3.82,
Nizar 3.96, Talode 4.00, Bharthana Kosad 4.01, Ichchhapor 4.75,
Varangaon 5.58, Sayan 5.74, Makranifali 6.33, Yawal 6.58, Akkalkuwa
6.76, Nimbhore Budruk 7.37, Khapar 7.73, Mandvi 8.02, Shirpur-Warwade
8.09, Dondaicha-Warwade 8.55, Raver 8.68, Vareli 9.02, Athner 9.04,
Savda 9.16, Multai 9.38, Songadh 9.41, Tarsadi 9.44, Kadodara 9.71.

Note: these are town-centre-to-centreline distances. A town whose
centre is just over 10 km may still have built-up area inside the
corridor; the decisions below are on the centre point, stated
explicitly so the coordinator can revisit them.

## 3. Towns considered and EXCLUDED (with measured distance)

- **Baben (CT) 10.03 km** — the closest exclusion, 0.03 km over the
  line; sources disagree (citypopulation 11.75 km vs mapsofindia
  10.03 km), so it is excluded on both readings but flagged as
  borderline. In Palsana taluka; would be Bardoli (SC).
- **Chopda (M Cl) 10.39 km** — Wikipedia: "Tapi … is approximately
  10 km away from Chopda"; the town is on the Ratnavati River.
- **Shahade (M Cl) 10.81 km** — Census spelling "Shahade".
- **Faizpur (M Cl) 11.06 km** — a Tapi-side town in Yawal tehsil, but
  its municipal centre measures 11.06 km; would be Raver AC.
- **Kim (CT) 11.07 km**; **Chalthan (CT) 11.57 km**; **Uchchhal
  (village) 11.95 km** — a Tapi-side village at the Maharashtra–
  Gujarat border, but its point measures 11.95 km; would be Nizar (ST).
- **Bardoli (M) 12.34 km** — taluka HQ, but on the Mindhola, not the
  Tapi; would be Bardoli (SC).
- **Pardi Kanade (CT) 12.97 km**; **Betul-Bazar (NP) 13.73 km**;
  **Sachin (CT) 13.80 km**; **Sachin (INA) 13.95 km**; **Kansad (M)
  13.95 km**; **Amalner (M Cl) 13.91 km**; **Dharangaon (M Cl)
  14.09 km**; **Nawapur (M Cl) 15.15 km** — river town at the border,
  but its point is 15.15 km; would be Nawapur (ST), INC.
- **Bhainsdehi (NP) 16.38 km**; **Kosamba (CT) 16.92 km**;
  **Khandbara (CT) 19.91 km**; **Chicholi (NP) 22.20 km**;
  **Erandol (M Cl) 24.55 km**; **Amla (M) 25.34 km**; **Jamner (M Cl)
  28.13 km**; **Parola (M) 31.92 km** (its Assembly constituency was
  abolished in 2008 — that is why Parola never appears in MyNeta's
  Maharashtra 2024 winners list); **Vadfalya (CT) 33.79 km**;
  **Pandhana (NP) 34.03 km**; **Nijampur (CT) 37.17 km**; **Walwadi
  (CT) 38.54 km**; **Dhule (M Corp.) 39.84 km** — district HQ, too
  far; **Mahindale (CT) 41.18 km**; **Ghoda Dongri (CT) 41.81 km**;
  **Chhanera (NP) 42.89 km** (coordinate unresolved — Wikipedia
  21.623, 76.372 vs Nominatim town 21.969, 76.6936 differ by ~40 km;
  excluded on either reading); **Khandwa (M Corp.) 43.51 km** — a
  Narmada town, in the Narmada dataset, not the Tapi; **Sarni (M)
  44.76 km**; **Awadhan (CT) 44.86 km**; **Sakri (M Cl) 50.70 km**;
  **Pachora (M Cl) 52.03 km**; **Bhoura (CT) 52.18 km**; **Bhadgaon
  (M Cl) 54.19 km**; **Mundi (NP) 59.71 km**; **Chalisgaon (M Cl)
  79.70 km**; **Omkareshwar (NP) 94.07 km**.
- **Vadodara — EXCLUDED, not on the Tapi** (it is on the
  Vishwamitri), per the task brief.
- **Name collisions checked and rejected:** Songadh 516414 (Bhavnagar,
  6,027); Jalgaon 564969 (Ratnagiri, 6,480) and Jalgaon (Jamod) 802662
  (Buldana, 28,276); Mandvi 802446 (Kutch); the plain "Mandvi"
  Wikipedia page is Mandvi, Kutch.

## 4. MLA verification trail

All 38 rows carry a MyNeta-verified winner: 22 distinct MLAs across
22 constituencies (20 BJP, 2 Shiv Sena — Akkalkuwa's Amshya Fulji
Padvi and Savda's Chandrakant Nimba Patil; MyNeta labels the Shinde
faction simply "Shiv Sena" and UBT explicitly "Shiv Sena (Uddhav
Balasaheb Thackeray)", recorded exactly as MyNeta gives it).

### Abolished constituencies — the three traps
- **Songadh AC abolished 2008.** "SONGADH" occurs zero times in all
  five MyNeta Gujarat 2022 HTML files and zero times in the parsed
  rows. Songadh existed only 1962–2007 (AC 163, 1976 delimitation;
  last winner 2007 Vasava Prabubhai Nagarbhai, INC). ECI
  Delimitation Order No. 33 (Gujarat) 2008 proves the current
  mapping: **172 – Nizar (ST)** comprises Nizar Taluka, Uchchhal
  Taluka, and Songadh Taluka (Part) villages ending with "Songadh
  (M)". So **Songadh town, Nizar village and Uchchhal village are all
  in Nizar (ST)**, MLA Dr. Jayrambhai Chemabhai Gamit (BJP), 2022,
  verified via MyNeta and the Wikipedia Nizar AC page. Do NOT record
  a "Songadh (ST)" MLA.
- **Yawal AC abolished 2008.** Yawal town is now in **Raver** AC
  (MLA Amol Haribhau Jawale, BJP, 2024).
- **Parola AC abolished 2008.** That is why Parola never appears in
  MyNeta's Maharashtra 2024 winners list (286/288 seats present).

### Corrections made during the build
- **Savda → Muktainagar, NOT Raver.** Muktainagar AC (CEO
  Maharashtra Delimitation Table-A) comprises Raver Tehsil (Part) RC
  Khiradi, Savda and Savda (MC) + Muktainagar + Bodwad tehsils. MLA
  Chandrakant Nimba Patil (Shiv Sena), 2024.
- **Faizpur / Yawal / Raver → Raver AC.** Faizpur and Yawal share
  subdistrict code 03961 (Yawal tehsil); Raver AC comprises Yawal +
  Raver tehsils (Table-A 11), with Savda split off to Muktainagar.
- **Talode → Shahada (ST).** Shahada (ST) = Taloda Tehsil + Shahada
  Tehsil (Part) (Table-A 2).
- **Dondaicha-Warwade → Sindkheda.** The town is in Sindkheda
  tehsil (shown on the Sindkhede taluka map in the Datanet Sindkheda
  Assembly factbook); Sindkheda AC comprises Sindkheda tehsil. MLA
  Jaykumar Jitendrasinh Rawal (BJP), 2024.
- **Athner → Betul AC (delimitation-order reasoning, flagged).**
  Multai AC is "Multai Tehsil" ONLY (ECI Delimitation Order 2008,
  Table-A, `raw/mp_delimitation_betul_extract.txt`), so Athner town
  is not in Multai. Betul AC includes patwari circle 60.Athner of
  Athner RI Circle, Bhainsdehi Tehsil — the town shares the circle's
  name. No town-level AC list was found; this is recorded as
  delimitation-order reasoning, not a town-level list. MLA Hemant
  Vijay Khandelwal (BJP), 2023.
- **Shahpur (Burhanpur) → Burhanpur AC.** The town is in Burhanpur
  tehsil (subdistrict 03719); Burhanpur AC comprises Burhanpur
  tehsil. MLA Archana Chitnis (BJP), 2023.
- **Surat city spans 7 seats** (Surat East/West/North, Majura,
  Karanj, Olpad, Choryasi). **Surat West is recorded** (MLA Purnesh
  Modi, BJP, 2022) — the riverfront west bank / Adajan side, where
  the town point sits. The other six seats are noted in the row.
- **Gujarat mappings** (all from ECI Delimitation Order No. 33,
  2008): 171 Vyara (ST) = Vyara Taluka only; 157 Mandvi (ST) =
  Mandvi Taluka + Songadh Taluka (Part) incl. Ukai (CT) and Bhurivel;
  168 Choryasi = Choryasi Taluka (Part) incl. Mora, Hajira, Hajira
  (INA), Ichchhapor, Limla, Sachin (CT), Sachin (INA), Kansad, Pardi
  Kanade, Bharthana Kosad; 169 Bardoli (SC) = Bardoli Taluka (Part)
  incl. Baben and Bardoli (M) + Palsana Taluka (so Vareli, Kadodara
  are Bardoli (SC)); 155 Olpad = Olpad Taluka + Choryasi (Part) incl.
  Bharthana Kosad; 158 Kamrej = Kamrej Taluka (so Amboli, in Kamrej
  taluka per Surat Part B, is Kamrej); 156 Mangrol (ST) = Mangrol +
  Umarpada talukas (so Tarsadi, in Mangrol taluka, is Mangrol (ST)).
- **Maharashtra mappings** (CEO Maharashtra Delimitation Table-A):
  1 Akkalkuwa (ST) = Akkalkuwa + Akrani tehsils; 2 Shahada (ST) as
  above; 3 Nandurbar (ST) = Shahada Tehsil (Part) + Nandurbar Tehsil
  (Part) incl. Nandurbar (MC); 4 Nawapur (ST) = Nawapur Tehsil +
  Nandurbar Tehsil (Part); 10 Chopda (ST) = Chopda + Yawal (Part);
  11 Raver as above; 12 Bhusawal (SC) = Bhusawal Tehsil (so Bhusawal,
  Varangaon, Kandari, Nimbhore Budruk are Bhusawal (SC)); 13 Jalgaon
  City = Jalgaon Tehsil (Part) Jalgaon (M Corp.); 14 Jalgaon Rural =
  Jalgaon Tehsil (Part) + Dharangaon Tehsil; 20 Muktainagar as above.

## 5. Geocode traps caught

- **Shahpur (Burhanpur):** Wikipedia first hit is the Burhanpur
  district coordinate (21.31, 76.23) — wrong; Nominatim boundary
  point (21.2367, 76.2164) used.
- **Nandurbar:** Wikipedia district coordinate (21.3833, 74.3667) is
  ~13 km off; Nominatim city point (21.3638, 74.2411) used.
- **Bhusawal:** Nominatim first hit is the Bhusawal taluka relation
  centroid (20.9946, 75.8396), ~7 km off; Wikipedia used.
- **Tarsadi:** citypopulation.de map centre (21.47, 72.952) is ~40 km
  off (north Surat); Wikipedia "Tarasadi" (21.0957, 72.8225) used.
- **Walwadi / Mahindale:** Wikipedia first hits are Dhule city —
  wrong; citypopulation.de map centres used (both towns excluded,
  38.54 / 41.18 km).
- **Kandari:** Nominatim village point (20.9174, 75.6916) is a
  different Kandari ~18 km away — rejected. The PHC point on NH53 in
  Kandari, Bhusawal (21.0591, 75.8094) is used; it is an amenity
  point, not a town centroid — flagged in the row.
- **Mandvi:** the plain "Mandvi" Wikipedia page is Mandvi, Kutch
  (22.8333, 69.3556) — wrong; Mandvi, Surat district (21.15, 73.18)
  used.
- **Hazira:** Wikipedia (21.161, 72.664) vs Nominatim village
  (21.0956, 72.6466) differ by ~7 km; the Wikipedia point (INA/port)
  is used and the village point is recorded as the revenue-village
  alternative.
- **Nepanagar:** Wikipedia constituency-page coordinate (21.45,
  76.43) is the constituency point; Nominatim town point (21.4526,
  76.3912) used.
- **Multai:** an earlier recollection of longitude 78.98 was wrong;
  Wikipedia (21.77, 78.25) confirmed by Nominatim town point.
- **Chhanera:** Wikipedia (21.623, 76.372) vs Nominatim town
  (21.969, 76.6936) differ by ~40 km — unresolved; town excluded
  on either reading (42.89 km).
- **Chalthan / Baben:** Wikipedia vs Nominatim/mapsofindia differ by
  ~2 km / ~1.8 km — flagged; both towns excluded (11.57 / 10.03 km).
- **Kansad:** citypopulation.de (21.075, 72.879) used; Wikipedia
  "Kanakpur-Kansad" (21.0957, 72.8225) is a different/merged point.
  Town excluded (13.95 km).
- **Akkalkuwa / Khapar / Makranifali / Vadfalya / Khandbara /
  Amboli / Vareli / Pardi Kanade / Baben / Bharthana Kosad:** no
  Wikipedia/Nominatim town point — citypopulation.de map centre
  and/or mapsofindia.com used, flagged in `coord_source`.

## 6. Census traps and decisions

- **Surat population = 4,501,610, basis "Census 2011 (M Corp. +
  OG)".** Components: Surat (M Corp.) 4,467,797 + Surat (M Corp. +
  OG) (Part) 33,813 (populationindia: "The town total is our sum of 2
  separately published geographic parts"). Follows the Mahanadi
  precedent (Raipur, Sambalpur, Cuttack, Dhamtari, Choudwar all used
  +OG totals). Traps: Wikipedia infobox 4,467,797 is M Corp. alone;
  Surat Municipal Corporation's own site gives 4,466,826 (971
  fewer); Urban Agglomeration 4,591,246 must NOT be used.
- **Surat area = 375.30 km² (DCHB Part B town row, paired with the
  +OG population).** The Town Release xlsx gives 335.82 km² paired
  with the 4,467,797 M Corp.-alone population. The Part B row is
  internally consistent, so 375.30 is used and the 335.82 variant is
  recorded here.
- **Hajira (INA) vs Hajira village.** Wikipedia infobox "Hazira
  5,562 (2011)" IS the Census town figure — for **Hajira (INA)**,
  town code 802630, area 52.67 km². The 16,724 figure from
  village-listing sites is the **revenue village Hajira**, village
  code 524181, area 2,012.5 ha, Chorasi taluka — a different Census
  unit. The town row uses Hajira (INA) 5,562.
- **Shahada = Census spelling "Shahade (M Cl)"**, town code 802641,
  pop 61,376 — excluded (10.81 km).
- **Burhanpur population 210,886** — Wikipedia infobox 210,891 is
  WRONG (+5).
- **Tarsadi = Census spelling; Wikipedia "Tarasadi"** — same town.
- **Talode = Census spelling; also written Taloda.**
- **Nizar village** (code 524483, area 13.67 km² from 1,366.87 ha)
  is the only village row; Uchchhal village (524529, pop 4,180) is
  excluded (11.95 km).
- **Literates parser bug, caught and fixed.** The first Part B
  literates parse matched a workers-table line for two towns. The
  correct values were re-extracted from the SC/ST/Literates table
  (Table 2, first copy) and verified line-by-line in the Part B
  texts: **Sayan 11,484 (not 5,257)** — effective literacy 85.33%;
  **Amboli 4,201 (not 1,625)** — 81.12%. All other literates values
  were re-verified the same way (`raw/lit_tables.json`); the
  Shirpur-Warwade (57,600) and Dondaicha-Warwade (33,837) values
  were read manually because the town names wrap across lines in the
  Dhule Part B text. Betul-Bazar literates 7,947 (excluded town)
  also recovered.
- **Anomaly flags (DCHB-verified, same values in all three Part B
  repeats, recorded not smoothed):** Akkalkuwa — sex ratio 344,
  literacy 94.99% (male 97.1%, female 88.2%); Mora — sex ratio 253,
  literacy 96.10% (male 97.0%, female 92.0%); Limla — literacy
  97.61%. All three are small towns with heavily male, literate
  migrant-worker populations; the figures are internally consistent
  and are flagged in the rows.

## 7. Per-town Census codes and districts

| Town | Code | Status | District | State |
|---|---|---|---|---|
| Multai | 802339 | M | Betul | MP |
| Athner | 802334 | NP | Betul | MP |
| Betul | 802335 | M | Betul | MP |
| Shahpur | 802440 | NP | Burhanpur | MP |
| Burhanpur | 802439 | M Corp. | Burhanpur | MP |
| Nepanagar | 802441 | M | Burhanpur | MP |
| Raver | 802651 | M Cl | Jalgaon | MH |
| Yawal | 802648 | M Cl | Jalgaon | MH |
| Savda | 802650 | M Cl | Jalgaon | MH |
| Bhusawal | 802652 | M Cl | Jalgaon | MH |
| Kandari | 527149 | CT | Jalgaon | MH |
| Varangaon | 527150 | CT | Jalgaon | MH |
| Nimbhore Budruk | 527148 | CT | Jalgaon | MH |
| Jalgaon | 802653 | M Corp. | Jalgaon | MH |
| Talode | 802640 | M Cl | Nandurbar | MH |
| Akkalkuwa | 525193 | CT | Nandurbar | MH |
| Khapar | 525192 | CT | Nandurbar | MH |
| Makranifali | 525194 | CT | Nandurbar | MH |
| Nandurbar | 802642 | M Cl | Nandurbar | MH |
| Shirpur-Warwade | 802644 | M Cl | Dhule | MH |
| Dondaicha-Warwade | 802645 | M Cl | Dhule | MH |
| Nizar | 524483 | village | Tapi | GJ |
| Songadh | 802635 | M | Tapi | GJ |
| Ukai | 524716 | CT | Tapi | GJ |
| Bhurivel | 524717 | CT | Tapi | GJ |
| Vyara | 802636 | M | Tapi | GJ |
| Mandvi | 802628 | M | Surat | GJ |
| Amboli | 524162 | CT | Surat | GJ |
| Sayan | 523789 | CT | Surat | GJ |
| Vareli | 524260 | CT | Surat | GJ |
| Kadodara | 524261 | CT | Surat | GJ |
| Tarsadi | 802627 | M | Surat | GJ |
| Bharthana Kosad | 524203 | CT | Surat | GJ |
| Ichchhapor | 524204 | CT | Surat | GJ |
| Limla | 524205 | CT | Surat | GJ |
| Mora | 524206 | CT | Surat | GJ |
| Surat | 802629 | M Corp. + OG | Surat | GJ |
| Hajira | 802630 | INA | Surat | GJ |

Counts by state: Madhya Pradesh 6, Maharashtra 15, Gujarat 17.
By status: M 7, M Cl 8, M Corp. 2, M Corp. + OG 1, NP 2, CT 16, INA 1,
village 1.

## 8. Gaps and open items

- **No blank fields.** Every row has population, area, literates,
  MLA and coordinates — the biggest gap in the brief (towns with
  blank area/population) does not occur for this river.
- **Coordinate quality is uneven for the small CTs.** Kandari
  (amenity point), Akkalkuwa (constituency/map-centre point),
  Bharthana Kosad (citypopulation only), Vadfalya/Khandbara
  (excluded) rely on map-centre or amenity points rather than
  surveyed town centroids — recorded in `coord_source`, not hidden.
- **Athner → Betul AC** rests on delimitation-order reasoning (see
  §4), not a town-level AC list. If the coordinator finds a
  town-level list, it should confirm or correct this one row.
- **Surat's recorded seat is a judgement call** (Surat West; the
  city spans 7 seats). If the map's Surat point is treated as the
  old city, Surat East would be the alternative.
- **Baben (10.03 km)** is the closest exclusion and the two
  coordinate sources disagree by ~1.7 km; a re-measure against the
  corridor buffer polygon could flip it in.
- **Chhanera's coordinate is unresolved** (Wikipedia vs Nominatim
  differ by ~40 km) — excluded on either reading, but the trap is
  recorded for the next worker.
- **Maharashtra delimitation PDF was never saved** (CEO site curl
  exit 52; Wayback returned an HTML wrapper). The Table-A text used
  here came from search results; the PDF should be fetched for the
  file if the coordinator wants it on record.
- **Overpass API was at capacity** (502, twice, 2026-11-28) — the
  river centreline came from the river worker's file instead
  (`../river/tapi_river.geojson`, OSM relation 6048892); the failed
  responses are saved as `raw/osm_tapi_relation.json`,
  `raw/osm_tapi_ways.json`, `raw/osm_tapi_rel2.json`.
- **Khandwa is a Narmada town** (43.51 km) — it belongs to the
  Narmada dataset, not this one; do not add it on the brief's
  "Khandwa" mention alone.
