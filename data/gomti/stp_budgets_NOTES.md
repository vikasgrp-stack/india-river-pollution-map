# Gomti STP budgets — notes

## What this file is

One budget row per STP (21 rows), in the Hindon
`stp_budgets.csv` format (same headers as
`data/hindon/stp_budgets.csv`).

## The headline finding: 8 of 21 disclosed, 13 undisclosed

**Sanctioned cost, contractor, award date and scheduled
completion are published for 8 plants — 5 with a money figure
of their own, and 3 that share a project sanction recorded on
a sibling row.** Their projects' combined sanctioned cost is
**Rs 1,132.86 crore** (each project counted once). For the
other 13 plants **no sanctioned cost, funds released/utilised,
contractor, award date, scheduled/actual completion, cost
overrun or time overrun figure is published** in the sources
used. Every one of those rows has `budget_status:
"undisclosed"` and blank money columns. Missing disclosure is
itself a finding — the same pattern as the Ganga deep-dive
(funds released/utilised disclosed for 0 of 145 plants) and
the Hindon file (6 of 35 disclosed).

## The 5 money-bearing projects (each counted once)

| Plant (Gomti id) | Sanctioned (Rs cr) | Agreement cost (Rs cr) | Financial progress (Rs cr) | Contractor | Award | Scheduled completion |
|---|---|---:|---:|---:|---|---|---|
| Jaunpur 30 MLD (STP-GOM-009) | 206.05 | 164.00 | — | SPML–PPPL JV | — | — (completed Jul 2022) |
| Sultanpur 10 MLD (STP-GOM-010) — covers all 3 Sultanpur plants, 17 MLD | 70.18 | 67.59 | — | EIEPL–ABI (JV) | — | — (completed) |
| Daulatganj 39 MLD (STP-GOM-003) — covers 39 + Barikala 3.5, 42.5 MLD | 240.93 | 187.90 | 129.69 | R.K. Engineers – Khilari Infrastructure (JV) | — | 06-Jun-2026 (rev. 31-Jan-2027) |
| Loniapurwa 50 MLD (STP-GOM-014) | 264.67 | 187.74 | 25.07 | R.K. Engineers – Khilari Infrastructure (JV) | — | 13-Mar-2026 (rev. 04-Jun-2027) |
| Bijnor 100 MLD (STP-GOM-015) | 351.03 | 202.64 | 7.62 | TEPL Lucknow Wastewater Management Pvt. Ltd. | LoA 02-Jun-2025 | 22-Jun-2028 |
| **Total (each project once)** | **1,132.86** | **809.87** | **162.38** | | | |

Totals: sanctioned **Rs 1,132.86 crore**; agreement costs
**Rs 809.87 crore**; financial progress **Rs 162.38 crore**
(three ongoing Lucknow projects only — no financial-progress
figure is published for the two completed projects).

The 3 shared-sanction rows (no money figure repeated, to
avoid double-counting): Sultanpur 2 MLD (STP-GOM-011) and
Sultanpur 5 MLD (STP-GOM-012) share the Rs 70.18 crore
Sultanpur project sanction on STP-GOM-010; Barikala 3.5 MLD
(STP-GOM-013) shares the Rs 240.93 crore Phase 1 Part 1
sanction on STP-GOM-003. All three rows are marked
`budget_status: "disclosed"` with the project named and the
shared sanction explained in their `notes`.

### How the money columns were built (read this before quoting them)

- `sanctioned_cost_crore` = the AA&ES "Sanction cost" in the
  UP Jal Nigam weekly progress tables. It reconciles as work
  cost + O&M cost + centage charges in four of the five cases:
  Sultanpur 40.83 + 26.76 + 2.59 = 70.18; Daulatganj 39
  123.45 + 110.51 + 6.97 = 240.93; Bijnor 207.99 + 129.90 +
  13.14 = 351.03; Loniapurwa 137.55 + 118.60 + 8.53 = 264.68
  (Rs 0.01 crore above the published 264.67 — rounding).
  **Jaunpur does not reconcile**: work 119.01 + centage 9.25
  + O&M 63.91 = 192.17, which is Rs 13.88 crore LESS than the
  published sanction of 206.05. The gap is unexplained in the
  source and is recorded on the row, not adjusted.
- `funds_utilised_crore` = the portal column **"Financial
  Progress (Cr)"** at 23-Nov-2026 (three ongoing Lucknow
  projects only). The portal does **not** say whether that
  figure is funds released or funds utilised, so it is
  recorded as utilised (expenditure) with this caveat on
  every row and here. `funds_released_crore` is left blank
  for all 21 plants — no separate released figure is
  published for any plant.
- `award_date` = LoA date where one is published (Bijnor
  100 MLD only: LoA 02-Jun-2025, from the NGT OA 403/2024
  reply). For the other four money-bearing projects no LOA
  or agreement date is stated in the portal tables, so the
  field is blank and the start date is given in the notes.
- `time_overrun_months` = whole months from the agreement
  completion date to the portal's revised date: Daulatganj
  39 / Barikala 06-Jun-2026 → 31-Jan-2027 = **7 months**;
  Loniapurwa 13-Mar-2026 → 04-Jun-2027 = **15 months**
  (the portal's own delay reasons — land issue 7 months +
  manhole-chamber leakage 8 months — sum to exactly 15).
  Bijnor has no revised date published, so the field is
  blank. Jaunpur and Sultanpur are completed projects with
  no published scheduled date, so the field is blank.
- `cost_overrun_crore` is blank for all 8 disclosed rows.
  No approved cost overrun is published for any Gomti
  project in the sources used.
- Liquidated damages imposed (portal remarks, Nov 2026):
  Daulatganj 39 / Barikala project Rs 66.74 lakh;
  Loniapurwa Rs 64.13 lakh.
- `status` in this file: "completed" for the Jaunpur and
  Sultanpur projects (under O&M; Jaunpur commissioned Jul
  2022), "under construction" for the three Lucknow projects.

## The funds released/utilised picture

There is no published funds-released or funds-utilised figure
for any of the 12 operational plants or the 6 proposed
plants, and no separate released figure for the 5 disclosed
projects either. The only money-in-the-ground figure anywhere
in the sources is the UPJN portal's "Financial Progress (Cr)"
for the 3 ongoing Lucknow NMCG projects (Rs 162.38 crore
combined, above). Nothing else can be said about money
actually spent on Gomti-basin STPs from published sources.

## Scheme-level figures that exist but are NOT per-plant

These figures are real, but they belong to schemes, not to
individual plants in this file, and they are **never summed**
into a per-plant total:

- **Bharwara 345 MLD — reported capital costs conflict.**
  CSE (Jul 2020): capital cost Rs 360 crore, JNNURM-funded,
  operator Suez India. A design-analysis paper (Academia,
  2012, UP Jal Nigam data): capital cost Rs 400 crore,
  project cost Rs 169.7 crore, O&M Rs 4.80 crore per year.
  The Gomti Action Plan slide deck: "Rs 263.04 crore
  sanctioned for Phase 2 on a 70:30 basis between Centre and
  State" — that sanction covers the Bharwara STP, the
  Daulatganj augmentation and interception of 19 drains, not
  Bharwara alone. None of these is a per-plant sanction
  order, so the Bharwara budget row stays undisclosed and the
  figures are recorded here only.
- **Madho Tanda 1 MLD — combined sanction Rs 12.26 crore.**
  NMCG administrative approval 17-Sep-2026 of Rs 1,225.82
  lakh covers the Gomti Udgam Sthal rejuvenation as a whole —
  lake restoration AND the 1 MLD nature-based STP — with a
  24-month schedule. The STP-specific share is not
  published, so no figure is entered on the row.
- **Bijnor 100 MLD — NMCG approval context.** The 100 MLD
  Lucknow HAM project was one of three UP projects (Rs 661.74
  crore) approved by NMCG in Aug 2023 in the Rs 692 crore
  approvals round. That Rs 661.74 crore is a three-project
  total, not this plant's sanction (Rs 351.03 crore).
- **Lucknow comprehensive plan (proposed).** The pre-feasibility
  plan reported Aug 2026 proposes 160 MLD Basantkunj + 65 MLD
  Wazirganj + 150 MLD Jiamau + 65 MLD Nilmatha; no sanction,
  no cost published for any of them. The Jiamau 150 MLD plant
  is not in this dataset at all (see `stps_NOTES.md` —
  press-only, conflicting capacities).

## What would close this gap

- NMCG / UP Jal Nigam sanction orders and concession
  agreements for the 12 operational plants — above all
  Bharwara 345 MLD (the basin's largest plant, with three
  conflicting published cost figures and no sanction order
  found) and Daulatganj 56 MLD (operator Suez India under
  AMRUT 2.0; a QCI inspection took place in Nov 2026 with no
  published cost or verdict).
- The UPJN weekly progress table's "Financial Progress"
  column for the completed Jaunpur and Sultanpur projects
  (the companion table used here carries no financial
  column for completed projects).
- The NGT OA 298/2022 filings (not retrieved for this
  build) — they may contain sanction/completion data for the
  Lucknow plants.
- LDA / Lucknow Smart City budgets for the CG City 19 MLD
  and Hathi Park 1.5 MLD plants, and Awas Vikas budgets for
  the two Vrindavan plants (the largest undisclosed block
  by capacity after Bharwara: 63 MLD).
- A DPR cost for the proposed Basantkunj 160 MLD plant
  (DPR sent to NMCG Sep 2026) — the largest proposed plant
  in the basin.
