# Brahmaputra STP budgets — notes

## What this file is

**43 rows, one per STP (1:1 join on `stp_id` with `stps.csv`). Budgets
disclosed: 0 of 43. Total sanctioned cost at plant level: ₹0 crore.**
Every row is `budget_status` = "undisclosed": no sanctioned cost, funds
released/utilised, contractor, award date or overrun figure is published
for any individual Assam STP in the sources used. That missing
disclosure is itself the finding — the state is building (or planning)
43 plants and publishes a per-plant money trail for none of them.

## The scheme-level figures that exist (and why they are NOT in the CSV)

Three money figures exist at scheme level. None can be attributed to a
single plant, so none appears in `sanctioned_cost_crore` for any row;
each is carried in the `notes` field of the rows it concerns and
explained here.

1. **Rs 1,460.37 crore — the 3 Guwahati JICA STPs (187 MLD).** "Approval
   has been accorded by the Government of Assam for an amount of
   Rs 1460.37 Cr for 3 STPs (189 MLD) to be implemented in Guwahati
   under JICA assistance" — Action Taken Report, Govt of Assam Dept of
   Housing & Urban Affairs, 09/10/2024 (NGT). This is a single approval
   for all three plants (Silsako 65 + Borsola 62 + Paschim Boragaon 60
   MLD); there is no published split between them, so it is NOT divided
   three ways and NOT put on any one row. It is noted on all three
   Guwahati JICA rows (STP-BRA-014/015/016). Note the ATR says
   189 MLD while the plants sum to 187 MLD — see `stps_NOTES.md`
   judgement call #5; the 2 MLD difference is unresolved.
2. **Rs 1,178.75 crore — the original Guwahati Sewerage Project
   approval (2013).** Total project cost JICA Rs 1,001.28 cr + state
   Rs 177.47 cr, for the whole project: 187 MLD of treatment (ASP),
   874 km of sewers, pumping/lifting stations and 110,000 house
   connections — Guwahati Metropolitan Drinking Water & Sewerage Board
   project page. This is a whole-project figure, not an STP figure, and
   it predates the Rs 1,460.37 cr approval by ~11 years; the difference
   is most plausibly cost escalation/revised approval, but no source
   read says so explicitly, so no reconciliation is asserted. Noted on
   the three Guwahati JICA rows alongside figure (1).
3. **Rs 1,014.18 crore — the ring-fenced NGT compliance account.**
   "A ring fenced account has been created by the Department of Housing
   and Urban Affairs and an amount of Rs 1014.18 Cr has been credited
   to the account for compliance of the various directions of the NGT
   with respect to solid waste management, used water management and
   legacy waste management in the ULBs of Assam" (same Action Taken
   Report, 09/10/2024). This covers three different workstreams, is
   not STP-specific, and is not attached to any row. No funds
   released/utilised split for STPs is published against it.

Two smaller figures that are NOT STP budgets and are attached to no row:

- **Rs 2.59 crore (Rs 259 lakh)** — ICICI Bank CSR scheme for
  bioremediation of Sorusola (Sarusola) Beel, Guwahati, implemented by
  GMDA. Bioremediation, not an STP.
- **27.19 MLD additional AMRUT 2.0 capacity for Silchar, Dibrugarh and
  Nagaon combined** — a capacity figure with no cost attached and no
  published split between the three towns. Noted on the Dibrugarh and
  Nagaon budget rows; no amount is recorded.

## Sources

- Assam MPR in NGT OA 673/2018, Aug–Nov 2025 (NMCG) — primary; the
  MPR publishes no per-plant budget figure at all. File:
  `raw/assam_mpr_nov2025.pdf` (+ `.txt`).
- CPCB National Inventory of Sewage Treatment Plants, Mar 2021 —
  publishes no costs. File: `raw/cpcb_inventory_2021.pdf` (+ `.txt`).
- Action Taken Report, Govt of Assam Dept of Housing & Urban Affairs,
  09/10/2024 (NGT) — figures (1) and (3) above. Read via India
  Environment Portal:
  https://www.indiaenvironmentportal.org.in/in-court/action-taken-report-by-government-of-assam-department-of-housing-and-urban-affairs-on-used-water-management-in-the-urban-local-bodies-of-the-state-09102024/
- GMDWSB JICA Guwahati Sewerage Project page — figure (2) above:
  https://gmdwsb.assam.gov.in/portlets/jica-assisted-guwahati-sewerage-project
  (direct fetch failed — empty reply; figures as returned by web search,
  cross-checked against the MPR's 65+62+60 = 187 MLD).

`budget_source_url` on every row is the Nov 2025 MPR on the NMCG site:
https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/36_Assam%20-%20MPR%20November%202025.pdf
(`budget_as_of` 2025-11 throughout; the ATR-derived scheme notes are
dated 2024-10 in the notes text itself.)

## Method

- `project_name` is filled only where the MPR names a scheme: SOPD for
  Nagaon 2 MLD; "JICA-assisted Guwahati Sewerage Project (Zone I)" for
  the three Guwahati JICA plants; "AMRUT 2.0" for Dibrugarh 6 MLD;
  "Swachh Bharat Mission (Urban) 2.0" for the SBM under-construction
  and proposed plants. The 2 MLD Borsola Beel plant (GMDA-implemented)
  has no scheme name in the MPR, so its `project_name` is blank.
- `status` mirrors `operational_status` from `stps.csv`.
- Nothing was estimated, split or apportioned: the Rs 1,460.37 cr was
  NOT divided by three, the 27.19 MLD was NOT split across towns, and
  no group-total capacity was used to impute a cost.
- SBM 2.0 / AMRUT 2.0 programme totals for Assam as a whole are not
  published in the sources read, so there is no state-level programme
  figure to set against the 43 rows either.

## Biggest gaps

- Zero per-plant financial disclosure across the whole file, including
  for the two operational plants and the 11 plants under construction
  with stated completion dates in 2026.
- No contractor names anywhere — not even for the Guwahati JICA
  project, where a Project Implementation Agency (PIA) and a Project
  Management Consultancy are referenced but not named in the MPR.
- No funds-released vs utilised figures, so no money trail can be
  checked for any plant; the Rs 1,014.18 cr ring-fenced account has no
  published STP split.
- The next check that would change this file: a published DPR or
  sanction order for any individual plant (Nagaon 2 MLD under SOPD and
  the Dibrugarh 6 MLD AMRUT 2.0 project are the most likely to have
  one), or the JICA loan-agreement cost break-up for the three Guwahati
  plants.
