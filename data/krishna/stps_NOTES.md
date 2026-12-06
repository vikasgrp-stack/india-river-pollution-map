# Krishna STPs — notes

## What this file is

73 rows in the Krishna main-stem basin, across Maharashtra (19 rows,
165.30 MLD), Karnataka (3 rows, 14.32 MLD), Telangana (17 rows, 66.00 MLD)
and Andhra Pradesh (34 rows, 386.15 MLD). Total designed capacity
**631.77 MLD**; operational capacity **220.95 MLD** (28 plants);
under construction **236.90 MLD** (18 rows); proposed **141.62 MLD**
(23 rows); not in operation **32.30 MLD** (4 rows, dominated by the
27 MLD Sangli Dhulgaon plant). Utilised **196.38 MLD**
(88.9% of the 220.95 MLD of operational capacity — all 28 operational
plants have a utilisation figure).

Town totals (this dataset, plant-level sums):

| Town | Rows | Capacity (MLD) | Utilised (MLD) |
|---|---:|---:|---:|
| Vijayawada | 9 | 153.30 | 130.00 |
| Guntur | 6 | 124.50 | — |
| Sangli | 2 | 50.50 | 16.00 |
| Kurnool | 6 | 50.00 | 2.40 |
| Miraj | 2 | 31.50 | 9.00 |
| Satara | 1 | 17.50 | — |
| Islampur | 1 | 17.50 | — |
| Narasaraopet | 1 | 15.55 | 9.50 |
| Karad | 1 | 12.50 | 9.50 |
| Piduguralla | 2 | 11.10 | — |
| Vinukonda | 2 | 11.20 | — |
| Nandyal | 1 | 10.00 | — |
| Malkapur | 2 | 8.00 | 6.00 |
| Gadwal | 1 | 8.00 | — |
| Wanaparthy | 1 | 8.00 | — |
| Jadcherla | 1 | 7.30 | — |
| Lingasugur | 1 | 6.82 | — |
| Ashta | 1 | 6.70 | — |
| Srisailam | 1 | 6.00 | 4.70 |
| Wai | 1 | 6.00 | — |
| Narayanpet | 1 | 5.00 | — |
| Deodurga | 1 | 5.00 | — |
| Mahabaleshwar | 2 | 5.00 | 2.50 |
| Achampet | 1 | 4.00 | — |
| Kalwakurthy | 1 | 4.00 | — |
| Kurundwad | 1 | 4.00 | — |
| Makthal | 1 | 3.60 | — |
| Kosgi | 1 | 3.30 | — |
| Ieeja | 1 | 3.30 | — |
| Kothakota | 1 | 3.20 | — |
| Panchgani | 4 | 3.10 | 1.78 |
| Kollapur | 1 | 3.00 | — |
| Pebbair | 1 | 3.00 | — |
| Rahimatpur | 1 | 3.00 | — |
| Atmakur | 1 | 2.90 | — |
| Kondapalli | 2 | 2.80 | 2.40 |
| Hutti | 1 | 2.50 | 1.40 |
| Waddepalle | 1 | 2.00 | — |
| Amarchinta | 1 | 2.00 | — |
| Bhoothpur | 1 | 1.70 | — |
| Alampur | 1 | 1.70 | — |
| Macherla | 1 | 0.50 | — |
| Mangalagiri | 1 | 0.80 | 0.80 |
| Tadepalli | 2 | 0.40 | 0.40 |
| **Total** | **73** | **631.77** | **196.38** |

Vijayawada dominates the file (153.30 MLD, 24% of basin capacity) and is
the only town with a fully built system; Guntur (124.50 MLD) is the mirror
image — the second-largest capacity in the file, **all of it under
construction or not in operation, with no operational STP at all**. Telangana
has no operational STP anywhere on the Krishna in this file: all 17 of its
rows are SBM 2.0 proposals. Karnataka's whole contribution is one
2.5 MLD industrial-township plant plus two proposals.

## Sources

- CPCB National Inventory of Sewage Treatment Plants, March 2021
  (Maharashtra, Karnataka, Telangana and Andhra Pradesh annexures) —
  capacity, utilisation, technology, commissioning year, single compliance
  flag. File: `raw/cpcb_inventory_2021.pdf` (+ `.txt`). **Primary for
  technology and commissioning dates; superseded on status/utilisation/
  compliance by the fresher MPRs wherever they disagree.**
- Maharashtra MPR, Aug 2025 (NMCG, NGT OA 673/2018) — Annexure-II (171
  existing STPs: capacity/utilised/Comply/Non-Comply), under-construction
  and proposed tables, river-wise gap tables. **Primary for all
  Maharashtra rows.** File: `raw/mh_mpr_aug2025.pdf` (+ `.txt`).
- Karnataka MPR, Jul 2025 (NMCG, NGT OA 673/2018) — Krishna section
  (Yadurwadi to Tintinibridge, Priority IV): Hutti 2x1.25 MLD, Lingasugur
  6.82 MLD proposed, Deodurga 5 MLD proposed. File:
  `raw/ka_mpr_jul2025.pdf` (+ `.txt`).
- Telangana MPR, Jun 2025–Feb 2026 (NMCG, NGT OA 673/2018) — Annex-III
  SBM 2.0 proposed STPs (115 STPs / 455 MLD in 101 ULBs). **Primary for
  all Telangana rows.** File: `raw/telangana_mpr_feb2026.pdf` (+ `.txt`).
  Annex-I (existing STPs) and Annex-II (under-construction STPs) contain
  **no Krishna-corridor plant at all** — verified by text search.
- Andhra Pradesh MPR, Jan 2025 (NMCG, NGT OA 673/2018) — existing-STP
  annexure, under-construction table, APTIDCO housing-colony STPs, and the
  small-ULB cluster programme. **Primary for all Andhra Pradesh rows
  except Srisailam.** File: `raw/ap_mpr_jan2025.pdf` (+ `.txt`).
- NGT OA 13/2021 (Kurnool), Kurnool Municipal Corporation compliance
  filing — the three 0.8 MLD Kurnool STPs (Tungabhadra/Hundri banks), the
  2 + 10 MLD SBR plants under construction, and the Rs 131.84 crore AMRUT
  2.0 Kurnool sanction. File: `raw/ngt_oa13_2021_kurnool.pdf` (+ `.txt`).
- AMRUT approved-projects list (amrut.mohua.gov.in), verified live
  2026-11-27 — the Rs 14.89 crore Jakkampudi APTIDCO project (the file's
  only disclosed budget) and the Vijayawada/Sangli scheme totals in
  `stp_budgets_NOTES.md`.
- The New Indian Express (2021), "Vijayawada: Eight sewage treatment
  plants to be renovated to reduce pollution" — Vijayawada plant
  technologies and commissioning years, corroborating CPCB 2021.
- cKrishna / NIT Warangal, Krishna River at a Glance, Mar 2025 (submitted
  to NRCD 2024) — basin geography only, used to settle drainage-path
  calls. File: `raw/krishna_rag_2024.pdf` (+ `.txt`).
- Guntur District Survey Report 2018 (APSAC) — drainage: the Krishna's
  Guntur-district tributaries are the Gundlavagu, Dindi vagu, Naguleru,
  Gadidelavagu and Edduvagu; the Naguleru rises in the Vinukonda range,
  passes Karempudi and flows north across the Macherla range to the
  Krishna. This is the evidence for including the Palnadu towns
  (Narasaraopet, Vinukonda, Piduguralla, Macherla).

## How compliance was graded — read this before using the flags

Standards: NGT 2019 norms (BOD 10, COD 50, TSS 20, TN 10, TP 1, faecal
coliform 230 MPN/100 ml) vs MoEFCC notification 13.10.2017 (BOD 30,
TSS <100, faecal coliform <1,000; no COD/TP/TN limit). **No per-parameter
lab values exist for any Krishna plant in the sources used.** Every grade
below comes from a single published flag, so:

- **"Comply / Complied / Complying" → moefcc_compliant True, ngt blank.**
  A full "complying" verdict means the plant meets the applicable (MoEFCC)
  standards; it cannot prove NGT compliance, which adds TP/TN/TSS-20
  limits the flag never mentions. 23 plants.
- **"Non-Comply / Non-Complying" → moefcc_compliant False, ngt blank.**
  2 plants (Karad 12.5, Sangli Miraj 9).
- **"Partially Comply / Partially Complied" → both flags blank.** CPCB
  2021 glosses this as "the outlet of the STPs meet the standards except
  BOD" without saying which BOD standard is exceeded (10 or 30), so the
  plant cannot be placed on either scale. 4 plants (Hutti 2.5, Tadepalli
  0.2 + 0.2, plus the CPCB-2021 vintage of every Vijayawada plant — see
  "The Vijayawada flip" below).
- **All other rows → both flags blank** (under construction / proposed /
  not in operation, or no flag published).

Result: NGT meet 0 / fail 0 / not assessed 73; MoEFCC meet 23 / fail 2 /
not assessed 48. **Zero plants are shown as meeting NGT norms** — that is
a data artefact (no NGT grading was possible from any source), not a
finding that no Krishna plant meets NGT norms. The same artefact flag
applies to the 23 MoEFCC "True" grades: they rest on a single self-reported
state-return flag, not on published lab values, and the flags have flipped
between vintages (see below). Treat them as "reported compliant", not
lab-verified — the Chambal file's 36 MP plants carry the identical caveat.

### The Vijayawada flip — the file's sharpest vintage conflict

CPCB 2021 grades **all seven** Vijayawada plants "Partially comply. The
outlet of the STPs meet the standards except BOD" (Ajith Singh Nagar 40:
utilised 39.52; RL Nagar-1 20: 19.74; Jakkampudi 20: 13.5; the rest
9.7–9.8 of 10). The AP MPR of Jan 2025 grades the same seven plants
**"Complied" with utilised exactly equal to capacity for every plant**
(40/40, 20/20, 20/20, 10/10, 10/10, 10/10, 20/20 = 130/130). This file
follows the freshest MPR (Complied, utilised = capacity), but both facts
are preserved in each plant's `source` field and both are suspect in the
same direction: a state return claiming 100% utilisation at all seven
plants simultaneously, four years after the same plants were all
BOD-failing, with no explanation of what changed, is a reported figure,
not a measurement. The Jakkampudi jump (13.5 → 20.0 MLD utilised) is the
largest single-plant swing in the file. A coordinator with access to
APPCB sampling data should re-grade Vijayawada per-parameter.

### Other compliance flips (all recorded, none silently resolved)

- **Karad 12.5 MLD:** CPCB 2021 Comply → MH MPR Aug 2025 Non-Comply.
  Freshest used (False). Utilisation agrees across vintages (9.5).
- **Sangli Hanumannagar 23.5 MLD:** CPCB 2021 Partially Comply (utilised
  13) → MH MPR Aug 2025 Comply (utilised 16.0). Freshest used (True).
- **Narasaraopet 15.55 MLD:** CPCB 2021 Partially complied (utilised 8.5)
  → AP MPR Jan 2025 Complied (utilised 9.5). Freshest used (True).
- **Sangli Dhulgaon 27 MLD:** CPCB 2021 Operational, Non-Comply →
  MH MPR Aug 2025 Non-Operational. Status follows the freshest source;
  compliance is left blank because the plant is not operating.

### Other vintage conflicts (all recorded, none silently resolved)

- **Vijayawada subtotal:** the AP MPR's printed subtotal of 130.00 MLD
  covers exactly the seven Vijayawada plants (40+20+20+10+10+10+20);
  the Rajamahendravaram Hukumpeta 30 MLD row printed immediately above
  them belongs to Rajamahendravaram (Godavari basin) and is NOT in this
  file. The pdftotext layout makes the town labels ambiguous; the
  130.00 subtotal, the TNIE article (Ajith Singh Nagar is in Vijayawada)
  and the AMRUT list (Ajith Singh Nagar 20+40 MLD, Vijayawada) settle it.
- **Kurnool Jammichettu 0.8 MLD commissioning:** AP MPR says 03/2019,
  CPCB 2021 says Mar-20. Both kept in the source field.
- **Ramalingeswar Nagar-2 10 MLD commissioning:** CPCB 2021 says Oct
  2006; the TNIE article says the extended-aeration plant was constructed
  in 2005. Both kept.
- **Kurnool 2 + 10 MLD completion:** the NGT filing promised March 2024
  (2 MLD) and August 2024 (10 MLD); the AP MPR of Jan 2025 still lists
  them at 99% and 39% with March/July 2025 timelines. Both timelines
  slipped; the freshest status is used.
- **Panchgani utilisation:** MH MPR Aug 2025 reports 0.5 / 0.28 / 1.0
  MLD for the 0.65 / 0.35 / 1.5 MLD plants; CPCB 2021 reported 0.65 /
  0.35 / 1.5. Freshest used in all three cases.
- **Malkapur utilisation:** MH MPR Aug 2025 reports 4.0 / 2.0 MLD for
  the 5 / 3 MLD plants; CPCB 2021 reported 5 / 3. Freshest used.
- **Sangli Dhulgaon 27 MLD:** the MH MPR lists it Non-Operational while
  its own utilised column repeats 27.0 MLD. The 27.0 is treated as a stale
  carried-forward figure and utilisation is left blank.
- **Wai 6 MLD status:** the MH MPR's under-construction table says work
  started (work order to Miral Infra, completion 2026); its proposed
  table says Proposed, Mar 2027. Coded under construction on the
  work-started evidence; the conflict is in the source field.
- **Hutti 2.5 MLD utilisation:** CPCB 2021 reports 0; the KA MPR Jul
  2025 reports 1.4 MLD utilised. Freshest used.

## The fold-in question: what counts as the Krishna, and where the boundary falls

**Decision: main stem + Koyna/Venna corridor + small direct tributaries
(Dindi, Kunderu, Naguleru, Halia-adjacent) are IN; the Bhima,
Tungabhadra (upstream of the confluence towns), Panchganga, Ghataprabha
and Malprobha systems are OUT.** The Bhima and Tungabhadra are
major river systems in their own right (Pune alone has ~1,000 MLD of STP
capacity; the Tungabhadra basin holds Hospet, Ballari, Davangere and
Koppal) — including them would triple this file and swamp the main-stem
account, exactly the Chambal file's reason for excluding the Banas while
folding in the Kshipra/Khan. They deserve standalone datasets if ever
built. The asymmetry is a judgement call and a coordinator revisiting
this should re-examine it. What is IN, with the reasoning:

- **Main stem, all four states** — Mahabaleshwar to Vijayawada.
- **Koyna (Karad) and Venna (Satara, Mahabaleshwar, Panchgani, Wai,
  Rahimatpur)** — the confluence towns on the upper main stem; the parent
  brief names Karad, and the MH MPR's own Krishna river-wise table lists
  Wai, Islampur, Ashta, Panchgani and Kurundwad under the Krishna stretch.
- **Dindi (Telangana SBM ULBs: Jadcherla, Achampet, Kalwakurthy, Kosgi,
  Makthal, Narayanpet, Kothakota, Pebbair, Wanaparthy)** — first-order
  Krishna tributary towns in the Jogulamba Gadwal / Wanaparthy /
  Nagarkurnool / Narayanpet districts; all 17 Telangana rows are SBM 2.0
  proposals from the same MPR table.
- **Kunderu (Nandyal)** — joins the Krishna at Sangameshwaram, upstream
  of Srisailam.
- **Naguleru (Narasaraopet, Vinukonda, Piduguralla, Macherla)** — Guntur
  District Survey Report 2018: the Naguleru rises in the Vinukonda range,
  passes Karempudi and flows north across the Macherla range to the
  Krishna.
- **Confluence towns: Kurundwad** (Panchganga–Krishna confluence),
  **Kurnool** (Tungabhadra–Krishna confluence — its three 0.8 MLD STPs
  sit on the Tungabhadra bank and one on the Hundri, but the town is
  where the rivers meet and the load enters the Krishna within
  kilometres; the parent brief names Kurnool), **Alampur** (on the
  Tungabhadra–Krishna confluence), **Waddepalle** (Musi–Krishna
  confluence; see "Overlap" below).

Ordering caveat: IDs run upstream → downstream **within each state
block** (Maharashtra → Karnataka → Telangana → Andhra Pradesh). Two
cross-state inversions follow from that: Waddepalle (Musi confluence,
downstream of Nagarjuna Sagar) is STP-KRI-030, before the Andhra
block's Srisailam (STP-KRI-040) and Kurnool (STP-KRI-041–046), which sit
upstream of it; and Nandyal's Kunderu joins the Krishna upstream of
Srisailam. The state-block order is a filing convenience, not a claim
about the river's course.

## Overlap with the Musi file (data/musi/stps.csv, read-only)

**Zero overlaps.** The Musi file was checked town by town — no
Krishna-basin plant sits in it, and no town in this file appears there.
The near-misses, all resolved in favour of the Musi file:

- **Waddepalle (STP-KRI-030, 2.0 MLD proposed, SBM 2.0)** sits at the
  Musi–Krishna confluence (Wadapally/Wazirabad). It does **not** appear
  in the Musi file (verified by text search for Waddepalle/Wadapally/
  Wazirabad), so it is filed here as a Krishna main-stem plant. If a
  future Musi audit adds a Wadapally plant, the two files must be
  reconciled — the confluence town is the one place a double-count could
  arise.
- **Suryapet, Nalgonda, Miryalaguda, Devarakonda, Haliya, Bhongir,
  Choutuppal and the 84 Hyderabad plants** are in the Musi file and are
  NOT duplicated here, even though Suryapet is named in the parent brief:
  Suryapet drains to the Musi, and its plants are STP-MUS rows. The
  Musi file was not edited.
- **Hyderabad-area plants:** none is included here. No Hyderabad plant
  in the sources used discharges to the Krishna main stem rather than to
  the Musi or its urban lake/nala catchment.

## Grouped rows (3 rows, 9 physical plants)

Where only an aggregate capacity is published for a set of plants, the
file carries one row naming the count, rather than inventing per-plant
capacities:

| Row | Plants | Aggregate |
|---|---|---|
| STP-KRI-028 | Bhoothpur (2 STPs), proposed, SBM 2.0 | 1.7 MLD |
| STP-KRI-046 | Kurnool (3 STPs), proposed, AMRUT 2.0 | 35.6 MLD |
| STP-KRI-072 | Vijayawada Jakkampudi APTIDCO I–IV (4 STPs), not in operation | 3.3 MLD |

The Jakkampudi row is the exception to the aggregate-only rule: the four
units' individual capacities (0.90 + 0.60 + 0.90 + 0.90) ARE published and
are summed here; the row is grouped because the four are one project
(one AMRUT sanction, Rs 14.89 crore — the file's only disclosed budget).
Physical plant count is therefore 79 (73 rows − 3 grouped rows + 9
plants). Headline capacity (631.77 MLD) counts each grouped aggregate
once, so nothing is double-counted. (Coordinator's correction at assembly, 27 Nov 2026: the draft NOTES said 8 plants / 78 total, but the three grouped rows cover 2 + 3 + 4 = 9 plants.)

## Per-plant trace (capacity / utilisation / compliance / technology)

| Id | Plant | Capacity source | Utilisation source | Compliance source | Technology source |
|---|---|---|---|---|---|
| STP-KRI-001 | Mahabaleshwar 4 | MH MPR Aug 2025; CPCB 2021 | CPCB 2021 (2.0) | MH MPR (Comply) | CPCB 2021 (MMBR) |
| STP-KRI-002 | Mahabaleshwar 1 | MH MPR Aug 2025; CPCB 2021 | MH MPR (0.5) | MH MPR (Comply) | CPCB 2021 (SBR) |
| STP-KRI-003 | Panchgani 0.65 | MH MPR Aug 2025; CPCB 2021 | MH MPR (0.5) | MH MPR (Comply) | CPCB 2021 (MBR) |
| STP-KRI-004 | Panchgani 0.35 | MH MPR Aug 2025; CPCB 2021 | MH MPR (0.28) | MH MPR (Comply) | CPCB 2021 (MBR) |
| STP-KRI-005 | Panchgani 1.5 | MH MPR Aug 2025; CPCB 2021 | MH MPR (1.0) | MH MPR (Comply) | CPCB 2021 (MBR) |
| STP-KRI-006 | Panchgani 0.6 | MH MPR UC table | — (UC) | — (UC) | not published |
| STP-KRI-007 | Wai 6 | MH MPR UC table | — (UC) | — (UC) | not published |
| STP-KRI-008 | Satara 17.5 | MH MPR proposed table | — (proposed) | — (proposed) | not published |
| STP-KRI-009 | Rahimatpur 3 | MH MPR UC table | — (UC) | — (UC) | not published |
| STP-KRI-010 | Karad 12.5 | MH MPR Aug 2025; CPCB 2021 | MH MPR/CPCB (9.5) | MH MPR (Non-Comply) | CPCB 2021 (MMBR) |
| STP-KRI-011 | Malkapur 5 | MH MPR Aug 2025; CPCB 2021 | MH MPR (4.0) | MH MPR (Comply) | CPCB 2021 (MBR) |
| STP-KRI-012 | Malkapur 3 | MH MPR Aug 2025; CPCB 2021 | MH MPR (2.0) | MH MPR (Comply) | CPCB 2021 (MBR) |
| STP-KRI-013 | Islampur 17.5 | MH MPR UC table | — (UC) | — (UC) | not published |
| STP-KRI-014 | Ashta 6.7 | MH MPR proposed table | — (proposed) | — (proposed) | not published |
| STP-KRI-015 | Sangli Dhulgaon 27 | MH MPR Aug 2025; CPCB 2021 | — (not in operation) | — (not in operation) | CPCB 2021 (Oxidation pond) |
| STP-KRI-016 | Sangli Miraj 9 | MH MPR Aug 2025; CPCB 2021 | MH MPR (9.0) | MH MPR (Non-Comply) | CPCB 2021 (Oxidation pond) |
| STP-KRI-017 | Sangli Hanumannagar 23.5 | MH MPR Aug 2025; CPCB 2021 | MH MPR (16.0) | MH MPR (Comply) | CPCB 2021 (SBR) |
| STP-KRI-018 | Sangli Miraj SMKC 22.5 | MH MPR UC table; CPCB 2021 | — (UC) | — (UC) | CPCB 2021 (SBR) |
| STP-KRI-019 | Kurundwad 4 | MH MPR proposed table | — (proposed) | — (proposed) | not published |
| STP-KRI-020 | Hutti 2.5 | KA MPR Jul 2025; CPCB 2021 | KA MPR (1.4) | KA MPR (Partially Complied) | CPCB 2021 (Extended Aeration) |
| STP-KRI-021 | Lingasugur 6.82 | KA MPR Jul 2025 | — (proposed) | — (proposed) | not published |
| STP-KRI-022 | Deodurga 5 | KA MPR Jul 2025 | — (proposed) | — (proposed) | not published |
| STP-KRI-023–039 | Telangana SBM 17 | TG MPR Annex-III (bbox TOTAL column) | — (proposed) | — (proposed) | not published |
| STP-KRI-040 | Srisailam 6 | CPCB 2021 | CPCB 2021 (4.7) | CPCB 2021 (Complied) | CPCB 2021 (Soil bio-technology) |
| STP-KRI-041–043 | Kurnool 0.8 x3 | AP MPR Jan 2025; CPCB 2021 | AP MPR (0.8 each) | AP MPR (Complied) | CPCB 2021 (Soil bio-technology) |
| STP-KRI-044 | Kurnool 2 | AP MPR UC table; NGT OA 13/2021 | — (UC) | — (UC) | NGT filing (SBR) |
| STP-KRI-045 | Kurnool 10 | AP MPR UC table; NGT OA 13/2021 | — (UC) | — (UC) | NGT filing (SBR) |
| STP-KRI-046 | Kurnool 35.6 (3 STPs) | AP MPR UC table | — (proposed) | — (proposed) | not published |
| STP-KRI-047 | Nandyal 10 | AP MPR UC table | — (UC) | — (UC) | not published |
| STP-KRI-048 | Macherla 0.5 | AP MPR APTIDCO table | — (not in operation) | — (not in operation) | not published |
| STP-KRI-049–050 | Piduguralla 5.9 / 5.2 | AP MPR cluster programme | — (UC) | — (UC) | not published |
| STP-KRI-051–052 | Vinukonda 5.7 / 5.5 | AP MPR cluster programme | — (UC) | — (UC) | not published |
| STP-KRI-053 | Narasaraopet 15.55 | AP MPR Jan 2025; CPCB 2021 | AP MPR (9.5) | AP MPR (Complied) | CPCB 2021 (ASP) |
| STP-KRI-054 | Guntur Vengalayapalem 1.5 | AP MPR APTIDCO table | — (not in operation) | — (not in operation) | not published |
| STP-KRI-055–059 | Guntur 10/20/42/28/23 | AP MPR UC table; CPCB 2021 (first four) | — (UC) | — (UC) | not published |
| STP-KRI-060 | Mangalagiri 0.8 | AP MPR APTIDCO table | AP MPR (0.8) | AP MPR (completed & O&M) | not published |
| STP-KRI-061–062 | Tadepalli 0.2 x2 | AP MPR Jan 2025; CPCB 2021 | AP MPR (0.2 each) | AP MPR (Partially complied) | CPCB 2021 (SBR) |
| STP-KRI-063–064 | Kondapalli 0.8 / 2.0 | AP MPR Jan 2025 | AP MPR (0.8 / 1.6) | AP MPR (Complied) | not published |
| STP-KRI-065–071 | Vijayawada 40/20/20/10/10/10/20 | AP MPR Jan 2025; CPCB 2021 | AP MPR (= capacity) | AP MPR (Complied) | CPCB 2021 + TNIE 2021 |
| STP-KRI-072 | Vijayawada Jakkampudi APTIDCO 3.3 | AP MPR APTIDCO table | — (not in operation) | — (not in operation) | not published |
| STP-KRI-073 | Vijayawada 20 | AP MPR UC table; CPCB 2021 | — (UC) | — (UC) | not published |

Notes on the trace:

- **Srisailam 6 MLD (STP-KRI-040)** is the only row whose primary source
  is CPCB 2021 alone: the AP MPR Jan 2025 existing-STP list does not
  include it. It is a temple-town plant (Sri Bramaramba Mallikarjuna
  Devastanam), and its absence from the 2025 MPR is unexplained — it may
  have been decommissioned, reclassified, or simply omitted. It is kept
  on the 2021 evidence with `as_of` 2021-03 and the gap flagged here.
- **Operator names:** none is published for any of the 73 plants in the
  sources used. (The CSV schema has no operator column; this is recorded
  here only.)
- **Vijayawada's eight-plant picture:** the TNIE article (2021) counts
  eight Vijayawada STPs; this file has seven operational + one grouped
  APTIDCO row + one UC plant = nine rows, because the APTIDCO units and
  the JNNURM plant post-date or sit outside the article's count.
- **Guntur's five UC plants** carry no site names in the AP MPR (only
  capacities); CPCB 2021 names four of the sites (Gorantla 10,
  Reddypalem 20, Etukuru Road 28, and the 42 MLD plant). The 23 MLD
  (0%) plant is an AP MPR-only addition with no site name.
- **Hutti 2.5 MLD** is a Common Sewage Treatment Plant of the Hutti Gold
  Mines township (industrial + domestic sewage), not a municipal STP.
  It is included because the Karnataka MPR's own Krishna section lists it
  as the stretch's only existing STP.

## Plants checked and EXCLUDED (with reasons)

- **Bhima system (Maharashtra/Karnataka)** — Pune (~1,000 MLD across
  many plants, incl. 11 new STPs), Pimpri-Chinchwad, Solapur (75 + 12.5 +
  15 MLD), Pandharpur (15.5 + 2.5 MLD), Barshi (18.5 MLD), Kalaburagi
  (40 + 25 MLD), Yadgir, Gangapur — excluded as a standalone-scale
  system; see "fold-in question".
- **Tungabhadra system upstream of the confluence** — Hospet, Hampi,
  Gangavathi (9 MLD, Non-Operational, CPCB 2021), Koppal (9 MLD UC),
  Davangere, Harihar, Ranebennur (15 MLD), Haveri, Gadag (10.8 MLD),
  Adoni (5 MLD UC, AP MPR), Yemmiganur (19.8 MLD operational, AP MPR),
  Mantralayam — excluded; only the confluence towns Kurnool and Alampur
  are in. Kurnool's own plants discharge to the Tungabhadra/Hundri and
  are included on the confluence-town basis stated above.
- **Panchganga system** — Kolhapur (76 + 17 + 4 MLD operational, 6 + 4
  MLD proposed), Ichalkaranji (20 MLD operational, 18 + 13 MLD UC),
  Shirol (6 MLD proposed), Hupari (5.9 MLD), Hatkanangale (2.5 MLD) —
  excluded as a first-order tributary system with its own identity;
  only the confluence town Kurundwad (4 MLD proposed) is in.
- **Ghataprabha / Malprobha** — Bagalkot district towns (Badami, Mudhol,
  Ilkal 8 MLD), Belagavi, Gokak — excluded.
- **Musi system** — all 108 Musi-file plants (Hyderabad metro, Suryapet,
  Nalgonda, Miryalaguda, Devarakonda, Haliya, Bhongir, Choutuppal...) —
  separate dataset; zero overlap, see above.
- **Raichur 20 MLD (CPCB 2021 row 19: Eklaspur, facultative aerated
  lagoons, Operating, utilised 10)** — excluded: Raichur city sits in the
  Doab between the Krishna and the Tungabhadra, its sewage goes to the
  Manchalapur tank system, and the discharge path to either river is
  unverified; the Karnataka MPR's own Krishna section does not claim
  Raichur. Recorded here so a coordinator can re-examine it with a
  drainage map.
- **Krishna delta / coastal towns (drains reach the sea, not the main
  stem)** — Machilipatnam (5 MLD UC + APTIDCO units), Tenali (10 MLD,
  operational per an APPCB consent to operate of 02-04-2025; treated
  effluent goes to the Repalle drain), Gudivada (5 MLD UC), Repalle
  (0.6 MLD APTIDCO), Bapatla, Ponnur, Ongole (15 MLD), Chirala — excluded.
- **Other AP towns with no verified Krishna drainage path** —
  Chilakaluripet (5 MLD UC), Gurazala (cluster STP, ~10% complete),
  Sattenapalli (no STP in any source read), Dachepalli, Nandikotkur,
  Allagadda (5 MLD UC, AIIB) — excluded pending drainage-path
  verification; their capacities are NOT in any headline here.
- **Vita 8.5 MLD UC (MH MPR UC table #38, Yerala river)** — excluded:
  not on the main stem and not listed in the MPR's Krishna river-wise
  table.
- **Mahbubnagar and Nagarkurnool towns (Telangana)** — no STP for either
  town in any source read (not in the TG MPR Annex-I/II/III, not in CPCB
  2021). Nagarkurnool appears in the TG MPR only as a district name and
  in the SBM retender list; no per-plant capacity is published. No row
  can be built; recorded here.
- **Nagarjuna Sagar township and Wadapally's Telangana side beyond
  Waddepalle** — no STP in any source read. The Srisailam and Nagarjuna
  Sagar dams are the river's largest structures and neither dam township
  has a published STP.
- **Amaravati capital city** — the 2016 compliance report promises five
  STPs (877 MLD by 2050) and no harmful discharge to the Krishna, but no
  built STP with a published capacity exists in the sources read. The
  Mangalagiri–Tadepalli 33.12 MLD sanction (see budgets notes) is the
  nearest real figure. No row.
- **Kondapalli 0.2 MLD (CPCB 2021?)** — no such row; the two Kondapalli
  rows in this file are the AP MPR's 0.8 and 2.0 MLD Security Colony
  plants. (No exclusion; recorded to pre-empt a misread.)
- **Jurala / Alampur's other plants** — none in any source read.

## Coordinates

All 73 points were **town centroids** (`coord_accuracy: "town-centroid"`),
geocoded via Nominatim 27 Nov 2026 (`work/geocode_krishna.py`,
`work/geocode_results.json`). No plant-site coordinates are published for
any Krishna STP. Plants in the same town share a centroid; the site's
marker-spread logic separates them on the map. Exceptions and corrections
(all in `work/build_stps_krishna.py`, OVERRIDES):

- **Satara** — the first Nominatim hit was a district centroid ~30 km
  east of the city; corrected to the city (17.6883210, 74.0041726).
- **Sangli** — the first hit was ~35 km north of the city; corrected to
  the city (16.8502534, 74.5948885).
- **Ieeja** — the town's official name is Aija; plotted at the Aija town
  centroid (16.0154973, 77.6665729), not the bus-stand sub-centre the
  first query returned.
- **Deodurga** — no town-level Nominatim entry; plotted at the Devadurga
  taluk centroid (16.4175742, 76.9320221), and the display name says so
  (Chambal/Badnagar precedent).
- **Tadepalli** — the first hit was a primary health centre; plotted at
  the Mangalagiri–Tadepalli municipal-area centroid (16.4457580,
  80.6000172).
- **Islampur** — Nominatim returns the town under its renamed official
  name, Uran Ishwarpur; the display name says so and the plant is filed
  under the name the MPRs use (Islampur).
- **Achampet** — the TG MPR spells it "Atchampet" in the SBM table and
  "Achampet"/"Atchampet" elsewhere; filed as Achampet.
- **Malkapur** — the Karad Malkapur (Satara district); other Malkapurs
  exist and were not used.

### Satellite verification — 5 Dec 2026

Satellite pass (Esri World Imagery + place-pin search, method in
`data/SATELLITE_PASS_PROTOCOL.md`). **2 of 73 verified — 60.00 of 220.95
MLD operational capacity (27.2%) — one campus, MEDIUM confidence.**
Krishna's plants are mostly compact MMBR/MBR/SBR units in dense urban
areas or small towns, unlike Sabarmati's large open campuses — hence the
low yield.

**Verified campus (1):**

- **Ajith Singh Nagar campus, Vijayawada — (16.5357, 80.6464), MEDIUM**:
  `STP-KRI-065` Ajith Singh Nagar-1, 40 MLD UASB, and `STP-KRI-066`
  Ajith Singh Nagar-2, 20 MLD UASB. Two large dark round clarifiers,
  three gridded rectangular UASB reactor blocks, dark rectangular basin
  and gas-holder dome, just north of the northern bypass; layout matches
  the UN-Habitat Vijayawada city-profile drone photo of the 40 MLD
  plant (Image 4.17, p.64). Lead was the Google Maps place pin "Sewage
  Treatment Plant, Vambay Colony, Vijayawada" (16.537291, 80.648326),
  ~260 m north-east of the campus. The two co-located units are not
  separately attributable, so they share one campus point.

**Not verified — 71 rows:**

- **≤1 MLD packaged units (10):** 002, 003, 004 Mahabaleshwar/Panchgani
  (1 / 0.65 / 0.35); 041, 042, 043 Kurnool (0.8 each); 060 Mangalagiri
  (0.8); 061, 062 Tadepalli (0.2 each); 063 Kondapalli (0.8). No distinct
  footprint identifiable on satellite.
- **Proposed — nothing built (23):** 008 Satara 17.5; 014 Ashta 6.7; 019
  Kurundwad 4; 021 Lingasugur 6.82; 022 Deodurga 5; 023 Alampur 1.7; 024
  Gadwal 8; 025 Ieeja 3.3; 026 Atmakur 2.9; 027 Amarchinta 2; 028
  Bhoothpur 1.7; 029 Kollapur 3; 030 Waddepalle 2; 031 Jadcherla 7.3; 032
  Achampet 4; 033 Kalwakurthy 4; 034 Kosgi 3.3; 035 Makthal 3.6; 036
  Narayanpet 5; 037 Kothakota 3.2; 038 Pebbair 3; 039 Wanaparthy 8; 046
  Kurnool (3 STPs) 35.6.
- **Under construction — no construction footprint found (18):** 006
  Panchgani 0.6 (ground levelling), 007 Wai 6 (ground levelling), 009
  Rahimatpur 3 (ground levelling, no frame spent), 013 Islampur 17.5
  (DPR stage), 018 Miraj SMKC Bedag Road 22.5 (civil completed, trial
  stage), 044 Kurnool 2 (99%, Hundri River) and 045 Kurnool 10 (39%),
  047 Nandyal 10 (71%), 049/050 Piduguralla 5.9/5.2 (42%),
  051/052 Vinukonda 5.7/5.5 (59%/41%), 055 Guntur 10 (70%, Gorantla),
  056 Guntur 20 (60%, Reddypalem), 057 Guntur 42 (60%, no locality
  published), 058 Guntur 28 (51%, Etukuru Road — outside the searched
  frames), 059 Guntur 23 (0% — no footprint expected), 073 Vijayawada
  20 (95%, CPCB/AMRUT place it at Jakkampudi).
- **Operational — no footprint found (14):** 001 Mahabaleshwar 4
  (MMBR); 005 Panchgani 1.5 (MBR); 010 Karad 12.5 (MMBR); 011/012
  Malkapur 5/3 (MBR); 016 Miraj 9 (1970 oxidation pond); 017 Sangli
  Hanumannagar 23.5 (C-Tech SBR — IOSR aerial photo shows a compact
  white-walled 4-basin compound, not located in the searched frames);
  020 Hutti 2.5 (gold-mine township); 040 Srisailam 6 (soil
  bio-technology); 053 Narasaraopet 15.55 (A2O — college report says
  Bypass Road, no basin found along the searched bypass stretches);
  064 Kondapalli 2; 067/068 Ramalingeswara Nagar 20/10 (Putta Road,
  Eenadu Colony); 069/070 Autonagar 10/10; 071 Jakkampudi 20 (two 20
  MLD UASB plants, 2017).
- **Not in operation (4):** 015 Sangli Dhulgaon 27 (oxidation pond,
  1976); 048 Macherla 0.5; 054 Guntur Vengalayapalem 1.5; 072
  Vijayawada Jakkampudi APTIDCO I–IV 3.3 (four small housing-colony
  units).

**Flags from the pass:**

- **Kummaripalem pin is a drinking-water plant, NOT a sewage STP.**
  "Sewage Treatment Plant, Kummaripalem, VD Puram" (16.517519,
  80.601078) shows round green clarifiers on the Krishna bank just east
  of Prakasam Barrage — judged to be the Head Water Works (UN-Habitat
  Image 4.16). Not attributable to any row.
- **Dhulgaon coordinate is wrong.** MPCB MPR Aug 2023 Annexure-II
  publishes 16.9528618, 74.6870644 for a 9.2 MLD oxidation pond; a z17
  close frame there shows only village/farmland, no pond complex. (The
  file's 27 MLD "Sangli 100 Ft road" plant is a different record; neither
  was found.)
- **Kurnool Sankal Bagh pin unpursued.** "Sewerage Treatment Plant,
  Sankal Bagh Rd, Kurnool" (15.840248, 78.045056) lands on an empty dirt
  plot by the riverbank road (z17 close frame). The matching row (042)
  is 0.8 MLD, so per protocol it stays unverified; do not use the pin.
- **Vijayawada RL Nagar / Jakkampudi / Autonagar:** no place pins exist
  for any of them, and no footprints were found despite wide + centre
  frames of each locality. UN-Habitat Map 4.13 (p.63) shows the four STP
  sites but the embedded map is only 469×397 px — too low-resolution to
  georeference (scale-bar vs graticule calibrations contradict each
  other).
- **Guntur 42 MLD (057):** no locality published anywhere read; the
  largest un-locatable plant in the file.
- **Jakkampudi has two 20 MLD plants** (071 operational + 073 under
  construction) per VMC chief-engineer statements; neither was found on
  imagery around the village or the Budameru canal.

## Gaps — what is genuinely unpublished

- **No TN or TP value, and no per-plant effluent (BOD/COD/TSS/FC) value,
  for any plant anywhere.** The only compliance evidence is single
  "Comply / Non-Comply / Partially Comply" flags. No NGT grading is
  possible from any source used.
- **No operator names** for any of the 73 rows.
- **No per-plant budget, contractor, award date or overrun figures** for
  72 of 73 plants — see `stp_budgets_NOTES.md` (1 of 73 disclosed:
  the Rs 14.89 crore Jakkampudi APTIDCO project).
- **Technology is blank for 44 plants** — not stated in any source read
  (all 17 Telangana SBM proposals; the Panchgani 0.6 / Wai / Satara /
  Rahimatpur / Islampur / Ashta / Kurundwad / Lingasugur / Deodurga /
  Nandyal / Vijayawada-20 UC and proposed plants; both Piduguralla and
  both Vinukonda cluster plants; all 5 Guntur UC plants; the Kurnool
  35.6 grouped row; and the Macherla, Guntur Vengalayapalem, Mangalagiri,
  Kondapalli ×2 and Jakkampudi APTIDCO small plants).
- **Utilisation is unpublished for the 18 under-construction, 23
  proposed and 4 not-in-operation rows** by definition; all 28
  operational plants have one — but seven of those (all of Vijayawada's)
  report utilised exactly equal to capacity, which reads as a reported
  figure rather than a measurement (see "The Vijayawada flip").
- **Telangana has no operational Krishna STP at all** in the sources
  used: its entire Krishna account is 17 SBM 2.0 proposals (66.00 MLD)
  whose tenders drew no bidders three times (per the TG MPR). Whether
  any of them has since been awarded is unpublished.
- **Guntur has no operational STP at all** (124.50 MLD, all UC or
  not-in-operation). Its five OTSFA plants were all due March 2026;
  whether any has since been commissioned is unpublished in the sources
  used.
- **The Srisailam 6 MLD plant's post-2021 fate** is unpublished (absent
  from the AP MPR Jan 2025).
- **Mahbubnagar and Nagarkurnool towns, Nagarjuna Sagar township and
  Amaravati** have no published STP row (see exclusions).
- **No STP row for the FSTPs**: Wai (70 KLD MBBR) and Islampur (15 KLD
  sludge drying bed) have faecal-sludge treatment plants listed in the MH
  MPR's FSTP table; FSTPs are not STPs and are not rows here, but they
  are the only treatment infrastructure in those two towns today.
