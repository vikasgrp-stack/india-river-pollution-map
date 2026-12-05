# Bharathapuzha — people (towns) NOTES

Short entry, Kerala. Built 29 Nov 2026. Builder: `work/towns/build_people_bharathapuzha.py`
(run from `data/bharathapuzha/work/towns/`; writes `people.csv`, `people.geojson`,
`district_pca_populationindia.json` in that directory; final copies live in
`data/bharathapuzha/`).

## Headline numbers

- **17 towns**: 14 in-corridor + 3 flagged basin towns (measured at assembly, 2026-11-29, against the 98.8 km OSM centreline; in-corridor Census sum 444,079).
- **Census 2011 population sum: 659,596** (town-proper figures only; no urban
  agglomeration / metro figure is used anywhere).
- **MLAs verified: 17/17**, all Kerala Assembly Election **2026** (polling 9 Apr 2026,
  results 4 May 2026), across 11 constituencies.
- **Featured: 7** — Palakkad, Ottappalam, Shoranur, Cheruthuruthi, Pattambi,
  Kuttippuram, Ponnani.
- **Areas blank for 7 CTs** (no published area matches the exact Census row — see Gaps).
- River context: Bharathapuzha, Kerala's second-longest river; Priority V in PRS 2025
  (stretch Pattambi–Kuttippuram; max BOD 3.9 — Annexure VIII stretch max = Pattambi location max, Annexure II; Kuttippuram 3.7 — no 0.2 discrepancy, see wq_NOTES.md),
  Priority IV in 2018 (BOD 6.6), delisted 2022, relisted 2025. 2 NWMP stations
  (Pattambi 2332, Kuttippuram 2331). No drain inventory exists; Ottappalam STP
  (1.50 MLD) is under construction (~60% complete, Mar 2026); no operational municipal STP.
  Guruvayur 3 MLD STP is NOT a Bharathapuzha plant — not attributed.

## Inclusion rule

A Census town/municipality is included when its centre lies within
10 km of the Bharathapuzha main stem, plus flagged basin towns that matter to the
river story. **Distances measured at assembly, 2026-11-29**, town-point to
centreline (point-to-segment on the simplified 158-pt OSM line, LAEA centred
76.2167E/10.7917N), independently re-measured by the coordinator — every figure
reproduces the river worker's fill_towns measurement exactly. **14 in-corridor**
(town point ≤10 km; Census sum 444,079) + **3 flagged**: Palakkad 11.31 km (just
outside — a point call; the town sits on the headwaters, Kannadipuzha/Kalpathipuzha
near Parli, not on the mapped main stem; its edge may straddle the buffer, test the
town polygon, not just the point), Mannarkkad 23.66 km, Perinthalmanna 19.67 km.
Towns on tributaries are NOT main-stem towns unless their routing to the
Bharathapuzha is verified (Mannarkkad is on the Kunthipuzha/Thuthapuzha;
Perinthalmanna's routing to the Thuthapuzha is unverified — both flagged, not
main-stem).

## Per-town table (all Census 2011; literacy = effective, age 7+)

| Town | District | Code | Pop | M / F | Literacy | Area km² | Sex ratio | MLA 2026 (constituency) | Status |
|---|---|---|---|---|---|---|---|---|---|
| Palakkad (M) | Palakkad | 803275 | 130,955 | 63,833 / 67,122 | 93.9% | 26.60 | 1052 | Ramesh Pisharody, INC (Palakkad) | FLAGGED basin (headwaters, 11.31 km) |
| Ottappalam (M) | Palakkad | 803274 | 53,792 | 25,359 / 28,433 | 94.62% | 32.7 | 1121 | Adv. K. Premkumar, CPI(M) (Ottappalam) | in-corridor (0.52 km) |
| Shoranur (M) | Palakkad | 803273 | 43,533 | 20,757 / 22,776 | 95.19% | 32.28 | 1097 | P. Mammikutty, CPI(M) (Shoranur) | in-corridor (0.55 km) |
| Vaniyamkulam-II (CT) | Palakkad | 627601 | 16,085 | 7,750 / 8,335 | 94.61% | — | 1075 | P. Mammikutty, CPI(M) (Shoranur) | in-corridor (3.65 km) |
| Cheruthuruthi (CT) | Thrissur | 627757 | 13,828 | 6,588 / 7,240 | 92.96% | — | 1099 | U R Pradeep, CPI(M) (Chelakkara) | in-corridor (0.60 km) |
| Thrithala (CT) | Palakkad | 627600 | 27,796 | 13,115 / 14,681 | 93.18% | — | 1119 | V. T. Balram, INC (Thrithala) | in-corridor (0.32 km) |
| Thirumittacode-II (CT) | Palakkad | 627602 | 12,855 | 6,000 / 6,855 | 90.72% | — | 1142* | V. T. Balram, INC (Thrithala) | in-corridor (1.09 km) |
| Pattambi (CT) | Palakkad | 627598 | 28,632 | 14,049 / 14,583 | 95.18% | 15.84 | 1038 | Muhammed Muhassin, CPI (Pattambi) | in-corridor (1.17 km) |
| Ongallur-I (CT) | Palakkad | 627597 | 16,998 | 8,310 / 8,688 | 93.7% | 15.31 | 1045 | Muhammed Muhassin, CPI (Pattambi) | in-corridor (2.30 km) |
| Ongallur-II (CT) | Palakkad | 627596 | 26,273 | 12,924 / 13,349 | 92.21% | 16.37 | 1033 | Muhammed Muhassin, CPI (Pattambi) | in-corridor (2.30 km) |
| Muthuthala (CT) | Palakkad | 627599 | 24,861 | 11,815 / 13,046 | 93.91% | — | 1104 | Muhammed Muhassin, CPI (Pattambi) | in-corridor (4.66 km) |
| Kuttippuram (CT) | Malappuram | 627537 | 25,750 | 12,120 / 13,630 | 94.53% | — | 1125 | Prof. Abid Hussain Thangal, IUML (Kottakkal) | in-corridor (0.77 km) |
| Irimbiliyam (CT) | Malappuram | 627538 | 30,635 | 14,557 / 16,078 | 93.94% | — | 1104 | Prof. Abid Hussain Thangal, IUML (Kottakkal) | in-corridor (2.34 km) |
| Edappal (CT) | Malappuram | 627563 | 32,550 | 15,113 / 17,439 | 95.01% | 22.2 | 1154 | Adv. V. S. Joy, INC (Thavanur) | in-corridor (5.37 km) |
| Ponnani (M) | Malappuram | 803272 | 90,491 | 42,627 / 47,864 | 90.00% | 24.82 | 1123 | K. P. Noushad Ali, INC (Ponnani) | in-corridor (2.86 km, mouth) |
| Mannarkkad (Mannarkad-I CT) | Palakkad | 627627 | 34,839 | 16,658 / 18,181 | 92.58% | 33.01 | 1091 | Adv. N. Samsudheen, IUML (Mannarkkad) | FLAGGED tributary (Kunthipuzha, 23.66 km) |
| Perinthalmanna (M) | Malappuram | 803270 | 49,723 | 23,542 / 26,181 | 95.28% | 34.41 | 1112 | Najeeb Kanthapuram, IUML (Perinthalmanna) | FLAGGED basin (Thuthapuzha valley, 19.67 km) |

\* Thirumittacode-II sex ratio is an exact .5 case (6,855/6,000 = 1,142.5).
Python `round()` (banker's rounding, the Brahmani/Periyar convention) gives 1142;
half-up rounding would give 1143.

District context (Census 2011): Palakkad district 2,809,934 (urban 24.09%);
Malappuram 4,112,920 (urban 44.18%); Thrissur 3,121,200 (urban 67.17%).
District livelihoods (main+marginal workers, Census 2011 PCA): Palakkad —
cultivators 6.5%, agricultural labourers 24.0%, household industry 2.4%, other
work 67.1%; Malappuram — 5.4% / 11.1% / 1.7% / 81.8%; Thrissur — 3.8% / 6.7% /
2.5% / 86.9%. Carried on every town row in that district (see `livelihoods`
JSON column and `district_pca_populationindia.json`).

## MLA verification method

- **Election year = 2026 (confirmed, not assumed).** Kerala held its Assembly
  election 9 Apr 2026, results declared 4 May 2026 (UDF won 102 of 140;
  V. D. Satheesan became Chief Minister 18 May 2026). The 2021 winners are
  stale and are NOT used. All 17 MLAs were verified 29 Nov 2026 against
  IndiaVotes (MLA list as of 27 Nov 2026), MapsOfIndia 2026 results table,
  TopAnalytica (ECI source), Entri winners list, Data of India seat pages,
  and ECI Gazette Notification No. 308/KL-LA/2026 dated 5 May 2026.
- Constituency mappings from the Delimitation Order 2008 Table-A (final order,
  CEO Kerala PDF — not a draft). Margins where recorded: Palakkad 13,147;
  Ottappalam 26,777; Shoranur 16,517; Thrithala 8,385; Pattambi 9,442;
  Ponnani 13,267; Mannarkkad 25,903; Perinthalmanna 32,431; Thavanur 14,647;
  Chelakkara 29,386 (U R Pradeep 76,073 votes).
- Party-label normalization: IndiaVotes "CPM" → CPI(M); "IUML_ABBR1" → IUML.
- **Chelakkara correction (the one mapping this build had to fix):**
  Cheruthuruthi is in 61-Chelakkara (SC) via Vallathol Nagar panchayat
  (listed as "Vallatholenagar" in the Order) — NOT Wadakkanchery. The
  65-Wadakkanchery extent names only Adat, Avanur, Kaiparamba, Kolazhy,
  Mulamkunnathukavu, Tholur (Thrissur taluk) and Mundathikode, Wadakkanchery,
  Thekkumkara (Thalappilly taluk). Cheruthuruthi = Vallathol Nagar (same
  place, Kerala land-revenue portal). Corroborated by the CPI(M)
  Cheruthuruthy local committee campaigning for the Chelakkara candidate
  U. R. Pradeep in 2026.
- Other mapping corrections in this build: Edappal is in 47-Thavanur, NOT
  Ponnani; Kuttippuram/Irimbiliyam are in 46-Kottakkal (the Kuttippuram AC
  was abolished in the 2008 delimitation, last election 2006);
  Vaniyamkulam-II is in 51-Shornur; Ongallur-I/II and Muthuthala are in
  50-Pattambi.

## Sources

- Populations, M/F, effective literacy: populationindia.com Kerala towns
  directory (town Census code + effective literacy age 7+ + households),
  cross-checked against census2011.co.in town pages, census360.in
  (Malappuram district towns), citypopulation.de district/town pages, and
  khulee.com (Edappal M/F 15,113/17,439).
- Literacy confirmed arithmetically where literates + children 0–6 are both
  known: Ottappalam 45,486/48,071 = 94.62%; Pattambi 23,888/25,098 = 95.18%;
  Ponnani 70,714/78,574 = 90.00%.
- District livelihoods + urban%: dataofindia.com district profiles (Census
  2011 PCA, main+marginal workers) with worker counts from the Kerala
  Labour Department district-wise main-workers table (Table V, Labour
  Statistics at a Glance 2020); category sums equal the dataofindia
  main+marginal totals exactly for all three districts.
- Delimitation extents: ECI Delimitation Order 2008 Table-A (CEO Kerala
  PDF, via docslib mirror + CEO Kerala Gazette notification).
- Coordinates: map.geocode town points (29 Nov 2026), cross-checked against
  Wikipedia town coordinates where available.

## Traps — do not re-introduce

- censusindia2011.com headlines paste another town's M/F and "literacy"
  (CRUDE) onto town pages: Muthuthala's 24,861 block onto Shoranur, Pattambi,
  Thrithala, Ongallur-I and Vaniyamkulam-II; Cheriyamundam's 31,212 onto
  Kuttippuram; Alamcode's 33,918 onto Edappal; Perinthalmanna headline
  45,459 is wrong (49,723 is correct). Its ward rows are generally correct
  (pop, crude literacy, sex ratio). Its "literacy" percentages (e.g.
  Ottappalam 84.56%, Pattambi 83.43%, Thrithala 81.81%, Mannarkad-I 81.24%,
  Ongallur-II 79.65%) are CRUDE — effective figures are ~10 points higher.
- mapsofindia village pages mix village and CT units sharing a name:
  Ongallur-I village 12,503 vs CT 16,998; Kuttippuram code 627536 / pop
  21,273 is Naduvattom CT, not Kuttippuram CT (627537, 25,750).
  city-facts.com figures (e.g. Ongallur-II 13,435) are modelled — never use.
- Wikipedia infobox variants: Ottappalam 53,790 vs Census 53,792; Shoranur
  towns-list 43,528 vs 43,533; Palakkad metro/UA 293,533 — never use
  UA/metro. Wikipedia "Literacy 83%" for Pattambi is crude. Wikipedia
  Muthuthala page gives only 2001 figures (21,496). Two Kalady CTs exist
  (Ernakulam 20,380 vs Malappuram 25,872) — same trap family as in Periyar.
- Kuttippuram Assembly constituency is defunct (abolished 2008) — the town
  is in Kottakkal AC. Edappal is in Thavanur AC, NOT Ponnani AC.
  Kunthipuzha and Thuthapuzha are the same river (two names by reach).
  Irimbiliyam land-revenue village pop 34,500 ≠ CT 30,635. Malappuram town
  has conflicting pop variants (68,127 M vs 101,386/101,387 M+OG) — use
  neither; the town is on the Kadalundi, not the Bharathapuzha.
- Kuttippuram panchayat area 31.32 km² is the PANCHAYAT (pop 47,023), NOT
  the CT — never use it as the CT area.
- Muthuthala M/F (11,815/13,046) is single-source: censusindia2011.com's
  headline is internally consistent for Muthuthala (ward row confirms pop
  24,861 + sex ratio 1104), but the same block is pasted onto other towns'
  pages — treat the M/F split as moderate-confidence. The population total
  is confirmed on three sources.

## Excluded / considered-but-excluded

- Vallathol Nagar — same place as Cheruthuruthi, not a separate town.
- Cherpulassery — routing to a Bharathapuzha tributary unverified; no Census
  row chased. (Note: Cherpulassery panchayat is in 51-Shornur AC, not a river
  town in this layer.)
- Chelakkara CT (7,528, Thrissur) — Gayathripuzha-tributary area, routing
  unverified.
- Palakkad UA infill CTs — Pirayiri (41,359), Marutharode (24,963),
  Puthuppariyaram (30,895), Hemambikanagar (28,592), Pudussery Central/West
  — not river towns (Periyar Kochi-UA precedent).
- Naduvattom CT (21,273, code 627536) and Kattipparuthi CT (40,318, code
  627532) — Kuttippuram-area CTs, minor, no station/featured role.
  Kattipparuthi is a possible reinstatement if the coordinator measures it
  in-corridor.
- Tirunavaya, Thavanur (village, 34,500), Triprangode — riverside villages,
  no distinguishing Census-town row in this layer.
- Chittur-Thathamangalam (M, 32,298) — not on the Bharathapuzha main stem.
  Malappuram (M) — on the Kadalundi, not the Bharathapuzha.
- Station/place names that are NOT towns (no rows invented): Parli, Mankara,
  Lakkidi, Thiruvilwamala, Mayannur, Thiruvegappura, Kudallur, Pallippuram,
  Kumbidi.

## Gaps / open items

1. **Centreline distances unmeasured** — every in/out judgment is PROVISIONAL
   pending the river worker's centreline; the coordinator settles status at
   assembly. In particular: Palakkad (headwaters — how far from the
   Kannadipuzha/Kalpathipuzha?), Thrithala/Thirumittacode/Ongallur/Muthuthala
   (meander reach), and the two flagged towns.
2. **Areas blank for 7 CTs** (Vaniyamkulam-II, Cheruthuruthi, Thrithala,
   Thirumittacode-II, Muthuthala, Kuttippuram, Irimbiliyam) — no published
   area matches the exact Census row; density is blank for these rows too.
   (Periyar precedent: never back-calculate.)
3. **Muthuthala M/F single-source** — see Traps; moderate confidence.
4. **Thirumittacode-II sex ratio .5 case** — 1142 by the script's rounding
   convention; 1143 by half-up.
5. **Ongallur-I/II share one coordinate** — contiguous halves of one
   settlement; no separate published point for either half.
6. **Kuttippuram coordinate conflict** — geocoder 10.84513, 76.03101 vs
   Wikipedia 10.83, 76.07 (~4 km apart); geocoder point used.
7. **Perinthalmanna routing unverified** — flagged basin town; the
   Thuthapuzha link rests on the EMS Namboodiripad birthplace note
   ("at the bank of Thootha", Elamkulam area).
8. **Ottappalam area conflict** — Wikipedia 32.7 vs Kerala towns list 32.68;
   32.7 used. Shoranur area conflict — Wikipedia 32.28 vs towns list 32.34;
   32.28 used. Both noted per row.
9. Children 0–6 counts are recorded in notes only where found (Palakkad
   12,177; Shoranur 3,928; Pattambi 3,534; Cheruthuruthi 1,640); literacy
   is the published effective figure, so they are not needed for computation.

## Verification performed

- Header byte-identical to the Brahmani `people.csv` template (asserted in
  the build script).
- CSV rows (17) = GeoJSON features (17); GeoJSON properties carry NO
  lat/lon (coordinates live in geometry only — Ghaggar convention);
  GeoJSON geometry matches CSV lat/lon; town order matches between files.
- Script assertions: M + F = population for all 17 rows; literacy in
  (0, 100); area blank or > 0; MLA name + constituency + year present on
  every row. All pass.
- Livelihoods JSON parses on all 17 rows; district shares sum to 100.0
  (Palakkad, Malappuram) and 99.9 (Thrissur, rounding) — same as the
  Periyar precedent.
