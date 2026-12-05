# Vaigai STP budgets — notes

## What this file is

`stp_budgets.csv`: **7 rows (one per STP), 0 disclose**. Every
`budget_status` is "undisclosed"; every money/contractor/date field
is blank. That is the finding, not a missing build: no sanctioned
cost, funds released/utilised, contractor or dates are published for
any Vaigai-basin STP in the CPCB 2021 inventory or in any TN MPR
retrieved.

## The one big number that is NOT a plant budget

The TN MPR Aug 2026 (p.5) records that the Chief Engineer, WRD,
Chennai forwarded a **Preliminary Project Report on River Vaigai
rejuvenation on 25.02.2026 at an estimated cost of Rs 917.00
crores**, and that a time-bound action plan is to follow on RRC
approval. This is a **river-level programme estimate**, not a
per-plant sanctioned cost. It is recorded here and in
`analysis.json`, but deliberately NOT entered as any plant's
`sanctioned_cost_crore` — doing so would attribute a whole-river
figure to a single STP. When the action plan is published with a
plant-wise split, the split belongs in this file.

## What was checked

- CPCB National Inventory of STPs 2021 (Tamil Nadu annexure): no
  cost columns at all.
- TN MPR Aug 2026 Annexure-1 (incremental progress of STPs under
  construction): lists Trichy, Villupuram, Coimbatore and other
  towns — no Vaigai-basin plant, no costs.
- TN MPR Sep 2020 (NMCG): STP table only, no costs.
- No Vaigai-basin STP appears in the Bihar-style MPR project tables
  that carry sanction/contract figures for the Ganga-basin rivers;
  Tamil Nadu's MPRs do not publish that table.

## Overlap check

Ganga file grep (2026-11-28): zero "Vaigai" hits in
`data/ganga/stp_accountability.csv` — no STP overlap or double
count.
