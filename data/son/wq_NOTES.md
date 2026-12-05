# Son (Sone) — `water_quality.csv` — notes

## What this file is

22 CPCB NWMP stations on the Son (Sone) river, coded SON-01…SON-22 in
downstream order, from the origin at Amarkantak (Madhya Pradesh) to
Koilwar (Bihar), just upstream of the Ganga confluence near Maner.
By state: 13 Madhya Pradesh, 1 Uttar Pradesh (Chopan), 8 Bihar.
21 of the 22 are main-stem river stations; **SON-07 (Bansagar Canal
at Baghwar, NWMP 3852) is a canal off-take sample, not a main-stem
river sample** — it is kept because NWMP lists it under river SONE
and it is the only monitoring point in the Bansagar–Churhat reach,
but its name carries "(canal off-take sample)" and it must not be
quoted as a river reading.

- Main stem (SON-01…22 except SON-07): origin, Amarkantak →
  Chachai → Baturaghat → Jarwahi → Amlai → Devload outlet of
  Bansagar Dam → Churhat → Bhanvarsen (after the Banas confluence)
  → Kachan Dam → Chitawal → Khairpur (M.P.–U.P. boundary) → Deora
  (upstream of the Rihand confluence) → Chopan (downstream of the
  Rihand confluence) → Banjari → BRBCL water intake, Navinagar →
  Indrapuri Dam, Dehri → Dehri road bridge → Nasiriganj Dam →
  Arwal → Bahiyara → Koilwar.
  No station exists at Maner itself or at the Ganga confluence, at
  Sidhi town, at Rewa, or in the ~110 km Chopan → Banjari reach
  (the Rihand confluence to Dehri stretch is unmonitored between
  its endpoints).
- Tributaries excluded (NWMP stations on other rivers in the basin):
  the Johila at Narojabad (NWMP 1611) and the Tons at Chakghat
  (1143) and Madhavgarh (3328). The Rihand's own stations (e.g.
  Renukoot) are likewise excluded; the Rihand confluence is covered
  only by the Deora (upstream) and Chopan (downstream) stations.

**Anchor year is 2024, and every row is a snapshot, not a series**
(see "Snapshots vs series" below). `bod_earliest` = `bod_latest` =
the 2024 annual mean BOD; `do_latest` = the 2024 annual **minimum**
DO; `ph_latest` is blank on every row because NWMP 2024 publishes
only a pH min–max range, no annual mean; `fc_latest` / `fs_latest`
= the 2024 **median** faecal coliform / faecal streptococci where
published. `bod_trend` and `bod_change_pct` are blank on every row.
Only the 2024 yearly cells are filled (`bod_2024`, `do_2024`,
`fc_2024`, `fs_2024`); all other year columns are blank.

**The headline finding is the split between the two halves of the
river.** On BOD and DO the whole river is clean: every 2024 annual
mean BOD is at or below 2.8 mg/l (and all but the two n=1 stations
at or below 1.6), and the lowest annual DO minimum anywhere is
6.5 mg/l. On faecal coliform the river is two different rivers:
the Madhya Pradesh reach sits at the 2 MPN/100 ml reporting floor
at 11 of 13 stations, while **every Bihar station's FC median
(3,300–7,900 MPN/100 ml) exceeds the 2,500 bathing criterion**,
and Chopan (U.P.) is worst of all at 12,500. The Son is genuinely
low-severity on organic load — which is itself the finding — and
its problem, where it has one, is faecal contamination in the
Bihar reach, exactly where Chhath bathing happens at the Dehri,
Arwal and Koilwar ghats.

## Sources

1. **CPCB NWMP 2024 — National Water Quality Monitoring Programme
   bulletin, physicochemical + bectological tables** (the deciding
   source for every cell). Local copies used for parsing are the
   same bulletin the Tapi/Betwa files used:
   `../tapi/work/wq/raw/wq_cpcb_nwmp2024_physicochemical.pdf`
   (+ `.txt`) and `wq_cpcb_nwmp2024_bectological.pdf` (+ `.txt`).
   Parsed with the bbox-anchored parser adapted from the Betwa
   parse (`parse_nwmp2024_son.py`) → `nwmp2024_son_parsed.json`
   (22 rows), and cross-checked against the `-layout` text lines
   directly (see "Cross-checks"). Programme home: cpcb.nic.in
   (NWMP). Every row's `source` names the NWMP station code and
   the year.
2. **CPCB, "Polluted River Stretches for Restoration of Water
   Quality, 2022"** — local copy
   `../tapi/work/wq/raw/wq_cpcb_prs_2022.pdf` (+ `.txt`): state
   chapters (stretch priority + max BOD) and Annexure I (station max
   BOD, 2019 & 2021).
3. **CPCB, "Polluted River Stretches for Restoration of Water
   Quality, 2025" (September 2025, Version I)** — local copy
   `../tapi/work/wq/raw/wq_cpcb_prs_2025.pdf` (+ `.txt`): state
   tables (current stretches), Annexure II (station max BOD,
   2022–23), Annexure IX (2018 stretches not identified in 2025),
   Annexure XIV (station max BOD, 2024).
4. **Madhya Pradesh MPR March 2024** (NGT OA 673/2018, NMCG) —
   local copy in `../betwa/work/wq/raw/mp_mpr_mar2024.pdf`
   (+ `.txt`): Annexure-8, "Water Quality Status of 19 Polluted
   Rivers Stretches in M.P. – March-2024", single-month spot
   reading table (Sone station 30082 Deora listed with `*`, no
   value). URL:
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/30_Madhya%20Pradesh%20-%20MPR%20March%202024.pdf
5. **Madhya Pradesh MPR July 2026** (NGT OA 673/2018, NMCG) —
   local copy in `../betwa/work/wq/raw/mp_mpr_jul2026.pdf`
   (+ `.txt`): Annexure-VIII, "Water Quality Status of 18 Polluted
   Rivers Stretches in M.P. – July-2026", single-month spot reading
   for 3834 Chitawal (DO 9.6, BOD 1.7, TC 49, SATISFACTORY; the FC
   figure as extracted is not credible — see "Discrepancies and
   quirks"). URL:
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/22_Madhya%20Pradesh%20-%20MPR%20July%202026.pdf
6. **Bihar MPR July 2025** (NGT OA 673/2018, NMCG) — local copy
   `raw/bihar_mpr_jul2025.pdf` (+ `.txt`): the Sone remains
   Priority V on 2024 data; BOD exceeded 3 mg/l in only 2 of 93
   Sone samples in 2024; BSPCB asked CPCB (letter 18/01/2023) to
   drop the Sone from the polluted list. URL:
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/58_Bihar%20-%20MPR%20July%202025.pdf
   Also in this MPR: Dehri on Sone I&D + STP 21.0 MLD (8% physical
   progress, due July 2026) and Arwal I&D + STP 3.50 MLD (DPR
   submitted to NMCG) — STP facts, recorded here only as context.
7. **Bihar State Pollution Control Board, "Water Quality Status
   under NWMP — July 2025"** — single-month spot readings for all
   8 Bihar Son stations (sampling dates 07–16/07/2025), read from
   the board's published sheet as indexed text:
   https://bspcb.bihar.gov.in/NWMP_July_2025.pdf — **no local copy
   could be downloaded in this session** (direct fetch timed out
   twice), so these eight values are recorded in the per-row
   `source` strings and in "Cross-checks" only, and are flagged
   there as indexed-text readings.
8. **CPCB, "Location of Water Quality Monitoring Stations —
   Madhya Pradesh"** (cpcb.nic.in, NWMP station list): station
   vintage — Chachai (1142) monitoring since 1/1/1980, Amlai
   (1371) since 1/1/1990, Origin Amarkantak (1610) and Devload
   (1612) since 6/1/2001.
9. **"Study of physico-chemical characteristics of Sone river
   water in Dehri-on-Sone area of Bihar, India" (IJMER, Vol. 13,
   Issue 11(1), November 2024)** — 12-month study, March 2023 to
   March 2024, 5 sampling stations around Dehri (Indrapuri Barrage,
   Jharkhandi Mandir, Bal Govind Bigha, Shiv Gang, Pali), BOD
   3.9–5.0 mg/l. NOTES context only — see "The Dehri discrepancy".
   URL: http://s3-ap-southeast-1.amazonaws.com/ijmer/pdf/volume13/volume13-issue11%281%29/4.pdf
10. **CPCB Real-Time Water Quality Monitoring Stations (PIB,
    17 July 2014)** — the 13-station RTWQMS list of 2014 (Ganga,
    Yamuna, Ramganga, Gomti) contains **no Son station**; and
    **Hawapani Foundation, "Reading the River"**
    (https://www.hawapani.org/reading-the-river/) — the ~40-station
    Namami Gange automatic network "includes the Son", but the
    page's map is JavaScript-rendered and exposes no Son station
    name, location or vintage in fetched text. The real-time
    station on the Son is therefore **not established** — see
    "Gaps".

## The n=1 stations — READ THIS FIRST

Two stations rest on a **single NWMP 2024 sample each**, so their
"annual mean" is one reading, not a mean:

| Station | BOD "mean" | What it is | Consequence |
|---|---|---|---|
| SON-10, Kachan Dam (3836) | 2.8 mg/l | single sample (n=1; temp 29.9, DO 6.5, pH 8.62, COD 16, FC 2, TC 49 — every field is one reading) | The file's worst BOD figure. Do NOT quote "the Son's worst BOD is 2.8 mg/l" without "from a single sample". |
| SON-11, Chitawal (3834) | 2.3 mg/l | single sample (n=1; temp 26.5, DO 7.5, pH 8.41, COD 20, FC 2, TC 75) | The file's second-worst BOD figure, and the station behind the current Priority IV stretch. Same caveat. |

The honest ranking on properly sampled stations (n≥4) is: **1.6
mg/l** at Banjari (3121), Indrapuri Dam (2556), Dehri road bridge
(4298) and Arwal (4913) — all Bihar — then 1.5 at Chachai, Baturaghat,
Jarwahi, Bahiyara and Koilwar. The per-row `source` strings on
SON-10 and SON-11 say "single reading (n=1), NOT a true annual
mean" in place of "annual mean". The PRS 2025 maximum of 7 mg/l at
Chitawal (2022–23) comes from a period when the station was sampled
more than once; the 2024 Annexure XIV maximum of 2.3 mg/l is the
same single reading as the NWMP "mean".

## The Dehri discrepancy

An independent study disagrees with the NWMP annual means at
Dehri — and its own numbers are internally inconsistent, so neither
side is taken as the winner:

- **NWMP 2024 (this file):** annual mean BOD 1.6 mg/l at both
  Indrapuri Dam (2556, n=12, range 1.0–4.2) and the Dehri road
  bridge (4298, n=12, range 1.0–2.4).
- **IJMER, November 2024 (Mar 2023–Mar 2024, 5 stations around
  Dehri):** BOD 4.2 (Indrapuri Barrage), 4.8 (Jharkhandi Mandir),
  4.5 (Bal Govind Bigha), 5.0 (Shiv Gang), 3.9 (Pali) mg/l — all
  above the 3 mg/l bathing criterion, where the NWMP means are
  below it. The study concludes the water "is not highly polluted,
  but there is an indication of increasing pollutant due to
  anthropogenic activities".
- **Why the study is not used in any cell:** its reported COD
  (2.16–2.31 mg/l) is *below* its own BOD (3.9–5.0 mg/l) at every
  station, which is physically impossible (COD ≥ BOD always), so
  at least one of its two columns is wrong; no sampling dates, n=
  or laboratory are stated in the text seen; and its five stations
  are not NWMP stations, so no station-to-station match exists.
  Its BOD range is recorded here and in the SON-17/SON-18 `source`
  strings as NOTES context only.

## The brief's "BOD ~4.3" — not found

The brief's "CPCB Priority IV–V (BOD ~4.3 in older data)" does not
match any figure in the sources used. The closest published figures
are: **4.2 mg/l**, the 2024 BOD maximum at Indrapuri Dam (NWMP
2024 range max; also the Sone's worst station BOD in the Swechha /
RiverWatch compilation of NWMP data, listed as 4.2 mg/l, 1.4× the
bathing limit); and **4.0 mg/l**, the PRS 2022 station maxima at
Koilwar (1075) and Chopan (30081). The brief's ~4.3 is within 0.1
mg/l of the 4.2 maximum and is most plausibly a rounding or memory
of it — but 4.3 itself is not recorded anywhere in this file as a
measured value. Priority IV–V itself verifies: see "Worst stretch".

## Headline numbers (NWMP 2024 unless stated)

- **Worst by BOD (2024 annual mean): Son on Kachan Dam (SON-10)
  — 2.8 mg/l (n=1 — single reading, see above).** Next: Chitawal
  (SON-11) 2.3 (n=1). Worst on properly sampled stations (n≥4):
  1.6 mg/l at four Bihar stations (Banjari, Indrapuri, Dehri
  bridge, Arwal). **No station's 2024 annual mean exceeds the
  3 mg/l bathing criterion.** The cleanest stations are the origin
  at Amarkantak (SON-01) 1.0 (n=9, range 1.0–1.1, at the reporting
  floor) and the Bansagar Canal sample (SON-07) 1.2 (n=3).
- **Worst by BOD maximum (2024): Indrapuri Dam (SON-17) —
  4.2 mg/l**, then Arwal (SON-20) 3.3, Bahiyara (SON-21) 2.9,
  Kachan Dam (SON-10) 2.8, Chopan (SON-14) 2.7. Worst by BOD
  maximum ever recorded in the sources used: Chitawal 7 mg/l
  (2022–23, PRS 2025 Annexure II), then Deora 6.1 (2019 & 2021,
  PRS 2022 Annexure I).
- **Worst by FC (2024 median): Son at road bridge, Chopan
  (SON-14) — 12,500 MPN/100 ml** (n=4, range 2–330,000). Next:
  Bahiyara (SON-21) 7,900 (n=10, range 2,400–22,000); Dehri road
  bridge (SON-18) 7,450 (n=12, range 17–54,000); Indrapuri Dam
  (SON-17) 5,150 (n=12, range 45–54,000); Banjari, Nasiriganj,
  BRBCL and Koilwar 4,900 each; Arwal 3,300 (n=12, range
  490–54,000); Deora (SON-13) 2,000 (n=4, range 2–490,000).
  **Every Bihar station (8/8) and Chopan exceed the 2,500
  MPN/100 ml bathing criterion on their FC median; every Madhya
  Pradesh station except Deora sits at the 2 MPN/100 ml reporting
  floor.** The Chopan and Deora medians are thin (n=4, ranges
  spanning five orders of magnitude) — see "Bacteriological gaps".
- **Lowest DO minima:** Arwal (SON-20) **6.5 mg/l** and Kachan Dam
  (SON-10) 6.5 (n=1); origin Amarkantak (SON-01) 6.7; Baturaghat
  (SON-03) 6.7; Nasiriganj (SON-19) 6.8. **No station falls below
  the 4 mg/l DO criterion on its annual minimum** — the lowest in
  the file, 6.5, is 2.5 mg/l above it. Bahiyara (SON-21) keeps DO
  ≥ 7.8 mg/l all year.
- **pH:** the only annual maximum above the 8.5 bathing upper
  limit is the n=1 single reading at Kachan Dam, 8.62; Chitawal's
  8.41 (also n=1) is below it. Every properly sampled station keeps
  pH max ≤ 8.34. Lowest pH minimum: origin Amarkantak 6.54 (no
  station below the 6.5 lower limit).
- **BOD above the 3 mg/l criterion (annual mean): 0 of 22
  stations.** FC above the 2,500 criterion (median): 9 of 22
  (all 8 Bihar stations + Chopan); 13 of 22 at or below it, 11 of
  them at the reporting floor.
- Sample sizes (BOD n): n=12 for 5 stations (2556, 3121, 3128,
  4298, 4913); n=11 for 3 (1075, 4407, 3327); n=10 for 4 (3127,
  1142, 1371, 3846); n=9 for 2 (1610, 1612); n=5 for 2 (3329,
  3851); n=4 for 3 (4604, 30082, 30081); n=3 for 1 (3852); n=1
  for 2 (3834, 3836). FC n matches BOD n at every station except
  1610 (FC n=8, BOD n=9).

## Snapshots vs series

All 22 rows are **2024 annual snapshots**. There is no multi-year
annual-mean series for any station in this file, so `bod_trend`
and `bod_change_pct` are blank on every row and no trend was
computed.

What looks like a time series, and is not:

- **PRS station maxima** (2019 & 2021 in PRS 2022; 2022–23 in PRS
  2025 Annexure II; 2024 in PRS 2025 Annexure XIV) are *maxima*,
  not annual means, and are recorded in the `source` string only —
  never in a per-year cell. A maximum cannot be compared with an
  annual mean.
- **MPR / BSPCB single-month readings** (MP MPR Mar 2024 & Jul
  2026; BSPCB NWMP July 2025) are monthly spot values, recorded
  in the `source` string only — never in a per-year cell. A single
  month is not an annual mean and a single-month FC is not an
  annual median.
- **The Dehri study's BOD 3.9–5.0 mg/l** (Mar 2023–Mar 2024) is a
  different study's range over five non-NWMP stations; it is
  recorded in NOTES and in the SON-17/SON-18 `source` strings
  only — never in a cell.

## Worst station

- **By BOD (2024 annual mean): Kachan Dam (SON-10)** — 2.8 mg/l
  (n=1, single reading); PRS 2025 has no entry for this station.
- **By BOD on properly sampled stations (n≥4): four Bihar
  stations tied at 1.6 mg/l** — Banjari (SON-15), Indrapuri Dam
  (SON-17), Dehri road bridge (SON-18), Arwal (SON-20).
- **By BOD maximum (2022–23): Chitawal (SON-11)** — 7 mg/l;
  2024 "mean" 2.3 (n=1), 2024 max 2.3.
- **By BOD maximum (2019 & 2021): Deora (SON-13)** — 6.1 mg/l;
  2024 annual mean 1.3 (n=4), 2024 max 2.2.
- **By FC (2024 median): Chopan (SON-14)** — 12,500 MPN/100 ml
  (n=4, range 2–330,000); TC median 35,000 (n=4, range
  6,800–1,300,000). Thin median — see "Bacteriological gaps".
- **By DO: Arwal (SON-20) and Kachan Dam (SON-10)** — annual
  minimum 6.5 mg/l (2024); Arwal BOD mean 1.6 (max 3.3).

## Worst stretch (year by year)

CPCB PRS is the current classification throughout; the MP MPRs'
own "SATISFACTORY" labels are single-month judgements, not
stretch priorities. The Bihar MPR's Priority V for the Sone is
its reading of the 2024 data, consistent with PRS 2025 having no
Bihar Sone stretch at all.

| Stretch | PRS 2018 | PRS 2022 | PRS 2025 (current) |
|---|---|---|---|
| **Son, Chitawal near road bridge, Chitrangi (MP)** | — (2018 stretch was "along Amlai", III) | — (not listed; the MP stretch was "along Deora", IV, max 6.1) | **IV** (max 7 at 3834, 2022–23) |
| **Son, along Deora (MP)** | — | **IV** (max 6.1 at 30082) | — (not re-identified; Annexure IX lists the 2018 form "along Amlai" as superseded by the Chitawal stretch) |
| **Son, Koelwar (Bihar)** | — (not listed in 2018; added on 2019 & 2021 data, per Bihar MPR July 2025) | **V** (max 4.0 at 1075) | — (not re-identified; Bihar MPR July 2025 still calls the Sone Priority V on 2024 data) |
| **Son, along Chopan (UP)** | — | **V** (max 4.0 at 30081) | — (not re-identified) |

**The worst stretch in the basin by current CPCB priority is the
Son at Chitawal near road bridge, Chitrangi (Priority IV)** — the
only Sone stretch in PRS 2025, and the stretch that carries the
7 mg/l maximum. Its priority history is III ("along Amlai", 2018)
→ IV ("along Deora", 2022) → IV ("Chitawal near road bridge",
2025): the stretch location moved downstream as the maximum moved
from Amlai/Deora to Chitawal. The Koilwar and Chopan stretches
both dropped out of PRS 2025 — the Bihar board had already asked
CPCB (letter 18/01/2023) to drop the Sone from the polluted list,
on the grounds that BOD exceeded 3 mg/l only once in 2019 & 2021;
on 2024 data it exceeded 3 mg/l in only 2 of 93 Sone samples.

## Per-station trace — NWMP 2024 annual statistics

BOD = annual mean mg/l (range, n). DO = annual min–max mg/l. pH =
published range only (no annual mean). FC / FS / TC = median
MPN/100 ml (n). "—" = not published. BOD minima of exactly 1.0
are a reporting floor — read as "≤1.0". FC/FS medians of exactly 2
are the reporting floor — read as "≤2".

| Code | Station | BOD mean mg/l (range, n) | DO min–max mg/l | pH range | FC median MPN/100 ml (n) | FS median (n) | TC median (n) |
|---|---|---|---|---|---|---|---|
| SON-01 | Son at origin, Amarkantak | 1.0 (1.0–1.1, n=9) | 6.7–6.9 | 6.54–7.39 | 2 (n=8) | — | 4 (n=9) |
| SON-02 | Son at Chachai | 1.5 (1.2–1.7, n=10) | 6.8–8.0 | 7.05–7.94 | 2 (n=10) | 2 (n=1) | 37 (n=10) |
| SON-03 | Son at Baturaghat, Amlai | 1.5 (1.1–1.8, n=11) | 6.7–7.5 | 7.16–8.12 | 2 (n=11) | 2 (n=1) | 43 (n=11) |
| SON-04 | Son at Jarwahi, Shahdol | 1.5 (1.0–2.3, n=10) | 6.8–8.0 | 6.75–8.32 | 2 (n=10) | — | 41 (n=10) |
| SON-05 | Son at Amlai | 1.4 (1.2–1.8, n=10) | 6.9–7.9 | 6.94–8.04 | 2 (n=10) | — | 42 (n=10) |
| SON-06 | Son at Devload outlet, Bansagar Dam | 1.4 (1.0–1.7, n=9) | 6.9–7.9 | 7.28–7.89 | 2 (n=9) | — | 37 (n=9) |
| SON-07 | Bansagar Canal at Son River, Baghwar (canal sample) | 1.2 (1.0–1.3, n=3) | 7.2–7.4 | 7.67–8.22 | 2 (n=3) | 2 (n=3) | 40 (n=3) |
| SON-08 | Son at Churhat, Sidhi | 1.4 (1.2–1.6, n=5) | 7.0–7.6 | 7.22–7.83 | 2 (n=5) | 2 (n=5) | 47 (n=5) |
| SON-09 | Son near Bhanvarsen road bridge | 1.3 (1.2–1.4, n=5) | 7.2–7.7 | 7.16–7.92 | 2 (n=5) | 2 (n=5) | 46 (n=5) |
| SON-10 | Son on Kachan Dam, Singrauli | 2.8 (2.8–2.8, n=1) | 6.5–6.5 | 8.62–8.62 | 2 (n=1) | — | 49 (n=1) |
| SON-11 | Son at Chitawal, Chitrangi | 2.3 (2.3–2.3, n=1) | 7.5–7.5 | 8.41–8.41 | 2 (n=1) | — | 75 (n=1) |
| SON-12 | Son at Khairpur (Kudheri), M.P.–U.P. boundary | 1.3 (1.2–1.4, n=4) | 7.0–7.7 | 7.31–8.09 | 2 (n=4) | 2 (n=4) | 42 (n=4) |
| SON-13 | Son upstream towards Deora | 1.3 (1.0–2.2, n=4) | 7.5–9.8 | 7.45–8.31 | 2000 (n=4) | — | 4500 (n=4) |
| SON-14 | Son at road bridge, Chopan | 1.4 (1.0–2.7, n=4) | 7.0–10.2 | 7.12–8.34 | 12500 (n=4) | — | 35000 (n=4) |
| SON-15 | Son at Banjari, Rohtas | 1.6 (1.0–2.6, n=12) | 7.2–10.5 | 7.12–7.8 | 4900 (n=12) | 49 (n=5) | 7000 (n=12) |
| SON-16 | Son at BRBCL intake, Navinagar | 1.3 (1.0–2.0, n=11) | 7.1–9.6 | 7.3–7.95 | 4900 (n=11) | 43 (n=5) | 7000 (n=11) |
| SON-17 | Son at Indrapuri Dam, Dehri | 1.6 (1.0–4.2, n=12) | 7.2–9.3 | 7.34–7.98 | 5150 (n=12) | 23 (n=5) | 8100 (n=12) |
| SON-18 | Son at road bridge, Dehri-on-Sone | 1.6 (1.0–2.4, n=12) | 7.2–9.8 | 7.09–7.84 | 7450 (n=12) | 2 (n=5) | 13500 (n=12) |
| SON-19 | Son at Nasiriganj Dam | 1.4 (1.0–2.2, n=12) | 6.8–9.5 | 7.3–7.83 | 4900 (n=12) | 2 (n=5) | 7900 (n=12) |
| SON-20 | Son at Arwal near Balughat | 1.6 (1.1–3.3, n=12) | 6.5–10.2 | 7.03–7.8 | 3300 (n=12) | 2 (n=5) | 5950 (n=12) |
| SON-21 | Son at Bahiyara, Bhojpur | 1.5 (1.0–2.9, n=10) | 7.8–8.9 | 7.23–7.84 | 7900 (n=10) | 2 (n=5) | 15000 (n=10) |
| SON-22 | Son at Koilwar near Mandir | 1.5 (1.0–2.4, n=11) | 7.3–8.6 | 7.29–7.65 | 4900 (n=11) | 2 (n=3) | 7900 (n=11) |

COD (annual mean mg/l, n, range) and other parameters, from NWMP
2024 physicochemical table — in the per-row `source` strings;
summarised here because COD is the best industrial-effluent signal
in the file:

| Code | COD mean (range, n) | Conductivity min–max umho/cm | Turbidity min–max mg/l | TDS min–max mg/l |
|---|---|---|---|---|
| SON-01 | 5.0 (5–5, n=9; std not published) | 178–1894 | 2.2–4.3 | 158–182 |
| SON-02 | 12.7 (9.6–20, n=10) | 211–2484 | 3.1–68.4 | 177–266 |
| SON-03 | 19.6 (9.6–30, n=11) | 241–4362 | 4.9–71.6 | 20.7–272 |
| SON-04 | 13.7 (9.6–20, n=10) | 213–409 | 3.2–64.2 | 180–229 |
| SON-05 | 10.8 (9.4–19.2, n=10) | 219–4136 | 4.3–72.6 | 183–288 |
| SON-06 | 9.7 (9.6–10, n=9) | 191–414 | 3.6–41 | 167–223 |
| SON-07 | 9.5 (8–10.5, n=3) | 279–316 | 2–8 | 254–278 |
| SON-08 | 10.0 (9.6–10.5, n=5) | 292–474 | 4–28 | 261–396 |
| SON-09 | 10.3 (8.82–12.6, n=5) | 298–368 | 3–29 | 290–304 |
| SON-10 | 16.0 (16–16, n=1; std not published) | 492–492 | 7.76–7.76 | 31–31 |
| SON-11 | 20.0 (20–20, n=1; std not published) | 590–590 | 2.9–2.9 | 398–398 |
| SON-12 | 9.3 (8–10, n=4) | 288–592 | 3–32 | 261–387 |
| SON-13 | 7.9 (5–14.7, n=4) | 117–258 | 6.4–14 | 71–171 |
| SON-14 | 7.5 (5–14.6, n=4) | 128–260 | 4.4–12 | 81–160 |
| SON-15 | 17.5 (5–36, n=12) | 123–426 | 6.4–367.5 | 96.6–326 |
| SON-16 | 13.5 (5–28, n=11) | 104–375 | 5.9–350 | 95.4–170 |
| SON-17 | 13.8 (5–32, n=12) | 116–390 | 7.6–307.5 | 90.8–312 |
| SON-18 | 15.8 (5–28, n=12) | 111–310 | 6.9–311 | 97.4–168 |
| SON-19 | 16.5 (5–48, n=12) | 113–360 | 5.1–458.5 | 96–346 |
| SON-20 | 14.1 (5–24, n=12) | 135–390 | 7.3–358 | 106–222 |
| SON-21 | 14.0 (5–36, n=10) | 180–280 | 16.3–235 | 112–218 |
| SON-22 | 14.5 (5–28, n=11) | 141–253 | 10.2–265 | 88–214 |

The COD signal is flat and low everywhere (means 5.0–20.0 mg/l,
no station above 20) — there is no Mandideep-style industrial
hotspot in this basin. The highest means are the two n=1 stations
(Chitawal 20.0, Baturaghat 19.6) and Banjari 17.5. Turbidity maxima
are high in the Bihar reach (235–458.5 mg/l) against 2.9–72.6 in
the MP reach — a monsoon-sediment signal, not an effluent one.

## Cross-checks

### PRS 2025 Annexure XIV (2024 max BOD) vs NWMP 2024 maxima

Annexure XIV lists only one Sone station — Chitawal (3834), max
2.3 mg/l — and it equals the NWMP 2024 maximum exactly. The build
script asserts this equality.

### PRS 2025 Annexure II (2022–23 max BOD) — Chitawal only

Annexure II likewise lists only 3834 for the Sone (max 7 mg/l,
2022–23). No Bihar or UP Sone station appears in Annexure II or
XIV — consistent with the Koilwar and Chopan stretches having
dropped out of PRS 2025.

### BSPCB July 2025 single-month spots vs NWMP 2024 annuals

Single-month spot values (NOT annual means) for the eight Bihar
stations, all in July 2025 (monsoon month):

| Station | Jul 2025 spot (DO / pH / BOD / FC / TC) | NWMP 2024 annual (DO min / BOD mean / FC median / TC median) |
|---|---|---|
| 3127 Bahiyara (07/07) | 8.3 / 7.47 / 1.4 / 2400 / 3500 | 7.8 / 1.5 / 7900 / 15000 |
| 1075 Koilwar (07/07) | 8.1 / 7.66 / 1.2 / 2200 / 9200 | 7.3 / 1.5 / 4900 / 7900 |
| 4298 Dehri bridge (15/07) | 8.2 / 7.49 / 2.2 / 1300 / 3500 | 7.2 / 1.6 / 7450 / 13500 |
| 4913 Arwal (15/07) | 8.2 / 7.38 / 2.0 / 1700 / 2800 | 6.5 / 1.6 / 3300 / 5950 |
| 2556 Indrapuri (15/07) | 8.4 / 7.27 / 1.4 / 3500 / 5400 | 7.2 / 1.6 / 5150 / 8100 |
| 3121 Banjari (15/07) | 8.3 / 7.48 / 1.7 / 1700 / 2800 | 7.2 / 1.6 / 4900 / 7000 |
| 3128 Nasiriganj (15/07) | 8.3 / 7.4 / 2.3 / 2400 / 3500 | 6.8 / 1.4 / 4900 / 7900 |
| 4407 BRBCL (16/07) | 8.0 / 7.44 / 2.3 / 2200 / 3500 | 7.1 / 1.3 / 4900 / 7000 |

Spot BODs (1.2–2.3) sit close to the 2024 annual means (1.3–1.6)
at the same stations — consistent, but a single month is not an
annual mean and is never used as one. Spot FCs (1,300–3,500) run
*below* the 2024 annual medians (3,300–7,900) at every station —
consistent with monsoon dilution in July, and a reminder that a
July spot FC is not an annual median. E. coli spot values (790–
1,700) are recorded in the per-row `source` strings where the
sheet's FC/TC/E. coli triple is unambiguous; for 4298 (Dehri
bridge) the E. coli figure sits displaced in the row extraction
and is NOT recorded — see "Discrepancies and quirks".

### MP MPR single-month readings vs NWMP 2024

- 3834 Chitawal, MP MPR Jul 2026: spot DO 9.6, BOD 1.7, TC 49,
  SATISFACTORY — against the NWMP 2024 single reading (DO 7.5,
  BOD 2.3, TC 75). Both are single readings; neither is an annual
  statistic. The FC figure as extracted ("1.8") is not recorded —
  see "Discrepancies and quirks".
- 30082 Deora, MP MPR Mar 2024: listed with `*` (no value
  published) — the board does not monitor this CPCB station.

## Coordinate decisions

- **No coordinate substitutions were made.** All 22 coordinates
  are kept as published by CPCB NWMP 2024 (`coord_source` =
  "CPCB NWMP 2024 published station coordinates"), including the
  two tensions below.
- **NWMP 3836 (SON-10, Kachan Dam) — latitude.** NWMP 2024
  prints (24.161817, 82.385269), which falls in the Singrauli
  coalfield ~45 km south of the Son main stem (which runs at
  ~24.5–24.6N through Singrauli) and ~35 km south of Chitawal.
  The station name ("RIVER SONE ON KACHAN DAM NEAR IMILYA NORTH
  COAL MINES") suggests a dam reservoir on a tributary or a
  coalfield water body rather than the main stem, but NWMP's river
  column prints SONE and no better location is published, so the
  row is kept as printed, ordered by longitude just before
  Chitawal, and flagged in the `source` string and here. If the
  Kachan Dam location is ever resolved to a tributary, this row
  should be reclassified like the Johila/Tons exclusions.
- **NWMP 3852 (SON-07, Bansagar Canal) — what it is.** NWMP
  prints "BANSAGAR CANAL AT SON RIVER, WATER SAMPLE AT BAGHWAR
  VILLAGE, NEAR TOLL PLAZA" with river column SONE. It is a canal
  off-take sample, kept for coverage of the Bansagar–Churhat reach
  and labelled as such in the station name.
- **NWMP 3121 / 4407 (SON-15 / SON-16, Banjari / BRBCL) — order.**
  Banjari (24.671905, 84.010068) is listed before the BRBCL intake
  (24.711145, 84.055974) by longitude; the order between these two
  Dehri-reach stations is approximate — they are ~5 km apart and
  the river meanders between them.
- **NWMP 3834 / 4604 (SON-11 / SON-12, Chitawal / Khairpur) —
  paired stations ~1.5 km apart.** Chitawal (24.549617,
  82.351214) and Khairpur (24.563335, 82.355044). Both are kept:
  the two rows carry different readings (BOD "means" 2.3 on n=1
  vs 1.3 on n=4; FC medians 2 vs 2; TC medians 75 vs 42).
- **Downstream ordering, general:** follows the river's
  west-to-east course (Amarkantak 22.66N, 81.77E → Koilwar
  25.58N, 84.80E). The Son rises at Amarkantak, flows north-east
  through Shahdol/Sidhi, east past Singrauli, then north-east
  through Chopan and Dehri to the Ganga near Maner.
- **State assignments** follow NWMP 2024 as printed: Madhya
  Pradesh for SON-01…13, Uttar Pradesh for SON-14 (Chopan),
  Bihar for SON-15…22. The NWMP sub-basin column prints SONE for
  most stations but TONS (MP) for 3329 (Churhat) and GANGA for
  3851 (Bhanvarsen) — administrative groupings, not different
  rivers; both are on the Son main stem and are kept as such.
  NWMP 2024 also prints the district of 3834/3836 as SINGRAULI
  and of 4604 as SIDHI, kept as printed.

## Bacteriological gaps

- **FC sits at the reporting floor across the whole MP reach.**
  FC median is 2 MPN/100 ml at 11 of 13 MP stations, and its full
  range is 2–2 at all 11 — read as "≤2", not as a measured
  concentration. Only Deora (2000) breaks the pattern in MP.
  FC is effectively uninformative upstream of Deora in 2024.
- **Thin-n medians — the two worst FC figures:** Chopan (30081,
  SON-14) FC 12,500 rests on n=4 readings spanning 2–330,000
  MPN/100 ml — the median is dominated by extreme readings and
  must not be read as a typical value; TC median 35,000 (n=4,
  range 6,800–1,300,000) tells the same story. Deora (30082,
  SON-13) FC 2,000 rests on n=4 (2–490,000); TC 4,500 (n=4,
  2,000–2,200,000). These are thin medians, flagged in the
  `source` strings and here. The Bihar FC medians, by contrast,
  rest on n=10–12 with ranges that stay in the thousands — they
  are the solid figures in this file.
- **FS sits at the reporting floor almost everywhere.** FS median
  is 2 MPN/100 ml at 11 of the 14 stations where FS is published,
  and its full range is 2–2 at 9 of them — read as "≤2". The
  exceptions are the three Dehri-reach stations where FS is
  genuinely elevated: Banjari 49 (n=5, range 2–110), BRBCL 43
  (n=5, range 2–540), Indrapuri 23 (n=5, range 2–79). FS is not
  published at all for 8 stations (1610, 1371, 1612, 3846, 3834,
  3836, 30082, 30081).
- **FS n=1 medians:** Chachai (1142) and Baturaghat (3327) FS
  medians of 2 rest on a single reading each — not medians in any
  meaningful sense; recorded as published, flagged here.
- **E. coli:** published for 14 stations (all 8 Bihar stations
  plus Chachai, Baturaghat, Churhat, Bhanvarsen, Baghwar,
  Khairpur). Bihar E. coli medians run 790–9,400 MPN/100 ml
  (Indrapuri 9,400, n=5, range 20–24,000; Banjari 7,900; Dehri
  bridge 4,900; BRBCL 3,300; Arwal 3,300; Nasiriganj 2,300;
  Koilwar 1,300; Bahiyara 790). MP E. coli medians are all 2
  (the floor) except none above it. Noted in the per-row `source`
  strings; there is no E. coli column in the schema.
- **No FC gap of the Mahanadi kind:** every Son station has an
  FC median published (22/22).

## Discrepancies and quirks (all flagged in the per-row `source` strings)

- **MP MPR Jul 2026 FC "1.8" (3834 Chitawal):** the annexure's
  FC column reads "1.8" for the Sone row — and identically "1.8"
  for the Mahi, Mandakini and Parwati rows of the same table.
  An FC of 1.8 MPN/100 ml is below the 2 MPN/100 ml reporting
  floor and cannot be a real FC value; the likeliest explanation
  is an extraction artefact (e.g. 18 with a displaced decimal).
  FC is therefore NOT recorded for this reading in the `source`
  string; DO 9.6, BOD 1.7 and TC 49 are recorded. The Betwa rows
  in the same annexure read normally (FC 21–33), so the artefact
  is confined to a block of rows.
- **BSPCB NWMP July 2025 column displacement (4298 Dehri
  bridge):** the sheet's FC/TC/E. coli triple for this station
  reads "1300 3500" after the station line, with "790" sitting in
  an earlier fragment ("221 4.5 790"). FC 1300 and TC 3500 are
  recorded; the 790 is NOT recorded as E. coli because its
  position in the extraction is ambiguous. All other seven Bihar
  stations carry a clean FC/TC/E. coli triple.
- **Conductivity anomalies (published as printed):** Baturaghat
  (3327) max 4,362 umho/cm; Amlai (1371) max 4,136; Chachai
  (1142) max 2,484; origin Amarkantak (1610) max 1,894 — all far
  above the neighbouring stations (all <600 except Chitawal 590
  and Khairpur 592). No explanation is published in the bulletin.
  The same stations' TDS maxima stay ordinary (266–288 mg/l),
  so the conductivity spikes do not track TDS.
- **TDS minimum 20.7 mg/l at Baturaghat (3327):** anomalously low
  against every neighbouring station (all >150 mg/l minimum) and
  against the station's own TDS max (272) — published as printed.
- **TDS single reading 31 mg/l at Kachan Dam (3836):** the n=1
  station's only TDS value, far below the basin's typical
  150–400 mg/l — a single reading, flagged with the station.
- **BOD floored at 1.0:** minima of exactly 1.0 mg/l at 13 of 22
  stations — read as "≤1.0", per the Betwa/Subarnarekha precedent.
- **COD standard deviation blank:** NWMP 2024 publishes no COD
  std for 1610, 3834 and 3836 (COD mean 5.0, 20.0 and 16.0, all
  with min=max); recorded as "std not published" in the `source`
  strings.
- **"SONE" vs "SON" in PRS 2025:** Annexure II line "42. ASSAM
  SON 4.3 V" is a different river (the Son in Assam) — not this
  river, and not the source of any figure in this file.
- **NWMP 2024 name wraps:** the parser's raw name strings carry
  fragments of neighbouring rows (a known `-layout` artefact also
  seen in the Tapi/Betwa parses); station names in the CSV are the
  cleaned NWMP names, and the numbers were verified against the
  `-layout` text lines directly.
- **Bihar MPR text extraction is garbled in places** (e.g. "2ot9
  & 2O2t" for "2019 & 2021"); the Sone sentences quoted in this
  file were read against the parallel Gandak/Kohra sentences in
  the same paragraph, which carry the same structure with intact
  dates.

## Gaps — what is not in this file

- No multi-year annual-mean series for any station; no trend for
  any station (see "Snapshots vs series").
- **No NWMP 2023 bulletin was parsed: it was NOT retrievable in
  this session.** CPCB's NWMP Data 2023 page
  (https://cpcb.gov.in/nwmp-data-2023/) lists "Water Quality of
  Rivers – 2023" for download at
  https://cpcb.gov.in/wqm/2023/WQuality_River-Data-2023.pdf, but
  the fetch of that PDF timed out in the Betwa session and was not
  retried here. A NWMP 2023 parse would (a) verify the 7 mg/l
  maximum at Chitawal against the underlying annual data, (b)
  supply 2023 annual means — the missing half of a genuine
  two-year series — and (c) give the n=1 stations (3834, 3836) a
  second year of data. This is the single most valuable follow-up
  for this layer.
- **No real-time station located.** Hawapani confirms the CPCB
  Namami Gange automatic network includes the Son, and the 2014
  PIB list of 13 RTWQMS has no Son station, but no public source
  found in this session names the Son RT station's location or
  vintage. It is NOT a row in this file. The live-browser check
  that would settle it is the CPCB/Hawapani real-time dashboard
  (hawapani.org/reading-the-river, map is JavaScript-rendered).
- No NWMP 2024 station at Maner or at the Ganga confluence (the
  downstream-most station is Koilwar, SON-22); no station at
  Sidhi town, at Rewa, or anywhere in the ~110 km Chopan →
  Banjari reach; no station on the Rihand itself at its
  confluence (Deora is upstream of it, Chopan downstream).
- No local copy of the BSPCB NWMP July 2025 sheet (direct
  download timed out twice); its eight Sone readings are recorded
  from the indexed read only (see "Sources" item 7).
- No MPPCB bio-monitoring figures in any cell: the MPPCB "Bio
  Monitoring of River Sone of Madhya Pradesh 2021-22" (12 sites,
  Amarkantak to the U.P. boundary; BWQC classes A–C) was found in
  search but its per-site scores were not extracted in this
  session — a possible second source for the MP reach.
- No drain-load figures in this file — the Dehri on Sone STP
  (21.0 MLD, under construction) and the Arwal STP (3.50 MLD,
  DPR stage) are STP facts, not river-station readings; they
  belong to the drains/STP layers.
- No E. coli column in the schema; the 14 published E. coli
  medians are noted in the per-row `source` strings only.
- FS is unpublished for 8 stations and at the reporting floor (2)
  at 11 of the other 14 — FS is effectively uninformative in this
  basin in 2024 except at Banjari, BRBCL and Indrapuri.

## Files

- `water_quality.csv` — 22 rows, SON-01…SON-22 (this directory).
- `water_quality.geojson` — same 22 rows as points; properties
  mirror the CSV row, no JSON booleans.
- `wq_NOTES.md` — this file.
- `build_wq_son.py` — build script (ORDER list, PRS/MPR/BSPCB
  dicts, `source_text`, validation asserts including the
  Annexure XIV = NWMP 2024 max check). Re-running it regenerates
  the CSV and the GeoJSON. NOTE: unlike the Betwa build script,
  this one writes the CSV/GeoJSON into `work/wq/` itself — the
  coordinator assembles the final `data/son/` files.
- `parse_nwmp2024_son.py`, `nwmp2024_son_parsed.json`,
  `parse_son.log` — NWMP 2024 parsing inputs/outputs. The
  parsed values were additionally cross-checked against the
  `-layout` text of the same bulletin.
- `raw/` — source files used: Bihar MPR July 2025 PDF + txt.
  The NWMP 2024 and PRS 2022 / PRS 2025 PDFs and txts live in
  `../tapi/work/wq/raw/` and are NOT duplicated here; the MP MPR
  March 2024 and July 2026 PDFs and txts live in
  `../betwa/work/wq/raw/` and are NOT duplicated here. No local
  copy of the BSPCB NWMP July 2025 sheet was obtained (see
  "Sources" item 7).
