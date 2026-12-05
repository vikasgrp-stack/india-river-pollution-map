# Gandak — `water_quality.csv` — notes

## What this file is

5 CPCB NWMP stations on the Gandak (Narayani) main stem, coded
GAN-01…GAN-05 in downstream order, from Gopalganj (the upstream-most
Indian station) to Konhara Ghat at the Ganga confluence near
Sonepur/Hajipur. All five are in Bihar; there is **no NWMP station on
the Gandak in Uttar Pradesh or in Nepal** (see "Gaps").

- Main stem (GAN-01…05): Gopalganj Piprakothi road bridge (Dumaria
  Ghat) → Rewaghat, Muzaffarpur → road bridge U/S Hajipur, Vaishali →
  Sonepur near Hariharnath Temple, Saran → Konhara Ghat, opposite
  Hariharnath Mandir, Sonepur.
  No station exists at the Nepal border (Valmikinagar/Triveni, where
  the river enters India), at Bettiah, at Motihari (a Burhi Gandak
  town, not a Gandak town), anywhere on the UP side
  (Gorakhpur/Deoria/Kushinagar), or at the confluence point itself —
  the nearest stations, Sonepur (GAN-04) and Konhara (GAN-05), sit
  ~at the mouth, ~500 m apart across the river from each other.
- Tributaries excluded (NWMP stations on other rivers in the basin):
  the **Burhi Gandak** at Akharaghat, Muzaffarpur (2562), near
  Magardahi Ghat, Samastipur road bridge (2570), U/S road bridge NH
  near Zero Mile, Muzaffarpur (3124), at Barachakia (4403) and at
  Khagaria road bridge; the **Sikrahna (Burhi Gandak)** at Chanpatiya
  (1820), Lal Parsa, Bettiah (2575), Lauria–Harinagar road bridge
  (3134) and Lauria–Narkatiaganj road bridge (4291); the **Daha** at
  Siwan/Sasamusa/Itwa/Meerganj (1821, 2560, 2561, 3129, 4292, 4397);
  the Harbora, Kohra, Sirsiya, Manusmar, Bagmati and Kamala stations.
  The Burhi Gandak is a **different river** from the Gandak (it joins
  the Ganga near Khagaria) and must not be conflated with it — PRS
  2022 lists "Burhi Gandak/Sikrahna" as a separate polluted river
  (Narkatiaganj to Pakridayal, max BOD 10.0 mg/l, Priority IV).

**Anchor year is 2024, and every row is a snapshot, not a series**
(see "Snapshots vs series" below). `bod_earliest` = `bod_latest` =
the 2024 annual mean BOD; `do_latest` = the 2024 annual **minimum**
DO; `ph_latest` is blank on every row because NWMP 2024 publishes
only a pH min–max range, no annual mean; `fc_latest` / `fs_latest`
= the 2024 **median** faecal coliform / faecal streptococci.
`bod_trend` and `bod_change_pct` are blank on every row. Only the
2024 yearly cells are filled (`bod_2024`, `do_2024`, `fc_2024`,
`fs_2024`); all other year columns are blank.

**The headline finding is the split between BOD and FC.** On BOD
and DO the river is clean: every 2024 annual mean BOD is 1.4–1.9
mg/l, and the lowest annual DO minimum anywhere is 6.0 mg/l. On
faecal coliform the river fails everywhere: **every station's FC
median (7,900–17,000 MPN/100 ml) exceeds the 2,500 bathing
criterion**, 3.2× to 6.8× over — including at the Sonepur and
Konhara ghats where Chhath bathing happens, and at Hajipur. The
Gandak is a low-organic-load river whose problem, where it has one,
is faecal contamination along its whole Indian stretch.

## Sources

1. **CPCB NWMP 2024 — National Water Quality Monitoring Programme
   bulletin, physicochemical + bectological tables** (the deciding
   source for every cell). Local copies used for parsing are the
   same bulletin the Tapi/Betwa/Son files used:
   `../tapi/work/wq/raw/wq_cpcb_nwmp2024_physicochemical.pdf`
   (+ `.txt`) and `wq_cpcb_nwmp2024_bectological.pdf` (+ `.txt`).
   Parsed with the bbox-anchored parser adapted from the Son parse
   (`parse_nwmp2024_gandak.py`) → `nwmp2024_gandak_parsed.json`
   (5 rows), and cross-checked against the `-layout` text lines
   directly (see "Cross-checks"). Programme home: cpcb.nic.in
   (NWMP). Every row's `source` names the NWMP station code and
   the year.
2. **CPCB, "Polluted River Stretches for Restoration of Water
   Quality, 2022"** — local copy
   `../tapi/work/wq/raw/wq_cpcb_prs_2022.pdf` (+ `.txt`): Bihar
   chapter (stretch priority + max BOD) and Annexure I (station max
   BOD, 2019 & 2021). Only one Gandak station appears in Annexure I
   (2568 Rewaghat, 3.8 mg/l).
3. **CPCB, "Polluted River Stretches for Restoration of Water
   Quality, 2025" (September 2025, Version I)** — local copy
   `../tapi/work/wq/raw/wq_cpcb_prs_2025.pdf` (+ `.txt`): Bihar
   chapter (12 stretches on 2022–23 data — **no Gandak stretch**),
   Annexure II (station max BOD, 2022–23), Annexure IX (2018
   stretches not identified in 2025) and Annexure XIV (station max
   BOD, 2024 — 807 locations). **No Gandak station appears in
   Annexure II or Annexure XIV, and no Gandak stretch is listed
   anywhere in PRS 2025.**
4. **Bihar MPR July 2025** (NGT OA 673/2018, NMCG) — local copy
   `raw/bihar_mpr_jul2025.pdf` (+ `.txt`): priority tables by data
   year, and the Member Secretary's letter (pp. 1–2 of the annex)
   stating the Gandak is **Priority IV on 2024 data**, that BOD
   exceeded 3 mg/l in only **1 of 59 Gandak samples** in 2024 (the
   single exceedance 09.10.2024 at Konhara Ghat, Hajipur), and
   asking CPCB to exclude the Gandak from the polluted list. URL:
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/58_Bihar%20-%20MPR%20July%202025.pdf
5. **Bihar State Pollution Control Board, "Water Quality Status
   under NWMP — July 2025"** — single-month spot readings for all
   5 Gandak stations (sampling dates 25–28/07/2025), read from the
   board's published sheet as indexed text:
   https://bspcb.bihar.gov.in/NWMP_July_2025.pdf — **no local copy
   could be downloaded in this session** (direct fetch timed out,
   curl exit 28, as in the Son session), so these five values are
   recorded in the per-row `source` strings and in "Cross-checks"
   only, flagged there as indexed-text readings, and the transcribed
   station blocks are saved at
   `raw/bspcb_nwmp_jul2025_gandak_excerpt.txt`.
6. **Uttar Pradesh MPR September 2024** (NGT OA 673/2018, NMCG) —
   local copy in `../stps/raw/up_mpr_sep2024.pdf` (+ `.txt`):
   searched for "Gandak" — **no mention**. The UP stretch has no
   NWMP station and no MPR entry found.
7. **CPCB Real-Time Water Quality Monitoring Stations (PIB,
   17 July 2014)** — the 13-station RTWQMS list of 2014 covers
   the Ganga, Yamuna, Ramganga and Gomti only; it names **no
   Gandak station**; and **Hawapani Foundation, "Reading the
   River"** (https://www.hawapani.org/reading-the-river/) — the
   ~40-station Namami Gange automatic network "includes the
   Gandak", but the page's map is JavaScript-rendered and exposes
   no Gandak station name, location or vintage in fetched text.
   The real-time station on the Gandak is therefore **not
   established** — see "Gaps".
8. **Jyoti G. & Kumar V. (2024), "Physiochemical Analysis of
   Sewage Fed Water in Gandak River in Vaishali District near
   Hajipur and its Impact on Biodiversity", Bio-Science Research
   Bulletin 40(2): 64–67** — sewage inlet/outlet study at Hajipur:
   inlet BOD 91–130 mg/l, outlet BOD 4.2–8.6 mg/l; DO inlet
   0.69–1.95 mg/l, outlet 4.04–6.20 mg/l. NOTES context only —
   these are sewage inlet/outlet figures, not river readings; see
   "The Hajipur sewage study".
9. **"Study of hydrobiological factor of Gandak River, Sonpur,
   Bihar" (Biospectra 20(1), March 2025, pp. 89–94)** — 12-month
   study, August 2019 to September 2020, at Kaali Ghat, Sonpur:
   DO peaked at 9.0 mg/l (November 2020); no BOD or FC reported
   in the abstract. NOTES context only.
10. **Som Nath & Akhilesh Kumar, "Physicochemical and Biological
    Analysis of Gandak River at Sonepur" (Journal of Advances in
    Science and Technology 8(16), Feb 2015)** — winter sampling at
    ghats from Valmikinagar to the confluence: DO minimum 6.5 mg/l
    at Valmikinagar Ghat, maximum 10.8 mg/l at Rajbariya Ghat,
    10.6 mg/l at the confluence point; pH 7–8; turbidity maximum
    43.5 NTU at Konhara Ghat, Hajipur. NOTES context only (old,
    single-season, no BOD/FC in the text seen).
11. **"Water quality analysis of Gandak River water at some
    pollution prone locations between Balmikinagar and Hajipur,
    Bihar" (IJIRT 11(8), January 2025)** — WQI study; abstract
    conclusion is that "the water quality at most locations is not
    so bad". No per-station numbers were extracted in this session.
    NOTES context only.

## Headline numbers (NWMP 2024 unless stated)

- **Worst by BOD (2024 annual mean): Gandak at Konhara Ghat
  (GAN-05) — 1.9 mg/l** (n=12, range 1.0–6.2). Next: Gopalganj
  (GAN-01) 1.8 (n=12); Hajipur road bridge (GAN-03) 1.6 (n=12);
  Sonepur (GAN-04) 1.5 (n=11); Rewaghat (GAN-02) 1.4 (n=12).
  **No station's 2024 annual mean exceeds the 3 mg/l bathing
  criterion.** There is no n=1 station in this file — every
  station rests on 11 or 12 samples.
- **Worst by BOD maximum (2024): Konhara (GAN-05) — 6.2 mg/l**,
  then Hajipur road bridge (GAN-03) 2.6, Gopalganj (GAN-01) 2.5,
  Sonepur (GAN-04) 2.0, Rewaghat (GAN-02) 1.9. The 6.2 mg/l is the
  **only** Gandak reading above 3 mg/l in all of 2024 — the
  09.10.2024 sample at Konhara Ghat named in the Bihar MPR.
- **Worst by FC (2024 median): Sonepur (GAN-04) and Konhara
  (GAN-05) tied — 17,000 MPN/100 ml** (n=11 and n=12). Next:
  Hajipur road bridge (GAN-03) 15,000 (n=12); Rewaghat (GAN-02)
  13,000 (n=12); Gopalganj (GAN-01) 7,900 (n=12). **Every
  station exceeds the 2,500 MPN/100 ml bathing criterion on its
  FC median** — 6.8× at the two confluence stations, 6.0× at
  Hajipur, 5.2× at Rewaghat, 3.2× at Gopalganj. Unlike the Son's
  Chopan/Deora medians, these are solid figures: all five rest on
  n=11–12 with ranges that stay in the hundreds-to-thousands.
- **Lowest DO minima:** Konhara (GAN-05) **6.0 mg/l**; Sonepur
  (GAN-04) 6.4; Hajipur road bridge (GAN-03) 6.6. **No station
  falls below the 4 mg/l DO criterion on its annual minimum** —
  the lowest in the file, 6.0, is 2.0 mg/l above it. Gopalganj
  (GAN-01) keeps DO ≥ 7.3 mg/l all year.
- **pH:** every station keeps pH within the 6.5–8.5 bathing
  range all year (maxima 7.96–8.2; minima 7.0–7.41). Lowest pH
  minimum: Sonepur 7.0.
- **BOD above the 3 mg/l criterion (annual mean): 0 of 5
  stations.** FC above the 2,500 criterion (median): 5 of 5.
- Sample sizes (BOD n): n=12 for 4 stations (3125, 2568, 10126,
  10163); n=11 for 1 (1078 Sonepur). FC n matches BOD n at every
  station. FS n=5 at 4 stations, n=4 at Sonepur; E. coli n=5 at
  4 stations, n=4 at Sonepur.

## Snapshots vs series

All 5 rows are **2024 annual snapshots**. There is no multi-year
annual-mean series for any station in this file, so `bod_trend`
and `bod_change_pct` are blank on every row and no trend was
computed.

What looks like a time series, and is not:

- **PRS station maxima** (2019 & 2021 in PRS 2022; 2022–23 in PRS
  2025 Annexure II; 2024 in PRS 2025 Annexure XIV) are *maxima*,
  not annual means, and are recorded in the `source` string only —
  never in a per-year cell. A maximum cannot be compared with an
  annual mean. (For the Gandak, only the PRS 2022 maximum exists:
  3.8 mg/l at Rewaghat.)
- **MPR / BSPCB single-month readings** (Bihar MPR Jul 2025;
  BSPCB NWMP July 2025) are monthly spot values, recorded in the
  `source` string only — never in a per-year cell. A single month
  is not an annual mean and a single-month FC is not an annual
  median.
- **The Hajipur sewage study's BOD 4.2–8.6 mg/l** (outlet) and
  **91–130 mg/l** (inlet) are sewage inlet/outlet figures, not
  river readings; they are recorded in NOTES only — never in a
  cell. See "The Hajipur sewage study".

## Worst station

- **By BOD (2024 annual mean): Konhara Ghat (GAN-05)** — 1.9
  mg/l (n=12, range 1.0–6.2).
- **By BOD maximum (2024): Konhara Ghat (GAN-05)** — 6.2 mg/l
  (09.10.2024, the single 2024 exceedance in 59 samples).
- **By BOD maximum (2019 & 2021): Rewaghat (GAN-02)** — 3.8
  mg/l (PRS 2022 Annexure I; the only Gandak entry there).
- **By FC (2024 median): Sonepur (GAN-04) and Konhara (GAN-05)
  tied** — 17,000 MPN/100 ml; TC medians 22,000 at both.
- **By DO: Konhara (GAN-05)** — annual minimum 6.0 mg/l
  (2024); BOD mean 1.9 (max 6.2).

## Worst stretch (year by year)

| Stretch | PRS 2018 | PRS 2022 | PRS 2025 (current) | Bihar MPR Jul 2025 (2024 data) |
|---|---|---|---|---|
| **Gandak, along Rewaghat** | — (not listed; the 2018 Bihar list was Sirsiya III; Ganga, Punpun, Parmar, Ramrekha, Harbaura V) | **V** (max 3.8 at 2568) | — (not listed; no Gandak stretch in PRS 2025) | river Priority IV, no named stretch |
| **Gandak (whole river)** | — | V (Rewaghat stretch) | — (dropped out) | **IV** (BOD >3 in only 1 of 59 samples) |

**The current classification is Priority IV on 2024 data**
(Bihar MPR July 2025), driven by the single Konhara exceedance;
the last CPCB-named stretch was "along Rewaghat", Priority V
(PRS 2022, max BOD 3.8 mg/l, 2019 & 2021 data), which does not
reappear in PRS 2025. PRS 2025 (September 2025, on 2022–23 data)
lists **no Gandak stretch at all** — the river dropped out of
the PRS list between the 2022 and 2025 editions, while the
Bihar board's reading of the newer 2024 data puts it back at
Priority IV. The two documents disagree only because they use
different data years; neither names a 2024 stretch location.
BSPCB has asked CPCB (letter ref. 100, 18/01/2023, and again in
the July 2025 MPR) to exclude the Gandak from the polluted list
altogether, on the grounds that BOD exceeded 3 mg/l only once in
2019 & 2021 and only once in 2024. That request is recorded
here; the file keeps the Priority IV classification the MPR
itself states for 2024.

Note the contrast with the Burhi Gandak: PRS 2022 lists "Burhi
Gandak/Sikrahna" (Narkatiaganj to Pakridayal) at max BOD 10.0
mg/l, Priority IV — a different river, excluded from this file.

## The Hajipur sewage study

Jyoti & Kumar (2024) sampled "sewage fed water" at Hajipur and
report BOD 91–130 mg/l at the **inlet** and 4.2–8.6 mg/l at the
**outlet**, with DO 0.69–1.95 mg/l (inlet) and 4.04–6.20 mg/l
(outlet). These are inlet/outlet figures for sewage-fed water,
not Gandak main-stem readings, and the study's own conclusion is
that "the Gandak river water is in good condition". The outlet
BOD range (4.2–8.6) sits above the NWMP 2024 annual means at the
two nearest NWMP stations (Hajipur road bridge 1.6, n=12;
Konhara 1.9, n=12) — but the two are not comparable: the study
samples a sewage-fed inlet/outlet, the NWMP samples the river.
Per the Dasna precedent (a direct measurement outranks a table
figure) the study would win **if** it measured the same water;
it does not, so its figures are NOTES context only, never in a
cell. They are useful as the one published signal of what Hajipur
sewage carries before it reaches the river.

## Per-station trace — NWMP 2024 annual statistics

BOD = annual mean mg/l (range, n). DO = annual min–max mg/l. pH =
published range only (no annual mean). FC / FS / TC = median
MPN/100 ml (n). "—" = not published. BOD minima of exactly 1.0
are a reporting floor — read as "≤1.0".

| Code | Station | BOD mean mg/l (range, n) | DO min–max mg/l | pH range | FC median MPN/100 ml (n) | FS median (n) | TC median (n) |
|---|---|---|---|---|---|---|---|
| GAN-01 | Gandak at Gopalganj Piprakothi road bridge (Dumaria Ghat) | 1.8 (1.0–2.5, n=12) | 7.3–8.7 | 7.41–8.2 | 7900 (n=12) | 4 (n=5) | 13000 (n=12) |
| GAN-02 | Gandak at Rewaghat, Muzaffarpur | 1.4 (1.0–1.9, n=12) | 7.4–8.6 | 7.36–8.13 | 13000 (n=12) | 2 (n=5) | 17000 (n=12) |
| GAN-03 | Gandak at road bridge, U/S Hajipur, Vaishali | 1.6 (1.0–2.6, n=12) | 6.6–8.8 | 7.1–7.96 | 15000 (n=12) | 2 (n=5) | 19500 (n=12) |
| GAN-04 | Gandak at Sonepur near Hariharnath Temple | 1.5 (1.0–2.0, n=11) | 6.4–8.6 | 7.0–7.99 | 17000 (n=11) | 4 (n=4) | 22000 (n=11) |
| GAN-05 | Gandak at Konhara Ghat, opposite Hariharnath Mandir | 1.9 (1.0–6.2, n=12) | 6.0–8.2 | 7.24–7.98 | 17000 (n=12) | 13 (n=5) | 22000 (n=12) |

COD (annual mean mg/l, n, range) and other parameters, from NWMP
2024 physicochemical table — in the per-row `source` strings;
summarised here because COD is the best industrial-effluent signal
in the file:

| Code | COD mean (range, n) | Conductivity min–max umho/cm | Turbidity min–max mg/l | TDS min–max mg/l |
|---|---|---|---|---|
| GAN-01 | 20.7 (8–32, n=12) | 159–349 | 12.6–294 | 90–244 |
| GAN-02 | 15.7 (8–28, n=12) | 224–341 | 15.1–324 | 86–222 |
| GAN-03 | 15.7 (8–36, n=12) | 228–715 | 10.9–2160 | 126–374 |
| GAN-04 | 17.8 (8–32, n=11) | 232–323 | 12.7–2472 | 126–220 |
| GAN-05 | 19.7 (8–52, n=12) | 231–406 | 15.4–2280 | 142–264 |

The COD signal is flat and low everywhere (means 15.7–20.7 mg/l)
— there is no industrial hotspot in this basin on 2024 data.
Turbidity maxima are very high at the three mouth stations
(2,160–2,472 mg/l) against 294–324 upstream — a monsoon-sediment
signal at the confluence reach, not an effluent one.

E. coli medians (MPN/100 ml, n), noted in the per-row `source`
strings only (there is no E. coli column in the schema):
Gopalganj 1,300 (n=5, range 490–3,300); Rewaghat 1,300 (n=5,
790–7,900); Hajipur bridge 790 (n=5, 79–7,900); Sonepur 2,420
(n=4, 78–4,900); Konhara 1,700 (n=5, 230–13,000).

## Cross-checks

### The 59-sample cross-check (Bihar MPR vs NWMP 2024)

The Bihar MPR July 2025 states that out of **59 samples** of
Gandak river in 2024, BOD exceeded 3 mg/l only once (09.10.2024
at Konhara Ghat). The NWMP 2024 BOD sample counts sum to exactly
**59** (11 + 12 + 12 + 12 + 12), and Konhara's 6.2 mg/l maximum
is the only 2024 reading above 3 mg/l across all five stations
(all other maxima are 1.9–2.6). The build script asserts both
equalities. The MPR and the NWMP bulletin are fully consistent
on this point.

### PRS 2025 Annexures II and XIV — Gandak absent

No Gandak station code (1078, 2568, 3125, 10126, 10163) and no
Gandak station name appears anywhere in the PRS 2025 text —
not in Annexure II (2022–23 maxima), not in Annexure XIV (2024
maxima, 807 locations), and not in the Bihar state table (12
stretches). The Gandak's absence from PRS 2025 is therefore a
positive finding (the river dropped out of the PRS list on
2022–23 data), not a search failure.

### PRS 2022 Annexure I — Rewaghat only

Annexure I lists a single Gandak station: 2568 Rewaghat, max
BOD 3.8 mg/l (2019 & 2021). The other four stations have no
Annexure I entry — they were not non-complying stations in that
edition. The build records "No CPCB PRS 2022 Annexure I entry
found for this station" on those four rows.

### BSPCB July 2025 single-month spots vs NWMP 2024 annuals

Single-month spot values (NOT annual means) for all five
stations, July 2025 (monsoon month):

| Station | Jul 2025 spot (DO / pH / BOD / FC / TC) | NWMP 2024 annual (DO min / BOD mean / FC median / TC median) |
|---|---|---|
| 3125 Gopalganj (28/07) | 7.4 / 7.7 / 1.2 / 2800 / 3500 | 7.3 / 1.8 / 7900 / 13000 |
| 2568 Rewaghat (28/07) | 7.2 / 7.6 / 1.1 / 3500 / 5400 | 7.4 / 1.4 / 13000 / 17000 |
| 10163 Hajipur bridge (25/07) | 7.2 / 7.52 / 2.2 / 5400 / 9200 | 6.6 / 1.6 / 15000 / 19500 |
| 1078 Sonepur (25/07) | 7.5 / 7.63 / 1.5 / 2800 / 3500 | 6.4 / 1.5 / 17000 / 22000 |
| 10126 Konhara (25/07) | 6.9 / 7.62 / 2.1 / 3500 / 5400 | 6.0 / 1.9 / 17000 / 22000 |

Spot BODs (1.1–2.2) sit close to the 2024 annual means
(1.4–1.9) at the same stations — consistent, but a single month
is not an annual mean and is never used as one. Spot FCs
(2,800–5,400) run *below* the 2024 annual medians (7,900–
17,000) at every station — consistent with monsoon dilution in
July, and a reminder that a July spot FC is not an annual
median. E. coli is recorded only for Hajipur bridge (1,300
MPN/100 ml), whose FC/TC/E. coli triple ("5400 9200 1300") is
consecutive in the extraction; at the other four stations the
E. coli figure sits displaced before the FC/TC pair and is NOT
recorded — see "Discrepancies and quirks".

## Coordinate decisions

- **No coordinate substitutions were made.** All 5 coordinates
  are kept as published by CPCB NWMP 2024 (`coord_source` =
  "CPCB NWMP 2024 published station coordinates").
- **NWMP 1078 / 10126 (GAN-04 / GAN-05, Sonepur / Konhara) —
  order.** Sonepur (25.675279, 85.189845, Saran district, west
  bank) and Konhara Ghat (25.678586, 85.194604, Patna district,
  east bank) sit ~500 m apart across the river at the mouth,
  opposite each other at the Hariharnath temple. The order
  between them is by longitude (east = downstream) and is
  approximate — they are effectively one confluence location
  sampled from both banks.
- **Downstream ordering, general:** follows the river's
  north-west to south-east course (Gopalganj 26.36N, 84.75E →
  Konhara 25.68N, 85.19E). The Gandak enters India at
  Balmikinagar/Valmikinagar, flows south-east past Bettiah and
  Gopalganj, then south past Rewaghat and Hajipur to the Ganga
  opposite Patna.
- **State assignments** follow NWMP 2024 as printed: Bihar for
  all five stations. NWMP prints the district of 10126
  (Konhara) as PATNA and of 10163 (Hajipur bridge) as VAISHALI;
  the station names carry the Saran/Vaishali border note for
  10163 as printed.

## Bacteriological gaps

- **FC fails everywhere, on solid n.** All five FC medians rest
  on n=11–12 — there is no thin-median problem in this file
  (contrast the Son's Chopan/Deora n=4 medians). The medians
  are the solid figures in this file; the finding that every
  station exceeds the 2,500 criterion does not depend on any
  single reading.
- **FS is thin everywhere.** FS medians rest on n=4–5 at every
  station (the bulletin publishes FS for only 4–5 of the 11–12
  monthly samples). FS medians are 2 (Rewaghat, Hajipur bridge —
  the reporting floor), 4 (Gopalganj, Sonepur) and 13 (Konhara).
  Flagged as thin in the per-row `source` strings by the n.
- **E. coli:** published for all 5 stations (medians 790–2,420
  MPN/100 ml, n=4–5). Noted in the per-row `source` strings;
  there is no E. coli column in the schema.
- **BOD floored at 1.0:** minima of exactly 1.0 mg/l at all 5
  stations — read as "≤1.0", per the Betwa/Subarnarekha/Son
  precedent.

## Discrepancies and quirks (all flagged in the per-row `source` strings)

- **BSPCB NWMP July 2025 column displacement (four stations):**
  the sheet's FC/TC/E. coli triple reads as a displaced value
  before the FC/TC pair at Konhara ("227 23 790" then "3500
  5400"), Sonepur ("219 23 790" then "2800 3500"), Rewaghat
  ("228 23 700" then "3500 5400") and Gopalganj ("160 49 490"
  then "2800 3500"). FC and TC are recorded; the displaced
  figure (790 / 790 / 700 / 490) is NOT recorded as E. coli
  because its position in the extraction is ambiguous — the Son
  Dehri-bridge precedent. Only Hajipur bridge carries a clean
  consecutive triple ("5400 9200 1300"), and only there is E.
  coli (1,300) recorded. The full transcribed blocks are in
  `raw/bspcb_nwmp_jul2025_gandak_excerpt.txt`.
- **NWMP 2024 name wraps:** the parser's raw name strings carry
  fragments of neighbouring rows (a known `-layout` artefact also
  seen in the Tapi/Betwa/Son parses, e.g. "J P SETU, PATNA U/S"
  prepended to the Sonepur row and "(MADHUBANI)" prepended to
  the Rewaghat row); station names in the CSV are the cleaned
  NWMP names, and the numbers were verified against the
  `-layout` text lines directly.
- **"GANDAK" vs "Burhi Gandak" in PRS 2022:** the Bihar table
  lists both "BURHI GANDAK/SIKRAHNA" (Narkatiaganj to Pakridayal,
  10.0, IV) and "GANDAK" (along Rewaghat, 3.8, V) as separate
  rivers. Only the second is this river.
- **Bihar MPR text extraction is garbled in places** (e.g. "2ot9
  & 2O2t" for "2019 & 2021"); the Gandak sentences quoted in
  this file were read against the parallel Sone sentences in the
  same paragraph, which carry the same structure with intact
  dates, and cross-checked against the NWMP 2024 numbers (see
  "The 59-sample cross-check").

## Gaps — what is not in this file

- No multi-year annual-mean series for any station; no trend for
  any station (see "Snapshots vs series").
- **No NWMP 2023 bulletin was parsed: it was NOT retrievable in
  this session.** CPCB's NWMP Data 2023 page
  (https://cpcb.gov.in/nwmp-data-2023/) lists "Water Quality of
  Rivers – 2023" for download at
  https://cpcb.gov.in/wqm/2023/WQuality_River-Data-2023.pdf, but
  the fetch of that PDF timed out in the Betwa session and was not
  retried here. A NWMP 2023 parse would (a) supply 2023 annual
  means — the missing half of a genuine two-year series — and
  (b) verify the 6.2 mg/l Konhara maximum against the underlying
  annual data. This is the single most valuable follow-up for
  this layer.
- **No real-time station located.** Hawapani confirms the CPCB
  Namami Gange automatic network includes the Gandak, and the
  2014 PIB list of 13 RTWQMS names no Gandak station, but no
  public source found in this session names the Gandak RT
  station's location or vintage. It is NOT a row in this file.
  The live-browser check that would settle it is the
  CPCB/Hawapani real-time dashboard
  (hawapani.org/reading-the-river, map is JavaScript-rendered).
- **The Nepal stretch is unmonitored in Indian public data.**
  The Gandak rises in Nepal (Narayani) and enters India at
  Balmikinagar/Valmikinagar (Triveni); no Nepal-side station is
  in any Indian public dataset used here, and no station is
  invented for it. The ~100 km Indian reach from the border to
  Gopalganj (past Bettiah) is likewise unmonitored — the
  upstream-most Indian station is Gopalganj Piprakothi.
- No NWMP 2024 station on the UP side of the river
  (Gorakhpur/Deoria/Kushinagar districts); the UP MPR Sep 2024
  contains no Gandak mention at all.
- No NWMP 2024 station at the confluence point itself (the
  nearest are Sonepur/Konhara, ~at the mouth); no station at
  Bettiah, Motihari, or Lalganj on the main stem.
- No local copy of the BSPCB NWMP July 2025 sheet (direct
  download timed out, curl exit 28); its five Gandak readings
  are recorded from the indexed read only (see "Sources" item 5)
  and the transcribed blocks in
  `raw/bspcb_nwmp_jul2025_gandak_excerpt.txt`.
- No CPCB station vintage ("monitoring since" date) was found
  for any of the five stations in this session.
- No drain-load figures in this file — the Hajipur sewage
  figures are inlet/outlet values, not river loads; they belong
  to the drains layer, not to river-station readings.
- No E. coli column in the schema; the 5 published E. coli
  medians are noted in the per-row `source` strings only.
- FS is published on thin n (4–5) at every station — FS is
  effectively uninformative in this basin in 2024 except as a
  floor reading, and Konhara's 13 is the only FS median above
  the floor by more than a factor of two.

## Files

- `water_quality.csv` — 5 rows, GAN-01…GAN-05 (this directory).
- `water_quality.geojson` — same 5 rows as points; properties
  mirror the CSV row, no JSON booleans.
- `wq_NOTES.md` — this file.
- `work/wq/build_wq_gandak.py` — build script (ORDER list,
  PRS/MPR/BSPCB dicts, `source_text`, validation asserts
  including the 59-sample sum and the single-exceedance check).
  Re-running it regenerates the CSV and the GeoJSON.
- `work/wq/parse_nwmp2024_gandak.py`,
  `work/wq/nwmp2024_gandak_parsed.json`,
  `work/wq/parse_gandak.log` — NWMP 2024 parsing inputs/outputs.
  The parsed values were additionally cross-checked against the
  `-layout` text of the same bulletin.
- `work/wq/raw/` — source files used: Bihar MPR July 2025 PDF +
  txt (copy of the Son file's copy); NWMP 2024 Gandak excerpts
  (physicochemical + bectological); PRS 2022 Gandak excerpt;
  PRS 2025 Bihar-table excerpt; BSPCB NWMP July 2025 Gandak
  excerpt (transcribed from the indexed read — no PDF copy
  obtained). The NWMP 2024 and PRS 2022 / PRS 2025 PDFs and txts
  live in `../tapi/work/wq/raw/` and are NOT duplicated here.
  The UP MPR Sep 2024 PDF + txt live in `../stps/raw/` (no
  Gandak mention) and are NOT duplicated here.
