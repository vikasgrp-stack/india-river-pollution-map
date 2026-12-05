# Gandak — STP budgets — NOTES

Build: `build_stps_gandak.py` (run 2026-11-28). Output: `stp_budgets.csv` —
4 rows, 1:1 with `stps.csv` on `stp_id`.

## Headline numbers

- **Disclosed: 1 of 4 rows — Rs 305.19 crore sanctioned** (Hajipur).
- **Undisclosed: 3 of 4 rows** — no per-plant sanctioned cost, funds
  released/utilised or contractor published in any source consulted.
  Missing disclosure is itself a finding.
- The Rs 305.19 crore is the **original sanction** for the one built /
  under-construction plant in the file. The same MPR table carries a
  **revised sanction of Rs 385.09 crore** — recorded as an alternate
  below, not added to the total. Counting the revised figure instead,
  the disclosed total would be Rs 385.09 crore.
- **Funds released: published for no plant.** Funds utilised: published
  for one plant only — Hajipur Rs 312.54 crore (the Bihar MPR Jan 2026
  project table's "financial progress" column).
- **Contractors published for one plant only** — Hajipur (Toshiba
  (JV) / Toshiba Water Solutions Pvt. Ltd.).

## The one disclosed row (in detail)

- **STP-GAN-004 Hajipur Sewerage Network and STP 22 MLD — Rs 305.19
  crore sanctioned.** NMCG project table (Bihar MPR Jan 2026) #5:
  sanctioned Rs 305.19 crore (AA 03-05-2018); contract price
  Rs 316.28 crore (capital 240.83 + O&M 75.35); contract signed
  03.07.2021; completion per agreement 02.07.2023; physical progress
  93.05%, financial progress Rs 312.54 crore (recorded as funds
  utilised). Contractor: "Toshiba (JV)" in the MPR; the Toshiba Water
  Solutions press release confirms TWS concluded the contract with
  BUIDCo for the Hajipur STP, including 15 years' O&M — the row
  carries the full firm name with the MPR abbreviation noted. The
  Feb–Mar 2025 MPR gives the same sanction/contract figures with
  financial progress Rs 307.02 crore and physical progress 94.50% —
  the Jan 2026 figures are used as the newest (see the progress
  conflict in stps_NOTES.md). No funds-released figure published.
  Scheduled completion in the budget file is the agreement date
  02.07.2023 — passed, and the Jan 2026 MPR lists no revised date.

## Unresolved budget figures (recorded, not used)

- **Hajipur: Rs 385.09 crore (revised sanction).** The same Bihar MPR
  project-table row carries "Revised 385.09 Cr." alongside the
  Rs 305.19 crore sanction. The revision is not dated and no document
  found explains it; the original sanction is used as the
  `sanctioned_cost_crore` figure and the revised figure is recorded
  here as an alternate. Note the financial progress (Rs 312.54 crore)
  exceeds the original sanction — consistent with work proceeding
  against the revised sanction.
- **Hajipur: Rs 231.67 crore (MoHUA AMRUT portal).** The AMRUT portal
  approved-project list for Hajipur (verified by direct fetch,
  2026-11-28; HTML copy in `raw/amrut_hajipur_list.html`) lists
  "Sewerage Network & STP Project Hajipur Nagar Parishad",
  Sewerage/Septage, Rs 231.67 crore, Milestone "NIT Issued". This does
  not reconcile with the NMCG sanction (305.19), the revised sanction
  (385.09) or the contract price (316.28). It may be the pre-revision
  approved cost at NIT stage, or the AMRUT 2.0 DPR-stage component
  for Hajipur (the Bihar MPR's 17-project DPR list, Rs 5,195.360 crore
  for 297.8 MLD, includes Hajipur with no per-town split). It is
  recorded here only and is NOT attributed to the Hajipur budget row:
  the NMCG MPR is the authoritative project record and the AMRUT
  figure's basis is unpublished. If a document reconciles the two,
  revisit.
- **Hajipur contract-price arithmetic.** Capital 240.83 + O&M 75.35 =
  316.18, against the stated contract price of 316.28 — a Rs 0.10
  crore rounding difference in the source; the stated 316.28 is used.

## The 3 undisclosed rows

- **Chhitauni, Khadda, Dudahi (UP SBM 2.0 rows: STP-GAN-001–003).**
  No cost is published for any of them in the UP MPR — Annexure-3B
  carries capacity and DPR status only. The MoHUA AMRUT portal lists
  were checked for Khadda and Chhitauni (see AMRUT method below) —
  neither lists a sewerage/septage project. Dudahi is not an AMRUT
  ULB (no entry in the portal's Uttar Pradesh ULB index), so no AMRUT
  list exists for it. No scheduled completions are published for any
  of the three (Annexure-3B carries no dates).

## Excluded towns' budget figures (for the future Burhi Gandak file)

These are **not** in `stp_budgets.csv` — their towns drain to the
Burhi Gandak, not the Gandak — but the figures are published and are
recorded here so the Burhi Gandak worker does not have to re-derive
them:

- **Motihari I&D and STP 23 MLD — sanctioned Rs 149.15 crore.**
  Bihar MPR Jan 2026 project table #15: sanctioned 149.15 (AA
  24.01.2023); contract price Rs 106.73 crore; LoA issued 26.12.2024,
  agreement executed 22.04.2025; completion 21.10.2027. Contractors:
  M/s Satish Kr. and Co. / M/s EMS Ltd. (JV). No funds
  released/utilised published.
- **Bettiah I&D Works and STP 33 MLD — DPR estimate Rs 351.92
  crore.** Bihar MPR Jan 2026 DPR table #8 (and Feb–Mar 2025 DPR
  table #8): estimated cost Rs 351.92 crore; DPR submitted to NMCG,
  returned by NMCG "with some observations because of low priority
  stretches. (Non-Ganga Town)" (Jan 2026). This is a DPR-stage
  ESTIMATE, not a sanctioned cost. No contractor, funds or dates
  published.
- **Raxaul I&D and STP 12 MLD (2 STPs: 7 + 5 MLD) — sanctioned
  Rs 62.1 crore.** Bihar MPR Jan 2026 project table #17: sanctioned
  62.1 (AA 23.01.2024); contract price Rs 76.45 crore; agreement
  08.04.2025; completion 07.01.2027. Contractor: M/s Iron Triangle
  Limited, Ahmedabad. Survey and soil-test work completed; NOC not
  received "due to CWJC No-3343 of 2025, Amarnath & other vs State of
  Bihar". No funds released/utilised published.
- **Muzaffarpur 16 MLD (under tender).** Jan 2026 MPR tender table
  #5: NIT issued 03 Jan 2026, bid submission due 16.02.2026. No cost
  published in the MPR table. (The Jul 2025 MPR Annexure-VI carried
  a separate "Muzzafarpur STP 53 MLD, Ongoing under AMRUT & SMART
  city" — the relationship between the 53 MLD and 16 MLD figures is
  unresolved; both are recorded here, neither used.)

## AMRUT portal method (Son method)

- State index `https://amrut.mohua.gov.in/approvedProjects/state` →
  per-state ULB index
  `https://amrut.mohua.gov.in/approvedProjects/ulb/<state-code>` →
  per-ULB list
  `https://amrut.mohua.gov.in/approvedProjects/list/<state-code>/<ulb-code>`.
  State codes are opaque double-base64-style tokens (Bihar
  `em9PM2lZUE1UYXNpQzZGNExNK2t3Zz09`, UP
  `Mkpod0Z2NTM2K2pUN1VvMTdEU2czdz09` — both from the Son build's saved
  ULB indexes, read-only).
- 5 ULB list pages fetched 2026-11-28 (all HTTP 200) and saved in
  `raw/amrut_<town>_list.html`: Hajipur, Khadda, Chhitauni,
  Maharajganj, Ramkola.
- **Only one of the 5 lists contains a Sewerage/Septage project:**
  Hajipur (Rs 231.67 crore, NIT Issued — see the unresolved figure
  above). The other four contain only Water Supply projects (and, for
  Hajipur, a Water Supply Phase-III at Rs 149.5594 crore, Contract
  Awarded — evidence of absence for sewerage, NOT an STP cost).
  Notable non-sewerage figures: Khadda water supply scheme 13.6161,
  Contract Awarded; Chhitauni water supply (overhead tank, pump house,
  tube well, distribution system) 25.76, Contract Awarded; Maharajganj
  NPP water supply scheme 57.384502, Contract Awarded; Ramkola water
  supply re-organisation scheme 18.24, Contract Awarded.
- **Dudahi, Sonauli, Nautanwa, Nichlaul, Bariyarpur, Lar and Gaura
  Barhaj** have no entry in the portal's Uttar Pradesh ULB index, so
  no AMRUT list exists for them. (Maharajganj and Ramkola lists were
  fetched because those towns are in the index — both towns are
  excluded from this file on drainage grounds, but their lists confirm
  no sewerage project exists for either.)

## Budget sources

- Bihar MPR Jan 2026 (NMCG) project table — `raw/bihar_mpr_jan2026.pdf`
  — Hajipur (and the excluded Motihari/Raxaul figures above).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/40_Bihar -
  MPR January 2026.pdf`
- Bihar MPR Feb–Mar 2025 (NMCG) project table and DPR table —
  `raw/bihar_mpr_feb-mar2025.pdf` — Hajipur (older vintage), Bettiah
  DPR estimate.
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/53_Bihar -
  MPR Feb-March 2025.pdf`
- Bihar MPR Sep 2025 (NMCG) — cross-check on Hajipur's stalled
  progress. `raw/bihar_mpr_sep2025.pdf`
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/13_Bihar -
  MPR September 2025.pdf`
- MoHUA AMRUT portal approved-project lists — Hajipur (and the
  non-attribution above). URL pattern:
  `https://amrut.mohua.gov.in/approvedProjects/list/<state>/<ulb>`
  (state/ULB codes in the Son build's saved `amrut_ulb_<STATE>.html`).
- UP MPR Sep 2024 (NMCG) — UP rows (no costs).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/9_Uttar
  Pradesh - MPR September 2024.pdf`
- Toshiba Water Solutions press release — Hajipur contractor
  corroboration. `raw/toshiba_hajipur_stp.html`
  URL: `https://magazine.watertoday.org/news/national/toshiba-water-solutions-receives-a-contract-for-stp-project-in-bihar`
