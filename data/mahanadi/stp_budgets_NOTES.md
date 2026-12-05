# Mahanadi STP budgets — notes

Built 2026-11-28 (STPs worker, Mahanadi dataset). `stp_budgets.csv` (40 rows,
1:1 join on `stp_id` with `stps.csv`). One row per STP row.

## Headline numbers (recomputed by the build script, not typed here)

- **3 of 40 rows disclose a sanctioned cost: Rs 688.29 crore in total**
  (Sambalpur Rs 394.32 crore, Bhilai Rs 189.57 crore, Korba Rs 104.40 crore).
  All three are **whole-scheme totals** (STP + sewer network + pumping
  stations), not STP-alone costs — see below.
- **37 of 40 rows are "undisclosed"**: no sanctioned cost, funds released /
  utilised, contractor, award date or overrun figure is published for them in
  the sources used. Missing disclosure is itself a finding.
- **Funds released: 0 rows. Funds utilised: 0 rows. Contractor: 0 rows.**
  No funds or contractor figure is published for any Mahanadi STP in any
  source read. The only award dates in the file are the four AMRUT 2.0 work
  orders recorded in the Chhattisgarh Jul 2026 MPR (Durg 04/12/2025, Bhilai
  10/07/2025, Korba 05/08/2025, Rajnandgaon 11/07/2025).

## Disclosed rows — what the figure actually is

| stp_id | Plant | Sanctioned (Rs crore) | What it covers |
|---|---|---|---|
| STP-MAH-004 | Sambalpur 40 MLD | 394.32 | Whole Sambalpur sewerage project: initial budget Rs 324.32 crore + Rs 70 crore added from AMRUT (NIUA 2018). 252.8 km sewers + 8 pumping stations + the STP. The DPR capacity was 42 MLD; the plant as built is 40 MLD. |
| STP-MAH-034 | Bhilai 150 MLD | 189.57 | Whole "BHILAI SEWAGE MASTER PLAN" (AMRUT 2.0, Contract Awarded). Press reporting of the same scheme splits it as Rs 145 crore for the STP construction + Rs 44.55 crore for 15 years of O&M (145 + 44.55 = 189.55, matching the AMRUT figure). |
| STP-MAH-035 | Korba Pragati Nagar 33 MLD | 104.40 | The AMRUT city-wise list's single sewerage & septage project for Korba — the city sewerage project (33 MLD STP + network), not the STP alone. |

Scheduled completions for Bhilai (Oct 2027) and Korba (Nov 2027) are
**derived** — 27 months from the work-order dates in the Jul 2026 MPR
(10/07/2025 and 05/08/2025) — and are labelled as derived in the CSV notes.

## Scheme-level figures that cannot be attributed to one plant (NOT in the CSV)

- **Cuttack JICA ODA Phase II — about Rs 2,291 crore.** NIUA 2018: the JICA
  project "is now under its Phase II and is being undertaken at a cost of
  about 2,291 crore rupees (that also includes a project in Bhubaneswar)".
  It covers Cuttack's two JICA plants (CDA-Bidanasi 36 + Mattagajpur 16 MLD)
  *and* Bhubaneswar's five plants, plus 264 km of sewers and 28 pumping
  stations. It cannot be split between Cuttack's plants, let alone attributed
  to one row — NOTES only. The three Cuttack rows are "undisclosed".
- **Durg Sewage Master Plan (AMRUT 2.0) — Rs 134.5 crore.** AMRUT portal:
  one sewerage project for Durg, Contract Awarded. It covers BOTH Durg Zone 1
  (47 MLD) and Zone 2 (30 MLD); it cannot be split between the two rows —
  NOTES only. Both Durg rows are "undisclosed" (with the figure named in
  their CSV notes).
- **Rajnandgaon Sewage Master Plan (AMRUT 2.0) — Rs 112.5 crore.** AMRUT
  portal: one sewerage project for Rajnandgaon, Contract Awarded. It covers
  BOTH Rajnandgaon Zone 1 (15 MLD) and Zone 2 (26 MLD) — NOTES only, same
  reason.
- **Raigarh AMRUT grounded sewerage — Rs 58.64 crore across 5 projects.**
  AMRUT portal (grounded projects, Raigarh: 5 sewerage projects, Rs 58.64
  crore). Raigarh has three STP rows (Banjipali 25, Bade Atarmoda 7,
  Kirodimalnagar 5); the five projects cannot be mapped to the three plants —
  NOTES only.
- **Raipur AMRUT grounded sewerage — Rs 247.00 crore across 6 projects.**
  AMRUT portal (grounded projects, Raipur: 6 sewerage projects, Rs 247.00
  crore). Raipur has four STP rows (206 MLD) plus Nava Raipur's five; the six
  projects cannot be mapped to individual plants — NOTES only.
- **Bilaspur AMRUT grounded sewerage — Rs 1.29 crore, 1 project.** Too small
  to be the Chilhati/Domuhani plants (2013/2018, pre-AMRUT 2.0); unmapped —
  NOTES only. Bilaspur rows are "undisclosed".
- **Nava Raipur — Rs 20 crore allocation, unattributable.** A 2025 news item
  (Nava Raipur Atal Nagar Development Authority debt-free report) mentions
  "Rs 20 crore for a sewage treatment plant" among other allocations. It does
  not say which of the five Nava Raipur plants, or whether it is Zone 1 (the
  one under construction) — NOTES only, not in the CSV.
- **Raipur decentralised STPs — Rs 64+ crore, BHEL, Nov 2017.** Six
  decentralised SBR STPs, 25.4 MLD cumulative, ordered by the Raipur
  Development Authority. The plants do not appear in any MPR table, so the
  cost cannot be attached to any row — NOTES only (see `stps_NOTES.md`).

## Figures NOT used, and why

- **Sambalpur STP "Rs 25.01 crore".** An undated news report of the
  Sambalpur sewerage DPR (tniusnews) says the 42 MLD STP would cost
  Rs 25.01 crore within a Rs 357.52 crore total project (sewer network
  Rs 181.27 crore + 8 pumping stations Rs 11.44 crore). The article's own
  parts (181.27 + 11.44 + 25.01 = 217.72) do not add to its stated total
  (357.52), its DPR capacity (42 MLD) differs from the as-built plant
  (40 MLD), and NIUA 2018 — the stronger source — gives a different project
  total (Rs 324.32 crore + Rs 70 crore AMRUT). The NIUA figure is used
  instead; the Rs 25.01 crore figure is not recorded in the CSV.
- **Chandandih "Rs 80 crore STP".** A Facebook post by Raipur West MLA
  Rajesh Munat (4 Jan 2026, field-inspection post) refers to a "Rs 80 crore
  sewage-treatment plant" at Chandandih/Sarona. A single social-media claim
  with no project document behind it is not a sanctioned cost — not recorded
  in the CSV.
- **Korba "in coordination with M/s NTPC".** The Jun 2025 MPR says the 33 MLD
  Korba STP was being developed "in coordination with M/s NTPC at Korba".
  The Jul 2026 MPR (newer) drops the NTPC reference and attributes the plant
  to AMRUT 2.0. No contractor or funding split is published either way — the
  NTPC coordination is noted in the CSV row's source string and here, but no
  contractor is entered.

## Undisclosed rows (37)

STP-MAH-001, -002, -003 (Cuttack — JICA Rs 2,291 crore is scheme-level, see
above); STP-MAH-005, -006, -007, -008 (Bilaspur); STP-MAH-009 (Kawardha);
STP-MAH-010, -011, -012, -013 (Raipur — AMRUT Rs 247 crore is scheme-level);
STP-MAH-014, -015, -016 (Raigarh — AMRUT Rs 58.64 crore is scheme-level);
STP-MAH-017 (Rajnandgaon Mohad); STP-MAH-018 (Nawapara); STP-MAH-019
(Rajim); STP-MAH-020 (Dhamtari); STP-MAH-021, -022, -023, -024 (Nava Raipur);
STP-MAH-025 (Bhilai Steel Plant); STP-MAH-026 (Kanker); STP-MAH-027 (Simga);
STP-MAH-028 (Champa); STP-MAH-029 (Nava Raipur Zone 1); STP-MAH-030, -031
(Bilaspur Mangla B/D); STP-MAH-032, -033 (Durg — master plan Rs 134.5 crore
is scheme-level); STP-MAH-036, -037 (Rajnandgaon Zones 1/2 — master plan
Rs 112.5 crore is scheme-level); STP-MAH-038 (Sakti); STP-MAH-039
(Shivrinarayan); STP-MAH-040 (Chandrapur).

## Sources

- NIUA (2018), Urban Wastewater Management in Odisha —
  https://www.pseau.org/outils/ouvrages/niua_urban_wastewater_management_in_odisha_2018.pdf
  (Sambalpur Rs 324.32 crore + Rs 70 crore AMRUT; Cuttack JICA ~Rs 2,291 crore).
- MoHUA AMRUT portal, Bhilai approved projects list —
  https://amrut.mohua.gov.in/approvedProjects/list/UnpjT2xQTEgxbzZQdGFSWndoQ1RhZz09/MHBLdEJTZlVheU5UMXR4cnVCUjJsdz09
  ("BHILAI SEWAGE MASTER PLAN", Sewerage/Septage, Rs 189.57 crore, Contract Awarded).
- MoHUA AMRUT portal, City Wise List of Approved Projects (Chhattisgarh) —
  https://amrut.mohua.gov.in/approvedProjects/ulb/UnpjT2xQTEgxbzZQdGFSWndoQ1RhZz09
  (Korba 1 sewerage project Rs 104.40 crore; Durg 1 sewerage project Rs 134.50 crore;
  Rajnandgaon 1 sewerage project Rs 112.50 crore).
- MoHUA AMRUT portal, State Wise List of Grounded Projects (same city-wise URL
  family) — Raigarh 5 sewerage projects Rs 58.64 crore; Raipur 6 sewerage projects
  Rs 247.00 crore; Bilaspur 1 sewerage project Rs 1.29 crore.
- Chhattisgarh MPR in NGT OA 673/2018, Jul 2026 (NMCG) — work-order dates and
  27-month ETCs for Durg (04/12/2025), Bhilai (10/07/2025), Korba (05/08/2025),
  Rajnandgaon (11/07/2025).
- Chhattisgarh MPR in NGT OA 673/2018, Jun 2025 (NMCG) — Korba 33 MLD "in
  coordination with M/s NTPC".
- Press (scheme split only): bharathorizon.com, "Bhilai's Rs 145 Crore STP to
  Transform Water Management in 24 Months" (Rs 145 crore STP + Rs 44.55 crore
  15-year O&M). The article page itself could not be re-opened to verify; the
  split is reported in the CSV note as press reporting, and the CSV figure rests
  on the AMRUT portal, not on the article.
