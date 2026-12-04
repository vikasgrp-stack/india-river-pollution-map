# Hindon STP budgets — notes

## What this file is

One budget row per STP (35 rows), in the Sabarmati/Yamuna
`stp_budgets.csv` format.

## The headline finding: 6 of 35 disclosed, 29 undisclosed

**Sanctioned cost, contractor, award date and scheduled completion
are published for only 6 plants — all six under-construction NMCG
projects** (Saharanpur 135 MLD, Deoband 20 MLD, Shamli 40 MLD,
Banat 5 MLD, Bantikhera/Babri 5 MLD, Thanabhawan 10 MLD). Their
combined sanctioned cost is **Rs 1,119.33 crore**. For the other 29
plants (all 29 operational ones) **no sanctioned cost, funds
released/utilised, contractor, award date, scheduled/actual
completion, cost overrun or time overrun figure is published** in
the sources used. Every one of those rows has
`budget_status: "undisclosed"` and blank money columns. Missing
disclosure is itself a finding — the same pattern as the Ganga
deep-dive (funds released/utilised disclosed for 0 of 145 plants).

## The 6 disclosed projects (all from the UP Jal Nigam weekly progress table, updated 23-Nov-2026)

| Plant (Hindon id) | Sanctioned (Rs cr) | Agreement cost (Rs cr) | Financial progress (Rs cr) | Contractor | Award (LOA / agreement) | Scheduled completion | Physical progress |
|---|---|---|---|---|---|---|---|
| Saharanpur New 135 MLD (STP-HIN-002) | 577.23 | 343.88 | 115.81 | Enviro Infra Engineers Ltd + Bhugan Infracon + Micro Transmission Systems (JV) | LOA 26-Jul-2024 | 31-Oct-2027 | 48.15% |
| Deoband 20 MLD (STP-HIN-003) | 134.71 | 95.25 | 0.00 | 21st Century Enviro Engineers – Sattva Engineering Const. (JV) | LOA 14-Nov-2025 | 08-Jul-2027 | 0.00% |
| Shamli 40 MLD (STP-HIN-008) | 206.02 | 120.92 | 44.28 | R.K. Engineers Sales – Anand Constrwell (JV) | Agreement 08-Oct-2024 | 13-Apr-2026 (rev. 31-Dec-2026) | 83.10% |
| Banat 5 MLD (STP-HIN-009) | 48.71 | 37.92 | 14.82 | R K Engineers Sales Ltd | Agreement 08-Oct-2024 | 13-Apr-2026 (rev. 31-Dec-2026) | 77.75% |
| Bantikhera and Babri 5 MLD (STP-HIN-010) | 55.47 | 41.91 | 3.65 | R K Engineers Sales Ltd | Agreement 08-Oct-2024 | 13-Apr-2026 (rev. 30-Jun-2027) | 27.00% |
| Thanabhawan 10 MLD (STP-HIN-011) | 97.19 | 63.72 | 20.74 | R K Engineers Sales Ltd | Agreement 08-Oct-2024 | 13-Apr-2026 (rev. 31-Dec-2026) | 72.85% |

Totals: sanctioned **Rs 1,119.33 crore**; financial progress
**Rs 199.30 crore**. (Agreement costs sum to Rs 703.60 crore.)

### How the money columns were built (read this before quoting them)

- `sanctioned_cost_crore` = the AA&ES "Sanction cost" in the UPJN
  weekly table. It reconciles exactly in every case as work cost +
  O&M cost + centage charges (e.g. Saharanpur 266.34 + 290.34 +
  20.55 = 577.23; Shamli 103.19 + 96.17 + 6.66 = 206.02).
- `funds_utilised_crore` = the portal column **"Financial Progress
  (Cr)"** at 23-Nov-2026. The portal does **not** say whether that
  figure is funds released or funds utilised, so it is recorded as
  utilised (expenditure) with this caveat on every row and here.
  `funds_released_crore` is left blank for all 35 plants — no
  separate released figure is published for any plant.
- `award_date` = LOA date where the portal states one (Saharanpur
  135, Deoband 20); for the four Shamli projects no separate LOA
  date is stated, so the contract-agreement date (08-Oct-2024) is
  used and the notes say so.
- `time_overrun_months` = whole months from the agreement
  completion date (13-Apr-2026) to the portal's revised date
  (31-Dec-2026 → 8 months; 30-Jun-2027 → 14 months), for the four
  Shamli projects only. Deoband and Saharanpur 135 have no revised
  date published, so the field is blank. The portal's own remarks
  ("4 months behind schedule", "7 months behind schedule", Nov
  2026) are quoted in the notes alongside.
- `cost_overrun_crore` is blank for all 6. The Saharanpur 135
  project has an **additional cost implication of Rs 81 crore**
  (site level difference of ~6 m, sent to NMCG 21-Apr-2025; option
  4 approved in-principle 03-Oct-2025, detailed estimate awaited).
  That is a claim under consideration, not an approved overrun, so
  it is in the notes only, not in the column.
- Liquidated damages imposed (portal remarks, Nov 2026): Shamli
  Rs 68.74 lakh; Banat Rs 37.25 lakh; Thanabhawan Rs 56.11 lakh.
  Bantikhera/Babri has no LD figure; work there is halted by a land
  dispute (see the row note).

## The funds released/utilised picture

There is no published funds-released or funds-utilised figure for
any of the 29 operational plants, and no separate released figure
for the 6 disclosed projects either. The only money-in-the-ground
figure anywhere in the sources is the UPJN portal's "Financial
Progress (Cr)" for the 6 ongoing NMCG projects (Rs 199.30 crore
combined, above). Nothing else can be said about money actually
spent on Hindon-basin STPs from published sources.

## Accountability content — the 13 UPPCB complaints (Water Act s.43)

UPPCB registered complaints under Section 43 of the Water
(Prevention and Control of Pollution) Act, 1974 (minimum
imprisonment 1 year 6 months, up to 6 years, plus fine) over the
unauthorised discharge of untreated municipal sewage into the
Hindon through city drains. Full table from the UPPCB affidavit in
NGT OA 859/2022, 31-Oct-2026, para 7. Each complaint is noted on
the budget rows of the plants in the ULB concerned (see the
`notes` column); the full table is:

| Complaint | ULB / body | Officer(s) named | Stage |
|---|---|---|---|
| 03/2024 | Nagar Nigam Ghaziabad | K.P. Anand (General Manager); Vikramaditya Singh Malik (Municipal Commissioner, impleaded via s.319 CrPC) | Summoning |
| 04/2024 | Nagar Palika Parishad Shamli | Ramendra Singh (Executive Officer) | Summoning |
| 05/2024 | Nagar Panchayat Nanauta, Saharanpur | Brijendra Kumar Chaudhary (Executive Officer) | 202 CrPC |
| 06/2024 | Nagar Palika Parishad Loni, Ghaziabad | Krishna Kant Mishra (Executive Officer) | 225 BNSS |
| 07/2024 | Nagar Palika Parishad Sardhana, Meerut | Shashiprabha Chaudhary (Executive Officer) | 202 CrPC |
| 22/2024 | Nagar Nigam Saharanpur | Sanjay Chauhan (Municipal Commissioner) | Summoning |
| 3596/2024 | Greater Noida Industrial Development Corporation (Dasna drain) | Jitendra Kumar Gautam (General Manager, Water/Sewer) | 225 BNSS |
| 3605/2024 | Greater Noida Industrial Development Corporation (Lakhnawali drain) | Jitendra Kumar Gautam (General Manager, Water/Sewer) | 225 BNSS |
| 3606/2024 | Greater Noida Industrial Development Corporation (Hawalia drain) | Jitendra Kumar Gautam (General Manager, Water/Sewer) | 225 BNSS |
| 4175/2024 | Nagar Palika Parishad Loni, Ghaziabad | Krishna Kant Mishra (Executive Officer) | Summoning |
| 4177/2024 | Nagar Panchayat Dasna, Ghaziabad | Rohit Singh (Executive Officer) | 225 BNSS |
| 55369/2024 | Nagar Palika Parishad Devband (Deoband), Saharanpur | Dr. D.K. Rai (Executive Officer) | 202 CrPC |
| 55376/2024 | Nagar Panchayat Rampur, Maniharan, Saharanpur | Brijendra Kumar Chaudhary (Executive Officer) | Summoning |

Two things worth noticing:

- **Muzaffarnagar has no complaint.** All four of its STPs were
  found non-compliant in the Sep–Oct 2026 joint inspection, yet
  none of the 13 complaints names a Muzaffarnagar officer. Noida
  Authority likewise has no complaint among the 13.
- **Sardhana (Meerut) and Dasna have complaints but no STP in this
  dataset** — their cases concern untreated sewage via drains, and
  their STPs (if any) are not Hindon-basin plants in the sources
  read. The complaints are recorded here because they are the
  accountability record for the basin, not because each maps to a
  plant row.

The NGT had directed UPPCB (order 17-Aug-2026) to disclose the
names and full particulars of the officers complained against; the
31-Oct-2026 affidavit is the compliance filing. The state sought
two weeks from the NGT (application 31-Oct-2026) to file a fresh
affidavit, with the next hearing listed as 02-Nov-2026.

## Scheme-level figures that exist but are NOT per-plant

These figures are real, but they belong to schemes, not to
individual plants in this file, and they are **never summed** into
a per-plant total:

- **Ghaziabad Sewerage Scheme (Karheda Zone), AMRUT 2.0:
  Rs 546 crore, 82% complete** (Ghaziabad Municipal Corporation
  official, via Mirror Now, Nov 2026). A city sewerage scheme, not
  attributable to any single Ghaziabad STP. Noted here only.
- **Meerut 220 MLD HAM project: sanction Rs 690.71 crore,
  agreement Rs 369.74 crore** (UPJN weekly table; concession
  agreement Sep 2023, M/s Meerut STP Pvt. Ltd., completion Dec
  2025, physical progress 75.91% at 23-Nov-2026). This is a River
  Kali project, NOT a Hindon plant — it has no row in this file,
  and its figures are excluded from the totals above.
- **Hapur 6 MLD DBOT project: sanction Rs 49.06 crore, agreement
  Rs 39.28 crore** (UPJN weekly table). No published Hindon link;
  no row in this file.
- **Saharanpur 135 MLD additional cost claim of Rs 81 crore** —
  see above; a claim under consideration, not an approved overrun.

## What would close this gap

- NMCG / UP Jal Nigam sanction orders and concession agreements
  for the 29 operational plants (these would give sanctioned cost,
  contractor and timelines; the 6 disclosed rows show the UPJN
  weekly table is the place that publishes them for NMCG projects).
- UPJN "one city one operator" O&M contracts for Saharanpur 38
  MLD and Muzaffarnagar 32.5 MLD (operated by Va Tech Wabag) —
  contract value and term are unpublished.
- Noida Authority / GNIDA annual budgets or audit reports for the
  13 Noida/Greater Noida plants (the largest undisclosed block by
  capacity: 590 MLD).
- GDA / Ghaziabad Municipal Corporation budgets for the 11
  Ghaziabad plants.
- The UPPCB affidavit of 28-Apr-2026 in OA 859/2022 (referred to
  in the 31-Oct-2026 affidavit as disclosing STP compliance status)
  — not retrieved for this build; it may contain further
  plant-level figures.
