# Brahmani — `water_quality.csv` — notes

## What this file is

43 CPCB NWMP stations in the Brahmani basin (Odisha + Jharkhand), coded
BRM-01…BRM-43 in downstream order where possible: **20 main-stem stations
(BRM-01…20)** and **23 tributary stations (BRM-21…43)**. By state: 39
Odisha, 4 Jharkhand (the Sankh / South Koel / Karo headwaters).

- Main stem (BRM-01…20): Panposh U/s → Panposh D/s (Deogaon) → Rourkela
  D/s (Jalda) → Rourkela FD/s (Attaghat) → Rourkela FFD/s (Biritola) →
  Bonaigarh → Rengali → Samal → Talcher FU/s → Talcher U/s → Mandapal →
  Talcher D/s (Kamalanga) → Talcher FD/s → Dhenkanal U/s → Dhenkanal D/s →
  Bhuban → Kabatabandha → Dharmasala U/s → Dharmasala D/s → Pottamundai.
- Tributaries (BRM-21…43), grouped by river in confluence order: Sankh
  (Bolba, U/s), South Koel (Basia, Manoharpur, U/s), Karo (Lohojimi U/s,
  Badbil), Kharasrota (Khanditara, Binjharpur, Aul), Nandira (U/s, D/s),
  Kisindajhor, Badajhor, Lingira (U/s, D/s), Tikira (Kaniha U/s, D/s),
  Singda jhor, Banguru nallah, Bangurusingada jhor, Ramiala, Damasala.

**Anchor year is 2024, and every row is a snapshot, not a series** (see
"Snapshots vs series" below). `bod_earliest` = `bod_latest` = the 2024
annual mean BOD; `do_latest` = the 2024 annual **minimum** DO; `ph_latest`
is blank on every row because NWMP 2024 publishes only a pH min–max range,
no annual mean; `fc_latest` / `fs_latest` = the 2024 **median** faecal
coliform / faecal streptococci where published. `bod_trend` and
`bod_change_pct` are blank on every row. Only the 2024 yearly cells are
filled (`bod_2024`, `do_2024`, `fc_2024`, `fs_2024`); all other year
columns are blank.

**NWMP 2024 annual means WERE retrievable for the Brahmani stations** —
all 43 rows rest on the bbox-anchored parse of the CPCB NWMP 2024
physicochemical + bectological tables (see "Sources" and "Cross-checks").
The 4 Jharkhand headwater stations have physicochemical rows only (no
bacteriological row in NWMP 2024), so their FC/FS/TC are blank by design.

**The basin's worst single-month number is NOT a row in this file.**
The Guradih nallah at Rourkela — BOD 5.6 mg/l, DO 3.1, TC 160,000, FC
160,000 MPN/100 ml, Non-Conforming (June 2026 snapshot) — has no NWMP
station, so it appears in "MPR-only stations" below and in the headline
numbers, never as a CSV row. The same applies to 7 other MPR stations
(§"MPR-only stations"). A reader who only opens the CSV will miss the
basin's worst FC figure; that is a deliberate consequence of the
NWMP-stations-only rule (Mahanadi precedent), and it is flagged here so
the assembler does not mistake the CSV's worst row for the basin's worst
reading.

**Station codes are BRM-01…BRM-43.** BRA is not used (that prefix belongs
to the Brahmaputra WQ codes), and no STP code is used in this file.

## CORRECTION to the verification brief — read this first

The verification brief (`data/second_wave_verification/brahmani.md`) as
handed to this build misread the Odisha MPR Annexure-7(a) annual-max BOD
series for the Brahmani, and two of its headline claims do not survive a
positional re-read of the source PDFs. The corrections below were verified
by reading the word coordinates (`pdftotext -bbox`) of the Annexure-7(a)
table in BOTH the June 2026 MPR (PDF p. 84) and the July 2026 MPR
(PDF p. 84), where each value sits directly under its year header. The
layout-text (`-layout`) extraction interleaves this table's cells in
rotated order — the brief evidently read the rotated text. The corrected
figures are used everywhere in this file and its notes; the brief's
figures are recorded here only as the superseded reading.

1. **The Annexure-7(a) Brahmani annual-max BOD series.** The brief gave:
   2017: 4.3 (V) · 2018: 4.8 (IV) · 2019: 6.0 (V) · 2020: 7.6 (IV) ·
   2021: 5.3 (V) · 2022: 6.3 (V) · 2023: 5.6 (V) · 2024: 5.7 (V) ·
   2025: 5.3 (V) · Jan–Jun 2026: 4.4 (V). That series is the true series
   shifted two years to the right (its 2017–2018 values, 4.3 and 4.8, are
   actually the 2024 and 2025 values). The **true series, positionally
   verified** (June 2026 MPR Annexure-7(a), PDF p. 84; identical values at
   identical x-positions in the July 2026 MPR, PDF p. 84):
   **2017: 6.0 (V) · 2018: 7.6 (IV) · 2019: 5.3 (V) · 2020: 6.3 (IV) ·
   2021: 5.6 (V) · 2022: 5.7 (V) · 2023: 5.3 (V) · 2024: 4.3 (V) ·
   2025: 4.8 (V) · Jan–Jun/Jul 2026: 4.4 (V).** Remark in the table:
   "No Improvement". The Guradih and Nandira rows of the same table were
   re-checked the same way and the brief had them RIGHT (Guradih 2017:
   11.3 III → 2026: 5.8 V; Nandira 2017: 13.0 III, 2018: 3.5 V, Clean
   2019–2026) — only the Brahmani row was shifted.
2. **There is NO discrepancy between Annexure-7(a) and the PRS-status
   table.** The brief flagged one ("Annexure-7(a) gives 2024 max 5.7 and
   2025 max 5.3, while the PRS-status table gives 2024 max 4.3 and 2025
   max 4.8"). Under the corrected reading both sources agree exactly:
   2022: 5.7, 2023: 5.3, 2024: 4.3, 2025: 4.8, Jan–Jun/Jul 2026: 4.4
   (June MPR status table; July MPR status table identical). The
   "discrepancy" was an artefact of the shifted series and is withdrawn.
3. **PRS 2025 did NOT ease the Brahmani maximum from 5.7 to 4.8.** The
   brief's "PRS 2025: BOD max 4.8 (basis 2022 & 2023)" conflates two
   things: 4.8 is the **2025 annual maximum** (PRS-status table), while
   the PRS 2025 basis (2022 & 2023) maximum is **5.7** — CPCB PRS 2025
   Annexure II station maxima are Panposh D/s 5.7, Rourkela D/s 5.3,
   Attaghat 4.8, and Table 3.22 / Annexure VIII list the stretch at
   Priority V with max BOD 5.7. **Class is unchanged (Priority V in
   both); the headline maximum ROSE 5.6 (PRS 2022) → 5.7 (PRS 2025).**
   [Assembly correction 2026-11-29: the worker's "5.7 in both" was wrong
   — PRS 2022's Odisha chapter table and stretch list give Brahmani max
   5.6, and Annexure I station maxima are Panposh D/s 5.6, Rourkela D/s
   5.3, Attaghat 4.6 (verified against
   `data/tapi/work/wq/raw/wq_cpcb_prs_2022.txt`).] The easing is in the
   later annual maxima (5.7 in 2022 → 5.3 in 2023 → 4.3 in 2024 → 4.8
   in 2025 → 4.4 in Jan–Jun/Jul 2026), not between PRS editions.

## Sources

1. **CPCB NWMP 2024 — National Water Quality Monitoring Programme
   bulletin, physicochemical + bectological tables** (the deciding source
   for every cell). Local copies used for parsing:
   `raw/wq_cpcb_nwmp2024_physicochemical.pdf` and
   `wq_cpcb_nwmp2024_bectological.pdf` (copies of the files the
   Tapi/Kosi/Mahanadi files used). Parsed by `parse_nwmp2024_brm.py`
   (bbox-anchored parser adapted from the Kosi parse) →
   `nwmp2024_brahmani_parsed.json` (43 rows, 0 sanity flags; 4 warnings —
   the 4 Jharkhand stations have no bectological row, see
   `parse_brm.log`). Programme home: cpcb.nic.in (NWMP). Every row's
   `source` names the NWMP station code and the year. Layout-text
   excerpts for all 43 stations are in
   `raw/nwmp2024_brahmani_phys_excerpt.txt` and
   `raw/nwmp2024_brahmani_bect_excerpt.txt`.
2. **Odisha MPR June 2026** (NGT OA 673/2018, NMCG) — local copies
   `raw/odisha_mpr_jun2026.pdf` (+ `.txt`):
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/59_Odisha%20-%20MPR%20June%202026.pdf
   — Annexure-7(c) ("Water quality of Rivers in Odisha during June,
   2026", the full 47-station Brahmani-system table, used here for the
   June 2026 single-month readings in every row's `source` string);
   Annexure-6 (polluted-stretch station readings, June 2026 — identical
   values for the Rourkela stations, Guradih, Nandira D/s and Banguru);
   Annexure-7(a) (2017–Jun 2026 priority-class / max-BOD history per
   stretch — the corrected series above); the PRS-status tables (§XXIII).
   Excerpts in `raw/mpr_jun2026_annexure7c_brahmani.txt`,
   `raw/mpr_jun2026_annexure6_brahmani.txt`,
   `raw/mpr_jun2026_annexure7a.txt`,
   `raw/mpr_jun2026_prs_status_tables.txt`.
3. **Odisha MPR July 2026** (NGT OA 673/2018, NMCG) — local copies
   `raw/odisha_mpr_jul2026.pdf` (the `.txt` is the copy in
   `~/workspace/river-maps-vercel/data/mahanadi/work/stps/raw/stps_odisha_mpr_jul2026.txt`):
   https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/34_Odisha%20-%20MPR%20July%202026.pdf
   — Annexure-7(c) July 2026 snapshot (used for the July 2026
   single-month readings in every row's `source` string);
   Annexure-7(a) to Jan–Jul 2026 (independent confirmation of the
   corrected series — same 2017–2025 values, 2026: 4.4); the PRS 2025
   status table (§XIII). Excerpts in
   `raw/mpr_jul2026_annexure7c_brahmani.txt` and
   `raw/mpr_jul2026_annexure7a.txt`.
4. **CPCB, "Polluted River Stretches for Restoration of Water Quality,
   2022"** — local copy
   `~/workspace/river-maps-vercel/data/tapi/work/wq/raw/wq_cpcb_prs_2022.pdf`
   (+ `.txt`): Odisha chapter and Annexure I (station max BOD, 2019 &
   2021): Panposh D/s 5.6, Rourkela D/s 5.3, Attaghat 4.6. [Assembly
   correction 2026-11-29: the worker wrote 5.7/5.3/4.8 — verified
   5.6/5.3/4.6 in `wq_cpcb_prs_2022.txt`, Annexure I (lines 2627-2629),
   and the Odisha chapter table + stretch list give the stretch max as
   5.6.]
5. **CPCB, "Polluted River Stretches for Restoration of Water Quality,
   2025" (September 2025, Version I)** — local copy
   `~/workspace/river-maps-vercel/data/tapi/work/wq/raw/wq_cpcb_prs_2025.pdf`
   (+ `.txt`): Table 3.22 (Odisha stretches — Brahmani Priority V),
   Annexure II (station max BOD, 2022–23): Panposh D/s 5.7, Rourkela
   D/s 5.3, Attaghat 4.8; Annexure VIII (Priority V stretches — Brahmani
   max BOD 5.7); Annexure IX (2018 stretches, historical): Guradih
   Nallah along Rourkela 11.3 III, Nandirajhor D/s Talcher 2.7–13 III;
   Annexure XI (same priority class w.r.t. 2022 — Brahmani V → V);
   Annexure XIV (station max BOD, 2024 — 807 locations): Panposh D/s
   4.3, Rourkela D/s 4.3, Attaghat 2.8 (identical to the NWMP 2024
   maxima, as expected). Excerpts in `raw/prs_brahmani_excerpt.txt`.
6. **OSPCB, "Action Plan for Restoration of Polluted River Stretch of
   River Brahmani and Guradih Nallah"** (rrcodisha.org, via docslib.org)
   — Priority IV on 2009–2017 data (max BOD 5.5–6.6 mg/l at Panposh D/s,
   4.4–5.4 at Rourkela D/s). Context for the pre-2022 history only.
7. **Geography cross-checks for the Jharkhand headwaters** (see "The
   North Koel problem"): Wikipedia, "South Koel River" (Koel-Karo
   project dam "across the South Koel river near Basia"; Koina joins the
   South Koel; South Koel joins the Sankh at Vedvyas to form the
   Brahmani); Wikipedia, "Koina River" (joins the South Koel);
   Wikipedia, "North Koel River" (mouth: Son River at Haidarnagar).
   These are identification evidence only — no values come from them.

## Headline numbers (NWMP 2024 annual statistics unless stated)

- **Worst by BOD (2024 annual mean): South Koel at Manoharpur, after the
  Koina confluence (BRM-24) — 5.3 mg/l** (n=10, range 1.0–12.2, std 5.3).
  This is a tributary station in Jharkhand, NOT the main stem, and the
  mean rests on a very wide, skewed series (see "The Manoharpur
  outlier"). Next: Panposh D/s (BRM-02) 4.1 (n=8, 3.6–4.3); Rourkela D/s
  (BRM-03) 3.7 (n=8, 3.4–4.3); Attaghat (BRM-04) 2.7; Sankh at Bolba
  (BRM-21) 2.6; Karo at Lohojimi (BRM-26) 2.8.
- **Highest main-stem BOD mean: Panposh D/s (BRM-02) — 4.1 mg/l.**
  Rourkela D/s (BRM-03) is the only other main-stem station above the
  3 mg/l bathing criterion on its 2024 annual mean (3.7). All other
  main-stem means are 1.3–2.7 mg/l.
- **Worst by FC (2024 median): Panposh D/s (BRM-02) — 22,000 MPN/100 ml**
  (n=8, range 7,900–92,000; TC median 54,000). Next: Rourkela D/s
  (BRM-03) 10,450 (n=8, 3,300–54,000; TC median 29,500). **Panposh D/s
  exceeds the 2,500 MPN/100 ml bathing criterion 8.8× and Rourkela D/s
  4.2×; every other station's 2024 FC median is ≤1,550.** FC above the
  criterion (median): 2 of 39 stations with FC data.
- **Lowest DO minima:** Panposh D/s (BRM-02) **4.1 mg/l** and Rourkela
  D/s (BRM-03) **4.8 mg/l** — the only two stations in the file below
  the 5.0 mg/l bathing minimum on their annual minimum. Next lowest:
  Nandira D/s (BRM-32) 5.0, Bangurusingada (BRM-41) 5.1, Talcher FU/s
  (BRM-09) 5.1.
- **pH:** every station keeps pH within the 6.5–8.5 bathing range all
  year (minima 6.5–7.3; maxima 7.3–8.5). Three Jharkhand stations touch
  the lower bound exactly (pH min 6.5: Basia, Bolba, Lohojimi).
- **BOD above the 3 mg/l criterion (annual mean): 3 of 43 stations**
  (Manoharpur, Panposh D/s, Rourkela D/s). FC above the 2,500 criterion
  (median): 2 of 39.
- Sample sizes: BOD n=8 for 37 Odisha stations, n=9 for Karo at Badbil
  (BRM-27), n=7 for Kharasrota at Khanditara (BRM-28), n=12 for three
  of the four Jharkhand stations and n=10 for Manoharpur. FC n=8 for 38
  stations, n=9 for Badbil; FS n=8 for four stations, n=7 for Mandapal
  and n=6 for Nandira D/s and Banguru (see "Bacteriological gaps").

## June 2026 snapshot (single month, NOT annual means)

Odisha MPR June 2026, Annexure-7(c) — all 47 stations, of which 43 have
an NWMP row in this file and 8 do not (see "MPR-only stations"). Every
value in this section is a **single-month June 2026 reading**; it is
recorded in the per-row `source` strings and here, never in a yearly
cell. State context: 152 river WQ stations in Odisha, 150 monitored June
2026, 136 conforming to bathing quality.

- **Main stem worst: Panposh D/s at Deogaon (BRM-02) — BOD 3.6 mg/l, DO
  5.3, TC 92,000, FC 54,000 MPN/100 ml — Non-Conforming.** FC 54,000 =
  **21.6×** the 2,500 MPN/100 ml bathing criterion. Rourkela D/s at Jalda
  (BRM-03) — BOD 3.2, DO 5.4, TC 54,000, FC 35,000 — Non-Conforming.
  Attaghat (BOD 2.8, FC 230) and Biritola (BOD 1.2, FC 130) conform.
  **Only 2 of 20 main-stem stations were NC in June 2026.** Every other
  main-stem station conformed, with BOD 1.2–1.9 and FC 130–1,700.
- **Basin worst (TRIBUTARY, NOT main stem — never attribute it to the
  main stem): Guradih nallah at Rourkela (before confluence with
  Brahmani) — BOD 5.6, DO 3.1, TC 160,000, FC 160,000 — Non-Conforming.**
  FC 160,000 = **64×** the bathing criterion. There is **no NWMP station
  on the Guradih**, so this figure is in NOTES only, not in the CSV.
- Nandira D/s (Talcher, Dasanali, BRM-32): BOD 1.6, DO 7.0, TC 1,300,
  FC 230 — Conforming. Banguru nallah (Talcher, BRM-40): BOD 1.4, DO 7.2,
  TC 1,700, FC 700 — Conforming.
- **July 2026 snapshot** (same table, one month later — in every row's
  `source` string): Panposh D/s BOD 3.4, FC 35,000, TC 54,000 — still NC;
  Rourkela D/s BOD 3.1, FC 17,000 — still NC; Guradih BOD 5.2, DO 5.8,
  TC 92,000, FC 54,000 — still NC; Nandira D/s BOD 1.4, FC 330 — C;
  Banguru BOD 1.7, FC 1,100 — C. The July figures are milder than June
  on FC at every NC station (54,000 → 35,000 at Panposh D/s; 35,000 →
  17,000 at Jalda; 160,000 → 54,000 at Guradih) — a one-month move, not
  a trend.

## Snapshots vs series

All 43 rows are **2024 annual snapshots**. There is no multi-year
annual-mean series for any station in this file, so `bod_trend` and
`bod_change_pct` are blank on every row and no trend was computed.

What looks like a time series, and is not:

- **PRS station maxima** (2019 & 2021 in PRS 2022; 2022–23 in PRS 2025
  Annexure II; 2024 in PRS 2025 Annexure XIV) are *maxima*, not annual
  means, and are recorded in the `source` string only — never in a
  per-year cell. A maximum cannot be compared with an annual mean.
- **MPR single-month readings** (June 2026; July 2026) are one month's
  values, recorded in the `source` string only — never in a per-year
  cell. A single month is not an annual mean and a single-month FC is
  not an annual median.
- **MPR Annexure-7(a)** is a max-BOD / priority-class history per stretch
  (2017–2026), not annual means. It is used for the worst-stretch story
  below, not for any station cell.

## Worst station

- **By BOD (2024 annual mean): South Koel at Manoharpur (BRM-24)** —
  5.3 mg/l (n=10, range 1.0–12.2, std 5.3); COD mean 29.5 (range 6–108,
  std 38.7). See "The Manoharpur outlier" — the mean is driven by a
  skewed series, and the station has no bacteriological row, so its FC
  is unknown.
- **By BOD on the main stem: Panposh D/s (BRM-02)** — 4.1 mg/l (n=8,
  range 3.6–4.3); June 2026 single-month BOD 3.6, FC 54,000; PRS 2022
  station max 5.6 (2019 & 2021); PRS 2025 station max 5.7 (2022–23)
  and 4.3 (2024).
- **By FC (2024 median): Panposh D/s (BRM-02)** — 22,000 MPN/100 ml
  (n=8, range 7,900–92,000; TC median 54,000). The single-month record
  is higher still: **Panposh D/s, June 2026: FC 54,000 MPN/100 ml**
  (Odisha MPR June 2026, Annexure-7(c); pH 7.5, DO 5.3, BOD 3.6, TC
  92,000, FS 130, NC). This is a station reading, recorded exactly as
  published with its date.
- **By FC in the basin (not a row): Guradih nallah — FC 160,000
  MPN/100 ml, June 2026** (see "June 2026 snapshot"). It must never be
  presented as a Brahmani main-stem reading.
- **By DO: Panposh D/s (BRM-02)** — annual minimum 4.1 mg/l (2024);
  BOD mean 4.1; June 2026 single-month DO 5.3.

## Worst stretch (year by year)

| Stretch | PRS 2018 | PRS 2022 | PRS 2025 | MPR Annexure-7(a) history (June 2026 MPR; corrected series) |
|---|---|---|---|---|
| **Brahmani, Rourkela to Biritol** (Panposh D/s → Attaghat in PRS; monitored reach Panposh D/s → Biritola) | — (listed as Priority IV in CPCB 2014-15 / OSPCB action plan on 2009–2017 data) | **V**, max 5.6 (2019 & 2021) | **V**, max 5.7 (2022–23) | V 2017 (6.0), IV 2018 (7.6), V 2019 (5.3), IV 2020 (6.3), V 2021 (5.6), V 2022 (5.7), V 2023 (5.3), V 2024 (4.3), V 2025 (4.8), V Jan–Jun 2026 (4.4) — "No Improvement" |
| Guradih nallah, along Rourkela | III (max 11.3, 2017) | — (not a PRS 2022 stretch; tracked as legacy) | — (not a PRS 2025 stretch; tracked as legacy) | III 2017 (11.3), IV 2018 (10.1), IV 2019 (8.5), IV 2020 (10.0), IV 2021 (9.3), IV 2022 (8.3), IV 2023 (6.7), IV 2024 (6.7), IV 2025 (6.7), V Jan–Jun 2026 (5.8) — "reduced from III to V (Improved)" |
| Nandira Jhor, D/s of Talcher | III (max 13.0, 2017) | — (not listed) | — (not listed) | III 2017 (13.0), V 2018 (3.5), Clean 2019 (1.9), Clean 2020 (1.9), Clean 2021 (1.9), Clean 2022 (1.8), Clean 2023 (2.0), Clean 2024 (2.7), Clean 2025 (2.1), Clean Jan–Jun 2026 (1.9) — "Improved" |
| Banguru nallah, along Talcher/Rengali | V (max 3.2, 2017) | — (not listed) | — (not listed) | V 2017 (3.2), V 2018 (3.9), Clean 2019–2026 (1.9, 1.6, 1.9, 2.0, 2.2, 2.5, 2.5, 2.3) — "Improved" |

**The worst stretch in the basin is the Brahmani along Rourkela** — the
only current PRS stretch in the basin (Priority V in both PRS 2022, max
5.6, and PRS 2025, max 5.7). The class moved **IV → V** between the
2017-era assessment (CPCB 2014-15 report; OSPCB action plan) and PRS
2022. **Nandira Jhor is NOT Priority III** — that was 2017 only (max BOD
13.0); it has been Clean every year since 2019 and appears in neither
PRS 2022 nor PRS 2025. **Guradih is NOT a PRS 2022/2025 stretch** — it is
a legacy tracked stretch, Priority V since Jan–Jun 2026.

## Per-station trace — NWMP 2024 annual statistics

BOD = annual mean mg/l (range, n). DO = annual min–max mg/l. pH =
published range only (no annual mean). FC / FS / TC = median MPN/100 ml
(n). "—" = not published. BOD minima of exactly 1.0 are a reporting
floor — read as "≤1.0" (see "Discrepancies").

| Code | Station | BOD mean mg/l (range, n) | DO min–max mg/l | pH range | FC median MPN/100 ml (n) | FS median (n) | TC median (n) |
|---|---|---|---|---|---|---|---|
| BRM-01 | Brahmani at Panposh U/s | 1.7 (1.4–1.9, n=8) | 5.9–8.1 | 6.7–7.8 | 1045 (n=8) | — | 2950 (n=8) |
| BRM-02 | Brahmani at Panposh D/s (Deogaon) | 4.1 (3.6–4.3, n=8) | 4.1–7.9 | 6.8–8.4 | 22000 (n=8) | 75 (n=8) | 54000 (n=8) |
| BRM-03 | Brahmani at Rourkela D/s (Jalda) | 3.7 (3.4–4.3, n=8) | 4.8–7.4 | 6.7–8 | 10450 (n=8) | 49 (n=8) | 29500 (n=8) |
| BRM-04 | Brahmani at Rourkela FD/s (Attaghat) | 2.7 (2.5–2.8, n=8) | 6.1–7.5 | 6.8–8.2 | 395 (n=8) | 10 (n=8) | 1200 (n=8) |
| BRM-05 | Brahmani at Rourkela FFD/s (Biritola) | 2.3 (2–2.5, n=8) | 5.9–7.8 | 6.8–8.1 | 200 (n=8) | 5 (n=8) | 745 (n=8) |
| BRM-06 | Brahmani at Bonaigarh | 1.7 (1.6–1.9, n=8) | 5.9–9 | 7.2–8.2 | 330 (n=8) | — | 1500 (n=8) |
| BRM-07 | Brahmani at Rengali | 1.5 (1.4–1.8, n=8) | 6–12 | 6.8–8.4 | 175 (n=8) | — | 790 (n=8) |
| BRM-08 | Brahmani at Samal | 1.3 (1.1–1.7, n=8) | 5.3–11.2 | 6.8–8.4 | 795 (n=8) | — | 2050 (n=8) |
| BRM-09 | Brahmani at Talcher FU/s | 1.4 (1.2–1.9, n=8) | 5.1–9.8 | 6.8–8.3 | 330 (n=8) | — | 945 (n=8) |
| BRM-10 | Brahmani at Talcher U/s | 1.3 (1.1–2, n=8) | 5.6–10.4 | 6.7–8.2 | 490 (n=8) | — | 1700 (n=8) |
| BRM-11 | Brahmani at Mandapal | 1.3 (1.1–1.6, n=8) | 6.4–9.4 | 6.7–7.7 | 1550 (n=8) | 23 (n=7) | 4900 (n=8) |
| BRM-12 | Brahmani at Talcher D/s (Kamalanga) | 1.9 (1.7–2.3, n=8) | 6.1–9.2 | 6.8–8.1 | 1300 (n=8) | — | 3500 (n=8) |
| BRM-13 | Brahmani at Talcher FD/s | 1.6 (1.5–1.7, n=8) | 6–9.2 | 6.7–7.7 | 275 (n=8) | — | 1100 (n=8) |
| BRM-14 | Brahmani at Dhenkanal U/s | 1.5 (1.3–1.8, n=8) | 6.9–9.8 | 6.6–7.6 | 330 (n=8) | — | 1200 (n=8) |
| BRM-15 | Brahmani at Dhenkanal D/s | 1.7 (1.5–2.1, n=8) | 6.5–11.6 | 6.8–7.7 | 790 (n=8) | — | 2300 (n=8) |
| BRM-16 | Brahmani at Bhuban | 1.3 (1.2–1.4, n=8) | 7.3–9.2 | 6.6–7.6 | 330 (n=8) | — | 1170 (n=8) |
| BRM-17 | Brahmani at Kabatabandha | 1.3 (1.1–1.5, n=8) | 6–7.9 | 7.3–8.5 | 225 (n=8) | — | 1045 (n=8) |
| BRM-18 | Brahmani at Dharmasala U/s | 2.1 (1.8–2.4, n=8) | 6.8–8.9 | 7.2–8.5 | 490 (n=8) | — | 1750 (n=8) |
| BRM-19 | Brahmani at Dharmasala D/s | 1.5 (1.2–2.2, n=8) | 6.2–8.6 | 7.2–8.4 | 1500 (n=8) | — | 3500 (n=8) |
| BRM-20 | Brahmani at Pottamundai | 1.6 (1.3–2.2, n=8) | 5.8–7.6 | 6.9–8.4 | 490 (n=8) | — | 1300 (n=8) |
| BRM-21 | Sankh at Bolba, Simdega (tributary) | 2.6 (2.2–3, n=12) | 7.8–8.2 | 6.5–7.5 | — | — | — |
| BRM-22 | Sankh U/s (D/s of Mandira Dam) (tributary) | 1.3 (1.1–1.5, n=8) | 5.3–7.9 | 6.8–8.2 | 410 (n=8) | — | 1650 (n=8) |
| BRM-23 | South Koel at Basia, Gumla (tributary) | 2.2 (1.6–2.6, n=12) | 7.5–8 | 6.5–7.4 | — | — | — |
| BRM-24 | South Koel at Manoharpur, after Koina confluence (tributary) | 5.3 (1–12.2, n=10) | 7.2–7.9 | 7.3–7.8 | — | — | — |
| BRM-25 | Koel U/s (after confluence of Karo) (tributary) | 1.3 (1.2–1.4, n=8) | 5.9–8 | 6.9–8.1 | 640 (n=8) | — | 2400 (n=8) |
| BRM-26 | Karo at Lohojimi U/s, Gumla (tributary) | 2.8 (2–3.6, n=12) | 7.4–7.9 | 6.5–7.3 | — | — | — |
| BRM-27 | Karo at Badbil (tributary) | 1.4 (1.3–1.6, n=9) | 6.1–7.8 | 7.1–8.2 | 790 (n=9) | — | 2800 (n=9) |
| BRM-28 | Kharasrota at Khanditara (tributary) | 1.7 (1.6–2, n=7) | 5.9–8.6 | 7.1–8.3 | 410 (n=8) | — | 1400 (n=8) |
| BRM-29 | Kharasrota at Binjharpur (tributary) | 1.3 (1.1–1.6, n=8) | 5.2–9.1 | 7.1–8.3 | 1045 (n=8) | — | 2850 (n=8) |
| BRM-30 | Kharasrota at Aul (Ali) (tributary) | 1.3 (1.1–1.7, n=8) | 5.6–8.8 | 7.1–8.5 | 410 (n=8) | — | 1800 (n=8) |
| BRM-31 | Nandira U/s at Kukudanga (tributary) | 1.2 (1.1–1.5, n=8) | 5.8–9.8 | 6.9–7.8 | 330 (n=8) | — | 745 (n=8) |
| BRM-32 | Nandira D/s at Dasnali (Dasanali) (tributary) | 2.3 (1.9–2.7, n=8) | 5–11.4 | 6.9–7.9 | 410 (n=8) | 15 (n=6) | 1800 (n=8) |
| BRM-33 | Kisindajhor at Kharagprasad (tributary) | 1.6 (1.4–1.7, n=8) | 5.4–9 | 6.9–7.8 | 360 (n=8) | — | 1500 (n=8) |
| BRM-34 | Badajhor at Dhenkanal (tributary) | 1.3 (1.2–1.6, n=8) | 6.6–11.2 | 7.1–8.5 | 1300 (n=8) | — | 2850 (n=8) |
| BRM-35 | Lingira U/s of Angul (tributary) | 1.8 (1.5–2, n=8) | 6–11.2 | 7.3–8.1 | 790 (n=8) | — | 1900 (n=8) |
| BRM-36 | Lingira D/s of Angul (tributary) | 2 (1.7–2.3, n=8) | 6.1–10.6 | 7.3–8.3 | 1100 (n=8) | — | 3500 (n=8) |
| BRM-37 | Tikira at Kaniha U/s (tributary) | 1.3 (1.2–1.5, n=8) | 5.8–9.2 | 7.3–8.2 | 355 (n=8) | — | 1300 (n=8) |
| BRM-38 | Tikira at Kaniha D/s (tributary) | 1.4 (1.1–1.8, n=8) | 5.2–10.8 | 7.4–8.1 | 640 (n=8) | — | 2300 (n=8) |
| BRM-39 | Singda jhor at Talcher-Kaniha Road Bridge, Balangi (tributary) | 1.6 (1.5–1.8, n=8) | 5.6–11.8 | 7.1–8.1 | 480 (n=8) | — | 1700 (n=8) |
| BRM-40 | Banguru nallah, Talcher-Rengali Dam Road, Sarkisorepal (tributary) | 1.9 (1.8–2.1, n=8) | 5.3–8.8 | 6.8–7.6 | 410 (n=8) | 18 (n=6) | 1550 (n=8) |
| BRM-41 | Bangurusingada jhor (tributary) | 1.3 (1.2–1.5, n=8) | 5.1–9.2 | 7.1–7.7 | 410 (n=8) | — | 1200 (n=8) |
| BRM-42 | Ramiala near Kamakhyanagar (tributary) | 1.5 (1.2–2, n=8) | 6.6–8.6 | 6.9–8 | 330 (n=8) | — | 1120 (n=8) |
| BRM-43 | Damasala at Dayanabil (tributary) | 1.3 (1.1–1.6, n=8) | 5.8–9.5 | 7.1–8.3 | 195 (n=8) | — | 865 (n=8) |

COD (annual mean mg/l, n, range) and other parameters, from NWMP 2024
physicochemical table — in the per-row `source` strings; summarised here
because COD is the best industrial-effluent signal in the file:

| Code | COD mean (range, n) | Conductivity min-max umho/cm | Turbidity min-max mg/l | TDS min-max mg/l |
| BRM-01 | 11.7 (7.5-20, n=8) | 158-219 | 3.4-180 | 96-128 |
| BRM-02 | 23.4 (19-31, n=8) | 231-420 | 2.8-180 | 144-256 |
| BRM-03 | 20.5 (19-24, n=8) | 186-410 | 1.7-160 | 112-240 |
| BRM-04 | 16.5 (15-20, n=8) | 156-415 | 2.1-150 | 96-252 |
| BRM-05 | 14.6 (11-20, n=8) | 148-289 | 1.6-160 | 92-168 |
| BRM-06 | 12.1 (11-16, n=8) | 143-340 | 3.2-170 | 84-204 |
| BRM-07 | 11.2 (7.8-16, n=8) | 130-222 | 1.8-60 | 84-128 |
| BRM-08 | 7.8 (7.5-8, n=8) | 140-200 | 1.2-75 | 88-120 |
| BRM-09 | 8.3 (7.5-12, n=8) | 143-230 | 1.6-110 | 92-136 |
| BRM-10 | 8.3 (7.5-12, n=8) | 137-240 | 1.2-120 | 92-144 |
| BRM-11 | 8.3 (7.5-12, n=8) | 130-240 | 1.3-95 | 84-144 |
| BRM-12 | 12.3 (11-16, n=8) | 160-275 | 1.5-18 | 112-160 |
| BRM-13 | 10.7 (7.9-12, n=8) | 137-392 | 1.6-21 | 92-228 |
| BRM-14 | 8.3 (7.5-12, n=8) | 136-270 | 4.2-22 | 92-160 |
| BRM-15 | 12.3 (7.5-16, n=8) | 134-246 | 2.5-20 | 92-148 |
| BRM-16 | 8.3 (7.5-12, n=8) | 148-269 | 4.5-75 | 96-164 |
| BRM-17 | 8.1 (7.3-11, n=8) | 138-204 | 1.6-120 | 92-128 |
| BRM-18 | 13.1 (7.5-16, n=8) | 140-220 | 1.6-120 | 88-154 |
| BRM-19 | 8.5 (7.3-11, n=8) | 148-204 | 2.6-120 | 96-124 |
| BRM-20 | 10.9 (7.5-16, n=8) | 214-290 | 2.3-55 | 128-180 |
| BRM-21 | 42.3 (36-48, n=12) | - | - | 348-454 |
| BRM-22 | 8.3 (7.5-12, n=8) | 144-228 | 2.1-170 | 84-136 |
| BRM-23 | 31.3 (20-40, n=12) | - | - | 390-404 |
| BRM-24 | 29.5 (6-108, n=10) | 184-236 | - | 144-250 |
| BRM-25 | 8.8 (7.5-16, n=8) | 178-460 | 3-160 | 112-268 |
| BRM-26 | 46.7 (36-52, n=12) | - | - | 300-396 |
| BRM-27 | 8.9 (7.3-15, n=9) | 168-266 | 3.2-170 | 104-160 |
| BRM-28 | 12.1 (11-15, n=8) | 150-192 | 1.8-110 | 92-120 |
| BRM-29 | 8.2 (7.3-12, n=8) | 151-320 | 3.8-95 | 96-196 |
| BRM-30 | 7.8 (7.5-8, n=8) | 155-378 | 5.8-23 | 96-220 |
| BRM-31 | 7.8 (7.5-8, n=8) | 450-690 | 1.9-23 | 268-408 |
| BRM-32 | 16.6 (11-27, n=8) | 460-829 | 1.1-15 | 284-496 |
| BRM-33 | 10.2 (7.8-16, n=8) | 440-1143 | 1.2-32 | 212-744 |
| BRM-34 | 8.3 (7.5-12, n=8) | 230-420 | 2.3-40 | 136-260 |
| BRM-35 | 11.8 (7.6-16, n=8) | 360-561 | 1.4-20 | 212-352 |
| BRM-36 | 13.6 (11-19, n=8) | 358-560 | 2.2-25 | 228-368 |
| BRM-37 | 8.3 (7.5-12, n=8) | 184-335 | 1.3-140 | 108-196 |
| BRM-38 | 10.2 (7.8-16, n=8) | 160-321 | 1.2-130 | 112-204 |
| BRM-39 | 9.8 (7.5-12, n=8) | 128-490 | 1.3-95 | 76-308 |
| BRM-40 | 14.6 (12-23, n=8) | 456-1315 | 1.4-160 | 276-804 |
| BRM-41 | 7.8 (7.5-8, n=8) | 190-608 | 1.5-25 | 112-368 |
| BRM-42 | 10.2 (7.5-19, n=8) | 125-185 | 1.9-150 | 76-108 |
| BRM-43 | 8.6 (7.3-12, n=8) | 154-215 | 2.7-60 | 96-136 |

## Cross-check: single-month MPR readings vs 2024 annual medians

BOD and FC for the 43 stations the Odisha MPRs report with a single-month
reading (June 2026 Annexure-7(c); July 2026 Annexure-7(c)). Single-month
values are **not** comparable to annual medians — a single month can be far
above or below the year's median, and this table shows it. The clearest
case is Panposh U/s: FC 220 in June 2026 and 1,300 in July 2026 against a
2024 annual median of 1,045; and Rengali FC 220 / 790 against a median of
175.

| Code | Station | BOD 2024 mean | BOD Jun 2026 | BOD Jul 2026 | FC 2024 median | FC Jun 2026 | FC Jul 2026 |
|---|---|---|---|---|---|---|---|
| BRM-01 | Brahmani at Panposh U/s | 1.7 | 1.3 | 1.3 | 1045 | 220 | 1300 |
| BRM-02 | Brahmani at Panposh D/s (Deogaon) | 4.1 | 3.6 | 3.4 | 22000 | 54000 | 35000 |
| BRM-03 | Brahmani at Rourkela D/s (Jalda) | 3.7 | 3.2 | 3.1 | 10450 | 35000 | 17000 |
| BRM-04 | Brahmani at Rourkela FD/s (Attaghat) | 2.7 | 2.8 | 2.3 | 395 | 230 | 790 |
| BRM-05 | Brahmani at Rourkela FFD/s (Biritola) | 2.3 | 1.2 | 1.4 | 200 | 130 | 1300 |
| BRM-06 | Brahmani at Bonaigarh | 1.7 | 1.4 | 1.2 | 330 | 170 | 330 |
| BRM-07 | Brahmani at Rengali | 1.5 | 1.3 | 1.3 | 175 | 220 | 790 |
| BRM-08 | Brahmani at Samal | 1.3 | 1.2 | 1.2 | 795 | 490 | 1100 |
| BRM-09 | Brahmani at Talcher FU/s | 1.4 | 1.4 | 1.2 | 330 | 130 | 330 |
| BRM-10 | Brahmani at Talcher U/s | 1.3 | 1.5 | 1.3 | 490 | 170 | 490 |
| BRM-11 | Brahmani at Mandapal | 1.3 | 1.5 | 1.3 | 1550 | 1700 | 1300 |
| BRM-12 | Brahmani at Talcher D/s (Kamalanga) | 1.9 | 1.9 | 1.4 | 1300 | 330 | 1100 |
| BRM-13 | Brahmani at Talcher FD/s | 1.6 | 1.7 | 1.5 | 275 | 130 | 490 |
| BRM-14 | Brahmani at Dhenkanal U/s | 1.5 | 1.4 | 1.2 | 330 | 330 | 330 |
| BRM-15 | Brahmani at Dhenkanal D/s | 1.7 | 1.6 | 1.4 | 790 | 790 | 790 |
| BRM-16 | Brahmani at Bhuban | 1.3 | 1.4 | 1.3 | 330 | 940 | 1100 |
| BRM-17 | Brahmani at Kabatabandha | 1.3 | 1.3 | 1.2 | 225 | 330 | 790 |
| BRM-18 | Brahmani at Dharmasala U/s | 2.1 | 1.4 | 1.3 | 490 | 220 | 490 |
| BRM-19 | Brahmani at Dharmasala D/s | 1.5 | 1.5 | 1.4 | 1500 | 1100 | 1300 |
| BRM-20 | Brahmani at Pottamundai | 1.6 | 1.5 | 1.6 | 490 | 330 | 490 |
| BRM-21 | Sankh at Bolba, Simdega (tributary) | 2.6 | — | — | — | — | — |
| BRM-22 | Sankh U/s (D/s of Mandira Dam) (tributary) | 1.3 | 1.4 | 1.3 | 410 | 1300 | 1100 |
| BRM-23 | South Koel at Basia, Gumla (tributary) | 2.2 | — | — | — | — | — |
| BRM-24 | South Koel at Manoharpur (tributary) | 5.3 | — | — | — | — | — |
| BRM-25 | Koel U/s (after confluence of Karo) (tributary) | 1.3 | 1.5 | 1.4 | 640 | 1300 | 1100 |
| BRM-26 | Karo at Lohojimi U/s, Gumla (tributary) | 2.8 | — | — | — | — | — |
| BRM-27 | Karo at Badbil (tributary) | 1.4 | 1.5 | 1.2 | 790 | 1300 | 1100 |
| BRM-28 | Kharasrota at Khanditara (tributary) | 1.7 | 1.3 | 1.3 | 410 | 170 | 1100 |
| BRM-29 | Kharasrota at Binjharpur (tributary) | 1.3 | 1.4 | 1.4 | 1045 | 790 | 1300 |
| BRM-30 | Kharasrota at Aul (Ali) (tributary) | 1.3 | 1.5 | 1.4 | 410 | 460 | 790 |
| BRM-31 | Nandira U/s at Kukudanga (tributary) | 1.2 | 1.5 | 1.3 | 330 | 130 | 330 |
| BRM-32 | Nandira D/s at Dasnali (Dasanali) (tributary) | 2.3 | 1.6 | 1.4 | 410 | 230 | 330 |
| BRM-33 | Kisindajhor at Kharagprasad (tributary) | 1.6 | 1.5 | 1.3 | 360 | 130 | 490 |
| BRM-34 | Badajhor at Dhenkanal (tributary) | 1.3 | 1.5 | 1.4 | 1300 | 330 | 490 |
| BRM-35 | Lingira U/s of Angul (tributary) | 1.8 | 1.4 | 1.3 | 790 | 490 | 230 |
| BRM-36 | Lingira D/s of Angul (tributary) | 2.0 | 1.7 | 1.3 | 1100 | 1100 | 1300 |
| BRM-37 | Tikira at Kaniha U/s (tributary) | 1.3 | 1.4 | 1.1 | 355 | 230 | 230 |
| BRM-38 | Tikira at Kaniha D/s (tributary) | 1.4 | 1.6 | 1.4 | 640 | 330 | 1700 |
| BRM-39 | Singda jhor (tributary) | 1.6 | 1.3 | 1.5 | 480 | 130 | 790 |
| BRM-40 | Banguru nallah (tributary) | 1.9 | 1.4 | 1.7 | 410 | 700 | 1100 |
| BRM-41 | Bangurusingada jhor (tributary) | 1.3 | 1.5 | 1.3 | 410 | 790 | 330 |
| BRM-42 | Ramiala near Kamakhyanagar (tributary) | 1.5 | 1.4 | 1.4 | 330 | 460 | 220 |
| BRM-43 | Damasala at Dayanabil (tributary) | 1.3 | 1.3 | 1.3 | 195 | 790 | 1100 |

The 4 Jharkhand headwater stations have no MPR reading — the Odisha MPR
covers Odisha stations only. Note the June→July FC jumps at stations whose
2024 medians are low (Biritola 130 → 1,300; Rengali 220 → 790; Bhuban 940
→ 1,100): single-month FC is volatile, and two adjacent months can
disagree by an order of magnitude. Do not read a trend into June vs July.

## Cross-checks (parser vs layout text)

- **Parser vs layout text.** The bbox-anchored parse
  (`parse_nwmp2024_brm.py`, adapted from the Kosi parser, run 29 Nov
  2026: 2,066 phys txt rows / 2,054 bbox phys rows; 1,904 bect txt rows /
  1,904 bbox bect rows; kept 43 Brahmani rows) was checked cell by cell
  against the `-layout` text lines for all 43 stations (excerpts in
  `raw/`). Every number in the CSV matches the layout line: e.g.
  Panposh D/s (1038) reads "23 34 4.1 7.9 6.8 8.4 8 3.6 4.3 4.1 0.2 1.1
  8 19 31 23.4 3.6 231 420 2.8 180 144 256" — temp 23/34, DO 4.1/7.9, pH
  6.8/8.4, BOD n=8 min 3.6 max 4.3 mean 4.1 std 0.2, COD n=8 19/31 mean
  23.4 std 3.6, conductivity 231/420, turbidity 2.8/180, TDS 144/256;
  its bect line reads "8 7900 92000 22000 28484 8 24000 160000 54000 44075
  8 47 170 75 42" — FC n=8 min 7,900 max 92,000 median 22,000; TC n=8
  min 24,000 max 160,000 median 54,000; FS n=8 min 47 max 170 median 75.
  One parser artefact was caught and fixed by hand: the parser's
  `name_raw` for several stations prepends the previous station's name
  (e.g. 1038 "PANPOSH RIVER BRAHMANI AT D/S PANPOSH AT DEOGAN") — the
  layout text shows the clean names and the CSV uses MPR names, not
  `name_raw`.
- **PRS 2025 Annexure XIV vs NWMP 2024 maxima.** The three Annexure XIV
  values (1038: 4.3, 1302: 4.3, 3916: 2.8) equal the NWMP 2024 BOD maxima
  for the same stations exactly, as expected (Annexure XIV is drawn from
  the same 2024 data).
- **MPR June vs July snapshots.** Both Annexure-7(c) tables were read in
  full (47 stations each). June and July agree on status at all 47
  stations — the three NC stations (Panposh D/s, Rourkela D/s, Guradih)
  are NC in both months, and all 44 others conform in both months. (The
  39 NWMP stations were checked programmatically from the build-script
  dicts; the 8 MPR-only stations by direct read of both MPR tables.)
- **Annexure-7(a) positional re-read.** See "CORRECTION to the
  verification brief" — the Brahmani row was re-read by word coordinates
  in two MPR editions (June 2026 PDF p. 84; July 2026 PDF p. 84) and the
  Guradih and Nandira rows the same way.

## Coordinate decisions

- **No coordinate substitutions were made.** All 43 coordinates are kept
  as published by CPCB NWMP 2024 (`coord_source` = "CPCB NWMP 2024
  published station coordinates"), including the tensions below. No
  station was geocoded: every NWMP station publishes coordinates.
- **NWMP 10019 (BRM-19, Dharmasala D/s) — duplicate name.** NWMP 2024
  prints this station's name as "RIVER BRAHMANI AT DHARAMSHALA U/S" —
  the same wording as NWMP 1044, at different coordinates 1.9 km
  upstream (20.789953, 86.145067). The MPR lists a Dharmasala U/s AND a
  Dharmasala D/s; this row is the downstream one (lon 86.162642) and is
  treated as Dharmasala D/s by MPR pairing + downstream coordinates
  (same class of CPCB naming error as the Kharoon B/C–A/C swap in the
  Mahanadi file). Flagged in the row's `source` string.
- **NWMP 2414 (BRM-05, Biritola) — FD/s vs FFD/s.** NWMP 2024 prints
  "RIVER BRAHMANI AT ROURKELA FD/S AT BIRITOLA"; the MPR calls it FFD/s
  (further downstream) at Biritola. The CSV follows the MPR.
- **Mandapal / Talcher U/s order tension.** NWMP 3917 Mandapal's
  published coordinates (20.949442, 85.241269) sit ~3.4 km north
  (upstream) of the Talcher U/s station (1303, 20.918981, 85.240872),
  although the MPR lists Mandapal AFTER Talcher U/s. The CSV keeps the
  MPR's listed order (BRM-10 Talcher U/s, BRM-11 Mandapal); the tension
  is flagged, not resolved — the river meanders here and latitude alone
  does not settle downstream order.
- **Spelling variants (same station, both spellings recorded):** NWMP
  "AUL" vs MPR "Ali" (BRM-30, Kharasrota); NWMP "DASNALI" vs MPR
  "Dasanali" (BRM-32, Nandira D/s); NWMP "DAMASALA" vs MPR "Damsala"
  (BRM-43); NWMP "DHARMASHALA"/"DHARAMSHALA" vs MPR "Dharmasala"
  (BRM-18/19); NWMP "PATTAMUNDAI" vs MPR "Pottamundai" (BRM-20).
  Station names in the CSV follow the MPR spellings.
- **DO maxima above 10 mg/l are published as printed** (Rengali 12.0,
  Dhenkanal D/s 11.6, Samal 11.2, Lingira U/s 11.2, Nandira D/s 11.4,
  Badajhor 11.2, Singda jhor 11.8, Talcher U/s 10.4, Tikira D/s 10.8).
  Supersaturated DO maxima are common in the NWMP tables and are not
  corrected here; no DO column carries a maximum in the schema (only the
  annual minimum is filed).

## Bacteriological gaps

- **4 Jharkhand stations have no bacteriological data at all** (no
  bectological-table row in NWMP 2024): Sankh at Bolba (BRM-21), South
  Koel at Basia (BRM-23), South Koel at Manoharpur (BRM-24), Karo at
  Lohojimi (BRM-26). Their FC/FS/TC are blank. This includes BRM-24,
  the file's worst BOD station — its faecal load is unknown from NWMP
  2024.
- **FS is published for only 7 of 43 stations** (Panposh D/s 75,
  Rourkela D/s 49, Attaghat 10, Biritola 5, Mandapal 23, Nandira D/s 15,
  Banguru 18 — all n=6–8). Every other station's FS is blank. FS n is
  smaller than FC n at three stations (Mandapal n=7, Nandira D/s n=6,
  Banguru n=6).
- **BOD n differs from FC n at one station:** Kharasrota at Khanditara
  (BRM-28) has BOD n=7 but FC n=8.
- **No E. coli values are published for any station in this file**
  (the NWMP 2024 bectological table carries no E. coli column for the
  Brahmani stations — the bect rows have 15 numbers: FC/TC/FS only).
  There is no E. coli column in the schema.
- **FC/FS floor:** the lowest published FC value is 33 MPN/100 ml
  (Kisindajhor FC min 33; Kharasrota Binjharpur FC min 33) and the
  lowest FS value is 2 MPN/100 ml (Biritola FS min 2) — the reporting
  floor is 2 for FS at some stations, not a measured zero. MPR
  single-month FS values printed as "<1.8" are below the MPN reporting
  floor and are recorded as printed in the `source` strings.

## The Manoharpur outlier (BRM-24)

South Koel at Manoharpur, after the Koina confluence (NWMP 1036) is the
file's worst station by BOD annual mean (5.3 mg/l) — but the mean is
unusually fragile: n=10, range 1.0–12.2, std 5.3 (equal to the mean), and
COD mean 29.5 mg/l on a range of 6–108 (std 38.7), the widest COD spread
in the file. A single reading of 12.2 mg/l BOD (and a COD reading of 108)
dominates both means; the median BOD is not published, so the skew cannot
be quantified from the bulletin. The station also has no bacteriological
row, so there is no FC to corroborate an organic-load story. Treat the
5.3 as a **skewed mean, not a stable level** — it is filed exactly as
published, with this caveat. The next-worst BOD means (Panposh D/s 4.1,
Rourkela D/s 3.7) rest on tight ranges (3.6–4.3 and 3.4–4.3, std 0.2)
and are solid by comparison.

## The North Koel problem (which Jharkhand stations belong)

The NWMP 2024 table prints BASIN=BRAHMANI for six Jharkhand Koel/Sankh/
Karo rows, but the basin label is wrong for four of them. Decided station
by station, on the table's own names and sub-basin labels plus geography:

- **Included (4):** 1033 South Koel at Basia; 1034 Sankh at Bolba;
  1035 Karo at Lohojimi U/s; 1036 South Koel at Manoharpur. The table
  prints sub-basin "NORTH KOEL (JHARKAND)" for 1033 and 1036, but both
  are South Koel by geography: the Koel-Karo project dam is "across the
  South Koel river near Basia", and the Koina (which 1036's name says it
  has just met) joins the **South** Koel. The Sankh (1034) and Karo
  (1035) are unambiguous Brahmani-system rivers. All four are flagged in
  their `source` strings.
- **Excluded (4):** 2376 "RIVER NORTH KOEL U/S DALTONGANJ" and 2377
  "RIVER NORTH KOEL D/S BCCL, REHLA" — the North Koel joins the **Son**
  near Haidarnagar (Daltonganj/Rehla are Palamau, on the North Koel);
  it is a Ganga-basin river and does not belong in this file. The table's
  BASIN=BRAHMANI for these rows is a CPCB table error (same class as
  Mahanadi's Hasdeo mislabel, NWMP 3168, and Subarnarekha SUB-03). The
  North Koel stations belong to a future Son-basin file, not this one.


## The two triples (assembly correction — the worker's "identical triple" was wrong)

PRS 2022 Annexure I (2019 & 2021 station maxima) prints Panposh D/s
5.6, Rourkela D/s 5.3, Attaghat 4.6; PRS 2025 Annexure II (2022–23
station maxima) prints Panposh D/s 5.7, Rourkela D/s 5.3, Attaghat 4.8.
The triples are NOT identical — the worker misread the PRS 2022 values
(verified against `data/tapi/work/wq/raw/wq_cpcb_prs_2022.txt`, Annexure
I, and `wq_cpcb_prs_2025.txt`, Annexure II). With the corrected values
the PRS 2022 triple IS consistent with Annexure-7(a) (2019 stretch max
5.3 = Jalda's 5.3; 2021 stretch max 5.6 = Deogan's 5.6), so the
"inconsistency" the worker recorded dissolves — no unresolved puzzle
remains. The PRS 2025 triple is likewise consistent (2022 stretch max
5.7 = Deogan's 5.7; 2023 stretch max 5.3 = Jalda's 5.3). The per-row
`source` strings were corrected at assembly (BRM-02 PRS 2022 max 5.7 →
5.6; BRM-04 PRS 2022 max 4.8 → 4.6).

## MPR-only stations (in the 47-station inventory, no NWMP row)

8 of the 47 Odisha MPR Annexure-7(c) stations have no NWMP 2024 station
and therefore no row in this file. Their June 2026 single-month readings
(from the June 2026 MPR Annexure-7(c), verified by direct read) are
preserved here so the file's coverage gap is explicit:

| MPR no. | Station | June 2026 (single month) |
|---|---|---|
| 26 | Nandira — Paranga MIP | pH 7.8, DO 5.9, BOD 1.4, TC 330, FC 78, FS NA, C |
| 29 | Sankh — Mandiakudar | pH 7.5, DO 7.6, BOD 1.5, TC 1400, FC 490, FS NA, C |
| 31 | Koel — Jhirpani | pH 7.4, DO 6.9, BOD 1.4, TC 3500, FC 1700, FS NA, C |
| 32 | **Guradih nallah — Rourkela (before confluence with Brahmani)** | **pH 7.6, DO 3.1, BOD 5.6, TC 160000, FC 160000, FS 240, NC** |
| 33 | Gohira — Gohira Bridge | pH 7.4, DO 6.5, BOD 1.4, TC 490, FC 130, FS NA, C |
| 34 | Tikera — Talabahal | pH 7.4, DO 6.6, BOD 1.3, TC 330, FC 110, FS NA, C |
| 37 | Gandanallah — Marthapur | pH 7.4, DO 5.7, BOD 1.5, TC 1700, FC 330, FS NA, C |
| 41 | Lingira — FD/s | pH 7.5, DO 7.5, BOD 1.5, TC 1100, FC 220, FS NA, C |

July 2026 values for the same 8 (July 2026 MPR Annexure-7(c)): Paranga
MIP pH 7.4, DO 7.5, BOD 1.5, TC 490, FC 130, C; Mandiakudar pH 6.6, DO
7.8, BOD 1.4, TC 1700, FC 330, C; Jhirpani pH 6.6, DO 7.0, BOD 1.3, TC
2200, FC 790, C; **Guradih pH 7.2, DO 5.8, BOD 5.2, TC 92000, FC 54000,
FS 220, NC**; Gohira pH 6.9, DO 8.0, BOD 1.4, TC 1300, FC 230, C;
Tikera (Talabahal) pH 6.8, DO 7.3, BOD 1.3, TC 1400, FC 490, C;
Gandanallah pH 7.3, DO 6.9, BOD 1.4, TC 2200, FC 790, C; Lingira FD/s
pH 7.6, DO 6.9, BOD 1.4, TC 1100, FC 220, C.

The Guradih is the only one of the eight that changes the basin story:
it carries the basin's worst BOD (5.6 June / 5.2 July) and worst FC
(160,000 June / 54,000 July) and is the only MPR-only station that is
Non-Conforming. The other seven all conform in both months with BOD
1.3–1.5.

## Excluded: do not use

- **The "BOD up to 39 mg/l" press figure** (GyanHiGyan, "Brahmani River
  Faces Pollution Crisis") — it contradicts the entire OSPCB annual-max
  series (highest ever 7.6, in 2018, per the corrected Annexure-7(a))
  and cites an unnamed "annual report". Unverified; excluded.
- **North Koel stations NWMP 2376/2377** (Daltonganj/Rehla) — Son basin,
  not Brahmani; see "The North Koel problem".
- **Kusumi nallah (NWMP 3913, Mahanadi file MAH-86).** Annexure-7(a)
  lists Kusumi ("Along Tangi") as a legacy stretch (Priority V in 2017,
  Clean every year after), and the Mahanadi verification note flagged it
  as a possible Brahmani inheritance — but NWMP 2024 lists it under
  basin MAHANADI, and it is already rowed in the Mahanadi file. It stays
  Mahanadi; it is not claimed here and not double-counted.
- **The Rourkela STP outlet** (Odisha MPR June 2026, "Characteristic of
  Drain falling on Brahmani River": outlet of the Rourkela Municipal
  Corp STP, 40 MLD — pH 7.3, BOD 3.8, COD 19.0, TSS 14.0, TC <1.8,
  FC <1.8) is an **outlet**, not a river station. Not in this file.
- **CPCB's 108-page report to the Odisha High Court** (four rivulets +
  11 ULBs, known only via the Sambad English summary) contains no
  station readings usable here; the full report was not located.

## Discrepancies and quirks (all flagged in the per-row `source` strings)

- **The brief's shifted Annexure-7(a) series** — see "CORRECTION to the
  verification brief" at the top. The corrected series is used throughout.
- **The two PRS triples differ, not identical** — PRS 2022 Annexure I
  prints 5.6/5.3/4.6, PRS 2025 Annexure II prints 5.7/5.3/4.8; the
  worker's "identical triple" was a misread of the PRS 2022 values (see
  "The two triples" above). Both triples are consistent with
  Annexure-7(a).
- **BOD floored at 1.0:** minima of exactly 1.0 mg/l at Manoharpur
  (BRM-24, BOD range 1.0–12.2) — read as "≤1.0", per the
  Subarnarekha / Periyar precedent.
- **DO maxima above 10 mg/l** at nine stations (see "Coordinate
  decisions") — published as printed.
- **NWMP 10019 duplicate name** (two stations printed as "DHARMASHALA
  U/S") and **NWMP 2414 FD/s vs FFD/s** — see "Coordinate decisions".
- **NWMP 1033/1036 sub-basin "NORTH KOEL"** — see "The North Koel
  problem".
- **Kharasrota at Khanditara (BRM-28):** BOD n=7, FC n=8 — one BOD
  sample short of the bacteriological count.
- **Kusumi routing** — see "Excluded".
- **"Rourkela to Biritol"** is the stretch name; **"Biritola"** is the
  station spelling — same place, keep both spellings as found.
- **Length: 799 km total, ~480 km in Odisha** — do not present 480 km as
  the total length.

## Gaps — what is not in this file

- No multi-year annual-mean series for any station; no trend for any
  station (see "Snapshots vs series").
- No FC/FS/TC for the 4 Jharkhand headwater stations; no FS for 36 of 43
  stations overall; no E. coli anywhere.
- No NWMP row for the Guradih nallah — the basin's worst FC (160,000,
  June 2026) and worst single-month BOD (5.6) live in NOTES only (see
  "MPR-only stations").
- No NWMP rows for 7 other MPR stations (Paranga MIP, Mandiakudar,
  Jhirpani, Gohira Bridge, Tikera/Talabahal, Gandanallah/Marthapur,
  Lingira FD/s) — all conforming, BOD 1.3–1.5 in June and July 2026.
- No 2014 values were sought or used.
- No per-industry discharge figures exist in this file — the Rourkela
  steel-town / Talcher coal-belt industrial story is visible here only
  through the Rourkela-station readings (Panposh D/s, Jalda) and the
  Guradih/Nandira/Banguru tributary readings, not through quantified
  industrial loads.
- The Manoharpur BOD mean (5.3) is a skewed mean on a wide series with
  no bacteriological corroboration (see "The Manoharpur outlier").
- Mandapal / Talcher U/s downstream-order tension unresolved (see
  "Coordinate decisions").
- The PRS 2022 triple's apparent inconsistency with Annexure-7(a) for
  2019/2021 is RESOLVED at assembly: the triple is 5.6/5.3/4.6, not
  5.7/5.3/4.8, and is consistent with Annexure-7(a) (see "The two
  triples").

## Files

- `water_quality.csv` — 43 rows, BRM-01…BRM-43 (this directory).
- `wq_NOTES.md` — this file.
- `build_wq_brahmani.py` — build script (ORDER list, PRS/MPR dicts, FLAGS,
  `source_text`, validation asserts). Re-running it regenerates the CSV.
- `parse_nwmp2024_brm.py`, `nwmp2024_brahmani_parsed.json`,
  `parse_brm.log` — NWMP 2024 parsing inputs/outputs.
- `raw/` — `odisha_mpr_jun2026.pdf` (+ `.txt`), `odisha_mpr_jul2026.pdf`,
  `wq_cpcb_nwmp2024_physicochemical.pdf`,
  `wq_cpcb_nwmp2024_bectological.pdf` (NWMP source PDFs — copies of the
  files the Tapi/Kosi/Mahanadi files used; the PRS PDFs themselves were
  NOT copied and remain at
  `~/workspace/river-maps-vercel/data/tapi/work/wq/raw/`); excerpts:
  `mpr_jun2026_annexure7c_brahmani.txt`,
  `mpr_jun2026_annexure6_brahmani.txt`, `mpr_jun2026_annexure7a.txt`,
  `mpr_jun2026_prs_status_tables.txt`, `mpr_jul2026_annexure7c_brahmani.txt`,
  `mpr_jul2026_annexure7a.txt`, `nwmp2024_brahmani_phys_excerpt.txt`,
  `nwmp2024_brahmani_bect_excerpt.txt`, `prs_brahmani_excerpt.txt`.
