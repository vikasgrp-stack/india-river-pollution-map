# Cooum — TOWNS/PEOPLE layer: notes

Built 2026-11-29. Output: `people.csv` (55 towns) + `people.geojson` (55
features, 1:1 with the CSV), built by
`work/towns/build_people_cooum.py` (re-run: `python3 build_people_cooum.py`).
Header is byte-identical to `../../ghaggar/people.csv` (CRLF); GeoJSON
property value types match Ghaggar exactly (population_2011 and sex_ratio
ints, everything else strings).
**Census 2011 population sum: 7,268,227 (in-corridor 7,243,363 + flagged
Sriperumbudur 24,864). MLAs verified 55/55, all Tamil Nadu Assembly
Election 2026.**
Featured (7): Thiruvallur, Avadi, Poonamallee, Tiruverkadu, Maduravoyal,
Ambattur, Chennai. No blank cells — every row has population, area,
literates, MLA and coordinates.

## 1. Sources

- **Population / M / F / children 0–6 / literates / area:** Census 2011 DCHB
  Part B town PCA, downloaded from NADA (censusindia.gov.in). PDFs +
  `pdftotext -layout` extracts in `work/towns/raw/dchb/`:
  Thiruvallur (`DH_2011_3301_PART_B_DCHB_THIRUVALLUR.pdf`, catalog 45348),
  Chennai (`DH_2011_3302_PART_B_DCHB_CHENNAI.pdf`, catalog 45344),
  Kancheepuram (`DH_2011_3303_PART_B_DCHB_KANCHEEPURAM.pdf`, catalog 45356).
  Parsed by `work/towns/parse_dchb_cooum.py` (adapted from the Ghaggar
  worker's parser) into `raw/dchb_towns.json` (134 towns) and
  `raw/districts_parsed.json`; all 3 district worker-arithmetic assertions
  pass (Kosi method) and no literacy sanity failures among the 55 rowed
  towns (literates <= population − children for all 55). Effective literacy
  = literates / (population − children 0–6) × 100; sex ratio = females per
  1,000 males; density = population / area. All three are computed in the
  build script from the raw DCHB figures, never copied from secondary sites.
  One parse caveat (NOT rowed): Pallavaram (M + OG) (Part) literates parse
  as 14,558 against a population of 215,417 — plainly a column slip in the
  Part-B extract for that split row; Pallavaram is outside the corridor, so
  no row depends on it.
- **District urban% and worker shares:** the three DCHB Part B District PCA
  rows, extracted and arithmetically verified by `parse_dchb_cooum.py` and
  saved to `work/towns/raw/districts_parsed.json` (with raw worker counts).
  Livelihoods are the 4-category district shares (cultivators /
  agricultural labourers / household industry / other workers), same
  structure as Kosi/Gandak/Son/Ghaggar. Shares in the CSV are computed from
  the raw counts to 1 decimal place: Thiruvallur 4.8 / 17.6 / 3.8 / 73.8
  (urban 65.1%), Chennai 0.8 / 0.8 / 2.1 / 96.4 (urban 100.0%; the four
  shares sum to 100.1 by rounding), Kancheepuram 5.3 / 16.3 / 3.3 / 75.1
  (urban 63.5%).
- **MLAs:** MyNeta Tamil Nadu Assembly Election 2026 winners
  (`data/cauvery/work/myneta_winners.json`, 'tn' key; source HTML
  `data/cauvery/work/myneta_TamilNadu2026.html`). **The file covers only
  208 of the 234 seats** — 26 ACs are missing from it, including two Cooum
  ACs (Thiruvallur and Harbour). Those two were verified against three
  independent ECI-based 2026 results lists each (IndiaVotes Tamil Nadu MLA
  list, tnupdates.com 2026 winners list, mapsofindia.com 2026 results — all
  three agree on both winners; see §6). Party picture corroborated by the
  ADR report on the Tamil Nadu Assembly Elections 2026: TVK 108 seats, DMK
  59 (Vaigai notes). MyNeta name spellings are used as printed (e.g.
  "Prakasam.R", "R.Ramesh Kumar", "Balamurugan.G", "Senthil Kumar. N").
  The 2026 winners are used throughout — NOT the 2021 winners. The 2026
  election was held 23 April 2026, results 4 May 2026; C. Joseph Vijay
  (TVK, Perambur) is Chief Minister. Vacancy check (28–29 Nov 2026): the
  seats vacant after resignations/death are Tiruchirappalli (East),
  Perundurai, Ambasamudram, Viralimalai, Karur and Kolathur, and the
  October 2026 by-elections were in Madurantakam and Dharapuram — **none
  of the 11 Cooum ACs is affected**; all 11 have sitting 2026 MLAs.
- **Constituency mapping:** ECI Delimitation Order 2008, Schedule XXVI
  (Tamil Nadu), Table A — Assembly Constituencies and Their Extent. Every
  one of the 55 mappings was read from the Order's extent paragraphs (via
  the Table A text), not from taluk guesswork. AC numbers are from the
  Order. Non-same-name mappings the Order settles (see §6): Kakkalur and
  Thozhur → Poonamallee (SC) although in Thiruvallur taluk; Kattupakkam,
  Senneerkuppam, Kannapalayam, Nazarathpettai → Poonamallee (SC);
  Thirunindravur (TP) and Tiruverkadu (TP) → Avadi (the Order distinguishes
  Thirunindravur (TP) from Thiruninravur village, which is in Poonamallee
  AC); Kovur, Mugalivakkam, Ayyappanthangal, Manapakkam, Gerugambakkam,
  Paraniputhur → Alandur; Pammal, Anakaputhur, Polichalur, Tirusulam,
  Meenambakkam → Pallavaram.
- **Coordinates:** Wikipedia town coordinates (87 towns), Nominatim points
  (28), Wikidata coordinate locations P625 (19) — merged in
  `work/towns/raw/coords_final.json` (all 134 DCHB towns have a coordinate;
  see §5 for the traps caught and fixed). Preference order is Wikipedia >
  Nominatim > Wikidata, following the Vaigai precedent.
- **River line:** OSM relation 11901885 ("Cooum"), fetched whole by the
  river worker (`work/river/raw/osm_cooum_relation.xml`, 2 ways, 474 nodes)
  and chained by `work/towns/chain_cooum.py` into
  `raw/cooum_centreline.json` (62.87 km, from (79.8434449, 13.055119) near
  Kesavaram to (80.2912636, 13.0668058) at the Bay of Bengal mouth) with a
  473-segment soup (`raw/cooum_segment_soup.json`). Distances are
  point-to-segment on an equirectangular local projection (Ghaggar method).
  Published length is ~72 km; the OSM line is 62.87 km — the difference is
  a line-vintage/simplification matter for the river worker, not this layer.
  The line is provisional — the river worker owns the final line.

## 2. Inclusion rule and included towns

Town-centre point within 10 km of the Cooum centreline, same test as
Kosi/Gandak/Son/Ghaggar. One flagged basin town (Sriperumbudur, taluk HQ,
14.62 km) is included under the Ghaggar precedent (district-HQ / major
towns just outside, flagged, never presented as river towns). Rows are
ordered downstream by nearest centreline segment; the flagged town sorts by
its nearest river point (Gandak convention).

| Town | District | Basis | Population 2011 | Constituency | Dist. (km) | Status |
|---|---|---|---|---|---|---|
| Perambakkam | Thiruvallur | Census 2011 (CT) | 6,462 | Thiruvallur | 0.28 | in corridor |
| Sriperumbudur | Kancheepuram | Census 2011 (TP) | 24,864 | Sriperumbudur (SC) | 14.62 | FLAGGED basin town |
| Kadambathur | Thiruvallur | Census 2011 (CT) | 11,235 | Thiruvallur | 1.28 | in corridor |
| Thiruvallur | Thiruvallur | Census 2011 (M) | 56,074 | Thiruvallur | 1.00 | in corridor |
| Kakkalur | Thiruvallur | Census 2011 (CT) | 14,528 | Poonamallee (SC) | 2.13 | in corridor |
| Vengathur | Thiruvallur | Census 2011 (CT) | 23,292 | Thiruvallur | 0.98 | in corridor |
| Thozhur | Thiruvallur | Census 2011 (CT) | 5,698 | Poonamallee (SC) | 2.35 | in corridor |
| Mevalurkuppam | Kancheepuram | Census 2011 (CT) | 3,805 | Sriperumbudur (SC) | 6.99 | in corridor |
| Thirumazhisai | Thiruvallur | Census 2011 (TP) | 19,733 | Poonamallee (SC) | 4.71 | in corridor |
| Nadukuthagai | Thiruvallur | Census 2011 (CT) | 9,251 | Avadi | 3.15 | in corridor |
| Thirunindravur | Thiruvallur | Census 2011 (TP) | 37,095 | Avadi | 3.58 | in corridor |
| Nemilicheri | Thiruvallur | Census 2011 (CT) | 5,743 | Avadi | 2.54 | in corridor |
| Avadi | Thiruvallur | Census 2011 (M) | 345,996 | Avadi | 0.99 | in corridor |
| Kannapalayam | Thiruvallur | Census 2011 (CT) | 4,704 | Poonamallee (SC) | 0.21 | in corridor |
| Ayappakkam | Thiruvallur | Census 2011 (CT) | 29,511 | Maduravoyal | 3.42 | in corridor |
| Poonamallee | Thiruvallur | Census 2011 (M + OG) | 60,607 | Poonamallee (SC) | 2.90 | in corridor |
| Nazarathpettai | Thiruvallur | Census 2011 (CT) | 8,660 | Poonamallee (SC) | 4.60 | in corridor |
| Senneerkuppam | Thiruvallur | Census 2011 (CT) | 16,237 | Poonamallee (SC) | 1.01 | in corridor |
| Mangadu | Kancheepuram | Census 2011 (TP) | 38,188 | Sriperumbudur (SC) | 2.84 | in corridor |
| Sikkarayapuram | Kancheepuram | Census 2011 (CT) | 10,187 | Sriperumbudur (SC) | 5.22 | in corridor |
| Kundrathur | Kancheepuram | Census 2011 (TP + OG) | 54,986 | Sriperumbudur (SC) | 7.74 | in corridor |
| Sirukalathur | Kancheepuram | Census 2011 (CT) | 6,117 | Sriperumbudur (SC) | 8.75 | in corridor |
| Kovur | Kancheepuram | Census 2011 (CT) | 10,961 | Alandur | 6.00 | in corridor |
| Tiruverkadu | Thiruvallur | Census 2011 (M + OG) | 64,698 | Avadi | 0.63 | in corridor |
| Kattupakkam | Thiruvallur | Census 2011 (CT) | 23,910 | Poonamallee (SC) | 2.62 | in corridor |
| Ayyappanthangal | Kancheepuram | Census 2011 (CT) | 23,808 | Alandur | 2.75 | in corridor |
| Paraniputhur | Kancheepuram | Census 2011 (CT) | 15,225 | Alandur | 4.54 | in corridor |
| Anakaputhur | Kancheepuram | Census 2011 (M) | 48,050 | Pallavaram | 8.91 | in corridor |
| Gerugambakkam | Kancheepuram | Census 2011 (CT) | 11,551 | Alandur | 5.40 | in corridor |
| Polichalur | Kancheepuram | Census 2011 (CT) | 21,906 | Pallavaram | 8.50 | in corridor |
| Pammal | Kancheepuram | Census 2011 (M) | 75,870 | Pallavaram | 9.70 | in corridor |
| Porur | Thiruvallur | Census 2011 (TP) | 46,690 | Maduravoyal | 1.69 | in corridor |
| Vanagaram | Thiruvallur | Census 2011 (CT) | 19,208 | Maduravoyal | 1.07 | in corridor |
| Karambakkam | Thiruvallur | Census 2011 (CT) | 21,376 | Maduravoyal | 2.18 | in corridor |
| Mugalivakkam | Kancheepuram | Census 2011 (CT) | 25,117 | Alandur | 4.53 | in corridor |
| Meenambakkam | Kancheepuram | Census 2011 (TP + OG) (Part) | 7,070 | Pallavaram | 8.50 | in corridor |
| Tirusulam | Kancheepuram | Census 2011 (CT) | 14,086 | Pallavaram | 9.10 | in corridor |
| Maduravoyal | Thiruvallur | Census 2011 (M) | 86,195 | Maduravoyal | 0.28 | in corridor |
| Nandambakkam | Kancheepuram | Census 2011 (TP) | 11,239 | Alandur | 5.90 | in corridor |
| Valasaravakkam | Thiruvallur | Census 2011 (M) | 47,378 | Maduravoyal | 2.43 | in corridor |
| Manapakkam | Kancheepuram | Census 2011 (CT) | 13,344 | Alandur | 5.14 | in corridor |
| Ramapuram | Thiruvallur | Census 2011 (CT) | 52,295 | Maduravoyal | 6.60 | in corridor |
| Alandur | Kancheepuram | Census 2011 (M) | 164,430 | Alandur | 8.25 | in corridor |
| Ambattur | Thiruvallur | Census 2011 (M) | 466,205 | Ambattur | 5.35 | in corridor |
| Nolambur | Thiruvallur | Census 2011 (CT) | 21,973 | Maduravoyal | 0.96 | in corridor |
| Nerkunram | Thiruvallur | Census 2011 (CT) | 59,790 | Maduravoyal | 0.18 | in corridor |
| Soorapattu | Thiruvallur | Census 2011 (CT) | 10,444 | Madhavaram | 7.04 | in corridor |
| Puthagaram | Thiruvallur | Census 2011 (CT) | 10,263 | Madhavaram | 4.38 | in corridor |
| Kadhirvedu | Thiruvallur | Census 2011 (CT) | 7,580 | Madhavaram | 8.18 | in corridor |
| Puzhal | Thiruvallur | Census 2011 (TP) | 31,665 | Madhavaram | 9.96 | in corridor |
| Madavaram | Thiruvallur | Census 2011 (M) | 119,105 | Madhavaram | 8.06 | in corridor |
| Chinnasekkadu | Thiruvallur | Census 2011 (TP) | 12,396 | Thiruvottiyur | 9.28 | in corridor |
| Manali | Thiruvallur | Census 2011 (M) | 35,248 | Thiruvottiyur | 9.38 | in corridor |
| Tiruvottiyur | Thiruvallur | Census 2011 (M) | 249,446 | Thiruvottiyur | 9.49 | in corridor |
| Chennai | Chennai | Census 2011 (M Corp.) | 4,646,732 | Harbour | 0.51 | in corridor |

## 3. Featured towns

- **Chennai** (4,646,732) — the megacity at the mouth; the river's whole
  urban story ends here. Row uses Harbour AC (see §4).
- **Avadi** (345,996) — second-largest town in the dataset, 0.99 km from
  the river; PRS 2022 stretch start town (Avadi to Sathya Nagar).
- **Poonamallee** (60,607) — PRS 2025 stretch start town (Poonamallee to
  near Central Jail, Priority I).
- **Ambattur** (466,205) — largest corridor town after Chennai.
- **Maduravoyal** (86,195) — 0.28 km from the centreline, the closest
  major town to the river in this dataset.
- **Thiruvallur** (56,074) — district HQ (Thiruvallur district), 1.00 km
  from the centreline.
- **Tiruverkadu** (64,698) — 0.63 km from the centreline; on-river temple
  town (Karu Mariamman temple).

## 4. The Chennai row — there is no single "Chennai" MLA

Chennai city spans **16** Assembly constituencies (Delimitation Order
2008, Schedule XXVI, Table A, nos. 11–26): Dr. Radhakrishnan Nagar (11),
Perambur (12), Kolathur (13), Villivakkam (14), Thiru-Vi-Ka-Nagar (SC)
(15), Egmore (SC) (16), Royapuram (17), Harbour (18),
Chepauk-Thiruvallikeni (19), Thousand Lights (20), Anna Nagar (21),
Virugampakkam (22), Saidapet (23), Thiyagarayanagar (24), Mylapore (25),
Velachery (26). The town row uses **Harbour** — the constituency
containing the published town coordinate (13.0825, 80.275, Fort/George
Town area, north of the Cooum; the Order gives Harbour as Chennai (M
Corp.) wards 23–30, 43, 44, 48, 49 and 80). Its MLA is **P. K. Sekarbabu
(DMK, 2026)**. Alternates (all 2026, MyNeta unless noted): Perambur —
C. Joseph Vijay (TVK, also Chief Minister); Kolathur — V. S. Babu (TVK);
Villivakkam — Aadhav Arjuna (TVK); Thiru-Vi-Ka-Nagar (SC) — M. R. Pallavi
(TVK); Egmore (SC) — Rajmohan (TVK); Royapuram — K. V. Vijay Damu (TVK);
Chepauk-Thiruvallikeni — Udhayanidhi Stalin (DMK); Thousand Lights —
Prabhakar J. C. D (TVK); Anna Nagar — V. K. Ramkumar (TVK); Virugampakkam
— Sabarinathan.R (TVK); Saidapet — Arul Prakasam. M (TVK);
Thiyagarayanagar — Anand N (TVK); Mylapore — Venkataramanan. P (TVK);
Velachery — Kumar. R (TVK); Dr. Radhakrishnan Nagar — N. Marie Wilson
(TVK). Note: Kolathur's MLA V. S. Babu died in November 2026, so that seat
is vacant — it is not a Cooum row, so no row is affected. Thousand Lights
party cross-check: one secondary list (jagranjosh) prints ADMK, but
IndiaVotes, tnupdates, mapsofindia and topanalytica all print TVK for
Prabhakar J. C. D; TVK is used, and the seat is not a Cooum row anyway.

## 5. Coordinate traps caught and fixed

Nominatim free-text search with a district qualifier failed or misplaced
many towns (72 of 134 missed on the first pass), so coordinates were built
from three sources and every conflict was checked by hand. Wrong-place
hits rejected:

- **Nolambur**: Nominatim returned 13.4405, 80.0028 (a different place);
  Wikipedia 13.0805, 80.1801 is the real Nolambur (Mogappair area).
- **Ramapuram**: Nominatim returned 13.1311, 79.9443 (a Ramapuram village
  near Thiruvallur town); the DCHB Thiruvallur Ramapuram (CT) is the
  Chennai Ramapuram — Wikipedia 13.0106, 80.19318, and its population
  52,295 matches the DCHB figure exactly. In Census 2011 it was enumerated
  under Thiruvallur district (Poonamallee taluk); it is in Chennai district
  today.
- **Nandambakkam**: Wikipedia's coordinates (12.9824, 80.0603) point at the
  Kundrathur-area village of the same name (Sriperumbudur AC) and were
  rejected; the town point used is the St Thomas Mount Nandambakkam
  (13.0166, 80.1912, Nominatim suburb point), the Delimitation Order's
  Nandambakkam (TP) under 28 Alandur. The fix moves it from 10.89 km (out)
  to 5.90 km (in).
- **Alapakkam**: Wikipedia's 'Alapakkam' (13.049, 80.1673) is the Porur
  neighbourhood, a different place; the DCHB Kancheepuram Alapakkam (CT)
  is the Chengalpattu-taluk town — the Delimitation Order lists
  "Alapakkam (CT)" under 32 Chengalpattu, and its DCHB code (629573) sits
  beside Vallam (629572). Town point used: Nominatim 12.6801, 79.9929
  (Alapakkam, Vallam, Chengalpattu), 44.73 km out — NOT rowed.
- **Nazarathpettai**: Wikipedia 'Nazarethpettai' (12.8167, 79.7333) is a
  different place near Kanchipuram; Wikidata Q6983328 (13.0422, 80.0787,
  "Neighbourhood in Tiruvallur district") is the Poonamallee one.
- **Manali**: Nominatim returned 13.2840, 80.2401 (a Manali village in the
  north); Wikipedia 'Manali, Chennai' 13.16361, 80.25856 is the town.
- **Athipattu, Sembakkam, Pallavaram, Chengalpattu, Kancheepuram,
  Uthiramerur, Tiruttani**: Nominatim points were for different places of
  the same name; Wikipedia coordinates used instead. (All outside the
  corridor except Pallavaram, 10.43 km — see §7.)
- **Soorapattu / Kovalam / Vallam / Pudupattinam**: Nominatim retry hits
  were wrong-place (Soorapattu 12.09, 79.38; Kovalam 8.08, 77.52 in Kerala;
  Vallam 10.72, 79.06 in Thanjavur; Pudupattinam 10.77, 79.17) and were
  rejected in favour of Wikidata P625 points for the right places.
- **Thiruverkadu**: no Wikipedia coordinates and no Wikidata P625;
  resolved by Nominatim structured search (city=Thiruverkadu, state=Tamil
  Nadu): 13.0725486, 80.1241964 (suburb, Poonamallee, Thiruvallur).
- **Vallam (CT)**: coordinate NOT firmly established — two candidate
  Vallams exist (Chengalpattu-taluk village 12.6808, 79.9965; Vallam
  Vadagal near Sriperumbudur 12.91, 79.92). The Chengalpattu one is used
  (DCHB code-neighbourhood: Singaperumalkoil/Kovalam group; the
  Delimitation Order lists a "Vallam" village under 32 Chengalpattu), flagged
  as probable/unconfirmed in the raw merge. It is ~44.57 km from the river
  either way — the identification does not affect inclusion.
- **Madambakkam**: the DCHB lists TWO towns of this name — Madambakkam
  (CT) 11,673 and Madambakkam (TP) 31,681. The (CT) is the Sriperumbudur-
  taluk village (Delimitation Order 29 lists "Madambakkam" village); the
  (TP) is the Tambaram one (Order 31). Both share one Nominatim point in
  the raw merge (the Tambaram one) and both are 17.51 km out — neither is
  rowed, so the (CT) coordinate is left unresolved here.
- **Pallavaram**: the DCHB lists Pallavaram (CB) 43,795 and Pallavaram
  (M + OG) (Part) 215,417; both share the Pallavaram town point (Wikipedia
  12.9675, 80.1491), both 10.43 km out — neither rowed (see §7).

## 6. MLAs — 2026 winners, by constituency

| Constituency (AC no.) | MLA (2026) | Party | Rows | Source |
|---|---|---|---|---|
| Thiruvallur (4) | Dr. T. Arunkumar | Tamilaga Vettri Kazhagam | 4 | ECI-based lists (MyNeta omits) |
| Poonamallee (SC) (5) | Prakasam.R | Tamilaga Vettri Kazhagam | 8 | MyNeta TN 2026 |
| Avadi (6) | R.Ramesh Kumar | Tamilaga Vettri Kazhagam | 5 | MyNeta TN 2026 |
| Maduravoyal (7) | Rhevanth Charan | Tamilaga Vettri Kazhagam | 9 | MyNeta TN 2026 |
| Ambattur (8) | Balamurugan.G | Tamilaga Vettri Kazhagam | 1 | MyNeta TN 2026 |
| Madhavaram (9) | M.L.Vijayprabhu | Tamilaga Vettri Kazhagam | 5 | MyNeta TN 2026 |
| Thiruvottiyur (10) | Senthil Kumar. N | Tamilaga Vettri Kazhagam | 3 | MyNeta TN 2026 |
| Harbour (18) | P. K. Sekarbabu | DMK | 1 | ECI-based lists (MyNeta omits) |
| Alandur (28) | M.Harish | Tamilaga Vettri Kazhagam | 8 | MyNeta TN 2026 |
| Sriperumbudur (SC) (29) | Thennarasu.K | Tamilaga Vettri Kazhagam | 6 | MyNeta TN 2026 |
| Pallavaram (30) | J.Kamatchi | Tamilaga Vettri Kazhagam | 5 | MyNeta TN 2026 |

54 of 55 rows are TVK, 1 (Chennai/Harbour) is DMK. The 2021 winners were
NOT used anywhere: e.g. Poonamallee was AIADMK (A. Krishnaswamy) in 2021
and is TVK (Prakasam.R) in 2026; Avadi was DMK (S. M. Nasar) in 2021 and
is TVK (R.Ramesh Kumar) in 2026; Ambattur was DMK in 2021 and is TVK in
2026. Delimitation notes: Ambattur (M) is split between Ambattur AC
(wards 1–34, 37–51) and Maduravoyal AC (wards 35, 36, 52) — the town row
uses Ambattur AC. Manali is listed as (TP) in the 2008 Order and (M) in
the 2011 DCHB — same town.

## 7. Not rowed

Near-misses (10–12 km, town point just outside the test — none flagged,
none presented as river towns):
Kottivakkam 10.12, Pallavaram (CB) 10.43, Pallavaram (M + OG) (Part)
10.43, Mathur 10.45, Moovarasampettai 10.67, Perungudi 10.70,
Puzhithivakkam (Ullagaram) 10.82, Nandambakkam is IN at 5.90 (see §5),
Koilambakkam 11.52, Thiruneermalai 11.37, Madippakkam 11.72, Palavakkam
11.96. Closest of all is Kottivakkam (10.12 km) on the ECR; Puzhal (9.96
km, rowed) is its mirror image inside the line — both are within
coordinate precision of the boundary and are flagged as such on their
rows/notes.

Major towns excluded, with reason:
- **Tambaram** (174,787, 15.63 km) — Adyar-basin town (Tambaram AC), not
  a Cooum town; south of the corridor.
- **Kancheepuram** (164,384, 29.06 km) — district HQ, but a Palar-basin
  town, ~29 km away; not a Cooum town.
- **Sriperumbudur taluk vs town**: only the town is flagged; no other
  Sriperumbudur-taluk town is within 10 km except the rowed ones.
- **Alandur-area south-Chennai towns** (Medavakkam, Vengavasal,
  Sembakkam, Chitlapakkam, Perungalathur, Peerkankaranai, Vandalur,
  Urapakkam, Guduvancheri, Maraimalainagar, Madambakkam ×2, Jalladiampet,
  Pallikaranai, Sholinganallur, Injambakkam, Neelankarai, Palavakkam) —
  all 12–36 km out, Adyar/Pallikaranai basin, not rowed.
- **North Thiruvallur towns** (Gummidipoondi, Ponneri, Minjur, Athipattu,
  Arani, Uthukkottai, Tiruttani, Pallipattu, Pothatturpettai, Nallur,
  Peddikuppam, Alamathi, Padianallur, Naravarikuppam, Theerthagiriyampattu,
  Kattivakkam, Edayanchavadi, Madaharpakkam, Kodivalasa, Vanganur,
  Ammavarikuppam, Srikalikapuram) — all 12–53 km out, not rowed.
- **Kancheepuram-district south towns** (Chengalpattu, Thiruporur,
  Mamallapuram, Tirukalukundram, Madurantakam, Karunguzhi, Acharapakkam,
  Edakalinadu, Pudupattinam, Kovalam, Muthukadu, Uthiramerur, Sevilimedu,
  Walajabad, Nattapettai, Thenambakkam, Orikkai, Ayyampettai,
  Sirukaveripakkam, Konerikuppam, Alapakkam, Vallam) — all 20–82 km out,
  not rowed.
- **Adyar river towns are NOT built here** — the Adyar is a separate
  dataset (brief instruction); no Adyar town was rowed as a Cooum town,
  and the south-bank towns rowed here (Pammal, Alandur, Anakaputhur,
  Polichalur, Meenambakkam, Tirusulam, Nandambakkam, Manapakkam) are in
  only because their town points fall within 10 km of the Cooum line, per
  the corridor rule — they sit between the Cooum and the Adyar and are
  noted as south-bank in the build record.

## 8. Biggest gaps / things to re-check

- **Puzhal (9.96 km) and Kottivakkam (10.12 km)** sit on either side of
  the 10 km line within coordinate error. If the river worker's final
  centreline moves, either could flip; the rows carry the marginality note.
- **Vallam (CT) coordinate** is probable, not confirmed (§5); it does not
  affect any row.
- **Madambakkam (CT) coordinate** is unresolved (§5); neither Madambakkam
  is rowed.
- **Chennai UA**: the row uses the Municipal Corporation town-proper
  population (4,646,732), not the 8,696,010 urban agglomeration — same
  town-proper rule as Kosi/Gandak/Vaigai.
- **Pallavaram (M + OG) (Part) literates** parse error (§1) — needs a
  re-parse if Pallavaram is ever rowed (it is 10.43 km out, so not now).
- **River line — ASSEMBLY CORRECTION (29 Nov 2026):** the towns layer was
  built against the 62.87 km relation-only line in `raw/cooum_centreline.json`.
  The river worker's final line is **73.1 km** (relation 11901885 + Cooum-named
  way 164799200 upstream). The coordinator re-measured all 55 towns and all
  134 candidate towns against the final line: only ONE town changed by more
  than 0.05 km — **Perambakkam 3.31 → 0.28 km** (the added upstream way runs
  right past it; corrected in people.csv and in the table above) — and it stays
  in-corridor either way. **Zero in/out status changes** among all 134
  candidates; marginal towns unchanged (Puzhal 9.96 IN, Kottivakkam 10.12 OUT,
  Tiruvottiyur 9.50, Manali 9.38, Chinnasekkadu 9.28). The 62.87 km figure
  below is the towns layer's provisional line, superseded by the final 73.1 km
  line; distances in this file are otherwise as measured (≤0.04 km
  method-level differences vs the coordinator's re-measurement).
- **By-elections**: none of the 11 Cooum ACs is vacant as of 29 Nov 2026
  (§1), but Kolathur's vacancy (Nov 2026) shows seats can change fast —
  re-verify MLAs if this file is reused after any by-election.
