# Hindon river — water quality notes

25 stations, upstream to downstream (Barsani Waterfall to the Yamuna confluence
at Tilwada). Single state: Uttar Pradesh. Built 27 Nov 2026 by
`work/build_wq_hindon.py` (reproducible; re-running it regenerates
`water_quality.csv` + `water_quality.geojson` exactly).

## The headline numbers

- **Worst station: Janta Bridge, Saharanpur (HIN-02) — BOD 369 mg/l, DO Nil.**
  CPCB report dated 09.07.2024 (monitoring Nov 2022–Mar 2023, two rounds):
  two samples at the bridge, BOD 291 and 369 mg/l, COD 612 and 763 mg/l, DO
  Nil in both. For scale, the NGT bathing standard is BOD ≤ 3 mg/l and the
  NGT STP-discharge norm is BOD ≤ 10 mg/l — the bridge reading is ~37× the
  discharge norm and ~123× the bathing standard.
- **Worst stretch: Janta Bridge–Maheshpur, Saharanpur** — CPCB 2022–23:
  DO Nil–0.9 mg/l, BOD 14–369 mg/l along the reach (Janta Bridge 369; Daya
  Sugar Mill drain outfall 80; Star Paper Mill drain outfall 61; Bajaj Sugar
  Mill drain at Maheshpur 14–21). Second-worst reach: **Meerut–Baghpat,
  after the Sardhana and Kinauni drains** — BOD 140–163 mg/l, DO Nil
  (HIN-11 Kinauni).
- **The river is CPCB Priority I (most polluted class) for the whole
  Saharanpur–Ghaziabad stretch**, continuously since 2015:
  - CPCB 2015: BOD 24–80 mg/l (Priority I).
  - CPCB Sept 2018 (351 stretches): BOD 48–120 mg/l (Priority I).
  - CPCB Nov 2022 (311 stretches, data 2019 & 2021): max BOD 126.0 mg/l
    (Priority I; Lok Sabha answers AU436 Feb 2024 / AS19 Feb 2023).
  - CPCB reply to NGT OA 1338/2024: BOD rose from 24–80 mg/l (2015) to
    54–126 mg/l (2022).
- **Dissolved oxygen is zero at 12 of the 25 stations** (DO Nil at Janta
  Bridge, Maheshpur, Budhana, Kutubpur, Kinauni, Meerut–Baghpat Road,
  Karedha a/c, Indirapuram a/c, Kulsera, Yusufpur, Gharbara, Tilwada). The only clean reading is the origin itself (Barsani
  Waterfall: DO 10.8, BOD Nil).
- **Faecal coliform is extreme where measured.** UPPCB 2022 annual averages:
  Chijarsi 834,167; Kulsera 706,667; Baparsi 189,167; Mohan Nagar 184,167;
  Meerut–Baghpat Road 122,000; Karheda 109,583 MPN/100 ml. The MoEFCC 2017
  bathing limit is 2,500 MPN/100 ml (faecal coliform < 1,000 for treated
  effluent) — Chijarsi is ~330× the bathing limit. Oct 2026 spot samples
  (UPPCB affidavit, see below) are lower but still 270,000–340,000.

## Are the years a comparable series? No — snapshots, not a series

Say this plainly: **the per-year columns are non-comparable snapshots from
different sources, not a time series.** Do not chart them as a trend.

| Source | Years | What it is |
|---|---|---|
| UPPCB, "Water Quality of River Hindon in UP, Year-2022" | 2022 | Annual averages of monthly samples at 7 stations (HIN-03, 08, 12, 14, 15, 20, 23). The only full-year, multi-station table. |
| CPCB report 09.07.2024 (OA 512/2024) | 2023 (sampling Nov 2022–Mar 2023) | Two snapshot rounds at named points; values recorded as max BOD / min DO per point. 15 stations. |
| CPCB report 09.07.2024 via NGT order 11.07.2024 (OA 859/2022) | 2024 | Single Garhi Chaukhandi reading (HIN-21). |
| Singh (2024), CWC Galheta (India-WRIS) | 2009–2020 | Annual-mean RANGES only; yearly values graph-only (HIN-10, all yearly cells blank). |
| UPPCB affidavit, OA 859/2022, filed 31 Oct 2026 | 2026 | Single-day spot samples, 8 Oct 2026, at 3 Ghaziabad points (fc_latest only). |

Consequences, applied in the build:
- `bod_trend` and `bod_change_pct` are **blank for every station**. No station
  has two comparable BOD values: the UPPCB 2022 figures are annual averages
  and the CPCB 2022–23 figures are snapshot maxima, at mostly different
  points. (Sabarmati wrote 0.0/stable for single-year stations; the Hindon
  task instruction requires blank + this explanation instead.)
- CPCB 2022–23 values are assigned to year **2023** (the year the Nov 2022–
  Mar 2023 sampling window ended). The window is stated in every affected
  row's `source` string.
- `as_of` is the latest data in the row: "2022" (UPPCB rows), "2024" (CPCB
  report rows), "2020" (Galheta, data through Mar 2020), "2026-10-08" (the
  three rows with Oct 2026 faecal coliform).

## Per-station source trace

Coordinates below are the published/geocoded point BEFORE snapping; the
CSV/GeoJSON carry the snapped river point. Centreline: OSM "Hindon River"
relation, main stem only, 5,362 points, 324.2 km
(`work/hindon_centreline.json`). Chainage is km from the centreline start.

| Code | Station | Source coords | Snap | Values (mg/l unless noted) |
|---|---|---|---|---|
| HIN-01 | Barsani Waterfall (origin) | H1 Mandowala 30.0738140, 77.7455860 (Gupta et al. 2021) | 14.61 km | DO 10.8, BOD 0 (Nil), CPCB 2022–23 |
| HIN-02 | Janta Bridge, Saharanpur | Saharanpur centroid 29.96388889, 77.54583333 (Wikipedia) | 0.46 km | DO 0, BOD 369 (max 291/369), COD 763 max, CPCB 2022–23 |
| HIN-03 | Maheshpur (Sardhana–Budhana Rd) | H7 29.7048670, 77.561390 (Gupta et al.) | 0.01 km | pH 7.2, DO 0, BOD 43.8, FC 21,000 — UPPCB 2022 avg |
| HIN-04 | Titawi (b/c Titawi drain) | H11 29.4784876, 77.5180580 (Gupta et al.) | 0.02 km | DO 0.60 (min 0.60–0.66), BOD 13 (max 7–13), CPCB 2022–23 |
| HIN-05 | Budhana (a/c town drains) | H13 29.2945831, 77.4842398 (Gupta et al.) | 0.01 km | DO 0 (min Nil–0.5), BOD 13 (max 5–13), CPCB 2022–23 |
| HIN-06 | Kutubpur (b/c Kali-West) | H15 29.2225740, 77.526296 (Gupta et al.) | 0.07 km | DO 0, BOD 11, CPCB 2022–23 |
| HIN-07 | Pithlokar (a/c Kali-West) | H16 Atali 29.2115368, 77.5215919 (Gupta et al.) | 0.03 km | BOD 123, DO not stated, CPCB 2022–23 |
| HIN-08 | Baparsi | mapsofindia 29.18098731, 77.49694832 | 0.53 km | pH 7.49, DO 0.71, BOD 20.9, FC 189,167 — UPPCB 2022 avg |
| HIN-09 | Barnawa (a/c Krishni) | H18 29.1014850, 77.4311322 (Gupta et al.) | 0.03 km | BOD 110 (max 52–110), DO not stated, CPCB 2022–23 |
| HIN-10 | Galheta (CWC station) | 29.07556, 77.4783 (Singh 2024) | 1.55 km | Ranges only, 2009–2020 (see below) |
| HIN-11 | Kinauni (a/c Sardhana + Kinauni drains) | H19 29.0515910, 77.4538188 (Gupta et al.) | 0.04 km | DO 0, BOD 163 (max 140–163), CPCB 2022–23 |
| HIN-12 | Meerut–Baghpat Road | Estimated: centreline at lat 28.97 | — | pH 7.6, DO 0, BOD 55.2, FC 122,000 — UPPCB 2022 avg |
| HIN-13 | Bhenara Khurd (b/c Jawli drain) | Nominatim 28.73500, 77.38059 | 0.44 km | DO 1.03, BOD 3, CPCB 2022–23 |
| HIN-14 | Mohan Nagar Road Bridge | Nominatim 28.67854, 77.38400 | 0.92 km | pH 7.4, DO 0.7, BOD 17.4, FC 184,167 (2022); FC 340,000 (Oct 2026) |
| HIN-15 | Karheda | S1 28.67575, 77.40644 (CCME WQI study) | 0.02 km | pH 7.4, DO 1.6, BOD 39.0, FC 109,583 (2022); FC 280,000 (Oct 2026) |
| HIN-16 | a/c Karedha/Hindon Vihar drains | Estimated: 1 km d/s of Karheda | — | DO 0, BOD 13, CPCB 2022–23 |
| HIN-17 | d/s Kaila Bhatta drain | Estimated: centreline at lat 28.66 | — | DO 5.44, BOD 6, CPCB 2022–23 |
| HIN-18 | d/s Arthala drain | Estimated: centreline at lat 28.65 | — | DO 6.4, BOD 5, CPCB 2022–23 |
| HIN-19 | a/c Indirapuram/Pratap Vihar/Rahul Vihar drains | Nominatim (Windsor Park) 28.63805, 77.36442 | 2.45 km | DO 0 (min Nil–2.25), BOD 28 (max 15–28), CPCB 2022–23 |
| HIN-20 | Chijarsi Bridge | S4 28.63639, 77.39328 (CCME WQI study) | 0.01 km | pH 7.5, DO 0.52, BOD 30.3, FC 834,167 (2022); FC 270,000 (Oct 2026) |
| HIN-21 | Garhi Chaukhandi (d/s Gaur City-1 flyover) | 28.608304, 77.404258 (NGT order 11.07.2024) | 0.04 km | BOD 74, COD 231, NO2N 9.86 (2024) |
| HIN-22 | Hindon Bridge near Dasna drain, Yusufpur | Estimated: centreline at lat 28.55 | — | DO 0 (min Nil–0.6), BOD 9, CPCB 2022–23 |
| HIN-23 | d/s Kulsera Bridge, Noida | S6 28.52997, 77.43344 (CCME WQI study) | 0.04 km | pH 7.6, DO 0, BOD 41.3, FC 706,667 — UPPCB 2022 avg |
| HIN-24 | Gharbara (a/c Hawaliya drain) | Estimated: 8 km d/s of Yusufpur | — | DO 0, BOD 22, CPCB 2022–23 |
| HIN-25 | Tilwada (b/c Yamuna confluence) | S8 28.41459, 77.49749 (CCME WQI study) | 0.00 km | DO 0, BOD 17, CPCB 2022–23 |

Notes on individual stations:
- **HIN-01 Barsani:** the OSM main stem starts ~14 km downstream of the true
  origin (Barsani Falls area, ~30.07 N, 77.75 E). The station is plotted at
  the centreline start (chainage 0.3 km); the 14.61 km snap is the longest in
  the dataset and is disclosed, not hidden. The benchmarking paper's site H1
  Mandowala (30.0738140, 77.7455860) is the nearest published point.
- **HIN-02 Janta Bridge:** no bridge coordinates are published anywhere
  found. Plotted at the river point nearest the Saharanpur city centroid
  (snap 0.46 km). The bridge is on the Saharanpur–Dehradun road crossing at
  the city's west edge; the plotted point is a proxy, stated as estimated.
- **HIN-07 Pithlokar:** no published coordinates for Pithlokar village
  (Nominatim: no result). Plotted at H16 Atali, the published Kali-West
  confluence point (the Kali-West joins the Hindon at Atali per the
  benchmarking study).
- **HIN-09 Barnawa:** no Wikipedia article (the "Barnawa" hit is a Kaduna,
  Nigeria suburb — not used). Coordinates from the benchmarking study H18.
- **HIN-10 Galheta:** annual-mean ranges only — BOD 30.65–81.54, COD
  80.08–170, DO 0.15–9, total coliform 319–23,000,000 MPN/100 ml, Jan 2009–
  Mar 2020. Yearly values exist only as graphs in the paper, so every yearly
  cell is blank and `bod_latest`/`do_latest` are blank too. The paper rates
  the water consistently BIS class D/E and UNECE Class III/IV. Snap 1.55 km:
  the published CWC coordinates are approximate.
- **HIN-12 Meerut–Baghpat Road:** no published coordinates for the bridge;
  plotted at the centreline point nearest latitude 28.97 N on the road
  alignment. Estimated.
- **HIN-14 vs HIN-15 order:** Mohan Nagar sorts marginally upstream of
  Karheda by snapped chainage (271.9 vs 273.9 km) although the UPPCB table
  lists Karheda first and CPCB says the river enters Ghaziabad city at
  Karheda. The two points are ~2 km apart and the Nominatim Mohan Nagar
  point is a locality centroid, so the order between them is within
  coordinate noise; both are plotted as published.
- **HIN-14 "Hindon Bridge" FC mapping:** the Oct 2026 affidavit as reported
  names the spot "Hindon Bridge" without saying which bridge. It is mapped
  to Mohan Nagar Road Bridge (the UPPCB station of that name); the mapping
  is an assumption and is flagged here, not asserted as fact.
- **HIN-16/17/18/22/24:** estimated centreline points (latitude rule or
  downstream offset), because CPCB gives these points by flow order and
  drain name only, with no coordinates. Each is labelled "Estimated" in
  `coord_source`.
- **HIN-19 Indirapuram:** the Nominatim point is the Indirapuram locality
  centroid (Windsor Park), 2.45 km from the river; the station is the snapped
  river point. The CPCB point is the river after the three drains join.
- **HIN-25 Tilwada:** the CPCB sample after the Yamuna confluence (BOD 14)
  is Yamuna water and is NOT used; the Hindon-side sample (BOD 17) is used.

## CPCB 2022–23 points NOT given their own station

These appear in the CPCB report but are the same reach as a mapped station,
so they are recorded here rather than as extra rows with invented
coordinates: b/c Daya Sugar Mill drain (DO Nil, BOD 80) and a/c it (DO Nil,
BOD 73); a/c Star Paper Mill drain (DO 0.8, BOD 61); a/c Dhamola river
(DO Nil, BOD 7–24); a/c Bajaj Sugar Mill drain at Maheshpur (DO 0.35–0.9,
BOD 14–21); b/c Raj Nagar Extn drain (DO 0.57, BOD 4) and a/c it (DO 0.71,
BOD 4); b/c Karedha/Hindon Vihar drains (DO 0.85, BOD 5); a/c Jawli drain
(DO 0.87–2.32, BOD 3–4); b/c Kali-West at Kutubpur is HIN-06; the Upper
Ganga Canal freshwater release near Pura village, Meerut (DO rose Nil→5.96,
BOD fell 113→10) is the only dilution event in the report. The Oct 2026
context: 13 officials booked under Water Act s.43; 8 of 20 Hindon-basin
STPs non-compliant in the Sept–Oct 2026 joint CPCB/UPPCB inspection
(two 56 MLD Indirapuram STPs: total coliform 3,400 and 2,200; 70 MLD
Dundahera: 4,900).

## What is genuinely unpublished / missing

- **No faecal coliform series.** Only UPPCB 2022 annual averages (7 stations)
  and one day of spot samples (8 Oct 2026, 3 Ghaziabad points). No station
  has more than two FC values, years apart.
- **No faecal streptococci data anywhere found.** `fs_2024`/`fs_2025` and
  `fs_latest` are blank for all 25 stations.
- **No real-time or API stations.** No public live feed was found for any
  Hindon station (unlike the Ganga's NWMP real-time network). All values are
  published reports.
- **No total nitrogen / total phosphorus series.** Not in any source found.
- **No continuous annual series.** The UPPCB 2022 table is the only
  full-year, multi-station table; everything else is snapshot rounds.
- **Galheta annual means exist only as ranges/graphs** (see HIN-10).
- **Total coliform is not in the schema** (there is no `tc_*` column). The
  UPPCB 2022 total-coliform averages are recorded in the per-station notes
  above: Maheshpur 27,000; Meerut–Baghpat Road 160,833; Karheda 122,500;
  Baparsi 285,000; Mohan Nagar 250,000; Chijarsi 1,029,167; Kulsera 773,333;
  and Oct 2026: Karhera 350,000; Hindon Bridge 390,000; Chhijarshi 340,000.
- **The Oct 2026 river-sample table itself** is cited as "affidavit as
  reported": the UPPCB affidavit text extract held locally
  (`raw/uppcb_affidavit_oa859_20261031.txt`) reproduces STP tables only, not
  the river-sample table, so the three FC values rest on the ContentVerse
  report of the affidavit (18–19 Nov 2026), not on the affidavit text.
- **Shimlana cancer cluster (Muzaffarnagar):** reported in the Down to Earth
  item via the CPCB reply — over 100 cancer deaths in a decade in the
  village, incidence 1.39 vs a national 0.1 as cited in the CPCB reply text.
  Shimlana could not be placed on the map (Nominatim: no result; no Census
  2011 population or coordinates verified), so it has no station or town row;
  it is recorded here rather than invented.
- **Muzaffarnagar district ranges in the CPCB report** (Hindon DO 0–0.66,
  BOD 5.0–13) come from an OCR-garbled table in the reply text; the
  point-level values used here (Titawi, Budhana) are the legible ones and
  the district range is flagged as ambiguous.

## Supporting studies (not used for station values)

- Gupta et al. (2021), Research Square preprint, DOI
  10.21203/rs.3.rs-1072472/v1: 19 sites H1–H19, 2015–2019 pre/post-monsoon.
  Values are graph-only except: lowest DO at H14 Chandheri; max BOD at H19
  Kinauni; ranges BOD 1.29–87.83 (pre-monsoon mean 31.06) and 0.49–34.84
  (post-monsoon mean 12.31); DO 0.00–8.42 (mean 3.28) and 2.69–8.75
  (mean 5.91); pH 6.28–8.17 pre / 6.66–7.43 post. Study covers 305 km
  (~75% of the river); catchment 7,082 km²; confluence near Tilwara village,
  GB Nagar. Note: the paper lists H8 Kutvi and H12 Savtoo at identical
  coordinates (29.4210858, 77.5123445) — a paper typo, noted, not used.
  Only the site coordinates are used here.
- ECJ seasonal study 2022–23 (Environ Conserv J 2026, Vol 27 Issue 1, DOI
  10.36953/ECJ.33783124): sites Budhana (SS-1), Baparsi (SS-2), Surana
  (SS-3); ranges only across sites (pH 6.79–7.89, DO 0.76–4.30,
  BOD 25.0–206.67, COD 82.0–456.67); site-3 (Surana) most contaminated.
  No per-site numbers published — supporting evidence only.
- CCME WQI study sites S1–S8 (Karehda to Tilwada) supplied published DMS
  coordinates used for HIN-15, HIN-20, HIN-23, HIN-25 (and S2/S3/S5/S7,
  not separately mapped).

## Methods

- Centreline: OSM relation "Hindon River", 24 main-stream ways, 5,363
  nodes → `work/hindon_centreline.json` (5,362 points, 324.2 km), built by
  `work/build_centreline.py`. Snapping is nearest-vertex (vertices ~60 m
  apart on average).
- Station numbering follows snapped chainage (origin → confluence), not
  the order in any source table.
- CPCB point values: max BOD / min DO across the two sampling rounds at
  that point. UPPCB values: annual averages of monthly samples, as
  published. The two are never mixed into one station's "latest" value.
- Validation in the build script: 25 CSV rows = 25 GeoJSON features; no
  JSON booleans; every row has `source` + `as_of`; chainage strictly
  increasing.
