# Hindon river — towns notes

20 towns/villages, Census 2011 population sum **5,918,089**. Single state:
Uttar Pradesh. Built 27 Nov 2026 by `work/build_people_hindon.py`
(reproducible; re-running it regenerates `people.csv` + `people.geojson`
exactly).

## Tiers and inclusion rule

- **Tier 1 (15): centroid within 10 km of the Hindon main stem**
  (distance from `work/town_distances.json`, Wikipedia/Nominatim
  coordinates to the OSM centreline): Saharanpur (0.46 km), Ghaziabad
  (1.42), Greater Noida (2.58), Muradnagar (7.01), Dadri (9.67),
  Deoband (9.97), Loni (10.33 by Wikipedia coords / 9.26 by Nominatim —
  kept in Tier 1, discrepancy documented), Budhana (1.31), Charthawal
  (4.11), Gagalheri (8.06), Titawi (1.17), Bisrakh (0.88), Baparsi (0.53),
  Surana (0.51), Noida (9.12).
- **Tier 2 (5): centroid outside 10 km, kept for a stated reason:**
  Muzaffarnagar (17.25 km — district HQ; its drains/STPs discharge to the
  Hindon system via the Titawi/Budhana drains), Meerut (22.83 km — district
  HQ; the Hindon passes through Meerut district at Baparsi, the Sardhana
  drain and the Kinauni reach), Shamli (17.64 km — district HQ; Shamli
  drain flows via the Krishni to the Hindon, CPCB 2024 report Fig. 15),
  Baghpat (19.30 km — district HQ; drains feed the Hindon via the Krishni
  system), Sardhana (10.69 km — the Sardhana drain discharges to the
  Hindon at the Galheta/Kinauni reach, CPCB 2024 report).
- **featured = True only for the six major towns** named in the task:
  Saharanpur, Muzaffarnagar, Meerut, Ghaziabad, Noida, Greater Noida.

## Excluded (with reasons — not silently dropped)

- **Baraut (pop 103,764):** true distance to the river is 15.50 km.
  Wikipedia's infobox coordinates (29.16722, 77.44139) are WRONG — six
  independent sources agree ~29.10, 77.2633 (geocountries, housing.com,
  mapsofindia, dateandtime.info, worldatlas, distancebetween2). At the
  wrong coordinates it looks 2.64 km from the river; at the true ones it
  is 15.50 km. Its Awas Vikas Drain goes to the Yamuna, not the Hindon
  (UP OA 593 drains list), so there is no Tier 2 justification either.
  Baraut pop 103,764 (2011), area 10.36 km², literacy crude 66.2% /
  effective 76.7%, sex ratio 886 (55,013 M / 48,751 F) — recorded here
  only.
- **Modinagar (14.94 km), Dasna (11.92 km), Nanauta (13.72 km), Thana
  Bhawan (12.52 km):** outside 10 km with no Tier 2 justification.
- **Kandhla (20.22 km), Chhaprauli (27.16 km), Gangoh (28.46 km), Nakur
  (24.02 km), Pilkhuwa (22.77 km), Mawana (39.69 km):** well outside.
- **Barnawa village:** no Census 2011 population found (no Wikipedia
  article; the "Barnawa" hit is a Kaduna, Nigeria suburb). It is a WQ
  station (HIN-09, coords from the benchmarking study) but not a town row.
- **Shimlana village (Muzaffarnagar):** cancer-cluster village (see
  wq_NOTES.md); no coordinates or Census 2011 population verified, so no
  row. Recorded in the notes, not invented.
- **Jalalabad (Muzaffarnagar):** not verified as riverside; skipped.

## Per-town source trace

Population basis throughout: statutory town / municipal (M Corp / NPP / NP)
Census 2011 figures — **not** urban agglomerations. Literacy is the
**effective rate (age 7+)** throughout; see "The crude-vs-effective trap"
below. Density = population / area, rounded, computed in the build script.

| Town | Pop 2011 | Basis | Area km² | Literacy % | Sex ratio | MLA (party, seat, year) |
|---|---|---|---|---|---|---|
| Saharanpur | 705,478 | Wikipedia infobox (M Corp + OG) | — | 76.32 | 891 | Rajiv Gumber (BJP, Saharanpur Nagar, 2022) |
| Muzaffarnagar | 392,768 | Census 2011 (NPP); citypopulation.de | 12.04 | 79.80 | 899 | Kapil Dev Aggarwal (BJP, Muzaffarnagar, 2022) |
| Meerut | 1,305,429 | Census 2011 (M Corp) | 141.9 | 75.66 | 897 | Rafiq Ansari (SP, Meerut, 2022) |
| Ghaziabad | 1,648,643 | Census 2011 (M Corp, final) | 210 | 84.78 | 885 | Sanjeev Sharma (BJP, Ghaziabad, 2024) |
| Noida | 637,272 | Census 2011 (CT, final) | 203 | 86.53 | 824 | Pankaj Singh (BJP, Noida, 2022) |
| Greater Noida | 107,676 | Census 2011 (CT, provisional) | 380 | 86.54 | 836 | Tejpal Singh Nagar (BJP, Dadri, 2022) |
| Shamli | 107,266 | Census 2011 (NPP, final) | 26.23 | 80.32 | 876 | Persann Kumar Chaudhary (RLD, Shamli, 2022) |
| Baghpat | 50,310 | Census 2011 (NPP) | — | 61.43 | 903 | Yogesh Dhama (BJP, Baghpat, 2022) |
| Sardhana | 58,252 | Census 2011 (NPP); citypopulation.de | 5.0 | 63.18 | 931 | Atul Pradhan (SP, Sardhana, 2022) |
| Budhana | 53,722 | Census 2011 (NP) | — | 64.76 | 906 | Rajpal Singh Baliyan (RLD, Budhana, 2022) |
| Charthawal | 20,653 | Census 2011 (NP); citypopulation.de | 8.75 | 67.72 | 925 | Pankaj Kumar Malik (SP, Charthawal, 2022) |
| Deoband | 97,037 | Census 2011 (NPP) | — | 75.23 | 812 | Brijesh Singh (BJP, Deoband, 2022) |
| Muradnagar | 95,208 | Census 2011 (NPP) | — | 73.63 | 894 | Ajit Pal Tyagi (BJP, Muradnagar, 2022) |
| Dadri | 91,189 | Census 2011 (NPP) | — | 74.37 | 866 | Tejpal Singh Nagar (BJP, Dadri, 2022) |
| Loni | 516,082 | Census 2011 (NPP) | — | 75.24 | 876 | Nand Kishor Gurjar (BJP, Loni, 2022) |
| Gagalheri | 7,776 | Census 2011 (Gagalhedi Must. CT) | — | — | — | Ashu Malik (SP, Saharanpur, 2022) |
| Titawi | 5,969 | Census 2011 (Titavi village) | — | — | — | Pankaj Kumar Malik (SP, Charthawal, 2022) |
| Bisrakh | 5,470 | Census 2011 (Bisrakh Jalalpur, code 120139) | 9.12 | — | 873 | Tejpal Singh Nagar (BJP, Dadri, 2022) |
| Baparsi | 3,454 | Census 2011 (village, code 118578) | 6.63 | 75.44 | 872 | Ghulam Mohammed (RLD, Siwal Khas, 2022) |
| Surana | 8,435 | Census 2011 (village, code 119559) | — | — | 842 | Manju Shiwach (BJP, Modinagar, 2022) |

## MLA verification method — 20 of 20 verified

- **16 seats from the MyNeta (ADR) Uttar Pradesh 2022 winners list**
  (`work/myneta_up2022_winners.html`, fetched 27 Nov 2026 from
  myneta.info/uttarpradesh2022/index.php?action=show_winners; parsed by
  `work/parse_myneta_up2022.py` into `work/mla_winners_up2022.json`).
  **Caveat:** the served table holds only 369 of 403 winners — Muzaffarnagar,
  Modinagar, Muradnagar and ~31 other seats are absent from the HTML itself,
  so those seats were verified the other way (below), not assumed.
- **4 seats from Wikipedia constituency articles citing ECI results:**
  Muzaffarnagar (Kapil Dev Aggarwal), Muradnagar (Ajit Pal Tyagi),
  Modinagar (Manju Shiwach, 113,349 votes) and Ghaziabad (Sanjeev Sharma,
  2024 by-election). Wikitext fetched by `work/wiki_constituencies_hindon.py`
  into `work/wiki_constituencies.json`.
- **Ghaziabad is the one by-election:** 2022 winner Atul Garg (BJP) resigned
  after winning the Lok Sabha in 2024; Sanjeev Sharma (BJP) won the Nov 2024
  by-election, so `mla_election_year` is 2024 for Ghaziabad and 2022 for
  every other town (the Khambhat precedent in Sabarmati).
- **Spelling follows the ECI/Wikipedia record**, with variants noted in the
  CSV notes: Rajiv Gumber (MyNeta: "Rajeev Gumber"); Persann Kumar
  Chaudhary (press often "Prasoon Chaudhary"); Manju Shiwach (press often
  "Manju Sivach"); Brijesh Singh (MyNeta lists "Brijesh" only); Nand Kishor
  Gurjar (MyNeta lists "Nandkishor" only).
- **City-centre seat convention** (Sabarmati's Ellisbridge precedent):
  Meerut has three assembly seats (Meerut, Meerut Cantt — Amit Agarwal,
  BJP; Meerut South — Somendra Tomar, BJP); the Meerut seat (Rafiq Ansari,
  SP) is used. Greater Noida's city-centre sectors fall in Dadri AC
  (Dadri AC extent includes Surajpur/Greater Noida; Tejpal Singh Nagar).
- **Village constituency assignments** (the fiddly part — each is sourced,
  and conflicts are stated, not smoothed over):
  - **Baparsi → Siwal Khas** (Ghulam Mohammed, RLD): per villageinfo.in.
  - **Titawi → Charthawal** (Pankaj Kumar Malik, SP): per villageinfo.in
    ("Titavi falls under the Charthawal Vidhan Sabha constituency").
    Conflicts: villageinfo.org says Muzaffarnagar AC; the Wikipedia
    Titawi infobox says "Baghra" (the pre-2008 constituency name — Baghra
    was abolished in the 2008 delimitation and its area split between
    Charthawal and Purqazi). villageinfo.in is the more specific source
    and is corroborated by digitalpanchayat.org (Baghara-block villages
    vote in Charthawal or Purqazi), so Charthawal is used, with the
    conflict recorded here.
  - **Bisrakh → Dadri** (Tejpal Singh Nagar, BJP): per the Wikipedia Dadri
    AC article, whose extent list names "Bisrakh Jalalpur" explicitly.
    Conflict: onefivenine.com says Noida AC. The Dadri article's extent
    (which also lists the other Bisrakh-block villages in Dadri) is the
    stronger source; the Noida AC extent lists different Bisrakh-block
    villages (Raghunathpur, Sorkha, Jalpura, etc.) and does NOT include
    Bisrakh Jalalpur itself.
  - **Surana → Modinagar** (Manju Shiwach, BJP): per the icbse.com school
    record for Nehru Smrak Viddyalay, Surana ("Assembly Constituency,
    Moni Nagar"). The village is in Muradnagar block but Modinagar
    tehsil; Muradnagar block villages vote across Muradnagar, Modinagar,
    Dholana, Baghpat and Loni ACs (digitalpanchayat.org).
  - **Gagalheri → Saharanpur (Dehat)** (Ashu Malik, SP): per smsmedia.net's
    Census-village-to-AC mapping, which lists "Gagalhedi Must. (CT)" among
    the major places of Saharanpur AC no. 4. The Wikipedia Saharanpur AC
    wards table lists only 8 villages and does not include Gagalheri — the
    table looks incomplete, so the mapping site is used, with this caveat
    recorded. Gagalheri is in Saharanpur tehsil (not Deoband tehsil) and
    outside the Saharanpur Nagar Palika, which rules out Deoband and
    Saharanpur Nagar ACs by elimination.
- No MLA, party or constituency was invented. Every row's `mla_source`
  names the list or article it came from.

## The crude-vs-effective literacy trap

censusindia2011.com publishes **crude** literacy (literates / total
population, including children aged 0–6). The Census's headline literacy
rate — and the one used in every other column of this dataset — is the
**effective** rate (literates / population aged 7+). The two differ by
~10 points in young towns. Every figure in `literacy_pct` is effective;
where only a crude figure was published, the effective rate was computed
from the literate and 0–6 counts, or the field was left blank:

| Town | Effective (used) | Crude (published, not used) | How the effective rate was got |
|---|---|---|---|
| Budhana | 64.76 | 53.39 (censusindia2011.com) | citypopulation.de A7+ literates 28,681 / 44,291 |
| Baghpat | 61.43 | 50.71 (censusindia2011.com) | Wikipedia prose (Census 2011); consistent with crude given 0–6 share |
| Deoband | 75.23 | 65.78 (censusindia2011.com) | census2011.co.in (effective) |
| Muradnagar | 73.63 | 62.23 (censusindia2011.com) | census2011.co.in (effective) |
| Shamli | 80.32 | 69.81 (censusindia2011.com) | citypopulation.de A7+ literates 74,886 / 93,230; corroborated by the NPP City Sanitation Plan (80.32%) |
| Charthawal | 67.72 | 56.97 (censusindia2011.com tehsil table) | citypopulation.de A7+ literates 11,765 / 17,374 |
| Sardhana | 63.18 | — | citypopulation.de A7+ literates 31,114 / 49,245 |
| Dadri | 74.37 | 70.79 (censusindia2011.com, different unit) | citypopulation.de A7+ literates 56,740 / 76,298; census2011.co.in agrees |
| Baparsi | 75.44 | 63.14 (censusindia2011.com) | villageinfo.in (effective): literates 2,181 / 2,891 aged 7+ |
| Noida | 86.53 | 88.58 (Wikipedia prose, provisional) | census2011.co.in (final); citypopulation.de A7+ 477,272 / 551,573 agrees |
| Surana | — (blank) | 62.48 (censusindia2011.com) | Crude only; 0–6 count not found, so left blank rather than published as effective |

## Source errors found and corrected (documented like Sabarmati's Dholka)

- **Baraut coordinates (Wikipedia infobox) are wrong** — see Excluded above.
- **Muradnagar 408,643 (Wikipedia infobox) is wrong** — mangled 2006 text
  ("Muradnagar in Ghaziabad Municipal Corporation had a population of
  408,643"); the NPP figure is 95,208.
- **Dadri 783,094 (Wikipedia infobox) is wrong** (unexplained, possibly a
  larger unit) and **Dadri 15,154 (censusindia2011.com town page)** is wrong
  (it contradicts the 2001 figure of 57,416 in the same series); the NPP
  figure is 91,189 (census2011.co.in; citypopulation.de series
  1991: 32,883 → 2001: 57,416 → 2011: 91,189).
- **Muzaffarnagar 494,792 (Wikipedia infobox) is the urban agglomeration**,
  not the city; the NPP figure is 392,768 (UA 495,543). The article's
  "municipality 351,838 / literacy 85.16%" is a conflicting
  older-municipality figure — not used.
- **Meerut 1,571,434 (Wikipedia infobox) is unexplained**; the M Corp
  figure is 1,305,429 (UA 1,424,908).
- **Ghaziabad 1,729,000 (Wikipedia infobox) is a current estimate**, not
  2011; the M Corp final figure is 1,648,643.
- **Saharanpur 703,345 vs 705,478:** 703,345 is M Corp only; 705,478 is
  M Corp + outgrowths (the infobox figure, with sex ratio 891 and literacy
  76.32%) — 705,478 is used, basis stated.
- **Sardhana 58,490 (earlier working figure) is wrong; 58,252 is right**
  (census2011.co.in tehsil table; citypopulation.de series 1991: 42,988 →
  2001: 48,314 → 2011: 58,252). The Wikipedia prose "47,970" is the 2001
  figure.
- **censusindia2011.com slug mix-ups:** its "Sardhana (NPP)" page gives
  19,776 (a mislabelled unit — its own ward table sums past that figure);
  its "Baghpat" town page gives 13,873 (that is Agarwal Mandi (Tatiri));
  its "Charthawal (NP)" page gives 13,318 (a different/mislabelled unit);
  its "Shamli (NPP)" page gives 12,110 (that is Ailam (NP)). In each case
  the tehsil table / citypopulation.de / census2011.co.in figure was used
  instead, and the mix-up is recorded here.
- **Bisrakh Jalalpur 4,876 vs 5,470:** censusindia2011.com gives 4,876
  (2,621 M / 2,255 F, 853 households) for village code 120139; vill.co.in
  and villagedatabase.com give 5,470 (2,921 M / 2,549 F, 882 households,
  area 912 ha). 5,470 is used (two sources agree, with the village code);
  the conflict is recorded here. **PIN conflict:** villagedatabase.com
  gives 201307, mapsofindia gives 203207 — not resolved; recorded here.
- **Greater Noida 8,980 (censusindia2011.com "Greater Noida (CT)" page)**
  conflicts with 107,676 (Wikipedia infobox / provisional Census, males
  58,662 / females 49,014, literacy 86.54%, sex ratio 836; commonfloor
  agrees). The 8,980 figure appears to be a smaller sub-unit (its ward
  table shows a single ward of 102,054); 107,676 is used, basis stated.
- **Loni literacy 72.1% (globemetrics.org)** conflicts with 75.24%
  (census2011.co.in, effective); 75.24% is used. Loni sex ratio 876 is
  confirmed by census2011.co.in (275,025 M / 241,057 F) and CEIC.
- **Budhana Wikipedia prose** ("females 47.5% (28,180)") repeats the male
  count for females — garbled; the correct split is 28,180 M / 25,542 F
  (censusindia2011.com town page; citypopulation.de agrees), sex ratio 906.
- **Shamli 107,233 (Wikipedia infobox, provisional) vs 107,266 (final):**
  107,266 is used.

## Every blank field, explained

- `area_km2` / `population_density_per_sqkm` blank for Saharanpur
  (infobox area blank), Baghpat, Budhana, Deoband, Muradnagar, Dadri,
  Loni, Gagalheri, Titawi, Surana — no verified municipal area found; not
  estimated. (Densities that ARE present were computed in the build script
  from population / area and rounded.)
- `literacy_pct` blank for Gagalheri, Titawi, Bisrakh, Surana — no
  effective (7+) rate found; crude-only figures were not published as
  effective (see the table above; Surana crude 62.48%).
- `sex_ratio` blank for Gagalheri and Titawi — no male/female split found
  in Census 2011 sources.
- `urban_pct` / `rural_pct` / `urban_rural_basis` blank for all 20 rows —
  Sabarmati leaves these blank for towns too; no urban/rural split was
  compiled (all rows are single towns/villages, not districts).
- `livelihoods` is qualitative only (Sabarmati-style basis note in every
  row). No Census B-series worker-category split was compiled for Hindon
  towns. Plain-language lines: Saharanpur — woodcraft/paper/textiles;
  Muzaffarnagar — sugar/paper/steel ("sugarbowl of UP"); Meerut — sports
  goods/scissors/brass; Ghaziabad — industry/manufacturing/services (NCR);
  Noida — IT/services/industry; Greater Noida — industry/education/
  services; Budhana, Charthawal, Deoband, Baghpat, Sardhana, Muradnagar,
  Dadri — market towns, agriculture (sugarcane) and trade (Deoband also a
  seminary town; Dadri also Greater Noida-fringe industry); villages
  (Titawi, Bisrakh, Baparsi, Surana, Gagalheri) — farming.

## Coordinates

- Wikipedia article coordinates: Saharanpur, Muzaffarnagar, Meerut,
  Ghaziabad, Noida, Greater Noida, Muradnagar, Dadri, Deoband, Loni,
  Budhana, Titawi, Bisrakh, Sardhana, Baghpat.
- Shamli: Wikipedia article-text coordinates (29.45, 77.32) — the
  Wikipedia API returned no coordinates for "Shamli".
- Charthawal, Gagalheri, Surana: Nominatim geocodes
  (`work/geocode_towns2.json`, `work/geocode_wq_results.json`).
- Baparsi: mapsofindia.com village coordinates (29.18098731, 77.49694832).
- Town coordinates are centroids as published, NOT snapped to the river
  (unlike WQ stations) — the distances in `work/town_distances.json` are
  centroid-to-centreline distances and are the basis for the Tier 1/2 split.

## Methods

- Distances: `work/town_distances.json` (Wikipedia API coordinates +
  Nominatim, Haversine distance to the nearest OSM centreline vertex).
- MLA parsing: `work/parse_myneta_up2022.py` (MyNeta winners HTML) and
  `work/wiki_constituencies_hindon.py` (Wikipedia constituency wikitext,
  members tables + infobox `mla` fields + extent sections).
- Validation in the build script: 20 CSV rows = 20 GeoJSON features;
  population sum 5,918,089 asserted; 20/20 MLAs verified; featured = True
  for exactly the 6 major towns; no JSON booleans (GeoJSON `featured` is
  the string "True"/"", as in Sabarmati).
