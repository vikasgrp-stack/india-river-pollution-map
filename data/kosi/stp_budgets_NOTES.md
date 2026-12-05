# Kosi — STP budgets — NOTES

Build: `work/stps/build_stps_kosi.py` (run 2026-11-28). Output:
`stp_budgets.csv` — 3 rows, 1:1 with `stps.csv` on `stp_id`.

## Headline numbers

- **Disclosed: 1 of 3 rows — Rs 57.09 crore sanctioned** (Supaul).
- **Undisclosed: 2 of 3 rows** — no per-plant sanctioned cost, funds
  released/utilised or contractor published in any source consulted.
  Missing disclosure is itself a finding.
- The Rs 57.09 crore is the **original sanction** for the one
  under-construction plant in the file. No revised sanction is published
  for it.
- **Funds released: published for no plant.** Funds utilised: published
  for one plant only — Supaul Rs 0.0 crore (the Bihar MPR Jan 2026 project
  table's "financial progress" column).
- **Contractors published for one plant only** — Supaul (M/s SG
  Construction & M/s SN Invirotech Pvt. Ltd. (JV)).
- **DPR-stage estimates published for the other two plants total
  Rs 149.74 crore** (Saharsa Rs 123.23 crore + Madhepura Rs 26.51 crore).
  These are **estimates, not sanctions** — they are NOT entered as
  `sanctioned_cost_crore` and NOT counted in the Rs 57.09 crore disclosed
  total. Counting them would present unapproved DPR numbers as committed
  money.

## The one disclosed row (in detail)

- **STP-KOS-001 Supaul I&D STP 12.1 MLD — Rs 57.09 crore sanctioned.**
  NMCG project table (Bihar MPR Jan 2026) #13: sanctioned Rs 57.09 crore
  (AA 07.09.2022); contract price Rs 73.97 crore; LoA issued 22.10.2024,
  agreement done; completion per agreement/projected by BUIDCo 4.05.2026;
  physical progress 08% in the project table (10.00% in the same MPR's
  summary table — see stps_NOTES.md conflict #1); financial progress
  Rs 0.0 crore (recorded as funds utilised). Contractors: "M/s SG
  Construction & M/s SN Invirotech Pvt. Ltd. (JV)" in the MPR. The same
  sanction and contract figures appear unchanged in the Feb–Mar 2025 and
  Sep 2025 MPR project tables (Sep 2025: 06% progress, financial 0.0
  crore). Scheduled completion in the budget file is the agreement date
  4.05.2026 — at 8–10% progress in Jan 2026 that date looks unachievable;
  the MPR's summary table expects OCT-2026 instead (recorded as an
  alternate in stps_NOTES.md). Award date in the budget file is the LoA
  date 22.10.2024; no agreement-signing date is published. No
  funds-released figure published.
- **Contract vs sanction.** The contract price (Rs 73.97 crore) exceeds
  the sanction (Rs 57.09 crore) by Rs 16.88 crore. This is NOT entered as
  a cost overrun: the MPR does not split the Supaul contract into capital
  vs O&M, and the excess may be O&M (cf. Hajipur in the Gandak file, where
  the contract price explicitly included Rs 75.35 crore of O&M). The gap
  is recorded here, not labelled.

## The 2 undisclosed rows

- **Saharsa (STP-KOS-003) and Madhepura (STP-KOS-002).** No sanctioned
  cost, funds released/utilised, contractor or date is published for either
  in any MPR — the DPR tables carry capacity and a cost *estimate* only.
  The MoHUA AMRUT portal list was checked for Saharsa (see AMRUT method
  below) — it lists no sewerage/septage project. Madhepura is not an
  AMRUT ULB (no entry in the portal's Bihar ULB index), so no AMRUT list
  exists for it. No scheduled completions are published for either (the
  DPR tables carry no dates; both DPRs are returned, not approved).

## DPR-stage estimates (recorded, not used as sanctions)

- **Saharsa I&D Works and STP — estimate Rs 123.23 crore** (18.69 MLD).
  Bihar MPR Jan 2026 DPR table #2; identical in Feb–Mar 2025, Jul 2025
  and Sep 2025. The Sep 2025 MPR adds that the DPR was returned
  27.02.2025 and sent to BUIDCo for compliance vide BGCMS letter no.88
  dated 10.03.25. The estimate is ~2.7× Madhepura's per-MLD cost
  (Rs 6.59 crore/MLD vs Rs 2.47 crore/MLD) — the MPR gives no breakdown
  and no explanation; the gap is flagged, not resolved. (Saharsa's figure
  is the largest single-project number in this file and it is the least
  certain — an unapproved DPR estimate for a returned DPR.)
- **Madhepura I&D Works and STP — estimate Rs 26.51 crore** (10.73 MLD).
  Bihar MPR Jan 2026 DPR table #4; identical in all four vintages.
  Returned 27.02.2025, BUIDCo compliance letter no.85 dated 10.03.25
  (Sep 2025 MPR).

## Excluded towns' budget figures (for the future Mahananda file)

These are **not** in `stp_budgets.csv` — their towns drain to the
Mahananda, not the Kosi — but the figures are published and are recorded
here so the Mahananda worker does not have to re-derive them:

- **Katihar I&D and STP 55.50 MLD (2 STPs: 35 + 20.5 MLD) — sanctioned
  Rs 356.99 crore.** Bihar MPR Jan 2026 project table #2
  (sanctioned-but-not-started): sanctioned 356.99 (AA 15.10.2024); sewer
  network 15.67 km; "Technical Bid Evaluation Report submitted by State,
  pending at NMCG". No contractor, funds or completion date published.
  (Jul 2025 MPR: "Pre bid query received. Query is prepared."; Sep 2025
  MPR: "Last date of bid submission on 12.08.2025.")
- **Jogbani I&D and STP 4.25 MLD — DPR estimate Rs 116.68 crore.** Bihar
  MPR Jan 2026 DPR table #9: "DPR Submitted to NMCG". Estimate only, not
  a sanction.
- **Kishanganj I&D and STP 20.71 MLD — DPR estimate Rs 114.87 crore.**
  Bihar MPR Jan 2026 DPR table #3; same "low priority stretches
  (Non-Ganga Town)" return as Saharsa/Madhepura. Estimate only.
- **Khagaria I&D and STP — no capacity, no cost** in the Jan 2026 MPR
  ("DPR will be finalised"). CPCB 2021's 4.5 MLD Wetland row at bid stage
  carries no cost figure either. Nothing to carry forward.

## AMRUT portal method (Son method)

- State index `https://amrut.mohua.gov.in/approvedProjects/state` →
  per-state ULB index
  `https://amrut.mohua.gov.in/approvedProjects/ulb/<state-code>` →
  per-ULB list
  `https://amrut.mohua.gov.in/approvedProjects/list/<state-code>/<ulb-code>`.
  State code for Bihar `em9PM2lZUE1UYXNpQzZGNExNK2t3Zz09` (from the Son
  build's saved ULB index, read-only; copy in `raw/amrut_ulb_BIHAR.html`
  — 32 ULBs).
- 2 ULB list pages fetched 2026-11-28 (both HTTP 200) and saved in
  `raw/amrut_<town>_list.html`: Saharsa, Katihar.
- **Neither list contains a Sewerage/Septage project.** Saharsa lists only
  "Water Supply Project Phase II, Saharsa Municipal Corporation"; Katihar
  lists only "Water Supply Project at Municipal Corporation Katihar".
  Both are evidence of absence for sewerage, NOT STP costs.
- **Supaul and Madhepura have no entry in the portal's Bihar ULB index**
  (the 32 ULBs are Ara, Aurangabad, Begusarai, Bettiah, Bhagalpur,
  Biharsharif, Bodh Gaya, Buxar, Chapra, Dalmiya Nagar (Dehri), Danapur,
  Darbhanga, Gaya, Ghoghardiha, Hajipur, Jamalpur, Jehanabad, Jhanjharpur,
  Katihar, Khagaria, Kishanganj, Lakhisarai, Motihari, Munger, Muzaffarpur,
  Patna, Purnia, Saharsa, Samastipur, Sasaram, Sitamarhi, Siwan) — so no
  AMRUT list exists for either town.
- Katihar's AMRUT check matters for the exclusion record: the town's
  55.50 MLD project is an NMCG tender-stage project with no AMRUT
  component listed.

## Budget sources

- Bihar MPR Jan 2026 (NMCG) project table and DPR table —
  `raw/bihar_mpr_jan2026.pdf` — Supaul (and the excluded Katihar/Jogbani/
  Kishanganj figures above).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/40_Bihar -
  MPR January 2026.pdf`
- Bihar MPR Sep 2025 (NMCG) — cross-check on Supaul progress and the DPR
  return dates. `raw/bihar_mpr_sep2025.pdf`
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/13_Bihar -
  MPR September 2025.pdf`
- Bihar MPR Jul 2025 (NMCG) — cross-check (Supaul 0.00%).
  `raw/bihar_mpr_jul2025.pdf`
- Bihar MPR Feb–Mar 2025 (NMCG) — cross-check (Supaul sanction/contract;
  Saharsa/Madhepura estimates). `raw/bihar_mpr_feb-mar2025.pdf`
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/53_Bihar -
  MPR Feb-March 2025.pdf`
- MoHUA AMRUT portal approved-project lists — Saharsa, Katihar (and the
  non-attribution above). URL pattern:
  `https://amrut.mohua.gov.in/approvedProjects/list/<state>/<ulb>`
  (state/ULB codes in the Son build's saved `amrut_ulb_BIHAR.html`, copy
  in `raw/`).
- CPCB National Inventory of Sewage Treatment Plants, Mar 2021 — no cost
  figures for any Kosi town (no Kosi rows at all); see
  `raw/cpcb_2021_bihar_note.txt`.
