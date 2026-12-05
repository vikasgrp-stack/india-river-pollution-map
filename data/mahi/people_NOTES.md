# Mahi towns — people.csv / people.geojson — NOTES

Built 2026-11-28 by `build_towns.py` (reproducible; re-run it to regenerate both files).
Headers are byte-identical to `data/betwa/people.csv`. GeoJSON mirrors the CSV
(properties = CSV columns except latitude/longitude, which live in the geometry;
`population_2011`, `sex_ratio`, `mla_election_year` are numbers, `featured` is the
string `"True"`/`"False"`, as in the Betwa GeoJSON).

## §0. Summary

- **10 towns, Census 2011 town-proper sum 2,177,318.**
- **featured = true for 7:** Banswara, Kadana, Lunawada, Sevalia, Vadodara, Anand, Khambhat.
- **9 distinct MLAs** (Gulabsinh Chauhan covers both Lunawada and Sevalia):
  Gujarat 2022 (9 towns), Rajasthan 2023 (Banswara).
- Villages included: Kadana, Sevalia, Vasad, Sarod (Betwa Deogarh precedent).
- Petlad, Dabhoi, Sankheda, Karjan checked and EXCLUDED — see §5.

## §1. Method and judgement calls

### 1.1 Corridor distance — waypoint polyline, NOT a GIS buffer
Overpass API is blocked from this environment (406 from overpass-api.de, 000 from
the kumi.systems mirror), so no live OSM centreline could be fetched. Distances
were computed in `build_towns.py` to a waypoint polyline through published
riverside points, downstream order: Banswara (23.55, 74.45) → Kadana dam
(23.2897, 73.8384) → Lunawada (23.1333, 73.6167) → Sevalia (22.8179, 73.4048) →
Vasad (22.45, 73.0667) → Kathana (22.2994, 72.8074, Nominatim) → Khambhat
(22.30, 72.62). The river worker's centreline may refine these by ~1–3 km.

| Town | Distance | Reading |
|---|---|---|
| Banswara, Kadana, Lunawada, Sevalia, Vasad | 0.00 km (waypoints) | on the river / at the dam / on the north bank |
| Borsad | 6.26 km | inside the 10 km corridor |
| Vadodara | 20.86 km | FLAGGED basin town (see below) |
| Anand | 16.23 km | FLAGGED basin town (see below) |
| Khambhat, Sarod | — (estuary) | no numeric centreline distance: downstream of Kathana the river widens into the Gulf of Khambhat estuary, so a centreline distance is not meaningful; both towns sit on the estuary shore |

**Flagged basin towns (beyond 10 km, included by precedent — Mahanadi Raipur):**
Vadodara is the VECL industrial source city and district HQ; a published
crustacean study says the Mahi "flows around 12 km from Baroda" (city edge — the
20.86 km figure is from the city CENTRE point). Anand is the estuary district HQ.
Both are flagged as such in their notes.

### 1.2 Populations — town-proper (M-only), never M+OG
All populations are the municipal core (M) only, per the Betwa convention.
M+OG figures are recorded in the notes for reference only:
Vadodara 1,752,371; Anand 209,410; Khambhat 99,164 (literates 78,055, eff.
literacy 87.88%); Banswara 101,017 (literates 75,972, eff. literacy 85.70%).

### 1.3 Literacy — effective (age 7+)
`literacy_pct` = literates ÷ (population − children 0–6), cross-checked in
`build_towns.py` (asserts to ±0.01). The Vadodara Municipal Corporation's own
census note quotes 81.65% for Vadodara — that is the CRUDE rate
(literates ÷ total population incl. children); the effective rate 90.63% is used.

### 1.4 Urban/rural + livelihoods — district level
District shares from the Census 2011 Primary Census Abstract (DCHB Part B),
main+marginal workers, 4 categories. `livelihoods` is a JSON string with the
four shares, the basis, and a plain-language sentence. Full district tables in §3.

### 1.5 Coordinates
Wikipedia/Wikidata first; Nominatim and mapsofindia where Wikipedia has no page.
Rejected points are recorded in each row's `coord_source` (Nominatim's Anand point
was ~26 km off; its Banswara point ~11 km off).

## §2. Per-row sourcing

| Town | Pop / children / literates | Area | MLA |
|---|---|---|---|
| Banswara (M) | 99,969 / 12,274 / 75,169 — Census 2011 PCA (town code 800601) | 16.01 km², citypopulation.de (given for M+OG 101,017 — density indicative) | Arjun Singh Bamaniya, INC, Banswara (ST), 2023 — MyNeta Rajasthan 2023 winners list (93,017 votes, margin 1,400) |
| Kadana (village 517923) | 1,520 / 155 / 1,166 — DCHB Panch Mahals Part B + census2011.co.in village page | 244.16 ha, DCHB Part B | Kuberbhai Mansukhbhai Dindor, BJP, Santrampur (ST), 2022 — MyNeta Gujarat 2022 winners list (49,964 votes). Santrampur AC = Santrampur + Kadana talukas |
| Lunawada (M) | 36,954 / 4,457 / 28,737 — Census 2011 PCA (town code 802583) | 12.77 km², citypopulation.de | Gulabsinh Somsinh Chauhan, INC, Lunawada, 2022 — MyNeta Gujarat 2022 winners list |
| Sevalia (village 518387) | 457 / 78 / 268 — DCHB Panch Mahals Part B + census2011.co.in village page | 71.02 ha, DCHB Part B | Gulabsinh Somsinh Chauhan, INC, Lunawada, 2022. Village is in Lunawada taluka (DCHB village PCA, Lunawada CD block) → Lunawada AC |
| Vasad (village 516943) | 14,384 / 1,478 / 11,525 — DCHB Anand Part B | 1,358.32 ha, DCHB Part B | Amit Chavda, INC, Anklav, 2022 — MyNeta Gujarat 2022 winners list. Vasad is in Anklav AC per ECI Delimitation Order 2008 (Anklav AC segments list includes Vasad), NOT Anand AC — corrected during this build |
| Borsad (M) | 63,377 / 7,636 / 49,079 — Census 2011 PCA (town code 802568) | 24.89 km², citypopulation.de | Solanki Ramanbhai Bhikhabhai, BJP, Borsad, 2022 — MyNeta Gujarat 2022 winners list (margin 11,165). Rajendrasinh Parmar (INC) was runner-up, NOT winner (he won in 2017) — corrected during this build |
| Vadodara (M Corp.) | 1,670,806 / 165,559 / 1,364,157 — Census 2011 PCA (town code 802563) | 159.31 km², VMC census note (globemetrics cites Census A-4 166.2 km² as an alternative) | Manisha Vakil, BJP, Vadodara City, 2022 — MyNeta Gujarat 2022 winners list (130,705 votes, margin 98,597) |
| Anand (M) | 198,282 / 21,269 / 158,375 — Census 2011 PCA (town code 802562) + census2011.co.in city page (M-only children 21,269; the 22,542 figure is M+OG) | 47.89 km², Wikipedia Geography section (2011 municipal area; infobox 85.67 km² is the post-2024 corporation area; mapsofindia 22.7 km² is a 2010 figure) | Yogesh R. Patel (Bapji), BJP, Anand, 2022 — MyNeta Gujarat 2022 winners list (margin 41,623) |
| Khambhat (M) | 83,715 / 8,569 / 66,236 — Census 2011 PCA (town code 802567) + populationindia.com town page (M-only split) | NOT published for M-only — blank (M+OG area 80.77 km², citypopulation.de) | Chiragkumar Arvindbhai Patel, INC, Khambhat, 2022 — MyNeta Gujarat 2022 winners list (margin 3,711) |
| Sarod (village 521873) | 7,854 / 1,000 / 5,723 — DCHB Bharuch Part B + census2011.co.in village page | 7,380.23 ha, village directory (vill.co.in) | Devkishordasji Bhaktisvarupdasji Swami, BJP, Jambusar, 2022 — MyNeta Gujarat 2022 winners list (91,533 votes, margin 27,380). Jambusar AC = Jambusar + Amod talukas |

## §3. District PCA tables (Census 2011, DCHB Part B)

All shares are main+marginal workers; sums cross-checked in the build session.

**Panch Mahals** (pop 2,390,776; urban 334,827 = 14.01%, rural 85.99%;
literates 1,440,805, eff. literacy 71.0%): workers 1,097,507 — cultivators
456,768 (41.6%), agricultural labourers 376,038 (34.3%), household industry
10,771 (1.0%), other workers 253,930 (23.1%). Main 685,141 / marginal 412,366.

**Vadodara** (pop 4,165,626; urban 2,065,771 = 49.59%, rural 50.41%;
literates 2,893,080, eff. literacy 78.92%): workers 1,693,473 — cultivators
312,126 (18.4%), agricultural labourers 570,361 (33.7%), household industry
17,680 (1.0%), other workers 793,306 (46.8%). Main 1,360,660 / marginal 332,813.

**Anand** (pop 2,092,745; urban 634,987 = 30.34%, rural 69.66%; literates
1,551,253, eff. literacy 84.37%): workers 844,794 — cultivators 152,412 (18.0%),
agricultural labourers 346,329 (41.0%), household industry 16,460 (1.9%),
other workers 329,593 (39.0%). Main 690,031 / marginal 154,763.

**Bharuch** (pop 1,551,019; urban 524,959 = 33.84%, rural 66.16%; literates
1,118,276, eff. literacy 81.51%): workers 627,124 — cultivators 78,120 (12.5%),
agricultural labourers 253,577 (40.4%), household industry 8,902 (1.4%),
other workers 286,525 (45.7%). Main 526,541 / marginal 100,583.

**Banswara** (pop 1,797,485; urban 127,621 = 7.10%, rural 92.90%; literates
829,343, eff. literacy 56.33%): workers 916,574 — cultivators 546,569 (59.6%),
agricultural labourers 199,370 (21.8%), household industry 19,818 (2.2%),
other workers 150,817 (16.5%). Main 542,983 / marginal 373,591.

## §4. MLA verification

All MLAs verified 2026-11-28 against the MyNeta winners lists
(Gujarat 2022: myneta.info/Gujarat2022; Rajasthan 2023) and, for the
village-to-constituency mappings, the ECI Delimitation Order 2008 segment lists
(Wikipedia constituency pages, citing the Delimitation Commission):
- Kadana village → Santrampur (ST): Santrampur AC covers Santrampur + Kadana talukas.
- Sevalia village → Lunawada: village is in Lunawada taluka (DCHB).
- Vasad village → Anklav: Anklav AC segments list includes Vasad among the Anand
  Taluka (Part) villages. (Anand AC's own segment list does NOT include Vasad.)
- Sarod village → Jambusar: Jambusar AC covers Jambusar + Amod talukas.
- Banswara constituency name is "Banswara (ST)" — IndiaVotes' "Banswada" is a
  transliteration quirk, not used. MLA spelling: "Arjun Singh Bamaniya"
  (MyNeta affidavit spelling "ARJUN SINGH BAMANIYA"; variants Bamniya/Bamaniya seen).

## §5. Exclusions (checked, not included)

- **Petlad (M, 55,330)** — 16.39 km from the centreline by the waypoint polyline
  (~25 km from the river at Vasad's latitude). Beyond the 10 km corridor, not a
  district HQ, no direct river link. Excluded. (Wikipedia infobox "227,031" is
  wrong — the town is 55,330.)
- **Dabhoi (22.1376, 73.4162)** — ~50 km east of the Mahi main stem. Excluded.
- **Sankheda (22.1716, 73.5798)** — ~60 km away, on the Orsang tributary. Excluded.
- **Karjan (22.053, 73.1235)** — ~40 km away, on the Karjan tributary. Excluded.
- **Kheda district** — no included town is in Kheda. The Kheda "Sevalia Rs"
  (PIN 388245) is only a post office serving Galteshwar villages across the river;
  it is NOT the included Sevalia.

## §6. Traps caught

- censusindia2011.com's "Sevaliya, Lunawada, pop 2,466" page is mislabelled — those
  figures (M 1,289 / F 1,177) are Agarwada village (code 518327) per DCHB Part B.
  Sevaliya is 457.
- Wikipedia's "129,545" for Kadana is the taluka total, not the village (1,520).
- Wikipedia Khambhat article text "201,964" is wrong (stale/taluka figure); town is
  83,715 (M) / 99,164 (M+OG).
- Wikipedia Petlad infobox "227,031" is wrong; town is 55,330.
- Wikipedia Banswara infobox "100,128" is stale; town-proper is 99,969.
- mapsofindia Borsad "54,381" is a different/wrong unit; town is 63,377.
- censusindia2011.com's Anand (M) 209,410 conflates M+OG; M-only is 198,282.
- VMC's own census note gives Vadodara average literacy 81.65% — crude rate
  (literates ÷ total incl. children), not the effective 90.63% used here.
- Khambhat Wikipedia infobox area 2,932.9 km² is the taluka, not the town.
- Nominatim points rejected: Anand (22.474, 72.736, ~26 km off), Banswara
  (23.4915, 74.3502, ~11 km off). Nominatim labels Sevalia "Godhra Taluka" but
  the DCHB village PCA places it in the Lunawada CD block.

## §7. Gaps and uncertainties

1. **Khambhat M-only area unpublished** — area and density are blank. M+OG area
   80.77 km² (citypopulation.de) is recorded in the notes.
2. **Vadodara area** — 159.31 km² (VMC census note) used; globemetrics cites
   Census A-4 166.2 km² as an alternative. Density 10,487.7/km² follows the
   159.31 figure.
3. **Anand area** — 47.89 km² (Wikipedia Geography section, 2011 municipal area)
   used; the infobox 85.67 km² (post-2024 corporation) and mapsofindia 22.7 km²
   (2010) are recorded as alternatives.
4. **Banswara area** — 16.01 km² (citypopulation.de) is given for the M+OG total
   (101,017); the density computed on the M-only population is indicative.
5. **Sevalia coordinates** — Nominatim point only; no Wikipedia page, no published
   village coordinate. The DCHB confirms the village's taluka (Lunawada).
6. **Kadana DCHB text extraction** — one pdftotext line in the DCHB village tables
   (pm.txt line 4929) interleaves columns from adjacent tables and does not parse
   as SC/ST/literate figures; Kadana literacy (85.42%, literates 1,166) is taken
   from the census2011.co.in village PCA mirror, consistent with the DCHB
   population and 0–6 counts.
7. **Corridor distances are approximate** — waypoint polyline, not a GIS buffer on
   the final centreline (Overpass blocked); the river worker's centreline may
   refine them by ~1–3 km. Waypoint towns are reported as "on the river" rather
   than "0.00 km".
8. **2011 geography** — Kadana taluka was in Panch Mahals in 2011; it is now in
   Mahisagar district. District assignments in this file follow 2011 geography.

## §8. Raw sources saved

`work/towns/raw/`:
- `DCHB_PanchMahals_PartB.pdf` + `pm.txt` (pdftotext extraction, 14,889 lines)
- `DCHB_Vadodara_PartB.pdf` + `vad.txt` (23,500 lines)
- `DCHB_Anand_PartB.pdf` (first copy, unparseable — trailer/xref errors) +
  `DCHB_Anand_PartB2.pdf` + `ana2.txt` (9,683 lines)
- `DCHB_Bharuch_PartB.pdf` + `bha.txt` (11,208 lines)
- `DCHB_Banswara_PartB.pdf` + `ban.txt` (15,079 lines)
- `DCHB_Kheda_PartB.pdf` (downloaded, not needed — no included town is in Kheda)
- `wiki_coords.json` (Wikipedia API coordinates)
- `mahi_overpass.json` (failed Overpass attempt — 406 error page, kept as evidence)

Browser-verified (not curl-downloadable, cited by URL in the rows):
- populationindia.com town PCA pages (Khambhat 802567, Lunawada 802583,
  Borsad 802568, Banswara 800601, Anand 802562)
- census2011.co.in village pages (Kadana 517923, Sevaliya 518387, Sarod 521873)
  and Anand city page (335-anand)
- MyNeta Gujarat 2022 / Rajasthan 2023 winners lists
  (myneta.info/Gujarat2022/index.php?action=show_winners&sort=candidate)
- ECI Delimitation Order 2008 segment lists (Anklav, Santrampur, Jambusar ACs)
