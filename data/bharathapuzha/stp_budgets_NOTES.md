# Bharathapuzha — STP budgets — NOTES

Build: `work/stps/build_stps_bharathapuzha.py` (run 2026-11-29). Output:
`stp_budgets.csv` — 3 rows, 1:1 with `stps.csv` on `stp_id`.

## Headline numbers

- **Disclosed: 0 of 3 rows.** No sanctioned cost, funds released/utilised
  or contractor cost is published for any Bharathapuzha plant in any
  source consulted.
- **Undisclosed: 3 of 3 rows.** Missing disclosure is itself a finding.
- **Funds released: published for no plant.** Funds utilised: published
  for no plant.
- **Contractors published for no plant as a works contractor** — IMPACT
  Kerala Ltd is recorded for Ottappalam as the implementing agency per
  the MPR, which is not necessarily the works contractor, and is
  qualified as such in the CSV.

## The 3 undisclosed rows

- **STP-BHA-001 FSTP at Yakkara, Palakkad Municipality (AMRUT-1.0).**
  No sanctioned cost, funds released/utilised, contractor or award date
  in any MPR (Dec 2025 / Feb 2026 / Mar 2026) or in CPCB 2021. The Dec
  2025 MPR records the inauguration on 27/10/2025 but gives no
  commissioning date as such (electrical connection and additional works
  were still pending), so `actual_completion` is left blank rather than
  dated to the inauguration.
- **STP-BHA-002 STP for Municipal Buildings, Palakkad Municipality
  (AMRUT-2.0).** No money figure of any kind. The Mar 2026 MPR records
  "AS to be issued" — no administrative sanction exists yet to carry a
  cost. The DPR is being prepared by a DBOT contractor (Dec 2025 MPR);
  the contractor is not named.
- **STP-BHA-003 STP at Ottappalam Municipality.** No sanctioned cost,
  funds released/utilised or award date in any MPR or in CPCB 2021.
  Scheduled completion 30.06.2026 is the MPR's "Timeline of
  Completion", identical in Feb and Mar 2026. No overrun is recorded:
  no sanction-vs-actual comparison exists in the sources.

## AMRUT check (run, found nothing attributable)

The AMRUT approved-projects list (MoHUA portal, checked 2026-11-29)
for Ottappalam Municipality lists only water-supply and water-body
rejuvenation projects (e.g. UWSS augmentation ₹10.75 crore, SWAP-3
water supply ₹3.03 crore, Perumkulam/Valiyakulam renovation ~₹1 crore
each) — **no STP project**. No AMRUT cost was therefore entered for
Ottappalam. A KWA PASK search likewise returned only a water-supply
project for Ottapalam (leak rectification, ₹10 lakh). If a future
worker finds an AMRUT/KWA sanction for the Ottappalam STP, record it
here with the project code.

## Unattributed money figures (recorded, not entered as sanctions)

- **KWA Sewerage Plan (PER, base year 2023): ₹80,351 crore** for 534
  STPs + 135 septage plants statewide — a proposal for funds, not a
  sanction, and scheme-level only. NOT attributed to any row.
- **Kerala Jal Hi Amrit (AMRUT 2.0) incentive, G.O.(Rt) No.1200/2026/
  LSGD dated 29.06.2026: ₹3.88 crore** released as the second
  instalment of the Jal Hi Amrit incentive for 12 eligible STPs/UWTPs
  statewide (₹3.43 crore corporations + ₹45 lakh municipalities, 100%
  central share). It is a statewide incentive pool for 12 plants, not a
  per-plant sanction for any Bharathapuzha plant, and no Bharathapuzha
  plant is named in the order as reported — NOT entered against any row.
  (Seen via a 01.07.2026 social-media post reproducing the order; the
  order itself was not read in full.)

## Budget sources

- Kerala MPR in NGT OA 673/2018, **Mar 2026** (NMCG) — §III STP tables
  (no money figures for any plant). `raw/kerala_mpr_mar2026.pdf`.
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/30_Kerala -
  MPR March 2026.pdf`
- Kerala MPR in NGT OA 673/2018, **Feb 2026** (NMCG) — cross-check.
  `raw/kerala_mpr_feb2026.pdf`.
- Kerala MPR in NGT OA 673/2018, **Dec 2025** (NMCG) — cross-check.
  `raw/kerala_mpr_dec2025.pdf`.
- CPCB National Inventory of Sewage Treatment Plants, Mar 2021 —
  no cost figures for any Bharathapuzha plant. `raw/cpcb_inventory_2021.pdf`.
- AMRUT approved-projects list (MoHUA portal), Ottappalam Municipality
  — water-supply/water-body projects only, no STP.
  `https://amrut.mohua.gov.in/approvedProjects/list/SDYyUVlUNEpGVVhmRGRNSTU0SHRodz09/MTl2VGd2NFdmVFFhQ3ZISkZON2g1Zz09`
- KWA PASK project monitoring — Ottapalam water-supply project only.
  `https://pask.kwa.kerala.gov.in/project/profile/reference/817fa9146e77f93396b5b4a108f58cfahoONeIQ`
- Kerala Water Authority, Sewerage Plan (PER, base year 2023) —
  ₹80,351 crore scheme-level figure. `https://kwa.kerala.gov.in/en/sewerage-plan/`
