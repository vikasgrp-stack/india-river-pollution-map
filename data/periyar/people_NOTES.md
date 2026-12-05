# Periyar — people (towns): notes

Built 28 Nov 2026. Files: `people.csv` + `people.geojson` (15 rows),
build script `work/build_people_periyar.py`, district source
`work/district_pca_populationindia.json`.

## Headline numbers

- **15 towns**, downstream order, Vandiperiyar → Kochi.
- **Census 2011 population sum: 1,077,284** (town-proper rows only; no
  district figure substituted anywhere). Kochi alone is 633,553 (59%).
- **Featured = True for exactly 6:** Kochi, Aluva, Eloor, Perumbavoor,
  Kothamangalam, Kalady.
- **MLAs verified for all 15 rows — Kerala Assembly Election 2026,
  10 distinct constituencies**, parties INC 10 rows / Kerala Congress
  3 / IUML 2, election year 2026 for every row.
- **States:** Kerala only (Idukki 2 towns, Ernakulam 13 towns).
- **Areas:** 12 towns have one; 3 are blank (Kalady, Eloor, Kochi —
  see Gaps). Densities are computed only where an area is stated.
- Sex ratios 995–1092; literacy 84.63–97.9% (Neriamangalam 84.63% is
  crude — flagged); urban+rural = 100% for all rows; livelihoods
  percentages sum to ~100% for all rows; no empty cells except
  area/density.

## Inclusion rule

Towns on the Periyar main stem, plus named tributary / near-bank towns,
each with a Census 2011 row (town, CT, or village — stated in
`population_basis`, never silently substituted).

- **Main stem:** Vandiperiyar, Neriamangalam, Kothamangalam,
  Perumbavoor, Malayattoor, Kalady, Aluva, Cheranalloor, Kalamassery,
  Eloor, North Paravur, Kochi.
- **Tributary towns (stated as such in notes):** Thodupuzha (on the
  Thodupuzha River → Muvattupuzha River → Periyar) and Muvattupuzha
  (on the Muvattupuzha River, a Periyar tributary).
- **Near-bank town:** Angamaly (just north of the Periyar; the
  Manjally River crosses its west side).
- **Edayar is NOT a separate row:** Edayar is the industrial area
  within/around Eloor, not a Census town; it is covered in the Eloor
  notes field.

Excluded with reasons: Kadungalloor CT (39,666) and Alangad CT
(47,329) — large census towns in the lower basin but set back from the
main stem and already represented by their neighbours Eloor /
Kalamassery / North Paravur; Edathala CT (77,811), Choornikkara CT
(43,207), Kottuvally CT (42,922), Kakkanad CT (25,531) — Kochi-UA
infill CTs not on the river; Kumily (30,276) — Periyar-basin village
in the high ranges but on the Kumily–Thekkady road, not on the river;
Kuttampuzha, Kuttamangalam, Kodanad, Koovappady, Vazhakulam — riverside
villages without a distinguishing Census-town row in this layer
(Kodanad is the Periyar's elephant-camp bank opposite Malayattoor and
could be added later as a village row).

## Per-town table

Population = Census 2011, town-proper (basis in brackets). Literacy =
effective (age 7+) unless flagged.

| Town | Pop. 2011 | Basis | Literacy % | MLA (2026) | Party | Constituency |
|---|---|---|---|---|---|---|
| Vandiperiyar | 22,978 | village | 86.39 | Adv. Cyriac Thomas | INC | Peerumade |
| Neriamangalam | 15,994 | village | 84.63 * | Shibu Theckumpuram | Kerala Congress | Kothamangalam |
| Kothamangalam | 38,837 | M | 95.96 | Shibu Theckumpuram | Kerala Congress | Kothamangalam |
| Thodupuzha | 52,045 | M | 95.60 | Apu John Joseph | Kerala Congress | Thodupuzha |
| Muvattupuzha | 30,397 | M | 96.11 | Dr. Mathew Kuzhalnadan | INC | Muvattupuzha |
| Perumbavoor | 28,110 | M | 96.01 | Manoj Moothedan | INC | Perumbavoor |
| Malayattoor | 14,494 | village | 94.46 | Roji M. John | INC | Angamaly |
| Kalady | 20,380 | CT | 95.02 | Roji M. John | INC | Angamaly |
| Angamaly | 33,465 | M | 96.47 | Roji M. John | INC | Angamaly |
| Aluva | 22,428 | M | 97.90 | Anwar Sadath | INC | Aluva |
| Cheranalloor | 30,594 | CT | 97.52 | T. J. Vinod | INC | Ernakulam |
| Kalamassery | 71,038 | M | 95.87 | Adv. V. E. Abdul Gafoor | IUML | Kalamassery |
| Eloor | 31,468 | CT | 96.78 | Adv. V. E. Abdul Gafoor | IUML | Kalamassery |
| North Paravur | 31,503 | M | 96.75 | Adv. V. D. Satheesan | INC | Paravur |
| Kochi | 633,553 | M Corp.+OG | 97.31 | T. J. Vinod | INC | Ernakulam |

\* Neriamangalam literacy: crude vs effective basis NOT confirmed
(see Gaps). All other literacy figures are effective (age 7+).

Notes on the population rows:
- Kochi uses M Corp. + OG (633,553; M 312,358 / F 321,195). M Corp.
  alone is 601,574 per Kudumbashree/citypopulation.de but 602,046 per
  census2011.co.in — a 472-person discrepancy between secondary
  sources — so neither M-Corp-only figure is used. The UA is
  2,119,724 — NOT used (it is recorded only as
  `urban_agglomeration_2011` in population.json for reference).
- Perumbavoor M 28,110 (M 13,775 / F 14,335); the separate Perumbavoor
  CT (9,185) is a different Census row, not added.
- Vandiperiyar: the Census village name is **Periyar** (code 628109);
  "Vandiperiyar" is the town/post-office name used in the file.
- Cheranalloor: Census spells it **Cheranallur** (code 628009).
  There is a second Cheranalloor in Kunnathunad taluk near Koovappady
  (10.176N, 76.473E) — this row is the western, Kanayannur-taluk one.
- North Paravur: Census town name is **Paravur** (code 803287).

## Sources

- **Populations:** Census 2011 town figures via citypopulation.de
  (Ernakulam and Idukki district pages, fetched 28 Nov 2026),
  cross-checked against census2011.co.in town/village pages and
  Wikipedia town pages. Full M/F, literacy and town codes are encoded
  in `work/build_people_periyar.py`.
- **Literacy / sex ratio:** populationindia.com Kerala towns
  directory (fetched 28 Nov 2026) for the 12 towns/CTs; village
  literacy from census2011.co.in village pages (Malayattoor 94.46%,
  Periyar/Vandiperiyar 86.39%). Town codes: Kochi 803288, Aluva
  803286, Angamaly 803285, Cheranallur 628009, Eloor 627992, Kalady
  (Ernakulam) 627971, Kalamassery 803289, Kothamangalam 803292,
  Muvattupuzha 803291, Paravur 803287, Perumbavoor (M) 803284,
  Thodupuzha 803293.
- **District data (urban/rural split, livelihoods):**
  `work/district_pca_populationindia.json` (2 districts). Urban%:
  Ernakulam 68.07, Idukki 4.69. Worker counts (main+marginal):
  Ernakulam — cultivators 50,423, agri labourers 71,391, household
  industry 23,976, other 1,103,553 (total 1,249,343); Idukki —
  cultivators 100,917, agri labourers 145,698, household industry
  6,888, other 262,860 (total 516,363). Source: Kerala Labour
  Department district-wise main-workers table + Census 2011 district
  PCA via dataofindia.com / indiaindata.online district profiles.
- **Coordinates:** Wikipedia geocoordinates API for 13 towns;
  Nominatim (OpenStreetMap) for 2 — Malayattoor village node
  (10.18629, 76.50394) and Cheranalloor (10.06897, 76.2834 — a
  bus-stop point on Cheranallur Road inside the panchayat; no
  Wikipedia coordinates exist for it). GeoJSON lon range
  76.23–77.0906, lat range 9.57–10.196.

## MLA verification — 2026, not 2021 (read this first)

The task brief said "Kerala Assembly election 2021 winners — MyNeta
Kerala 2021". That instruction is **stale**: Kerala held its next
Assembly election on **9 April 2026, results declared 4 May 2026**
(UDF won 102 of 140; V. D. Satheesan became Chief Minister on
18 May 2026). The 2021 winners are no longer the sitting MLAs in
most of these seats, so this file uses the **2026 winners** (election
year 2026 in every row) and records the 2021 winners below for
reference. Using 2021 would have put wrong names against 6 of the 10
constituencies.

- **MyNeta Kerala 2026 winners list** (`work/myneta_kerala2026_rows.json`,
  122 rows; `work/myneta_kerala2026_winners.html` + alternate sorts
  `work/myneta_kerala2026_sort_{criminal,party,edu}.html`): 10 of the
  11 constituencies found (default sort alone gave only 6 — the
  alternate sorts filled Ernakulam, Kothamangalam, Perumbavoor and
  Thodupuzha).
- **Peerumade (the 11th):** MyNeta's 2026 table is missing that row
  in every sort (the same every-9th-row serving gap seen in the
  Narmada MyNeta tables). Winner verified instead from ECI 2026
  results via Data of India / IndiaVotes / MapsOfIndia compilations,
  all agreeing: **Adv. Cyriac Thomas, INC, 69,672 votes, margin
  27,634 over K. Salimkumar (CPI)**; also ADR's Kerala 2026 analysis
  (8 June 2026) lists Peerumade winner Adv. Cyriac Thomas, INC,
  69,672 votes. The ECI 2021 notification PDF
  (`raw/eci_kerala2021_notification.pdf`) was fetched as well but is
  NOT used for MLAs — it is kept only as the 2021 cross-check.
- **Cross-checks:** Data of India 2026 every-constituency table
  agrees on Perumbavoor (Manoj Moothedan, INC), Muvattupuzha
  (Mathew Kuzhalnadan, INC), Kothamangalam (Shibu Theckumpuram, KC),
  Thodupuzha (Apu John Joseph, KC); Niyamasabha 16th KLA members list
  (Oct 2026) agrees on Kalamassery (V. E. Abdul Gafoor), Thodupuzha
  (Apu John Joseph), Perumbavoor (Manoj Moothedan), Muvattupuzha
  (Mathew Kuzhalnadan).

2021 winners (for reference only — NOT in the CSV): Peerumade
Vazhoor Soman (CPI); Kothamangalam Antony John (CPI(M)); Thodupuzha
P. J. Joseph (Kerala Congress); Muvattupuzha Mathew Kuzhalnadan
(INC — re-elected 2026); Perumbavoor Eldhose P. Kunnappillil (INC);
Angamaly Roji M. John (INC — re-elected 2026); Aluva Anwar Sadath
(INC — re-elected 2026); Kalamassery P. Rajeeve (CPI(M)); Paravur
V. D. Satheesan (INC — re-elected 2026, now CM); Ernakulam
T. J. Vinod (INC — re-elected 2026); Kochi K. J. Maxy (CPI(M)).

Constituency mappings (Delimitation Order 2008):
- Vandiperiyar/Periyar village in **Peerumade** (92). Neriamangalam
  and Kothamangalam town in **Kothamangalam** (87). Thodupuzha in
  **Thodupuzha** (90). Muvattupuzha in **Muvattupuzha** (86).
  Perumbavoor in **Perumbavoor** (74). Malayattoor, Kalady and
  Angamaly in **Angamaly** (75). Aluva in **Aluva** (76). Eloor and
  Kalamassery in **Kalamassery** (77). Cheranalloor panchayat in
  **Ernakulam** (82). North Paravur in **Paravur** (78).
- Kochi city spans 3 seats; **Ernakulam** is shown as the city-centre
  seat, with the other two named in the Kochi notes field: Kochi
  (Mohammed Shiyas, INC, 2026) and Thrippunithura (2026 winner not
  verified in this layer).

Party labels: INC, IUML (= Indian Union Muslim League, MyNeta's full
form), Kerala Congress (MyNeta's form; also written KC/KEC elsewhere).

## Traps caught — do not re-introduce

- **Kochi 677,381** (Wikipedia infobox "Metropolis") matches no
  Census 2011 unit — do not use. **Kochi 601,574 vs 602,046**: two
  secondary sources disagree by 472 on the M-Corp-only figure; the
  file uses the unambiguous M Corp. + OG row (633,553) instead.
- **Kalamassery 70,776** (Wikipedia infobox) is wrong; correct is
  71,038. **Thodupuzha 325,951** is the taluk, not the town (52,045).
- **Kalady:** two Census towns share the name — Ernakulam 20,380
  (code 627971, this row) vs Malappuram 25,872 (code 627562).
  censusindia2011.com's Kalady headline (22,428) is Aluva's figure
  copied in error; its Angamaly headline (22,428) is the same error.
- **Eloor:** censusindia2011.com's headline 47,329 is Alangad CT's
  figure copied in error (its ward row correctly says 31,468);
  Wikipedia's urban-local-bodies list gives 25,297 for a different
  (municipality) boundary.
- **Malayattoor:** censusindia2011.com gives 14,253 (wrong unit);
  correct is 14,494 (census2011.co.in, villageinfo.in, mapsofindia,
  Kerala land-revenue portal).
- **North Paravur 31,493** in Wikipedia's urban-local-bodies list is
  a 10-person list typo; correct is 31,503.
- **Perumbavoor CT 9,185** is a separate Census row from Perumbavoor
  (M) 28,110 — do not add them.
- **2021 MLAs are stale** (see above) — Kalamassery, Kothamangalam,
  Thodupuzha, Perumbavoor, Peerumade and Kochi all changed hands in
  2026. Do not "correct" the 2026 names back to 2021.
- **Cheranalloor:** two places share the name in Ernakulam district;
  this row is the western (Kanayannur) one, code 628009.

## Gaps

- **Neriamangalam literacy (84.63%)** — crude (literates/total
  population) vs effective (age 7+) basis NOT confirmed; flagged in
  the table above and in the CSV notes field. (Children 0-6 = 1,581
  per onefivenine.com would imply ~93.9% effective, but the literates
  count itself is secondary-sourced, so no effective figure is
  computed.)
- **Town areas: 3 of 15 blank** — Kalady (no published area found for
  the CT row), Eloor (10.71 km² CT vs 14.21 km² municipality —
  unresolved conflict), Kochi (94.88 km² is the M Corp. area, not the
  M Corp. + OG area used here).
- **Cheranalloor coordinates** are a Nominatim bus-stop point inside
  the panchayat, not a centroid — the best available point source.
- **Thrippunithura 2026 winner** not verified in this layer (named
  only as Kochi's third seat in the Kochi notes field).
- **populationindia.com returns 403 to curl** — its directory page
  was fetched with the browser tool; town codes and literacy values
  are encoded in `work/build_people_periyar.py` so they are
  reproducible without re-fetching.
