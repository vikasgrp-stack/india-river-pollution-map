# Bharathapuzha — `water_quality.csv` — notes

## What this file is

**2 CPCB NWMP stations on the main stem**, coded BHA-01…BHA-02 in
downstream order (the river flows westward): **BHA-01 Pattambi
(Palakkad district) → BHA-02 Kuttippuram (Malappuram district)**.
Both stations are in Kerala. The station count has been stable at 2
for over a decade (PIB 2013, MoEF reply, recorded 2 NWMP locations on
the Bharathapuzha).

**Anchor year is 2024, and every row is a snapshot, not a series** (see
"Snapshots vs series" below). `bod_earliest` = `bod_latest` = the 2024
annual mean BOD; `do_latest` = the 2024 annual **minimum** DO;
`ph_latest` is blank on every row because NWMP 2024 publishes only a
pH min–max range, no annual mean; `fc_latest` / `fs_latest` = the 2024
**median** faecal coliform / faecal streptococci. `bod_trend` and
`bod_change_pct` are blank on every row. Only the 2024 yearly cells
are filled (`bod_2024`, `do_2024`, `fc_2024`, `fs_2024`); all other
year columns are blank.

**NWMP 2024 annual means WERE retrievable for both stations** — both
rows rest on the bbox-anchored parse of the CPCB NWMP 2024
physicochemical + bectological tables (see "Sources" and
"Cross-checks"), the same parser family as the Brahmani/Periyar
files. No E. coli values are published for either station (the NWMP
2024 bectological rows carry 15 numbers: FC/TC/FS only).

**Station codes are BHA-01…BHA-02.** No STP code is used in this file.

## CORRECTION to the verification brief — read this first

The verification brief
(`data/second_wave_verification/bharathapuzha_chaliyar.md`) misread
CPCB PRS 2025 Annexure II for the Bharathapuzha, and its "discrepancy
note" does not survive a positional re-read of the source PDF. The
correction below was verified by reading the word coordinates
(`pdftotext -bbox`) of the Annexure II table on PDF p. 70 of
`wq_cpcb_prs_2025.pdf`, where each value sits on its own station's
row, and by the Annexure VIII stretch table (PDF p. 103).

- The brief said: Annexure VIII stretch max **3.9**, Annexure II
  Pattambi location max **3.7** — a 0.2 stretch-vs-location tabulation
  difference inside one report.
- The PDF actually prints, Annexure II Sl. 94: **Pattambi 3.9 mg/l**
  (value at x=694, y=189.3, on the Pattambi row) and **Kuttippuram
  3.7 mg/l** (x=694, y=200.6, on the Kuttippuram row). The brief had
  the two stations swapped.
- Annexure VIII Sl. 53 gives the stretch max as **3.9** — which now
  **equals** the Pattambi location max exactly, as it should (the
  stretch maximum is the highest location maximum). **There is no 0.2
  discrepancy.** The "stretch-max vs location-max tabulation
  difference" is withdrawn.
- Consequence for the file: BHA-01 (Pattambi) carries PRS 2025
  Annexure II max 3.9 and BHA-02 (Kuttippuram) carries 3.7. The
  headline PRS-2025 worst BOD is still **3.9 mg/l**, and the 2024
  update (Annexure XIV: Pattambi 4.8, Kuttippuram 3.8) is unchanged —
  only the attribution of the 3.7 moves from Pattambi to Kuttippuram.

## Sources

1. **CPCB NWMP 2024 — National Water Quality Monitoring Programme
   bulletin, physicochemical + bectological tables** (the deciding
   source for every cell). The source PDFs/txts were NOT copied here;
   they are the copies at
   `data/tapi/work/wq/raw/wq_cpcb_nwmp2024_physicochemical.pdf` (+
   `.txt`) and `wq_cpcb_nwmp2024_bectological.pdf` (+ `.txt`) that the
   Brahmani/Tapi/Kosi/Mahanadi files used. Parsed by
   `parse_nwmp2024_bha.py` (bbox-anchored parser adapted from the
   Brahmani parse) → `nwmp2024_bharathapuzha_parsed.json` (5 rows:
   the 2 main-stem stations plus 3 stations parsed for the NOTES
   record only — see "Excluded / NOTES-only stations"). Programme
   home: cpcb.nic.in (NWMP). Every row's `source` names the NWMP
   station code and the year. Layout-text excerpts for all 5 parsed
   stations are in `raw/nwmp2024_bharathapuzha_phys_excerpt.txt` and
   `raw/nwmp2024_bharathapuzha_bect_excerpt.txt`.
2. **CPCB, "Polluted River Stretches for Restoration of Water Quality,
   2025" (September 2025, Version I)** — local copy
   `data/tapi/work/wq/raw/wq_cpcb_prs_2025.pdf` (+ `.txt`): Table
   3.15 (Kerala, Sl. 24 — Bharathapuzha, Pattambi to Kuttippuram,
   Priority V); Annexure II (Sl. 94 — station max BOD, 2022–23:
   Pattambi 3.9, Kuttippuram 3.7 — bbox-verified, see "CORRECTION"
   above); Annexure VIII (Sl. 53 — stretch max BOD 3.9, Priority V);
   Annexure X (Sl. 16 — improvement vs 2018: IV → V); Annexure XIII
   (Sl. 24 — newly identified PRS in 2025); Annexure XIV (station max
   BOD, 2024 — 807 locations: Pattambi 2332: 4.8, Kuttippuram 2331:
   3.8). Excerpts in `raw/prs_bharathapuzha_excerpt.txt`. The PRS
   2025 preface says in one passage that stretches "decreased from
   351 in 2018 to 279 in 2025" — 279 is the **2022** count; the 2025
   headline used everywhere else in the report is **296 stretches on
   271 rivers** (per the verification brief); use 296 for 2025.
3. **CPCB, "Polluted River Stretches for Restoration of Water Quality,
   2018" (September 2018)** — via the 2018-stretch list reproduced in
   CPCB PRS 2022, Annexure IX (local copy
   `data/tapi/work/wq/raw/wq_cpcb_prs_2022.txt`, Sl. 53:
   "BHARATHAPUZHA — ALONG PATAMBI — IV") and via Rajya Sabha
   Starred Q *76 (25.07.2022) and Lok Sabha USQ 740 (21.07.2022),
   as cited in the verification brief. Max BOD **6.6 mg/l**
   (data 2016–17).
4. **CPCB draft "Polluted River Stretches for Restoration of Water
   Quality 2022"** — Bharathapuzha **delisted** (no stretch, no
   class); the 2018-vs-2022 Kerala table filed with NGT (EA 35/2023
   in OA 673/2018) leaves the Bharathapuzha 2022 columns blank, per
   the verification brief. Corroborated by KSPCB MPR Dec 2025,
   §XXVII, naming Bharathapuzha among the 11 stretches delisted from
   the 2018 list, and by Lok Sabha USQ 740 (21.07.2022):
   "Bharathapuzha is constantly achieving bathing quality standards
   (BOD < 3 mg/l, FC < 500 mg/l)" per KSPCB.
5. **KSPCB Monthly Progress Report, March 2026** (NGT OA 673/2018,
   NMCG) — local copy
   `data/periyar/raw/kerala_mpr_mar2026.txt`, §XXIV, read directly
   in this build: the same 11 delisted stretches (incl.
   Bharathapuzha) are listed, and the 2025 CPCB total is given as 32
   polluted river stretches/locations in Kerala (14 stretches + 18
   locations; Priority III — 2, IV — 4, V — 26). **No Bharathapuzha
   station readings appear in the Feb or Mar 2026 MPRs** — the
   MPRs' only Bharathapuzha content is the delisting note — so no
   single-month MPR readings are filed in this build. (The Dec 2025
   MPR contains no Bharathapuzha action-plan progress annexure; the
   2025 re-listing had not yet flowed into MPR annexures at that
   date, per the verification brief.)
6. **Geography / districts:** NWMP 2024 prints the Pattambi
   station's district as "PALLAKAD" (a CPCB spelling of Palakkad)
   and Kuttippuram's as "MALAPPURAM". The CSV uses Palakkad /
   Malappuram.

## Headline numbers (NWMP 2024 annual statistics unless stated)

- **Worst by BOD (2024 annual mean): Pattambi (BHA-01) — 2.5 mg/l**
  (n=12, range 1.0–4.8). Kuttippuram (BHA-02) — 2.2 mg/l (n=12,
  range 1.0–3.8). **Both 2024 annual means are below the 3 mg/l
  bathing criterion.** The pollution story here is in the **maxima**,
  not the means (see "Worst BOD — by vintage").
- **Worst by FC (2024 median): Pattambi (BHA-01) — 260 MPN/100 ml**
  (n=12, range 110–600; TC median 480). Kuttippuram (BHA-02) — 210
  (n=12, range 100–1,600; TC median 495). **Both medians are below
  the 500 MPN/100 ml outdoor-bathing FC criterion and far below the
  2,500 MPN/100 ml criterion used for the headline multiples
  elsewhere in this project.** The highest single 2024 FC reading is
  1,600 MPN/100 ml (Kuttippuram).
- **Lowest DO annual minimum: Kuttippuram (BHA-02) — 3.9 mg/l**
  (range 3.9–7.7). Pattambi (BHA-01) — 4.1 mg/l (range 4.1–7.7).
  **Both stations have a DO annual minimum below the 5.0 mg/l
  bathing minimum** — but these are annual minima, i.e. the worst
  single reading of the year, not typical levels.
- **pH:** both stations keep pH within the 6.5–8.5 bathing range all
  year (Pattambi 7.3–8.1; Kuttippuram 7.1–8.08).
- **FS (2024 median):** Pattambi 21 MPN/100 ml (n=12, range 2–260);
  Kuttippuram 30 (n=12, range 2–490).

## Worst BOD — by vintage (maxima, never means)

| Vintage | Figure | Where it sits |
|---|---|---|
| PRS 2018 (data 2016–17) | **6.6 mg/l**, Priority IV, "Along Patambi" | Stretch maximum; the highest Bharathapuzha BOD on record in this file |
| PRS 2022 (data 2021–22) | — (delisted; meeting bathing BOD < 3) | No stretch, no class |
| PRS 2025 (data 2022–23) | **3.9 mg/l**, Priority V, "Pattambi to Kuttippuram" | Stretch maximum (Annexure VIII Sl. 53) = Pattambi location max (Annexure II Sl. 94, bbox-verified); Kuttippuram location max 3.7 |
| PRS 2025 Annexure XIV (2024) | **4.8 mg/l at Pattambi**, 3.8 at Kuttippuram | Single-year maxima; Pattambi's 2024 maximum is above the 2022–23 stretch maximum |
| NWMP 2024 annual means | Pattambi 2.5, Kuttippuram 2.2 | Means, not maxima — do not compare with the rows above |

**Worst BOD overall: 4.8 mg/l (Pattambi, 2024 maximum)** — ~1.6× the
3 mg/l bathing criterion. The PRS-2025 (2022–23) worst is 3.9 mg/l
(~1.3×). Both are Priority V range (3.1–6.0 mg/l). The 2024 maximum
being worse than the 2022–23 stretch maximum is flagged, not smoothed
over: the most recent single-year maximum rose after the re-listing.

## Worst stretch (year by year)

| Stretch | PRS 2018 | PRS 2022 | PRS 2025 | 2024 update |
|---|---|---|---|---|
| **Bharathapuzha, Pattambi to Kuttippuram** ("Along Patambi" in 2018) | **IV**, max 6.6 (2016–17) | **DELISTED** (meeting bathing BOD < 3) | **V**, max 3.9 (2022–23) | Max 4.8 at Pattambi, 3.8 at Kuttippuram (Annexure XIV) — still Priority V range |

**Trajectory: IV (2018, BOD 6.6) → delisted (2022, meeting bathing
BOD < 3) → V (2025, BOD 3.9, stretch widened from "Along Patambi" to
"Pattambi to Kuttippuram").** Net change 2018→2025 is one class of
improvement, with a delist-and-relist in between — **do not present it
as a steady improvement.** The 2024 maxima (4.8 / 3.8) are an update,
not a reclassification: the stretch stays Priority V, but the worst
single-year maximum rose after the PRS-2025 assessment window.

## FC — what is NOT published

- **No per-station FC is published in PRS 2025** (BOD-only
  classification). The FC figures in this file (Pattambi median 260,
  Kuttippuram median 210) are **NWMP 2024 medians**, not PRS figures.
  Do not present any FC figure as a PRS-2025 finding.
- **The only FC statement found anywhere is historical:** Lok Sabha
  USQ 740 (21.07.2022) claimed FC < 500 MPN/100 ml (bathing) per
  KSPCB — **dated 2022, not current**, and contradicted in spirit by
  the 2025 re-listing (a river re-listed at Priority V on BOD
  grounds). It is recorded here as historical context only, **never
  as a row value**. The NWMP 2024 medians (260 / 210) happen to sit
  below 500 as well, but that is a 2024 median, not the 2022 claim.
- No FC trend can be stated: there is no second comparable FC year in
  this file.

## Per-station trace — NWMP 2024 annual statistics

BOD = annual mean mg/l (range, n). DO = annual min–max mg/l. pH =
published range only (no annual mean). FC / FS / TC = median MPN/100 ml
(n). "—" = not published. BOD minima of exactly 1.0 are a reporting
floor — read as "≤1.0" (see "Discrepancies").

| Code | Station | BOD mean mg/l (range, n) | DO min–max mg/l | pH range | FC median MPN/100 ml (n) | FS median (n) | TC median (n) |
|---|---|---|---|---|---|---|---|
| BHA-01 | Bharathapuzha at Pattambi | 2.5 (1.0–4.8, n=12) | 4.1–7.7 | 7.3–8.1 | 260 (n=12) | 21 (n=12) | 480 (n=12) |
| BHA-02 | Bharathapuzha at Kuttippuram | 2.2 (1.0–3.8, n=12) | 3.9–7.7 | 7.1–8.08 | 210 (n=12) | 30 (n=12) | 495 (n=12) |

COD (annual mean mg/l, n, range) and other parameters, from NWMP 2024
physicochemical table — in the per-row `source` strings; summarised
here:

| Code | COD mean (range, n) | Conductivity min-max umho/cm | Turbidity min-max mg/l | TDS min-max mg/l |
| BHA-01 | 7.8 (5–14.4, n=12) | 120–427 | 1–1 (as published) | 70–280 |
| BHA-02 | 7.0 (5–11.4, n=12) | 128–263 | 1–1 (as published) | 79–150 |

## Snapshots vs series

Both rows are **2024 annual snapshots**. There is no multi-year
annual-mean series for either station in this file, so `bod_trend`
and `bod_change_pct` are blank on both rows and no trend was computed.

What looks like a time series, and is not:

- **PRS station maxima** (6.6 in PRS 2018; 3.9/3.7 in PRS 2025
  Annexure II; 4.8/3.8 in PRS 2025 Annexure XIV) are *maxima*, not
  annual means, and are recorded in the `source` string only — never
  in a per-year cell. A maximum cannot be compared with an annual
  mean. The "Worst BOD — by vintage" table above keeps the vintages
  separate for exactly this reason.
- **The 2022 delisting** is a classification outcome (meeting bathing
  BOD < 3), not a measured annual value — no 2022 cell is filled.
- **No KSPCB single-month station readings** were found for either
  station in the Feb/Mar 2026 MPRs (see "Sources" §5), so there is
  no single-month section in this file at all — unlike Periyar, where
  Feb/Mar 2026 grab samples exist for 5 stations.

## Tributary PRS entries — separate rivers, do NOT merge

Kalpathi Puzha and Kannadipuzha are Bharathapuzha tributaries with
their own PRS 2025 rows. They are **not** Bharathapuzha main-stem
stations and none of their values appear in BHA-01/BHA-02 (same trap
as Shedhi/Sabarmati). Their NWMP 2024 values were parsed alongside
the main stem so the record is complete if a future build rows them
separately:

| Tributary (NWMP code) | PRS 2025 (2022–23) | PRS 2025 Annexure XIV (2024 max) | NWMP 2024 annual mean BOD (range, n) | NWMP 2024 DO min–max | NWMP 2024 FC median (n) |
|---|---|---|---|---|---|
| Kalpathi Puzha at Kalpathi, Palakkad (3460) | **V, max 3.1** (Table 3.15 Sl. 10; Annexure II Sl. 97; Annexure VIII) | **7.6** | 3.0 (1.0–7.6, n=9) | **1.0–7.5** | 310 (n=9) |
| Kannadipuzha at Thirunellayi Bridge, Palakkad (5216) | **V, max 3.2** (Table 3.15 Sl. 12; Annexure II Sl. 99; Annexure VIII) | **4.2** | 2.8 (1.0–4.2, n=12) | **2.0–8.1** | 305 (n=12) |

Notes on the tributaries (NOTES only, not CSV rows):

- **Kalpathi's 2024 maximum (7.6) is the highest single BOD reading
  anywhere in the Bharathapuzha basin in 2024** — higher than either
  main-stem maximum (4.8 / 3.8) — and its 2024 annual mean (3.0) is
  the only basin mean at/above the 3 mg/l criterion. Its DO annual
  minimum of **1.0 mg/l** is published as printed and is far below
  the 5.0 mg/l bathing minimum; it is flagged, not corrected, and
  not averaged into any main-stem figure. Kalpathi was already a new
  2022 PRS while the main stem was delisted.
- **Kannadipuzha's 2024 maximum (4.2)** likewise exceeds its
  2022–23 PRS maximum (3.2); its DO minimum (2.0 mg/l) is also below
  the bathing minimum.
- Other Bharathapuzha-basin NWMP stations exist but have **no PRS
  row** and are not rowed here either: Chitturpuzha at Chittur
  Bridge (5215), Nellipuzha at Mannarkkad (5217), Kunthipuzha at
  Mannarkkad (5218). Their values were not parsed in this build;
  they belong to a future tributary expansion, not to this file.

## Excluded / NOTES-only stations

- **Bharathapuzha Reservoir at Malampuzha (NWMP 2328)** — a basin
  NWMP station, but a **reservoir** station, not a main-stem river
  station, so it is not a row in this file (the brief's station count
  of 2 is main-stem only). Its NWMP 2024 values, parsed alongside
  the main stem and preserved here: BOD annual mean **2.4 mg/l**
  (n=12, range 1.0–3.7); DO min–max 4.1–8.0; pH 7.12–8.3; FC median
  **110** (n=12, range 2–700); TC median 375; FS median 26 (n=12,
  range 2–140); COD mean 7.6 (range 5–11.1); conductivity 86–183
  umho/cm; TDS 53–112 mg/l; turbidity 1–1 as published; coords
  10.829122, 76.680693 (Palakkad). If a future build decides
  reservoir stations belong in the file (Periyar rows its
  reservoirs), this is the third row — it was deliberately left out
  of this short entry, not overlooked.
- **Kalpathi Puzha (3460) and Kannadipuzha (5216)** — see "Tributary
  PRS entries" above; separate rivers, not rows.

## Cross-checks (parser vs layout text vs PRS)

- **Parser vs layout text.** The bbox-anchored parse
  (`parse_nwmp2024_bha.py`, adapted from the Brahmani parser, run
  29 Nov 2026: 2,066 phys txt rows / 2,054 bbox phys rows; 1,904
  bect txt rows / 1,904 bbox bect rows; kept 5 Bharathapuzha rows, 0
  sanity flags, 0 warnings) was checked cell by cell against the
  `-layout` text lines for both main-stem stations (excerpts in
  `raw/`). Every number in the CSV matches the layout line: e.g.
  Pattambi (2332) reads "28 34 4.1 7.7 7.3 8.1 12 1 4.8 2.5 1.1 2.1
  12 5 14.4 7.8 2.8 120 427 1 1 70 280" — temp 28/34, DO 4.1/7.7,
  pH 7.3/8.1, BOD n=12 min 1.0 max 4.8 mean 2.5 std 1.1, COD n=12
  5/14.4 mean 7.8 std 2.8, conductivity 120/427, turbidity 1/1, TDS
  70/280; its bect line reads "12 110 600 260 166 12 120 1100 480 283
  12 2 260 21 83" — FC n=12 min 110 max 600 median 260; TC n=12 min
  120 max 1100 median 480; FS n=12 min 2 max 260 median 21.
  Kuttippuram (2331): phys "29 35 3.9 7.7 7.1 8.08 12 1 3.8 2.2 0.8
  2.0 12 5 11.4 7.0 2.0 128 263 1 1 79 150"; bect "12 100 1600 210
  410 12 200 1900 495 465 12 2 490 30 134". One parser artefact was
  caught and ignored, not fixed in the data: the parser's `name_raw`
  for both stations prepends the previous station's name (e.g. 2332
  "KUTTIPPURAM RIVER BHARATHAPUZHA AT PATTAMBI") — the layout text
  shows the clean names and the CSV uses them, not `name_raw`
  (same artefact as Brahmani).
- **PRS 2025 Annexure XIV vs NWMP 2024 maxima.** Both Annexure XIV
  values (2332: 4.8, 2331: 3.8) equal the NWMP 2024 BOD maxima for
  the same stations exactly, as expected (Annexure XIV is drawn from
  the same 2024 data). The tributary Annexure XIV values check the
  same way (Kalpathi 3460: 7.6 = NWMP max 7.6; Kannadipuzha 5216:
  4.2 = NWMP max 4.2).
- **PRS 2025 Annexure II vs Annexure VIII.** Bbox-verified (PDF
  pp. 70 and 103): Annexure II Pattambi 3.9 / Kuttippuram 3.7;
  Annexure VIII stretch max 3.9. Consistent — see "CORRECTION" at
  the top.
- **GeoJSON vs CSV.** `water_quality.geojson` has 2 point features;
  every feature's properties match its CSV row exactly (verified
  programmatically in the build run).

## Coordinate decisions

- **No coordinate substitutions were made.** Both coordinates are
  kept as published by CPCB NWMP 2024 (`coord_source` = "CPCB NWMP
  2024 published station coordinates"). No station was geocoded:
  every NWMP station publishes coordinates.
- **Downstream order** is Pattambi (lon 76.185131) → Kuttippuram
  (lon 76.036128), westward toward the mouth; the CSV follows it.
  No river-line projection was done in this build (no OSM centreline
  was available to this worker); offsets from the mapped river line
  are therefore not stated — the assembler should check them when
  the river line is wired.
- **District spellings:** NWMP prints "PALLAKAD" for Pattambi; the
  CSV uses Palakkad. Kuttippuram is Malappuram in both.

## Discrepancies and quirks (all flagged in the per-row `source` strings)

- **The brief's swapped Annexure II values** — see "CORRECTION to
  the verification brief" at the top. Pattambi is 3.9, Kuttippuram
  3.7 in Annexure II; there is no 0.2 stretch-vs-location
  discrepancy.
- **BOD floored at 1.0:** minima of exactly 1.0 mg/l at both
  stations (and at all three NOTES-only stations) — read as "≤1.0",
  per the Subarnarekha / Periyar precedent.
- **FC minima of 2** at both stations are the NWMP reporting floor
  (FS minima 2 likewise) — but neither station's FC *median* sits
  on the floor (260 / 210), so both medians carry real faecal
  signal.
- **Turbidity 1–1 at all five parsed stations** (both main-stem
  rows, the reservoir, and both tributaries) — published as printed.
  A flat 1–1 range at every station in the basin looks like a
  reporting floor rather than five identical measurements; recorded
  as published, not corrected, and not used for any finding.
- **Kalpathi DO minimum 1.0 mg/l** (NOTES-only station) — published
  as printed; the lowest DO in the basin by a wide margin.
- **"Patambi" vs "Pattambi":** PRS 2018 and the 2018-vs-2022 table
  spell the stretch "ALONG PATAMBI"; NWMP 2024 and PRS 2025 spell
  the station "PATTAMBI". Same place; the CSV uses Pattambi.
- **No E. coli** is published for either station (NWMP 2024
  bectological rows carry FC/TC/FS only). There is no E. coli column
  in the schema.

## Gaps — what is not in this file

- No multi-year annual-mean series for either station; no trend for
  either station (see "Snapshots vs series").
- No current (PRS-2025) per-station FC — PRS 2025 is BOD-only; the
  only FC statement is the dated 2022 Lok Sabha claim (see "FC —
  what is NOT published").
- No KSPCB single-month station readings for either station in the
  Feb/Mar 2026 MPRs checked; no monthly series for either station.
- No NWMP row for the Malampuzha reservoir station in the CSV
  (NOTES-only by design — see "Excluded / NOTES-only stations").
- No rows for the tributary PRS stations Kalpathi Puzha and
  Kannadipuzha (NOTES-only by design — separate rivers).
- No 2014 values were sought or used.
- No per-industry discharge figures exist in this file — the
  industrial story (e.g. the 2016-era United Breweries discharge
  recorded in NGT OA 16/2016, ~0.4 MLD) is a companion workstream,
  not a water-quality row.
- No river-line projection / river-km for either station (no OSM
  centreline was available to this worker); the assembler should
  check both published coordinates against the mapped river line
  when wiring.
- The KSPCB "Action Plan for the Rejuvenation of Polluted River
  Stretch — Bharathapuzha" (23-Jul-2019) was not retrieved in this
  build; it is the single most important follow-up document for the
  drains workstream and may contain station-level history this file
  lacks.

## Files

- `water_quality.csv` — 2 rows, BHA-01…BHA-02 (this directory).
- `water_quality.geojson` — 2 point features, properties identical
  to the CSV rows (this directory).
- `wq_NOTES.md` — this file.
- `work/wq/build_wq_bharathapuzha.py` — build script (station list,
  PRS dicts, `source_text`, validation asserts). Re-running it
  regenerates the CSV + GeoJSON.
- `work/wq/parse_nwmp2024_bha.py`,
  `work/wq/nwmp2024_bharathapuzha_parsed.json`,
  `work/wq/parse_bha.log` — NWMP 2024 parsing inputs/outputs (5
  rows parsed: 2 main-stem + 3 NOTES-only).
- `work/wq/raw/` — excerpts only (the source PDFs themselves were
  NOT copied and remain at
  `~/workspace/river-maps-vercel/data/tapi/work/wq/raw/`):
  `nwmp2024_bharathapuzha_phys_excerpt.txt`,
  `nwmp2024_bharathapuzha_bect_excerpt.txt`,
  `prs_bharathapuzha_excerpt.txt`.
