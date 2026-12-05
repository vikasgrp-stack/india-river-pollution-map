# Chambal river — water quality notes

9 stations, upstream to downstream (Nagda to the Yamuna confluence near
Etawah). Three states: Madhya Pradesh (2), Rajasthan (6), Uttar Pradesh
(1). Built 27 Nov 2026 by `work/build_wq_chambal.py` (reproducible;
re-running it regenerates `water_quality.csv` + `water_quality.geojson`
exactly). Coordinates geocoded by `work/geocode_chambal.py` +
`work/geocode_chambal2.py` (results in `work/geocode_chambal_results.json`).

## The headline numbers

- **Worst station: Chambal at Nagda D/S (CHA-01) — max BOD 72.0 mg/l.**
  CPCB 2022, Annexure I (NWMP stn 1366): the maximum BOD observed at the
  station during 2019 & 2021. For scale, the NGT bathing standard is BOD
  ≤ 3 mg/l and the NGT STP-discharge norm is BOD ≤ 10 mg/l — the Nagda
  maximum is ~7× the discharge norm and 24× the bathing standard. The
  station sits ~100 m downstream of the Grasim industrial effluent nalla
  confluence at Juna Nagda (MPPCB point 36). No DO, pH or coliform value
  is published for this station in any source used.
- **Worst stretch: Nagda to Gandhisagar (Madhya Pradesh) — Priority I.**
  CPCB 2022, Table 17: max BOD 72.0 mg/l, Priority I. In 2018 the same
  stretch was listed as "Nagda to Rampura", BOD 12–80 mg/l, Priority I
  (Rajya Sabha Starred Q. 153, 01.08.2022, Annexure-I; same in Q. 76,
  25.07.2022). MPPCB's 2015-16 classification puts the whole Nagda reach
  (Birlagram u/s intake through 16 km d/s at Rajgarh) in IS:2296 Class E
  (see below). CPCB already rated the Nagda zone 'E' (severely polluted)
  in 1999.
- **Second-worst reach: Keshoraipatan D/S, Bundi (CHA-06) — BOD 5.56
  mg/l (Apr 2020), DO 2.59 mg/l (Apr 2021), the lowest DO in the dataset.**
  CPCB 2022 Annexure I (NWMP stn 10030) gives max BOD 5.7 there, which
  is the maximum behind Rajasthan's Chambal stretch: "Along
  Keshoraipatan and along Pali (Sawai Madhopur)", max BOD 5.7, Priority V
  (CPCB 2022, Table 26). In 2018 the Rajasthan stretch was
  "Sawaimadhopur to Kota", BOD 3.2–4.8, Priority V.
- **The sanctuary contrast is real but modest in BOD terms.** Downstream
  of Kota the river recovers: Rameshwar Ghat (CHA-07) BOD 1.85–2.70,
  Dholpur bridge (CHA-08) BOD 2.06–2.81, DO 4.64–5.87 — all within or
  near the bathing standard of 3 mg/l. The 2017 Dholpur sanctuary study
  (Rajghat & Tighra Ghat, Feb–Mar 2017) averaged BOD 7.65, DO 5.8, pH 7.9
  — higher BOD than the 2020/21 bridge readings, but a different year and
  a two-station average, so the two are not a trend (see below).
- **Dissolved oxygen is never nil in this dataset** (unlike the Hindon):
  the lowest DO is 2.59 mg/l at Keshoraipatan D/S (Apr 2021); the highest
  is 6.37 mg/l at Akelgarh, Kota U/S (Apr 2021).
- **Faecal coliform is published for one station only:** Etawah before
  the Yamuna confluence (CHA-09), 270,000 MPN/100 ml (2009 max) — ~108×
  the MoEFCC 2017 bathing limit of 2,500. Total coliform is recorded per
  station in the trace table below (the schema has no `tc_*` column).

## Are the years a comparable series? Mostly snapshots — read the table

| Source | Years | What it is |
|---|---|---|
| Water 2022, 14, 4040 (MDPI), Table 1 | Apr 2020, Apr 2021 | Single-day samples, 10 a.m., same day at all 7 Rajasthan stations, same protocol. Method-comparable, but one day per year. 7 stations (CHA-02…08). |
| CPCB PRS 2022, Annexure I | 2019 & 2021 window | NWMP station MAXIMUM BOD over the two years of monthly monitoring. A different statistic from the MDPI single-day values — never mixed into the same station's yearly cells. 3 stations used as `bod_latest` (CHA-01 only; the others are cross-checks in the notes). |
| CPCB, Status of Water Quality in India 2010 | 2009 | NWMP annual maxima for the year. 1 station (CHA-09). |
| Shroti et al. 2017, ChemTech Res. | Feb–Mar 2017 | Two-station average (Rajghat + Tighra Ghat, Dholpur). In NOTES only — the ghats could not be geocoded. |

Consequences, applied in the build:
- `bod_change_pct` is computed ONLY for the seven MDPI stations, where
  the two April values are method-comparable: (2021−2020)/2020. It is
  arithmetic on two single days, not a trend.
- `bod_trend` is **blank for every station**. Two single-day April
  snapshots do not establish a trend, and the CPCB maxima / 2009 maxima /
  2017 averages are different statistics from different years.
- CPCB Annexure I maxima are NOT put in `bod_2019`/`bod_2021` cells:
  a two-year maximum is not a yearly value. They appear in the affected
  rows' `source` strings and in the trace table below.
- `as_of` is the latest data in the row: "2021" (MDPI rows), "2022"
  (CPCB 2022 report year; data window 2019 & 2021), "2010" (Etawah;
  data 2009).

## Per-station source trace

Coordinates below are the published/geocoded point BEFORE snapping; the
CSV/GeoJSON carry the snapped river point. Centreline: OSM "Chambal
River" relation 8385364, main stem only, 5,954 points, 1,011.6 km
(`work/chambal_centreline.json`, sibling worker). Chainage is km from
the centreline start (Janapav/Mhow end). Total coliform (TC) and COD are
MDPI Table 1 values; the schema has no `tc_*`/`cod_*` columns, so they
live here.

| Code | Station | Source coords | Snap | Chainage | Values (mg/l unless noted) |
|---|---|---|---|---|---|
| CHA-01 | Nagda D/S (d/s Grasim nalla, Juna Nagda) | Nominatim Juna Nagda 23.4765116, 75.4111029 | 0.67 km | 173.3 | BOD max 72.0 (2019 & 2021 window), CPCB 2022 Anx. I stn 1366. No DO/pH/FC published. CPCB 2010 (2009 data) max BOD 22 at the same station. MPPCB 2015-16: Class E. |
| CHA-02 | Gandhi Sagar Dam (entering Rajasthan) | Wikipedia Gandhi Sagar Dam 24.70666667, 75.55333333 | 0.58 km | 361.3 | MDPI Case-1: BOD 1.24 (2020) / 1.51 (2021); DO 4.84 / 5.72; COD 28.80 / 16.20; TC 28 / 75 MPN/100 ml. CPCB 2022 Anx. I stn 30060 (Fish Farm, Gandhisagar) max BOD 6.0. |
| CHA-03 | Akelgarh, Kota U/S (PHED intake) | Published GPS 25.15122, 75.80984 (Kuldeep et al. 2022) | 0.16 km | 442.0 | MDPI Case-2: BOD 1.65 / 1.51; DO 5.36 / 6.37; COD 20.85 / 9.60; TC 7 / 20. CPCB 2010 (2009) max BOD 4.1 at Kota U/S intake. |
| CHA-04 | Keshoraipatan U/S, nr Shri Raj Rajeshwar Mahadev Temple (SRRT), Bundi | Published GPS 25.28666, 75.93032 (Kuldeep S-3 SRRT) | 0.18 km | 462.2 | MDPI Case-4: BOD 2.37 / 3.24; DO 4.64 / 3.35; COD 39.20 / 36.40; TC 75 / 210. CPCB 2022 Anx. I stn 10029 max BOD 3.3. |
| CHA-05 | Rangpur, Kota D/S (2 km from city) | Published GPS 25.26765, 75.95587 (Kuldeep S-2) | 0.07 km | 466.0 | MDPI Case-3: BOD 2.47 / 3.13; DO 3.91 / 3.78; COD 30.86 / 33.60; TC 120 / 210. CPCB 2022 Anx. I stn 1289 max BOD 3.3. CPCB 2010 (2009) max BOD 4.6 at Kota D/S. |
| CHA-06 | Keshoraipatan D/S, nr Ambedkar Nagar, Bundi | Published GPS 25.26073, 76.00514 (Kuldeep S-4) | 0.11 km | 475.4 | MDPI Case-5: BOD 5.56 / 4.32; DO 3.09 / 2.59; COD 70.89 / 41.20; TC 210 / 210. CPCB 2022 Anx. I stn 10030 max BOD 5.7 — the Rajasthan stretch maximum. |
| CHA-07 | Rameshwar Ghat, nr Sawai Madhopur | Nominatim Rameshwar 25.9088471, 76.7231834 | 0.69 km | 621.8 | MDPI Case-6: BOD 1.85 / 2.70; DO 4.32 / 4.10; COD 18.86 / 23.40; TC 75 / 120. CPCB 2022 Anx. I stn 1413 max BOD 3.1. |
| CHA-08 | Chambal Bridge, Dholpur–Morena Rd (NH-3) | Dholpur town centroid (Wikipedia) 26.69636722, 77.89029028 | 4.33 km | 797.7 | MDPI Case-7: BOD 2.06 / 2.81; DO 5.87 / 4.64; COD 13.94 / 29.88; TC 28 / 150. |
| CHA-09 | Etawah, before Yamuna confluence | Centreline end (Yamuna confluence) 26.492497, 79.2501569 | 0.00 km | 1011.6 | CPCB 2010 (2009): max BOD 8.6; FC 270,000; TC 3,100,000 MPN/100 ml. No DO/pH published in the source used. |

Notes on individual stations:
- **CHA-03/04/05/06 ordering:** the MDPI table lists Rangpur as Case-3
  and Keshoraipatan U/S (temple) as Case-4, but snapped chainage puts the
  temple point (462.2 km) UPSTREAM of Rangpur (466.0 km): below Kota
  Barrage the river loops north to ~25.29 N at the temple, then back
  south-east past Rangpur to Keshoraipatan (475.4 km). Station codes
  follow chainage (downstream order), not the MDPI case order. The
  temple point is identified with Kuldeep et al.'s S-3 "SRRT" (Shri Raj
  Rajeshwar Temple) and the Keshoraipatan D/S point with their S-4
  "Keshoraipatan" — both papers use the same four-point RSPCB Kota
  sampling network (Akelgarh, Rangpur, SRRT, Keshoraipatan); the mapping
  is stated here, not asserted as certain beyond the shared point names.
- **CHA-04 vs CHA-06 names:** MDPI calls them "Keshoraipatan upStream
  near Raj Rajeshwar Mahadev Temple" and "Keshoraipatan downStream near
  Ambedkar Nagar". Both are in Bundi district.
- **CHA-08 Dholpur bridge:** no bridge coordinates are published anywhere
  found. Plotted at the river point nearest the Dholpur town centroid
  (snap 4.33 km — the longest in the dataset, disclosed not hidden). The
  bridge is on the Dholpur–Morena road crossing at the town's east edge.
- **CHA-09 Etawah:** the only UP data point, and 17 years old (2009).
  The plotted point is the centreline end (the confluence itself); the
  CPCB station is the river just before the confluence. No NWMP Chambal
  station in UP appears in the CPCB 2022 report — Chambal is not among
  UP's 17 polluted rivers in 2022 (Table 30 lists no Chambal stretch).
- **CHA-02/CHA-03 state:** Gandhi Sagar Dam is in Neemuch district, MP
  (state: Madhya Pradesh); the MDPI case describes it as the river
  "entering Rajasthan" at the dam.

## Published stations NOT given their own row

- **Tal village near bridge, Ujjain (CPCB NWMP stn 3309, max BOD 5.8,
  2019 & 2021):** a real published station (CPCB 2022 Annexure I; MPPCB
  point 41, Class D), but it could not be placed — Nominatim returned no
  hit for "Tal village, Ujjain district", "Tal, Khachrod, Ujjain" or
  "Tal, Ujjain" (27 Nov 2026), and no published coordinates were found.
  Recorded here rather than plotted on a guessed point.
- **Rajghat & Tighra Ghat, Dholpur (Shroti et al. 2017):** two sanctuary
  stations sampled Feb–Mar 2017; the paper reports only two-station
  averages — pH 7.9, BOD 7.65, COD 17.07, DO 5.8 mg/l; hardness 162;
  chloride 39.02; fluoride 0.36; lead 0.03 mg/l (above the 0.01 drinking
  limit — the paper's only exceedance); free ammonia BDL (<0.01). No
  per-station values are published and neither ghat could be geocoded
  ("Rajghat, Dholpur", "Raj Ghat, Dholpur", "Tighra, Dholpur": no hits),
  so no row is built; the averages are recorded here.
- **Near Dholpur Road Bridge, Morena (MPPCB point 44, Class A):**
  class-only, no numbers; it is the MP end of the same Dholpur–Morena
  road bridge as CHA-08.
- **Kshipra confluence (Ujjain):** no Chambal monitoring station at the
  confluence was found in any source. The Kshipra itself is heavily
  polluted (CPCB 2022: Ramghat Ujjain max BOD 12.8; Siddhawat D/S 18.0),
  but that is the tributary's data, not the Chambal's.
- **Origin, Janapav/Jawnpawa (MPPCB point 30):** recorded "Dry" in
  2015-16 — no water, no values, no row.
- **SRRT as a fourth Kota point:** Kuldeep et al. list SRRT as a separate
  sampling point, but it is CHA-04 here (the MDPI Keshoraipatan U/S
  point), not an extra row.

## MPPCB 2015-16 classes (supporting evidence, no numbers)

MPPCB, "Water Quality of River water in Year 2015-16" (IS:2296-1982
classes; 16 Chambal points, Nos. 30–45): origin Janapav Dry;
Ghatabillod (Dhar) B; Tamalpur (Indore) A; Dhureri (Ujjain) B; Piploda
Dam (Ujjain) B; Birlagram u/s intake (Nagda) E; 100 m d/s Grasim nalla
(Juna Nagda) E; 1 km d/s Juna Nagda E; 3 km d/s (Geedgarh) E (class
illegible in the extraction — see below); 9 km d/s (Atalawada) E; 16 km
d/s (Rajgarh) E; Tal (Ujjain) D; Gandhisagar Dam (Neemuch) B; Jaini /
Parashuramghat (Sheopur) unclassified (*); Dholpur Road Bridge (Morena)
A; Phoop (Bhind) B. Caveat: in the extracted text the class letters for
the Nagda reach are displaced by a line, so the per-point assignment
within points 35–40 is: five of the six points are explicitly Class E
and the 3 km d/s Geedgarh point's class is not legible — the reach-level
statement (Nagda reach is Class E) is safe; the Geedgarh point is not
individually asserted. Classes alone give no BOD/DO numbers, so no rows
are built from them.

## What is genuinely unpublished / missing

- **No faecal coliform series.** One value only (Etawah 2009). No
  station has more than one FC value.
- **No faecal streptococci data anywhere found.** `fs_2024`/`fs_2025`
  and `fs_latest` are blank for all 9 stations.
- **No pH series.** One value only: Dholpur 2017 average pH 7.9 (in
  NOTES, not in a row). `ph_latest` is blank for all 9 stations.
- **No DO at Nagda D/S or Etawah** in any source used.
- **No continuous annual series.** The MDPI April snapshots are the only
  multi-year, multi-station table, and they are two single days.
- **No post-2021 NWMP maxima published.** CPCB's 2022 PRS report
  (Nov 2022, data 2019 & 2021) is the latest polluted-stretch assessment
  found; no 2023/2024/2025 update was located.
- **MPPCB "Biomonitoring of river Chambal 2019-21"** is listed on the
  MPPCB studies index but its PDF could not be retrieved (direct
  download returns nothing; the viewer page renders only the title).
  It may hold numeric Nagda-reach data — a re-try is the single most
  valuable follow-up for this file.
- **MPPCB "Action Plan for Rejuvenation: Chambal, Nagda"** is listed on
  the MPPCB action-plan index but the link target was not retrievable
  from the index page (27 Nov 2026).
- **No real-time or API stations.** No public live feed was found for
  any Chambal station. All values are published reports.
- **Total coliform and COD are not in the schema** (no `tc_*`/`cod_*`
  columns); both are recorded in the trace table above.

## Methods

- Centreline: OSM relation 8385364, main stem only, 5,954 points,
  1,011.6 km (`work/chambal_centreline.json`, sibling worker).
  Snapping is nearest-vertex.
- Station numbering follows snapped chainage (origin → confluence), not
  the order in any source table — hence CHA-04 (temple) sorts upstream
  of CHA-05 (Rangpur).
- MDPI values: single-day April samples, as published. CPCB values:
  NWMP station maxima over the stated window, as published. The two
  statistics are never mixed into one station's yearly cells.
- Validation in the build script: 9 CSV rows = 9 GeoJSON features; no
  JSON booleans; every row has `source` + `as_of`; chainage strictly
  increasing (173.3 → 1011.6 km).
