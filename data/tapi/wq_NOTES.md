# Tapi — `water_quality.csv` — notes

## What this file is

34 CPCB NWMP stations in the Tapi (Tapti) basin (Madhya Pradesh +
Maharashtra + Gujarat), coded TAP-01…TAP-34 in downstream order where
possible: **16 main-stem stations (TAP-01…16)** and **18 tributary /
coastal-stream stations (TAP-17…34)**. By state: 5 Madhya Pradesh,
19 Maharashtra, 10 Gujarat.

- Main stem (TAP-01…16): Khedi, Betul (uppermost station; no station
  exists at the Multai origin) → Nepanagar → Nepa Nagar 100 m D/S after
  mixing Pandhar Nalla → Burhanpur → Hatnur → Ajnad (Raver) → Bhusawal
  U/S → Ubad (near the Gujarat border) → Kukurmunda (Nizhar) → Ukai,
  Sherula Bridge → Mandavi → Bardoli (Kapp Bridge) → Kathore (NH-8
  Bridge, U/S of Surat City) → Surat U/S Kathore → Rander Bridge →
  ONGC Bridge, Surat (downstream-most station; no station exists in
  the estuary below ONGC Bridge to the Gulf of Khambhat).
- Tributaries (TAP-17…34), grouped by river in approximate confluence
  order: Purna system (Purna ×3, Mor, Pedhi), Girna system (Girna ×2,
  Hiwara, Titur), then direct Tapi tributaries westward (Waghur, Bori,
  Amravati at Dondaicha, Burai, Panzara, Gomai, Rangavali), then the
  two Gujarat coastal rivers CPCB groups under basin TAPI (Kim at
  Sahol Bridge; Amravati at Dadhal, Ankleshwar — see "Coordinate
  decisions", it is not a Tapi tributary). Tributary stations are
  marked "(tributary)" in the station name, the Dadhal station
  "(coastal stream)".
- Mor is a tributary of the Purna and Pedhi joins the Purna; Hiwara
  and Titur are tributaries of the Girna. Those parent-river
  attributions follow standard river geography, not the NWMP table
  (which prints only Basin=TAPI for all of them).

**Anchor year is 2024, and every row is a snapshot, not a series** (see
"Snapshots vs series" below). `bod_earliest` = `bod_latest` = the 2024
annual mean BOD; `do_latest` = the 2024 annual **minimum** DO;
`ph_latest` is blank on every row because NWMP 2024 publishes only a
pH min–max range, no annual mean; `fc_latest` / `fs_latest` = the 2024
**median** faecal coliform / faecal streptococci where published.
`bod_trend` and `bod_change_pct` are blank on every row. Only the 2024
yearly cells are filled (`bod_2024`, `do_2024`, `fc_2024`, `fs_2024`);
all other year columns are blank.

## Sources

1. **CPCB NWMP 2024 — National Water Quality Monitoring Programme
   bulletin, physicochemical + bectological tables** (the deciding
   source for every cell). Local copies used for parsing:
   `raw/wq_cpcb_nwmp2024_physicochemical.pdf` (+ `.txt`) and
   `wq_cpcb_nwmp2024_bectological.pdf` (+ `.txt`). Parsed by
   `parse_nwmp2024_tap.py` → `nwmp2024_tapi_parsed.json` (34 rows,
   0 warnings; 1 parser fix — see "Discrepancies"). Programme home:
   cpcb.nic.in (NWMP). Every row's `source` names the NWMP station
   code and the year.
2. **CPCB, "Polluted River Stretches for Restoration of Water Quality,
   2022"** — local copy `raw/wq_cpcb_prs_2022.pdf` (+ `.txt`): state
   chapters (stretch priority + max BOD) and Annexure I (station max
   BOD, 2019 & 2021).
3. **CPCB, "Polluted River Stretches for Restoration of Water Quality,
   2025" (September 2025, Version I)** — local copy
   `raw/wq_cpcb_prs_2025.pdf` (+ `.txt`): state tables (current
   stretches), Annexure II (station max BOD, 2022–23), Annexure X
   (improvement vs 2018), Annexure IX (2018 stretches not identified
   in 2025), Annexure XIV (station max BOD, 2024).
4. **Gujarat MPR November 2025** (NGT OA 673/2018, NMCG) — local copy
   `raw/gujarat_mpr_nov2025.pdf` (+ `.txt`): Annexure-II, Tapi section
   pp. 148–165 (GPCB monthly readings, Jun 2021–Nov 2025, 7 Surat
   locations), Kim section pp. 94–99 (monthly, Sahol Bridge), Amravati
   section (monthly, Dadhal). URL:
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/46_Gujarat%20-%20MPR%20November-%202025.pdf
5. **Maharashtra MPR November 2025** (NGT OA 673/2018, NMCG) — local
   copy `raw/maharashtra_mpr_nov2025.pdf` (+ `.txt`): MPCB stretch
   table, Apr 2024–Mar 2025 BOD min/max per stretch (used as a
   cross-check on the NWMP 2024 maxima), and the Tapi river section
   (Bhusawal / Shirpur / Shahada sewage). URL:
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/0_Maharashtra%20-%20MPR%20Nov%202025.pdf
6. **CPCB, "Water Quality of River Tapi and its tributary streams …
   2013" (CPCB ENVIS, Water Quality Data 2013)** — transcribed in
   `raw/wq_cpcb_2013_tapi.txt` from
   https://cpcb.nic.in/wqm/2013/RIVERWATER%20DATA%202013_16.htm
   (retrieved 2026-11-28). Annual min/max/mean per station, 2013.
   NOTES context only (see "Snapshots vs series"); never in a cell.
7. **Patel & Jariwala (2024), "Determining assimilative capacity of
   river Tapi using QUAL2Kw model", Water Conservation and Management
   8(2): 217–226 (doi: 10.26480/wcm.02.2024.217.226)** — Surat stretch
   Kamrej → Causeway, 22.39 km; DO 4 mg/l maintainable if BOD from all
   sources entering the stretch is kept ≤10 mg/l. NOTES context only.
   Companion paper: Patel & Jariwala (2023), "Analyzing the effect of
   temperature on DO and BOD of the Tapi River using QUAL2Kw model"
   (Zenodo 8059607) — same 22.39 km stretch; the full stretch could
   not maintain minimum DO, and BOD increased downstream.
8. **GPCB monthly data, Apr 2013–Dec 2017 (57 monthly readings),
   Kathor (upstream of Surat) vs ONGC Bridge (downstream)** — as
   tabulated in the Tapi water-quality chapter (ebrary.net, citing
   unpublished GPCB data): upstream averages pH 8, DO 7, BOD 1, TC
   290; downstream averages pH 7.7, DO 5, BOD 3, TC 408; downstream
   maximum BOD 16 mg/l; DO below 5 mg/l in 24 of 57 months downstream;
   BOD above 3 mg/l in 10 of 57 months downstream (2 of 57 upstream).
   NOTES context only — this is the source of the "Surat downstream
   BOD averages ~3 mg/l, max ~16" figure.
9. **NGT OA 50/2018 (WZ), Nav Yuva Sangathan vs Secretary, Narmada,
   Water Resources, Water Supply & Kalpsar Dept (Gujarat)** — Tapi at
   Surat: illegal dumping / dredging / effluent discharge and
   floodplain construction, blue-line / red-line demarcation; merged
   with OA 673/2018 on 16.07.2020 (orders 16.07.2020, 22.02.2021).
   NOTES context only.
10. **"Action Plan for Tapti River Rejuvenation" (MPPCB, final
    21.05.2019)** — Nepa Nagar to Burhanpur stretch, ~30 km, 9 drains
    (Masak Nalla, Pandhar Nalla at Nepa Nagar; Jaweri, Nagjhiri,
    Gandha, Rajghat, Rajpura, Kadvissa, Pandarol Nallas at Burhanpur);
    Nepa Nagar proposal ₹36.83 cr including 1 STP of 18 MLD. Read via
    a Scribd copy; NOTES context only, budget not independently
    verified.

**Priority labels in the two MPRs' headers are stale** (e.g. the
Gujarat MPR still lists "Tapi, Kadod, IV" in its action-plan status
table; the Maharashtra MPR lists Tapi as "Raver to Shahada"). All
priority classes in this file follow CPCB PRS 2022 / PRS 2025, not
the MPR headers. The Maharashtra MPR's own "current priority as per
MPCB" column disagrees with CPCB PRS 2025 on several stretches —
see "Worst stretch" and "Discrepancies".

## Headline numbers (NWMP 2024 unless stated)

- **Worst by BOD (2024 annual mean): Purna at Dhupeshwar, U/S of
  Malkapur water works (TAP-19) — 7.3 mg/l** (n=6, range 3.0–20.0).
  Next: Burai before Tapi confluence (TAP-29) 6.6 (n=5, max 18.0, DO
  min 2.3); Mor near Padalashe (TAP-20) 6.6 (n=3, max 12.0, DO min
  3.4); **Bhusawal U/S (TAP-07) 5.7 (n=6, max 8.0, DO min 4.0) — the
  highest main-stem mean**; Purna at Andura (TAP-18) 5.6 (n=6, max
  9.5); Ajnad (TAP-06) 4.9 (n=12, max 12.0, DO min 3.9); Gomai
  (TAP-31) 4.8 (n=6, max 11.0); Pedhi (TAP-21) 4.7 (n=5, max 6.5).
- **Highest main-stem BOD means: Bhusawal 5.7, Ajnad 4.9, Ubad 3.8.**
  Every other main-stem mean is 1.0–2.0 mg/l: the whole Gujarat
  reach (Kukurmunda 1.9, Ukai 1.1, Mandavi 1.2, Bardoli 1.0, Kathore
  1.2, Surat U/S 1.3, Rander 1.6, ONGC 2.0) and the MP reach (Khedi
  1.9, Nepanagar 1.2, Nepa Nagar D/S 1.3, Burhanpur 1.5, Hatnur 1.7)
  sit at or below the 3 mg/l bathing criterion on annual means. The
  pollution in this basin is concentrated in the Maharashtra middle
  reach (Bhusawal–Ajnad–Ubad) and in the Purna / Burai / Mor
  tributaries — not at Surat.
- **Worst by FC (2024 median, n≥2): Amravati at Dadhal, Ankleshwar
  (TAP-34) — 43 MPN/100 ml** (n=10, range 40–110). Next: Purna at
  Andura (TAP-18) 32 (n=6, 22–48); Purna at Malkapur (TAP-19) 27
  (n=6, 21–41); Purna at Asegaon (TAP-17) 26 (n=5, 23–40); Pedhi
  (TAP-21) 22 (n=5, 17–34); Burai (TAP-29) 21 (n=5, 20–26).
  The single higher figure, Kukurmunda (TAP-09) FC 170, rests on n=1
  (one reading) and is not a median in any meaningful sense.
  **FC is strikingly low across the whole basin by the programme's
  standards**: no station median exceeds 43 MPN/100 ml (n≥2), against
  the 2,500 MPN/100 ml bathing criterion — the Tapi's problem in 2024
  is BOD/DO, not faecal coliform. Main-stem FC medians are 2–19.
- **Lowest DO minima:** Burai (TAP-29) **2.3 mg/l**; Mor (TAP-20)
  3.4; Rangavali (TAP-32) and Panzara (TAP-30) 3.8; Ajnad (TAP-06)
  3.9; Bhusawal (TAP-07) 4.0. Only these five stations fall below the
  4 mg/l DO criterion on their annual minimum. Every Gujarat main-stem
  station keeps DO ≥6.2 mg/l.
- **pH:** annual maxima exceed the 8.5 bathing upper limit at 16 of
  34 stations (all in Maharashtra/Madhya Pradesh: Hatnur 8.61, Nepa
  Nagar D/S 8.6, Bhusawal 9.2, Ajnad 9.1, Ubad 9.1, Girna Malegaon
  8.8, Girna Jalgaon 8.7, Purna Andura 8.8, Purna Asegaon 8.6, Bori
  8.7, Burai 9.1, Gomai 9.1, Hiwara 8.7, Mor 9.1, Titur 8.7, Waghur
  9.1). No Gujarat station exceeds 8.48. No station falls below pH
  6.5 (lowest minimum 6.67, Kim).
- **BOD above the 3 mg/l criterion (annual mean): 18 of 34 stations**
  (all 8 Maharashtra main-stem/tributary stations in the middle
  reach and the Purna/Girna tributaries); 16 of 34 at or below 3.
- Sample sizes (BOD n): 12 for 13 stations, 10 for 2 (2115, 3203),
  7 for 1 (1907), 6 for 4 (1251, 2155, 1913, 2666), 5 for 6, 4 for 2
  (1466, 1252), 3 for 2 (2674, 2658), 2 for 3 (2652, 2667, 2710),
  1 for 1 (30045). FC n is nearly identical: 12 for 14 stations,
  10 for 1 (3203), 7 for 1 (1907), 6 for 4, 5 for 6, 4 for 2 (1466,
  1252), 3 for 2 (2674, 2658), 2 for 3 (2667, 2710, 2652), 1 for 1
  (30045). FS is published for 28 of 34 stations and its median is
  the 2 MPN/100 ml reporting floor at all 28 of them — and its full
  range is 2–2 at 26 of them (see "Bacteriological gaps").

## Snapshots vs series

All 34 rows are **2024 annual snapshots**. There is no multi-year
annual-mean series for any station in this file, so `bod_trend` and
`bod_change_pct` are blank on every row and no trend was computed.

What looks like a time series, and is not:

- **PRS station maxima** (2019 & 2021 in PRS 2022; 2022–23 in PRS 2025
  Annexure II; 2024 in PRS 2025 Annexure XIV) are *maxima*, not annual
  means, and are recorded in the `source` string only — never in a
  per-year cell. A maximum cannot be compared with an annual mean.
- **MPR monthly readings** (Gujarat MPR Nov 2025: GPCB monthly values
  Jun 2021–Nov 2025 at 7 Surat locations + Kim + Dadhal; Maharashtra
  MPR Nov 2025: MPCB Apr 2024–Mar 2025 stretch min/max) are monthly
  spot values or stretch ranges, recorded in the `source` string only
  — never in a per-year cell. A single month is not an annual mean
  and a stretch range is not a station mean.
- **CPCB 2013 annual means** are the same statistic as the 2024
  annual means (annual mean BOD), but they are two points 11 years
  apart, 2013 n= is unpublished, and the intervening years are
  missing — so they are a NOTES comparison only, never cells and
  never a trend. The comparison is below.

### 2013 vs 2024 annual-mean BOD (CPCB 2013 vs CPCB NWMP 2024)

23 stations have a BOD annual mean in both years. 17 are higher in
2024, 6 are lower. The middle reach got worse; Surat city got
better; the Purna at Andura and the Pedhi got much better; the
Burai and the Mor got much worse.

| Code | Station | BOD mean 2013 | BOD mean 2024 | Change |
|---|---|---|---|---|
| 1313 | Tapi at Ajnad | 3.8 | 4.9 | +1.1 |
| 1251 | Tapi at Bhusawal U/S | 3.4 | 5.7 | +2.3 |
| 1314 | Tapi at Ubad | 3.1 | 3.8 | +0.7 |
| 1247 | Tapi at Mandavi | 0.5 | 1.2 | +0.7 |
| 1248 | Tapi at Surat U/S Kathore | 3.1 | 1.3 | −1.8 |
| 1982 | Tapi at Rander Bridge | 1.2 | 1.6 | +0.4 |
| 1983 | Tapi near Bardoli | 3.6 | 1.0 | −2.6 |
| 2071 | Tapi at ONGC Bridge | 1.6 | 2.0 | +0.4 |
| 2070 | Kim at Sahol Bridge | 3.0 | 2.1 | −0.9 |
| 1253 | Girna at Malegaon | 2.8 | 4.4 | +1.6 |
| 1252 | Girna at Jalgaon | 2.7 | 3.5 | +0.8 |
| 1907 | Rangavali at Navapur | 3.5 | 4.0 | +0.5 |
| 2155 | Purna at Andura | 9.8 | 5.6 | −4.2 |
| 2652 | Amravati at Dondaicha | 4.8 | 4.2 | −0.6 |
| 2658 | Bori D/S Amalner | 3.0 | 3.2 | +0.2 |
| 2659 | Burai, Mukudas | 2.9 | 6.6 | +3.7 |
| 2666 | Gomai D/S Shahada | 2.8 | 4.8 | +2.0 |
| 2667 | Hiwara D/S Pachora | 2.8 | 3.0 | +0.2 |
| 2674 | Mor near Padalashe | 2.9 | 6.6 | +3.7 |
| 2684 | Panzara, Dhule | 2.6 | 3.5 | +0.9 |
| 2695 | Pedhi, Dadhi-Pedhi | 8.3 | 4.7 | −3.6 |
| 2710 | Titur D/S Chalisgaon | 2.8 | 3.4 | +0.6 |
| 2718 | Waghur, Sakegaon | 2.6 | 3.9 | +1.3 |

Caveats: 2013 n= is not published on the CPCB 2013 page and its
sampling frequency is unstated; 2013 DO/pH/FC are also means, while
2024 reports DO minimum and FC median, so only BOD means are
compared here — DO, pH and FC are not compared across the two years.
2013 FC means are strikingly high at Surat (ONGC FC mean 23,991;
Rander 3,747; Kathore 510) against 2024 FC medians of 12/14/11 —
but a mean and a median over different sample sets cannot be
compared, so no conclusion is drawn from that contrast. Two 2013
stations have no 2024 counterpart (see "Gaps"): Denwa near Sarni
(2127, BOD mean 2.4 in 2013) and Morna at Akola (2675, BOD mean
26.6 in 2013, max 78 — the highest 2013 mean in the basin).

## Worst station

- **By BOD: Purna at Dhupeshwar, U/S of Malkapur water works
  (TAP-19)** — 2024 annual mean 7.3 mg/l (n=6, range 3.0–20.0);
  PRS 2022 station max 6.8 (2019 & 2021); PRS 2025 station max 5
  (2022–23); PRS 2025 Annexure XIV max 20 (2024); Maharashtra MPR
  Nov 2025 (MPCB Apr 2024–Mar 2025): Purna Dhupeshwar–Asegaon
  stretch BOD max 20 mg/l.
- **By FC (n≥2): Amravati at Dadhal, Ankleshwar (TAP-34)** — 2024
  median 43 MPN/100 ml (n=10, range 40–110); Gujarat MPR Nov 2025
  (GPCB monthly, Dadhal): Jan–May 2025 BOD <1 mg/l, Jan 2025 FC 33.
  The n=1 Kukurmunda figure (170) is a single reading, not a median.
- **By DO: Burai before Tapi confluence (TAP-29)** — annual minimum
  2.3 mg/l (2024), BOD mean 6.6 (max 18.0).

## Worst stretch (year by year)

CPCB PRS 2025 is the current classification; MPCB's Nov 2025 MPR
gives different current priorities for the same stretches (last
column) — the file follows CPCB.

| Stretch | PRS 2018 | PRS 2022 | PRS 2025 (current) | MPCB Nov 2025 (current, per MPCB) |
|---|---|---|---|---|
| **Pedhi, Dadhi-Pedhi / Narayanpur–Bhatkuli** | — | — | **III**, max 12 (2022–23) | IV, BOD max 6.5 (Apr 2024–Mar 2025) |
| **Tapi, Burhanpur–Ubad / Raver–Shahada** | **III** (Raver–Shahada, max 18.5) | **III** (Raver–Shahada, max 18.5, no change) | **IV** (Burhanpur–Ubad, max 9.6 at Prakasha) | **III** (Raver–Shahada, BOD 7.5–12) |
| Tapi, Nepanagar–Burhanpur / at Hatnur | **IV** (Nepanagar–Burhanpur) | **V** (along Burhanpur, max 6.0) | **V** (at Hatnur, max 4) | — |
| Tapi, Khadod (Bardoli)–Surat / along Nizhar | **IV** (Khadod–Surat, max 8) | **V** (along Nizhar, max 3.4) | **delisted** (not in Table 3.9) | — |
| Purna, Achalpur–Dhuleshwar / Dhupeshwar–Asegaon | **III** (Dhupeshwar–Asegaon) | — | **V** | **III** (BOD 3.8–20) |
| Mor, Jalgaon–Amoda / near Padalashe | — | — | **V** (max 3.8, 2022–23) | **III** (BOD 12) |
| Girna, Malegaon–Jalgaon | **IV** | — | **V** (max 4.8, 2022–23) | **IV** (BOD 4–7.6) |
| Waghur, Sunasgaon–Sakegaon | **III** (Sunasgaon–Sakegaon) | **III** (along Jalgaon, max 11.0) | **V** (max 3.6, 2022–23) | **V** (BOD 4.8) |
| Titur, along Chalisgaon | — | **III** (along Chalisgaon, max 11.5) | **V** (max 3.6, 2022–23) | **V** (BOD 3.8) |
| Burai, along Dhule | — | **IV** (along Dhule, max 9.2) | **V** (max 3.4, 2022–23) | **III** (BOD 18; listed under the MPR's "Non-polluted Rivers" heading — see "Discrepancies") |
| Bori, along Amalner | **IV** (along Amalner) | — | **V** (max 4, 2022–23) | **V** (BOD 3.6) |
| Gomai, Lonkheda–Shahada | — | — | **V** (max 4, 2022–23) | **III** (BOD 11) |
| Rangavali, Tintemba–Navapur | — | — | **V** (max 4, 2022–23) | **IV** (BOD 8.5) |
| Panzara, Varkhede–Dhule | — | — | **V** (max 4.2, 2022–23) | **V** (BOD 4.4) |
| Hiwara, Pachora–Nimbora | — | — | **V** (max 4.2, 2022–23) | Non-polluted (BOD 3) |
| Amravati (Dhule), Dondaicha | — | — | not listed as a stretch in PRS 2025 | **V** (BOD 5.2; listed under "Non-polluted Rivers") |
| Amravati (Bharuch), Dadhal–Ankleshwar | — | not listed in Gujarat table | **V** (max 5, 2022–23) | — |

**The worst stretch in the basin by current CPCB priority is the
Pedhi (Priority III)** — the only Priority III stretch left in the
basin in PRS 2025. Historically the worst was the Tapi
Raver–Shahada stretch (Priority III in 2018 and 2022, max BOD 18.5),
now Priority IV in PRS 2025 (Burhanpur–Ubad, max 9.6 at Prakasha, a
station with no NWMP 2024 row — see "Gaps"). The Gujarat Tapi
stretch was delisted in PRS 2025: it is not in Table 3.9 at all, and
its 2018 entry (Khadod–Surat, IV, max 8) appears only in Annexure IX
(2018 stretches not identified in 2025). The single worst
station-maximum in 2024 is Purna at Malkapur, 20.0 mg/l.

## Per-station trace — NWMP 2024 annual statistics

BOD = annual mean mg/l (range, n). DO = annual min–max mg/l. pH =
published range only (no annual mean). FC / FS / TC = median MPN/100
ml (n). "—" = not published. BOD minima of exactly 1.0 are a
reporting floor — read as "≤1.0". FS medians of exactly 2 are the
reporting floor — read as "≤2".

| Code | Station | BOD mean mg/l (range, n) | DO min–max mg/l | pH range | FC median MPN/100 ml (n) | FS median (n) | TC median (n) |
|---|---|---|---|---|---|---|---|
| TAP-01 | Tapi at Khedi, Betul | 1.9 (1.8–2, n=4) | 7.1–7.2 | 7.14–7.72 | 3 (n=4) | — | 36 (n=4) |
| TAP-02 | Tapi at Nepanagar | 1.2 (1–1.5, n=12) | 6.8–7.7 | 7.3–8.5 | 2 (n=12) | — | 47 (n=12) |
| TAP-03 | Tapti at Nepa Nagar 100 m D/S after mixing Pandhar Nalla | 1.3 (1.2–1.4, n=10) | 6.5–7.6 | 7.1–8.6 | 2 (n=12) | — | 58 (n=11) |
| TAP-04 | Tapi at Burhanpur | 1.5 (1–2.2, n=12) | 6.7–7.8 | 7.3–8.45 | 2 (n=12) | 2 (n=3) | 74 (n=12) |
| TAP-05 | Tapi at Hatnur M.P. | 1.7 (1.2–2.4, n=12) | 6.7–7.7 | 7.4–8.61 | 2 (n=12) | 2 (n=2) | 89 (n=12) |
| TAP-06 | Tapi at Ajnad, Raver | 4.9 (2.8–12, n=12) | 3.9–6 | 7.4–9.1 | 6 (n=12) | 2 (n=12) | 46 (n=12) |
| TAP-07 | Tapi at Bhusawal U/S | 5.7 (3–8, n=6) | 4–5.8 | 8.2–9.2 | 19 (n=6) | 2 (n=6) | 210 (n=6) |
| TAP-08 | Tapi at Ubad, Shahada | 3.8 (3–7.5, n=12) | 5–7.5 | 7.1–9.1 | 5 (n=12) | 2 (n=12) | 48 (n=12) |
| TAP-09 | Tapi at Kukurmunda, Nizhar | 1.9 (1.9–1.9, n=1) | 7.6–7.6 | 8.47–8.47 | 170 (n=1) | — | 1100 (n=1) |
| TAP-10 | Tapi at Ukai, Sherula Bridge | 1.1 (1–1.9, n=12) | 7.2–8.1 | 6.8–8.48 | 2 (n=12) | — | 14 (n=12) |
| TAP-11 | Tapi at Mandavi | 1.2 (1–2.5, n=12) | 6.2–8 | 7.44–8.46 | 2 (n=12) | 2 (n=9) | 16 (n=12) |
| TAP-12 | Tapi near Bardoli (Kapp Bridge) | 1 (1–1.3, n=12) | 6.9–7.8 | 7.46–8.48 | 2 (n=12) | 2 (n=11) | 10 (n=12) |
| TAP-13 | Tapi at Kathore (NH-8 Bridge) U/S Surat City | 1.2 (1–1.7, n=12) | 6.8–8 | 7.07–8.47 | 11 (n=12) | 2 (n=10) | 33 (n=12) |
| TAP-14 | Tapi at Surat U/S Kathore | 1.3 (1–2, n=12) | 6.8–7.4 | 7.18–8.48 | 11 (n=12) | 2 (n=10) | 33 (n=12) |
| TAP-15 | Tapi at Rander Bridge, Surat | 1.6 (1.1–2, n=12) | 6.5–7.4 | 7.12–8.48 | 14 (n=12) | 2 (n=7) | 40 (n=12) |
| TAP-16 | Tapi at ONGC Bridge, Surat | 2 (1.3–2.8, n=12) | 6.2–7.3 | 6.72–8.46 | 12 (n=12) | 2 (n=7) | 40 (n=12) |
| TAP-17 | Purna near Achalpur–Amravati road bridge, Asegaon (tributary) | 3.5 (3.2–3.8, n=5) | 5.6–8.9 | 8.2–8.6 | 26 (n=5) | 2 (n=5) | 150 (n=5) |
| TAP-18 | Purna at D/S of Morna confluence, Andura (tributary) | 5.6 (3.4–9.5, n=6) | 4.8–6.4 | 8.1–8.8 | 32 (n=6) | 2 (n=6) | 210 (n=6) |
| TAP-19 | Purna at Dhupeshwar, U/S Malkapur water works (tributary) | 7.3 (3–20, n=6) | 5.6–6.9 | 7.9–8.5 | 27 (n=6) | 2 (n=6) | 140 (n=6) |
| TAP-20 | Mor near Padalashe (tributary) | 6.6 (3.8–12, n=3) | 3.4–5.2 | 8.3–9.1 | 14 (n=3) | 2 (n=3) | 120 (n=3) |
| TAP-21 | Pedhi near Dadhi-Pedhi (tributary) | 4.7 (3.5–6.5, n=5) | 5–7.1 | 7.9–8.5 | 22 (n=5) | 2 (n=5) | 120 (n=5) |
| TAP-22 | Girna at Malegaon road bridge (tributary) | 4.4 (3–7.6, n=5) | 4.2–5.6 | 7.8–8.8 | 7 (n=5) | 2 (n=5) | 70 (n=5) |
| TAP-23 | Girna at Jalgaon, pump house intake (tributary) | 3.5 (3.2–4, n=4) | 5.1–5.4 | 8.1–8.7 | 7 (n=4) | 2 (n=4) | 71 (n=4) |
| TAP-24 | Hiwara at D/S of Pachora (tributary) | 3 (3–3, n=2) | 4.9–5.6 | 8.2–8.7 | 14 (n=2) | 2 (n=2) | 145 (n=2) |
| TAP-25 | Titur at D/S of Chalisgaon (tributary) | 3.4 (3–3.8, n=2) | 4.9–4.9 | 8.3–8.7 | 16 (n=2) | 2 (n=2) | 135 (n=2) |
| TAP-26 | Waghur at Sakegaon (tributary) | 3.9 (3.2–4.8, n=5) | 4.9–5.3 | 8.2–9.1 | 11 (n=5) | 2 (n=5) | 94 (n=5) |
| TAP-27 | Bori D/S of Amalner (tributary) | 3.2 (3.2–3.2, n=3) | 5.1–5.5 | 8–8.7 | 6 (n=3) | 2 (n=3) | 94 (n=3) |
| TAP-28 | Amravati at D/S of Dondaicha (tributary) | 4.2 (3.2–5.2, n=2) | 5.3–5.7 | 8.4–8.5 | 20 (n=2) | 2 (n=2) | 140 (n=2) |
| TAP-29 | Burai before Tapi confluence, Mukudas (tributary) | 6.6 (3.2–18, n=5) | 2.3–5.9 | 8.1–9.1 | 21 (n=5) | 2 (n=5) | 210 (n=5) |
| TAP-30 | Panzara near Panzarakan SSK (tributary) | 3.5 (3.2–4.4, n=5) | 3.8–5.7 | 8.3–8.5 | 12 (n=5) | 2 (n=5) | 120 (n=5) |
| TAP-31 | Gomai D/S of Shahada (tributary) | 4.8 (3–11, n=6) | 4.4–6 | 7.6–9.1 | 6 (n=6) | 2 (n=6) | 84 (n=6) |
| TAP-32 | Rangavali at D/S of Navapur (tributary) | 4 (2.6–8.5, n=7) | 3.8–6.2 | 7.6–8.5 | 14 (n=7) | 2 (n=7) | 140 (n=7) |
| TAP-33 | Kim at Sahol Bridge (tributary) | 2.1 (1–2.9, n=12) | 5.3–7.3 | 6.67–8.47 | 14 (n=12) | 2 (n=10) | 35 (n=12) |
| TAP-34 | Amravati at Dadhal, Ankleshwar (coastal stream) | 1.2 (1–2.8, n=10) | 5.2–8.4 | 7.61–8.45 | 43 (n=10) | — | 155 (n=10) |

COD (annual mean mg/l, n, range) and other parameters, from NWMP 2024
physicochemical table — in the per-row `source` strings; summarised
here because COD is the best industrial-effluent signal in the file:

| Code | COD mean (range, n) | Conductivity min–max umho/cm | Turbidity min–max mg/l | TDS min–max mg/l |
|---|---|---|---|---|
| TAP-01 | 10 (8–12, n=4) | 693–823 | 2–4 | 431–545 |
| TAP-02 | 11.6 (8–16, n=12) | 268–3784 | 1–74.5 | 166–270 |
| TAP-03 | 15.2 (10–18, n=12) | 284–445 | 1–78 | 177–276 |
| TAP-04 | 20 (12–40, n=12) | 275–807 | 1.8–100.8 | 171–526 |
| TAP-05 | 21.6 (14–37, n=12) | 274–1096 | 1.8–111.4 | 168–660 |
| TAP-06 | 22 (8–44, n=12) | 354–5125 | 1.05–73.5 | 264–782 |
| TAP-07 | 19.3 (12–32, n=6) | 327–811 | 1.02–323 | 264–710 |
| TAP-08 | 19 (8.4–28, n=12) | 347–855 | 1.09–798 | 290–668 |
| TAP-09 | 9.7 (9.7–9.7, n=1) | 480–480 | 3.1–3.1 | 312–312 |
| TAP-10 | 5.8 (5–10, n=12) | 327–1030 | 1–1 | 196–642 |
| TAP-11 | 7 (5–12, n=12) | 345–536 | 1–3 | 200–312 |
| TAP-12 | 5.8 (5–7, n=12) | 361–545 | 1–2 | 210–316 |
| TAP-13 | 9.1 (5–27, n=12) | 409–652 | 1–3 | 236–378 |
| TAP-14 | 8.4 (6–12, n=12) | 377–669 | 1–3 | 220–388 |
| TAP-15 | 9.6 (6–14, n=12) | 398–933 | 1–3 | 232–542 |
| TAP-16 | 20.6 (7–28, n=12) | 419–46770 | 1–4 | 242–34158 |
| TAP-17 | 11.6 (10.8–12, n=5) | 601–794 | 1–15 | 436–624 |
| TAP-18 | 22.8 (12.4–52, n=6) | 652–10750 | 2.2–1100 | 489–2418 |
| TAP-19 | 23.7 (8.4–59.6, n=6) | 832–10720 | 3.3–900 | 647–3160 |
| TAP-20 | 22.7 (16–36, n=3) | 262–512 | 16.3–122 | 194–404 |
| TAP-21 | 15.9 (11.2–27.6, n=5) | 934–7670 | 1–160 | 634–1144 |
| TAP-22 | 16.8 (8–28, n=5) | 353–769 | 1.08–34 | 276–682 |
| TAP-23 | 11 (8–12, n=4) | 486–895 | 1.04–22.9 | 354–795 |
| TAP-24 | 10 (8–12, n=2) | 484–523 | 3.8–6.73 | 376–426 |
| TAP-25 | 14 (12–16, n=2) | 523–565 | 3.8–6.38 | 423–426 |
| TAP-26 | 14.4 (8–20, n=5) | 522–850 | 1.04–83.5 | 412–748 |
| TAP-27 | 10.7 (8–12, n=3) | 521–1012 | 1.06–6.31 | 396–812 |
| TAP-28 | 12 (12–12, n=2) | 517–704 | 1.05–2.44 | 403–592 |
| TAP-29 | 23.2 (8–64, n=5) | 395–689 | 1.03–1279 | 312–589 |
| TAP-30 | 13.6 (8–20, n=5) | 382–1028 | 1.05–6.14 | 276–792 |
| TAP-31 | 17.3 (8–36, n=6) | 509–1014 | 1.06–11.8 | 318–906 |
| TAP-32 | 17.1 (8–28, n=7) | 328–602 | 1–609 | 248–511 |
| TAP-33 | 13.7 (10–18, n=12) | 462–7290 | 1–3 | 268–4228 |
| TAP-34 | 7.4 (5–15, n=10) | 403–1600 | 1–22 | 258–1050 |

## Cross-checks

### Maharashtra MPR Nov 2025 (MPCB Apr 2024–Mar 2025) stretch maxima vs NWMP 2024 station maxima

The MPCB stretch table's BOD maxima agree with the NWMP 2024 station
maxima wherever they overlap — an independent check on the bbox
parse (same monitoring, different document):

| Stretch (MPCB) | MPCB max | NWMP 2024 station max it matches |
|---|---|---|
| Tapi, Raver–Shahada | 12 | Ajnad (TAP-06) 12.0 |
| Purna, Dhupeshwar–Asegaon | 20 | Purna at Malkapur (TAP-19) 20.0 |
| Mor, Jalgaon–Amoda | 12 | Mor (TAP-20) 12.0 |
| Pedhi, Narayanpur–Bhatkuli | 6.5 | Pedhi (TAP-21) 6.5 |
| Waghur, Sunasgaon–Sakegaon | 4.8 | Waghur (TAP-26) 4.8 |
| Girna, Malegaon–Jalgaon | 7.6 | Girna at Malegaon (TAP-22) 7.6 |
| Titur, along Chalisgaon | 3.8 | Titur (TAP-25) 3.8 |
| Gomai, Lonkheda–Shahada | 11 | Gomai (TAP-31) 11.0 |
| Rangavali, Tintemba–Navapur | 8.5 | Rangavali (TAP-32) 8.5 |
| Panzara, Varkhede–Dhule | 4.4 | Panzara (TAP-30) 4.4 |
| Burai | 18 | Burai (TAP-29) 18.0 |
| Amravati (Dhule) | 5.2 | Amravati at Dondaicha (TAP-28) 5.2 |
| Hiwara, Pachora–Nimbora | 3 | Hiwara (TAP-24) 3.0 |

One mismatch: Bori, along Amalner — MPCB max 3.6 vs NWMP 2024 station
max 3.2 (TAP-27). The windows differ (Apr 2024–Mar 2025 vs calendar
2024), so a 0.4 mg/l difference is expected, not an error. The
MPCB table's *priorities* disagree with CPCB PRS 2025 on Tapi (III
vs IV), Purna (III vs V), Mor (III vs V), Pedhi (IV vs III), Gomai
(III vs V), Rangavali (IV vs V) and Girna (IV vs V) — the file
follows CPCB PRS 2025 for priority labels.

### PRS 2025 Annexure XIV (2024 max BOD) vs NWMP 2024 maxima

Spot-checked for 8 stations; Annexure XIV equals the NWMP 2024
maximum in every case read: Burhanpur 2.2, Hatnur 2.4, Ajnad 12,
Bhusawal 8, Ubad 7.5, Purna Asegaon 3.8, Purna Andura 9.5, Purna
Malkapur 20. (Annexure XIV values are recorded in the per-row
`source` strings only where read directly.)

### Gujarat MPR Nov 2025 — Surat monthly series (GPCB, Jun 2021–Nov 2025)

Seven Surat locations, one reading per month (54 months). Latest
month, Nov 2025, read directly from the MPR table:

| Location | pH | DO mg/l | BOD mg/l | COD mg/l | FC MPN/100 ml | TC MPN/100 ml |
|---|---|---|---|---|---|---|
| Kathor, NH-8 | 7.72 | 7.5 | 1.1 | 8 | 13 | 31 |
| Varachha Bridge | 7.55 | 7.8 | 1.5 | 8 | 27 | 47 |
| ONGC Bridge | 7.64 | 7.3 | 1.2 | 8 | 33 | 80 |
| Rander | 7.92 | 7.5 | 0.9 | 6 | 17 | 38 |
| Swami Vivekanand Bridge | 7.91 | 7.6 | 1.2 | 9 | 31 | 63 |
| Sardar Bridge | 8.07 | 7.3 | 1.4 | 10 | 17 | 70 |
| Umara Temple | 8.09 | 7.0 | 1.9 | — | 21 | 48 |

For scale, the same table's Jun 2021 row: Kathor BOD 1.0, ONGC 1.9,
Rander 0.9, Swami Vivekanand 2.8 (the highest monthly spot BOD seen
in the months read in full), Sardar 2.6, Umara 2.0; lowest monthly DO
seen 4.8 mg/l (Swami Vivekanand Bridge, Jul 2021). Varachha Bridge,
Swami Vivekanand Bridge, Sardar Bridge and Umara Temple are GPCB
Surat-city locations with no NWMP 2024 row; only Kathor, Rander and
ONGC Bridge overlap NWMP stations (TAP-13/14, TAP-15, TAP-16). The
MPR does not distinguish NWMP 47 (Kathore NH-8) from NWMP 1248
(Surat U/S Kathore) — both are the Kathore point, so the same MPR
note is carried on both rows, flagged as such. Kim at Sahol Bridge
(GPCB monthly, Jun 2021–Nov 2025): Nov 2025 pH 7.98, DO 7.3, BOD
1.0, COD 7, FC 49, TC 140; monthly BOD 1.0–2.9 over the series; Feb
2025 FC 350 / TC 1,600 spike. Amravati at Dadhal (GPCB monthly):
Jan–May 2025 BOD <1 mg/l throughout.

## Coordinate decisions

- **No coordinate substitutions were made.** All 34 coordinates are
  kept as published by CPCB NWMP 2024 (`coord_source` = "CPCB NWMP
  2024 published station coordinates"), including the two tensions
  below.
- **NWMP 1466 (TAP-01, Tapi at Khedi, Betul) — basin spelling.**
  The table prints River=TAPI but Basin=Sub-basin=TAPTI (the Madhya
  Pradesh spelling of the river). The station is on the Tapi at
  Khedi, near the origin reach, and is included as the uppermost
  main-stem station.
- **NWMP 3203 (TAP-34, Amravati at Dadhal, Ankleshwar) — basin
  grouping.** The table prints the basin column as TAPI for this row,
  but the Amravati at Dadhal (Bharuch) flows to the Narmada estuary /
  Gulf of Khambhat, not to the Tapi. It is included because CPCB
  groups it under the Tapi basin in NWMP 2024 — the same
  administrative-grouping precedent as the Mahanadi coastal streams —
  and is marked "(coastal stream)" and flagged in its `source`
  string so it is never read as a Tapi tributary. The Kim (TAP-33)
  is likewise a Gulf coastal river, grouped under basin TAPI by CPCB;
  it is marked "(tributary)" following the NWMP river column, with
  the grouping noted here.
- **NWMP 9 / 2115 (TAP-02 / TAP-03) — paired stations ~100 m apart.**
  NWMP 9 ("Tapi at Nepanagar", 21.4345, 76.436556) and NWMP 2115
  ("Tapti at Nepa Nagar 100 m D/S after mixing Pandhar Nalla",
  21.435417, 76.436112) sit ~100 m apart at Nepanagar. Both are kept:
  the two rows carry different readings (BOD means 1.2 vs 1.3; TC
  medians 47 vs 58; COD means 11.6 vs 15.2).
- **NWMP 46 (TAP-10, Tapi at Ukai, Sherula Bridge) — district.**
  NWMP 2024 prints District=NAVSARI; Sherula/Ukai sits in Tapi
  district. The NWMP district is kept as printed in the source
  discussion and the `geocode_place` omits the district rather than
  repeating a likely CPCB district error.
- **NWMP 1250 (TAP-05, Tapi at Hatnur) — state.** NWMP prints
  District=BURHANPUR and PRS lists Hatnur under Madhya Pradesh;
  state is Madhya Pradesh. (Hatnur village, Burhanpur district, MP —
  not to be confused with Hathnur in Maharashtra.)
- **NWMP 30045 (TAP-09, Tapi at Kukurmunda) — border station.**
  NWMP prints State=GUJARAT with "(MAHARASHTRA AND GUJARAT)" in the
  location; PRS 2022 calls it "RIVER TAPI AT NIZHAR (MAHARASHTRA
  GUJARAT)". State is Gujarat per NWMP 2024.
- **Downstream ordering judgement calls:** main-stem order follows
  longitude westward (Khedi 78.15 → ONGC 72.74), which agrees with
  the PRS ordering; Kathore (47, 72.952) is placed before Surat U/S
  (1248, 72.935) — both are the Kathore point, 47 is the NH-8 bridge
  U/S of Surat City. Ukai (46, 73.566) sits between Kukurmunda
  (74.194) and Mandavi (73.301). Tributary order is by river group in
  approximate confluence order (Purna system, Girna system, then
  direct Tapi tributaries westward); the order among the
  Jalgaon-district tributaries is approximate.
- **Duplicate/near-duplicate coordinates, distinct rows (both kept):**
  NWMP 9 / 2115 (see above). No other two stations share a
  coordinate.

## Bacteriological gaps

- **FS sits at the reporting floor almost everywhere.** FS median is
  2 MPN/100 ml at all 28 stations where FS is published, and its full
  range is 2–2 at 26 of them — read as "≤2", not as a measured
  concentration. The only FS variation anywhere in the file is at Kim
  (2070) and ONGC Bridge (2071), range 2–6, median still 2. FS is not
  published at all for Khedi (1466), Nepanagar (9), Nepa Nagar D/S
  (2115), Ukai (46), Kukurmunda (30045) and Amravati Dadhal (3203).
- **FC floor:** the lowest published FC value is 2 MPN/100 ml (e.g.
  Nepanagar, Burhanpur, Hatnur, Ukai, Mandavi, Bardoli — FC median 2,
  n=12, range 2–2 at Nepanagar and Burhanpur). Read as "≤2".
- **Thin-n medians:** Kukurmunda (30045, TAP-09) FC 170 rests on
  n=1; Hiwara (2667) FC 14 and Titur (2710) FC 16 rest on n=2;
  Amravati at Dondaicha (2652) FC 20 rests on n=2; Mor (2674) FC 14
  rests on n=3; Bori (2658) FC 6 rests on n=3. These are thin
  medians, flagged in the `source` strings (30045) and here.
- **E. coli:** published for only 8 stations, all at the floor
  (Burhanpur n=1 median 2; Ajnad n=1 median 2; Mandavi n=2 median 2;
  Bardoli n=2 median 2; Kathore n=2 median 6; Surat U/S n=2 median 6;
  Rander n=3 median 2; ONGC n=2 median 9; Kim n=2 median 6). Noted
  in the per-row `source` strings where published; there is no
  E. coli column in the schema.
- **No FC/FS gap of the Mahanadi kind:** every Tapi station has an FC
  median published (34/34), unlike the Mahanadi file's 14 TC-only
  Chhattisgarh stations.

## Discrepancies and quirks (all flagged in the per-row `source` strings)

- **Parser fix — NWMP 2115:** the first parse dropped this station
  because its name-wrap line "100 METRE D/S AFTER MIXING" was
  mistaken for station code 100. `parse_nwmp2024_tap.py` now skips a
  "100 METRE" line when looking for the code; the station parses
  with BOD mean 1.3 (n=10), matching the `-layout` text line
  (10 / 1.2 / 1.4 / 1.3).
- **PRS 2025 Annexure II layout:** the Ajnad (1313) and Bhusawal
  (1251) 2022–23 maxima both read as 4 mg/l from the right-hand max
  column of a column-shifted table; the stretch maximum for the same
  period is 9.6 (Prakasha, 30044 — a station with no NWMP 2024 row).
  The 4s are recorded as printed.
- **PRS 2025 Ajand / Prakasha stations (30043, 30044):** PRS 2025
  lists two further main-stem stations — "Tapi at Ajnad,
  (Maharashtra)" (30043, max 6.2 in 2022–23, "—" in 2024) and
  "Tapi at Prakasha, (Maharashtra)" (30044, max 9.6 in 2022–23, "—"
  in 2024). Neither appears in NWMP 2024, so neither is a row in
  this file; Prakasha's 9.6 is the stretch maximum for
  Burhanpur–Ubad in PRS 2025. See "Gaps".
- **Conductivity anomalies (published as printed):** Nepanagar (9)
  max 3,784 umho/cm; Ajnad (1313) max 5,125; Purna Andura (2155)
  max 10,750; Purna Malkapur (1913) max 10,720; Pedhi (2695) max
  7,670; Kim (2070) max 7,290 (tidal); ONGC (2071) max 46,770 with
  TDS max 34,158 mg/l (estuarine/tidal — the downstream-most
  station, near Hazira).
- **Turbidity maxima (published as printed):** Burai (2659) 1,279
  mg/l; Purna Andura (2155) 1,100; Purna Malkapur (1913) 900; Ubad
  (1314) 798; Rangavali (1907) 609; Bhusawal (1251) 323.
- **BOD floored at 1.0:** minima of exactly 1.0 mg/l at many stations
  (e.g. Bardoli, all readings 1.0–1.3, n=12; all five Surat-city
  stations) — read as "≤1.0", per the Subarnarekha / Periyar /
  Mahanadi precedent.
- **Maharashtra MPR "Mehkar MC" line:** under Bhusawal the MPR says
  "From Mehkar MC 11 MLD untreated sewage is discharged into Tapi
  river directly" — Mehkar is in Buldana district, on the Purna, not
  on the Tapi at Bhusawal. Treated as an MPR copy error; the 11 MLD
  figure is not used anywhere in this file.
- **Maharashtra MPR Burai placement:** Burai appears in the MPR's
  "Non-polluted Rivers" section with BOD 18/18 and current priority
  III — the section heading and the priority disagree, and CPCB PRS
  2025 lists Burai V. Recorded as printed; the file follows CPCB.
- **Gujarat MPR Tapi action-plan status:** the MPR's status table
  lists "Tapi, Kadod, IV" and reports 52 STPs under "Tapi
  Suddhikaran" with land issues in 30 — that is the 2018 PRS entry
  carried forward, not the PRS 2025 position (Gujarat Tapi delisted).
- **CPCB 2013 page quirks:** the 3203 (Amravati, Dadhal) row is
  truncated in the crawl after conductivity, so no 2013 BOD/FC/TC
  is used for it; the 2071 (ONGC) row ends after the FC mean, so no
  2013 TC is used for it; station 1314 is spelled "UPHAD" on the 2013
  page (Ubad).

## Gaps — what is not in this file

- No multi-year annual-mean series for any station; no trend for any
  station (see "Snapshots vs series"). The 2013 comparison covers 23
  stations and two points only.
- No NWMP 2024 station at the Multai origin, in the estuary below
  ONGC Bridge, or at Prakasha (30044) / Ajnad-duplicate (30043) —
  the two PRS 2025 stations with 2022–23 maxima 9.6 and 6.2. The
  Burhanpur–Ubad stretch maximum (9.6) therefore rests on a station
  that has no 2024 row.
- No 2024 station for the Denwa (2013 code 2127, near Sarni, MP) or
  the Morna (2013 code 2675, Akola) — both were monitored in 2013;
  the Morna's 2013 BOD mean of 26.6 mg/l (max 78) was the highest
  2013 mean in the basin, and its current state is unknown from the
  sources used here.
- No NWMP 2023 (or other adjacent-year) bulletin was parsed; a
  second NWMP year would turn the 2024 snapshot into a two-point
  series, but that parse was not in scope for this layer.
- No MP (Madhya Pradesh) MPR single-month readings were found in a
  usable published form for the Nepanagar–Burhanpur–Hatnur stations;
  the MP Tapti Action Plan (2019) is the only MP-side document used,
  and only for NOTES context.
- No drain-load figures in this file — the 9 drains of the Nepa
  Nagar–Burhanpur stretch (Action Plan 2019) and the Surat-city
  drains in the Gujarat MPR Annexure-II (C) are drains, not river
  stations, per the programme's rule.
- No E. coli column in the schema; the 8 published E. coli medians
  (all ≤9 MPN/100 ml) are noted in the per-row `source` strings
  only.
- FS is unpublished for 6 stations and at the reporting floor (2) at
  26 of the other 28 — FS is effectively uninformative in this basin
  in 2024.

## Files

- `water_quality.csv` — 34 rows, TAP-01…TAP-34 (this directory).
- `wq_NOTES.md` — this file.
- `build_wq_tapi.py` — build script (ORDER list, PRS/MPR dicts, FLAGS,
  `source_text`, validation asserts). Re-running it regenerates the CSV.
- `parse_nwmp2024_tap.py`, `nwmp2024_tapi_parsed.json`,
  `nwmp_tapi_candidates.json` (not produced — no candidate file was
  needed; the 34 codes were enumerated directly from the NWMP basin
  column), `parse_tap.log` — NWMP 2024 parsing inputs/outputs.
- `raw/` — source files used: NWMP 2024 physicochemical +
  bectological PDFs and `-layout` txts; PRS 2022 and PRS 2025 PDFs and
  txts; Gujarat MPR Nov 2025 PDF + txt; Maharashtra MPR Nov 2025 PDF
  + txt; `wq_cpcb_2013_tapi.txt` (CPCB 2013 Tapi table, transcribed
  from the CPCB ENVIS page).
