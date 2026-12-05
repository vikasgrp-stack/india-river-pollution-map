# Adyar — STP budgets — NOTES

Build: `work/stps/build_stps_adyar.py` (run 2026-11-29). Output:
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
inventory likewise publishes no per-plant cost for any Nesapakkam plant.
No per-plant STP build-cost figure was found in any source consulted, so
none is entered. Nothing here is estimated or apportioned.

## Scheme-level money — recorded here, NEVER as a plant's cost

The following figures are about the Adyar restoration programme as a
whole, not about any of the 6 STP rows. They must not be attached to a
plant, summed into a plant total, or presented as STP build costs.

1. **Adyar River Restoration Project — ₹744.60 crore administrative
   sanction.** Government of Tamil Nadu, via the Chennai Rivers
   Restoration Trust (CRRT) project (42 km, origin to mouth). Source:
   Spirit of Chennai, "Adyar and Cooum Restoration in Chennai"
   (18 Oct 2026), checked against official sources, citing the CRRT
   project listing. This is the sanction for the whole restoration
   programme (desilting, interception, resettlement, banks, etc.), not
   for any STP.
2. **₹2,371 crore principal approval; ₹1,001 crore sanctioned in phase-1
   for Cooum + Adyar works** — stated in the TN MPR July 2026 itself
   (the lead source, § on action plans): "For rejuvenating Cooum, Adyar
   and Buckingham Canal the Government of Tamil Nadu has issued principal
   approval for Rs. 2371 crore. Accordingly, the Government of Tamil Nadu
   has sanctioned Rs.1001 crore in phase - 1 to carry-out improvement
   works in Cooum and Adyar Rivers and the works have been completed
   except for a few." A three-river / two-river programme figure, not an
   Adyar-only figure and not a plant budget. No Adyar-only split of the
   ₹1,001 crore is published in the MPR.
3. **G.O.(Ms) No.50, Municipal Administration and Water Supply (MW)
   department, dated 14.03.2024** — administrative and financial sanction
   for the restoration of the Adyar River in "Hybrid Annuity Model" by
   carrying out pollution abatement works (TN MPR July 2026). The MPR
   gives the G.O. number and date but **no amount**; preliminary works
   initiated. Do not attach an amount to this G.O. without the order.
4. **CRRT 56 short-term sub-projects, ₹555.46 crore** — Phase-III Adyar
   River restoration, origin to mouth, for plugging sewage outfalls
   (NGT (SZ) order 30.03.2022, recording the CRRT Board approval).
   Of these, 14 sub-projects were to be implemented by CMWSSB and
   administrative sanction was accorded vide G.O.(Ms) No.72 dated
   12.07.2017 for **₹123.19 crore**. The 14 CMWSSB works comprised
   7 interception/diversion works and 7 modular STPs — but **no
   per-unit cost breakup is published**, so no part of the ₹123.19 crore
   (or the ₹555.46 crore) can be attached to the Todd Hunter Nagar or
   Kotturpuram rows, or to any other plant row.
5. **Adyar PPP restoration project (CRRT status report filed 16 Apr 2026,
   via India Environment Portal)** — interception/diversion of 605 wet
   outfalls, 89 km trunk sewer on both banks, **14 STPs of 110 MLD**,
   4 parks and plantations; 6 months development + 30 months construction
   + 15 years O&M; PPP concession between Chennai Rivers Transformation
   Company and concessionaire **P&C Adyar Water Projects Pvt Ltd**.
   No project cost is published in the sources consulted. These 14 STPs
   are PROPOSED new plants, not the 6 existing rows — do not merge the
   lists, and do not treat the concessionaire as the operator of the
   existing Nesapakkam / CRRT plants.
6. **₹7,500 crore in-principle Union approval under the Urban Challenge
   Fund for Cooum + Adyar + Buckingham Canal** (reported June 2026,
   Bharat Horizon — secondary reporting). **Not verified against a
   primary source; do not use as a dataset figure** until the approval
   document is found. Recorded here only so a future worker knows the
   claim exists. (Same figure is recorded in the Cooum budgets notes.)

## Other money claims seen — recorded, not reconciled

- **₹1,500 crore Adyar River Restoration and Resettlement Project**
  (Adyar Times, press report) — a press-reported project figure that is
  not reconciled with the ₹744.60 crore administrative sanction above.
  Recorded as reported, not reconciled; do not use as a dataset figure.
- **₹10 crore Amazon Adyar watershed project** (aboutamazon.com) — a
  corporate water-replenishment investment, including a modular STP on
  the Buckingham Canal at Kotturpuram; a private CSR project, not a
  government STP budget, and not one of the 6 rows.

## What a future worker should look for

- The CRRT Adyar project sanction order(s) and any component-wise breakup
  that names the modular STPs (Todd Hunter Nagar / Kotturpuram) or the
  Nesapakkam TTUF — if a breakup ever publishes a per-unit cost, that
  row can move from "undisclosed" to a disclosed figure with the order
  cited. The G.O.(Ms) No.72 / ₹123.19 crore file (14 CMWSSB sub-projects,
  7 modular STPs) is the most likely place a per-unit figure would appear.
- CMWSSB tender/award records for the Nesapakkam 40 / 54 MLD units
  (commissioned 2006 / 2014) and the 50 MLD unit — no award values were
  found in this pass.
- The Adyar PPP concession agreement (Chennai Rivers Transformation
  Company ↔ P&C Adyar Water Projects Pvt Ltd) — when published, it may
  carry the first costed per-STP table for the 14 proposed plants. Those
  are new rows, not these 6.

## City-wide / state figures (context only, not Adyar budgets)

- Cooum restoration: ₹735.08 crore administrative sanction (CRRT) — the
  Cooum programme, not the Adyar; recorded here only because the two
  programmes are routinely reported together. Do not add it to any Adyar
  figure. (₹735 crore is also reported as spent since 2015 — sanctioned
  vs spent unresolved; see `data/cooum/stp_budgets_NOTES.md`.)
- TN AMRUT sewerage/septage: 18 projects worth ₹5,670.8 crore created
  289.97 MLD of treatment capacity statewide (via Spirit of Chennai) —
  state-level, no Adyar split published.
