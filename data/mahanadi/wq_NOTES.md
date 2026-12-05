# Mahanadi — `water_quality.csv` — notes

## What this file is

87 CPCB NWMP stations in the Mahanadi basin (Odisha + Chhattisgarh), coded
MAH-01…MAH-87 in downstream order where possible: **31 main-stem stations
(MAH-01…31)** and **56 tributary / distributary / coastal-stream stations
(MAH-32…87)**. By state: 26 Chhattisgarh, 61 Odisha.

- Main stem (MAH-01…31): Sihawa (origin) → Rudri → Rajim → Arang → Kharod →
  Sheorinarayan → after the Mand confluence → interstate boundary (Surjgarh)
  → Hirakud reservoir → Hirakund → power channel U/S Burla → Sambalpur U/S →
  Sambalpur D/S → Shankarmath → Huma → power channel D/S Burla → Sonepur U/S
  (after the Ong) → Sonepur D/S (after the Tel) → Tikarpada → Narsinghpur →
  Mundali → Cuttack U/S → Cuttack D/S → Gatirautapatna → Paradeep U/S →
  Paradeep D/S → Muhana estuary (5 stations) → Hukitola (mouth).
- Tributaries / distributaries (MAH-32…87), grouped by river in confluence
  order: Seonath, Kharoon, Arpa, Hasdeo, Kelo, Ib, Bheden, Tel, Ong, Birupa,
  Kuakhai, Daya, Gangua, Kathajodi, Serua, Gobari, Devi, Kushabhadra, Mangala,
  Bhargavi, then six small coastal streams (Kansari, Badasankha, Ratnachira,
  Nuna, Kusumi, Sabulia). Tributary stations are marked in the station name,
  e.g. "Gangua at Rajdhani, Bhubaneswar (tributary)".
- The six coastal streams are included because CPCB groups them under the
  Mahanadi basin in NWMP 2024. That is an administrative grouping, not a
  hydrological claim that they are Mahanadi tributaries.

**Anchor year is 2024, and every row is a snapshot, not a series** (see
"Snapshots vs series" below). `bod_earliest` = `bod_latest` = the 2024 annual
mean BOD; `do_latest` = the 2024 annual **minimum** DO; `ph_latest` is blank
on every row because NWMP 2024 publishes only a pH min–max range, no annual
mean; `fc_latest` / `fs_latest` = the 2024 **median** faecal coliform /
faecal streptococci where published. `bod_trend` and `bod_change_pct` are
blank on every row. Only the 2024 yearly cells are filled
(`bod_2024`, `do_2024`, `fc_2024`, `fs_2024`); all other year columns are
blank.

## Sources

1. **CPCB NWMP 2024 — National Water Quality Monitoring Programme bulletin,
   physicochemical + bectological tables** (the deciding source for every
   cell). Local copies used for parsing:
   `~/workspace/river-maps-vercel/data/subarnarekha/raw/wq_cpcb_nwmp2024_physicochemical.pdf`
   (+ `.txt`) and `wq_cpcb_nwmp2024_bectological.pdf` (+ `.txt`). Parsed by
   `parse_nwmp2024_mah.py` → `nwmp2024_mahanadi_parsed.json` (87 rows,
   0 warnings; 2 sanity flags — see "Discrepancies"). Programme home:
   cpcb.nic.in (NWMP). Every row's `source` names the NWMP station code and
   the year.
2. **CPCB, "Polluted River Stretches for Restoration of Water Quality,
   2022"** — local copy
   `~/workspace/river-maps-vercel/data/subarnarekha/raw/wq_cpcb_prs_2022.pdf`
   (+ `.txt`): state chapters (stretch priority + max BOD) and Annexure I
   (station max BOD, 2019 & 2021).
3. **CPCB, "Polluted River Stretches for Restoration of Water Quality,
   2025" (September 2025, Version I)** — local copy
   `~/workspace/river-maps-vercel/data/subarnarekha/raw/wq_cpcb_prs_2025.pdf`
   (+ `.txt`): Table 3.22 (current stretches), Annexure II (station max BOD,
   2022–23), Annexure IX (2018 stretches, historical), Annexure XIV (station
   max BOD, 2024). Online copy:
   https://avantiscdnprodstorage.blob.core.windows.net/legalupdatedocs/47384/CPCB-issued-a-Report-on-Polluted-River-Stretches-for-Restoration-of-Water-Quality-2025-SEP292025.pdf
4. **Odisha MPR December 2023** (NGT OA 673/2018, NMCG) — Annexure-6
   single-month station readings (Dec 2023; tributary table Oct 2023) and the
   2022/2023 annual max-BOD status table:
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/2_Odisha%20-%20MPR%20December%20-2023.pdf
5. **Odisha MPR January 2026** (NGT OA 673/2018, NMCG) — Annexure-6
   single-month station readings (Jan 2026, 36 stations), Annexure-7(c)
   ("Water quality of Rivers in Odisha during January, 2026", the full
   65-station Mahanadi-system table — used here for the 19 stations
   Annexure-6 omits), and Annexure-7(a), the 2017–Jan 2026 priority-class
   / max-BOD history per stretch:
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/4_Odisha%20-%20MPR%20January%202026.pdf
6. **OSPCB, Revised Action Plan for River Gangua** — Table-2, 2017/2018
   BOD and FC ranges per Gangua station (ranges only; NOTES context):
   https://www.scribd.com/document/656549985/Revised-Action-Plan
7. **NMCG 2017 status table (Annexure-I)** — single BOD/FC/FS values per
   station, statistic unstated; NOTES context only, never in a cell.

**Priority labels in the two MPRs' Annexure-6 headers are stale** (e.g.
Kathajodi "(Priority-III)", Daya "(Priority-IV)", Gangua "(Priority-I)" in
January 2026). All priority classes in this file follow CPCB PRS 2022 /
PRS 2025, not the MPR headers.

## Headline numbers (NWMP 2024 unless stated)

- **Worst by BOD (2024 annual mean): Gangua at Samantarapur (MAH-66) —
  12.9 mg/l** (n=8, range 10.0–16.0), DO annual minimum 0.3 mg/l. Next:
  Gangua at Palasuni (MAH-65) 11.7 (n=8, 7.0–16.0, DO 0.3); Gangua at
  Vadimula (MAH-67) 6.2 (n=7, 4.5–7.0, DO 0.4); Gangua at Rajdhani
  (MAH-64) 5.2 (n=9, 4.3–6.3, DO 0.3).
- Next worst after Gangua: Arpa D/S Bilaspur (MAH-41) 4.9 (n=11, max 18.0);
  Kharoon A/C (MAH-40) 4.4 and Seonath Jhinghri (MAH-35) 4.4 (both max 8.0,
  DO min 2.2 / 2.4); Kharoon B/C (MAH-39) 4.1 (max 8.0, DO 2.4); Daya at
  Bhubaneswar D/S (MAH-61) 3.8 (max 4.4); Kathajodi at Cuttack D/S (MAH-69)
  3.6 (max 3.9); Serua (MAH-72) 3.4; Daya FD/S (MAH-62) 3.3; Kathajodi at
  Mattagajpur (MAH-70) 3.3; Mahanadi at Sheorinarayan (MAH-06) 3.0
  (max 4.2).
- **Highest main-stem BOD mean: Sheorinarayan 3.0 mg/l.** All other
  main-stem means are 1.0–2.7 mg/l.
- **Worst by FC (2024 median): all four Gangua stations — 160,000
  MPN/100 ml** (Rajdhani n=9, range 13,000–160,000; Palasuni n=8,
  16,000–160,000; Samantarapur n=8, 13,000–160,000; Vadimula n=7,
  17,000–160,000). 160,000 is the MPN reporting ceiling, so the true values
  may be higher, and a median sitting on the ceiling means at least half the
  readings hit it (see "The 160,000 ceiling").
- Next by FC: Daya at Bhubaneswar D/S (MAH-61) 54,000 (n=9, 4,900–160,000;
  TC median also 160,000); Serua (MAH-72) and Daya FD/S (MAH-62) 17,000
  each; Kathajodi D/S (MAH-69) 4,900; Mattagajpur (MAH-70) 3,300; Mahanadi
  at Cuttack D/S (MAH-23) 2,200; Kuakhai U/S (MAH-59) 1,700.
- **Lowest DO minima:** Gangua 0.3 mg/l (Rajdhani, Palasuni, Samantarapur);
  Ong at Dharuakhamma (MAH-56) 0.4 (BOD mean only 1.8, max 6.0); Gangua at
  Vadimula 0.4; Kharoon A/C 2.2; Kharoon B/C and Seonath Jhinghri 2.4.
- Sample sizes: BOD n=12 for 24 Chhattisgarh stations (11 for Arpa 1848 and
  Hasdeo 3170), n=9 for 40 Odisha stations, n=8 for 12, n=7 for 3, n=2 for
  the 5 Muhana stations, n=3 for Hirakund (30063). FC n=9 for 40, n=8 for
  16, n=12 for 4, n=7 for 4, n=2 for 6, n=11 for 1, n=1 for 2 (Rajim 1099,
  FC median 4; Kharoon B/C 1846, FC median 80), none (TC-only) for 14.

## Snapshots vs series

All 87 rows are **2024 annual snapshots**. There is no multi-year
annual-mean series for any station in this file, so `bod_trend` and
`bod_change_pct` are blank on every row and no trend was computed.

What looks like a time series, and is not:

- **PRS station maxima** (2019 & 2021 in PRS 2022; 2022–23 in PRS 2025
  Annexure II; 2024 in PRS 2025 Annexure XIV) are *maxima*, not annual
  means, and are recorded in the `source` string only — never in a
  per-year cell. A maximum cannot be compared with an annual mean.
- **MPR single-month readings** (Dec 2023; Jan 2026) are one month's
  values, recorded in the `source` string only — never in a per-year cell.
  The Dec 2023 tributary table is Oct 2023, not December.
- **MPR Annexure-7(a)** (Jan 2026 MPR) is a max-BOD / priority-class
  history per stretch (2017–Jan 2026), not annual means. It is used for the
  worst-stretch story below, not for any station cell.

## Worst station

- **By BOD: Gangua at Samantarapur (MAH-66)** — 2024 annual mean 12.9 mg/l
  (n=8, range 10.0–16.0); Dec 2023 single-month BOD 17.0; Jan 2026
  single-month BOD 18.0; PRS 2022 station max 39.2 (2019 & 2021); PRS 2025
  station max 18 (2022–23) and 16 (2024).
- **By FC: Gangua — all four stations** — 2024 median 160,000 MPN/100 ml
  (the reporting ceiling). The single-month record is the same figure:
  **Gangua at Rajdhani, Dec 2023: FC 160,000 MPN/100 ml** (Odisha MPR Dec
  2023, Annexure-6; pH 7.1, DO 1.3, BOD 8.3, TC >160,000, FS 220, NC).
  This is a station reading, recorded exactly as published with its date.
  It is NOT the Suryapet (Krishna) figure — the two 160,000s are different
  rivers, different documents, and must not be conflated.
- **By DO: Gangua** — annual minimum 0.3 mg/l at Rajdhani, Palasuni and
  Samantarapur (2024). Palasuni's Dec 2023 single-month DO was <0.3 mg/l.

## Worst stretch (year by year)

| Stretch | PRS 2018 | PRS 2022 | PRS 2025 | MPR Annexure-7(a) history (Jan 2026 MPR) |
|---|---|---|---|---|
| **Gangua, along Bhubaneswar** | **I** (D/S Bhubaneswar) | **I**, max BOD 39.2 (2019 & 2021) | **III**, max 18 (2022–23) | I 2017 (39.0), I 2018 (70.8), I 2019 (39.2), III 2020 (19.9), IV 2021 (9.7), III 2022 (16.0), III 2023 (18.0), III 2024 (16.0), III 2025 (20.0), III Jan 2026 (20.0) — "Priority reduced from I to III (Improved)" |
| Seonath, Rajnandgaon–Jhenghari | — | IV, max 6.4 | **II**, max 28 (Jhinghri) | — |
| Kharoon, along Raipur | — | **II**, max 28.5 (A/C) | III, max 12 | — |
| Mahanadi, Chhattisgarh (Shivrinayaran–Porath; Kharod–Mand confluence) | IV (Arrang–Sihawa) | V, max 3.8 | III, max 18 | — |
| Mahanadi, Odisha (Sambalpur–Paradeep) | V, max 3.6 | V* | **delisted** | V 2017 (3.2), Clean 2018–Jan 2026 (max 2.2–2.7) |
| Kathajodi, along Cuttack | III (Cuttack–Urali) | V, max 4.1 | V, max 4.4 | III 2017 (11.2) → V 2018–Jan 2026 (5.7, 3.9, 3.6, 4.1, 4.4, 4.2, 3.9, 3.8, 3.9) |
| Daya, Bhubaneswar–Kanas | IV (Bhubaneswar–Bargarh) | IV, max 7.1 | V, max 5.7 | IV 2017–2019 (7.3, 7.4, 7.3) → V 2020–Jan 2026 (4.7, 4.6, 5.6, 4.8, 4.4, 5.0, 4.6) |
| Kuakhai, along Bhubaneswar | IV, max 6.7–7.7 | IV, max 7.3 | **delisted** | IV 2017 (7.7), Clean since 2018 |
| Mangala, Puri D/S Golasahi | — | IV, max 7.4 | V, max 4.4 | V 2017–2018 (5.7, 5.8), IV 2019 (7.4), V 2020–2023 (4.6, 4.9, 4.4, 3.6), Clean 2024 (2.8), V 2025 (4.8), Clean Jan 2026 (2.7) |
| Serua, along Sankhatrasa | — | V, max 3.5 | V, max 4.0 | V 2017–Jan 2026 (4.8, 5.5, 3.1, 3.8, 3.5, 4.2, 3.9, 3.7, 3.7, 3.2) — "No Improvement" |
| Hasdeo, U/S Champa | — | V, max 3.4 | III, max 12 | — |
| Kelo, Raigarh | — | V, max 3.9 | V, max 3.8 | — |
| Arpa, Bilaspur | — | IV, max 9.6 | V, max 5 | — |
| Bheden / Kusumi / Nuna / Ratnachira / Sabulia | V (3.6 / 3.2 / 3.1 / 3.3 / 5.0) | — | — | V in 2017 only (Bheden 3.6, Kusumi 3.2, Nuna 3.1, Sabulia 5.0; Ratnachira V in 2017–2018, 3.3 / 3.5), Clean every year after |

\* The brief's "main stem Priority V Sambalpur–Paradeep" is the **2018**
classification (max BOD 3.6), as reproduced in PRS 2022 and in PRS 2025
Annexure IX (the 2018 list). It is **not** in the PRS 2025 current stretch
table (Table 3.22) — delisted — and the Jan 2026 MPR Annexure-7(a) records
it as Clean in every year from 2018.

**The worst stretch in the basin is the Gangua along Bhubaneswar** — the
only Priority I stretch in the basin in PRS 2018 and PRS 2022, and still
Priority III in PRS 2025 with the highest current max BOD (18 mg/l). The
worst stretch by *current* priority class in PRS 2025 is the Seonath
(Jhinghri–Mohad, Priority II, max 28), followed by Gangua, Kharoon,
Hasdeo and the Chhattisgarh main stem (all Priority III).

## Per-station trace — NWMP 2024 annual statistics

BOD = annual mean mg/l (range, n). DO = annual min–max mg/l. pH = published
range only (no annual mean). FC / FS / TC = median MPN/100 ml (n). "—" =
not published. BOD minima of exactly 1.0 are a reporting floor — read as
"≤1.0" (see "Discrepancies").

| Code | Station | BOD mean mg/l (range, n) | DO min–max mg/l | pH range | FC median MPN/100 ml (n) | FS median (n) | TC median (n) |
|---|---|---|---|---|---|---|---|
| MAH-01 | Mahanadi at Sihawa (origin point) | 2 (1.2–2.8, n=12) | 5.3–7.2 | 7.12–7.79 | — | — | 50 (n=12) |
| MAH-02 | Mahanadi at Rudri reservoir U/S, Dhamtari | 2.3 (1.8–2.7, n=12) | 6.4–7.7 | 6.63–7.88 | — | — | 47 (n=12) |
| MAH-03 | Mahanadi at Rajim, near road bridge | 2.3 (1–2.9, n=12) | 5.5–8 | 6.87–7.72 | 4 (n=1) | — | 57 (n=12) |
| MAH-04 | Mahanadi at Arang, near Gandhi Bridge | 2.3 (1.6–2.9, n=12) | 6.2–7.2 | 7.02–7.97 | — | — | 48 (n=12) |
| MAH-05 | Mahanadi at Kharod | 2.2 (1.9–2.5, n=12) | 6.5–7.5 | 7.3–8 | 18 (n=8) | — | 72 (n=8) |
| MAH-06 | Mahanadi at Sheorinarayan village, D/S near road bridge | 3 (1.9–4.2, n=12) | 6–7 | 7.1–8.5 | 79 (n=8) | — | 270 (n=8) |
| MAH-07 | Mahanadi after confluence with River Mand, near Balpur village | 2.7 (1.9–3.6, n=12) | 6.4–7.5 | 7.3–8 | 64 (n=8) | — | 177 (n=8) |
| MAH-08 | Mahanadi at interstate boundary, near Surjgarh village | 2 (1.3–2.7, n=12) | 6.8–7.3 | 7.1–7.9 | — | — | 306 (n=12) |
| MAH-09 | Mahanadi at Hirakud reservoir | 1.2 (1.1–1.4, n=9) | 5.3–8.4 | 6.8–8.3 | 790 (n=9) | — | 2200 (n=9) |
| MAH-10 | Mahanadi at Hirakund | 1 (1–1, n=3) | 7.5–8.7 | 7.27–8.28 | 1625 (n=2) | 62 (n=2) | 16500 (n=2) |
| MAH-11 | Mahanadi at power channel U/S near Burla | 1.5 (1.3–1.9, n=9) | 5.4–7.6 | 7.1–7.8 | 130 (n=9) | — | 330 (n=9) |
| MAH-12 | Mahanadi at Sambalpur U/S | 1.5 (1.3–1.7, n=9) | 6.2–7.4 | 7.1–7.9 | 220 (n=9) | — | 790 (n=9) |
| MAH-13 | Mahanadi at Sambalpur D/S | 2 (1.8–2.4, n=9) | 5.4–8 | 7.2–8.4 | 790 (n=9) | 8 (n=9) | 1700 (n=9) |
| MAH-14 | Mahanadi at Sambalpur FD/S at Shankarmath | 2 (1.7–2.2, n=9) | 5.6–10.2 | 7.3–7.8 | 700 (n=9) | 5 (n=8) | 2200 (n=9) |
| MAH-15 | Mahanadi at Sambalpur FD/S at Huma | 1.3 (1.2–1.7, n=9) | 5.7–7.8 | 7.2–8 | 490 (n=9) | 11 (n=9) | 2400 (n=9) |
| MAH-16 | Mahanadi at power channel D/S near Burla | 1.8 (1.5–2.4, n=9) | 5.8–7.9 | 6.9–7.7 | 490 (n=9) | — | 1100 (n=9) |
| MAH-17 | Mahanadi at Sonepur U/S (after confluence with River Ong) | 1.3 (1.1–1.8, n=9) | 5.6–8.2 | 7.1–8.5 | 130 (n=9) | 2 (n=9) | 350 (n=9) |
| MAH-18 | Mahanadi at Sonepur D/S (after confluence with River Tel) | 1.6 (1.4–2, n=9) | 6.3–8.5 | 6.9–8.5 | 330 (n=9) | 6 (n=8) | 1300 (n=9) |
| MAH-19 | Mahanadi at Tikarpada | 1.3 (1.2–1.4, n=8) | 6.1–9.4 | 7.1–8.5 | 130 (n=8) | 2 (n=7) | 330 (n=8) |
| MAH-20 | Mahanadi at Narsinghpur | 1.2 (1.1–1.5, n=9) | 6.1–8.2 | 6.7–8.4 | 330 (n=9) | 14 (n=8) | 1300 (n=9) |
| MAH-21 | Mahanadi at Mundali | 1.5 (1.4–1.7, n=9) | 7–8.1 | 6.6–8.5 | 790 (n=9) | 16 (n=8) | 2800 (n=9) |
| MAH-22 | Mahanadi at Cuttack U/S | 1.8 (1.7–1.9, n=9) | 7.5–8.3 | 6.8–8.5 | 1300 (n=9) | 17 (n=8) | 3500 (n=9) |
| MAH-23 | Mahanadi at Cuttack D/S | 2.1 (2–2.3, n=9) | 6.1–8.2 | 6.8–8.2 | 2200 (n=9) | 49 (n=9) | 4900 (n=9) |
| MAH-24 | Mahanadi at Cuttack FD/S at Gatirautapatna | 1.7 (1.5–2.4, n=9) | 7.2–8.1 | 6.9–8.3 | 790 (n=9) | 13 (n=9) | 2400 (n=9) |
| MAH-25 | Mahanadi at Paradeep U/S | 1.2 (1.2–1.3, n=8) | 5.5–8.5 | 7.3–8.4 | 135 (n=8) | 11 (n=8) | 385 (n=8) |
| MAH-26 | Mahanadi at Paradeep D/S | 1.6 (1.5–1.8, n=8) | 5.8–7.9 | 7.5–8.2 | 150 (n=8) | 14 (n=8) | 560 (n=8) |
| MAH-27 | Mahanadi Muhana / estuary | 1 (1–1, n=2) | 6.1–6.6 | 7.9–7.9 | 165 (n=2) | — | — |
| MAH-28 | Mahanadi Muhana South (5 km from shore) | 1 (1–1, n=2) | 6.1–6.4 | 7.1–7.4 | 20 (n=2) | — | — |
| MAH-29 | Mahanadi Muhana (5 km from shore) | 1 (1–1, n=2) | 5–6 | 7.5–7.9 | 395 (n=2) | — | — |
| MAH-30 | Mahanadi Muhana North (5 km from shore) | 1.4 (1–1.8, n=2) | 5.7–6.7 | 8.2–8.3 | 17 (n=2) | — | — |
| MAH-31 | Hukitola (Mahanadi mouth) | 1.2 (1–1.4, n=2) | 6–6.6 | 8.1–8.2 | 12 (n=2) | — | — |
| MAH-32 | Seonath at U/S Rajnandgaon (tributary) | 1.6 (1.2–2.4, n=12) | 6.8–7.6 | 7.11–7.6 | — | — | 240 (n=12) |
| MAH-33 | Seonath at Mohad, Rajnandgaon (tributary) | 2 (1.4–2.8, n=12) | 6.7–7.6 | 7.04–7.64 | — | — | 250 (n=12) |
| MAH-34 | Seonath water supply well, Durg (tributary) | 1.9 (1.2–3.2, n=12) | 6.7–7.6 | 7.33–7.88 | — | — | 240 (n=12) |
| MAH-35 | Seonath at Jhinghri village, A/C of Samoda Nalla (tributary) | 4.4 (2.1–8, n=12) | 2.4–7.6 | 7.14–7.89 | — | — | 1100 (n=12) |
| MAH-36 | Seonath at Shimga, near road bridge (tributary) | 2.2 (2–2.4, n=12) | 6.2–7.4 | 7.11–7.97 | — | — | 55 (n=12) |
| MAH-37 | Kharoon at village intakewell (tributary) | 2.5 (1.6–2.9, n=12) | 6–7.8 | 7.13–7.84 | — | — | 58 (n=12) |
| MAH-38 | Kharoon at supply intakewell, Raipur (tributary) | 2.3 (2–2.7, n=12) | 6.4–7.2 | 7.28–8.05 | — | — | 47 (n=12) |
| MAH-39 | Kharoon B/C Khapri Nahla, Raipur Road (tributary) | 4.1 (2.3–8, n=12) | 2.4–7.4 | 7.41–8.5 | 80 (n=1) | — | 460 (n=12) |
| MAH-40 | Kharoon A/C Khapri Nahla (tributary) | 4.4 (2.3–8, n=12) | 2.2–7.3 | 7.02–7.89 | — | — | 460 (n=12) |
| MAH-41 | Arpa D/S of Bilaspur, near Deori Khurd (tributary) | 4.9 (1.6–18, n=11) | 5–7 | 6.5–8.5 | 110 (n=7) | — | 236 (n=7) |
| MAH-42 | Hasdeo U/S of Hasdeo Bango hydel power station, Korba (tributary) | 1.3 (1–2.2, n=12) | 6.8–8.2 | 7.31–7.52 | 19 (n=12) | — | 60 (n=12) |
| MAH-43 | Hasdeo at drinking water intake well, Lohadia village, Korba (tributary) | 1.7 (1–2.4, n=12) | 7–7.8 | 7.24–7.43 | 49 (n=12) | — | 140 (n=12) |
| MAH-44 | Hasdeo drinking water intake well of Kohadia, Korba (tributary) | 1 (1–1, n=11) | 7.6–8.4 | 7.34–7.52 | 2 (n=11) | — | 22 (n=11) |
| MAH-45 | Hasdeo 100 m D/S after confluence of Dengur Nallah, Korba (tributary) | 2.4 (2–2.8, n=12) | 6.8–7.4 | 7.12–7.41 | 42 (n=12) | — | 195 (n=12) |
| MAH-46 | Hasdeo D/S village Urga, Korba (tributary) | 2.7 (2–3, n=12) | 6–7.2 | 7.23–7.52 | 58 (n=12) | — | 225 (n=12) |
| MAH-47 | Hasdeo at U/S of Champa (tributary) | 2.4 (1.9–2.8, n=12) | 6.3–7.2 | 7–8 | 61 (n=8) | — | 143 (n=8) |
| MAH-48 | Kelo U/S Urdana village (tributary) | 2.2 (1.8–2.8, n=12) | 6.7–7.4 | 7.14–8.1 | — | — | 321 (n=12) |
| MAH-49 | Kelo D/S Lahangapali Bridge, Midmida village (tributary) | 2.5 (2–2.9, n=12) | 6.6–7.2 | 7.4–8.3 | — | — | 373 (n=12) |
| MAH-50 | Ib at Sundargarh (tributary) | 1.4 (1.3–1.6, n=8) | 5.5–7.9 | 7–8 | 490 (n=8) | — | 1400 (n=8) |
| MAH-51 | Ib at Jharsuguda (intake) (tributary) | 1.3 (1.1–1.5, n=8) | 6.5–8.4 | 6.7–8.1 | 490 (n=8) | — | 1350 (n=8) |
| MAH-52 | Ib at Brajarajnagar U/S (tributary) | 1.4 (1.3–1.6, n=8) | 6.8–8.4 | 6.9–8 | 280 (n=8) | — | 945 (n=8) |
| MAH-53 | Ib at Brajarajnagar (intake) D/S (tributary) | 1.7 (1.5–2, n=7) | 6.9–8 | 7.1–7.9 | 330 (n=7) | — | 1700 (n=7) |
| MAH-54 | Bheden before confluence with Ib River (tributary) | 1.2 (1.1–1.3, n=8) | 7.3–8.4 | 7.1–8.1 | 140 (n=8) | 5 (n=8) | 640 (n=8) |
| MAH-55 | Tel over road bridge (State Highway-41), Manamunda (tributary) | 1.4 (1.2–1.6, n=9) | 6.2–8 | 7.1–8.5 | 130 (n=9) | — | 330 (n=9) |
| MAH-56 | Ong at Dharuakhamma (tributary) | 1.8 (1.1–6, n=9) | 0.4–7.8 | 6.9–8.5 | 490 (n=9) | 240 (n=1) | 2200 (n=9) |
| MAH-57 | Birupa at Choudwar D/S (distributary) | 1.7 (1.6–2.1, n=9) | 6.8–8 | 7.3–8 | 1300 (n=9) | — | 3300 (n=9) |
| MAH-58 | Kuakhai at Bhubaneswar FU/S (distributary) | 1.3 (1.2–1.7, n=9) | 5.6–8.4 | 6.8–7.7 | 490 (n=9) | 17 (n=9) | 2200 (n=9) |
| MAH-59 | Kuakhai at Bhubaneswar U/S (distributary) | 1.5 (1.3–2, n=9) | 5.4–8.1 | 7–7.7 | 1700 (n=9) | 33 (n=9) | 3500 (n=9) |
| MAH-60 | Daya at Gelapur (distributary) | 1.8 (1.6–1.9, n=9) | 5.6–7.9 | 7–8.3 | 1300 (n=9) | 49 (n=9) | 4900 (n=9) |
| MAH-61 | Daya at Bhubaneswar D/S (distributary) | 3.8 (2.2–4.4, n=9) | 4–7.5 | 6.9–7.6 | 54000 (n=9) | 94 (n=9) | 160000 (n=9) |
| MAH-62 | Daya at Bhubaneswar FD/S, 2 km after confluence of Gangua Nallah with Daya (distributary) | 3.3 (1.9–4, n=9) | 3.6–8.3 | 6.8–7.7 | 17000 (n=9) | 79 (n=9) | 54000 (n=9) |
| MAH-63 | Daya at Kanas (distributary) | 2.2 (1.9–2.8, n=9) | 5.2–8.3 | 6.5–7.8 | 490 (n=9) | 14 (n=9) | 2200 (n=9) |
| MAH-64 | Gangua at Rajdhani, Bhubaneswar (tributary) | 5.2 (4.3–6.3, n=9) | 0.3–3.7 | 6.8–7.6 | 160000 (n=9) | 280 (n=9) | 160000 (n=9) |
| MAH-65 | Gangua at Palasuni (tributary) | 11.7 (7–16, n=8) | 0.3–3.2 | 6.7–7.7 | 160000 (n=8) | 315 (n=8) | 160000 (n=8) |
| MAH-66 | Gangua at Samantarapur (tributary) | 12.9 (10–16, n=8) | 0.3–2.6 | 6.5–7.5 | 160000 (n=8) | 220 (n=7) | 160000 (n=8) |
| MAH-67 | Gangua at Vadimula (tributary) | 6.2 (4.5–7, n=7) | 0.4–7.5 | 6.5–8 | 160000 (n=7) | 220 (n=7) | 160000 (n=7) |
| MAH-68 | Kathajodi at Cuttack U/S (distributary) | 1.3 (1.1–1.4, n=9) | 6.9–8.1 | 6.9–8.2 | 330 (n=9) | — | 1300 (n=9) |
| MAH-69 | Kathajodi at Cuttack D/S (distributary) | 3.6 (3.4–3.9, n=9) | 5.6–9.4 | 7.1–8.5 | 4900 (n=9) | 70 (n=9) | 11000 (n=9) |
| MAH-70 | Kathajodi at Cuttack FD/S at Mattagajpur (distributary) | 3.3 (3.2–3.5, n=9) | 5.4–9 | 7.1–8.3 | 3300 (n=9) | 33 (n=9) | 13000 (n=9) |
| MAH-71 | Kathajodi at Cuttack FD/S at Kamasasan (distributary) | 1.6 (1.4–2, n=9) | 6.8–8.1 | 7.2–8.2 | 1100 (n=9) | — | 3300 (n=9) |
| MAH-72 | Serua at Cuttack FD/S at Sankhatrasa (distributary) | 3.4 (3.3–3.7, n=9) | 5.6–7.9 | 7.3–8.4 | 17000 (n=9) | 95 (n=8) | 54000 (n=9) |
| MAH-73 | Gobari at Kendrapara U/S (distributary) | 1.3 (1.1–1.4, n=8) | 5–7.1 | 7.2–8.4 | 790 (n=8) | — | 1700 (n=8) |
| MAH-74 | Gobari at Kendrapara D/S (distributary) | 2.1 (1.9–2.3, n=8) | 5.1–8.2 | 7.3–8.2 | 1500 (n=8) | — | 3500 (n=8) |
| MAH-75 | Devi at Macchgaon (distributary) | 1.4 (1.2–1.7, n=8) | 5.6–7.3 | 7.3–8.3 | 275 (n=8) | — | 1095 (n=8) |
| MAH-76 | Kushabhadra at Bhingarpur (distributary) | 1.7 (1.6–1.8, n=9) | 5.2–8.7 | 6.6–7.7 | 790 (n=9) | — | 2400 (n=9) |
| MAH-77 | Kushabhadra at Nimapara (distributary) | 1.3 (1.2–1.3, n=9) | 5.4–8.9 | 6.7–7.9 | 330 (n=9) | — | 1300 (n=9) |
| MAH-78 | Kushabhadra at Gop (distributary) | 1.5 (1.5–1.6, n=9) | 5.6–8.6 | 6.5–7.9 | 1300 (n=9) | — | 2800 (n=9) |
| MAH-79 | Mangala at Puri U/S, Malatipatpur (distributary) | 1.2 (1.1–1.4, n=9) | 5.1–10.8 | 6.6–7.8 | 490 (n=9) | — | 2400 (n=9) |
| MAH-80 | Mangala at Puri D/S, Golasahi (distributary) | 2.6 (2.3–2.8, n=9) | 5.9–9.6 | 6.8–7.7 | 1300 (n=9) | 13 (n=9) | 4600 (n=9) |
| MAH-81 | Bhargavi at Chandanpur (distributary) | 1.9 (1.7–2.2, n=9) | 6.2–9.7 | 7–8.2 | 790 (n=9) | — | 2800 (n=9) |
| MAH-82 | Kansari at Banapur Road, near Purushottampur (coastal stream) | 1.4 (1.2–1.6, n=9) | 5.1–9.1 | 6.8–8.2 | 1300 (n=9) | — | 2800 (n=9) |
| MAH-83 | Badasankha Nadi near Langaleswar (coastal stream) | 1.8 (1.7–1.9, n=9) | 5.4–8.3 | 7.2–8.4 | 1100 (n=9) | — | 3500 (n=9) |
| MAH-84 | Ratnachira Naadi at Kumaradihi (coastal stream) | 1.3 (1.1–1.4, n=9) | 5.5–9.1 | 6.7–7.8 | 330 (n=9) | 13 (n=9) | 1700 (n=9) |
| MAH-85 | Nuna Nadi at Bijipur (coastal stream) | 1.8 (1.7–1.9, n=9) | 5.2–8.4 | 6.8–8 | 790 (n=9) | 33 (n=9) | 2800 (n=9) |
| MAH-86 | Kusumi Nadi near Tangi (coastal stream) | 1.5 (1.3–1.8, n=9) | 5.6–8.2 | 7.1–8.2 | 490 (n=9) | 39 (n=9) | 1700 (n=9) |
| MAH-87 | Sabulia Nadi near Rambha (coastal stream) | 1.8 (1.5–2.2, n=7) | 5.1–7.6 | 7.1–8.1 | 1700 (n=7) | 33 (n=7) | 4700 (n=7) |

## Cross-check: single-month MPR readings vs 2024 annual medians

BOD and FC for the 55 stations the Odisha MPRs report with a single-month
reading (Dec 2023 Annexure-6, 33 stations; Jan 2026 Annexure-6, 36 stations,
plus Jan 2026 Annexure-7(c), 19 more). Dec 2023
tributary values are Oct 2023, not December. Single-month values are
**not** comparable to annual medians — a single month can be far above or
below the year's median, and this table shows it. The Cuttack D/S case is
the clearest: FC 92,000 in Dec 2023 and 9,400 in Jan 2026 against a 2024
annual median of 2,200.

| Code | Station | BOD 2024 mean | BOD Dec 2023 | BOD Jan 2026 | FC 2024 median | FC Dec 2023 | FC Jan 2026 |
|---|---|---|---|---|---|---|---|
| MAH-50 | Ib at Sundargarh (tributary) | 1.4 | 1.3 | 1.5 | 490 | 1700 | 130 |
| MAH-51 | Ib at Jharsuguda (intake) (tributary) | 1.3 | 1.2 | 1.4 | 490 | 1300 | 790 |
| MAH-53 | Ib at Brajarajnagar (intake) D/S (tributary) | 1.7 | 1.5 | 1.7 | 330 | 1700 | 330 |
| MAH-12 | Mahanadi at Sambalpur U/S | 1.5 | — | 1.6 | 220 | — | 130 |
| MAH-13 | Mahanadi at Sambalpur D/S | 2 | 1.8 | 2.2 | 790 | 490 | 230 |
| MAH-17 | Mahanadi at Sonepur U/S (after confluence with River Ong) | 1.3 | 1.1 | 1.5 | 130 | 330 | 79 |
| MAH-18 | Mahanadi at Sonepur D/S (after confluence with River Tel) | 1.6 | 1.3 | 1.7 | 330 | 330 | 350 |
| MAH-19 | Mahanadi at Tikarpada | 1.3 | 1.4 | 1.5 | 130 | 49 | 23 |
| MAH-20 | Mahanadi at Narsinghpur | 1.2 | 1.5 | 1.4 | 330 | 1700 | 330 |
| MAH-22 | Mahanadi at Cuttack U/S | 1.8 | 1.5 | 1.5 | 1300 | 1100 | 490 |
| MAH-23 | Mahanadi at Cuttack D/S | 2.1 | 1.3 | 1.9 | 2200 | 92000 | 9400 |
| MAH-59 | Kuakhai at Bhubaneswar U/S (distributary) | 1.5 | 1.2 | 1.7 | 1700 | 2300 | 1700 |
| MAH-61 | Daya at Bhubaneswar D/S (distributary) | 3.8 | 3.8 | 4.6 | 54000 | 92000 | 160000 |
| MAH-09 | Mahanadi at Hirakud reservoir | 1.2 | — | 1.9 | 790 | — | 130 |
| MAH-52 | Ib at Brajarajnagar U/S (tributary) | 1.4 | 1.7 | 1.5 | 280 | 790 | 490 |
| MAH-69 | Kathajodi at Cuttack D/S (distributary) | 3.6 | 3.6 | 3.9 | 4900 | 7900 | 13000 |
| MAH-26 | Mahanadi at Paradeep D/S | 1.6 | 1.7 | 1.7 | 150 | 130 | 220 |
| MAH-57 | Birupa at Choudwar D/S (distributary) | 1.7 | — | 1.9 | 1300 | — | 490 |
| MAH-54 | Bheden before confluence with Ib River (tributary) | 1.2 | 1.3 | 1.6 | 140 | 330 | 490 |
| MAH-16 | Mahanadi at power channel D/S near Burla | 1.8 | — | 1.7 | 490 | — | 79 |
| MAH-15 | Mahanadi at Sambalpur FD/S at Huma | 1.3 | 1.3 | 1.8 | 490 | 1300 | 490 |
| MAH-21 | Mahanadi at Mundali | 1.5 | 2.0 | 1.5 | 790 | 490 | 1300 |
| MAH-25 | Mahanadi at Paradeep U/S | 1.2 | 1.2 | 1.6 | 135 | 110 | 130 |
| MAH-55 | Tel over road bridge (State Highway-41), Manamunda (tributary) | 1.4 | 1.2 | 1.4 | 130 | 490 | 33 |
| MAH-72 | Serua at Cuttack FD/S at Sankhatrasa (distributary) | 3.4 | 3.2 | 3.2 | 17000 | 35000 | 11000 |
| MAH-58 | Kuakhai at Bhubaneswar FU/S (distributary) | 1.3 | 1.3 | 1.5 | 490 | 1300 | 1300 |
| MAH-62 | Daya at Bhubaneswar FD/S, 2 km after confluence of Gangua Nallah with Daya (distributary) | 3.3 | 3.4 | 4.4 | 17000 | 13000 | 54000 |
| MAH-14 | Mahanadi at Sambalpur FD/S at Shankarmath | 2 | 2.2 | 1.9 | 700 | 790 | 170 |
| MAH-11 | Mahanadi at power channel U/S near Burla | 1.5 | — | 1.8 | 130 | — | 17 |
| MAH-56 | Ong at Dharuakhamma (tributary) | 1.8 | 1.1 | 1.7 | 490 | 33 | 49 |
| MAH-24 | Mahanadi at Cuttack FD/S at Gatirautapatna | 1.7 | 1.5 | 1.7 | 790 | 3300 | 330 |
| MAH-68 | Kathajodi at Cuttack U/S (distributary) | 1.3 | — | 1.7 | 330 | — | 220 |
| MAH-70 | Kathajodi at Cuttack FD/S at Mattagajpur (distributary) | 3.3 | 3.4 | 3.5 | 3300 | 4900 | 7900 |
| MAH-71 | Kathajodi at Cuttack FD/S at Kamasasan (distributary) | 1.6 | — | 1.8 | 1100 | — | 790 |
| MAH-60 | Daya at Gelapur (distributary) | 1.8 | — | 1.7 | 1300 | — | 490 |
| MAH-63 | Daya at Kanas (distributary) | 2.2 | 2.4 | 1.7 | 490 | 22000 | 4900 |
| MAH-64 | Gangua at Rajdhani, Bhubaneswar (tributary) | 5.2 | 8.3 | 7.8 | 160000 | 160000 | 160000 |
| MAH-65 | Gangua at Palasuni (tributary) | 11.7 | 12.0 | 20.0 | 160000 | 92000 | 160000 |
| MAH-66 | Gangua at Samantarapur (tributary) | 12.9 | 17.0 | 18.0 | 160000 | 160000 | 160000 |
| MAH-67 | Gangua at Vadimula (tributary) | 6.2 | 6.5 | 7.4 | 160000 | 13000 | 160000 |
| MAH-73 | Gobari at Kendrapara U/S (distributary) | 1.3 | — | 1.5 | 790 | — | 790 |
| MAH-74 | Gobari at Kendrapara D/S (distributary) | 2.1 | — | 1.6 | 1500 | — | 1700 |
| MAH-75 | Devi at Macchgaon (distributary) | 1.4 | — | 1.5 | 275 | — | 130 |
| MAH-76 | Kushabhadra at Bhingarpur (distributary) | 1.7 | — | 1.5 | 790 | — | 4900 |
| MAH-77 | Kushabhadra at Nimapara (distributary) | 1.3 | — | 1.7 | 330 | — | 3300 |
| MAH-78 | Kushabhadra at Gop (distributary) | 1.5 | — | 1.9 | 1300 | — | 7900 |
| MAH-79 | Mangala at Puri U/S, Malatipatpur (distributary) | 1.2 | — | 1.8 | 490 | — | 110 |
| MAH-80 | Mangala at Puri D/S, Golasahi (distributary) | 2.6 | 3.6 | 2.7 | 1300 | 2100 | 230 |
| MAH-81 | Bhargavi at Chandanpur (distributary) | 1.9 | — | 1.6 | 790 | — | 790 |
| MAH-82 | Kansari at Banapur Road, near Purushottampur (coastal stream) | 1.4 | — | 1.6 | 1300 | — | 1100 |
| MAH-83 | Badasankha Nadi near Langaleswar (coastal stream) | 1.8 | — | 1.4 | 1100 | — | 1100 |
| MAH-84 | Ratnachira Naadi at Kumaradihi (coastal stream) | 1.3 | — | 1.7 | 330 | — | 330 |
| MAH-85 | Nuna Nadi at Bijipur (coastal stream) | 1.8 | — | 1.6 | 790 | — | 1300 |
| MAH-86 | Kusumi Nadi near Tangi (coastal stream) | 1.5 | — | 1.5 | 490 | — | 1300 |
| MAH-87 | Sabulia Nadi near Rambha (coastal stream) | 1.8 | — | 1.5 | 1700 | — | 790 |

## Coordinate decisions

- **No coordinate substitutions were made.** All 87 coordinates are kept as
  published by CPCB NWMP 2024 (`coord_source` = "CPCB NWMP 2024 published
  station coordinates"), including the one unresolved tension below. The
  Brahmaputra-precedent substitution rule was considered and not needed:
  no published Mahanadi coordinate plots off-river or in the wrong district
  except NWMP 1845, for which no verified substitute coordinate was found.
- **NWMP 1845 (MAH-34, Seonath water supply well, Durg) — unresolved.**
  The table prints District=DURG and the name "Water Supply Well, Durg",
  but the published coordinate (21.059179, 81.040214) is the Rajnandgaon
  point, identical to NWMP 1107 (Seonath U/S Rajnandgaon). Kept as
  published and flagged in the `source` string; no verified
  Seonath-at-Durg coordinate was found to substitute. The two rows carry
  different readings (BOD means 1.9 vs 1.6; DO min 6.7 vs 6.8), so both are
  kept as distinct stations.
- **NWMP 3168 (MAH-46, Hasdeo D/S village Urga, Korba) — river mislabel.**
  The NWMP 2024 table prints River=MAHANADI for this row, but the station
  name, its coordinates (22.282751, 82.700933, on the Hasdeo at Urga,
  Korba) and the neighbouring Hasdeo stations all say Hasdeo. Treated as a
  Hasdeo station — the same class of CPCB table error as Subarnarekha
  SUB-03.
- **Duplicate coordinates, distinct rows (both kept):** NWMP 1107 / 1845
  (Seonath, same coordinate — see above) and NWMP 4991 / 4994 (Muhana
  South, same coordinate 20.27536, 86.7541; DO 6.1–6.4 vs 5.0–6.0, FC
  median 20 vs 395).
- **Kelo D/S (NWMP 1850, MAH-49):** latitude printed with 7 decimals
  (21.8278283) — kept as published.
- **Nuna / Luna name variant:** the Jan 2026 MPR lists the Bijipur point
  as "Luna"; NWMP 3912 says "Nuna Nadi at Bijipur". Not asserted to be the
  same station in the CSV.
- **Downstream ordering judgement calls:** Kharod (MAH-05) is placed
  before Sheorinarayan (MAH-06) — its coordinates (21.73353, 82.561402)
  sit ~4 km west/upstream of Sheorinarayan, and the PRS ordering agrees.
  The Hirakud power-channel stations (MAH-11 U/S Burla, MAH-16 D/S Burla)
  are placed in the main-stem sequence at their confluence points.

## Bacteriological gaps

- **14 Chhattisgarh stations have TC only — no FC, no FS** (the NWMP 2024
  bectological table lists total coliform only for them). Their `source`
  strings say so, and the trace table shows "—" for FC/FS with the TC
  median: Sihawa (1851, TC 50), Rudri reservoir U/S (1264, TC 47),
  Arang (1852, TC 48), interstate boundary (1101, TC 306), Seonath U/S
  Rajnandgaon (1107, TC 240), Seonath Mohad (3167, TC 250), Seonath Durg
  well (1845, TC 240), Seonath Jhinghri (3166, TC 1,100), Seonath Shimga
  (1266, TC 55), Kharoon village intakewell (1853, TC 58), Kharoon
  supply intakewell (1265, TC 47), Kharoon A/C (1847, TC 460), Kelo U/S
  (1849, TC 321), Kelo D/S (1850, TC 373). **Chhattisgarh has no FS at all
  in this file** — FS is published only for Odisha stations (34 rows).
- **Muhana / estuary stations (MAH-27…31, NWMP 4990–4994):** n=2 only for
  every parameter; no COD, conductivity, TDS, TC or FS published.
  MAH-27 (4992) and MAH-28 (4991) have FC n=2; MAH-29 (4994) FC median
  395 (n=2, range 250–540); MAH-30 (4990) FC median 17 (n=2); MAH-31
  (Hukitola, 4993) FC median 12 (n=2).
- **Thin-n medians:** Rajim (1099, MAH-03) FC median 4 rests on n=1;
  Kharoon B/C (1846, MAH-39) FC median 80 rests on n=1; Ong (3889,
  MAH-56) FS median 240 rests on n=1. These are single readings, not
  medians in any meaningful sense — flagged in the `source` strings.
- **Ong (3889, MAH-56):** FC range 17–160,000 and TC range 49–160,000 are
  single-month spikes against medians of 490 and 2,200.
- **Hirakund (30063, MAH-10):** BOD n=3, all three readings 1.0 mg/l;
  FC n=2, median 1,625 (450–2,800); TC median 16,500; FS n=2, median 62.
  It is also the only station in the file with a published E. coli value:
  n=1, 2 MPN/100 ml (the reporting floor) — noted here only; there is no
  E. coli column in the schema.
- **FC/FS floor:** the lowest published FC/FS value is 2 MPN/100 ml
  (e.g. Hasdeo Kohadia 3170, FC median 2, n=11; Hirakund E. coli 2) — the
  reporting floor, not a measured zero.

## The 160,000 ceiling

160,000 MPN/100 ml is the upper reporting limit of the MPN method used in
these tables. Every Gangua FC median of 160,000 means at least half the
readings hit the ceiling; the true values may be higher. The same applies
to TC medians of 160,000 (Daya D/S 1280; Gangua stations) and to the
single-month values printed as ">160000" (Dec 2023) or "160000" (Jan 2026).
Do not present 160,000 as a measured concentration — it is a censored
value. The Vadimula 2017 TC/FC maxima in the retrieved Action Plan copy
(1,600,000 / 540,000) exceed the ceiling and are garbled — not used.

## Gangua — earlier ranges (NOTES context only, never in cells)

- **OSPCB Revised Action Plan, Table-2 (2017/2018 ranges):** Rajdhani 2017
  BOD 4.1–24.0, FC 9,200–160,000; 2018 BOD 3.6–31.3, FC 54,000–160,000.
  Palasuni 2017 BOD 3.9–39.0; 2018 BOD 4.1–34.3. Samantarapur 2017 BOD
  5.9–35.0, FC 160,000–160,000; 2018 BOD 3.6–70.8, FC 54,000–160,000.
  Vadimula 2017 BOD 4.1–19.9; 2018 BOD 3.4–16.3, FC 4,900–160,000.
- **NMCG 2017 status table (Annexure-I), single values, statistic
  unstated:** Gangua Rajdhani BOD 4.2, FC 92,000, FS 110; Palasuni BOD 6.5,
  FC 160,000, FS 130; Samantarapur BOD 9.2, FC 160,000, FS 240; Vadimula
  BOD 4.5, FC 14,000, FS 49; Daya Kanti BOD 3.4, FC 22,000, FS 33; Daya
  FD/s BOD 2.6, FC 17,000, FS 79.

## Excluded: drain data (not river stations)

- **Odisha MPR Mar–Apr 2020, Annexure-2** — drain BOD/FC values
  (e.g. Gangua drains, Patia drain 17 MLD BOD 160) are for **drains**, not
  river stations. Not in this file, per the task instruction.
- **Odisha MPR Dec 2023 and Jan 2026 drain tables** — Bhubaneswar drains
  to the Gangua (14 drains, BOD up to 138, FC >160,000) and the
  Kathajodi / Daya / Mahanadi drain and STP-outlet tables are likewise
  drains and outlets, not river stations. Not in this file.
- The Gangua's pollution load is therefore visible in this file only
  through its four river stations, not through the drains that feed them.

## Discrepancies and quirks (all flagged in the per-row `source` strings)

- **Kharoon B/C–A/C label swap:** PRS 2022 Annexure I prints 1846 as
  "A/C" (max BOD 6.2) and 1847 as "B/C" (max BOD 28.5), the reverse of
  NWMP 2024's labels. Values are attached here by NWMP code; labels
  follow NWMP 2024 (1846 B/C upstream, 1847 A/C downstream, consistent
  with their coordinates).
- **NWMP 1280 (MAH-61, Daya at Bhubaneswar D/S):** PRS 2022 Annexure I
  lists this code under KUAKHAI ("River Kuakhai at Bhubaneswar D/S", max
  BOD 7.3, 2019 & 2021); NWMP 2024 lists it as Daya at Bhubaneswar D/S.
  Kept as Daya per NWMP 2024; the 7.3 maximum is recorded against the
  code with the attribution flagged, not as a Daya value.
- **Sheorinarayan (1282, MAH-06) PRS 2025 max 18 — by deduction:** the
  Kharod-to-Mand-confluence reach maximum is 18 and the other two listed
  stations are 16 (Kharod) and 13 (After Mand).
- **Kharoon PRS 2025:** B/C 10, A/C 12, stretch max 12 (III). The layout
  reading used here (B/C value on its own row, A/C 12 also the stretch
  maximum) is the consistent one.
- **Temperature minima of 2.6 °C printed for NWMP 1847 and 3167** —
  implausible for Chhattisgarh surface water; treated as a CPCB table
  error, not used (no temperature column in the schema).
- **Seonath Mohad (3167, MAH-33) conductivity 396–5,240 µmho/cm** —
  anomalous against all other Seonath stations (<700); published as
  printed.
- **BOD floored at 1.0:** minima of exactly 1.0 mg/l at many stations
  (e.g. Hasdeo 3170, all readings 1.0, n=11; all five Muhana stations) —
  read as "≤1.0", per the Subarnarekha / Periyar precedent.

## Gaps — what is not in this file

- No multi-year annual-mean series for any station; no trend for any
  station (see "Snapshots vs series").
- No FC for 14 stations (all Chhattisgarh, TC-only); no FS for any
  Chhattisgarh station; no FS for 53 of 87 stations overall.
- No 2014 values were sought or used (no Mahanadi station appears in the
  CPCB "Water Quality Status of Indian Rivers 2014" tables consulted for
  the sibling basins).
- No OSPCB monitoring series beyond the MPR Annexure-6 / Annexure-7(c)
  single months and
  the Annexure-7(a) max-BOD history was found in a usable published form;
  the "16+ OSPCB stations" in the brief are covered by the same stations
  through the MPRs, not by a separate OSPCB dataset.
- Seonath-at-Durg coordinate unresolved (NWMP 1845) — see "Coordinate
  decisions".
- No E. coli column in the schema; the single published E. coli value
  (Hirakund, n=1, 2 MPN/100 ml) is noted above only.
- No drain-load figures in this file (see "Excluded: drain data") — the
  Gangua drain load is a known, unquantified-here gap between the river
  stations and the drains feeding them.

## Files

- `water_quality.csv` — 87 rows, MAH-01…MAH-87 (this directory).
- `wq_NOTES.md` — this file.
- `build_wq_mahanadi.py` — build script (ORDER list, PRS/MPR dicts, FLAGS,
  `source_text`, validation asserts). Re-running it regenerates the CSV.
- `parse_nwmp2024_mah.py`, `nwmp2024_mahanadi_parsed.json`,
  `nwmp_mahanadi_candidates.json`, `parse_mah.log` — NWMP 2024 parsing
  inputs/outputs. The NWMP 2024 source PDFs/txts themselves live in
  `~/workspace/river-maps-vercel/data/subarnarekha/raw/` (read-only use;
  nothing was written there).
