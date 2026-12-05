# Periyar STP budgets — notes

## What this file is

**11 rows, one per STP, joined 1:1 on `stp_id`.** One budget is
disclosed; ten are undisclosed.

| budget_status | Rows |
|---|---:|
| disclosed | 1 |
| undisclosed | 10 |
| **Total** | **11** |

The single disclosed figure is **Rs 193.32 crore** (Elamkulam AMRUT 2.0
5 MLD, STP-PER-008) — and it is the administrative sanction for the
whole named project (STP + connected sewage network + allied works),
not the STP alone. No funds released / utilised, contractor, award
date, cost overrun or time overrun figure is published for any
Periyar plant in the sources used. The standard note on the ten
undisclosed rows is: "No sanctioned cost, funds released/utilised,
contractor, award date or overrun figure is published for this plant
in the sources used. Missing disclosure is itself a finding."

## The one disclosed budget

**STP-PER-008 — Elamkulam AMRUT 2.0 STP 5 MLD (proposed):
Rs 193.32 crore sanctioned.**

- Project: "AMRUT 2.0 — Construction of 5 MLD capacity STP at
  Elamkulam with connected sewage network and allied works"
  (KWA PASK project EKMAMRUT 2032317065).
- Administrative sanction: Rs 19,332 lakh (Rs 193.32 crore); scheduled
  completion 31 Dec 2027 (KWA PASK).
- The AMRUT portal (MoHUA) lists the same project at Rs 193.319 crore,
  status "Contract Awarded".
- Recorded as `sanctioned_cost_crore` 193.32 with `budget_status`
  "disclosed" and `scheduled_completion` 2027-12-31. Funds released /
  utilised, contractor and award date are blank — none is published.
- **Scope warning (read this before quoting the number):** the
  Rs 193.32 crore covers the STP **plus** its connected sewer network
  **plus** allied works. It is not the cost of the 5 MLD STP alone,
  and it is not split here. Do not cite it as "the Elamkulam STP
  costs Rs 193 crore".

### The award-status tangle on this project

The sources disagree about how far along it is, and the disagreement
is itself the story:

- Mar 2026 MPR (proposed table #10): "retendering stage", STP
  expected to be awarded by 30.04.2026.
- AMRUT portal: "Contract Awarded" (for the overall project).
- September 2026 secondary reporting: the STP package was
  re-tendered after no qualified bidders, bid deadline 29 Sep 2026;
  separately, KWA signed an agreement for a 27-km sewage pipeline
  (see below); a 17.23-km network tender (Rs 35.42 crore) was live
  Nov–Dec 2026.
- The consistent reading: the **network components** have been
  awarded / tendered, while the **STP package itself** was still
  being re-tendered in Sep 2026. No contractor for the STP is
  published anywhere. `status` in `stp_budgets.csv` therefore stays
  "proposed" (matching `operational_status`), and no award date is
  recorded.

## Scheme-level money that exists but is NOT in the CSV

Per the build rule, scheme-level money that cannot be attributed to
one plant lives here only, never in `stp_budgets.csv`.

- **IURWTS sewerage component (Elamkulam 55 MLD + Muttar 50 MLD +
  networks): Rs 1,300 crore → Rs 1,700 crore.** The original estimate
  (2018 rates) was revised with the 2021 schedule of rates and
  higher-specification pipelines; the revised estimate awaited
  government approval at last reporting (Dec 2025, Urban Acres —
  secondary news). Funding primarily from KIIFB. The figure covers
  two plants plus their networks, so it cannot be split between
  STP-PER-006 and STP-PER-007 — and the revised Rs 1,700 crore is
  not yet approved, so it is not even a sanction in the strict sense.
- **Elamkulam STP package, Rs 18.39 crore including 5 years O&M.**
  Reported in a September 2026 secondary summary (Instagram carousel
  of news slides) as the STP-only package within the Rs 193.32 crore
  project. Unverified against any government publication; NOT recorded
  as the sanctioned cost. If a KWA / AMRUT source confirms it, it
  replaces the scope warning above rather than adding to it.
- **Elamkulam network works (same project, separate packages).**
  27-km sewage pipeline agreement, Rs 185 crore (KWA, Sep 2026,
  reported by AInvest); 17.23-km underground sewerage network tender
  for the new 5 MLD STP, Rs 35.42 crore (Kerala eTenders, live
  Nov–Dec 2026). Network-only figures. They overlap with the
  Rs 193.32 crore project total in ways the sources do not reconcile
  (Rs 185 crore pipeline alone is nearly the whole Rs 193.32 crore
  project), so none of them is added to the CSV.
- **RKI underground sewerage work for the 5 MLD STP at Elamkulam:
  AS Rs 63.91 crore** (KWA PASK EKMRKI032315052). Sewerage work
  attributed to "the 5 MLD STP at Elamkulam" without saying which
  of the two 5 MLD plants; not recorded against either.
- **Existing Elamkulam STP works (STP-PER-002, row note only).**
  AMRUT rejuvenation of the Elamkulam STP: AS Rs 16.52 crore (KWA
  PASK EKMAMRUT0118684, scheduled completion 14 Aug 2025).
  Modifications to the existing 5 MLD STP (approach road, roofing
  for co-treatment facility, OCEMS display board, CCTV): AS
  Rs 0.72 crore. These are later works on an existing plant, not
  its construction sanctioned cost, so they stay out of the numeric
  fields and are recorded in the row's `notes` instead.
- **Idukki sewerage scheme (KWA, via the cPeriyar mapping report):
  Rs 1,142.02 crore** for 4 STPs (25.80 MLD combined) + 875 km of
  sewer network, plus **Rs 51.10 crore** for 17 septage plants
  (1,022 KLD combined); total **Rs 1,193.14 crore** (excluding land).
  No per-plant split is published, so nothing is attributed to
  STP-PER-011 (Kattappana 1.76 MLD), which is presumably one of the
  four — "presumably" is not attribution.
- **KWA state-wide Sewerage Plan (Preliminary Engineering Report):
  Rs 80,351 crore** (excluding Thiruvananthapuram Corporation area)
  for 534 proposed STPs + 135 septage plants statewide. State-wide;
  nothing attributable to any Periyar plant.

## Sources

- Kerala MPR in NGT OA 673/2018, Mar 2026 (NMCG) — budget source
  for the ten undisclosed rows (no per-plant money in the MPR).
  https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/30_Kerala - MPR March 2026.pdf
- AMRUT portal (MoHUA), Kochi approved projects — Rs 193.319 crore,
  Contract Awarded, for the Elamkulam 5 MLD STP + network project.
  https://amrut.mohua.gov.in/approvedProjects/list/SDYyUVlUNEpGVVhmRGRNSTU0SHRodz09/SWx2a0xUQ1lmTFFVb0tVbDRDb09Bdz09
- KWA PASK project monitoring — Elamkulam AMRUT 2.0
  (EKMAMRUT 2032317065, AS Rs 19,332 lakh, 31 Dec 2027); Elamkulam
  rejuvenation (EKMAMRUT0118684, AS Rs 16.52 crore); Elamkulam
  modifications (AS Rs 0.72 crore); RKI sewerage work
  (EKMRKI032315052, AS Rs 63.91 crore).
  https://pask.kwa.kerala.gov.in/project/summary/agency/OTHER/internal/true/reference/f8b9c9905a91ffd593f4ddc8293eb900h4CGfII
- Urban Acres, "Kochi Urban Water Treatment Expansion Faces Delay As
  Budget Escalates Sharply" (Dec 2025) — IURWTS Rs 1,300 → 1,700 crore.
  https://urbanacres.in/kochi-urban-water-treatment-expansion-faces-delay-as-budget-escalates-sharply/
- cPeriyar, "Pollution Load & Pollution Mapping — Periyar" (NRCD,
  Sep 2025) — Idukki scheme costs (§4.2). File:
  `raw/cperiyar_pollution_load_mapping_periyar_2026.pdf`.
- KWA Sewerage Plan — Rs 80,351 crore state-wide estimate.
  https://kwa.kerala.gov.in/en/sewerage-plan/
- Kerala eTenders / tender aggregators (Nov 2026) — Elamkulam
  17.23-km network tender, Rs 35.42 crore; AInvest (Sep 2026) —
  27-km pipeline agreement, Rs 185 crore. Both secondary; network
  packages only, recorded here for the reconciliation gap above.
