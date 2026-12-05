# Krishna river — water quality notes

Main stem only, Maharashtra → Karnataka → Telangana → Andhra Pradesh
(Wai/Dhom Dam → Hamsaladeevi, Bay of Bengal). 35 stations, KRI-01…
KRI-35, in river order (upstream → downstream) by chainage snapped to
the OSM Krishna centreline. 34 are CPCB NWMP 2024 stations; the 35th
(KRI-24, Nagarjuna Sagar Dam Spillway, NWMP 4259) has no NWMP 2024 row
and comes from TGPCB monthly tables only.

**The deciding metric for this river is faecal coliform, not BOD.**
On BOD the main stem looks mild (CPCB Priority V, BOD mostly
1.5–4.3 mg/l). On faecal coliform it does not: five consecutive
Karnataka stations sit at an FC median of 920 MPN/100 ml, and the
March 2023 snapshot reached 1,840 at two of them.

## The headline numbers

- **Worst station by BOD, 2024 annual mean:** KRI-04, Krishna-Venna
  Sangam, Mahuli (NWMP 2188) — **4.3 mg/l** (n=12, range 1–8).
  Next: 3.6 at Wai Ganpati Ghat (2190), Mattepally (4663) and
  Pulichintala (5110). Worst 2025 annual mean: KRI-25, Wadapally
  before Musi confluence (5108) — **3.99 mg/l** (TGPCB mean of 12
  monthly readings).
- **Worst station by BOD, single maximum:** Asangi village (2763) —
  **17 mg/l** max observed 2022–2023 (CPCB PRS 2025 annexure). In
  2024 the same station's BOD max was only 3.0 mg/l; see the PRS
  section below — the 17 is unexplained and is NOT a yearly value.
  The 2019 & 2021 maximum was 11.0 mg/l at Dhom Dam (1194, PRS 2022
  Annexure I).
- **Worst station by faecal coliform, 2024 median:** five Karnataka
  stations tied at **920 MPN/100 ml** — Ankali Bridge (1889), U/S
  Ugarkhurd Barrage (1182), Almatti Dam (5597), D/S Alamatti Dam
  (2781), D/S Narayanpura Dam (1181). 920 is the top of the reported
  range at all five and is very likely an MPN reporting cap, not five
  identical true medians — treat as "≥920", not as a precise value.
  Highest non-capped median: Asangi (2763), 540. Highest FC in any
  snapshot: **1,840** at D/S Alamatti Dam and D/S Narayanpura Dam,
  March 2023 (KSPCB).
- **Worst station by dissolved oxygen, 2024 annual minimum:** KRI-15,
  D/S Narayanpura Dam (1181) — **4.2 mg/l**. Next: Miraj/Maighat
  (37), 4.7; Walwa (1906), 4.8.
- **Vijayawada itself:** KRI-34 (NWMP 25) FC median **14** MPN/100 ml
  in 2024 (n=12, range 9–21), and **15** in the January 2025 APPCB
  reading. The town's water is, on these readings, near the bathing
  standard — which is precisely why the Suryapet headline (below)
  must not be quoted as a Vijayawada number.
- **Stations with FC values:** 34 of 35. The one without is KRI-24
  (Nagarjuna Sagar Dam Spillway): TGPCB reports Total Coliform only.
- **Stations with FS values:** 29 of 35. No FS published for Tintini
  Bridge (1028), Deodurga (30056), D/S Devasagar Bridge (1170),
  Sangameswaram (1175) and D/S Srisailam (3083) — the NWMP
  bectological table carries FC+TC only for those five — nor for
  Nagarjuna Sagar (4259).
- **Worst stretch, derived from the stations in this file:** by FC,
  the Karnataka reach **Ankali Bridge → D/S Narayanpura Dam**
  (KRI-10…KRI-15), five stations at FC median 920 (the cap) with
  Mar-2023 FC up to 1,840. By BOD mean, the Mahuli reach around
  Krishna-Venna Sangam (4.3) and the Wadapally–Mattepally reach
  (2025 means 3.8–4.0). The CPCB PRS 2025 stretches, which rest on
  station maxima rather than means, are: Karnataka, Ankali Bridge to
  D/S Devasagar Bridge, Priority III (max BOD 17 at Asangi);
  Maharashtra, Ganpati Ghat (Satara) to Kurundwad, Priority IV
  (max BOD 8.4 at Krishna-Venna Sangam); Telangana, Gadwal Bridge to
  Wadapally, Priority III (max BOD 16 at Wadapally after the Musi
  confluence). Andhra Pradesh has no Krishna PRS in the 2025
  assessment — its 2018 stretch (Amravathi to Hamsala Deevi) was
  delisted (PRS 2025 Annexure IX).

## Suryapet FC 160,000 — verification outcome: NOT RETRIEVED

The task brief asked to verify, against the primary source, the
reported CWC August 2026 bulletin figure of faecal coliform
**160,000 MPN/100 ml at Suryapet — 320× the 500 benchmark — up
~1,600% from ~9,600 in 2025**, with 92,000 at Bhadrachalam/Mancherial.
**The CWC monthly water-quality bulletin itself could not be
retrieved.** Web search surfaces only secondary reporting:

- Trity Enviro, 26 Oct 2026: FC 160,000 at "the Krishna at
  Suryapet" and Godavari at Mulugu and Nizamabad; 92,000 at
  Bhadrachalam and Mancherial; ~9,200 in June; a rise of ~1,639%
  June→August; benchmark 500 (160,000/500 = 320×; 92,000/500 =
  184×); Musi at Valigonda DO 1.28, BOD 10.94 (Aug 2026).
- Times of India Hyderabad (reel, 25 Oct 2026) and News Anek
  infographic (27 Oct 2026) carry identical figures.

Because the bulletin itself was not found, **the 160,000 figure is
NOT in the CSV** — the schema has no 2026 columns in any case, and
the figure is recorded here as unverified only. Two discrepancies
to flag for any future check:

- The brief says "up ~1,600% from ~9,600 in 2025"; Trity says
  ~9,200 **in June (2026)**. The baseline year/value differs.
- Bharat Horizon (earlier, ~June 2026) reported the 9,200 figure as
  **TOTAL coliform** in Nalgonda/Suryapet districts (and 16,000 TC
  at Wyra/Madhira, Khammam). So 9,200 appears as TC in one report
  and FC in another — the FC/TC attribution of the baseline is
  ambiguous.

Context from this dataset, for scale: the NWMP station in Suryapet
district is KRI-29, Mattepally (NWMP 4663, "500 m before bathing
ghat, Suryapet district") — FC median **6** MPN/100 ml in 2024
(n=12, range 6–8), and TGPCB Total Coliform 37–43 through 2025.
The nearest NWMP station to Suryapet town otherwise is KRI-30,
Pulichintala (FC median 5). A CWC bulletin station at Suryapet, if
the 160,000 reading is real, is a different monitoring point from
the NWMP stations in this file — it cannot be attached to Mattepally
or any other row here. **The temples-backlog caution stands: do not
quote a Suryapet number for Vijayawada, and do not quote 160,000
until the CWC bulletin itself is in hand.**

## Are the years a comparable series? No — snapshots, not a series

- **2023:** KSPCB single-month snapshot (March 2023), 6 Karnataka
  stations only — one grab sample per station, not an annual value.
- **2024:** CPCB NWMP annual statistics (BOD mean, FC/FS median, DO
  minimum, pH min–max), 34 stations.
- **2025:** TGPCB mean of 12 monthly readings (9 Telangana
  stations) and APPCB January single-month reading (8 Andhra
  stations). Different programmes, different sampling, different
  statistics.

So `bod_trend` is blank for every station and `bod_change_pct` is
blank. A 2023→2024 or 2024→2025 difference at one station is a
difference between unlike measurements, not a trend. `bod_earliest`
is simply the earliest yearly BOD cell present (2023 where KSPCB
exists, else 2024 — or 2025 for KRI-24); `bod_latest` is the latest
yearly BOD cell present.

## Sources used

| Source | What it gives | Used for |
|---|---|---|
| CPCB NWMP 2024, "Water Quality Data of River for PhysicoChemical Parameters" (96 pp), cpcb.gov.in | Per-station annual DO min/max, pH min/max, BOD n/min/max/mean, conductivity, TDS, etc. | bod_2024 (mean), do_2024 (min), pH range, 34 stations |
| CPCB NWMP 2024, "Water Quality Data of River for … Bectological Parameters" (70 pp) | Per-station FC/TC/FS n/min/max/median | fc_2024, fs_2024 (medians), 34 stations |
| TGPCB, Monthly Progress Report Feb 2026 (NGT OA 673/2018), Annexure-VIII, Stretch 2 (Gadwal bridge to Wadapally) | Monthly tables Jan 2025–Feb 2026 (DO, pH, conductivity, BOD, Total Coliform, free ammonia, boron, SAR) | bod/do/ph_2025 (mean of 12 monthly), 9 Telangana stations + 4259 |
| APPCB, Monthly Progress Report for January 2025 (NGT OA 673/2018) | Jan-2025 single-month pH/DO/BOD/TC/FC/TDS, 8 AP stations | bod/do/ph/fc_2025, 8 AP stations |
| KSPCB, "Water Quality of Polluted River Stretches during the year 2022-23" (Mar 2023) | Mar-2023 DO/BOD/FC/TC, 6 Karnataka stations | bod/do/fc_2023, 6 stations |
| CPCB, "Polluted River Stretches for Restoration of Water Quality – 2022" (Nov 2022), Annexure I | NWMP station MAXIMUM BOD, 2019 & 2021 window | NOTES + source strings only (12 stations) |
| CPCB, "Polluted River Stretches for Restoration of Water Quality – 2025" (Sep 2025) | Station MAXIMUM BOD, 2022 & 2023 window; current stretches/priorities | NOTES + source strings only; worst-stretch context |
| NIT Warangal / cKrishna basin profile (Apr 2026, 114 pp) | Basin WQI tables, qualitative findings | NOT mined for station numbers (see Gaps) |
| Wikipedia / Wikidata, "Nagarjuna Sagar Dam" | Published dam coordinates 16.57556, 79.31167 | KRI-24 coordinate only |

## What each 2024 cell means

- `bod_2024` = CPCB NWMP 2024 BOD **annual mean** (n and min–max in
  the trace table below).
- `fc_2024` = FC **median**; `fs_2024` = FS **median**.
- `do_2024` = DO **annual minimum** — the worst month. Only min/max
  are published, so there is no DO mean to record; the minimum is
  the honest single number, and the range is in the trace table and
  the row's source string. Do not read `do_2024` as a typical value.
- `ph_2024` is **blank** for every station: only a min–max range is
  published, and a range is not a yearly value. The range is in the
  trace table.
- `bod_latest` / `do_latest` / `ph_latest` / `fc_latest` /
  `fs_latest` are the values of the **latest year present for that
  parameter** (2025 where a 2025 value exists, else 2024 — or 2023
  for nothing, since every station has a 2024 or 2025 value).
  `as_of` is the latest year with any data for the station (2024
  for the 18 Karnataka/Maharashtra stations, 2025 for the 17
  Telangana/Andhra stations).

## The 2025 TGPCB means — how they were computed

The TG MPR Annexure-VIII tables have no machine-readable text
headers; the column order comes from the Annexure-VIII header on
p. 57: Month | DO (mg/l) | pH | Conductivity (mS/cm) | BOD (mg/l) |
Total Coliform (MPN/100 ml) | Free Ammonia | Boron | SAR.
`work/build_wq_krishna.py` parses pp. 74–81 with `pdftohtml -xml`,
reconstructs each station's 14 monthly rows (Jan 2025–Feb 2026),
and averages Jan–Dec 2025 (n=12 every station, every parameter),
rounded half-up in Decimal (float rounding would turn the Gadwal
DO mean 6.025 into 6.02; the correct value is 6.03). Two hand
computations were corrected by the parser and are recorded here:

- **Pulichintala (5110) BOD 2025 is 3.56, not 3.64.** Monthly BOD
  3.2, 3.5, 3.7, 3.6, 3.7, 3.5, 3.4, 3.8, 3.4, 3.6, 3.8, 3.5 —
  sum 42.7, mean 3.558. The 3.64 first written down by hand does
  not match any reading of the table.
- **Gadwal Bridge (39) DO 2025 is 6.03**, not 6.02 (see rounding
  note above).

**August 2025 Total Coliform anomaly.** At seven of the ten
stations in the TG Krishna section, the printed August 2025 Total
Coliform is a small decimal — 4259: 3.6; 4252 (reservoir): 6.0;
1465: 6.8; 4663: 6.1; 5108: 4.5; 5109: 5.5; 5110: 4.5 — against
22–49 in every other month at those stations. It reads like a
decimal slip (3.6 for 36, 6.8 for 68), but that is a guess, so the
values are recorded here exactly as printed and August TC is
excluded from any averaging. It does **not** affect 1784 (Aug TC
70), Gadwal (49) or Alampur (32), nor the reservoir 4250 (32) or
the Munneru station 4251 (22). TC is not a CSV parameter in any
case (TGPCB reports TC only — no FC/FS for 2025 — which is why
`fc_2025`/`fs_2025` are blank for all nine TG stations).

Other TG table quirks, all handled by the parser: April is spelled
"Apl"; May's DO value is printed inside the month cell
("May  6.0"); a few DO/BOD values are printed as integers ("1",
"7"); pH sits up to 11 px above its row and a few px left/right of
its column (right-aligned columns); free ammonia is "NA" or "BDL"
and boron is 0.5 throughout — neither is used.

## The APPCB January 2025 readings — single-month caveat

The AP MPR's own intro says the values are "for the year, 2025",
but the report is the **January 2025** Monthly Progress Report and
only the Jan column is populated for every parameter. They are
treated here as January 2025 single-month readings, and the row
source strings say so. All eight fall inside the NWMP 2024 ranges
for their stations — a useful cross-check. Hamsaladeevi TDS
10,890 mg/l (vs 312–558 elsewhere) is as printed, with the MPR's
own remark: "High TDS values at Hamsaladeevi could be attributed
to the intrusion of backwaters of Bay of Bengal." Hamsaladeevi is
the tidal mouth station (conductivity 14,800–32,100 in NWMP 2024).

## Per-station source trace

BOD 2024 = annual mean; DO 2024 = annual minimum (range in
brackets); FC/FS 2024 = median. Chainage is km from the centreline
start (Mahabaleshwar); snap = distance from the published
coordinate to the centreline.

| KRI | NWMP | Station | State | Chain (km) | Snap (m) | BOD 2024 (n, min–max) | DO 2024 min–max | pH 2024 | FC 2024 (n, min–max) | FS 2024 (n) | Other years |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 | 1194 | Wai/Dhom Dam | MH | 20.8 | 1069 | 2.2 (12, 1–4.3) | 5.9–6.9 | 7.7–8.8 | 11 (11, 2–20) | 3 (4) | PRS22 max 11.0 |
| 02 | 2190 | Wai, Ganpati Ghat | MH | 32.8 | 163 | 3.6 (12, 1–6.1) | 4.9–6.5 | 7.7–8.2 | 44 (12, 11–120) | 6 (10) | PRS22 7.6; PRS25 7.5 |
| 03 | 2187 | Kshetra Mahuli | MH | 76.0 | 17 | 3.1 (12, 1–5.5) | 5.3–7.2 | 8.1–8.6 | 40 (12, 17–170) | 5 (10) | PRS22 8.0; PRS25 7.0 |
| 04 | 2188 | Krishna-Venna Sangam, Mahuli | MH | 77.1 | 8 | 4.3 (12, 1–8) | 4.9–7.0 | 7.9–8.4 | 33 (12, 11–140) | 4 (10) | PRS22 7.5; PRS25 8.4 |
| 05 | 36 | Karad, Old Bridge | MH | 157.0 | 24 | 3.1 (12, 1–6.1) | 5.5–12 | 7.6–8.6 | 48 (12, 7–210) | 4 (10) | PRS22 7.0; PRS25 8.0 |
| 06 | 1906 | Walwa, D/S Islampur | MH | 224.3 | 102 | 2.9 (12, 2.8–3.2) | 4.8–7.6 | 7.6–8.7 | 6 (12, 6–9) | 2 (12) | — |
| 07 | 37 | Miraj/Maighat, Sangli | MH | 262.9 | 81 | 3.0 (12, 2.8–3.6) | 4.7–7.8 | 7.7–8.6 | 6 (12, 4–17) | 2 (11) | PRS25 4.0 |
| 08 | 1310 | Kurundwad, Ghorpade Ghat | MH | 306.1 | 91 | 3.1 (12, 2.6–3.8) | 5.6–7.5 | 7.2–8.8 | 6 (12, 6–9) | 2 (12) | PRS22 3.2; PRS25 5.8 |
| 09 | 1153 | Rajapur Weir, Shirol | MH | 316.0 | 13 | 3.0 (12, 2.6–3.4) | 5.5–7.6 | 7.6–8.6 | 6 (12, 4–9) | 2 (12) | — |
| 10 | 1889 | Ankali Bridge | KA | 334.6 | 92 | 2.4 (12, 1–6.6) | 5.5–9.5 | 7.06–8.61 | 920 (12, 540–920) | 485 (12) | 2023: BOD 3.9, DO 8.76, FC 920; PRS25 3.9 |
| 11 | 1182 | U/S Ugarkhurd Barrage | KA | 358.0 | 56 | 2.3 (12, 1.2–4.8) | 5.4–8.6 | 7.05–8.55 | 920 (12, 540–920) | 315 (12) | 2023: BOD 2.1, DO 7.6, FC 540; PRS22 3.6; PRS25 3.5 |
| 12 | 2763 | Asangi village, Jamakandi | KA | 407.0 | 304 | 2.1 (12, 1.2–3) | 5.6–8.9 | 7.19–8.9 | 540 (12, 350–920) | 280 (12) | PRS25 17.0 |
| 13 | 5597 | Almatti Dam, Haveli Old Jackwell Point | KA | 538.4 | 101 | 2.6 (10, 1–6) | 5.1–7.6 | 7.23–8.88 | 920 (10, 350–920) | 390 (10) | PRS25 4.8 |
| 14 | 2781 | D/S Alamatti Dam | KA | 542.3 | 297 | 2.1 (12, 1–3) | 5.5–8.5 | 7.08–8.54 | 920 (12, 350–920) | 430 (12) | 2023: BOD 2.5, DO 6.5, FC 1840; PRS22 4.7; PRS25 4.8 |
| 15 | 1181 | D/S Narayanpura Dam | KA | 600.0 | 1476 | 1.8 (12, 1–2.8) | 4.2–8.6 | 7.11–8.6 | 920 (12, 540–920) | 350 (12) | 2023: BOD 4.3, DO 7.2, FC 1840; PRS22 4.4; PRS25 4.3 |
| 16 | 1028 | Tintini Bridge | KA | 638.9 | 160 | 2.5 (12, 2–3) | 6.8–7.1 | 7.4–8.88 | 280 (12, 130–460) | — | 2023: BOD 2.2, DO 8.0, FC 390; PRS22 3.6; PRS25 6.0 |
| 17 | 30056 | Deodurga | KA | 674.1 | 7246 | 1.6 (3, 1–2.9) | 6.8–8.0 | 7.98–8.24 | 280 (3, 220–790) | — | n=3 only in 2024 |
| 18 | 1784 | Thangadi | TG | 740.4 | 449 | 1.8 (12, 1–3) | 6.0–6.5 | 7.49–8.33 | 4 (12, 2–40) | 2 (12) | 2025 TG mean: DO 6.09, pH 7.78, BOD 1.39 |
| 19 | 1170 | D/S Devasagar Bridge | KA | 741.0 | 407 | 2.8 (12, 2.2–3) | 6.8–7.2 | 8.0–8.83 | 390 (12, 170–580) | — | 2023: BOD 3.5, DO 8.5, FC 330; PRS22 3.2; PRS25 7.0 |
| 20 | 39 | Gadwal Bridge | TG | 800.7 | 789 | 1.9 (12, 1–3.2) | 5.9–6.4 | 7.45–8.13 | 2 (12, 2–11) | 2 (12) | 2025 TG mean: DO 6.03, pH 7.94, BOD 1.54; PRS25 3.6 |
| 21 | 4225 | Jogulamba Temple, Alampur | TG | 850.4 | 8833 | 2.3 (12, 1–4.8) | 5.2–6.4 | 7.23–8.38 | 4 (12, 2–23) | 2 (12) | 2025 TG mean: DO 5.95, pH 7.85, BOD 1.60; PRS25 3.2 |
| 22 | 1175 | Sangameswaram (Krishna a/c Tungabhadra) | AP | 880.2 | 4933 | 1.7 (12, 1–2.5) | 5.0–8.2 | 7.1–8.3 | 211 (12, 35–284) | — | 2025 Jan: pH 8.08, DO 8.2, BOD 2.2, FC 71 |
| 23 | 3083 | D/S Srisailam | AP | 960.8 | 1074 | 1.5 (12, 1–2.2) | 5.4–7.6 | 7.4–8.15 | 210 (12, 39–281) | — | 2025 Jan: pH 7.75, DO 6.5, BOD 1.1, FC 49 |
| 24 | 4259 | Nagarjuna Sagar Dam Spillway | TG | 1062.7 | 3 | — (no NWMP row) | — | — | — | — | 2025 TG mean: DO 6.99, pH 7.93, BOD 3.30 |
| 25 | 5108 | Wadapally, before Musi confluence | TG | 1108.4 | 92 | 3.0 (12, 2–3.8) | 6.2–7.2 | 7.16–7.93 | 5 (12, 2–6) | 3 (12) | 2025 TG mean: DO 6.85, pH 7.97, BOD 3.99; PRS25 3.4 |
| 26 | 1465 | Wadapally, confluence Krishna & Musi | TG | 1108.5 | 425 | 3.4 (11, 3.1–3.9) | 5.4–7.6 | 6.73–8.17 | 8 (11, 6–9) | 6 (11) | 2025 TG mean: DO 6.99, pH 7.88, BOD 3.31; PRS22 3.2; PRS25 4.1 |
| 27 | 4381 | Vadapalli/Dachepalli, after Musi confluence | AP | 1109.0 | 140 | 2.7 (12, 2.5–2.9) | 6.8–7.6 | 7.25–8.18 | 14 (12, 4–39) | 2 (12) | 2025 Jan: pH 7.39, DO 7.6, BOD 2.8, FC 21 |
| 28 | 5109 | Wadapally, after Musi confluence | TG | 1109.6 | 60 | 3.3 (12, 2.4–4.5) | 6.2–7.5 | 6.71–7.98 | 6 (12, 5–6) | 3 (12) | 2025 TG mean: DO 6.90, pH 7.85, BOD 3.80; PRS25 16.0 |
| 29 | 4663 | Mattepally, 500 m before bathing ghat, Suryapet | TG | 1128.2 | 35 | 3.6 (12, 3–4.5) | 5.7–6.8 | 6.85–8.16 | 6 (12, 6–8) | 4 (12) | 2025 TG mean: DO 6.64, pH 7.90, BOD 3.90; PRS25 3.9 |
| 30 | 5110 | Pulichintala Reservoir, Chinthalapalem | TG | 1169.3 | 510 | 3.6 (12, 3.1–4.8) | 6.0–7.1 | 6.88–7.97 | 5 (12, 4–6) | 2 (12) | 2025 TG mean: DO 6.85, pH 7.76, BOD 3.56 |
| 31 | 1786 | Vedadri | AP | 1182.3 | 44 | 2.7 (12, 2.4–2.9) | 6.9–7.7 | 7.27–8.02 | 15 (12, 9–28) | 2 (12) | 2025 Jan: pH 7.83, DO 7.2, BOD 2.7, FC 11 |
| 32 | 1787 | Amaravati | AP | 1225.3 | 254 | 2.6 (12, 2.4–2.8) | 6.7–7.6 | 6.91–8.14 | 14 (12, 9–15) | 2 (12) | 2025 Jan: pH 7.73, DO 7.5, BOD 2.5, FC 14 |
| 33 | 4375 | Pavithra Sangamam, Ibrahimpatnam | AP | 1245.5 | 842 | 2.6 (12, 2.2–2.8) | 7.1–7.8 | 7.16–7.94 | 11 (12, 9–20) | 2 (12) | 2025 Jan: pH 7.73, DO 7.3, BOD 2.9, FC 7 |
| 34 | 25 | Vijayawada town | AP | 1256.5 | 385 | 2.5 (12, 2.2–2.8) | 6.9–7.8 | 7.49–8.12 | 14 (12, 9–21) | 2 (12) | 2025 Jan: pH 7.71, DO 7.4, BOD 2.4, FC 15 |
| 35 | 1782 | Hamsaladeevi, Puligadda aqueduct | AP | 1323.2 | 52 | 2.7 (12, 2.5–2.9) | 6.3–6.8 | 7.28–7.96 | 11 (12, 7–21) | 2 (12) | 2025 Jan: pH 7.72, DO 6.1, BOD 2.7, FC 11; TDS 10,890 (brackish) |

## Polluted River Stretches — 2022 vs 2025 (and why the maxima are not in the CSV)

PRS maxima are **maximum BOD over a two-year window**, not yearly
values, so they do not go in any `bod_20xx` cell. They are recorded
in each row's source string and in the trace table above.

**PRS 2022 (Nov 2022), Annexure I, maxima over 2019 & 2021:**

| Station | NWMP | Max BOD 2019 & 2021 |
|---|---|---|
| Dhom Dam, Wai | 1194 | 11.0 |
| Kshetra Mahuli | 2187 | 8.0 |
| Krishna-Venna Sangam | 2188 | 7.5 |
| Wai, Ganpati Ghat | 2190 | 7.6 |
| Karad | 36 | 7.0 |
| Kurundwad | 1310 | 3.2 |
| U/S Ugarkhurd Barrage | 1182 | 3.6 |
| D/S Alamatti Dam | 2781 | 4.7 |
| D/S Narayanpura Dam | 1181 | 4.4 |
| Tintini Bridge | 1028 | 3.6 |
| D/S Devasagar Bridge | 1170 | 3.2 |
| Wadapally confluence | 1465 | 3.2 |

Stretches, 2022: Maharashtra Shindi–Kurundwad, Priority IV
(3.4–8); Karnataka Yadurwadi–Tintini Bridge, Priority IV
(3.1–6.2; 2018: V, 4.7, "along Ugarkhurd, Alamatti to Tintani,
along Devasagar"); Telangana Thangadi–Wadapally, Priority V
(max 3.2); Andhra Pradesh Amravathi–Hamsala Deevi, Priority V
(max 3.2). Overall PRS count: 351 (2018) → 311 (2022).

**PRS 2025 (Sep 2025), maxima over 2022 & 2023:**

| Station | NWMP | Max BOD 2022 & 2023 |
|---|---|---|
| Wai, Ganpati Ghat | 2190 | 7.5 |
| Kshetra Mahuli | 2187 | 7.0 |
| Krishna-Venna Sangam | 2188 | 8.4 |
| Karad | 36 | 8.0 |
| Miraj/Maighat | 37 | 4.0 |
| Kurundwad | 1310 | 5.8 |
| Ankali Bridge | 1889 | 3.9 |
| U/S Ugarkhurd Barrage | 1182 | 3.5 |
| Asangi | 2763 | 17.0 |
| D/S Alamatti Dam | 2781 | 4.8 |
| D/S Narayanpura Dam | 1181 | 4.3 |
| Tintini Bridge | 1028 | 6.0 |
| D/S Devasagar Bridge | 1170 | 7.0 |
| Gadwal Bridge | 39 | 3.6 |
| Alampur | 4225 | 3.2 |
| Wadapally before Musi | 5108 | 3.4 |
| Wadapally confluence | 1465 | 4.1 |
| Wadapally after Musi | 5109 | 16.0 |
| Mattepally | 4663 | 3.9 |
| D/S Munneru | — | 3.2 |

Stretches, 2025: Karnataka, Ankali Bridge to D/S Devasagar Bridge,
Priority **III** (up from V in 2022, IV in KA MPR Jul 2025);
Maharashtra, Ganpati Ghat (Satara) to Kurundwad, Priority IV;
Telangana, Gadwal Bridge to Wadapally, Priority III. Overall PRS
count 311 (2022) → 296 (2025). **Andhra Pradesh Amravathi–Hamsala
Deevi was delisted in 2025** (PRS 2025 Annexure IX, ex-Priority V,
max 3.2).

Two maxima are worth a flag rather than a shrug, because they are
far above anything in the 2024 means or ranges: **Asangi 17.0** and
**Wadapally after Musi 16.0**. They are as printed in PRS 2025.
Asangi's 2024 BOD range was 1.2–3.0; Wadapally-after-Musi's 2024
range was 2.4–4.5. The 17/16 are therefore single events (or
single-year maxima) in 2022–2023, not the river's usual state —
and not explainable from the published annual tables. They are not
plotted as station readings anywhere in this dataset.

**Live dispute:** CPCB's CMC minutes of 09 Apr 2026 (NMCG) record
Telangana's Krishna as Priority III, with the state noting its
maximum BOD was 3.2 mg/l in 2023 and asking CPCB to reconsider —
the Telangana priority is contested.

## Coordinates

Coordinates in the CSV are the **published NWMP 2024 station
coordinates**, except KRI-24. `coord_source` says so per row.
Station order (KRI-01…KRI-35) comes from snapping those published
coordinates to the OSM Krishna centreline
(`work/krishna_centreline.json`, 4,537 points, 1,491.9 km; see the
sibling centreline worker's files) and sorting by chainage. The
snap distance is in the trace table.

- **KRI-24 (Nagarjuna Sagar Dam Spillway, NWMP 4259):** no NWMP 2024
  row, so no published station coordinates. Nominatim for
  "Nagarjuna Sagar" returns only the reservoir/town
  (16.495012, 79.2208087), not the dam; an Overpass `waterway=dam`
  query in the area returned nothing usable. Used the published
  dam coordinates from Wikipedia/Wikidata (Q1112896): 16.57556,
  79.31167. Snap distance 3 m — the dam coordinate sits on the
  centreline.
- **Large snap distances — published coordinates kept, not moved.**
  Alampur (4225): 8,833 m; Deodurga (30056): 7,246 m;
  Sangameswaram (1175): 4,933 m; D/S Narayanpura (1181): 1,476 m;
  D/S Srisailam (3083): 1,074 m; Dhom Dam (1194): 1,069 m. These
  are the coordinates the station tables publish for a named place
  (a temple, a weir, a dam) that sits away from the centreline the
  OSM relation draws; the published coordinate is what the file
  carries. The ordering is still unambiguous — the next nearest
  neighbours are tens of kilometres apart.
- **Near-tie:** Thangadi (1784, 740.4 km) and D/S Devasagar Bridge
  (1170, 741.0 km) are 0.6 km apart on the centreline — Thangadi
  is the Telangana-bank station, Devasagar the Karnataka-bank
  station at the same reach; they are different stations on
  opposite banks, and both are kept.
- **Chainage tail:** the centreline runs 1,491.9 km; the last
  station, Hamsaladeevi (1323.2 km), leaves ~169 km of
  centreline downstream of the last monitored point — that reach
  is the tidal/delta waterway, unmonitored in NWMP 2024.
- No coordinate was invented. Where a station has no published
  coordinates (only 4259), the source of the coordinate is stated
  in the row.

## Published stations NOT given their own row

Tributary, reservoir and off-stem stations in the Krishna basin
were confirmed from their full station names / locations and are
excluded from this main-stem file. They belong in the tributary
datasets, not here.

| NWMP | Station | Why excluded |
|---|---|---|
| 1174 | Tungabhadra at Kurnool, U/S Bhavapuram | Tungabhadra tributary |
| 1785 | Tungabhadra at Manthralayam | Tungabhadra |
| 4388, 4389 | Tungabhadra at Kurnool town U/S and D/S | Tungabhadra |
| 3558 | Dadesugur Bridge | Tungabhadra |
| 1177 | Munneru River (16.720525, 80.317478) | Munneru tributary; FC median 21, 2024 |
| 4251 | Munneru at Prakash Nagar, Khammam (17.22538333, 80.12616667) | Munneru tributary — also in the TG MPR pp. 81 table, TG 2025 mean DO 5.76, pH 7.74, BOD 1.47; not main stem |
| 1178 | Palleru River | Palleru tributary |
| 1904, 1905 | Panchganga River, Kolhapur | Panchganga tributary |
| 1311 | Shiradhwad (Panchganga at Ichalkaranji) | Panchganga |
| 2350, 5158 | Hundri River | Hundri tributary |
| 5107 | Musi River at Wadapally | Musi tributary — goes in the Musi dataset, not here |
| 4379 | Upputeru (not Vadapalli) | Upputeru tributary; parser confusion — 4379 is NOT the Vadapalli station (that is 4381) |
| 4252 | Udaya Samudram balancing reservoir | Reservoir, not main stem (TG 2025 mean DO 6.68, pH 7.82, BOD 3.32) |
| 4250 | Palair Reservoir | Reservoir (TG 2025 mean DO 6.02, pH 7.97, BOD 1.17) |
| — | All Bhima / Tunga / Bhadra / Ghataprabha / Malaprabha / Kagina stations | Tributary sub-basins |

Two parser-artefact notes for future workers: in the NWMP tables
the "River" column is the **sub-basin**, not the river name (e.g.
5597 Almatti Dam shows River=Krishna, sub-basin=Ghataprabha) —
do not filter by that column. And the NWMP station codes
neighbouring a main-stem station are often wrong in raw text
extraction (1183 vs 1182 Ugarkhurd; 2350 vs 1787 Amaravati; 4379
vs 4381 Vadapalli) — the 35-station set here was fixed by lat/lon
cross-check between the physicochemical and bectological tables,
not by trusting a parsed code.

## What is genuinely unpublished / missing

- **No station upstream of Wai** in NWMP 2024. The reach from the
  Mahabaleshwar origin to Dhom Dam is unmonitored in the published
  NWMP tables.
- **No per-station values for 2014–2022** except PRS maxima (NOTES
  only) and the KSPCB March 2023 snapshot for 6 stations. The
  `bod_2014`…`bod_2022` (and matching DO/pH) cells are blank for
  every station.
- **No 2025 values for the 18 Karnataka/Maharashtra stations.**
  KSPCB's most recent published Krishna table found is March 2023;
  the Maharashtra MPR (Aug 2025) repeats the PRS stretch table
  rather than station values.
- **No FS for 5 stations** (1028, 30056, 1170, 1175, 3083) and none
  for 4259; **no FC for 4259** (TGPCB reports Total Coliform only).
- **No single pH value for 2024** for any station (min–max only).
- **No CWC monthly bulletin retrieved** (see the Suryapet section
  above) — no CWC FC values appear in the CSV. No real-time/API
  stations were found; every value here is a published report.
- **The NIT Warangal / cKrishna basin profile (Apr 2026, 114 pp)**
  was not mined for station numbers. It has WQI tables (Table 17S,
  station WQI) and spatial WQI figures for 2019/2023, and
  qualitative findings worth a future note — "most urban
  settlements release untreated sewage directly into the river"
  and the pharmaceutical/chemical industries in the Telangana
  stretch threatening Nagarjuna Sagar — but its numbers were not
  cross-checked into this file. The cKrishna "Suryapet" search
  returned no hits.
- **Hamsaladeevi tidal influence:** the mouth station is brackish
  (conductivity 14,800–32,100 µS/cm, TDS 9,320–20,220 mg/l in NWMP
  2024; TDS 10,890 in Jan 2025) — its BOD/FC values are river
  values diluted by tidal water, and should not be compared
  directly with the freshwater stations upstream.

## Methods

- Build script: `work/build_wq_krishna.py`. It embeds the verified
  values (from the sources above), computes the TGPCB 2025 means
  from `raw/telangana_mpr_feb2026.pdf` (pp. 74–81) with Decimal
  half-up rounding, snaps every station to the centreline in
  `work/krishna_centreline.json`, writes
  `water_quality.csv` and `water_quality.geojson`, and validates:
  35 rows = 35 features, every row has `source` + `as_of`,
  chainage strictly increasing, no JSON booleans. The TG means
  carry a regression guard — the script fails if any of the nine
  2025 means drift from the hand-verified values.
- Reproduction: `python3 work/build_wq_krishna.py` from the
  `data/krishna/` directory. Requires `raw/telangana_mpr_feb2026.pdf`
  and `work/krishna_centreline.json` (sibling worker's file) plus
  `pdftotext` and `pdftohtml` (poppler) for the TG parse.
- Raw files in `raw/`: `cpcb_nwmp2024_physicochemical.pdf/.txt`
  (96 pp), `cpcb_nwmp2024_bectological.pdf/.txt` (70 pp),
  `cpcb_nwmp2024.txt`, `cpcb_prs_2022.pdf/.txt`,
  `cpcb_prs_2025.pdf/.txt` (186 pp), `telangana_mpr_feb2026.pdf/.txt`,
  `ap_mpr_jan2025.pdf/.txt`, `mh_mpr_aug2025.pdf/.txt`,
  `mpcb_krishna_actionplan_2019.pdf/.txt`, `ka_mpr_jul2025.txt`,
  `krishna_rag_2024.pdf/.txt`, `cpcb_inventory_2021.pdf/.txt`,
  `ckrishna_profile_2026.pdf/.txt`, `ngt_oa13_2021_kurnool.pdf/.txt`,
  `osm_krishna_relation.xml`.
- **KSPCB Mar-2023 PDF could not be saved into `raw/`** — the
  download from `kspcb.karnataka.gov.in` returned an empty reply
  (HTTP 000). The values were verified by direct read of the live
  page (27 Nov 2026) and the URL is recorded as the source:
  `https://kspcb.karnataka.gov.in/sites/default/files/inline-files/Water%20quality%20PRS%20Mar-23.pdf`.
  A future run should try saving a copy again.

## File list

- `water_quality.csv` — 35 rows, 72 columns (Chambal header).
- `water_quality.geojson` — 35 features, properties matching the
  CSV fields (latitude/longitude in geometry), Chambal property
  order.
- `wq_NOTES.md` — this file.
- `work/build_wq_krishna.py` — reproducible build script.
- `work/geocode_krishna_wq.json` — snap results per station
  (chainage, snap distance, centreline point index).
- `work/parse_nwmp.py`, `work/assemble_nwmp.py`,
  `work/assemble_mainstem.py`, `work/wb_krishna.py` — scratch
  parsers used during the NWMP extraction (intermediate dumps in
  /tmp, not retained).
- `raw/` — source PDFs and text extracts listed above.
