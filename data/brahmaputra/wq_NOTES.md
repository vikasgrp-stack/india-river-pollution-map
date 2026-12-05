# Brahmaputra river — water quality notes

Main stem in Assam, Dhola/Sadiya → Dhubri (Bangladesh border), plus the
Guwahati urban waters that carry the pollution story: the Bharalu river
and the Borsola and Silsako beels. 16 stations, BRA-01…BRA-16.
BRA-01…BRA-13 are the main stem in river order (upstream → downstream,
by longitude — the river flows westward, and the OSM centreline in
`raw/osm_brahmaputra_relation.xml` confirms the order); BRA-14
(Bharalu), BRA-15 (Borsola Beel) and BRA-16 (Silsako Beel) are Guwahati
urban waters, listed after the main stem.

**The deciding fact for this river is the split, not the average.**
The main stem itself is clean on the published annual statistics — every
NWMP 2024 BOD annual mean is 2.0–2.5 mg/l, inside the 3 mg/l bathing
limit, and no main-stem station appears in any CPCB polluted-stretch
annexure for 2019–2024. The pollution is concentrated in the Guwahati
urban waters that drain into it: the Bharalu (BOD mean 31.9, DO
0.3–0.9 mg/l — near-anoxic) and the Borsola/Silsako beels (DO nil, BOD
15–29 in single-month analyses). And the main-stem annual means hide
what happens at the city's discharge points: IIT Guwahati's 2025–26
work found river-water BOD 13.08 ± 5.16 mg/l near Guwahati sewage
discharges and 83.62 ± 36.40 mg/l at the discharge points themselves —
against NWMP main-stem means of 2.1–2.5 at the nearest stations. The
river's huge dilution (see Seasonality) is doing the work, not
treatment: Guwahati has no citywide sewerage, and the Bharalu is the
city's open drain.

## The headline numbers

- **Worst station by BOD, 2024 annual mean:** BRA-14, Bharalu at
  Guwahati (NWMP 1528) — **31.9 mg/l** (n=12, range 26.8–36.0).
  Worst on the **main stem**: BRA-09, Pandu, Guwahati (NWMP 1031) —
  **2.5 mg/l** (n=12, range 2.1–2.8). Next: 2.3 at Dibrugarh, Bogibeel,
  Chandrapur, Kacharighat and Jogighopa.
- **Worst station by BOD, single maximum:** Bharalu — **36 mg/l**
  (2024 max; PRS 2025 Annexure XIV). Highest main-stem monthly value
  in the whole record: **6.4 mg/l** at Dhenukhapahar, Oct 2017 (Action
  Plan Table VIII) — the value behind the PRS 2018 stretch range
  3.2–6.4. In 2024 no main-stem station's BOD max exceeded 2.8.
- **Worst station by faecal coliform, 2024 median:** BRA-14, Bharalu —
  **2,800 MPN/100 ml** (n=12, range 2,700–3,500). Worst on the main
  stem: BRA-08, Kacharighat water intake, Panbazar (NWMP 2069) —
  **940** (range 910–1,100); next Pandu 930, Chandrapur and Sualkuchi
  925. Every main-stem station's FC median is above the 500
  bathing-desirable limit and below the 2,500 maximum-permissible
  limit — the main stem fails the desirable FC standard everywhere in
  2024 and passes the permissible one everywhere. Lowest FC median on
  the main stem: Nimatighat, 545.
- **Worst station by dissolved oxygen, 2024 annual minimum:** BRA-14,
  Bharalu — **0.3 mg/l** (range 0.3–0.9; effectively anoxic all year).
  Lowest on the main stem: **5.3 mg/l** at Dibrugarh (1030) and
  Chandrapur (2064) — both still above the 5 mg/l bathing minimum.
  Highest DO minimum on the main stem: Sualkuchi, 7.3 mg/l.
- **Borsola Beel (BRA-15, snapshot only):** DO **nil**, BOD **20.1**
  (Apr 2019) and **28.6** (Sep 2020), FC 2,900 / 2,800.
- **Silsako Beel (BRA-16, snapshot only):** DO **nil**, BOD **14.0**
  (Jul 2020) and **15.0** (Sep 2020), FC 2,800.
- **Stations with FC values:** 14 of 16 (all NWMP 2024 rows). Borsola
  and Silsako have FC only as single-month snapshots in their source
  strings, not in yearly cells.
- **Stations with FS values:** 14 of 16 (all NWMP 2024 rows). Bharalu
  FS median 460 (range 460–460 — every monthly reading 460).
- **Worst stretch, main stem:** the **Bogibeel–Sualkuchi** reach,
  **373 km**, Priority IV — Assam Action Plan for Brahmaputra §1(i)
  ("the stretch identified as polluted is from Bogibeel to
  Sualkuchi", 373 km of the 750 km Assam stretch; BOD exceeded 3 mg/l
  at six of the eleven NWMP stations "on few occasions"). CPCB PRS
  2018 lists the same river as "Kherghat to Dhubri", max BOD range
  3.2–6.4, Priority IV; it was **delisted in PRS 2025** (Annexure IX —
  stretches identified in 2018 but not in 2025), and no main-stem
  Brahmaputra station appears in PRS 2025 Annexure II (max BOD
  2022 & 2023) or Annexure XIV (max BOD 2024). The Action Plan itself
  concludes (p.7) that "the river Brahmaputra does not have polluted
  stretches at present" on the 2018–2020 evidence, crediting
  self-purification from the river's volume — a claim the IIT
  Guwahati discharge-point data (below) complicates.
- **Worst stretch, Guwahati urban waters:** the **Bharalu, Guwahati
  to Chilarai Nagar, Priority I** — max BOD 52.0 (PRS 2018), 76.0
  (PRS 2022, 2019 & 2021 window), 38.6 (PRS 2025, 2022 & 2023
  window), 36 (2024). Still Priority I in PRS 2025 (Annexure XI —
  same priority class as 2018). Borsola (along Sarabbhati) and
  Silsako (along Chachal) were Priority I in 2018 (max BOD 34 each)
  and were delisted by 2025; Sorusola (along Paltan Bazar) was
  Priority II in 2018 (max BOD 30).

## Are the years a comparable series? Mostly — but no trend is claimed

- **2016–2019:** Assam Action Plan Tables VI–XI, monthly BOD values
  for six stations (Bogibeel, Nimatighat, Dhenukhapahar, Chandrapur,
  Kacharighat, Sualkuchi), PCBA/NWMP monthly monitoring. `bod_2016`…
  `bod_2019` are the **annual means of the 12 published monthly
  values** (full years only). Bogibeel's 2017 is a partial year
  (Jul–Dec only, n=6, mean 2.25) and 2020 is Jan–Mar only at all six
  stations — neither is put in a yearly cell; both are recorded below.
- **2024:** CPCB NWMP 2024 annual statistics (BOD mean, FC/FS median,
  DO minimum), same NWMP/PCBA monthly programme, n=12 at every
  station. In kind, the 2016–2019 means and the 2024 mean are the same
  statistic from the same programme — so the six stations with both
  **do have a genuine multi-year series** (2016/2018–2019 + 2024),
  and the yearly cells are filled. The other eight NWMP stations have
  2024 only (single-year snapshots).
- **Why `bod_trend` is still blank for every station:** the two
  signals point opposite ways, and the 2024 table has an unexplained
  floor. Annual means rose from 2016–2019 to 2024 at all six series
  stations (e.g. Kacharighat 1.50 → 2.30; Nimatighat 1.84 → 2.20;
  Bogibeel 1.63 in 2018 → 2.30) — yet **no monthly BOD value in the
  NWMP 2024 annual tables falls below 1.8 mg/l at any station**
  (minima 1.8–2.1 across all 14 NWMP rows), while the 2016–2019
  monthly values frequently fall to 0.4–1.5 (e.g. Kacharighat Aug 2016
  0.4, Jul 2016 0.5; Dhenukhapahar May 2017 0.6). A reporting floor
  near 2 mg/l in 2024 would inflate every 2024 mean relative to
  2016–2019, and the published tables do not explain it. Meanwhile
  the exceedance picture moved the other way: 11 monthly values at or
  above 3 mg/l in Jan 2016–Mar 2020 (see below) against **zero**
  monthly maxima above 2.8 in 2024. A single `improving` / `worsening`
  label would mislead, so `bod_trend` and `bod_change_pct` are blank
  for all 16 stations and both facts are stated here instead.
- **Single-month snapshots are never yearly cells.** PCBA WQI Sep
  2024 and Sep 2025, Assam MPR Sep 2020, Borsola Apr 2019, Silsako
  Jul/Sep 2020 and Action Plan Table XII (Feb/Mar 2020) are recorded
  in the row source strings and in the tables below only. `bod_2020`
  is blank everywhere (no full-year 2020 value exists); `bod_2014`,
  `bod_2015` and `bod_2021`…`bod_2023` are blank everywhere except
  where stated — no per-station values for those years were published
  in any source found.

## Seasonality — flood vs lean season

The Brahmaputra's flow regime is extreme, and the sources say so
plainly — but **no source publishes a flood-season vs lean-season
water-quality split for the main-stem NWMP stations**, so none is
claimed and no flood/lean values were averaged into a single number.

- **Flow:** average annual discharge ~20,000 cumec; average dry-season
  discharge 4,420 cumec (Action Plan §1 and §9.1) — a ~4.5× seasonal
  swing. Heavy precipitation May–September (south-west monsoon);
  "almost every year the districts along the river get inundated by
  flood during monsoon season" (Action Plan §8.6). Tributaries are
  rain-fed and "foam up with rain".
- **What the monthly record shows:** pooling the Action Plan monthly
  BOD (2016–2019) into monsoon (Jun–Sep) vs lean (Dec–Feb) gives no
  consistent seasonal pattern on the main stem — Nimatighat monsoon
  mean 2.00 vs lean 1.38 (n=16/12); Sualkuchi lean 2.01 vs monsoon
  1.69; Bogibeel 1.75 vs 1.73; Dhenukhapahar 1.71 vs 1.78; Chandrapur
  1.71 vs 1.68; Kacharighat 1.56 vs 1.78. Exceedances of 3 mg/l
  occurred in both seasons (Jul 2016 monsoon at Nimatighat 3.9 and
  Dhenukhapahar 4.8; Nov–Jan lean at Sualkuchi 4.5, 3.6, 3.2 and
  Kacharighat Dec 2017 3.2). The main stem's BOD does not have a
  published seasonal signal in this record.
- **Where seasonality IS published — the Guwahati urban reach:**
  IIT Guwahati's 2025 thesis (Gyan) found elevated natural organic
  matter (TOC 3.64 ± 2.35 mg/l) **during low-flow periods** at the 18
  urban-stretch sites, and "severe monsoon-season degradation linked
  to sewage inflow" (pathogen levels and water-quality indices).
  Monsoon turbidity at Guwahati's drinking-water treatment plants
  reached 470 ± 20 NTU. Kumar et al. 2019 (Science of the Total
  Environment 693, 133640) put it bluntly for Guwahati: "Pollution is
  being regulated only by the dilution capability of the Brahmaputra
  River, which needs to be further researched for seasonal variation."
  In other words: the main stem's clean annual means are a dilution
  artefact of high flow, and the low-flow / monsoon behaviour at the
  discharge points is where the risk sits. The NWMP 2024 annual
  statistics (means, medians, minima) cannot show this — that is a
  gap, not a finding of no seasonality.

## The IIT Guwahati findings (NOTES only — pooled means, no rows)

Two IIT Guwahati works, both about the Guwahati urban stretch; neither
publishes per-station values, so neither builds a row. Both are recorded
here because they are the strongest published evidence that the NWMP
main-stem means understate the Guwahati problem.

- **"Sewage Contamination in a Rapidly Urbanizing River: A
  Comprehensive Study of River Brahmaputra in Guwahati",
  Environmental Forensics (Taylor & Francis), published online 25
  April 2026, DOI 10.1080/15275922.2026.2659576** (Centre for the
  Environment / Civil Engineering, IIT Guwahati; abstract recorded in
  `raw/iit_guwahati_brahmaputra_abstract.txt`): "The average BOD
  results of 83.62 ± 36.40 mg/L at sewage discharge locations
  indicate a high amount of biodegradable organic matter. However,
  river water BOD levels remain unsuitable (13.08 ± 5.16 mg/L),
  indicating inadequate self-purification potential. … The maximum BOD
  of sewage observed was 159 ± 8.65 mg/L." The 83.62 is a mean across
  sewage discharge points, not a station reading — it is not in the
  CSV, and no load can be computed from it (no per-point flows).
- **"Unravelling the Intricacies of Trihalomethane and Natural Organic
  Matter in Drinking Water…" (2025), IIT Guwahati repository (Gyan),
  https://gyan.iitg.ac.in/items/95b14106-55cd-49e1-99dd-840dec271691/full;
  companion journal paper Koley et al., ACS ES&T Water 2025, 5(5):
  2432–2443, DOI 10.1021/acsestwater.5c00024:** 18 sites along an
  urban stretch of the Brahmaputra; BOD₅ 83.62 ± 36.40 mg/l at sewage
  discharge points; TOC 3.64 ± 2.35 mg/l during low-flow periods;
  five Guwahati drinking-water treatment plants — conventional
  treatment "often failed to meet BIS standards", monsoon turbidity
  470 ± 20 NTU, post-treatment TOC 3.25 ± 0.5 mg/l; **trihalomethanes
  235.92–260.42 µg/l, exceeding the USEPA limit of 80 µg/l** ("posing
  elevated cancer and non-cancer risks"); trichloromethane the most
  prevalent THM. Thermally modified drinking-water treatment sludge
  (400 °C) cut THM formation potential by 77.7% and alum use by 46%
  in the study. **THMs are not a column in this dataset** (the schema
  has no THM field) — the finding is recorded here only, with the
  citation, so a future worker can add it if the schema grows.

## Sources used

| Source | What it gives | Used for |
|---|---|---|
| CPCB NWMP 2024, "Water Quality Data of River for PhysicoChemical Parameters" (96 pp) | Per-station annual DO min/max, pH min/max, BOD n/min/max/mean, conductivity, TDS, etc. | bod_2024 (mean), do_2024 (min), pH range, 14 stations |
| CPCB NWMP 2024, "Water Quality Data of River for … Bectological Parameters" (70 pp) | Per-station FC/TC/FS n/min/max/median | fc_2024, fs_2024 (medians), 14 stations |
| Assam Action Plan for Brahmaputra River, Priority-IV (PCBA / Env & Forest Dept, Govt of Assam, 2020), pcbassam.org | Table V (11 NWMP station coordinates); Tables VI–XI (monthly BOD Jan 2016–Mar 2020, six stations); Table XII (Feb/Mar 2020 single-month DO/pH/BOD); stretch length 373 km Bogibeel–Sualkuchi; discharge 20,000 / 4,420 cumec | bod_2016…bod_2019 annual means (computed), coordinates, worst stretch, seasonality context |
| CPCB, "Polluted River Stretches for Restoration of Water Quality – 2022" (Nov 2022), Annexure I | NWMP station MAXIMUM BOD, 2019 & 2021 window | NOTES + source strings only (Bharalu 76.0) |
| CPCB, "Polluted River Stretches for Restoration of Water Quality – 2025" (Sep 2025) | Annexure II (max BOD 2022 & 2023); Annexure IX (2018 stretches delisted by 2025); Annexure XI (same priority 2018 vs 2025); Annexure XIV (max BOD 2024); current stretches/priorities | NOTES + source strings only; worst-stretch context; the 2018 maxima (Bharalu 52.0, Borsola 34, Silsako 34, Sorusola 30, Brahmaputra 3.2–6.4) via Annexure IX/XI |
| PCBA, Water Quality Index under NWMP, September 2024 and September 2025 (mail.pcbassam.org/WQI/) | Single-month DO/BOD/FC/TC per NWMP station | NOTES cross-check tables only |
| Govt of Assam, Monthly Progress Report September 2020 (NGT OA 673/2018, NMCG), Annexure B | Single-month September 2020 full analyses: six main-stem stations, Bharalu, Borsola, Silsako, Sorusola | NOTES cross-check tables only; source of the Borsola/Silsako snapshot rows |
| PCBA, Action Plan for Borsola Beel (Priority I/II) | NWMP monitoring at Borsola Beel since Jul 2017; Table III Apr 2019 analysis; Table IV drain analyses (Chandmari BOD 44.0, Rehabari 48.0) | BRA-15 snapshot row |
| IIT Guwahati, "Sewage Contamination in a Rapidly Urbanizing River…" (Environmental Forensics, online 25 Apr 2026) + "Unravelling the Intricacies of Trihalomethane and Natural Organic Matter in Drinking Water…" (2025; ACS ES&T Water 2025, 5(5): 2432–2443) | Pooled BOD at discharge points / in river water; THMs 235.92–260.42 µg/l; low-flow NOM; monsoon turbidity | NOTES only (no per-station values) |
| Kumar et al. 2019, Science of the Total Environment 693, 133640 | Guwahati PPCP/virus/antibiotic-resistance concurrence; "pollution regulated only by dilution… seasonal variation" | Seasonality citation (NOTES only) |
| OSM Brahmaputra relation (`raw/osm_brahmaputra_relation.xml`, sibling worker's file) | Centreline for coordinate validation (distance from each candidate coordinate to the centreline) | Coordinates section below |
| Nominatim / OpenStreetMap | Place centroids for Pandu, Jogighopa, Dhubri, Bharalumukh, Borsola Beel | Coordinates where published values are unusable |
| Wikipedia, "Silsako Lake" (26.156750, 91.821722); ResearchGate macrophyte paper (26°9′29″N, 91°49′1″E) | Published lake coordinates | BRA-16 coordinate |

## What each 2024 cell means

- `bod_2024` = CPCB NWMP 2024 BOD **annual mean** (n=12 at every
  station; min–max in the trace table below).
- `fc_2024` = FC **median**; `fs_2024` = FS **median**.
- `do_2024` = DO **annual minimum** — the worst month. Only min/max
  are published, so there is no DO mean to record; the minimum is the
  honest single number, and the range is in the trace table and the
  row's source string. Do not read `do_2024` as a typical value.
- `ph_2024` is **blank** for every station: only a min–max range is
  published, and a range is not a yearly value. The range is in the
  trace table.
- `bod_2016`…`bod_2019` (six stations only) = **annual mean of the 12
  published monthly BOD values** in Action Plan Tables VI–XI,
  computed in `work/build_wq_brahmaputra.py` with Decimal half-up
  rounding. The script fails if any computed mean differs from the
  hand-verified values in the trace table.
- `bod_latest` / `do_latest` / `fc_latest` / `fs_latest` are the values
  of the **latest year present for that parameter** (2024 for all 14
  NWMP rows; blank for BRA-15/16, which have no annual values).
  `as_of` is 2024 for the 14 NWMP rows and 2020 for BRA-15/16 (latest
  snapshot year).

## Per-station source trace

BOD 2024 = annual mean; DO 2024 = annual minimum (range in brackets);
FC/FS 2024 = median. "AP mean" = Action Plan annual mean from monthly
values (n=12 each year).

| BRA | NWMP | Station | BOD 2024 (n, min–max) | DO 2024 min–max | pH 2024 | FC 2024 (n, min–max) | FS 2024 (n) | AP annual means |
|---|---|---|---|---|---|---|---|---|
| 01 | 5612 | Dhola Sadia Bridge | 2.2 (12, 2–2.5) | 5.6–9.4 | 7.2–7.6 | 910 (12, 620–1100) | 290 (12) | — |
| 02 | 1030 | Dibrugarh (Maijan) | 2.3 (12, 2–2.5) | 5.3–8.8 | 6.9–7.6 | 910 (12, 360–1100) | 290 (12) | — |
| 03 | 3781 | Bogibeel Bridge | 2.3 (12, 2–2.6) | 5.8–8.9 | 7.0–8.0 | 910 (12, 730–1100) | 290 (12) | 2018: 1.63; 2019: 1.73 |
| 04 | 1262 | Nimatighat | 2.2 (12, 1.8–2.6) | 6.2–8.3 | 7.1–7.9 | 545 (12, 360–730) | 205 (12) | 2016: 1.84; 2017: 2.19; 2018: 1.30; 2019: 1.27 |
| 05 | 4004 | Biswanath Ghat | 2.0 (12, 1.8–2.3) | 5.4–7.7 | 6.9–7.7 | 820 (12, 610–1100) | 240 (12) | — |
| 06 | 1526 | Dhenukhapahar | 2.2 (12, 2–2.5) | 6.5–7.5 | 7.0–7.8 | 730 (12, 600–1100) | 240 (12) | 2016: 1.70; 2017: 2.09; 2018: 1.79; 2019: 1.53 |
| 07 | 2064 | Chandrapur | 2.3 (12, 2–2.6) | 5.3–10.6 | 7.1–7.6 | 925 (12, 720–1100) | 290 (12) | 2016: 1.71; 2017: 1.72; 2018: 1.88; 2019: 1.56 |
| 08 | 2069 | Kacharighat intake | 2.3 (12, 2–2.5) | 6.2–10.2 | 6.5–8.0 | 940 (12, 910–1100) | 290 (12) | 2016: 1.50; 2017: 1.60; 2018: 1.98; 2019: 1.59 |
| 09 | 1031 | Pandu | 2.5 (12, 2.1–2.8) | 6.3–10.5 | 7.0–7.7 | 930 (12, 910–1100) | 290 (12) | — |
| 10 | 2067 | Sualkuchi | 2.1 (12, 2–2.3) | 7.3–9.9 | 7.0–8.0 | 925 (12, 720–1100) | 290 (12) | 2016: 1.70; 2017: 2.14; 2018: 1.83; 2019: 1.78 |
| 11 | 5610 | Matia (Bahati Ghat) | 2.2 (12, 2–2.6) | 5.4–8.7 | 7.0–7.8 | 725 (12, 360–910) | 240 (12) | — |
| 12 | 1299 | Jogighopa | 2.3 (12, 2–2.7) | 5.7–7.2 | 7.0–7.6 | 910 (12, 730–1100) | 265 (12) | — |
| 13 | 2066 | Dhubri | 2.1 (12, 1.9–2.5) | 5.5–7.1 | 6.8–7.4 | 910 (12, 620–1100) | 290 (12) | — |
| 14 | 1528 | Bharalu, Guwahati | 31.9 (12, 26.8–36) | 0.3–0.9 | 7.0–7.4 | 2800 (12, 2700–3500) | 460 (12) | — |
| 15 | — | Borsola Beel | — (no annual value) | — | — | — (snapshot only) | — | Apr 2019: BOD 20.1; Sep 2020: BOD 28.6 |
| 16 | — | Silsako Beel | — (no annual value) | — | — | — (snapshot only) | — | Jul 2020: BOD 14.0; Sep 2020: BOD 15.0 |

Partial-year means NOT put in yearly cells (NOTES only): Bogibeel
2017 (Jul–Dec, n=6) mean 2.25; all six stations Jan–Mar 2020
(Bogibeel 1.6/1.8/2.3; Nimatighat 1.7/1.0/1.6; Dhenukhapahar 1.4/1.7;
Chandrapur 1.4/1.2/1.6; Kacharighat 1.8/1.3/2.3; Sualkuchi 1.8/1.5/1.6).

Action Plan Table XII single-month values (Feb/Mar 2020, NOTES only):
Bogibeel (Feb 2020) DO 7.2, pH 7.4, BOD 1.8, FC nil, TC 720;
Nimatighat (Mar 2020) DO 8.0, pH 7.8, BOD 1.6, FC 300, TC 910;
Dhenukhapahar (Feb 2020) DO 7.6, pH 7.4, BOD 1.6, FC 300, TC 720;
Chandrapur (Mar 2020) DO 10.2, pH 7.8, BOD 1.6, FC 610, TC 1100;
Kacharighat (Mar 2020) DO 10.4, pH 8.0, BOD 2.3, FC 610, TC 1500;
Sualkuchi (Mar 2020) DO 9.0, pH 7.9, BOD 1.6, FC 610, TC 1500.

BOD exceedances of 3 mg/l, Jan 2016–Mar 2020 (Action Plan Tables
VI–XI; the Plan counts 11 occasions out of 264 samplings — nine values
strictly above 3.0 plus two values exactly 3.0, which the Plan's
"above 3" count includes): Bogibeel
Nov 2017 3.6 (and Oct 2017 3.0); Nimatighat Jul 2016 3.9;
Dhenukhapahar Jul 2016 4.8, Oct 2017 6.4 (and Jan 2016 3.0);
Chandrapur Apr 2016 4.7; Kacharighat Dec 2017 3.2; Sualkuchi Nov 2016
4.5, Dec 2017 3.6, Jan 2018 3.2. No exceedance at any of the six
stations in 2018–2019 except Sualkuchi Jan 2018 (3.2) — the basis for
the Plan's "within permissible limit during the last two years".

## Coordinates — the NWMP 2024 table scrambles longitudes

This is the biggest data-quality finding in the build. CPCB NWMP
2024 publishes a latitude that is correct (or nearly) for every Assam
station, but the **longitude is wrong for 9 of the 14 NWMP rows** —
in most cases it is another station's longitude, or a value that plots
hundreds of kilometres away. The pattern was confirmed three ways:
(1) the Assam Action Plan Table V prints independent coordinates for
the same eleven stations (latitudes match NWMP exactly at seven
stations; longitudes differ); (2) Nominatim place centroids for the
named places; (3) distance from each candidate coordinate to the OSM
Brahmaputra centreline (`raw/osm_brahmaputra_relation.xml`).

| Station | NWMP 2024 published | Distance off | Coordinate used | Why |
|---|---|---|---|---|
| Dhola 5612 | 27.781506, 95.675963 | on the Dhola–Sadiya bridge area; kept | NWMP published | matches the bridge location |
| Dibrugarh 1030 | 27.510417, **91.680036** | ~290 km W (Guwahati's lon) | 27.540208, 95.088617 (Action Plan Table V, Maijan) | 0.2 km from centreline |
| Bogibeel 3781 | 27.391889, **94.916667** | ~13 km E | 27.39189, 94.77745 (Action Plan Table V; 27°23′30.804″N, 94°46′38.82″E) | on the bridge; Nominatim bridge point 27.408185, 94.760498 is 0.1 km from centreline |
| Nimatighat 1262 | **23.859022, 90.765803** | ~268 km S, in Bangladesh | 26.8589, 94.24695 (Action Plan Table V; 26°51.534′N, 94°14.817′E) | 0.7 km from centreline |
| Biswanath Ghat 4004 | 26.659297, 93.174272 | 0.5 km from centreline; kept | NWMP published | Action Plan Table V (26.39315, 93.10234) is 29.7 km off the centreline — the one case where NWMP beats the Plan |
| Dhenukhapahar 1526 | 26.617145, 92.81672 | 1.0 km from centreline | 26.61714, 92.78289 (Action Plan Table V) | 0.6 km from centreline; lat identical in both sources |
| Chandrapur 2064 | 26.242131, **89.995324** | ~190 km W (Dhubri's lon) | 26.242131, 91.909671 (Action Plan Table V) | 2.4 km from centreline; lat identical |
| Kacharighat 2069 | 26.183304, **95.303994** | ~380 km E (Nagaland) | 26.183304, 91.736998 (Action Plan Table V) | 1.3 km from centreline; lat identical |
| Pandu 1031 | 26.167597, **94.492372** | ~300 km E | 26.1634597, 91.6806078 (Nominatim, Pandu suburb) | 1.6 km from centreline; Action Plan Table V (26°08′N, 91°02′E) plots ~70 km W and was not used |
| Sualkuchi 2067 | 26.172778, **92.6498** | ~110 km E | 26.17278, 91.60333 (Action Plan Table V; printed 91°35′72″E) | 0.6 km from centreline; lat identical |
| Matia 5610 | 26.103888, 90.839444 | 0.1 km from centreline; kept | NWMP published | Bahati Ghat, Goalpara |
| Jogighopa 1299 | 26.256086, **92.598765** | ~210 km E | 26.2222913, 90.5731185 (Nominatim, Jogighopa village) | 1.2 km from centreline; Action Plan Table V (26°15′N, 90°45′E) plots ~19 km E and was not used |
| Dhubri 2066 | 26.022589, **91.60333** | ~175 km E (Sualkuchi's lon) | 26.0189463, 89.9418895 (Nominatim, Dhubri town) | 5.3 km from centreline — the town centroid sits inland of the main channel; flag, do not "fix" further |
| Bharalu 1528 | 26.167597, **91.625679** | ~10 km W, in the main channel near Sualkuchi | 26.1716385, 91.7292129 (Nominatim, Bharalumukh) | PCBA MINARS: station is "near Pragjyotish College before confluence with Brahmaputra at Bharalumukh"; the published lon is not on the Bharalu at all |
| Borsola Beel | — (not in NWMP 2024) | — | 26.1739901, 91.7466660 (Nominatim, Borsola Beel) | beel centroid |
| Silsako Beel | — (not in NWMP 2024) | — | 26.15675, 91.821722 (Wikipedia, Silsako Lake) | lake centroid; ResearchGate paper gives 26°9′29″N, 91°49′1″E, consistent |

Two further symptoms of the same scrambling, recorded for the next
worker: NWMP 2024 gives Bharalu (1528) and Pandu (1031) the **same
latitude, 26.167597**; and the published longitudes cycle between
stations (1030's lon is Pandu's, 2064's is Dhubri's, 2066's is
Sualkuchi's). The numeric water-quality values in the NWMP tables
were cross-checked against the independent PCBA WQI single-month
tables (Sep 2024/2025) and the Assam MPR Sep 2020 table — the BOD/DO/
FC values agree within normal monthly variation, so the scrambling
appears confined to the coordinate columns, not the readings. No
coordinate in this file was invented: every plotted point is either a
published station coordinate, a published lake coordinate, or a
Nominatim place centroid, and the source is stated per row.

Station order (BRA-01…BRA-13) is upstream → downstream by longitude
(Dhola 95.68 → Dhubri 89.94). The OSM centreline as extracted from
`raw/osm_brahmaputra_relation.xml` could not be chained into a single
ordered polyline (relation members arrive unordered and the greedy
chain scrambles segment order), so no chainage is claimed; longitude
order plus the geography (Sadiya → Dibrugarh → Bogibeel → Jorhat →
Biswanath → Tezpur → Guwahati → Goalpara → Jogighopa → Dhubri) is
unambiguous for these stations.

## Polluted River Stretches — 2018 vs 2022 vs 2025 (maxima are NOT in the CSV)

PRS maxima are **maximum BOD over a two-year window** (or a single
year for Annexure XIV), not yearly values, so they do not go in any
`bod_20xx` cell. They are recorded in the row source strings and here.

| Waterbody | PRS 2018 max BOD | PRS 2022 max BOD (2019 & 2021) | PRS 2025 max BOD (2022 & 2023) | PRS 2025 max BOD (2024, Ann. XIV) | Priority now |
|---|---|---|---|---|---|
| Brahmaputra main stem (Kherghat–Dhubri / Bogibeel–Sualkuchi) | 3.2–6.4, IV | — (no station listed) | — (no station listed) | — (no station listed) | delisted 2025 |
| Bharalu (Guwahati–Chilarai Nagar) | 52.0, I | 76.0, I | 38.6, I | 36, I | I |
| Borsola (Sarab bhatti) | 34, I | — | — | — | delisted 2025 |
| Silsako (Chachal) | 34, I | — | — | — | delisted 2025 |
| Sorusola (Paltan Bazar) | 30, II | — | — | — | delisted 2025 |

The brief's "Bharalu Priority I BOD 52" is the **PRS 2018** figure
(CPCB 2018, "Polluted River Stretches in India", Table 3: Bharalu
Guwahati to Chilarai Nagar 52.0, Priority I). The later maxima are
higher, then lower — 76.0 (2019 & 2021), 38.6 (2022 & 2023), 36
(2024) — a series of maxima, not a trend in means; the NWMP 2024
annual mean (31.9) is the comparable yearly number. Note the 2018
Borsola/Silsako value (34) against the later snapshots: Borsola BOD
20.1 (Apr 2019) and 28.6 (Sep 2020); Silsako 14.0 (Jul 2020) and 15.0
(Sep 2020) — the beels improved from their 2018 maxima but remain
anoxic (DO nil) in every snapshot.

## Single-month snapshot cross-checks (NOTES only)

**PCBA WQI, September 2024** (DO, BOD, FC, TC; "Satisfactory" except
Bharalu "Not Satisfactory"): Dibrugarh 8.8/2.5/910/2000; Pandu
6.3/2.8/910/2100; Nimatighat 7.5/2.5/730/1100; Jogighopa 6.1/2.5/
1100/2100; Dhenukhapahar 7.0/2.3/1100/2100; Bharalu 0.8/30.4/2800/4400;
Chandrapur 7.6/2.3/720/1400; Dhubri 5.9/1.9/730/1500; Sualkuchi
7.6/2.2/940/1900; Kacharighat 6.2/2.0/1100/2000; Bogibeel 7.0/2.2/
920/1900; Biswanath Ghat 6.8/2.2/730/1900; Matia 8.7/2.0/730/1500;
Dhola 8.2/2.2/910/1900. All inside or near the NWMP 2024 annual
ranges for their stations — a useful cross-check, not a second series.

**PCBA WQI, September 2025** (DO, BOD, FC, TC): Dibrugarh **13.2**/2.2/
730/1500 — the 13.2 mg/l DO is as printed; it is far above saturation
and is flagged, not explained (possible algal supersaturation or a
reporting quirk; no second source confirms it); Pandu 5.6/2.0/1100/
2100; Nimatighat 7.4/2.0/720/1500; Jogighopa 6.1/2.3/730/1500;
Dhenukhapahar 5.7/1.1/1100/2000; Bharalu 1.3/32.0/2900/4400, Not
Satisfactory; Chandrapur 9.2/2.2/910/2000; Dhubri 5.7/2.3/1100/2000;
Sualkuchi 7.1/2.4/910/2000; Kacharighat 7.7/1.6/940/1900; Bogibeel
6.3/2.8/1100/2000; Biswanath Ghat 5.6/1 (BDL)/900/1900; Matia 7.5/1.8/
730/1600; Dhola 7.9/2.1/730/1600.

**Assam MPR, September 2020, Annexure B** (DO, pH, BOD, FC, TC):
Bogibeel 8.0/7.4/2.1/720/1100; Nimatighat 7.4/7.5/2.4/300/910;
Dhenukhapahar 7.5/7.6/1.6/1500/3500; Chandrapur 9.1/7.6/2.1/610/2000;
Kacharighat 8.7/7.7/2.0/730/2000; Sualkuchi 9.0/7.9/2.1/730/2000;
Bharalu nil/7.4/38.4/3500/5300; Borsola nil/7.5/28.6/2800/4400;
Silsako nil/7.5/15.0/2800/3500; Sorusola nil/7.4/27.2/2300/4200.
Note Dhenukhapahar Sep 2020 FC 1,500 — double its 2024 median (730);
single months vary, which is why snapshots stay out of the yearly cells.
The Silsako **July** 2020 values (DO nil, pH 7.8, BOD 14.0, COD 42.0)
are as returned by the NMCG-hosted July 2020 MPR in search extraction;
the downloaded PDF's text layer does not contain that table (likely a
scanned image), so only the values visible in that extraction are
recorded — the fully verified Silsako snapshot is the September 2020
one above, from a file held in `raw/`.

## Published stations NOT given their own row

Tributary, beel and off-stem NWMP stations in the Brahmaputra basin
were confirmed from their full station names / locations and are
excluded from this file. They belong in tributary datasets, not here.

| NWMP | Station | Why excluded |
|---|---|---|
| 1261 | Subansiri at Gerukamukh (before confluence) | Subansiri tributary |
| 1258 | Jhanji at NH crossing, Jorhat | Jhanji tributary |
| 1259 | Dhansiri at Golaghat | Dhansiri tributary |
| 1298 | Disang at Gudamghat | Disang tributary |
| 1422 | Burhidihing at Margherita | Burhidihing tributary |
| 1527 | Bhogdoi at Jorhat | Bhogdoi tributary |
| 1530 | Digboi at Lakhipathe | Digboi tributary |
| 1531 | Mora Bharali at Tezpur | Mora Bharali tributary |
| 2059 | Kolong at Marigaon | Kolong tributary/distributary |
| 2060 | Manas at NH-31, Barpeta | Manas tributary |
| 2063 | Jia Bharali at Biswanath Chariali | Jia Bharali tributary |
| 2065 | Pagldia near Nalbari | Pagldia tributary |
| 2236 | Kapili at Dharmtul | Kapili tributary |
| 1423 | Barak at Panchgram | Barak basin (separate system) |
| 3105–3111, 3096 | Dibang / Dihing / Bereng / Noa Dihing / Yomgo / Ranganadi (Arunachal Pradesh) | Upstream of the Assam stretch (Siang/Dihang system); out of this file's Assam scope |
| — | Sorusola Beel near Paltan Bazar | Guwahati beel with a Sep 2020 snapshot (DO nil, BOD 27.2, FC 2300) and a PRS 2018 max BOD 30 (Priority II) — but no documented NWMP monitoring location and no row was built; see NOTES above |
| — | Deepor Beel | Ramsar wetland receiving Bharalu/Basistha water; no WQ station row in this file (drains/STP workers' territory) |

## What is genuinely unpublished / missing

- **No per-station values for 2020–2023** except single-month
  snapshots (Assam MPR Sep 2020; PCBA WQI Sep 2024/2025 is 2024/2025).
  The `bod_2020`…`bod_2023` (and matching DO/pH/FC) cells are blank
  for every station. Assam's Monthly Progress Reports for 2021–2025
  (several are in `raw/`, from sibling workers) carry programme
  narrative, not station tables in extractable form.
- **No 2025 annual values for any station.** PCBA WQI Sep 2025 is a
  single-month snapshot, not an annual value.
- **No single pH value for 2024** for any station (min–max only).
- **No flood/lean seasonal split** in any published NWMP table; the
  Action Plan monthly BOD tables are the only seasonal evidence, and
  they show no consistent main-stem pattern (see Seasonality).
- **No NWMP 2024 rows for Borsola/Silsako** (and no NWMP monitoring
  location documented for Silsako at all); their rows rest on
  single-month snapshots only.
- **No stations upstream of Dhola** in this file (Arunachal
  Siang/Dihang stations exist in NWMP 2024 but are out of scope);
  the Assam stretch is covered Dhola → Dhubri with no gap larger than
  ~115 km between consecutive main-stem stations (longest:
  Nimatighat–Biswanath).
- **No CWC monthly bulletin values** were used; no real-time/API
  stations were found; every value here is a published report.
- **Bogibeel COD anomaly (NOTES only):** NWMP 2024 gives Bogibeel
  (3781) COD min 11.4, max 102, mean 20.1, stddev 25.8 — the max is
  ~7× every other main-stem station's COD max (12–15). COD is not a
  CSV parameter; the outlier is unexplained in the published tables
  and is flagged, not used.
- **Dibrugarh DO 13.2 (Sep 2025 WQI)** — as printed, flagged above.

## Methods

- Build script: `work/build_wq_brahmaputra.py`. It embeds the verified
  values (from the sources above), computes the Action Plan 2016–2019
  annual BOD means from the published monthly tables with Decimal
  half-up rounding, and writes `water_quality.csv` and
  `water_quality.geojson`. The script fails if any computed annual mean
  differs from the hand-verified values, if the row count is not 16,
  if any row lacks `source` + `as_of`, or if the main-stem longitudes
  are not strictly decreasing upstream → downstream.
- Reproduction: `python3 work/build_wq_brahmaputra.py` from the
  `data/brahmaputra/` directory. No external files are read at build
  time (all values are embedded and guarded); the `raw/` files are the
  provenance copies.
- Raw files in `raw/` (this worker's): `assam_actionplan_brahmaputra.pdf/.txt`,
  `cpcb_nwmp2024_physicochemical.txt`, `cpcb_nwmp2024_bectological.txt`
  (text extracts of the CPCB PDFs held in `data/krishna/raw/`),
  `cpcb_prs_2022.txt`, `cpcb_prs_2025.txt` (text extracts of the CPCB
  PDFs held in `data/krishna/raw/`), `pcba_wqi_sep2024.pdf/.txt`,
  `WQI_September_2025.pdf/.txt`, `assam_mpr_sep2020.pdf/.txt`,
  `assam_mpr_jul2020.pdf` (no Silsako table in its text layer),
  `borsola_actionplan.pdf/.txt` (sibling worker's file, cited here).
  Other files in `raw/` (Assam MPRs, CPCB STP inventory, Dibrugarh
  DCHB report, OSM relation) belong to sibling workers and were used
  only as noted.
- **PCBA WQI September 2023 and January 2025 PDFs do not exist** on
  mail.pcbassam.org (HTTP 404, checked 27 Nov 2026); the two 404
  responses are saved as `WQI_September_2023.pdf` /
  `WQI_January_2025.pdf` (583-byte HTML) so a future run does not
  re-request them blindly.

## File list

- `water_quality.csv` — 16 rows, 66 columns (Krishna header, byte-identical; the Krishna NOTES file says 72, which is a miscount — both headers are 66 fields).
- `water_quality.geojson` — 16 features, properties matching the CSV
  fields (latitude/longitude in geometry), Krishna property order.
- `wq_NOTES.md` — this file.
- `work/build_wq_brahmaputra.py` — reproducible build script.
- `raw/` — source files listed above.
