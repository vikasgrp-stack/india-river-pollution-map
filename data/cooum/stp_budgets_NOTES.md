# Cooum — STP budgets — NOTES

Build: `work/stps/build_stps_cooum.py` (run 2026-11-29). Output:
`stp_budgets.csv` — 6 rows, one per plant in `stps.csv`, Ghaggar schema.

## Headline: 0 of 6 plants disclose any budget figure

| | |
|---|---|
| Plants with a published sanctioned cost | **0 / 6** |
| Plants with funds released / utilised published | **0 / 6** |
| Plants with a named contractor | **0 / 6** |
| Plants with award / completion dates published | **0 / 6** |

Every row in `stp_budgets.csv` is `budget_status` = **undisclosed**.
Missing disclosure is itself a finding: the lead source (TN MPR July 2026
§IV) publishes capacity, utilisation, operational status and a general
compliance flag per plant — and no money figure at all. The CPCB 2021
inventory likewise publishes no per-plant cost for any Chennai plant.
No per-plant STP build-cost figure was found in any source consulted, so
none is entered. Nothing here is estimated or apportioned.

## Scheme-level money — recorded here, NEVER as a plant's cost

The following figures are about the Cooum restoration programme as a
whole, not about any of the 6 STP rows. They must not be attached to a
plant, summed into a plant total, or presented as STP build costs.

1. **Integrated Cooum River Eco-Restoration Project — ₹735.08 crore
   administrative sanction.** Chennai Rivers Restoration Trust (CRRT)
   project, ~32 km from the Paruthipattu check dam to the mouth, work
   split among CMWSSB, the Water Resources Department, Greater Chennai
   Corporation, the Directorate of Municipal Administration, rural
   development and the slum board, with CRRT coordinating. Source:
   Spirit of Chennai, "Consultants Sought for a 27.3-km Plan to Clean Up
   the Cooum" (Nov 2026), checked against official sources 24 Nov 2026,
   citing the CRRT project listing. This is the sanction for the whole
   restoration programme (desilting, interception, resettlement, banks,
   etc.), not for any STP.
2. **₹735 crore reported as spent since 2015** (Ground Report, "Restoring
   Chennai's 'Dead' Cooum River faces ongoing challenges", via the
   second-wave verification pass). **Sanctioned vs spent is unresolved:**
   ₹735.08 crore is the administrative sanction and ₹735 crore is also
   reported as spent — the two figures cannot both be taken at face value
   without the underlying sanction/expenditure orders. Recorded as
   reported, not reconciled.
3. **₹604.77 crore sanctioned 13 January 2015** — G.O. (Ms) No. 9,
   Municipal Administration and Water Supply Department — for 60
   short-term sub-projects between 2014-15 and 2016-17 under the same
   Integrated Cooum programme (via Spirit of Chennai, Nov 2026). A
   sub-component of the programme, not a plant budget. The original
   ₹3,833.62 crore restoration plan was pared to ₹1,934.84 crore before
   the ₹604.77 crore sanction (same source).
4. **₹7,500 crore in-principle Union approval under the Urban Challenge
   Fund for Cooum + Adyar + Buckingham Canal** (reported June 2026,
   Bharat Horizon — secondary reporting). **Not verified against a
   primary source; do not use as a dataset figure** until the approval
   document is found. Recorded here only so a future worker knows the
   claim exists.
5. **Koyambedu 45 MLD TTRO plant — ₹396.50 crore construction +
   ₹197.59 crore O&M for 15 years**, awarded to M/s WABAG – IDE
   Consortium (CPCB National Inventory of STPs 2021, §3.4.1). This is a
   **tertiary-treatment reuse plant** attached to the Koyambedu complex
   (product water to SIPCOT industries from 18.12.2019; revenue
   ₹19.67 crore reported). It is NOT the build cost of STP-COO-001 or
   STP-COO-002 or any STP row, and it is not entered in
   `stp_budgets.csv`. The Kodungaiyur TTRO (₹235 crore construction +
   ₹205 crore O&M, M/s BGR Energy Systems) belongs to the Buckingham
   Canal cluster, not the Cooum.

## What a future worker should look for

- The CRRT Integrated Cooum project sanction order(s) and any
  component-wise breakup that names the modular STPs (Chetpet /
  Nungambakkam / Langs Garden) — if a breakup ever publishes a
  per-unit cost, that row can move from "undisclosed" to a disclosed
  figure with the order cited.
- CMWSSB tender/award records for the Koyambedu 60 / 120 MLD units
  (commissioned 2005 / 2014) — no award values were found in this pass.
- The November 2026 CRTCL tender for the 27.3 km Paruthipattu → sea DPR
  (₹9.89 crore for DPR preparation) is a consultancy tender, not an STP
  budget; when the DPR publishes, it may contain the first costed
  per-outfall / per-plant table for the Cooum.

## City-wide / state figures (context only, not Cooum budgets)

- Adyar restoration: ₹744.60 crore administrative sanction (CRRT) — the
  Adyar programme, not the Cooum; recorded here only because the two
  programmes are routinely reported together. Do not add it to any Cooum
  figure.
- TN AMRUT sewerage/septage: 18 projects worth ₹5,670.8 crore created
  289.97 MLD of treatment capacity statewide (via Spirit of Chennai) —
  state-level, no Cooum split published.
