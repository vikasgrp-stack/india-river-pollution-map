# Narmada STP budgets — notes

## What this file is

**52 rows, one per STP (1:1 join on `stp_id` with `stps.csv`). Budgets
disclosed: 0 of 52. Total sanctioned cost at plant level: ₹0 crore.**
Every row is `budget_status` = "undisclosed": no sanctioned cost, funds
released/utilised, contractor, award date or overrun figure is published
for any individual Narmada STP in the sources used. That missing
disclosure is itself the finding — the basin is building or planning
62 physical plants and publishes a per-plant money trail for none of
them, including the 32 operational plants and the 14 under
construction with stated completion dates in 2026-27.

## The scheme-level figures that exist (and why they are NOT in the CSV)

Four money figures exist at scheme or city level. None can be
attributed to a single plant, so none appears in
`sanctioned_cost_crore` for any row; each is explained here.

1. **Rs 14.33 crore sanctioned, Rs 4.85 crore utilised — NRCP
   pollution-abatement scheme for Jabalpur / Hoshangabad
   (UNVERIFIED).** This figure was supplied in the build brief as
   the NRCP Jabalpur/Hoshangabad abatement figure. **It could NOT
   be verified against any published source read for this build:**
   searches of the PIB NRCP project lists, the NGT OA 71/2023
   orders and the state MPRs did not return it, and the Indiastat
   NRCP tables that would carry it are paywalled. It is recorded
   here at scheme level, as the brief requires, but it must be
   treated as **unverified** until a published source (NRCP
   sanction order, PIB release or parliamentary reply) is found.
   It is NOT attributed to any single plant and does NOT appear in
   `stp_budgets.csv`.
2. **Rs 148.82 crore — JNNURM sewerage projects, Jabalpur
   (verified, historical, city-level).** Rajya Sabha Unstarred
   Question 1631 (11-03-2010), Annexure-I: "Jabalpur — Sewerage
   and Sewage Treatment Project Phase-I — approved cost
   Rs 7,801.00 lakh (Rs 78.01 crore)" and "Phase-II — Rs 7,081.00
   lakh (Rs 70.81 crore)", with Additional Central Assistance
   committed of Rs 3,900.50 lakh and Rs 3,540.50 lakh respectively
   (50% each). These are 2010 approvals for the sewerage network
   and treatment works of the Kathonda-era system — they predate
   every plant in the current file except Kathonda itself, and
   they are city-level approvals, not per-plant costs. They are
   recorded here as the only verified per-city money figure found
   for the basin, and are NOT put on any row.
3. **Rs 8.9 crore — bank guarantee submitted, Ankleshwar 14 MLD
   STP (NOT a sanctioned cost).** Gujarat MPR, Jan 2026,
   action-plan table p. 10 (Amalakhadi PRS): the 14 MLD Ankleshwar
   STP row carries "8.9 Cr." under the column "Amount of Bank
   Guarantee submitted (Rs. in crores) & Organization details
   (Gujarat Urban Development Mission)". A bank guarantee is a
   security, not a project cost. It is noted on the Ankleshwar 14
   MLD budget row (STP-NAR-051) and is NOT recorded as a
   sanctioned cost.
4. **World Bank / KfW / AMRUT funding streams (no clean total).**
   The 2015 NGT consultative hearing on the Narmada records that
   the state's long-term plan for STPs in the Narmada towns was to
   be "funded by World Bank, KfW & Amrut" — and the Mar 2026 MPR
   confirms the streams plant by plant (World Bank: Dharampuri,
   Bhedaghat ×5, Nasrullaganj, Maheshwar; KFW: Sendhwa,
   Narsinghpur ×2, Nemawar, Mandla ×2, Hoshangabad, Badwani; ADB:
   Budhni 1.08, Saikheda, Anjad, Barwaha, Sanavad, Dhamnod; AMRUT
   1.0/2.0, SBM 2.0, Vishesh Nidhi for the rest). The hearing's
   own outlay figure is garbled in the record ("Rs. One Crore,
   Twenty Nine Lakhs, Eight Thousand Thirty Eight lakhs") and is
   NOT reproduced here. No per-stream total for the Narmada basin
   is published in any source read.

Two related money figures that are NOT STP budgets and are attached
to no row:

- **Rs 17.22 crore — environmental compensation imposed on 12
  ULBs.** MPPCB Action Taken Report in OA 71/2023, 29/11/2024:
  total EC of Rs 17,22,00,000 imposed on 12 urban local bodies,
  including Nagar Palika Parishad Narmadapuram (Rs 136 lakh) and
  Nagar Parishad Nemawar (Rs 176 lakh), for violation of SWM Rules
  2016 and sewage discharge. This is enforcement money, not
  construction money; it is not a budget for any plant. Noted here
  because it is the only per-town money figure in the OA 71/2023
  record — and because the NGT later directed that EC assessed
  against municipal councils be adjusted against the cost of
  constructing new STPs (Sept 2025 judgement).
- **Rs 1,014.18 crore ring-fenced NGT account (Assam) and similar
  state-level accounts** — not applicable to this basin; no
  equivalent ring-fenced figure for the Narmada states was found
  in the sources read.

## Sources

- Madhya Pradesh MPR in NGT OA 673/2018, Mar 2026 (NMCG) —
  primary; the MPR publishes no per-plant budget figure at all.
  File: `raw/mp_mpr_mar2026.pdf` (+ `.txt`). URL:
  https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/15_Madhya%20Pradesh%20-%20MPR%20March%2026.pdf
- Madhya Pradesh MPR, Nov 2025 / Dec 2022 / Dec 2021 (NMCG) —
  cross-checks; none publishes per-plant budgets. Files:
  `raw/mp_mpr_nov2025.pdf`, `raw/mp_mpr_dec2022.pdf`,
  `raw/mp_mpr_dec2021.pdf` (+ `.txt`).
- Gujarat MPR in NGT OA 673/2018, Jan 2026 (NMCG) — primary for
  the Gujarat rows; publishes no per-plant sanctioned cost (only
  the Ankleshwar bank guarantee, see figure 3 above). File:
  `raw/guj_mpr_jan2026.pdf` (+ `.txt`). URL:
  https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/0_Gujarat%20-%20MPR%20January%20-%202026.pdf
- CPCB National Inventory of Sewage Treatment Plants, Mar 2021 —
  publishes no costs. File: `raw/cpcb_inventory_2021.pdf` (+ `.txt`).
- Rajya Sabha Unstarred Question 1631, 11-03-2010, Annexure-I
  (sansad.in) — figure 2 above. File:
  `raw/rajya_sabha_jnnurm_au1631.html`.
- NGT OA 71/2023(CZ) orders (02/12/2024 via India Environment
  Portal; Sept 2025 judgement as reported) — EC figure and the
  EC-against-STP-cost direction. No local raw copy.

`budget_source_url` on every MP row is the Mar 2026 MP MPR on the
NMCG site; on every Gujarat row, the Jan 2026 Gujarat MPR; on the
Nandurbar row, the CPCB inventory PDF. (`budget_as_of` follows the
row's `as_of`: 2026-03 for MP, 2026-01 for Gujarat, 2021-03 for
Nandurbar, 2022-12 for the two legacy Jabalpur rows, 2025-09 for
the Mandla old row.)

## Method

- `project_name` is filled only where the MPR names a scheme:
  AMRUT 1.0, AMRUT 2.0, World Bank, KFW, ADB, Vishesh Nidhi,
  SBM 2.0, Gujarat Urban Development Mission. The Gujarat
  operational plants (Rajpipla, Ankleshwar 22.5, Bharuch, Karjan,
  Dabhoi, Karjan-2) and Nandurbar have no scheme name in their
  sources, so their `project_name` is blank; so are the two legacy
  Jabalpur rows (the Dec 2022 MPR's remarks column says only
  "Existing") and the Mandla old row.
- `status` mirrors `operational_status` from `stps.csv`.
- Nothing was estimated, split or apportioned: the Rs 14.33 cr
  NRCP figure was NOT attributed to Jabalpur or Hoshangabad, the
  Rs 148.82 cr JNNURM figure was NOT divided across Jabalpur's
  plants, the Rs 8.9 cr bank guarantee was NOT recorded as a
  sanctioned cost, and the 124 MLD Jabalpur AMRUT 2.0 programme
  carries no cost at all.
- The MPRs' "scheme" column is a funding stream, not a cost: a
  plant listed as "KFW" or "World Bank" has a funder named and no
  amount published. Naming the funder is not disclosing the money.

## Biggest gaps

- Zero per-plant financial disclosure across the whole file,
  including for the 32 operational plants and the 14 plants under
  construction with stated completion dates in 2026-27.
- No contractor names anywhere — not even for Hoshangabad 21 MLD,
  where the NGT records that "the contractor has stopped work
  after July 14, 2022", or for Maheshwar 4.19 MLD, whose contract
  was terminated on 06/09/2024, or for Sanavad 5.58 MLD, whose ADB
  contract was foreclosed. The terminations are on the record; the
  contractors' names are not.
- No funds-released vs utilised figures, so no money trail can be
  checked for any plant; the Rs 14.33 / Rs 4.85 crore NRCP figure
  (figure 1) is the only released/utilised pair in the picture and
  it is unverified.
- The next check that would change this file: a published DPR,
  sanction order or tender document for any individual plant — the
  Hoshangabad 21 MLD KfW project (contract terminated, re-tendered)
  and the Jabalpur AMRUT 2.0 programme (11 plants, 124 MLD, tender
  in progress) are the most likely to have one — or a published
  NRCP sanction order confirming or correcting the Rs 14.33 /
  Rs 4.85 crore figure.
