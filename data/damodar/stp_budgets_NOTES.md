# Damodar STP budgets — notes

Built 2026-11-27 (worker 3 of 5, Damodar dataset). `stp_budgets.csv` has
exactly one row per STP (14 rows, 1:1 join on `stp_id` with `stps.csv`).

## Headline

- **Disclosed: 0 of 14. Partially disclosed: 0 of 14. Undisclosed: 14 of 14.**
- **Sanctioned total in the file: ₹0 crore** — no sanctioned cost, funds
  released/utilised, contractor, award date or overrun figure is published
  for any single Damodar plant in the sources used.
- Missing disclosure is itself a finding: for a basin whose only large
  scheme (Dhanbad, 192 MLD) was sanctioned in December 2022, not one
  per-plant cost or contractor is on the public record four years later.

## Why every row is undisclosed

The sources used (CPCB 2021 inventory; Jharkhand and West Bengal MPRs under
NGT OA 673/2018; the NGT OA 200/2014 filings; the NMCG 46th EC press release;
the ADDA MPR) publish capacity, status, utilisation and (for Jharkhand) a
blanket compliance flag — but no plant-level money. The only money figures
that exist are **scheme-level** and cannot be split across plants without
inventing numbers, so they are recorded here and NOT assigned to any row,
per the project convention.

## Scheme-level figures (NOT in stp_budgets.csv — see `stps_NOTES.md` for the
## plant-level sources)

| Scheme | Figure | Source | Why it stays out of the CSV |
|---|---|---|---|
| Dhanbad sewerage project: 5 STPs (192 MLD) + interception & diversion + other works | **Rs 808.33 crore** sanctioned | NMCG 46th EC, 23-Dec-2022 (PIB PRID 1886724) | Covers 5 STPs + I&D + other works; no per-plant split published. Splitting Rs 808.33 cr across the five plants would be invented. |
| Dhanbad Sewerage Management (Ph-II — Zone I & II), AMRUT 2.0 | **Rs 554.16 crore**, DPR Approved | AMRUT approved-projects list (amrut.mohua.gov.in) | A separate AMRUT 2.0 scheme; its relationship to the NMCG 192 MLD project is unresolved (same works re-scoped, or a different phase?). Cannot be attributed to any of the five plants. |
| Phusro I&D + STP works (10 + 4 MLD) | **~Rs 64 crore** total project cost (DPR, 2020) | Jharkhand MPR, Jun 2020 (NMCG) — "Total project cost as per Namami DPR ... is approx 64 Cr" | Scheme-level for the whole Phusro works (2 STPs + 4 ISPS + 2 MPS + 4 I&D structures + 1.5 km sewerage). The 2020 DPR described a superseded 15 MLD scheme (SBR 14 + Phytorid 1); the built project is 14 MLD. No per-plant split. Sanction date 15/12/2020 per the UD&HD NGT report. |
| Asansol sewerage/septage PPP project, AMRUT 2.0 | **Rs 260.49 crore**, DPR Stage | AMRUT approved-projects list (amrut.mohua.gov.in) | No capacity published for this project; cannot be attributed to the 4 MLD Durgapur/Asansol proposed row (or to any other row). |
| Durgapur/Asansol 2035 plan (DMC 80 MLD, AMC 175 MLD) | No cost published | ADDA MPR, Jun 2020 | Planning targets, not sanctioned projects. |
| BSL Bokaro STP (31.5 MLD, lagoon) | No cost published | Jharkhand MPRs | No sanctioned cost, contractor or date in any source read. |
| Ramgarh STPs (17 + 23 MLD) | No cost published | NGT affidavit 27-Nov-2025; Jharkhand MPRs | Affidavit says "land and financial allocations ... have already been sanctioned" but publishes no amount. |
| Dhanbad 14 small units (0.64 MLD); Bokaro 4 small units (1.3 MLD); Durgapur City Centre 1 MLD | No cost published | Jharkhand / West Bengal MPRs | No money figure in any source read. |

## Uncorroborated claim (not used anywhere)

- A press story (~Oct 2025) claimed a "30 MGD SBR STP, Rs 50 cr" for BSL
  Bokaro. No SAIL / Steel Ministry corroboration was found; the Ministry's
  Jan 2026 post is about a 1,750 m³/hr (42 MLD) industrial effluent
  treatment plant, not a sewage STP; the article itself says Rs 50 cr is
  annual savings, not project cost. Not recorded in the CSV or in the
  scheme table above.

## Per-plant trace

| stp_id | Plant | budget_status | What is known |
|---|---|---|---|
| STP-DAM-001 | BSL Bokaro 31.5 MLD | undisclosed | Nothing on cost/contractor |
| STP-DAM-002 | Bokaro 1.3 MLD (4 STPs) | undisclosed | Nothing on cost/contractor |
| STP-DAM-003 | Dhanbad 0.64 MLD (14 STPs) | undisclosed | Nothing on cost/contractor |
| STP-DAM-004 | Phusro 10 MLD | undisclosed | Scheme ~Rs 64 cr (2020 DPR, superseded 15 MLD scheme) — see table above |
| STP-DAM-005 | Phusro 4 MLD | undisclosed | Same Phusro scheme figure |
| STP-DAM-006 | Ramgarh 17 MLD | undisclosed | "Financial allocations sanctioned" (affidavit) — no amount |
| STP-DAM-007 | Ramgarh 23 MLD | undisclosed | Same as 006 |
| STP-DAM-008…012 | Dhanbad 18/21/75/60/18 MLD | undisclosed | Scheme Rs 808.33 cr (5 STPs + I&D) — see table above; AMRUT 2.0 Rs 554.16 cr is a separate, unresolved scheme |
| STP-DAM-013 | Durgapur City Centre 1 MLD | undisclosed | Nothing on cost/contractor |
| STP-DAM-014 | Durgapur/Asansol 4 MLD | undisclosed | AMRUT 2.0 Asansol PPP Rs 260.49 cr exists but has no published capacity — cannot be attributed |

## Gaps

1. Zero per-plant budget disclosure across the whole basin — the weakest
   disclosure of any river in the project so far (Chambal had 0 of 62
   disclosed too, but it had no scheme-level figures either; Damodar at
   least has scheme-level figures).
2. The Dhanbad NMCG scheme (Rs 808.33 cr) vs the AMRUT 2.0 Dhanbad scheme
   (Rs 554.16 cr) overlap is unresolved — a follow-up check should establish
   whether they are the same works, different phases, or parallel schemes.
3. Phusro's ~Rs 64 cr is a 2020 DPR figure for a superseded 15 MLD scheme;
   no sanctioned cost for the built 14 MLD (10 + 4) project is published.
4. Ramgarh's sanctioned amount is stated to exist but is not published.
5. No contractor names, award dates, or completion dates exist for any
   plant (except the scheme-level Dhanbad/Ramgarh/Phusro completion targets
   recorded in `stps_NOTES.md`).
