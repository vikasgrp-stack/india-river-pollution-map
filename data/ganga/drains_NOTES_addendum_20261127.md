# Ganga drains — addendum 27 Nov 2026: the 21 Yamuna-section drains moved out

## What changed and why

The CPCB Pre-Monsoon 2023 drain inventory ("Status of drains ... discharging
into river Ganga and its tributaries") is a **basin** inventory: its 609 rows
include a 21-row "UP — Yamuna" section (Prayagraj 20, Fatehpur 1) for drains
that discharge into the **Yamuna**, not the Ganga. Those 21 rows were also
present in the Yamuna dataset (`data/yamuna/drains.csv`), so on the combined
all-rivers map they were plotted twice and counted twice (combined header
read 670 drains for 649 unique drains; measured BOD was double-counted by
0.32 TPD and estimated BOD by 41.16 TPD).

On 27 Nov 2026 the 21 rows were **removed from this file** and are now counted
only under the Yamuna, the river they discharge into. The removed rows are
preserved verbatim in `work/yamuna_section_drains_removed_20261127.csv`
(21 rows, same schema) so the change is reversible. The rows removed are
exactly those with `river` = "Yamuna" (CSV and GeoJSON agreed on all 21
names and coordinates before removal).

## New totals for this file (recomputed 27 Nov 2026)

- **588 drains** (was 609): 364 measured, 62 estimated, 162 never measured.
- Measured: **14,083.31 MLD flow, 584.85 TPD BOD** (was 14,097.51 MLD /
  585.17 TPD — the 21 removed rows contributed 14.20 MLD / 0.32 TPD
  measured).
- Estimated: **1,697.02 MLD flow, 424.25 TPD BOD** (was 1,861.68 MLD /
  465.42 TPD — the 2 removed estimated rows, Sasurkhaderi and Drain at
  Gate No. 9, contributed 164.66 MLD / 41.16 TPD).
- The CPCB published totals (14,097.48 MLD / 585.17 TPD for all 609 rows)
  still match the **full 609-row inventory**; this file now holds the 588
  rows that discharge to the Ganga or its other tributaries. The per-section
  QA table in `drains_NOTES.md` (original build dir) is unchanged as the
  extraction record — the "UP — Yamuna" line (21 rows, 14.20 MLD, 0.32 TPD)
  is the section that moved.

## Combined site totals after this change

- Drains: **649** (588 Ganga + 50 Yamuna + 11 Sabarmati), was 670.
- Measured: **403** (364 + 38 + 1), estimated **72** (62 + 2 + 8),
  never measured **174** (162 + 10 + 2).
- Measured BOD: **954.07 t/day** (584.85 + 358.42 + 10.8), was 954.39.

## app.js numbers that must be updated when this is pushed (parent)

- Ganga Data tab KPI: "609 drains" → 588; sub-line "374 measured · 64
  estimated · 171 never measured" → "364 measured · 62 estimated · 162
  never measured"; "585.17 t/day" → 584.85.
- Ganga Data tab drains paragraph: "Drains (609)" → 588; "(437 main stem +
  172 tributaries)" stays (it describes the CPCB inventory); "14,097.51 MLD
  flow; 585.17 TPD BOD" → 14,083.31 MLD / 584.85 TPD; "1,861.68 MLD /
  465.42 TPD across 64 drains" → 1,697.02 MLD / 424.25 TPD across 62 drains.
- Combined Data tab KPIs: "670 drains" → 649; "609 Ganga + 50 Yamuna +
  11 Sabarmati · 413 measured · 74 estimated · 183 never measured" →
  "588 Ganga + 50 Yamuna + 11 Sabarmati · 403 measured · 72 estimated ·
  174 never measured"; "954.39 t/day" → 954.07; "585.17 Ganga + 358.42
  Yamuna + 10.8 Sabarmati" → "584.85 Ganga + 358.42 Yamuna + 10.8 Sabarmati".
- Download list: "Drains — 609 records" → 588 records.
- Pre-existing nit (not introduced by this change): the Ganga drains
  paragraph says "63 drains were unmeasured in the report; their loads
  were estimated" but the file has 64 estimated rows (62 after this
  change). Worth fixing to 62 in the same edit.

## Note on the Numayadhai STP (Prayagraj, 50 MLD)

The 50 MLD Numayadhai STP at Prayagraj discharges to the Yamuna, but it is held in the Ganga file (`stp_accountability.geojson` / `stp_accountability.csv`) because its accountability record — operator (Prayagraj Water Pvt Ltd), budget (₹904 crore sanctioned, partially disclosed) and built/managed party lines — lives there, and the Yamuna STP schema has no such columns. Moving it would strand that record.
