# Town-centroid investigation — 2026-12-13 (town-centroids v3)

Rebuild of the lost town-centroids v2 (61 towns / 126 rows / 16 rivers, 8 km
rule, branch never pushed) by the vikas.grp account after the Dec 13 takeover.
Base: main `b1338bf`. Cross-checked against the Dec 13 numbers audit
(42 rows >10 km — all 42 are inside this scan's candidate set).

## Method

- Scanned every `data/<river>/stps.csv` plus Ganga's
  `stp_accountability.csv`. Candidate = STP row >8 km from its named town's
  point in that river's `people.csv` (matched on town + state, so e.g.
  Mirzapur UP is not matched to Mirzapur WB). Satellite-verified rows
  excluded — those are real plant sites, legitimately far from town centres.
- 125 candidate rows / 49 town-river pairs / 15 rivers, plus Sonepat
  (3 rows; people.csv spells it Sonipat, 12.6 km) and Nandikonda (1 row;
  not in people.csv, stored point was the Nalgonda fallback, 50.6 km).
- Every candidate town's true centre was verified 2026-12-13 against a
  named source (Wikipedia article coordinates preferred). This mattered:
  in 6 towns the STP point was right and the people.csv point was wrong
  (see "Not moved" below), and in 4 more the people.csv point is itself
  >3 km off the verified centre, so rows were moved to the verified
  centre instead (Gadchiroli, Mirzapur, Kannauj, Gohana).
- Only `latitude`, `longitude`, `coord_source` changed (CSV + GeoJSON
  geometry/properties). Status, capacity, compliance untouched.
  `coord_accuracy` stays `town-centroid`; no plant coordinate invented.
- Validator: 1 error / 1,041 warnings before and after (output identical;
  the 1 error is the pre-existing Yamuna industries GPI row).

## Moved: 97 rows, 45 town-river pairs, 13 rivers

Distance = old STP point to people.csv town point (for the 4 override towns
and Nandikonda, the new point is the verified centre noted below, so the
actual move differs). Source for the new point is the people.csv
`coord_source` (Wikipedia/Nominatim, verified within ~3 km of the true
centre on 2026-12-13) unless noted in Flags.

| River | Town | Rows | Old lat, lon | New lat, lon | km | Row ids |
|---|---|---|---|---|---|---|
| bharathapuzha | Palakkad (Kerala) | 1 | 10.7873692, 76.4742172 | 10.77581, 76.65813 | 20.1 | STP-BHA-002 |
| chambal | Mandsaur (Madhya Pradesh) | 1 | 24.2628148, 75.385692 | 24.072, 75.069 | 38.5 | STP-CHA-055 |
| chambal | Morena (Madhya Pradesh) | 2 | 26.3849794, 77.8612721 | 26.5, 78.0 | 18.8 | STP-CHA-042, STP-CHA-061 |
| chambal | Ratlam (Madhya Pradesh) | 2 | 23.50222, 74.9551534 | 23.334, 75.037 | 20.5 | STP-CHA-040, STP-CHA-041 |
| gandak | Khadda (Uttar Pradesh) | 1 | 26.925265, 83.946909 | 27.1784, 83.8715 | 29.1 | STP-GAN-002 |
| ganga | Bijnor (Uttar Pradesh) | 1 | 29.4074203, 78.4821406 | 29.3695221, 78.1371435 | 33.7 | STP-UP-054 |
| ganga | Farrukhabad (Uttar Pradesh) | 2 | 27.4362003, 79.4894778 | 27.3895336, 79.5790994 | 10.3 | STP-UP-063, STP-UP-088 |
| ganga | Kannauj (Uttar Pradesh) | 1 | 26.9986675, 79.6927946 | 27.05643, 79.91898 | 23.2 | STP-UP-064 |
| ganga | Mirzapur (Uttar Pradesh) | 2 | 24.9316896, 82.6280163 | 25.146, 82.569 | 18.9 | STP-UP-083, STP-UP-084 |
| ghaggar | Fatehabad (Haryana) | 3 | 29.5359209, 75.5752901 | 29.5118108, 75.4294164 | 14.4 | STP-GHA-121, STP-GHA-122, STP-GHA-123 |
| ghaggar | Hanumangarh (Rajasthan) | 2 | 29.3659533, 74.298429 | 29.6217433, 74.2916478 | 28.5 | STP-GHA-129, STP-GHA-130 |
| ghaggar | Hisar (Haryana) | 8 | 29.2396596, 75.8174505 | 29.1562688, 75.7292303 | 12.6 | STP-GHA-137, STP-GHA-138, STP-GHA-140, STP-GHA-141, STP-GHA-142, STP-GHA-143, STP-GHA-144, STP-GHA-145 |
| ghaggar | Patiala (Punjab) | 6 | 30.2092778, 76.3397231 | 30.3301995, 76.4007656 | 14.7 | STP-GHA-071, STP-GHA-072, STP-GHA-073, STP-GHA-074, STP-GHA-075, STP-GHA-076 |
| ghaggar | Sangrur (Punjab) | 2 | 30.135717, 75.8533326 | 30.2432006, 75.8358123 | 12.1 | STP-GHA-082, STP-GHA-083 |
| ghaggar | Sirsa (Haryana) | 4 | 29.6063041, 74.9036568 | 29.5372849, 75.0377649 | 15.1 | STP-GHA-113, STP-GHA-114, STP-GHA-115, STP-GHA-116 |
| godavari | Beed (Maharashtra) | 1 | 18.9918442, 75.909784 | 18.99, 75.76 | 15.8 | STP-MH-061 |
| godavari | Bhandara (Maharashtra) | 1 | 21.1225869, 79.794509 | 21.17, 79.65 | 15.9 | STP-MH-067 |
| godavari | Gadchiroli (Maharashtra) | 1 | 19.7590704, 80.1622807 | 20.185, 79.984 | 41.5 | STP-MH-052 |
| godavari | Hingoli (Maharashtra) | 1 | 19.5431163, 77.1739432 | 19.7167, 77.15 | 19.5 | STP-MH-076 |
| godavari | Latur (Maharashtra) | 2 | 18.3553347, 76.7548997 | 18.40, 76.56 | 21.2 | STP-MH-053, STP-MH-054 |
| godavari | Mancherial (Telangana) | 6 | 18.9812967, 79.5198096 | 18.871389, 79.444306 | 14.6 | STP-TS-011, STP-TS-012, STP-TS-048, STP-TS-049, STP-TS-050, STP-TS-051 |
| godavari | Paithan (Maharashtra) | 1 | 19.5835563, 75.4302638 | 19.48, 75.38 | 12.7 | STP-MH-056 |
| godavari | Parbhani (Maharashtra) | 3 | 19.2901981, 76.6026443 | 19.25917, 76.78306 | 19.2 | STP-MH-058, STP-MH-059, STP-MH-060 |
| godavari | Wardha (Maharashtra) | 1 | 20.8256231, 78.6131455 | 20.74167, 78.60556 | 9.4 | STP-MH-065 |
| gomti | Sultanpur (Uttar Pradesh) | 2 | 26.2604732, 82.2380532 | 26.2583333, 82.0722222 | 16.5 | STP-GOM-011, STP-GOM-012 |
| hindon | Ghaziabad (Uttar Pradesh) | 2 | 28.7749966, 77.4586967 | 28.67, 77.42 | 12.3 | STP-HIN-017, STP-HIN-020 |
| mahi | Anand (Gujarat) | 2 | 22.4739858, 72.7361779 | 22.556, 72.951 | 23.9 | STP-MHI-016, STP-MHI-018 |
| musi | Nandikonda (Telangana) | 1 | 17.0504406, 79.2669235 | 16.5962, 79.2989 | 50.6 | STP-MUS-098 |
| musi | Vikarabad (Telangana) | 1 | 17.2702855, 77.745297 | 17.33, 77.9 | 17.7 | STP-MUS-045 |
| narmada | Dindori (Madhya Pradesh) | 1 | 22.9070871, 80.8846924 | 22.95, 81.08 | 20.6 | STP-NAR-035 |
| narmada | Harda (Madhya Pradesh) | 1 | 22.2427973, 77.1179173 | 22.3483, 77.0931 | 12.0 | STP-NAR-046 |
| narmada | Hoshangabad (Madhya Pradesh) | 1 | 22.6002833, 77.9269848 | 22.75, 77.72 | 27.0 | STP-NAR-041 |
| narmada | Jabalpur (Madhya Pradesh) | 9 | 23.2230231, 79.9825642 | 23.1667, 79.9333 | 8.0 | STP-NAR-001, STP-NAR-002, STP-NAR-003, STP-NAR-004, STP-NAR-005, STP-NAR-031, STP-NAR-032, STP-NAR-038, STP-NAR-052 |
| narmada | Khandwa (Madhya Pradesh) | 2 | 21.9769779, 76.5675344 | 21.82, 76.35 | 28.4 | STP-NAR-047, STP-NAR-048 |
| narmada | Khargone (Madhya Pradesh) | 1 | 21.9544729, 75.7521248 | 21.82, 75.6187 | 20.3 | STP-NAR-006 |
| narmada | Mandla (Madhya Pradesh) | 3 | 22.6871074, 80.5816341 | 22.5978, 80.3714 | 23.8 | STP-NAR-033, STP-NAR-036, STP-NAR-042 |
| narmada | Narsinghpur (Madhya Pradesh) | 2 | 22.934556, 79.0867849 | 22.948, 79.195 | 11.2 | STP-NAR-022, STP-NAR-023 |
| tapi | Bhusawal (Maharashtra) | 1 | 20.9946183, 75.8396297 | 21.05, 75.77 | 9.5 | STP-TAP-014 |
| yamuna | Chhachhrauli (Haryana) | 1 | 30.2948425, 77.4641519 | 30.25, 77.37 | 10.3 | STP-HR-032 |
| yamuna | Etawah (Uttar Pradesh) | 1 | 26.7155629, 79.0917098 | 26.77, 79.03 | 8.6 | STP-UP-038 |
| yamuna | Ghaziabad (Uttar Pradesh) | 1 | 28.7749966, 77.4586967 | 28.67, 77.42 | 12.3 | STP-UP-036 |
| yamuna | Gohana (Haryana) | 2 | 29.1189406, 76.6705443 | 29.13777, 76.70247 | 22.3 | STP-HR-011, STP-HR-012 |
| yamuna | Karnal (Haryana) | 4 | 29.7255766, 76.9106924 | 29.686, 76.989 | 8.8 | STP-HR-020, STP-HR-021, STP-HR-022, STP-HR-024 |
| yamuna | Palwal (Haryana) | 1 | 28.0599426, 77.3223422 | 28.143, 77.329 | 9.3 | STP-HR-035 |
| yamuna | Sonipat (Haryana) | 3 | 28.9895406, 77.1510394 | 28.99, 77.022 | 12.6 | STP-HR-006, STP-HR-007, STP-HR-008 |
## Not moved: STP point correct, people.csv point wrong (32 rows, 6 towns)

Verification showed these STP rows already sit at (or within ~0.5 km of)
the true town centre; the people.csv town point is the error. Moving them
would have made the data worse. people.csv corrections are a separate
decision (not made here):

- **Mandvi, Surat district (tapi, 24 rows):** STP point 21.254926,
  73.3046407 is the real centre (GeoNames 21.25526, 73.30412).
  people.csv 21.15, 73.18 is a wrong Wikipedia infobox coordinate,
  ~17.4 km off.
- **Maheshwar (narmada, 1 row):** STP point matches GeoNames centre
  22.17592, 75.58715. people.csv 22.11, 75.35 is a wrong Wikipedia
  infobox coordinate, ~25.5 km off.
- **Assandh (yamuna, 1 row, town spelled Asandh):** STP point matches
  GeoNames/OSM centre ~29.521, 76.606. people.csv 29.51, 76.72 is a
  wrong Wikipedia infobox longitude, ~11.2 km off.
- **Singrauli (son, 4 rows):** STP point matches Singrauli town centre
  (Wikipedia 24.202, 82.666). people.csv point is a Waidhan-area point
  between Singrauli and Waidhan, within 3 km of neither.
- **Bandipur (ganga, 1 row):** the plant is at Bandipur, Khanakul-I,
  Hooghly (~22.74, 87.76, matches stored point); people.csv Bandipur is
  the different North 24 Parganas census town 65 km east. Name collision,
  not a coordinate error.
- **Gohpur (brahmaputra, 1 row):** STP point matches GeoNames-derived
  centre ~26.882, 93.616; people.csv point is ~6.7 km too far east.

## Flags

- **Nandikonda (musi, STP-MUS-098):** new point 16.5962, 79.2989 from
  Maps of India village page — NOT Wikipedia (no Wikipedia town article).
  Same source the lost v2 used; user may revert this one town for strict
  Wikipedia-only.
- **Gohana (yamuna):** new point is the GeoNames centre 29.13777,
  76.70247. Wikipedia infobox longitude (76.9, in people.csv) is a typo;
  the article's Geography text (29.13, 76.7) agrees with GeoNames.
- **Gadchiroli / Mirzapur / Kannauj:** new points are Wikipedia article
  coordinates; people.csv points are 9.6 / 7.5 / 3.2 km off respectively
  and also need correction.
- **Hanumangarh (ghaggar):** twin towns (old town / junction). Rows moved
  to the people.csv Nominatim city point; Wikipedia/GeoNames centre is
  ~5.4 km south-east of it. Either way the old STP point was ~24-28 km
  south of both.
- **Khadda (gandak):** old STP point came from a wrong Wikipedia infobox
  coordinate (26.925265, 83.946909); people.csv point is corroborated by
  Khadda railway station and Maps of India.
- people.csv points that verification found wrong and still need fixing
  (separate change): Mandvi (tapi), Maheshwar (narmada), Assandh/Gohana
  (yamuna), Singrauli (son), Gohpur (brahmaputra), Gadchiroli (godavari),
  Mirzapur/Kannauj (ganga).
