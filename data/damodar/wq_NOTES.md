# Damodar river — water quality notes

19 stations, upstream to downstream (Ramgarh to the Hooghly confluence
near Haldia). 17 on the Damodar main stem (DAM-01…17) plus 2 on the
Barakar tributary (DAM-18 Maithon Dam, DAM-19 Asansol), appended after
the main stem and named for their river. Two states: Jharkhand (7:
DAM-01…06, DAM-18) and West Bengal (12: DAM-07…17, DAM-19). Built
27 Nov 2026 by `work/build_wq_damodar.py` (reproducible; re-running it
regenerates `water_quality.csv` + `water_quality.geojson` exactly).
Coordinates geocoded by `work/geocode_wq_damodar.py` (results in
`work/geocode_wq_damodar_results.json`; Nominatim replies in
`work/nominatim_wq_damodar.json`).

## The headline numbers

- **Worst station: Damodar near Mujher Mana village, after the confluence
  of Tamla Nallah (DAM-15) — max BOD 5.8 mg/l (2010), 5.2 mg/l (2019 &
  2021 window).** For scale, the NGT bathing standard is BOD ≤ 3 mg/l —
  the 2010 maximum is ~1.9× the bathing standard. It is the worst
  station in both CPCB datasets used. Independent support: Islam et al.
  2026 (Sci Rep 16:6972, WBPCB data 2011–2023) found Mujher Mana the
  worst station for drinking-water suitability — 97.20% of its samples
  unfit (97.87% pre-monsoon, 97.91% monsoon, 95.83% post-monsoon) — and
  Hoque & Islam 2024 (Environ. Sci. Pollut. Res. 31:18465) found
  pollution highest downstream of the Durgapur barrage, i.e. in this
  reach.
- **Second-worst: Damodar at Haldia D/S (DAM-17) — max BOD 5.5 mg/l
  (2010), min DO 3.6 mg/l (2010), max faecal coliform 1,000,000
  MPN/100 ml (2010).** The lowest DO and by far the highest faecal
  coliform in the dataset (400× the MoEFCC 2017 bathing limit of
  2,500). Note the Haldia station's conductivity range is extreme
  (1,393–48,800 µmhos/cm, mean 11,750) — tidal/estuarine influence at
  the river mouth, not a freshwater reading; see the Haldia caveat below.
- **Worst stretch: Dishergarh to Burdwan (West Bengal) — Priority V.**
  CPCB 2022, Table 32: max BOD 5.2 mg/l (the Mujher Mana maximum),
  Priority V. In 2018 the same stretch was listed as "Dishergarh to
  Burdwan", BOD not stated separately in the Lok Sabha AU325 extract
  (see below). The Jharkhand stretch — "Along Telmucho, along
  Jarangdih, along Ramgarh" — is also Priority V, max BOD 3.5 mg/l
  (CPCB 2022, Table 14). In 2018 the Jharkhand stretch was "Phusro
  Road Bdg to Turio", max BOD 3.9, Priority V (Lok Sabha Unstarred
  Q. 325, Annexure-I, 2018; the 2022 report's Annexure XII lists the
  same Phusro–Turio stretch as "no change in water quality observed
  during 2018 & 2022", Priority V).
- **Dissolved oxygen is never nil in this dataset** (unlike the Hindon):
  the lowest DO is the 2010 minimum of 3.6 mg/l at Haldia D/S; the next
  lowest are 5.5 mg/l (Barakar at Asansol, 2010 min) and 5.7 mg/l
  (Dhenna, 2010 min). No DO value at all is published for the seven
  2022-only stations (DAM-01, 02, 11, 12, 13, 14) or for Asansol U/S.
- **Faecal coliform is published for 8 stations only (all 2010 maxima):**
  Haldia D/S 1,000,000; Dishergarh 90,000; Mujher Mana 50,000; Dhenna
  50,000; Barakar at Asansol 22,000; Narainpur 17,000; Burdwan intake
  13,000 MPN/100 ml. Every one exceeds the 2,500 bathing limit — the
  lowest (Burdwan intake, the town's drinking-water intake) is still
  5.2× the limit.
- **The upstream reach is comparatively clean.** Panchet Dam (DAM-06)
  has the lowest BOD in the dataset (max 1.4 mg/l, 2010) and the
  highest minimum DO (7.2 mg/l, 2010); Phusro (2.9), Jamadoba (2.9)
  and Sindri (2.5) sit at or just under the 3 mg/l bathing standard.
  The river degrades through the Asansol–Durgapur industrial belt and
  is worst at Mujher Mana, then recovers somewhat at Burdwan intake
  (max 4.9 in 2010, 4.2 in 2019 & 2021).

## Are the years a comparable series? Snapshots — read the table

| Source | Years | What it is |
|---|---|---|
| CPCB, Status of Water Quality in India 2010, Table 5.5 | 2010 | NWMP annual min/max/mean per station (temperature, DO, pH, conductivity, BOD, nitrate-N, FC, TC). 12 stations (10 Damodar + 2 Barakar). |
| CPCB PRS 2022, Annexure I | 2019 & 2021 window | NWMP station MAXIMUM BOD over the two years of monthly monitoring. A different statistic from the 2010 annual maximum — never mixed into the same station's yearly cells. 13 stations (12 Damodar + 1 Barakar). |
| Islam et al. 2026, Sci Rep 16:6972, Table 1 | 2011–2023 / 2014–2023 | WBPCB station list with published GPS coordinates and observation windows. No per-station BOD/DO/pH/FC values in the paper or its supplement (WQI statistics only). Used for coordinates + Asansol U/S. |
| CPCB, Status of Water Quality in India (2009 data) | 2009 | Narrative-chapter station values (BOD/FC/TC), statistic unstated (mean or max not said). In NOTES only — see below. |

Consequences, applied in the build:
- **Value convention:** BOD cells are annual MAXIMA, DO cells are annual
  MINIMA, pH cells are annual MEANS, FC cells are annual MAXIMA — the
  ecologically critical extreme for each parameter, taken from the 2010
  min/max/mean table. `bod_earliest`/`bod_latest` are the max BOD of the
  earliest/latest year with data; `do_latest` is the min DO, `ph_latest`
  the mean pH, `fc_latest` the max FC, each with its year.
- **Per-year columns are blank for every station.** The 2010 values
  predate the schema range (2014–2025), and the 2022 values are
  two-year-window (2019 & 2021) maxima, not yearly values — a window
  maximum cannot be split into `bod_2019`/`bod_2021` cells.
- `bod_change_pct` is blank for every station and `bod_trend` is blank
  for every station. The 2010 annual maxima and the 2019 & 2021 window
  maxima are not method-comparable (different windows; the two-year
  window is biased high). For the record, the raw comparison is:
  Dishergarh 3.5 → 4.0 (up); Dhenna 3.5 → 3.2; Narainpur 4.2 → 3.7;
  Mujher Mana 5.8 → 5.2; Burdwan 4.9 → 4.2; Barakar Asansol 4.9 → 3.1
  (down) — read as two snapshots, not a trend.
- `as_of` is the latest data in the row: "2010" (2010-only stations),
  "2022" (stations with a 2022 maximum; data window 2019 & 2021),
  "2023" (Asansol U/S — last year of WBPCB observation per Sci Rep
  Table 1; no values published).
- CPCB 2022 Annexure I does NOT list NWMP stations 2382 (Phusro),
  2383 (Jamadoba), 2384 (Sindri), 2391 (Panchet), 1335 (Haldia) or
  2392 (Maithon): they do not appear in the 2019 & 2021 maxima table.
  That is recorded as "not in the table", not as "compliant" — the
  report does not say why they are absent.

## Per-station source trace

Coordinates below are the published/geocoded point BEFORE snapping; the
CSV/GeoJSON carry the snapped river point. Centreline: OSM "Damodar
River" relation 12559153, main stem only, 1,963 points, 560.9 km
(`work/damodar_centreline.json`, sibling worker). Chainage is km from
the centreline start (Chulhapani end). Conductivity (Cond), nitrate-N
(NO3) and total coliform (TC) are 2010 Table 5.5 values; the schema has
no columns for them, so they live here. FC/TC in MPN/100 ml.

| Code | Station | Source coords | Snap | Chainage | Values (mg/l unless noted) |
|---|---|---|---|---|---|
| DAM-01 | Ramgarh Road Bridge | Nominatim Ramgarh town 23.6934790, 85.5215989 | 5.19 km | 131.2 | BOD max 3.5 (2019 & 2021 window), CPCB 2022 Anx. I stn 2380. No DO/pH/FC published. |
| DAM-02 | Bokaro–Damodar confluence near Zarangdih Bridge | Nominatim Jarangdih 23.7691901, 85.9060741 | 0.86 km | 187.9 | BOD max 3.4 (2019 & 2021 window), CPCB 2022 Anx. I stn 3556. No DO/pH/FC published. |
| DAM-03 | Phusro Road Bridge | Nominatim Phusro 23.7601823, 85.9755003 | 1.08 km | 196.6 | 2010: BOD 2.2/2.9/2.6 (min/max/mean); DO 7.0/7.4/7.2; pH 7.5/7.5/7.5. No FC/TC/Cond/NO3 in the source as extracted. |
| DAM-04 | Jamadoba U/S | Nominatim Jamadoba 23.7068396, 86.4027715 | 2.69 km | 246.0 | 2010: BOD 2.3/2.9/2.6; DO 6.7/7.6/7.2; pH 7.2/7.6/7.5. No FC/TC/Cond/NO3 in the source as extracted. |
| DAM-05 | Sindri D/S | Nominatim Sindri 23.6751544, 86.4896289 | 3.95 km | 261.1 | 2010: BOD 2.0/2.5/2.2; DO 6.5/7.6/7.2; pH 7.4/7.5/7.5. No FC/TC/Cond/NO3 in the source as extracted. |
| DAM-06 | Panchet Dam | Nominatim Panchet Dam 23.6810104, 86.7472888 | 0.07 km | 289.5 | 2010: BOD 0.7/1.4/1.1; DO 7.2/7.8/7.6; pH 7.0/7.5/7.3. No FC/TC/Cond/NO3 in the source as extracted. |
| DAM-07 | Dishergarh village | Sci Rep GPS 23.6845389, 86.8227111 | 0.04 km | 298.0 | 2010: BOD 0.9/3.5/2.0; DO 6.8/9.6/8.0; pH 7.36/8.63/7.9; Cond 126/252/198; NO3 0.02/0.39/0.17; FC 400/90000/13158; TC 1100/160000/25467. 2022 window max BOD 4.0 (stn 1331). |
| DAM-08 | D/S of IISCO after 3rd outfall, Dhenna village | Sci Rep GPS 23.6468833, 86.8957417 | 0.33 km | 307.1 | 2010: BOD 1.1/3.5/1.9; DO 5.7/10.2/8.3; pH 7.57/8.76/8.1; Cond 155/257/209; NO3 0.02/0.38/0.17; FC 400/50000/4783; TC 900/90000/10208. 2022 window max BOD 3.2 (stn 1332). |
| DAM-09 | Asansol U/S | Sci Rep GPS 23.6266722, 86.9643806 | 0.18 km | 315.5 | No BOD/DO/pH/FC published in any source used. WBPCB station observed 2014–2023 (Sci Rep Table 1). |
| DAM-10 | Narainpur after confl. of Nunia Nallah | Sci Rep GPS 23.5923944, 87.0941028 | 0.29 km | 330.2 | 2010: BOD 1.3/4.2/2.7; DO 6.6/10.5/8.5; pH 7.45/8.5/8.0; Cond 166/315/235; NO3 0.01/0.43/0.16; FC 200/17000/3258; TC 800/50000/15617. 2022 window max BOD 3.7 (stn 1333). |
| DAM-11 | Raniganj D/S | Sci Rep GPS 23.5743861, 87.1238306 | 0.50 km | 333.4 | BOD max 3.8 (2019 & 2021 window), CPCB 2022 Anx. I stn 10111. No DO/pH/FC published. |
| DAM-12 | Andal U/S | Sci Rep GPS 23.5651306, 87.1648056 | 0.09 km | 338.2 | BOD max 3.7 (2019 & 2021 window), CPCB 2022 Anx. I stn 10107. No DO/pH/FC published. |
| DAM-13 | Andal D/S | Sci Rep GPS 23.5521528, 87.2150889 | 0.45 km | 343.3 | BOD max 3.6 (2019 & 2021 window), CPCB 2022 Anx. I stn 10108. No DO/pH/FC published. |
| DAM-14 | Durgapur U/S | Sci Rep GPS 23.4780833, 87.3018500 | 0.15 km | 356.3 | BOD max 3.8 (2019 & 2021 window), CPCB 2022 Anx. I stn 10110. No DO/pH/FC published. |
| DAM-15 | Mujher Mana village after confl. of Tamla Nallah | Sci Rep GPS 23.4700389, 87.3182611 | 0.82 km | 358.0 | 2010: BOD 1.8/5.8/4.1; DO 5.8/8.6/7.2; pH 7.12/8.92/8.0; Cond 231/460/326; NO3 0.02/1.25/0.60; FC 1400/50000/10758; TC 11000/160000/77500. 2022 window max BOD 5.2 (stn 1334). Worst station. |
| DAM-16 | Water intake point for Burdwan town | Sci Rep GPS 23.2266389, 87.8178361 | 0.62 km | 424.3 | 2010: BOD 0.8/4.9/3.0; DO 6.6/10.8/8.7; pH 7.6/8.8/8.1; Cond 172/267/211; NO3 0.08/0.63/0.26; FC 700/13000/4125; TC 2700/17000/7425. 2022 window max BOD 4.2 (stn 2527). |
| DAM-17 | Haldia D/S (2 km from Haldia town) | Centreline end 22.35538, 88.0942857 | — (see note) | 560.9 | 2010: BOD 1.0/5.5/2.5; DO 3.6/7.9/6.1; pH 6.05/8.15/7.4; Cond 1393/48800/11750; NO3 0.15/0.99/0.43; FC 85000/1000000/315833; TC 150000/4500000/1070833. Lowest DO, highest FC in the dataset. |
| DAM-18 | Barakar at Maithon Dam (tributary) | Nominatim Maithon Power Plant 23.8209655, 86.7586782 | unsnapped | — | 2010: BOD 1.0/1.8/1.5; DO 7.0/7.8/7.4; pH 7.4/7.6/7.5. No FC/TC/Cond/NO3 in the source as extracted. |
| DAM-19 | Barakar at Asansol (tributary) | Sci Rep GPS 23.7429222, 86.8090222 | 0.29 km (Barakar way) | — | 2010: BOD 2.5/4.9/3.8; DO 5.5/9.5/8.0; pH 7.81/8.25/8.1; Cond 160/193/171; NO3 0.08/0.58/0.38; FC 1700/22000/10675; TC 90000/160000/107500. 2022 window max BOD 3.1 (stn 1336). |

Notes on individual stations:
- **DAM-01 Ramgarh (snap 5.19 km):** the longest snap on the main stem.
  The town centroid is the proxy — the Ramgarh Road Bridge itself has no
  published coordinates. The sibling towns geocode independently measured
  the same 5.19 km town-to-river distance.
- **DAM-02 vs DAM-03 ordering:** the Bokaro–Damodar confluence at
  Zarangdih (chainage 187.9 km) sorts UPSTREAM of Phusro Road Bridge
  (196.6 km), although Phusro town (85.98 E) lies east of Jarangdih
  (85.91 E) — the river meanders south past the confluence before
  reaching Phusro. Station codes follow chainage, not longitude.
- **DAM-11 vs DAM-12 ordering:** Raniganj D/S (333.4 km) sorts upstream
  of Andal U/S (338.2 km) on chainage, matching the river's course.
- **DAM-09 Asansol U/S:** a real WBPCB station (observed 2014–2023 per
  Sci Rep Table 1, published GPS given) with no published values in any
  source used. It is kept as a value-less row so the monitoring network
  is complete; the row's `source` says so explicitly. It does not appear
  in CPCB 2022 Annexure I.
- **DAM-17 Haldia D/S:** the plotted point is the OSM centreline end
  (the Hooghly confluence, 22.35538 N, 88.0942857 E), NOT the literal
  sampling point. The Haldia town geocode snaps 35.71 km from the river,
  and the station as named ("2 km away from Haldia town") sits well
  downstream of the mapped mouth along the Hooghly. The OSM centreline
  is 560.9 km against a published river length of 592 km, so the mapped
  mouth may itself be ~31 km short of the true mouth — the gap is
  flagged here, not resolved. Do not move this point without a better
  source for the sampling location.
- **DAM-18 Maithon Dam:** plotted at the Maithon Power Plant geocode
  (at the dam site), NOT snapped to any centreline — no Barakar
  centreline was built (no Barakar relation found; Nominatim returns
  only ways). The Barakar segment used for DAM-19 (OSM way 499134847)
  starts ~4 km downstream of the dam, so snapping Maithon to it would
  have been misleading.
- **DAM-18 state:** Maithon Dam is in Dhanbad district, Jharkhand.
- **DAM-07/08/10/15/16/19 — 2010 extraction caveat:** for the five
  Jharkhand/Maithon rows (2382, 2383, 2384, 2391, 2392) the rendered
  Table 5.5 shows only Temperature / DO / pH / BOD triples — the
  conductivity, nitrate-N, FC and TC columns are blank in the source as
  extracted (raw/cpcb_status_wq_india_2010_table5-5.txt). The WB rows
  show all eight triples, so the gap is in the source rendering for
  those stations, not in this file's reading of it.

## Published stations NOT given their own row

- **Damodar near Telmucho Bridge (CPCB NWMP stn 3553, max BOD 3.5,
  2019 & 2021 window):** a real published station (CPCB 2022 Annexure I;
  part of the Jharkhand Priority V stretch), but it could not be placed
  — Nominatim returned no hit for "Telmucho", "Telmuchu", "Telmucho,
  Bokaro, Jharkhand" or "Telmucho village, Bokaro" (27 Nov 2026), and
  no published coordinates were found. Recorded here rather than plotted
  on a guessed point (same rule as Chambal's Tal village).
- **Bokaro at Jarangdih Bridge (NWMP stn 2381, max BOD 3.9, 2019 &
  2021 window; CPCB 2022 Table 14: "Bokaro along Jarangdih", Priority
  V):** a Bokaro tributary station, not a Damodar station. Recorded
  here for the stretch record; it belongs in a future Bokaro file, not
  this one. (The 2009-edition narrative gives Bokaro at Jarangdih BOD
  4.0 — statistic unstated, see below.)

## 2009-edition values (NOT in the CSV — statistic unstated)

CPCB, 'Status of Water Quality in India' (Annexure-I carries WATER
QUALITY DATA-2009), narrative chapter, p. 92 — see
raw/cpcb_status_wq_india_2009_values.txt. The page lists station BOD
values without saying whether each is a mean or a maximum, so none of
them is used in the CSV: Mujher Mana 5.3, Dhenna 5.2, Haldia 4.9,
Narainpur 4.8, Dishergarh 3.6, Burdwan 3.4 mg/l; FC: Haldia 700,000,
Dishergarh 90,000, Mujher Mana 90,000, Narainpur 50,000, Barakar at
Asansol 90,000, Dhenna 35,000 MPN/100 ml; TC: Haldia 850,000,
Dishergarh 160,000, Dhenna 160,000, Mujher Mana 160,000, Barakar at
Asansol 160,000, Narainpur 90,000 MPN/100 ml. (For scale, the 2010
maxima at the same stations were Mujher Mana 5.8, Dhenna 3.5, Haldia
5.5, Narainpur 4.2, Dishergarh 3.5, Burdwan 4.9 mg/l.)

## Other published context (NOT in the CSV)

- **River-level BOD maxima:** CPCB NWMP comparative assessment — Damodar
  max BOD 5.8 mg/l in 2010, 7.8 mg/l in 2011 ("increasing"). The 2011
  station behind the 7.8 figure is not named in the source found, so no
  2011 value is assigned to any station.
- **Hoque & Islam 2024** (Environ. Sci. Pollut. Res. 31:18465-18484):
  44.66% of samples heavy organic pollution (OPI); almost all samples
  severe eutrophication; faecal coliform / bathing index unsuitable for
  bathing; pollution highest downstream of the Durgapur barrage. No
  per-station BOD/DO/FC table is openly accessible (Springer paywall).
- **Chakraborty et al. 2021, via Earth5R summary:** pre-lockdown BOD
  averaged 8 mg/l at Dhanbad, COD 60 mg/l, faecal coliform 520 MPN/100 ml
  — a secondary summary, not used; the underlying paper was not retrieved.
- **Selvi et al. 2012** (Indian J. Environ. Prot. 32:58-65): coal-washery
  ghats in Dhanbad district (Bowrah, Maura, Birsa Bridge, Sudamdih,
  Bhojudih) — pH 6.2–6.6, DO 6.5–11.1, BOD 0.5–8.2 mg/l. Ghat-level
  sampling points, not NWMP stations; recorded here, no rows built.

## What is genuinely unpublished / missing

- **No per-year series 2014–2025.** All per-year columns are blank. The
  only multi-year data are the 2010 annual statistics and the 2019 &
  2021 window maxima.
- **No DO/pH/FC for the 2022 window.** CPCB 2022 Annexure I publishes
  BOD maxima only; the seven 2022-only stations have no DO, pH or FC
  in any source used.
- **No faecal streptococci data anywhere found.** `fs_2024`/`fs_2025`
  and `fs_latest` are blank for all 19 stations.
- **No pH series.** pH exists only as 2010 means (12 stations).
- **No post-2021 NWMP maxima published.** CPCB's 2022 PRS report
  (Nov 2022, data 2019 & 2021) is the latest polluted-stretch assessment
  found; no 2023/2024/2025 update was located.
- **No continuous annual series.** The 2010 table is the only
  multi-parameter, multi-station table, and it is one year.
- **No real-time or API stations.** No public live feed was found for
  any Damodar station. All values are published reports.
- **Conductivity, nitrate-N and total coliform are not in the schema**
  (no `cond_*`/`no3_*`/`tc_*` columns); all three are recorded in the
  trace table above.
- **Telmucho Bridge unplaceable** (see above); **Haldia D/S plotted at
  the river mouth, not the sampling point** (see above).

## Methods

- Centreline: OSM relation 12559153, main stem only, 1,963 points,
  560.9 km (`work/damodar_centreline.json`, sibling worker). Snapping
  is nearest-vertex. Barakar: OSM way 499134847 only (22 points).
- Station numbering follows snapped chainage (origin → confluence),
  not the order in any source table — hence DAM-02 (Zarangdih)
  sorts upstream of DAM-03 (Phusro), and DAM-11 (Raniganj D/S)
  upstream of DAM-12 (Andal U/S).
- CPCB 2010 values: NWMP annual min/max/mean, as published. CPCB 2022
  values: NWMP station maxima over the 2019 & 2021 window, as
  published. The two statistics are never mixed into one station's
  yearly cells (and there are no yearly cells at all in this file).
- Validation in the build script: 19 CSV rows = 19 GeoJSON features; no
  JSON booleans; every row has `source` + `as_of`; chainage strictly
  increasing on the main stem (131.2 → 560.9 km); `bod_trend` blank
  for every station.
