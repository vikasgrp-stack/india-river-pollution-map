# Subarnarekha STP budgets — notes

## What this file is

**14 rows, one per STP, joined 1:1 on `stp_id`.** One budget is disclosed;
thirteen are undisclosed.

| budget_status | Rows |
|---|---:|
| disclosed | 1 |
| undisclosed | 13 |
| **Total** | **14** |

The single disclosed figure is **Rs 255.15 crore** (Adityapur 4-STP scheme,
STP-SUB-006) — and it is the total project cost of the whole Adityapur
Sewerage Scheme (STPs + sewerage network), not the STPs alone. No funds
released / utilised, contractor, award date, cost overrun or time overrun
figure is published for any Subarnarekha plant in the sources used. The
standard note on the thirteen undisclosed rows is: "No sanctioned cost,
funds released/utilised, contractor, award date or overrun figure is
published for this plant in the sources used. Missing disclosure is itself
a finding."

## The one disclosed budget

**STP-SUB-006 — Adityapur STPs (4 plants) 36 MLD (under construction):
Rs 255.15 crore.**

- Project: "Adityapur Sewerage Scheme" under AMRUT — 4 STPs totalling
  36 MLD (SBR technology) plus the sewerage network.
- Total project cost: **Rs 255.15 crore**, as published in the Jharkhand
  MPR, Jun 2020 (NMCG) action plan. Recorded as `sanctioned_cost_crore`
  255.15 with `budget_status` "disclosed" and `scheduled_completion`
  2026-12 (per the Jul-Aug 2026 MPR). Funds released / utilised,
  contractor and award date are blank — none is published.
- **Scope warning (read this before quoting the number):** the Rs 255.15
  crore covers the STPs **plus** their sewerage network. It is not the cost
  of the 36 MLD of STP capacity alone, and it is not split here. Do not
  cite it as "the Adityapur STPs cost Rs 255 crore".
- **Vintage warning:** the Rs 255.15 crore figure dates from June 2020,
  when the scheme was listed at 34 MLD; the capacity is now listed at
  36 MLD. No revised cost has been published. `budget_as_of` is 2020-06.
- **Slippage (a time overrun with no published overrun figure):** Jan 2026
  MPR — 72% complete, completion March 2026. Jul-Aug 2026 MPR — 74%
  complete, completion December 2026. Nine months of slippage for two
  points of progress. No cost-overrun figure is published, so
  `time_overrun_months` is left blank rather than computed from the
  slipped dates — the original sanction date is not in any source read.

## Scheme-level money that exists but is NOT in the CSV

Per the build rule, scheme-level money that cannot be attributed to one
plant lives here only, never in `stp_budgets.csv`.

- **Jamshedpur STP, Rs 72 crore — stalled (the headline figure of this
  dataset).** Avenue Mail, 30 March 2026 ("Pollution Chokes Subarnarekha
  river in Jamshedpur: ₹72 Crore Sewage Project Stalled") and Prabhat
  Khabar, 30 March 2026, both cited in the NGT OA 129/2026 synopsis
  (Pratik Sharma vs State of Jharkhand, filed 23.04.2026): the river "will
  continue to be polluted due [to] unavailability of Rs. 72 crores to
  construct a Sewage Treatment Plant (STP) of 31.5 MLD". **Not recorded
  against any budget row**, for two reasons: (a) the published capacity
  (31.5 MLD) differs from the MPR's proposed Jamshedpur plant (44 MLD,
  STP-SUB-010), so the money does not cleanly map to that row; (b) the
  figure comes from newspaper reporting of a funding gap, not from a
  published sanction — there is no sanctioned-cost document, contractor,
  award date or timeline attached to it. It is a *stalled, unfunded*
  project, which is the point: the money does not exist, and the plant
  does not exist. If a government source later confirms a 31.5 MLD
  Jamshedpur STP sanction of Rs 72 crore, it becomes a disclosed row —
  either against STP-SUB-010 (if the 44 MLD is revised to 31.5 MLD) or as
  a new row (if it is a different plant).
- **Jamshedpur in-situ drain remediation, approx Rs 35.20 crore**
  (Jharkhand MPR, Jun 2020 action plan): budget "required for adoption of
  in-situ remediation at drains as per NEERI site visit report (budget
  includes capex + 5 years of O&M)" for the Jamshedpur NAC drains; STP
  capacity of 24 MLD still required at that date. Drain remediation, not
  an STP — recorded here only.
- **Mango in-situ drain remediation, approx Rs 30.00 crore** (same Jun 2020
  action plan): budget required for in-situ remediation at Mango's drains;
  STP of 33 MLD capacity required. Drain remediation, not an STP —
  recorded here only. (The 33 MLD "required" figure is also the ancestor
  of the Mango proposed figures: CPCB 2021 lists 43 MLD proposed, the
  2026 MPR lists 24.8 MLD — see `stps_NOTES.md`.)
- **Ranchi (Jun 2020 action plan): no cost figure can be read.** The Ranchi
  row in the June 2020 MPR action plan records 36 MLD total discharge and
  one STP operational on the Harmu River (a Subarnarekha tributary), but
  the OCR column interleave makes the rest of that row — including any
  budget figure — unreadable, and no cost is attributed to Ranchi here.
  Recorded here only, so the gap is visible rather than filled by guesswork.
- **SBM 2.0 I&D + STP programme, Jharkhand: 27 STPs / 113 MLD proposed**
  (MPR Annexure-5, Jan 2026, repeated Jul-Aug 2026). No cost is published
  for the programme or for any of its four in-basin plants (Chaibasa 7,
  Jugsalai 5, Chakradharpur 6, Saraikela 1 MLD). Recorded here only.
- **Ranchi Sewerage and Drainage scheme (Zones 2, 3 & 4), 265 MLD:**
  inception report stage; no cost published anywhere in the sources read.
  The 2006 scheme it extends has no published cost figure in this file's
  sources either.

## What is missing (the budget gap)

- **13 of 14 plants disclose nothing at all** — including all three
  operational plants (Ranchi 13 MLD, Ranchi 4.8 MLD, Jamshedpur 71.22 MLD)
  and both trial-run plants. There is no published construction cost,
  O&M cost, operator contract value or funding source for any of them.
- **No funds released / utilised figure exists for any plant**, including
  Adityapur (the one disclosed sanction). The state-level MPRs publish no
  financial annexure for STPs at all.
- **No contractor is named for any plant**, including Adityapur (under
  construction since at least 2020) and the JUSCO township plants.
- **The Jamshedpur 71.22 MLD system — the basin's largest "operational"
  capacity — has no published cost, funder or operator contract.** It is
  a Tata Steel / JUSCO township system; its costs sit inside Tata Steel's
  accounts, not in any public STP return. That is a disclosure gap, not
  evidence of zero cost.
- **The Rs 72 crore Jamshedpur figure is the only money number attached
  to the river's most polluted stretch, and it describes money that was
  never made available.** That is the accountability finding of this file.

## Sources

- Jharkhand MPR in NGT OA 673/2018, Jul-Aug 2026 (NMCG) — budget source
  for the thirteen undisclosed rows (no per-plant money in the MPR).
  https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/45_Jharkhand - MPR July-August 2026.pdf
- Jharkhand MPR in NGT OA 673/2018, Jan 2026 (NMCG) — budget source for
  the four SBM 2.0 rows (no money in Annexure-5).
  https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/38_Jharkhand - MPR January 2026.pdf
- Jharkhand MPR, Jun 2020 (NMCG) action plan — Rs 255.15 crore Adityapur
  scheme cost; Rs 35.20 crore Jamshedpur and Rs 30.00 crore Mango
  in-situ remediation budgets. File: `raw/stps_jharkhand_mpr_june2020.pdf`.
- NGT OA 129/2026 (Pratik Sharma vs State of Jharkhand), synopsis paras
  5–6 — Rs 72 crore / 31.5 MLD stalled-project claim, citing Avenue Mail
  30.03.2026 and Prabhat Khabar 30.03.2026. File:
  `raw/stps_ngt_oa129_2026_pratik_sharma.pdf`.
- JharkhandInc, "Jharkhand Maps Cleanup Plan for Subarnarekha, Kharkai"
  (Dec 2025) — Assembly-reply status of the Mango 1.2 MLD and Jamshedpur
  44 MLD proposals (no money figures). File:
  `raw/stps_jharkhandinc_cleanup_plan_2025.html`.
- CPCB, National Inventory of Sewage Treatment Plants, Mar 2021 — no
  budget figures for any Jharkhand plant. File:
  `raw/stps_cpcb_inventory_2021.pdf`.
  https://cpcb.nic.in/openpdffile.php?id=UmVwb3J0RmlsZXMvMTIyOF8xNjE1MTk2MzIyX21lZGlhcGhvdG85NTY0LnBkZg==
