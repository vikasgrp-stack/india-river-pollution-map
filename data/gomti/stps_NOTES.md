# Gomti STPs — notes

## What this file is

21 sewage treatment plants in the Gomti basin (all in Uttar Pradesh):
17 in Lucknow district (12 operational, 3 under construction,
5 proposed), 1 in Jaunpur, 3 in Sultanpur, and 1 proposed at
Madho Tanda, Pilibhit district (the Gomti's source village).
Total designed capacity **1,233.00 MLD**; operational capacity
**671.50 MLD** (12 plants); under construction **153.50 MLD**
(3 plants); proposed **408.00 MLD** (6 plants). Utilised
**620.62 MLD** (92.4% of operational capacity — all 12
operational plants have a utilisation figure).

Town totals (this dataset, plant-level sums):

| Town | Plants | Capacity (MLD) | Utilised (MLD) |
|---|---:|---:|---:|
| Lucknow (8 op + 3 UC + 5 proposed) | 16 | 1,185.00 | 578.90 |
| Jaunpur (1 op) | 1 | 30.00 | 30.32 |
| Sultanpur (3 op) | 3 | 17.00 | 11.40 |
| Madho Tanda, Pilibhit (1 proposed) | 1 | 1.00 | — |
| **Total** | **21** | **1,233.00** | **620.62** |

Lucknow operational detail: Bharwara 345 + Daulatganj 56 +
Daulatganj 39 + GH Canal 120 + Vrindavan 37.5 + Vrindavan 6.5 +
Hathi Park 1.5 + CG City 19 = 624.50 MLD; the NGT OA 403/2024
chart's existing-plant total was 445 MLD at Sep 2025 (345 + 56 +
37.5 + 6.5) — the 39 MLD Daulatganj, 120 MLD GH Canal,
1.5 MLD Hathi Park and 19 MLD CG City plants all moved into the
operational column between Sep 2025 and Nov 2026 (see "Status
changes", below).

## ⚠️ ID scheme — read this first

Gomti IDs are `STP-GOM-001` … `STP-GOM-021` as specified for this
dataset. Hindon uses `STP-UP-001` … `STP-UP-035` and Yamuna uses
`STP-UP-001` … `STP-UP-040` for **different** plants, so the
`STP-UP-###` scheme was deliberately NOT reused here. The app
must namespace STP ids by river (or remap at wiring time); do not
join the Gomti, Hindon and Yamuna files on `id` alone.

## Sources

- CPCB National Inventory of Sewage Treatment Plants, March 2021,
  Uttar Pradesh annexure (pp. 162–167) — capacity, utilisation,
  technology, commissioning year, single compliance flag for the
  plants that existed in 2021 (Lucknow: Bharwara 345, Daulatganj
  42, Awas Vikas 37.5, Awas Vikas 6.5; Sultanpur: Hathia Nala 5).
  File: `raw/cpcb_inventory_2021.pdf` (+ `.txt`).
  **Primary where it disagrees with other sources on
  capacity/technology.**
- JJM UP portal (jjm.up.gov.in), "Existing STP Details" tables,
  fetched 27 Nov 2026 — river field (Gomti), per-plant effluent
  actuals vs design (BOD/COD/TSS/pH/FC), capacity, utilisation,
  maintaining agency, last-update date. The portal splits the
  tables by maintainer (UPJN(U), UPJN(R), Awas Vikas) and by
  status (Compliant / Non-Compliant / Non-Operational); the
  all-maintainer "Compliant" table was also fetched as a
  cross-check. Files: `raw/jjm_upjn_u_compliant.html`,
  `raw/jjm_upjn_r_compliant.html`, `raw/jjm_all_compliant.html`,
  `raw/jjm_awasvikas_compliant.html`,
  `raw/jjm_upjn_u_noncompliant.html`,
  `raw/jjm_upjn_r_noncompliant.html`,
  `raw/jjm_all_nonoperational.html`.
- JJM UP portal, "Drains Details" tables (Lucknow, Pilibhit),
  fetched 27 Nov 2026 — which drains each STP taps; start dates
  and construction progress of the Barikala and Loniapurwa
  (Fazullaiganj) plants; the proposed Basantkunj / Nilmatha /
  Wazirganj STPs. Files: `raw/jjm_lucknow_drains.html`,
  `raw/jjm_pilibhit_drains.html`.
- UP Jal Nigam, "Weekly Progress of Namami Gange Ongoing Projects"
  (JJM UP portal), updated 23-Nov-2026 — sanction, contractor,
  dates, progress for the 3 Lucknow under-construction NMCG
  projects. File: `raw/jjm_weekly_progress.html`. And the
  companion "Weekly Progress of Namami Gange Projects" table
  (jjmup.com) for the completed Jaunpur and Sultanpur projects.
  File: `raw/jjm_weekly_progress_alt.html`.
- Reply of Jalkal Vibhag, Nagar Nigam Lucknow, in NGT
  OA 403/2024, 13-Sep-2025 — the Lucknow STP chart (existing /
  under construction / proposed under DPR), with capacities,
  maintaining agencies and status, plus the body-text plant list.
  File: `raw/ngt_oa403_2024_jalkal_reply.pdf` (+ `.txt`).
- UPPCB, "Action Plan for Restoration of Polluted Stretch of
  River Gomti, from Sitapur to Kaithi (District Ghazipur)"
  (further to NGT order 20-Sep-2018) — basin totals and the
  no-STP towns. Read via Scribd (no PDF download available).
  Source note: `raw/uppcb_gomti_action_plan_source.txt`.
- CSE, "Sewage Treatment Plant (STP), Bharwara — Co-treatment of
  Faecal Sludge" (Jul 2020) — Bharwara operator (Suez India),
  UASB, capital cost. File: `raw/cse_bharwara.html`.
- NMCG official post, 09-Oct-2026, and Pilibhit MP post,
  17-Sep-2026 (reproducing the approval letter) — Madho Tanda
  1 MLD nature-based STP, sanctioned 17-Sep-2026. No file saved
  (social-media posts); URLs and figures are in the plant's
  `source` field and in `stp_budgets_NOTES.md`.
- The CSR Journal, "Lucknow Implements Plan to Cleanse the Gomti
  River" (Aug 2026) — cross-checks only (Lucknow plant count,
  pre-feasibility capacities). File:
  `raw/csr_gomti_cleanup_2026.html`.

## How compliance was graded — read this before using the flags

Standards applied: NGT 2019 norms (BOD 10, COD 50, TSS 20,
faecal coliform 230 MPN/100 ml) vs MoEFCC notification
13.10.2017 (BOD 30, TSS <100, faecal coliform <1,000, pH 6.5–9.0
for non-metro areas; no COD limit).

All 12 operational plants are graded **per-parameter from the
JJM Nov 2026 effluent actuals** (quoted in each plant's `source`
field). Result: **NGT fail 12 / meet 0 / not assessed 9;
MoEFCC fail 0 / meet 12 / not assessed 9.**

| Plant | BOD | COD | TSS | FC | NGT | MoEFCC |
|---|---:|---:|---:|---:|---|---|
| Bharwara 345 | 12 | 55 | 33 | 170 | False | True |
| Daulatganj 56 | 14 | 63 | 40 | 400 | False | True |
| Daulatganj 39 | 14 | 72 | 35 | 680 | False | True |
| GH Canal 120 | 16 | 75 | 41 | 780 | False | True |
| Vrindavan 37.5 | 18 | 84 | 44 | 780 | False | True |
| Vrindavan 6.5 | 18 | 78 | 48 | 700 | False | True |
| Hathi Park 1.5 | 12 | 58 | 35 | 470 | False | True |
| CG City 19 | 17 | 84 | 46 | 610 | False | True |
| Jaunpur 30 | 14 | 92 | 26 | 220 | False | True |
| Sultanpur 10 | 26 | 83.2 | 34 | 780 | False | True |
| Sultanpur 2 | 25 | 76.8 | 36 | 780 | False | True |
| Sultanpur 5 | 24 | 76.8 | 36 | 610 | False | True |

Units: BOD/COD/TSS mg/l; FC MPN/100 ml. pH is within 6.5–9.0
for all 12 (7.09–8.10). Jaunpur is the only plant whose FC
(220) passes the NGT norm — it still fails NGT on BOD, COD
and TSS. `inspection_date` is the JJM row's last-update date
(20 or 26 Nov 2026).

### The portal "Compliant" flag is NOT an NGT verdict

The JJM portal flags all 12 operational Gomti plants
"Compliant" — but that flag is judged against the portal's own
design limits, which are MoEFCC-2017-style (BOD <30, COD <250,
TSS <50/100, FC <1,000). Every one of the 12 passes those
looser limits, which is why the portal says "Compliant" while
the per-parameter NGT grading fails all 12. The portal flag is
therefore recorded as the MoEFCC verdict, never as the NGT
verdict — the same distinction the Hindon file draws between
JJM "Compliant" and lab-based NGT grading. The one exception
proves the rule: Daulatganj 39's design limits ARE the NGT
norms (BOD <10, COD <50, TSS <20, FC <230) and its actuals
(14/72/35/680) exceed all four — the portal still flags it
"Compliant".

### JJM values move between crawls

The portal's effluent actuals change between fetches (e.g.
Bharwara was BOD 13 / COD 52 / TSS 38 / FC 270 in the
20-Nov-2026 crawl and 12 / 55 / 33 / 170 in the 26-Nov-2026
fetch; GH Canal was 16 / 81 / 42 / 610, then 16 / 75 / 41 /
780). Values in this file are the 27-Nov-2026 fetch. The
NGT/MoEFCC verdicts are unaffected by these moves (no plant
is near a threshold on the deciding parameters, except
Sultanpur 10's BOD 26 vs the MoEFCC 30 limit).

## Per-plant trace

| Gomti id | Plant | Capacity source | Utilisation source | Compliance source | Technology source |
|---|---|---|---|---|---|
| STP-GOM-001 | Bharwara 345, Lucknow | CPCB inv. 2021; JJM Nov 2026 | JJM Nov 2026 (345.00) | JJM Nov 2026 actuals | CPCB inv. 2021 (UASB); CSE 2020 |
| STP-GOM-002 | Daulatganj 56, Lucknow | NGT OA 403/2024 chart (56 in 2 units); JJM Nov 2026 (42 + 14) | JJM Nov 2026 (42.00 + 14.00) | JJM Nov 2026 actuals | CPCB inv. 2021 (FAB, 42 MLD); JICA master plan (3×14 MLD modules + 14 MLD extension) |
| STP-GOM-003 | Daulatganj 39, Lucknow | JJM Nov 2026; weekly table (42.50 project = 39 + 3.5) | JJM Nov 2026 (39.00) | JJM Nov 2026 actuals | Weekly table (SBR basins) |
| STP-GOM-004 | GH Canal (Haider Canal) 120, Lucknow | JJM Nov 2026; NGT OA 403/2024 | JJM Nov 2026 (120.00) | JJM Nov 2026 actuals | not published |
| STP-GOM-005 | Vrindavan Awas Vikas 37.5, Lucknow | CPCB inv. 2021; JJM Nov 2026 | JJM Nov 2026 (8.00) | JJM Nov 2026 actuals | CPCB inv. 2021 (SBR) |
| STP-GOM-006 | Vrindavan 6.5, Lucknow | CPCB inv. 2021; JJM Nov 2026 | JJM Nov 2026 (4.50) | JJM Nov 2026 actuals | CPCB inv. 2021 (SBR) |
| STP-GOM-007 | Hathi Park 1.5, Lucknow | JJM Nov 2026; NGT OA 403/2024 | JJM Nov 2026 (1.40) | JJM Nov 2026 actuals | not published |
| STP-GOM-008 | CG City LDA 19, Lucknow | JJM Nov 2026; NGT OA 403/2024 | JJM Nov 2026 (5.00) | JJM Nov 2026 actuals | not published |
| STP-GOM-009 | Jaunpur 30 | JJM Nov 2026; weekly alt table | JJM Nov 2026 (30.32) | JJM Nov 2026 actuals | not published |
| STP-GOM-010 | Sultanpur 10 | JJM Nov 2026; weekly alt table (17 MLD project) | JJM Nov 2026 (6.80) | JJM Nov 2026 actuals | Weekly alt table (oxidation pond) |
| STP-GOM-011 | Sultanpur 2 | JJM Nov 2026; weekly alt table | JJM Nov 2026 (1.20) | JJM Nov 2026 actuals | not published |
| STP-GOM-012 | Sultanpur 5 | JJM Nov 2026; CPCB inv. 2021 (Hathia Nala) | JJM Nov 2026 (3.40) | JJM Nov 2026 actuals | CPCB inv. 2021 (OP) |
| STP-GOM-013 | Barikala 3.5, Lucknow | Weekly table (42.50 project); JJM drains Jun 2026; NGT OA 403/2024 body text | — (UC) | — (UC) | JJM drains Jun 2026 (SBR basins) |
| STP-GOM-014 | Loniapurwa 50, Lucknow | Weekly table (50 MLD, Phase-II Part-I) | — (UC) | — (UC) | Weekly table + JJM drains (SBR basins) |
| STP-GOM-015 | Bijnor 100, Lucknow | Weekly table (100 MLD, Phase-II Part-II, HAM) | — (UC) | — (UC) | not published |
| STP-GOM-016 | Basantkunj 160, Lucknow | JJM drains Jun 2026; weekly alt table (DPR 145 → 160); FLAG Dec 2026: HT Oct 2025 says 120 MLD — see 'Other vintage conflicts' | — (proposed) | — (proposed) | not published |
| STP-GOM-017 | Wazirganj 65, Lucknow | JJM drains Jun 2026 | — (proposed) | — (proposed) | not published |
| STP-GOM-018 | Nilmatha 65, Lucknow | JJM drains Jun 2026 | — (proposed) | — (proposed) | not published |
| STP-GOM-019 | GH Canal 42, Lucknow | NGT OA 403/2024 Annexure R-1 (under tendering) | — (proposed) | — (proposed) | not published |
| STP-GOM-020 | Bharwara 75, Lucknow | NGT OA 403/2024 Annexure R-1 (Phase 3 DPR) | — (proposed) | — (proposed) | not published |
| STP-GOM-021 | Madho Tanda 1, Pilibhit | NMCG sanction 17-Sep-2026 | — (proposed) | — (proposed) | NMCG (nature-based) |

## The Daulatganj 56 MLD plant — why one row, not two

The JJM portal lists Daulatganj as TWO rows — "42 MLD
Daulatganj" and "14 MLD Daulatganj STP" — with identical
effluent actuals (BOD 14, COD 63, TSS 40, FC 400) and
identical remarks. They are two reporting rows for one plant,
not two plants:

- The NGT OA 403/2024 chart lists "Daulatganj — No. 2 —
  56.00 MLD" as a single line (two units, one plant).
- The JICA Lucknow sewerage master plan: Daulatganj STP was
  built as 3 × 14 MLD FAB modules (42 MLD, commissioned Dec
  2002) "with provision for an additional 14 MLD module" and
  an "ultimate design capacity of 56 MLD with expansion".
- The performance-evaluation literature: "initially started
  as a 42 MLD project in 2002 and later extended to 56 MLD in
  2010", reported "for a combined capacity of 56 MLD".
- The UPPCB Gomti Action Plan and the JJM drains table both
  call it "the 56 MLD STP at Daulatganj".
- The CPCB inventory (Mar 2021) lists only the 42 MLD
  Daulatganj plant (utilisation 14 MLD) — the 14 in that row
  is utilisation, not a second plant.

This file therefore has ONE row, capacity 56, utilised 56
(42 + 14 as published), technology FAB. The JJM split is
preserved in the `source` field. The same treatment was
applied in the Hindon file to Noida's "50 MLD Sector-50"
(JJM's name for the 34 MLD plant).

## Other vintage conflicts (all recorded, none silently resolved)

- **Barikala capacity: 3.5 vs 1.00 MLD.** The NGT OA 403/2024
  Annexure R-1 table lists Barikala as 1.00 MLD, but the same
  reply's body text says "02 STPs (capacity 3.50 MLD and
  50 MLD)", the JJM drains table (Jun 2026) says "3.5 MLD
  Barikala STP", and the weekly table's project capacity is
  42.50 MLD (= 39 + 3.5). Three sources against one table
  cell, two of them fresher: this file uses **3.5 MLD** and
  records 1.00 as the alternate.
- **CG City 19 MLD status.** The NGT OA 403/2024 reply
  (Sep 2025) lists it non-operational "due to unavailability
  of sewer", and an older JJM crawl had it in the
  Non-Operational table (Jun 2026). The live JJM Compliant
  table fetched 27 Nov 2026 lists it "Compliant" with effluent
  actuals (BOD 17, COD 84, TSS 46, FC 610) and utilisation
  5.00 MLD, and the live Non-Operational table no longer
  contains it. This file codes it **operational** on the
  fresher live-portal evidence, with the conflict stated here
  and in the `source` field. The status change between
  Sep 2025 and Nov 2026 is not independently confirmed beyond
  the portal.
- **GH Canal 120 MLD status.** The NGT OA 403/2024 reply
  (Sep 2025) lists it "under testing"; the JJM portal
  (Nov 2026) lists it Existing, Compliant, utilised 120.00.
  Coded operational on the fresher source.
- **The 50 MLD under-construction plant's name.** The weekly
  table calls the Phase-II Part-I project by its scheme name
  only; the NGT OA 403/2024 body text calls the plant
  "Loniapurwa 50 MLD" (work in progress, UPJN (Rural)); the
  JJM drains table ties the same contractor and the same
  14-Jun-2024 start date to the Fazullaiganj Upstream /
  Downstream and Maheshganj drains, and the weekly table's
  delay note cites "the main inlet pipeline for Loniapurwa
  existing SPS". This file names it **Loniapurwa 50 MLD**.
  The NGT Annexure R-1 table separately lists a proposed
  "Ghaila (in phase 2 DPR) 50 MLD" — that may be the same
  project under a different locality name, or a separate
  proposed plant. No second 50 MLD row is created: the
  capacity is counted once, and the Ghaila naming is recorded
  here as unresolved. (The Ghaila drain itself is listed in
  JJM drains for a modular STP "eg. Johkasau Technology" with
  no capacity published — no row.)
- **Bijnor 100 MLD status.** The NGT OA 403/2024 Annexure R-1
  (Sep 2025) lists Bijnor 100 as "proposed under DPR submitted
  in NMCG"; by Nov 2026 the weekly table shows it under
  construction (concession agreement signed 26-Aug-2025,
  start 23-Jun-2026, 21.85% physical progress). Coded under
  construction on the fresher source. The same staleness
  affects the annexure's other "proposed" entries only where
  a fresher source contradicts them.
- **Basantkunj capacity: 145 → 160 MLD.** The DPR discussed
  with NMCG on 29-Jan-2026 was for 145 MLD; the revised DPR
  sent to NMCG on 03-Sep-2026 is for 160 MLD. This file uses
  **160 MLD** (fresher), with 145 recorded as the alternate.
  A Jan 2026 press summary also put Wazirganj at 60 MLD vs
  the JJM drains figure of 65 MLD — 65 is used.
  Hindustan Times (Oct 2025) reports Basantkunj as 120 MLD — a third figure against the DPR's 145 → 160. DISCREPANCY FLAG (Dec 2026): 160 vs 120 MLD needs a check; 160 MLD is kept (fresher DPR).
- **UPPCB Action Plan total: 443 MLD.** The plan states
  installed capacity 443 MLD, 100% utilised. The plant-level
  sum for the same period is 445 MLD (Bharwara 345 +
  Daulatganj 56 + Vrindavan 37.5 + Vrindavan 6.5), which is
  also the NGT OA 403/2024 Annexure R-1 existing total. The
  2 MLD difference is unexplained in the sources and is
  flagged, not adjusted.
- **NGT OA 403/2024 body-text total: 625.5 MLD.** The reply's
  own table totals 625.5 MLD, but its listed rows sum to
  624.5 MLD (345 + 14 + 42 + 39 + 1.5 + 120 + 37.5 + 6.5 +
  19) — a 1.0 MLD internal discrepancy, flagged, not
  adjusted. (The CSR Journal's Aug 2026 figure of "10 STPs,
  629.5 MLD" for Lucknow is 5.0 MLD above this file's
  Lucknow operational total of 624.5 MLD — the extra 5.0 MLD
  is unexplained in that report; also flagged, not
  adopted.)
- **Sultanpur 5 MLD compliance, 2021 vs 2026.** CPCB
  inventory Mar 2021 calls the Hathia Nala 5 MLD plant "Not
  complying"; the JJM portal Nov 2026 flags it "Compliant"
  (MoEFCC-style limits) and its actuals pass MoEFCC but fail
  NGT. The fresher per-parameter grading governs here.
- **Vrindavan 6.5 MLD maintaining agency.** JJM portal says
  Awas Vikas; the NGT OA 403/2024 chart says Jal Kal Vibhag.
  Recorded as published on both rows; the CSV schema has no
  operator column.

## Overlap with the Ganga file (data/ganga/stp_accountability.csv, read-only)

Checked 27 Nov 2026: the Ganga file has **zero** plants in
Lucknow, Jaunpur, Sultanpur, Saidpur, Ghazipur, Barabanki,
Sitapur, Hardoi, Lakhimpur Kheri or Pilibhit (its towns are
Anupshahr, Badrinath, Bijnor, Farrukhabad, Garhmukteshwar,
Kannauj, Kanpur, Mirzapur, Prayagraj, Unnao, Varanasi and
others — none in the Gomti basin). **No overlap was found**;
no plant in this file appears in the Ganga file. The Ganga
files were not edited. (Note: the Gomti meets the Ganga near
Kaithi, Saidpur tehsil, Ghazipur — Saidpur has no STP in
either file.)

## Plants checked and EXCLUDED (with reasons)

- **Sitapur, Hardoi, Barabanki, Lakhimpur Kheri towns** — no STP
  in any source read (CPCB inventory Mar 2021; JJM portal
  Existing STP tables, Nov 2026 — no Gomti row for any of
  them; UPPCB Gomti Action Plan). The action plan's gap
  analysis explicitly names Sitapur, Barabanki, Amethi
  (Jagdishpur) and Kerakat (Jaunpur) as towns where treatment
  capacity still needs to be installed. Their sewage is
  untreated — a finding, not an omission.
- **Shahjahanpur** — no Gomti-basin municipal STP found.
  Shahjahanpur city drains to the Garrah (Ramganga system),
  not the Gomti; the only STP-like items found are a
  cantonment sewerage DPR (2024, no capacity published) and
  two 3 MLD housing-colony STPs (UP Housing Board, Bareilly
  MDR Yojna No. 3, tender Mar 2024) — neither is a municipal
  river STP. Excluded.
- **Jagdishpur (Amethi), Kerakat (Jaunpur), Gola Gokaran Nath,
  Misrikh, Neemsar, Zafarabad** — catchment towns with no STP
  in any source read. Excluded; the action plan lists
  Jagdishpur and Kerakat as needing new capacity.
- **Jiamau 150 MLD (Lucknow)** — in the Aug 2026
  pre-feasibility report (CSR Journal) only; a Jan 2026
  summary put it at 132 MLD. No government source (JJM
  drains, weekly tables, NGT chart) names a Jiamau STP or a
  capacity. Excluded — conflicting press-only capacities.
- **Mastemau 5 MLD (Lucknow)** — Jan 2026 press summary only;
  the JJM drains table (Jun 2026) says only "Nature Based
  treatment will be proposed" for the Mastemau drain, with no
  capacity. Excluded — no capacity published.
- **Ghaila / Pipraghat modular STPs (Lucknow)** — JJM drains
  (Jun 2026): "Modular STP eg. Johkasau Technology will be
  proposed", no capacity published. Excluded — no capacity.
- **Pilibhit "Test STP"** — JJM Pilibhit drains (Sep 2024):
  Drain-2 "tapped to Test STP", Drain-3 "25 MLD tapped to
  test STP". No plant name, capacity, status or operator
  published. Excluded — unidentifiable.
- **Pilibhit Medical College STP** — e-tender (Nov 2026) for
  construction of an STP at Pilibhit Medical College (UP
  Projects Corporation Ltd., est. Rs 1.53 crore). An
  institutional (campus) STP, not a municipal river STP, and
  no capacity published. Excluded.
- **RML Hospital 1 MLD STP + 150 KLD ETP (Lucknow)** — UPRNN
  tender, Jun 2025, for Dr Ram Manohar Lohia Hospital Phase-2,
  Gomti Nagar. An institutional (hospital) STP, not a
  municipal river STP. Excluded.
- **Urban Training and Research Centre 50 KLD STP (Lucknow)**
  — repair tender, Dec 2025. Institutional, 0.05 MLD.
  Excluded.

## Status changes between Sep 2025 and Nov 2026

- Daulatganj 39 MLD: O&M started 05-Nov-2024; listed under
  construction in the NGT chart (Sep 2025); Existing in JJM
  (Nov 2026) at full utilisation → operational.
- GH Canal 120 MLD: "under testing" (Sep 2025) → Existing,
  utilised 120.00 (Nov 2026) → operational.
- CG City 19 MLD: non-operational for lack of sewer (Sep 2025;
  JJM Non-Operational table, Jun 2026) → Compliant, utilised
  5.00 (JJM, 26-Nov-2026) → operational (see conflict note
  above).
- Bijnor 100 MLD: proposed under DPR (Sep 2025) → under
  construction, start 23-Jun-2026 → under construction.
- Barikala 3.5 MLD: start 07-Sep-2024, still under
  construction at Jun–Nov 2026 (SBR basins in progress).
- Loniapurwa 50 MLD: start 14-Jun-2024, 26.92% physical
  progress at 23-Nov-2026, revised completion 04-Jun-2027.

## Coordinates

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **8 of 21 plants
are now plotted at their actual sites**
(`coord_accuracy: "satellite-verified"`, 656.50 of 1,233.00 MLD,
53.2% of capacity). All 8 are MEDIUM confidence: the campus is
positively identified on satellite imagery, but co-located units
within a campus are not separately attributable, so each campus's
plants share one campus-centroid point.

- **Bharwara campus (26.8374, 81.0435)** — STP-GOM-001 (345 MLD).
  UASB reactor channels, 106 drying beds, large polishing ponds
  with aerators and on-site solar field; matches the documented
  120 ha UASB + polishing pond + solar (2019). Google Maps "Gomti
  Nagar Sewage Treatment Plant" place pin lands on the
  UASB/drying-bed side of the same complex.
- **Daulatganj campus, Gaughat (26.8834, 80.9000)** — STP-GOM-002
  (56 MLD FAB) and STP-GOM-003 (39 MLD SBR). Round FAB clarifier
  cluster by the Gomti + rectangular SBR basins ~250 m north;
  campus midpoint. Matches the JICA master plan (Daulatganj STP
  "located in the Gaughat area") and the 39 MLD plant built "in
  Daulatganj itself".
- **GH Canal campus, Lohia Path (26.8489, 80.9612)** — STP-GOM-004
  (120 MLD). 4 large dark rectangular basins, 3 round clarifiers,
  2 circular gas-holder-type tanks in a walled compound at the
  1090 intersection; matches the documented 6-acre site "along
  Lohiapath Road... close to the 1090 intersection". The Google
  Maps "GH Canal Sewage Pumping Station" pin ~350 m NE is the
  SPS, not the STP.
- **Vrindavan Yojna Sector 10 campus (26.7705, 80.9709)** —
  STP-GOM-005 (37.5 MLD SBR). 4 dark rectangular SBR basins in a
  2×2 grid + long building in a walled compound just east of the
  Sector 10C Park pin; documents tie the plant to "Sector-10B
  Vrindavan Yojna no-2" / "Sector 10, Telibagh Vrindavan
  Yojna-04".
- **CG City campus, behind Ekana Stadium (26.8070, 81.0195)** —
  STP-GOM-008 (19 MLD SBR). 4 dark square SBR basins (2×2) with
  ancillary buildings in a walled compound beside the CG City
  drain; matches the NMCG record of a 19 MLD SBR plant (2020,
  LDA). No place pin found — MEDIUM, not HIGH.
- **Jaunpur, Pachhahatiya (25.7533, 82.7106)** — STP-GOM-009
  (30 MLD). Large round clarifier + 2 smaller round tanks +
  rectangular basins at the Google Maps "Government Sewage
  Treatment Plant" pin; matches the JJM A2O plant at
  Pachhahatiya. Only treatment footprint in the Jaunpur city
  frame.
- **Sultanpur, Hathia Nala / Lolepur (26.2608, 82.0883)** —
  STP-GOM-010 (10 MLD). Four large rectangular oxidation ponds
  (one with visible aerators) in a walled compound at the city's
  eastern edge, ~400 m south of the Hathiya Nala pin; matches
  NMCG docs tying the plant to "Hathia Nala, Lolepur Phase"
  (5 MLD Hathia Nala oxidation pond upgraded to 10 MLD).

The remaining 13 plants stay at **town centroids**
(`coord_accuracy: "town-centroid"`); each row's `notes` field
records why it could not be verified: no distinct footprint
found (Vrindavan 6.5, Sultanpur 2, Sultanpur 5 / Palhipur),
small packaged MBBR unit with no distinct footprint (Hathi
Park 1.5), site locality not located / no construction
footprint found (Barikala 3.5, Loniapurwa 50, Bijnor 100 — all
under construction), or proposed with nothing built
(Basantkunj 160, Wazirganj 65, Nilmatha 65, GH Canal 42,
Bharwara 75, Madho Tanda 1).

⚠️ **Sultanpur 10 vs 5 MLD — possible double-count of one
site.** Only one oxidation-pond complex exists in Sultanpur
(the Hathia Nala site above). NMCG docs describe the 5 MLD
Hathia Nala plant upgraded to 10 MLD, while the JJM portal
(Nov 2026) lists a 10 MLD ("Vinobapuri") and a 5 MLD
("Palhipur") plant as separate operational rows with different
effluent values, and the weekly table lists both "10 MLD
Oxidation Pond upgradation completed" and "5 MLD STP work
completed" in the same 17 MLD project. The footprint was
attributed to the 10 MLD row on place evidence (Hathiya Nala
/ Lolepur); the 5 MLD Palhipur site was searched (Palhipur
village area, ~4 km west of Sultanpur HQ) and not found. The
two rows are kept as published — a data decision for the user,
not merged here.

⚠️ **Pre-existing town-centroid errors (flagged, NOT fixed —
protocol §6 forbids correcting town centroids).** The file's
Jaunpur centroid (25.7967, 82.4889) is ~20 km west of real
Jaunpur city (25.7536, 82.6869); the file's Sultanpur centroid
(26.2605, 82.2381) is ~17 km east of real Sultanpur city
(26.2600, 82.0731). Verified rows moved to real sites anyway;
unverified Sultanpur/Jaunpur rows still sit on the wrong
centroids.

Before this pass, all 21 points were town centroids, geocoded
via Nominatim 27 Nov 2026 (`work/geocode_stps_results.json`).
No plant-site coordinates are published for any Gomti STP.
Unverified plants in the same town still share a centroid; the
site's marker-spread logic separates them on the map. Madho
Tanda resolved directly ("Madho Tanda, Puranpur, Pilibhit,
Uttar Pradesh, 262122, India", 28.6225949, 80.1210934). Name
variants seen in sources: GH Canal / GH Channel / Haider Canal
(same 120 MLD plant); Nilmatha / Neelmatha; Basantkunj /
Basant Kunj; Daulatganj / Daulatganj; Vrindavan Awas Vikas /
Awas Vikas Parishad; Fazullaiganj / Fazullaganj; Loniapurwa
(weekly table spells the SPS "loniapurwa").

## Gaps — what is genuinely unpublished

- **No per-plant effluent values** (BOD/COD/TSS/FC) except the
  12 operational plants' JJM Nov 2026 actuals above. No TN or
  TP value for any plant anywhere; no faecal-coliform design
  limit for Bharwara, GH Canal, Vrindavan plants, Hathi Park
  or CG City (JJM design column "0").
- **No operator names** for the Sultanpur plants, Jaunpur,
  Loniapurwa, Bijnor, Barikala, Hathi Park (JJM blank) or any
  proposed plant. Known operators: Bharwara + Daulatganj 56 —
  Suez India (UPJN (Urban)); Daulatganj 39 — UPJN (Rural);
  Vrindavan 37.5 — Awas Vikas; CG City — LDA; GH Canal 120 —
  UPJN (Urban).
- **No per-plant budget, contractor, award date or overrun
  figures** for 13 of 21 plants — see `stp_budgets_NOTES.md`
  (8 of 21 disclosed, of which 5 carry a money figure; the
  other 3 share a project sanction recorded on a sibling row).
- **Technology is blank for 8 plants** (GH Canal 120, Hathi
  Park 1.5, CG City 19, Jaunpur 30, Sultanpur 2, Bijnor 100,
  and all proposed plants except Madho Tanda) — not stated in
  any source read.
- **NGT OA 298/2022 filings were not retrieved for this
  build.** The Lucknow compliance picture here rests on the
  JJM Nov 2026 actuals and the NGT OA 403/2024 reply
  (Sep 2025). OA 298/2022 may contain a CPCB/UPPCB joint
  inspection of Gomti STPs that would sharpen or revise the
  NGT flags — that is the single most valuable follow-up
  source.
- **No STP at all** in Sitapur, Hardoi, Barabanki, Lakhimpur
  Kheri, Shahjahanpur (city), Jagdishpur, Kerakat — see
  "Plants checked and EXCLUDED".
- **Utilisation above capacity (as published, not capped):**
  Jaunpur 30 MLD utilised 30.32/30 — the JJM portal reports
  this plant treating more than its design capacity.
  Recorded as published.
