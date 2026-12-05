# Chambal river — towns notes

24 towns/villages, Census 2011 population sum **2,526,317** (23 towns with a
verified figure; Janapav's population is blank — see Gaps). Three states:
Madhya Pradesh (14), Rajasthan (8), Uttar Pradesh (2). Built 27 Nov 2026 by
`work/build_people_chambal.py` (reproducible; re-running it regenerates
`people.csv` + `people.geojson` exactly, and regenerates
`work/town_distances.json`).

## Centreline and inclusion rule

- Centreline: OSM relation **8385364** ("Chambal", `waterway=river`), staged
  in `raw/osm_chambal_relation.xml` — 6,149 nodes, 7 ways, 6 `main_stream`
  members. Built with `work/build_centreline_chambal.py`: **5,954 points,
  1,011.6 km**, origin 22.51903, 75.69165 (near Janapav/Mhow), confluence
  26.49250, 79.25016 (Yamuna near Etawah). Direct Overpass queries failed
  (406, then 429, then 502 at capacity), so the staged relation was used.
- Distances are Haversine from the town centroid to the nearest centreline
  vertex, computed in the build script (`work/town_distances.json`).
- **Tier 1 (19): centroid within 10 km of the centreline:** Janapav (6.45
  km), Mhow (7.50), Mhowgaon (6.00), Santer (1.04), Gujarkheda (9.37 —
  landmark proxy, see Gaps), Nagda (2.31), Rawatbhata (0.10), Kota (0.15),
  Keshoraipatan (1.57), Kaprain (5.78), Sultanpur (5.90), Digod (7.61),
  Itawa (9.41), Mandrail (4.74), Dholpur (4.33), Ambah (9.51), Jhundpura
  (7.73), Pinahat (2.10), Bah (7.97).
- **Tier 2 (5): district headquarters outside 10 km, kept as the
  administrative centre for the basin stretch** (Musi precedent: Bhongir/
  Nalgonda): Morena (16.55 km), Sheopur (23.53), Mandsaur (36.26), Ratlam
  (36.44), Etawah (10.97 — confluence district HQ; also appears in the
  Yamuna dataset).
- **featured = True only for the six major towns:** Kota, Dholpur, Morena,
  Mandsaur, Ratlam, Nagda. (Hindon convention: non-featured rows carry an
  empty `featured` field, not the string "False".)
- Livelihoods are qualitative only in every row (no district B-series
  worker split compiled — permitted by the task; the `livelihoods` JSON
  says so plainly). `urban_pct`/`rural_pct`/`urban_rural_basis` are blank
  for all rows, as in Hindon.

## Excluded (with reasons — not silently dropped)

- **Shamgarh (15.57 km) — the one task-named town the method excludes.**
  The task called it a "major town on it", but its centroid is 15.57 km
  from the centreline (nearest point 24.079, 75.524) and a web search on
  27 Nov 2026 found no source placing it on the river bank (one source
  puts the Chambal 18 km from its centre). It is not a district HQ, so it
  fails both the 10 km rule and the Tier-2 rule. Admitting it would also
  admit Suwasra, Sitamau and Garoth on the same logic. Recorded here, not
  re-included.
- **Just outside 10 km, no Tier-2 justification:** Kaithoon (10.21),
  Sabalgarh (10.67), Indergarh (10.73), Unhel (10.91), Khachrod (11.18),
  Manpur (12.08 — Mhow tehsil NP, pop 7,621; its correct geocode
  22.4322, 75.6206 was found 27 Nov 2026), Lakheri (12.29), Suwasra
  (12.42), Kailaras (12.89), Sitamau (13.25), Khandar (13.30), Barnagar
  (13.39), Porsa (13.70), Rajakhera (14.71), Bhanpura (15.35), Talera
  (16.52), Bari (17.01), Joura (18.98), Jaora (19.21), Alot (19.35),
  Garoth (19.71), Saipau (23.21), Vijaypur/Sheopur (24.95), Mahidpur
  (25.78), Mandana (26.40), Sapotra (26.43), Manasa (27.74), Bamor
  (27.69 — Morena NP; correct geocode 26.2463, 77.7688, Joura tehsil),
  Fatehabad (28.64), Chechat (29.95), Baseri (30.27 — Dholpur tehsil HQ;
  correct geocode 26.7479, 77.5414 found 27 Nov 2026).
- **District HQs excluded as too far / not basin-centre:** Bundi (32.29 —
  the closest call), Ramganj Mandi (33.45), Badoda/Sheopur (35.01 —
  tehsil HQ point), Modak (36.11), Piploda (37.90), Malhargarh (38.18),
  Dhamnod (40.22), Badoda/Ratlam (40.37), Sangod (45.26), Baran (45.67),
  Narayangarh (46.24), Neemuch (52.11), Karahal (56.15), Jhalrapatan
  (57.09), Atru (77.93), Kawai (86.00), Chhabra (102.52).
- **Could not be geocoded reliably:** Jaura Khurd (CT, Morena, pop
  32,087) — Nominatim returned nothing on two attempts (27 Nov 2026);
  no verified coordinates, so no include/exclude call could be made. It
  sits near Joura (18.98 km out), so it is unlikely to fall inside the
  buffer, but that is not verified — recorded here, not assumed.
- Resolved the same day and therefore NOT in the unresolved list: Manpur
  (12.08 km, excluded), Gujarkheda (included via the square proxy),
  Bamor (27.69 km, excluded), Baseri (30.27 km, excluded).

## Per-town source trace

Population basis throughout: Census 2011 town-proper (M Corp / NPP / NP /
M / CT / village) — **not** urban agglomerations. Literacy is the
**effective rate (age 7+)** throughout; see "The crude-vs-effective trap"
below. Density = population / area, rounded, computed in the build script.

| Town | Basis | Pop 2011 | Area km² | Literacy % (eff.) | SR | MLA (tier) |
|---|---|---|---|---|---|---|
| Janapav (MP) | — (blank) | — | — | — | — | Usha Thakur, BJP, Mhow, 2023 (T1) |
| Mhow (MP) | Mhow Cantt CB | 81,702 | 18.93 | 85.78 | 862 | Usha Thakur, BJP, Mhow, 2023 (T1) |
| Mhowgaon (MP) | NP | 30,012 | 13.0 | 87.40 | 900 | Usha Thakur, BJP, Mhow, 2023 (T1) |
| Santer (MP) | CT | 6,540 | — | 88.2 | 946 | Usha Thakur, BJP, Mhow, 2023 (T1) |
| Gujarkheda (MP) | CT | 5,409 | — | — (crude 79.44) | 888 | Usha Thakur, BJP, Mhow, 2023 (T1) |
| Nagda (MP) | M | 100,039 | 23.83 | 80.71 | 947 | Tej Bahadur Singh Chauhan, BJP, Nagda-Khachrod, 2023 (T1) |
| Rawatbhata (RJ) | M | 37,699 | 21.53 | 85.82 | 927 | Dr. Suresh Dhakar, BJP, Begun, 2023 (T1) |
| Kota (RJ) | M Corp | 1,001,694 | 527.0 | 82.80 | 895 | Shanti Dhariwal, INC, Kota North, 2023 (T1) |
| Keshoraipatan (RJ) | M | 24,627 | — | 78.79 | 939 | C. L. Premi Bairwa, INC, Keshoraipatan, 2023 (T1) |
| Kaprain (RJ) | M | 20,748 | — | 73.45 | 929 | C. L. Premi Bairwa, INC, Keshoraipatan, 2023 (T1) |
| Sultanpur (RJ) | village | 16,684 | 19.37 | 75.76 | 918 | Chetan Patel Kolana, INC, Pipalda, 2023 (T1) |
| Digod (RJ) | village | 5,005 | — | 80.70 | 929 | Heeralal Nagar, BJP, Sangod, 2023 (T1) |
| Itawa (RJ) | village | 26,741 | — | 74.33 | 924 | Chetan Patel Kolana, INC, Pipalda, 2023 (T1) |
| Mandrail (RJ) | village | 8,590 | 7.43 | 70.30 | 873 | Hansraj Meena, BJP, Sapotra, 2023 (T1) |
| Dholpur (RJ) | M+OG | 133,075 | 32.03 | 75.73 | 866 | Shobharani Kushwah, INC, Dholpur, 2023 (T1) |
| Ambah (MP) | M | 47,177 | — | 78.97 | 880 | Devendra Sakhwar, INC, Ambah, 2023 (T1) |
| Jhundpura (MP) | NP | 9,803 | 12.59* | 69.23 | 837 | Sarla Vijendra Rawat, BJP, Sabalgarh, 2023 (T2) |
| Pinahat (UP) | NP | 18,709 | — | 68.3 | 894 | Rani Pakshalika Singh, BJP, Bah, 2022 (T2) |
| Bah (UP) | NPP | 16,211 | — | 78.00 | 893 | Rani Pakshalika Singh, BJP, Bah, 2022 (T2) |
| Morena (MP) | M | 200,482 | 12.00 | 79.22 | 850 | Dinesh Gurjar, INC, Morena, 2023 (T1) |
| Sheopur (MP) | M+OG | 71,951 | 6.29 | 73.05 | 913 | Babu Jandel, INC, Sheopur, 2023 (T1) |
| Mandsaur (MP) | M | 141,667 | 50.0 | 85.71 | 954 | Vipin Jain, INC, Mandsaur, 2023 (T1) |
| Ratlam (MP) | M Corp | 264,914 | 39.19 | 86.80 | 964 | Chetanya Kasyap, BJP, Ratlam City, 2023 (T1) |
| Etawah (UP) | NPP | 256,838 | 28.94 | 81.75 | 896 | Sarita, BJP, Etawah, 2022 (T1) |

\* Jhundpura area 12.59 km² is from the City Development Plan (tentative).

## MLA verification

- **Tier 1 — MyNeta (ADR) winners lists (21 towns):** Rajasthan 2023
  (served table: 187 of 200 winners), Madhya Pradesh 2023 (209 of 230),
  Uttar Pradesh 2022 (369 of 403). Raw HTML in
  `work/myneta_*_winners.html`, parsed rows in `work/myneta_*_rows.json`.
  Seats were found only under variant spellings in several cases — always
  grepped case-insensitively with `(SC)`/`(ST)` suffixes and variants
  (e.g. "NAGADA-KHACHROD", "DR.AMBEDKAR NAGAR -MHOW", "KESHORAIPATAN
  (SC)", "MANDSOUR"). Mandsaur's Vipin Jain IS in the served MP table
  (seat "MANDSOUR") — an early grep for "MANDSAUR" missed it.
- **Tier 2 — Wikipedia constituency articles citing ECI results (3
  towns):** Sabalgarh (Jhundpura — Sarla Vijendra Rawat, BJP, 66,787
  votes; one stale compilation, jagranjosh.com, still lists the 2018
  winner Baijnath Kushwah) and Bah (Pinahat, Bah — Rani Pakshalika
  Singh, BJP, 2022). Both seats are absent from the served MyNeta
  tables. Wikitext saved in `work/wiki_ac_*.txt`.
- Constituency assignments that needed a source, not a guess: Rawatbhata
  → Begun AC (gramvikas/onefivenine village records); Mandrail →
  Sapotra AC (Wikipedia Sapotra article extent + village records);
  Digod village → Sangod AC (see below); Kaprain → Keshoraipatan AC
  (Keshoraipatan tehsil); Mhowgaon/Santer/Gujarkheda → Mhow AC (Mhow
  tehsil); Jhundpura → Sabalgarh AC (Sabalgarh tehsil); Janapav → Mhow
  AC (Mhow tehsil; extent not directly confirmed — flagged in the row
  notes).
- **Digod has no assembly constituency of its own.** Digod AC was
  abolished in the 2008 delimitation; Sangod AC now comprises Sangod
  tehsil plus parts of Digod tehsil. Digod village is in Sangod AC: the
  Sangod Vikas Rath route passed through Digod (thenewsstrike.com, Nov
  2026) and onefivenine lists Digod-tehsil villages under Sangod AC
  (MLA Heeralal Nagar). MLA is therefore Tier 1 via the MyNeta
  "SANGOD" row — not a guessed "Digod" winner (no such seat exists).
- No MLA was left blank. 24/24 verified.

## The crude-vs-effective trap

censusindia2011.com publishes **crude** literacy (literates / total
population) in its town/tehsil/village tables. The effective (7+) rate
was computed from literate and 0–6 counts wherever both were available,
or the field was left blank:

- Sultanpur: crude 66.26% → effective 75.76% (11,054 literate of 14,592
  aged 7+). Digod: crude 70.09% → effective 80.70% (3,508 of 4,347).
  Itawa: crude 63.88% → effective 74.33% (17,081 of 22,981; agrees with
  voiceofvillage.com's 74.3%). Dholpur: 75.73% from citypopulation.de
  A7+ counts (86,625 of 114,385); Wikipedia's 76.56% is
  municipality-only. Ambah: 78.97% from citypopulation.de A7+
  (32,163 of 40,729). Jhundpura: 69.23% from citypopulation.de A7+
  (5,709 of 8,247). Pinahat: 68.3% (10,595 of 15,520). Bah: 78.00%
  (10,950 of 14,038).
- Santer: tehsil-list 78.07% is crude; 88.2% effective comes from
  censusindia.co.in. Gujarkheda: only the crude 79.44% was found, so
  literacy is blank rather than publishing a crude rate as effective.
- Nagda: crude 71.44% vs effective 80.71%. Rawatbhata: crude 75.29% vs
  effective 85.82%.

## Source errors corrected (do not re-introduce)

- **Dholpur:** use Dhaulpur (M+OG) 133,075 — not municipality-only
  126,142, not UA 133,229; Wikipedia infobox 246,489 is a 2021 estimate.
- **Ambah:** Wikipedia 258,689 is the **tehsil**; town (M) is 47,177.
- **Rawatbhata:** Wikipedia 51,965 = 37,701 + 14,266 from a later
  municipal expansion; Census 2011 town (M) is 37,699.
- **Mhow:** Wikipedia 85,023 is the 2001 figure; Census 2011 town is
  Mhow Cantt (CB) 81,702.
- **Nagda:** Wikipedia infobox 307,053 is a 2026/tehsil-scale figure;
  Census 2011 (M) is 100,039.
- **Sheopur:** use (M+OG) 71,951 (literacy 73.05%, SR 913), noting
  M-only 68,820 (literacy 73.13%, SR 915).
- **Etawah:** use NPP 256,838 (citypopulation.de + censusindia2011
  tehsil table agree); Wikipedia prose 256,790 is a provisional variant.
- **Morena:** use 200,482 (DCHB + citypopulation.de + census2011.co.in
  agree); Wikipedia infobox 200,483 differs by 1. Area 12.00 km²
  (citypopulation.de); Wikipedia infobox says 80 — conflict recorded.
- **Mandsaur:** use 141,667 (M); Wikipedia prose 141,468 is provisional
  with inconsistent M/F.
- **Ratlam:** use M Corp 264,914, not UA 273,998.
- **Santer vs Gujarkheda (censusindia2011.com mix-up):** the site's
  "Santer (CT)" town page shows pop 5,409, M 2,865 / F 2,544, literacy
  79.44% — those are **Gujarkheda's** figures (Mhow tehsil list:
  Gujarkheda CT 5,409, 79.44%, SR 888). Santer CT is 6,540 (tehsil list
  + censusindia.co.in + the same page's own ward table). Both rows use
  the tehsil-list figures.
- **Digod / Itawa (censusindia2011.com slug collisions):** the village
  pages at the expected URLs return *different* villages with the same
  name (Digod pop 1,752; Itawa pop 275, 95% ST). Their figures here
  come from census2011.co.in village pages (by Census code 101963 /
  101762) and mapsofindia.com village pages, which agree with the
  tehsil village lists.
- **Digod is a village, not a town:** Digod tehsil has 0 towns (Census
  2011); Digod village pop is 5,005. There is no Digod Nagar Panchayat.
- **Keshoraipatan area:** citypopulation.de's table value "2590" has
  ambiguous units — not used; area left blank.
- **Kaprain spelling:** "Kapren" in Wikipedia, "Kaprain" in Census
  lists; row uses Kaprain.

## Gaps and open items

- **Janapav: population, literacy, sex ratio blank.** The Census 2011
  figure for the village of Kuti (Janapav Kuti) was not found: the DCHB
  Indore Part B PDF was downloaded and text-searched (no "Kuti" /
  "Janapav" hit) and the census2011.co.in Mhow subdistrict lists were
  checked. The row is kept (river source, 6.45 km from the centreline)
  with blanks, per the build rules. A DCHB Part A (village directory)
  lookup could still find it.
- **Gujarkheda: coordinate is a landmark proxy.** The only geocode found
  is Gujarkheda Square (22.555493, 75.778116, Meta AI place record) on
  the Mhow–Simrol–Khandwa road; Nominatim returns nothing for the town
  itself. Distance 9.37 km is therefore approximate, and the town
  centroid is unverified. If the true centroid is >10 km out, this row
  should move to the excluded list. Literacy is blank (only the crude
  79.44% was found).
- **Santer: coordinate caveat.** Nominatim labels the point Depalpur
  tehsil, but the CT is confirmed in Mhow tehsil — a border settlement;
  the label is treated as a Nominatim error. If the Nominatim point is
  actually a different Santer village in Depalpur tehsil, the distance
  (1.04 km) is wrong; no second Santer settlement was found in the
  Mhow/Depalpur village lists.
- **Areas not found (density blank):** Keshoraipatan, Kaprain, Digod,
  Itawa, Ambah, Pinahat, Bah, Santer, Gujarkheda, Janapav. Jhundpura's
  12.59 km² is tentative (City Development Plan). Mandsaur's 50.0 km²
  is Wikipedia-infobox only.
- **Jaura Khurd (CT, Morena, pop 32,087):** could not be geocoded at
  all (Nominatim NONE twice); no include/exclude call possible.
- **Etawah/Yamuna overlap:** Etawah (Tier 2 here) also appears in the
  Yamuna dataset — the wiring step must namespace STP/town ids by river
  (same note as Hindon/Yamuna overlaps).

## Files

- `people.csv`, `people.geojson` — 24 towns (19 Tier 1 + 5 Tier 2).
- `people_NOTES.md` — this file.
- `work/build_people_chambal.py` — reproducible build script (data table
  in code; distances recomputed from the centreline on every run).
- `work/chambal_centreline.json` — centreline (5,954 points, 1,011.6 km).
- `work/town_distances.json` — regenerated by the build script.
- `work/build_centreline_chambal.py` — centreline builder.
- `raw/osm_chambal_relation.xml` — OSM relation 8385364.
- `work/myneta_rajasthan2023_winners.html` + `*_rows.json`,
  `work/myneta_madhyapradesh2023_winners.html` + `*_rows.json`,
  `work/myneta_uttarpradesh2022_winners.html` + `*_rows.json` — MLA
  sources. `work/wiki_ac_*.txt` — Wikipedia constituency wikitext
  (Mhow, Nagda-Khachrod, Mandsaur, Ambah, Keshoraipatan, Bah, Ladpura).
- `work/wiki_*.txt`, `work/wiki_infobox.json`, `work/wiki_coords*.json`,
  `work/nominatim_towns.json` — town research working files.

## Coordinator's note — Etawah distance (assembly, 27 Nov 2026)

Two Nominatim hits for Etawah gave two centreline distances: the river-line worker measured 9.79 km (in, Tier 1 by its coordinate), the towns worker measured 10.97 km (out, Tier 2) from the coordinate in people.csv (26.77, 79.03). Kept as Tier 2: Etawah sits on the Yamuna at the confluence, not on the Chambal, so the district-HQ Tier-2 inclusion is the honest classification either way, and the towns-worker's coordinate is the one in the file. The 9.79 km figure is recorded here, not used.
