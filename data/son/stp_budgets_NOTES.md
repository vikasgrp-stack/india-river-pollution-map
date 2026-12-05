# Son (Sone) — STP budgets — NOTES

Build: `build_stps_son.py` (run 2026-11-28). Output: `stp_budgets.csv` —
49 rows, 1:1 with `stps.csv` on `stp_id`.

## Headline numbers

- **Disclosed: 5 of 49 rows — Rs 304.29 crore** (63.89 + 42.25 + 43.56 +
  50.19 + 104.40).
- **Undisclosed: 44 of 49 rows** — no per-plant sanctioned cost, funds
  released/utilised or contractor published in any source consulted.
  Missing disclosure is itself a finding.
- The Rs 304.29 crore is **not** a like-for-like total of STP-alone
  sanctioned costs. It mixes: two NMCG sanctioned costs for plants under
  construction (Dehri 63.89, Daudnagar 42.25), one NMCG sanctioned cost
  for a completed plant (Maner 43.56), one DPR-stage **estimate** for a
  proposed plant (Arwal 50.19), and one **whole sewage master plan**
  cost covering 3 STPs plus the sewer network (Ambikapur 104.40).
  Counting only sanctioned NMCG costs for built/under-construction
  plants: **Rs 149.70 crore** (63.89 + 42.25 + 43.56).
- **Funds released: published for no plant.** Funds utilised: published
  for two plants only — Dehri Rs 7.45 crore and Maner Rs 43.49 crore
  (both from the Bihar MPR Feb–Mar 2025 project table's "financial
  progress" column).
- **Contractors published for two plants only** — Daudnagar (VC Project
  & Infra / OSIS EPC Solution JV) and Maner (SIMA Labs / A K Contractor
  JV). No contractor found for Dehri, Shahdol, Ambikapur or the Singrauli
  municipal plants.

## The five disclosed rows (in detail)

- **STP-SON-029 Ambikapur STP 3 (16 MLD) — Rs 104.40 crore.**
  MoHUA AMRUT portal approved-project list for Ambikapur (verified by
  direct fetch, 2026-11-28; HTML copy in `raw/amrut_ambikapur_list.html`):
  "Ambikapur Sewage Master Plan", Sewerage/Septage, Rs 104.40 crore,
  Milestone "Contract Awarded". This is the WHOLE sewage master plan
  cost (3 STPs totalling 32 MLD + sewer network), not the 16 MLD STP
  alone. Scheduled completion Oct 2027 is computed from the CG MPR's ETC
  of 27 months from contract award (work order 23/07/2025). No per-plant
  cost, funds released/utilised or contractor published.
- **STP-SON-046 Dehri-on-Sone 21 MLD — Rs 63.89 crore sanctioned.**
  NMCG project table (Bihar MPR Feb–Mar 2025) #9: sanctioned Rs 63.89
  crore (AA 01-12-2021), agreement 14.09.2023, physical progress 15% at
  that date, financial progress Rs 7.45 crore (recorded as funds
  utilised). PIB release 29 Oct 2021 (38th NMCG EC): the 21 MLD is
  3 STPs (11 + 7 + 3 MLD) at an estimated cost of Rs 63.89 crore
  including 15 years O&M. No contractor name published.
- **STP-SON-047 Daudnagar 10.5 MLD — Rs 42.25 crore sanctioned.**
  NMCG project table (Bihar MPR Feb–Mar 2025) #16: sanctioned Rs 42.25
  crore (AA 24-01-2023); contract price Rs 39.56 crore (not a
  sanctioned-cost figure — recorded in the notes for reference only);
  LoA issued 26.12.2024, agreement done. Sanctioned under NMCG 46th
  Executive Committee, 23 Dec 2022. Contractors: M/s VC Project & Infra
  Pvt. Ltd. / M/s OSIS EPC Solution Ltd. (JV). No funds released/utilised
  published.
- **STP-SON-048 Arwal 3.5 MLD — Rs 50.19 crore (DPR-stage estimate).**
  Bihar MPR Feb–Mar 2025 DPR table: estimated cost Rs 50.19 crore for
  the 3.5 MLD I&D and STP; DPR submitted to NMCG, under third-party
  appraisal at NIT Patna. This is an ESTIMATE, not a sanctioned cost —
  recorded as disclosed because a published figure exists. No contractor,
  funds or dates published.
- **STP-SON-049 Maner 6.5 MLD — Rs 43.56 crore sanctioned.**
  Bihar MPR Feb–Mar 2025 project table #13: AA 01-02-2019, sanctioned
  Rs 43.56 crore; contract price Rs 40.83 crore (capital 18.676 + O&M
  22.163); financial progress Rs 43.49 crore (recorded as funds
  utilised); completed July 2024, O&M from 16.09.2024. Contractors:
  SIMA Labs Pvt. Ltd. & A K Contractor (J.V). No funds-released figure
  published.

## Shared-scheme allocation decisions

- **Ambikapur Rs 104.40 crore — carried once, on STP-SON-029 (the
  largest of the three plants, 16 MLD).** The Vidisha precedent from the
  Betwa build: a whole-scheme cost is assigned to one row with a note
  saying so, never split across rows without a published split and never
  repeated (which would triple-count it in any total). STP-SON-027 and
  STP-SON-028 are undisclosed with a note pointing at STP-SON-029.
- **Singrauli Rs 5.50 crore — NOT attributed to any row.** The MoHUA
  AMRUT portal approved-project list for Singrauli (checked 2026-11-28;
  HTML copy in `raw/amrut_singrauli_list.html`) shows a "Sewerage Scheme
  of Singrauli under Amrut 2.0" at Rs 5.50 crore (Contract Awarded). It is
  NOT carried on the three Singrauli municipal rows (STP-SON-030/031/032)
  for two reasons: the MP MPR attributes those plants to **AMRUT 1.0**,
  and Rs 5.50 crore cannot cover 31 MLD of STPs — the 2.0 scheme's scope
  is unpublished and the figure is implausibly low for the capacity.
  The figure is recorded here only, with the plausibility question
  flagged.
- **Vidisha-style whole-scheme note.** Where a budget row carries a
  scheme cost rather than an STP-alone cost, the notes field says so
  explicitly (Ambikapur). No other whole-scheme cost was attributed to
  any single STP.

## Unresolved budget figures (recorded, not used)

- **Dehri: Rs 86.26 crore and Rs 45.98 crore.** The same Bihar MPR
  Feb–Mar 2025 project-table row carries two further figures alongside
  the Rs 63.89 crore sanction: "86.26 Cr. (Capital cost 49.68 Cr. and O&M
  36.58 Cr.)" and "45.98 Cr. (Capital cost 26.67 Cr. and O&M 19.31 Cr.)".
  Their column meanings are not stated in the table and they do not
  reconcile with each other or with the sanction. The Rs 63.89 crore
  sanction (corroborated by the PIB release) is used; the other two are
  recorded here as alternates.
- **Maner: Rs 70 crore (PIB) vs Rs 43.56 crore (Gazette + MPR).** A PIB
  release (PRID 2065766) says the Maner project was "completed at a cost
  of Rs.70 crore". The Bihar Gazette (25 Mar 2019) and the MPR project
  table both give Rs 43.56 crore sanctioned (contract price Rs 40.83
  crore). The Rs 43.56 crore figure is used; the PIB figure is recorded
  here as an alternate — it may include the I&D network or later
  additions, but no document found breaks it down.
- **Maner: a further 41.36 figure** appears in the same MPR project-table
  row; its column meaning is unresolved and it is not used.
- **Maner dates.** The table also shows 15.06.2024 (apparently a
  completion date); the "Completed on July 2024" text is used for
  `actual_completion`. Agreement/LoA dates in the row are garbled
  (26.09.2020 / 27/09/2019) and are not recorded.
- **Khand (Bansagar) 2019 cost: "about 9.5 lakh"** (MPPCB Sone Action
  Plan). Cannot build a 0.7 MLD STP; recorded in stps_NOTES.md only, not
  used as a budget figure.

## The 44 undisclosed rows (by group)

- **MP SBM 2.0 rows (24 rows: STP-SON-001–013, 015–025).** No cost is
  published for any of them in the MP MPR — the Annexure-II/III tables
  carry capacity, progress and dates only. The MoHUA AMRUT portal lists
  were checked for Anuppur, Burhar, Churhat, Dhanpuri, Jaithari, Kotma,
  Rampur Naikin, Sarai, Shahdol and Sohagpur (see AMRUT method below) —
  none lists a sewerage/septage project. Scheduled completions are
  carried in `scheduled_completion` where the MPR publishes them
  (Jul-27 / Dec-27 / Mar-27 / Aug-26 as applicable); Annexure-III rows
  carry no dates.
- **Shahdol 17 MLD (STP-SON-014, World Bank).** No cost published in the
  MP MPR; the AMRUT list for Shahdol has no sewerage project (as
  expected — it is a World Bank scheme). Scheduled completion Mar-27.
- **Singrauli municipal 3 plants (STP-SON-030/031/032, AMRUT 1.0).** No
  per-plant cost, funds or contractor published. See the Rs 5.50 crore
  non-attribution above. Scheduled completions Oct-26 / Nov-26 / Dec-26.
- **Singrauli (NTPC) (STP-SON-033).** No cost published — an industrial
  (NTPC) plant, not a government sewerage scheme.
- **UP SBM 2.0 rows (9 rows: STP-SON-026, 034–041).** No cost published
  in the UP MPR Annexure-3B (DPR under preparation). The AMRUT lists
  were checked for Obra, Chopan, Churk-Ghurma and Dala Bazar — no
  sewerage/septage project in any of them.
- **Ambikapur STP 1 and STP 2 (STP-SON-027/028).** Cost carried once on
  STP-SON-029 — see Shared-scheme allocation above.
- **Jharkhand SBM 2.0 rows (4 rows: STP-SON-042–045).** No cost published
  in the Jharkhand MPR (DPR under Administrative Approval). The AMRUT
  lists were checked for Garhwa, Hussainabad and Latehar — no
  sewerage/septage project in any of them. (No AMRUT list was fetched for
  Shri Bansidharnagar.)

## AMRUT portal method (Betwa method, extended)

- State index `https://amrut.mohua.gov.in/approvedProjects/state` →
  per-state ULB index
  `https://amrut.mohua.gov.in/approvedProjects/ulb/<state-code>` →
  per-ULB list
  `https://amrut.mohua.gov.in/approvedProjects/list/<state-code>/<ulb-code>`.
  State codes are opaque double-base64-style tokens (MP
  `NjFYOGJ5OG5hb2NJZ1pmSWMxUUFldz09`, CG
  `UnpjT2xQTEgxbzZQdGFSWndoQ1RhZz09`, UP
  `Mkpod0Z2NTM2K2pUN1VvMTdEU2czdz09`, Bihar
  `em9PM2lZUE1UYXNpQzZGNExNK2t3Zz09`, Jharkhand
  `UWJ5eGJPMFMxQ3JLS3RjU0lVV0d6Zz09`).
- 21 ULB list pages fetched 2026-11-28 (all HTTP 200) and saved in
  `raw/amrut_<town>_list.html`: Singrauli, Shahdol, Anuppur, Beohari,
  Burhar, Churhat, Dhanpuri, Jaithari, Kotma, Rampur Naikin, Sarai,
  Sohagpur, Ambikapur, Chopan, Churk-Ghurma, Dala Bazar, Obra,
  Dalmiyanagar (Dehri), Garhwa, Hussainabad, Latehar. State ULB indexes
  saved as `raw/amrut_ulb_<STATE>.html`; state index as
  `raw/amrut_state.html`.
- **Only two of the 21 lists contain a Sewerage/Septage project:**
  Ambikapur (Rs 104.40 crore, Contract Awarded) and Singrauli
  (Rs 5.50 crore, Contract Awarded). All other 19 lists contain only
  Parks, Water-Body Rejuvenation and Water Supply projects. Notable
  non-sewerage figures (evidence of absence, NOT STP costs): Shahdol
  water supply 23.64, garden 1.29, Kuraiya Talab 2.81; Anuppur water
  supply 2.20; Kotma water supply 3.98; Dhanpuri water supply 11.00;
  Obra water supply 130.00 (DPR Stage); Chopan water supply 23.68; Dala
  Bazar water supply 32.00; Churk-Ghurma water supply 14.50 (DPR Stage);
  Dalmiyanagar (Dehri) park 5.00, water supply 33.3042076; Garhwa water
  supply 6.28; Hussainabad park 1.236; Latehar talab rejuvenation 1.461;
  Sarai water supply 27.50; Beohari water supply 7.34668; Burhar water
  supply 5.3867; Churhat water supply 14.839; Rampur Naikin talab 0.39,
  green space 0.18; Sohagpur green space 0.37, river rejuvenation 0.81;
  Jaithari water-body rejuvenation 0.27.
- The AMRUT portal lists are AMRUT 2.0-era lists. The AMRUT city-wise
  list shows AMARKANTAK 3 projects Rs 18.70 crore (water supply 18.02;
  sewerage 0) — confirming the Amarkantak STP is not AMRUT-funded
  (and it is excluded from this file anyway — Narmada basin, see
  stps_NOTES.md).

## Budget sources

- Bihar MPR Feb–Mar 2025 (NMCG) project table and DPR table —
  `raw/bihar_mpr_feb-mar2025.pdf` — Dehri, Daudnagar, Maner, Arwal.
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/53_Bihar -
  MPR Feb-March 2025.pdf`
- MoHUA AMRUT portal approved-project lists — Ambikapur (and the
  Singrauli non-attribution). URL pattern:
  `https://amrut.mohua.gov.in/approvedProjects/list/<state>/<ulb>`
  (state/ULB codes in `raw/amrut_ulb_<STATE>.html`).
- MP MPR Jul 2026 (NMCG) — scheduled completions for MP rows.
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/22_Madhya
  Pradesh - MPR July 2026.pdf`
- UP MPR Sep 2024 (NMCG) — UP rows (no costs).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/9_Uttar
  Pradesh - MPR September 2024.pdf`
- CG MPR Jul 2026 (NMCG) — Ambikapur rows (ETC 27 months).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/27_Chhattisgarh
  - MPR July 2026.pdf`
- Jharkhand MPR Jul–Aug 2026 (NMCG) — JH rows (no costs).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/45_Jharkhand
  - MPR July-August 2026.pdf`
- Bihar MPR Jul 2025 (NMCG) — Dehri/Daudnagar status and due dates.
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/58_Bihar -
  MPR July 2025.pdf`
