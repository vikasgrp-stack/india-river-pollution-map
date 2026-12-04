# Gomti river — water quality notes

29 stations, upstream to downstream (Gomat Tal, Pilibhit to the Ganga
confluence at Kaithi, Ghazipur). Single state: Uttar Pradesh. Built 27 Nov 2026
by `work/build_wq_gomti.py` (reproducible; re-running it regenerates
`water_quality.csv` + `water_quality.geojson` exactly).

## The headline numbers

- **Worst station by dissolved oxygen: Bharwara (GOM-15), D/s after the STP
  Nala meets the Gomti — DO 1.2 mg/l (Dec 2023), BOD 12.8 mg/l the same
  month; BOD 13.0 mg/l (Dec 2024).** The Jan–Jun 2025 average is little
  better: DO 2.9, BOD 10.9. The NGT bathing standard is BOD ≤ 3 mg/l and the
  NGT STP-discharge norm is BOD ≤ 10 mg/l — Bharwara's Dec 2024 BOD is above
  even the discharge norm, and its faecal coliform (94,000–130,000 MPN/100 ml
  in 2022–2024) is ~40–50× the MoEFCC bathing limit of 2,500.
- **Highest single BOD reading: Sitapur–Hardoi Bypass, Lucknow (GOM-10) —
  BOD 26.0 mg/l, DO 4.0 mg/l** (Kumari & Awasthi 2025, pre-monsoon 2022
  sample). Next: Gangaganj 22.9 and Bhatpur 22.5, same survey.
- **Worst stretch: Lucknow city, Kudiyaghat → Pipraghat/Bharwara (GOM-12 to
  GOM-17).** Every UPPCB reading in this reach since 2021 is Category E or
  Below E: DO 1.2–4.1 mg/l, BOD 7.4–13.2 mg/l, faecal coliform
  35,000–130,000 MPN/100 ml. Upstream of the city (Dadhnamau–Gaughat) the
  river is Category C/D (BOD 2.2–3.7, DO 5.9–11.0); it recovers downstream
  of Jaunpur (DO 7.5–8.3, BOD 2.7–3.8, Category D) and at Rajwari
  (DO 7.6–8.3, BOD 2.7–3.5).
- **The river is CPCB Priority III** for the whole Sitapur–Varanasi stretch:
  - CPCB Sept 2018 (351 stretches; Lok Sabha AU325, 8 Dec 2022): Gomti,
    SITAPUR TO VARANASI, BOD 3.1–18.0 mg/l, Priority III.
  - UPPCB action plan (2019, for the NGT 20 Sept 2018 order): the same
    stretch, Sitapur to Kaithi (Ghazipur), ~628 km; 2018 BOD range
    2.25–17.33 mg/l (min at Dadhnamau Ghat, max at Bharwara); average DO
    5.05 mg/l; 865 MLD of sewage/industrial effluent through 68 drains
    plus 30 industries. (CPCB's 2022 report of 311 stretches was not
    checked for its Gomti row — see Gaps.)
- **Faecal coliform is extreme wherever measured in Lucknow.** Jan–Jun 2025
  averages: Pipraghat 117,333; Bairaj 83,833; Bharwara 68,667; Nishatganj
  63,000; Mohan Meakins 55,833; Kudiyaghat 44,167 MPN/100 ml. The bathing
  limit is 2,500 — Pipraghat is ~47× it. The cleanest FC readings are at the
  top of the river (Pilibhit–Pooranpur 330–700; Banjaraghat 840–3,300).
- **The river recovers by self-purification downstream of Lucknow** (the
  2011 expedition paper and the UPPCB data agree): Sultanpur DO 5.6–8.3,
  BOD 3.3–5.2; Jaunpur DO 7.2–7.9, BOD 2.9–3.8; Rajwari DO 7.6–8.3,
  BOD 2.7–3.5 — but BOD is still above the 3 mg/l bathing standard at
  nearly every station in every year, and faecal coliform is above the
  bathing limit everywhere except the Pilibhit headwaters.

## Are the years a comparable series? No — snapshots, not a series

Say this plainly: **the per-year columns are non-comparable snapshots from
different sources, not a time series.** Do not chart them as a trend.

| Source | Years | What it is |
|---|---|---|
| UPPCB, "Water Quality of River Gomti in UP, Year 2021" | 2021 | Published annual averages of monthly samples at 6 stations (GOM-06, 09, 11–14); stations 7–11 of the table (Bharwara, Bairaj, Pipraghat, Jaunpur, Rajwari) have monthly values in the NOTES only — their Average row was not recovered (see below). |
| UPPCB monthly advisory, Oct 2021 | 2021 | Single-month values at 5 stations not in the annual table's Average row (GOM-02, 03, 04, 20, 21). |
| Kumari & Awasthi (2025), Discover Water 5:95 | 2022 | Single pre-monsoon samples at 9 main-channel sites (GOM-01, 05, 07, 08, 10, 18, 19, 22, 28); post-monsoon values in the per-station trace below. |
| UPPCB monthly advisory, Nov 2022 | 2022 | Single-month values at all 16 advisory stations. |
| UPPCB monthly advisory, Dec 2023 | 2023 | Single-month values at all 16 advisory stations. |
| Anjum et al. (2024), Afr. J. Biomed. Res. 27(5s) | 2024 | Means of UPPCB monthly data, Sep 2023–Aug 2024, at 7 Lucknow sites (GOM-09, 11–14, 16, 17). |
| UPPCB monthly advisory, Dec 2024 | 2024 | Single-month values at all 16 advisory stations (used in the CSV for the 9 stations Anjum does not cover; in the NOTES for the 7 it does). |
| NGT OA 1044/2024 joint inspection report | 2024 | Single-day samples, 19 Sep 2024, at 4 Jaunpur river points (GOM-23–26). |
| UPPCB, "Water Quality of River Gomti in UP, Year 2025" | 2025 | Published Jan–Jun 2025 averages at 11 stations (Jul–Dec blank in the PDF). |

Consequences, applied in the build:
- `bod_trend` and `bod_change_pct` are **blank for every station**. The
  statistics differ by year (full-year average vs one winter month vs a
  Sep–Aug mean vs a Jan–Jun average vs single research samples), and winter
  single-month values systematically flatter the river (cold water holds
  more oxygen: e.g. Dadhnamau DO 11.0 in Dec 2024 vs 8.0 as a 2021 annual
  average). A 2021→2025 comparison is possible only qualitatively for the
  six stations with both published averages (see below), and even there the
  seasonal coverage differs (12 months vs Jan–Jun).
- The six stations with both a 2021 annual average and a Jan–Jun 2025
  average, for the record (BOD mg/l): Dadhnamau 2.4 → 2.4 (unchanged);
  Manjhighat 2.9 → 3.1; Gaughat 3.4 → 3.7; Kudiyaghat 9.8 → 8.3;
  Mohan Meakins 10.6 → 9.0; Nishatganj 11.9 → 10.5. DO moved the same way
  (Dadhnamau 8.0 → 10.1; Kudiyaghat 2.3 → 2.8; Nishatganj 1.9 → 2.8).
  Read as "broadly flat, Lucknow city marginally less bad in 2025" — not as
  a verified trend, and not entered in the CSV.
- `as_of` is the latest data in the row: "2022" (Kumari rows), "2024-09"
  (NGT Jaunpur rows), "2024-12" (advisory-only rows), "2025-06" (rows with
  2025 averages).
- Anjum's Sep 2023–Aug 2024 means are assigned to year **2024** (8 of the
  12 months fall in 2024); the assignment is stated in every affected row's
  `source` string. The Dec 2024 advisory values for the same 7 stations are
  in the per-station trace below; they agree with the Anjum means within ~5%
  (e.g. Pipraghat BOD 11.60 Anjum vs 11.4 Dec 2024; Manjhighat 3.00 vs 2.9).

## The Manjhighat / Gaughat transposition — read this before using the data

**The UPPCB annual tables ("Year 2021" and "Year 2025") have the Gaughat
and Manjhighat columns transposed relative to every other source.** This
build follows the monthly advisories + Anjum et al. + geography, i.e. the
cleaner series belongs to Manjhighat (upstream) and the dirtier series to
Gaughat (downstream). The evidence:

- **Geography.** Anjum et al. publish field GPS for both sites: Manjhighat
  27.0314275 N, 80.83503241 E; Gaughat 26.8869869 N, 80.89978577 E. Snapped
  to the OSM centreline, Manjhighat is at chainage 349.0 km and Gaughat at
  382.0 km — Manjhighat is 33 km UPSTREAM of Gaughat, so it must be the
  cleaner of the two. (The paper's Table 1 swaps the "Longitude"/"Latitude"
  column labels; the values themselves are correct as lat/lon in that order.)
- **The monthly advisories agree, four times over.** Manjhighat vs Gaughat
  (DO / BOD mg/l): Oct 2021: 5.6/3.2 vs 4.8/3.6; Nov 2022: 6.6/3.0 vs
  5.9/3.3; Dec 2023: 8.3/3.0 vs 7.4/3.3; Dec 2024: 9.3/2.9 vs 8.6/3.4.
  Manjhighat is cleaner in all four months.
- **Anjum et al. agree** (Sep 2023–Aug 2024 means): Manjhighat DO 7.50,
  BOD 3.00; Gaughat DO 6.68, BOD 3.47.
- **The annual tables say the opposite** under their printed headings:
  2021 averages "Gaughat" DO 7.2/BOD 2.9 vs "Manjhighat" DO 6.4/BOD 3.4;
  2025 averages "Gaughat" DO 9.1/BOD 3.1 vs "Manjhighat" DO 7.6/BOD 3.7.
  The numbers are the same pairs as in the advisories — only the labels are
  swapped. The annual tables also list Gaughat (station 2) before Manjhighat
  (station 3), while the advisories list Manjhighat (5) before Gaughat (6),
  in downstream order.
- **Consequence.** In this dataset, Manjhighat's 2021 values are DO 7.2,
  BOD 2.9 (the annual table's column 2) and its 2025 values are pH 8.28,
  DO 9.1, BOD 3.1 (the annual table's column 2); Gaughat's are DO 6.4,
  BOD 3.4 (2021) and pH 8.18, DO 7.6, BOD 3.7 (2025) (the annual table's
  column 3). Every affected row's `source` string says so. If the annual
  tables are ever shown to be right and the advisories wrong, exactly two
  stations' 2021/2025 values swap — nothing else in the dataset moves.

## Per-station source trace

Coordinates below are the published/geocoded point BEFORE snapping; the
CSV/GeoJSON carry the snapped river point. Centreline: OSM "Gomti River"
relation 325822, main stem only, 10,792 points, 903.2 km
(`work/gomti_centreline.json`). Chainage is km from the centreline start
(28.36671 N, 80.14485 E). COD and total coliform (TC) are not in the schema;
they are recorded here, not in the CSV.

| Code | Station | Source coords | Snap | Values (mg/l unless noted; FC MPN/100 ml) |
|---|---|---|---|---|
| GOM-01 | Gomat Tal / Fulhar Jheel (origin) | Kumari S1 28.61250, 80.11694 | 27.47 km | 2022 pre: pH 8.3, DO 5.2, BOD 19.7; post: pH 8.1, DO 9.1, BOD 7.1. Plotted at the centreline start (chainage 0.0) — the OSM main stem starts ~27 km downstream of the lake; same situation as Hindon Barsani. The pre-monsoon BOD 19.7 at the origin is surprisingly high (lake stagnation / local pollution); recorded as published. |
| GOM-02 | U/s Pilibhit–Pooranpur Road Bridge | Estimated 28.55, 80.13 (headwater reach, unsnapped) | — | Oct 2021: DO 8.8, BOD 1.5, COD 20.0, TC 390, FC 330. Nov 2022: DO 8.4, BOD 1.2, COD 8.0, TC 9200, FC 700. Dec 2023: DO 9.1, BOD 1.2, COD 8.0, TC 920, FC 630. Dec 2024: DO 8.8, COD 8.0, TC 480, FC 350 (BOD not printed — see Reading decisions). |
| GOM-03 | D/s Banjaraghat, Sikrahana | Estimated 28.49, 80.15 (headwater reach, unsnapped; Pooranpur 28.4975, 80.1435 per Nominatim) | — | Oct 2021: DO 8.7, BOD 2.2, COD 24.0, TC 3900, FC 3300. Nov 2022: DO 8.0, BOD 1.4, COD 12.0, TC 2600, FC 1200. Dec 2023: DO 8.8, BOD 1.4, COD 12.0, TC 1400, FC 840. Dec 2024: DO 8.5, COD 12.0, TC 790 (BOD/FC not printed). |
| GOM-04 | D/s Powayan–Khutar Road Bridge | Powayan town centroid 28.14415, 80.11544 (Nominatim) | 6.31 km | Oct 2021: DO 8.9, BOD 3.5, COD 28.0, TC 4000, FC 3400. Nov 2022: DO 6.5, BOD 1.6, COD 20.0, TC 4800, FC 2700. Dec 2023: DO 8.5, BOD 2.2, COD 16.0, TC 2600, FC 1700. Dec 2024: DO 8.2, BOD 5.0, COD 16.0, TC 1700, FC 1100. |
| GOM-05 | Chapartala, Kheri | Kumari S2 27.74028, 80.26722 | 0.02 km | 2022 pre: pH 8.0, DO 5.0, BOD 12.0; post: pH 8.4, DO 10.6, BOD 6.0. |
| GOM-06 | Dadhnamau Ghat, Sitapur | Estimated — centreline point nearest 27.60, 80.32 (Kathna confluence area) | 0.19 km | 2021 avg: DO 8.0, BOD 2.4, COD 9.8, TC 2317, FC 948. Nov 2022: DO 8.2, BOD 2.5, COD 9.6, TC 2000, FC 780. Dec 2023: DO 9.5, BOD 2.2, COD 9.6, TC 2100, FC 1100. Dec 2024: DO 11.0, BOD 2.3, COD 10.8, TC 1400, FC 680. 2025 Jan–Jun avg: pH 8.35, DO 10.1, BOD 2.4, COD 10.8, TC 1600, FC 812. |
| GOM-07 | Neemsar, Sitapur | Kumari S3 27.34667, 80.47278 | 0.09 km | 2022 pre: pH 8.4, DO 5.2, BOD 10.9; post: pH 8.4, DO 11.5, BOD 5.7. |
| GOM-08 | Bhatpur, Sitapur | Kumari S4 27.18889, 80.80167 | 0.05 km | 2022 pre: pH 8.0, DO 4.7, BOD 22.5; post: pH 8.3, DO 6.8, BOD 10.0. |
| GOM-09 | Manjhighat, Lucknow | Anjum GPS 27.03143, 80.83503 | 0.63 km | 2021 avg: DO 7.2, BOD 2.9, COD 12.1, TC 4133, FC 2492 (annual-table col 2 — see transposition note). Nov 2022: DO 6.6, BOD 3.0, COD 13.6, TC 2300 (FC blank). Dec 2023: DO 8.3, BOD 3.0, COD 13.6, TC 4600, FC 2300. 2024 Anjum mean: DO 7.50, BOD 3.00, COD 14.03, TC 4983, FC 2825. Dec 2024: DO 9.3, BOD 2.9, COD 13.2, TC 4000, FC 2100. 2025 Jan–Jun avg: pH 8.28, DO 9.1, BOD 3.1, COD 13.9, TC 4550, FC 2133. |
| GOM-10 | Sitapur–Hardoi Bypass, Lucknow | Kumari S5 26.94500, 80.83000 | 0.02 km | 2022 pre: pH 7.8, DO 4.0, BOD 26.0; post: pH 7.7, DO 5.9, BOD 12.0. Highest BOD in the dataset. |
| GOM-11 | U/s Water Intake, Gaughat, Lucknow | Anjum GPS 26.88699, 80.89979 | 0.05 km | 2021 avg: DO 6.4, BOD 3.4, COD 14.4, TC 6808, FC 4200 (annual-table col 3 — see transposition note). Nov 2022: DO 5.9, BOD 3.3, COD 16.0, TC 6800, FC 4000. Dec 2023: DO 7.4, BOD 3.3, COD 16.0, TC 5400, FC 3500. 2024 Anjum mean: DO 6.68, BOD 3.47, COD 17.56, TC 6033, FC 3592. Dec 2024: DO 8.6, BOD 3.4, COD 16.8, TC 4700, FC 2600. 2025 Jan–Jun avg: pH 8.18, DO 7.6, BOD 3.7, COD 18.0, TC 5750, FC 3317. |
| GOM-12 | Kudiyaghat, Lucknow | Anjum GPS 26.87762, 80.90885 | 0.15 km | 2021 avg: DO 2.3, BOD 9.8, COD 32.6, TC 102833, FC 66083. Nov 2022: DO 4.1, BOD 7.4, COD 32.8, TC 68000, FC 45000. Dec 2023: DO 3.4, BOD 7.5, COD 33.2, TC 61000, FC 40000. 2024 Anjum mean: DO 3.50, BOD 7.74, COD 34.82, TC 71000, FC 46917. Dec 2024: DO 3.3, BOD 8.0, COD 35.6, TC 54000, FC 35000. 2025 Jan–Jun avg: pH 7.67, DO 2.8, BOD 8.3, COD 37.5, TC 71333, FC 44167. |
| GOM-13 | D/s Mohan Meakins, Lucknow | Anjum GPS 26.87789, 80.92035 | 0.72 km | 2021 avg: DO 2.0, BOD 10.6, COD 35.8, TC 127333, FC 76417. Nov 2022: DO 3.6, BOD 8.0, COD 35.6, TC 79000, FC 49000. Dec 2023: DO 2.9, BOD 8.2, COD 37.6, TC 79000, FC 49000. 2024 Anjum mean: DO 3.15, BOD 8.42, COD 38.80, TC 94000, FC 57417. Dec 2024: DO 3.0, BOD 8.6, COD 39.6, TC 70000, FC 46000. 2025 Jan–Jun avg: pH 7.62, DO 2.6, BOD 9.0, COD 41.5, TC 88333, FC 55833. |
| GOM-14 | Nishatganj Bridge, Lucknow | Anjum GPS 26.86240, 80.95564 | 0.04 km | 2021 avg: DO 1.9, BOD 11.9, COD 41.1, TC 163000, FC 95167. Nov 2022: DO 2.9, BOD 9.2, COD 39.6, TC 110000, FC 70000. Dec 2023: DO 2.2, BOD 10.0, COD 43.2, TC 92000, FC 54000. 2024 Anjum mean: DO 2.60, BOD 9.95, COD 44.46, TC 119417, FC 66250. Dec 2024: DO 2.5, BOD 10.2, COD 44.8, TC 92000, FC 45000. 2025 Jan–Jun avg: pH 7.65, DO 2.8, BOD 10.5, COD 47.8, TC 107333, FC 63000. |
| GOM-15 | D/s After meeting of STP, Nala Bharwara, Lucknow | Estimated — centreline at chainage 391.1 km, just upstream of the barrage | — | 2021: annual average NOT recovered (monthly Jan–Oct below). Nov 2022: DO 1.8, BOD 11.6, COD 53.2, TC 260000, FC 130000. Dec 2023: DO 1.2, BOD 12.8, COD 53.2, TC 220000, FC 130000. Dec 2024: DO 1.5, BOD 13.0, COD 56.4, TC 170000, FC 94000. 2025 Jan–Jun avg: pH 7.64, DO 2.9, BOD 10.9, COD 56.7, TC 120167, FC 68667. Lowest DO in the dataset (1.2, Dec 2023). |
| GOM-16 | U/s Bairaj (Barrage), Lucknow | Anjum GPS 26.85583, 80.96999 | 0.04 km | 2021: annual average NOT recovered (monthly Jan–Oct below). Nov 2022: DO 2.6, BOD 9.8, COD 44.4, TC 130000, FC 79000. Dec 2023: DO 2.0, BOD 10.4, COD 45.6, TC 120000, FC 68000. 2024 Anjum mean: DO 2.26, BOD 10.43, COD 47.18, TC 135167, FC 79583. Dec 2024: DO 2.2, BOD 10.6, COD 47.6, TC 94000, FC 49000. 2025 Jan–Jun avg: pH 7.46, DO 2.0, BOD 12.0, COD 52.7, TC 151667, FC 83833. |
| GOM-17 | D/s Pipraghat, Lucknow | Anjum GPS 26.83182, 80.96815 | 0.11 km | 2021: annual average NOT recovered (monthly Jan–Oct below). Nov 2022: DO 2.1, BOD 10.6, COD 49.6, TC 160000, FC 92000. Dec 2023: DO 1.6, BOD 11.5, COD 52.0, TC 140000, FC 79000. 2024 Anjum mean: DO 1.76, BOD 11.60, COD 51.10, TC 169167, FC 98083. Dec 2024: DO 2.0, BOD 11.4, COD 50.4, TC 130000, FC 78000. 2025 Jan–Jun avg: pH 7.49, DO 1.8, BOD 13.2, COD 58.2, TC 200000, FC 117333. |
| GOM-18 | Gangaganj, Lucknow | Kumari S6 26.72694, 81.20528 | 0.01 km | 2022 pre: pH 8.0, DO 4.1, BOD 22.9; post: pH 7.6, DO 14.1, BOD 8.3. Post-monsoon DO 14.1 is above saturation and is flagged as published-but-implausible. |
| GOM-19 | Jagdishpur, Amethi | Kumari S7 26.49250, 81.74639 | 0.06 km | 2022 pre: pH 7.8, DO 3.9, BOD 21.4; post: pH 7.2, DO 9.0, BOD 8.2. |
| GOM-20 | U/s Sultanpur | Estimated — centreline at chainage 657.0 km, ~5 km upstream of the Sultanpur town crossing (662.4) | — | Oct 2021: DO 6.2, BOD 4.9, COD 26.1, TC 7900, FC 4300. Nov 2022: DO 5.8, BOD 5.0, COD 30.1, TC 7900, FC 3500. Dec 2023: DO 7.0, BOD 4.0, COD 23.4, TC 4700, FC 2700. Dec 2024: DO 8.3, BOD 3.3, COD 23.2, TC 4700, FC 2100. |
| GOM-21 | D/s Sultanpur | Estimated — centreline at chainage 667.0 km, ~5 km downstream of the town crossing, upstream of Tatiyanagar | — | Oct 2021: DO 5.8, BOD 4.9, COD 26.9, TC 9200, FC 4900. Nov 2022: DO 5.6, BOD 5.2, COD 30.7, TC 9200, FC 4300. Dec 2023: DO 7.3, BOD 4.6, COD 24.0, TC 4900, FC 2600. Dec 2024: DO 8.2, BOD 3.4, COD 23.5, FC 2300 (TC not printed). |
| GOM-22 | Tatiyanagar, Sultanpur | Kumari S8 26.29056, 82.10972 | 0.09 km | 2022 pre: pH 8.0, DO 4.3, BOD 18.0; post: pH 7.6, DO 11.0, BOD 9.0. Post-monsoon DO 11.0 is above saturation; flagged as published-but-implausible. |
| GOM-23 | Katghara Olandganj, Jaunpur | NGT GPS 25.75125, 82.67583 | 0.12 km | 19 Sep 2024: pH 7.6, DO 6.5, BOD 4.7, TC 170,000. (No FC reported — the NGT table gives total coliform only.) |
| GOM-24 | Shahipul, Jaunpur | NGT GPS 25.74994, 82.68461 | 0.14 km | 19 Sep 2024: pH 7.62, DO 5.8, BOD 5.66, TC 170,000. |
| GOM-25 | Sadbhavna Bridge, Jaunpur | NGT GPS 25.74779, 82.68676 | 0.02 km | 19 Sep 2024: pH 7.74, DO 6.2, BOD 5.36, TC 22,000. |
| GOM-26 | Shastri Bridge, Jaunpur | NGT GPS 25.74406, 82.69011 | 0.10 km | 19 Sep 2024: pH 7.73, DO 6.3, BOD 5.26, TC 1,100,000. |
| GOM-27 | D/s Gomti, Jaunpur | Estimated — centreline at chainage 812.0 km, ~7.5 km downstream of Shastri Bridge | — | 2021: annual average NOT recovered (monthly Jan–Oct below). Nov 2022: DO 7.2, BOD 3.8, COD 13.6, TC 17000, FC 11000. Dec 2023: DO 7.9, BOD 3.2, COD 12.6, TC 8400, FC 3300. Dec 2024: DO 7.8, BOD 2.9, COD 10.8, TC 7900, FC 4900. 2025 Jan–Jun avg: pH 7.90, DO 7.5, BOD 3.5, COD 12.7, TC 6533, FC 3283. |
| GOM-28 | Kerakat, Jaunpur | Kumari S9 25.63278, 82.90778 | 0.06 km | 2022 pre: pH 8.1, DO 4.1, BOD 14.7; post: pH 7.6, DO 7.1, BOD 6.6. |
| GOM-29 | Gomti before meeting River Ganga, Rajwari, Varanasi | Estimated — centreline at chainage 895.0 km, ~8 km upstream of the confluence (903.2), near Kaithi, Saidpur | — | 2021: annual average NOT recovered (monthly Jan–Oct below). Nov 2022: DO 7.6, BOD 3.3, COD 12.4, TC 8400, FC 4600. Dec 2023: DO 8.1, BOD 3.0, COD 11.4, TC 7000, FC 3100. Dec 2024: DO 8.0, BOD 2.7, COD 9.6, TC 6300, FC 3300. 2025 Jan–Jun avg: pH 8.01, DO 7.8, BOD 3.3, COD 11.9, TC 5900, FC 2333. |

Notes on individual stations:
- **GOM-01 Gomat Tal:** the OSM main stem starts ~27 km downstream of the
  lake (straight line; ~52 km by Kumari's river-distance scale — Kumari puts
  Chapartala 206 km from the origin while the OSM chainage there is 154.2 km).
  The station is plotted at the centreline start (chainage 0.0); the 27.47 km
  snap is the longest in the dataset and is disclosed, not hidden.
- **GOM-02/GOM-03 Pilibhit headwaters:** the OSM relation has no geometry
  north of 28.36671 N, so these two stations cannot be snapped. They are
  plotted at estimated coordinates on the headwater reach (bridge ~28.55 N,
  Banjaraghat ~28.49 N, near Pooranpur 28.4975 N, 80.1435 E) and labelled
  "Estimated" with no snap applied. Their downstream order (bridge, then
  Banjaraghat, then Powayan) follows the advisory station order RG1–RG3.
- **GOM-06 Dadhnamau:** the village is not geocodable (Nominatim: no result
  for "Dadhnamau" / "Dadhnamau Ghat"). Plotted at the centreline point
  nearest 27.60 N, 80.32 E — the reach where the Kathna joins the Gomti just
  north of Dadhnamau village (Wikipedia, "Kathna"), between Chapartala
  (154.2 km) and Neemsar (249.0 km), chainage 189.0 km. Estimated.
- **GOM-15 Bharwara:** no published coordinates for the Bharwara Nala
  outfall. Plotted at chainage 391.1 km, between Nishatganj Bridge (390.2)
  and the barrage (392.0), where the action plan says the 345 MLD Bharwara
  STP effluent meets the river near Khaledeoria. Estimated.
- **GOM-20/GOM-21 Sultanpur:** no published coordinates for the UPPCB
  U/s and D/s points. The river crosses Sultanpur town at chainage 662.4 km
  (nearest centreline point to the town, 26.27073 N, 82.07346 E, 1.24 km).
  U/s is placed 5 km upstream (657.0), D/s 5 km downstream (667.0), both
  estimated; Tatiyanagar (670.5) sits just downstream of D/s. The 5 km
  offsets are conventions, not measured positions — the order (U/s, town,
  D/s, Tatiyanagar) is what is asserted.
- **GOM-21 vs GOM-22 order:** D/s Sultanpur (estimated 667.0 km) sorts
  upstream of Tatiyanagar (670.5 km). If the true D/s point is further down,
  the two could swap; the 3.5 km gap is within the estimation error, flagged
  here rather than asserted.
- **GOM-27 D/s Jaunpur:** no published coordinates; placed ~7.5 km
  downstream of Shastri Bridge (chainage 812.0). Estimated.
- **GOM-29 Rajwari:** no published coordinates; placed ~8 km upstream of
  the Ganga confluence (chainage 895.0), near Kaithi, Saidpur. Estimated.
- **GOM-04 Powayan:** the Nominatim point is the Powayan town centroid,
  6.31 km from the river; the station is the snapped river point at
  chainage 40.6 km. The Powayan–Khutar road bridge is the crossing nearest
  that point. Estimated.

## 2021 monthly values for Bharwara, Bairaj, Pipraghat, Jaunpur, Rajwari

The published 2021 Average row for these five stations was NOT recovered
(the text crawl of the UPPCB 2021 PDF truncated during the November row),
so their `bod_2021` / `do_2021` / `fc_2021` cells are blank. The monthly
values below ARE legible in the crawl and are recorded here so the year is
not lost entirely. Format per month: DO, BOD, COD, TC, FC (— = not printed).

- **Bharwara:** Jan 2.2, 13.0, —, 110000, 70000; Feb 0.8, 14.4, —, 220000,
  110000; Mar 1.5, 14.6, —, 240000, 130000; Apr 0.4, 15.0, —, 280000, 170000;
  May 1.1, 13.8, —, 220000, 130000; Jun 1.4, 13.5, —, 220000, 110000;
  Jul 2.3, 12.0, —, 220000, 110000; Aug 1.8, 11.5, 44.8, 170000, 110000;
  Sep 2.6, 11.8, 47.2, 240000, 130000; Oct 2.0, 12.0, 49.6, 220000, 110000;
  Nov 3.5, 9.8, 39.2, 130000, 79000; Dec not recovered.
- **Bairaj:** Jan 1.4, 14.0, —, 130000, 79000; Feb 0.6, 15.2, —, 350000,
  220000; Mar 0.9, 15.0, —, 280000, 170000; Apr 0.3, 15.8, —, 350000, 220000;
  May 0.8, 14.4, —, 240000, 130000
...[truncated 10906 chars]; Jun 0.7, 15.0, —, 280000, 170000;
  Jul 2.1, 12.5, —, 240000, 130000; Aug 1.7, 12.0, 46.4, 220000, 110000;
  Sep 2.1, 12.4, 49.6, 280000, 170000; Oct 1.6, 13.2, 54.4, 240000, 130000;
  Nov 3.1, 10.2, 41.6, TC/FC not recovered; Dec not recovered.
- **Pipraghat:** Jan 0.4, 15.5, —, 240000, 130000; Feb 0.3, 16.5, —, 460000,
  230000; Mar 0.8, 16.4, —, 350000, 220000; Apr 0.1, 16.6, —, 460000, 230000;
  May 0.5, 15.8, —, 350000, 170000; Jun 0.8, 16.2, —, 350000, 270000;
  Jul 1.8, 14.0, —, 280000, 170000; Aug 1.4, 13.0, 51.6, 240000, 130000;
  Sep 1.2, 13.6, 54.8, 350000, 170000; Oct 0.8, 14.8, 59.2, 280000, 170000;
  Nov, Dec not recovered.
- **Jaunpur:** Jan 8.2, 3.7, —, 23000, 13000; Feb 8.5, 3.8, —, 22000, 11000;
  Mar 7.8, 4.1, —, 26000, 14000; Apr 7.7, 4.2, —, 23000, 13000;
  May 7.5, 4.3, —, 22000, 11000; Jun 7.4, 4.2, —, 23000, 13000;
  Jul 7.3, 4.4, —, 21000, 11000; Aug 6.8, 4.1, 13.2, 22000, 13000;
  Sep 6.7, 3.6, 12.8, 17000, 8000; Oct 6.8, 3.7, 13.2, 21000, 13000;
  Nov, Dec not recovered.
- **Rajwari:** Jan 8.5, 3.5, —, 17000, 9000; Feb 8.7, 3.6, —, 21000, 11000;
  Mar 8.2, 3.7, —, 17000, 8000; Apr 8.0, 3.8, —, 14000, 7000;
  May 7.8, 3.9, —, 14000, 8000; Jun 7.6, 3.8, —, 13000, 8000;
  Jul 7.5, 3.7, —, 14000, 7000; Aug 7.2, 3.8, 12.8, 17000, 8000;
  Sep 6.8, 3.4, 11.6, 14000, 7000; Oct 7.0, 3.3, 11.2, 13000, 5000;
  Nov, Dec not recovered.

Note the near-zero DO readings in the Lucknow reach in 2021: Pipraghat
0.1 mg/l (Apr), Bairaj 0.3 mg/l (Apr), Bharwara 0.4 mg/l (Apr) — the river
was effectively anoxic in the city in the hot season, on top of BOD
15–17 mg/l. The same three stations' 2025 Jan–Jun averages are DO 1.8–2.9,
BOD 10.9–13.2 — still Category E/Below E, but the 2021 hot-season extremes
were worse.

## Reading decisions (where the printed text needed interpretation)

1. **Dec 2024, Pilibhit and Banjaraghat (GOM-02/GOM-03): the "8.0"/"12.0"
   are COD, not BOD.** The advisory prints only four numbers for each row:
   (8.8, 8.0, 480, 350) and (8.5, 12.0, 790, —). In Dec 2023 the same
   rows read DO 9.1, BOD 1.2, COD 8.0, TC 920, FC 630 and DO 8.8, BOD 1.4,
   COD 12.0, TC 1400, FC 840; in Nov 2022, COD is again exactly 8.0 and
   12.0 at these two stations while BOD is 1.2 and 1.4. The second printed
   number is the COD column with BOD omitted. BOD is therefore blank in
   the CSV for these two stations in 2024 — the alternative (BOD 8.0/12.0)
   would contradict three years of readings and the COD column would be
   missing. `bod_latest` for GOM-02 is 1.2 (2023); for GOM-03, 1.4 (2023).
2. **Oct 2021, Pilibhit and Banjaraghat: the crawler printed the first two
   numbers swapped.** Pilibhit "1.5 8.8" and Banjaraghat "2.2 8.7" — read as
   BOD 1.5/DO 8.8 and BOD 2.2/DO 8.7. The alternative (DO 1.5) would make
   the cleanest headwater station the most oxygen-starved in the basin and
   contradicts the stated Category B; the corrected reading is consistent
   with Nov 2022 (8.4/1.2) and Dec 2023 (9.1/1.2).
3. **Nov 2022, Bairaj: TC and FC are swapped in the crawl.** Printed
   "79000 / 130000" — recorded TC 130000, FC 79000. FC cannot exceed TC,
   and Dec 2023 reads TC 120000, FC 68000 at the same station.
4. **Nov 2022, Pilibhit TC 9,200: kept as printed, flagged.** Oct 2021 TC
   390 and Dec 2023 TC 920 bracket it; 9,200 is very likely an extra zero
   (the Dec 2023 value is exactly 920), but the printed figure is retained
   rather than silently edited. The same caution applies to the Nov 2022
   Banjaraghat TC 2,600 vs 3,900 (Oct 2021) and 1,400 (Dec 2023) — those
   are within normal variation and are kept.
5. **Oct 2021, Pipraghat: the "54.4" is COD.** Printed as
   "1.6 | 13.2 | 240000 130000 | 54.4" — the columns are DO 1.6, BOD 13.2,
   TC 240000, FC 130000, COD 54.4. Consistent with Sep 2021 COD 54.8 at the
   same station.
6. **Dec 2024, Nishatganj BOD "10.2":** printed displaced ("9 | 2.5 |
   10.2 | 44.8 | 92000 | 45000") — read as DO 2.5, BOD 10.2, COD 44.8,
   TC 92000, FC 45000, consistent with Dec 2023 (2.2, 10.0, 43.2, 92000,
   54000) and the 2025 average (2.8, 10.5, 47.8).
7. **NGT Jaunpur TC swings:** the four NGT points (19 Sep 2024) are 1.5 km
   apart along the same reach, yet TC reads 170,000 / 170,000 / 22,000 /
   1,100,000 — an almost 50× swing between Sadbhavna Bridge and Shastri
   Bridge. Recorded as published; it suggests either a local outfall
   between the two bridges or a laboratory/typing error at one of them.
   Do not smooth it.
8. **Kumari et al. DO values above saturation (post-monsoon):** Gangaganj
   14.1, Neemsar 11.5, Tatiyanagar 11.0, Gomat Tal 9.1 mg/l. At 20–25 °C,
   saturation is ~8–9 mg/l; 14.1 is physically implausible for a river
   sample and suggests probe drift or a transcription error. Recorded as
   published (the pre-monsoon value is the CSV value in every case) and
   flagged here; do not use the post-monsoon DO values for compliance
   claims.
9. **Kumari Table 1 vs Table 3 sample-number mismatch:** Table 1 lists
   S12–S14 as SAIW-22-03, -04, -05 while Table 3 lists them as SAIW-22-01,
   -02, -03. The site names and coordinates are consistent (S12 Dariyapur,
   S13 Chilbila, S14 Sarkoni — all on the Sai); only the Sai (SAIW) codes
   collide. No CSV row is affected (all three are tributary sites, excluded
   — see below).
10. **Anjum et al. Table 1 swaps its "Longitude"/"Latitude" column
    labels.** The values are in lat/lon order (e.g. Manjhighat
    27.0314275, 80.83503241). Used as lat/lon. The paper's Table 2 means are
    published with two decimals; the CSV carries the paper's rounded values
    (e.g. Manjhighat DO 7.50 → 7.5, Kudiyaghat FC 46916.67 → 46917).
11. **2025 "Year" averages are Jan–Jun only.** The UPPCB 2025 PDF's tables
    have monthly columns Jan–Jun and the "Average" column is the mean of
    those six months (recomputed and verified for all 11 stations). July–
    December 2025 is blank in the source. `as_of` is "2025-06".

## Excluded — not in the dataset, and why

- **Kumari tributary sites S10–S14 (not Gomti main stem):** S10 Kathna,
  Maholi — pre: pH 8.4, DO 4.9, BOD 11.2; post: pH 8.4, DO 8.5, BOD 7.2.
  S11 Sarayan, Sidhauli — pre: pH 8.0, DO 4.4, BOD 14.6; post: pH 8.0,
  DO 6.2, BOD 7.1. S12 Sai, Dariyapur — pre: pH 7.8, DO 4.7, BOD 13.0;
  post: pH 8.2, DO 8.0, BOD 7.4. S13 Sai, Chilbila — pre: pH 7.7, DO 5.3,
  BOD 15.0; post: pH 7.9, DO 8.2, BOD 8.2. S14 Sai, Sarkoni — pre: pH 7.6,
  DO 4.5, BOD 13.8; post: pH 7.9, DO 7.6, BOD 8.1. (Coordinates in
  `raw/kumari_awasthi_2025_gomati.txt`.) The tributaries are as dirty as
  the Gomti's Lucknow reach — worth a dataset of their own, not folded into
  this one.
- **Bhainsakund, Lucknow (press-reported):** a news report cites DO 1.8,
  BOD 14.4 mg/l at Bhainsakund (near the cremation ghat, between Gaughat
  and Kudiyaghat). Single news report, no UPPCB/CPCB station code, no date
  — NOT in the dataset. If a regulatory reading for Bhainsakund is found,
  it belongs between GOM-11 and GOM-12.
- **Tangri et al. (2021) COVID-period Gomti readings** (Environ. Sci.
  Pollut. Res. 28:65054, s11356-021-13096-1): Lucknow upstream/downstream
  values are presented as graphs only — no station-level table to extract.
  Not used for values.
- **The 2022 CPCB report's Gomti row** was not verified against the report
  itself (only the 2018 row, via Lok Sabha AU325). See Gaps.
- **NGT OA 298/2022:** the task brief listed this as a source, but no
  Gomti water-quality filing under OA 298/2022 was located in this build;
  the Jaunpur monitoring used here comes from the UPPCB affidavit in
  **NGT OA 1044/2024** (filed 31 Oct 2024, joint inspection 19 Sep 2024).
  If OA 298/2022 turns out to be a Gomti matter with its own monitoring
  annexures, add it — it was not found, not found-and-rejected.

## Gaps and limits (what this dataset does NOT have)

- **2021 annual averages for Bharwara, Bairaj, Pipraghat, D/s Jaunpur,
  Rajwari: unrecovered.** The UPPCB 2021 PDF's Average row for stations
  7–11 was not reached (crawl truncated during November). Their monthly
  values Jan–Oct are above; Nov/Dec 2021 and the annual average are the
  single biggest hole in this file. (The Nov/Dec 2021 advisory PDFs were
  also not found by search.)
- **No faecal streptococci (FS) data anywhere.** No source in this build
  reports FS for the Gomti; `fs_2024`/`fs_2025` are blank for all 29
  stations.
- **No pH before 2022, and no pH at all for GOM-02, GOM-03, GOM-04,
  GOM-20, GOM-21.** The UPPCB advisories have no pH column; pH comes only
  from Kumari (2022), the NGT affidavit (2024) and the 2025 annual table.
- **No values before 2021.** The 2018 PRS row gives a BOD range (3.1–18.0)
  for the whole stretch but no station values. If CPCB's older NWMP annual
  reports (2016–2020) are recovered, the pre-2021 columns can be filled.
- **No real-time / continuous stations.** The Gomti has no CPCB real-time
  water-quality station in the sources checked; everything here is grab
  samples or monthly means.
- **Coordinates are estimated for 9 stations** (GOM-02, GOM-03, GOM-06,
  GOM-15, GOM-20, GOM-21, GOM-27, GOM-29, plus the Powayan town-centroid
  snap for GOM-04). The published-coordinate stations are all within
  0.72 km of the centreline (worst: Mohan Meakins 0.72 km, Manjhighat
  0.63 km); the rest are within 0.19 km. The headwater reach north of
  28.37 N is missing from the OSM main-stem geometry, so GOM-02/GOM-03
  are plotted unsnapped.
- **The 2024 column mixes statistics** (Anjum Sep 2023–Aug 2024 means for
  7 Lucknow stations; Dec 2024 single months for the other 9 advisory
  stations; NGT single-day values for the 4 Jaunpur points). See the
  comparability table above.
- **Kumari's river-distance scale differs from the OSM chainage** (e.g.
  Chapartala 206 km from origin in Kumari vs 154.2 km OSM). Kumari's
  distances were not used for anything except the ordering of its own
  sites; all chainages in this file are OSM.
- **No 2022 values for the 16 advisory stations outside the Kumari
  sites.** The Nov 2022 advisory covers all 16, but Kumari's 2022 values
  are single samples and the Nov 2022 advisory is a single winter month —
  both are in the CSV; there is no 2022 annual average for any station.
- **2025 H1 averages cover only 11 stations.** The 2025 PDF's tables list
  11 stations (the 6 with 2021 averages + Bharwara, Bairaj, Pipraghat,
  Jaunpur, Rajwari). The other 5 advisory stations (Pilibhit, Banjaraghat,
  Powayan, U/s and D/s Sultanpur) have no 2025 values in any source found.

## Source documents relied on (all in `data/gomti/raw/`)

- `kumari_awasthi_2025_gomati.pdf` + `.txt` — Kumari & Awasthi (2025),
  "Assessment of Water Quality of Gomti River…", Discover Water 5:95,
  DOI 10.1007/s43832-025-00281-3. Table 1 (published DMS coords, 14 sites),
  Table 3 (pre/post-monsoon pH/DO/BOD/COD).
- `anjum_lucknow_2024.pdf` + `.txt` — Anjum et al. (2024), "Physico-Chemical
  Analysis of Gomti River Water in Lucknow", Afr. J. Biomed. Res. 27(5s):
  894–899, DOI 10.53555/AJBR.v27i5S.7292. Table 1 (field GPS, 7 sites),
  Table 2 (Sep 2023–Aug 2024 means: DO/BOD/COD/TC/FC).
- `ngt_oa1044_2024_affidavit.pdf` + `.txt` — UPPCB affidavit in NGT OA
  1044/2024 (filed 31 Oct 2024), annexures: joint inspection report
  19 Sep 2024, Jaunpur (Tables 3 GPS, 4 pH/DO/BOD/TC at 4 river points).
- `lok_sabha_au325_prs_2018.pdf` + `.txt` — Lok Sabha Unstarred Q.325,
  answered 8 Dec 2022 (PRS/CPCB polluted stretches, Gomti row 318:
  Sitapur–Varanasi, BOD 3.1–18.0, Priority III).
- `uppcb_gomti_2021.txt` — UPPCB, "Water Quality of River Gomti in UP,
  Year 2021" (annual averages + monthly tables, 11 stations).
  URL: https://uppcb.up.gov.in/pdf/Water-Quality-of-River-Gomti-in-UP-Year-2021.pdf
- `uppcb_gomti_2025.txt` — UPPCB, "Water Quality of River Gomti in UP,
  Year 2025" (Jan–Jun 2025 averages, 11 stations).
  URL: https://uppcb.up.gov.in/pdf/Water-Quality-of-River-Gomti-in-UP-Year-2025.pdf
- `uppcb_gomti_advisories.txt` — consolidated text extracts of the four
  UPPCB monthly advisories used (Oct 2021, Nov 2022, Dec 2023, Dec 2024),
  with per-row reading notes. URLs in the file header. (UPPCB's server
  blocks direct download, so these are text extracts, not PDFs.)
- `uppcb_gomti_action_plan_source.txt` + `uppcb_gomti_action_plan_scribd.html`
  — UPPCB Gomti action plan (2019): stretch Sitapur–Kaithi ~628 km,
  2018 BOD 2.25–17.33 mg/l, 865 MLD via 68 drains + 30 industries
  (full text not retrievable; key facts from the Scribd copy and search
  snippets only — used for the stretch description, not for any station
  value).
- Centreline: `work/gomti_centreline.json`, built by
  `work/build_centreline.py` from sibling worker's
  `raw/overpass_gomti_relation_325822.json` (OSM relation 325822,
  `main_stream` members only; 10,792 points, 903.2 km).
- Geocoding: `work/geocode_gomti.py` → `work/geocode_gomti_results.json`
  (Nominatim lookups for Powayan, Pooranpur, Sultanpur town, Kaithi).

## Files

- `water_quality.csv` — 29 rows, Hindon header exactly (verified).
- `water_quality.geojson` — 29 Point features; properties mirror the CSV
  (Hindon typing: measurements and years as JSON numbers, blanks as "").
- `wq_NOTES.md` — this file.
- `work/build_wq_gomti.py` — reproducible build; re-running regenerates
  both outputs byte-identically (md5 verified 27 Nov 2026).
- `work/build_centreline.py`, `work/gomti_centreline.json`,
  `work/geocode_gomti.py`, `work/geocode_gomti_results.json` — centreline
  and geocoding inputs.
- `raw/` — the source documents listed above (plus sibling workers' files,
  untouched).
