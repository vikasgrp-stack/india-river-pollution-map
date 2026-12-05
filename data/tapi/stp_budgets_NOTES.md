# Tapi STP budgets — build notes

## Headline numbers

- **3 of 84 rows disclosed, total Rs 335.35 crore** — and all three figures
  are whole-scheme or tender-estimate figures, **not STP-alone costs**:
  - Jalgaon Shivajinagar 48 MLD (STP-TAP-007) — **Rs 172.42 crore**
    (AMRUT sewerage scheme: pumping stations + STP).
  - Burhanpur 18 MLD under construction (STP-TAP-003) — **Rs 93.50 crore**
    (AMRUT 2.0 sewerage-system DPR for the whole town).
  - Surat Saniya Hemad 42 MLD proposed (STP-TAP-082) — **Rs 69.43 crore**
    (SMC tender *estimate*: construction Rs 51.77 crore + 10-year O&M
    Rs 17.65 crore — not a sanctioned cost).
- **81 of 84 rows undisclosed.** No per-plant sanctioned cost, funds
  released, or funds utilised is published for any Tapi STP.
- **One contractor is published:** Surjit Construction for Chopda 15 MLD
  (STP-TAP-015), work order 04.10.2024 — with no cost figure attached.
- **No award date, no completion date, no cost-overrun or time-overrun
  figure** is published for any plant except the scheduled completions the
  MPRs themselves give (Burhanpur 18 MLD Aug-27; Nepanagar Sep-27; Multai
  Dec-27; Dhule Apr-2026; Amalner/Pachora Dec-2025; Chopda 2026).
- **No funds-released or funds-utilised figure exists for any plant.**
  That is the single largest accountability gap in this layer: the state
  MPRs publish capacities and monthly utilisation but no money per plant.

## Disclosed rows

| id | Plant | Figure | What the figure actually is | Source |
|---|---|---|---|---|
| STP-TAP-007 | Jalgaon Shivajinagar 48 MLD | Rs 172.42 cr | AMRUT approved project "Jalgaon Sewerage Scheme for Sewage Pumping Stations and Sewage Treatment Plant", Sewerage/Septage, milestone "Contract Awarded" — whole sewerage scheme (pumping stations + STP), not the STP alone | MoHUA AMRUT portal, approved-project list for Jalgaon — https://amrut.mohua.gov.in/approvedProjects/list/TTN2eVhpdTRLYWVxbjFYdEllaWROQT09/dXl4KzVXcEY0clIrNmpybFJPSXFlQT09 — verified by direct fetch 2026-11-28 (HTML copy in `raw/stps_amrut_jalgaon_list.html`) |
| STP-TAP-003 | Burhanpur 18 MLD (UC) | Rs 93.50 cr | AMRUT approved project "Detailed Project Report of Sewerage System for Burhanpur Town under AMRUT 2.0", Sewerage/Septage, milestone "Contract Awarded" — whole-town sewerage-system DPR, not the STP alone | MoHUA AMRUT portal, approved-project list for Burhanpur — https://amrut.mohua.gov.in/approvedProjects/list/NjFYOGJ5OG5hb2NJZ1pmSWMxUUFldz09/U3pYck5wM2E2UXdOMVZBbmxyTTZiUT09 — verified by direct fetch 2026-11-28 (HTML copy in `raw/stps_amrut_burhanpur_list.html`) |
| STP-TAP-082 | Saniya Hemad 42 MLD (proposed) | Rs 69.43 cr | SMC tender estimated contract value — construction Rs 51.77 cr + 10-year O&M Rs 17.65 cr. **Tender estimate, not a sanctioned cost.** Land possession still awaited per the Aug 2026 MPR | SMC tender document, Tender Notice No. DMC/Drainage/03/2026-27, Aug 2026 — https://www.scribd.com/document/1077043588/TB-42-MLD-Saroli-Saniya-Hemad-07082026-Final-R2 |

## Scheme-level figures NOT in the CSV

These exist in public sources but cannot be attributed to one plant, so
they are recorded here only — never in `stp_budgets.csv`:

- **NRCD sanction Rs 971.25 crore (05.03.2019)** — whole Tapi pollution
  abatement/conservation project, per the NGT OA 50/2018 order dated
  21.09.2020 (SMC affidavit). Source:
  https://indiankanoon.org/doc/52516629/. The indiankanoon page could not
  be downloaded to `raw/` (curl returned nothing on 2026-11-28); the figure
  is cited to the indiankanoon URL, not to a local copy.
- **SUDA DPR Rs 591.67 crore** (Tapi Suddhikaran works) — same NGT
  OA 50/2018 order: **Rs 132.02 crore** of projects in progress (Valak +
  Varachha STPs), **Rs 296.21 crore** left-bank tenders and **Rs 196.65
  crore** right-bank tenders under invitation. Covers the whole SUDA
  cluster programme (Valak 43.24, Kamrej cluster, Varachha 51.72 and the
  village clusters), so it cannot be split across STP-TAP-027/028–036/055
  or the cluster rows.
- **SMC DPR Rs 143.85 crore / Rs 124.19 crore in progress** — same order:
  SMC's interception-and-diversion (I&D) works for the Tapi. Not
  attributable to any STP row.
- **Dhule Rs 721.69 crore** — AMRUT approved project "Underground Sewerage
  Scheme For Dhule City Phase 2", Sewerage/Septage, milestone "Contract
  Awarded" (verified by direct fetch 2026-11-28; HTML copy in
  `raw/stps_amrut_dhule_list.html`). Covers **both** Dhule STPs (17 +
  40 MLD, STP-TAP-010/011) plus the sewer network, so it is not in either
  row; it is named in both rows' notes.
- **Surat New North Zone Rs 108.91 crore** — AMRUT approved project "AMRUT
  2.0: Sewerage System at New NZ (Gothan, Umara, Bharthana)",
  Sewerage/Septage, "Contract Awarded" (verified by direct fetch;
  HTML copy in `raw/stps_amrut_surat_list.html`). A sewerage system for
  the new north zone localities, not the Gothan 42 MLD STP alone; named in
  the Gothan row's note (STP-TAP-080).
- **Surat Bhesan cluster Rs 58.38 crore** — AMRUT approved project
  "COMPREHENSIVE SEWERAGE SYSTEM FOR NEWLY ADDED AREAS OF THE NEW WEST
  ZONE UNDER SMC, SURAT (BHESAN CLUSTER PACKAGE)", Sewerage/Septage,
  "Contract Awarded" (same Surat list fetch). A sewerage-system package
  for the Bhesan cluster area, not the Bhesan 200 MLD STP alone; named in
  the Bhesan row's note (STP-TAP-021).
- **Jalgaon — two further AMRUT sewerage projects** (same Jalgaon list
  fetch): "Jalgaon Sewerage Scheme for Khedi Nalla and Pimprala Nalla"
  **Rs 382.5 crore** and "Jalgaon Sewerage Scheme for Harivitthal Nalla"
  **Rs 292.82 crore**, both "Contract Awarded". City sewerage total across
  the three projects: **Rs 847.74 crore**. Neither is in the Jalgaon row;
  only the Rs 172.42 crore STP-bearing project is.
- **Surat "Jal Hi Amrit" incentive Rs 100.55 crore total** (Rs 73.33 +
  Rs 27.23 crore) — reported by smartsurat.com:
  https://www.smartsurat.com/surat-turns-sewage-into-%e2%82%b9100-crore-success-surat-news/.
  An **incentive grant** for treated-sewage reuse (SMC treats 1,320 MLD
  across 20 STPs, per the same report), not a project cost — mentioned
  here only, never as a plant cost.

## Figures not used and why

- **Fortress Infracon's Jalgaon claim (Rs 849 crore / 60 MLD STP)** —
  the contractor's project page claims "Sewerage Scheme for Jalgaon City
  under AMRUT: STP of 60 MLD … Rs 849 Cr". It conflicts with the MH MPR's
  48 MLD Jalgaon STP and with the AMRUT portal's own Rs 847.74 crore
  three-project total. Not used; recorded here. (The Rs 849 crore figure is
  suspiciously close to the Rs 847.74 crore AMRUT total — it looks like the
  contractor rounded the whole city programme and attached it to one STP.)
- **Burhanpur Rs 93.97 crore variant** — the AMRUT "grounded projects" list
  (amrut.gov.in) shows Rs 93.97 crore for Burhanpur's single sewerage
  project, against Rs 93.50 crore in the AMRUT approved-project list used
  here. A Rs 0.47 crore discrepancy between two AMRUT pages; the
  approved-project list figure (Rs 93.50 crore) is used and the variant is
  recorded in the row note.
- **Khadsad 100 MLD** — no cost figure was ever published for it in either
  MPR, and the plant itself vanished from the Aug 2026 MPR (see
  `stps_NOTES.md`). Nothing to record.
- **No per-plant cost exists in any of the three state MPRs.** The MPRs
  publish no sanctioned cost, funds released/utilised or contractor column
  for any STP. That absence is the finding, not a gap in this build.

## Undisclosed rows (81)

Every other row in `stp_budgets.csv` has `budget_status` "undisclosed" and
blank cost/funds/contractor columns, with the MPR that is the plant's
primary source as `budget_source_name`:

- **Madhya Pradesh (5 rows):** STP-TAP-001, 002 (Burhanpur operational),
  004, 005 (Nepanagar proposed), 006 (Multai proposed) — MP MPR Jul 2026.
- **Maharashtra (7 rows):** STP-TAP-008, 009 (Nandurbar, Shirpur), 010,
  011 (Dhule — scheme figure Rs 721.69 crore in NOTES only), 012, 013
  (Amalner, Pachora), 014 (Bhusawal) — MH MPR Jul 2025. (STP-TAP-015
  Chopda is also "undisclosed" on cost but carries the published contractor
  and award date — see below.)
- **Gujarat (69 rows):** STP-TAP-016–026 (Surat sites), 027–036 (Valak /
  Kamrej SUDA cluster), 037–040 (Bardoli, Mandvi, Vyara, Songadh), 041–054
  (village clusters 1–4), 055 (Varachha trial run), 056–077 (village
  clusters 5–9), 078–081, 083, 084 (proposed Surat plants) — Gujarat MPR
  Aug 2026. The SUDA/GWSSB rows name the Tapi Suddhikaran programme as
  `project_name`; the scheme-level SUDA DPR (Rs 591.67 crore) is in the
  NOTES only.

## The one published contractor

- **Chopda 15 MLD (STP-TAP-015):** contractor **Surjit Construction**,
  work order issued **04.10.2024** (MH MPR, "Details of proposed STPs"
  #34). No sanctioned cost or funds published — the cost columns stay
  blank. This is the only plant in the file with a named contractor.

## Sources

| # | Source | Used for |
|---|---|---|
| 1 | Gujarat MPR in NGT OA 673/2018, Aug 2026 (NMCG) — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/5_Gujarat%20-%20MPR%20August-%202026.pdf | `budget_source_name` for all 69 Gujarat undisclosed rows; confirms no per-plant cost is published |
| 2 | Madhya Pradesh MPR in NGT OA 673/2018, Jul 2026 (NMCG) — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/22_Madhya%20Pradesh%20-%20MPR%20July%202026.pdf | `budget_source_name` for the 5 MP undisclosed rows |
| 3 | Maharashtra MPR in NGT OA 673/2018, Jul 2025 (NMCG) — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/59_Mahrashtra%20-%20MPR%20July%202025.pdf | `budget_source_name` for the 7 MH undisclosed rows; Chopda contractor + work-order date |
| 4 | MoHUA AMRUT portal approved-project lists — Jalgaon, Burhanpur, Dhule, Surat (fetched by curl 2026-11-28; HTML copies in `raw/stps_amrut_*_list.html`) | Disclosed figures for STP-TAP-007 and STP-TAP-003; scheme-level Dhule Rs 721.69 cr, Surat NZ Rs 108.91 cr, Bhesan cluster Rs 58.38 cr, Jalgaon Khedi/Pimprala Rs 382.5 cr and Harivitthal Rs 292.82 cr |
| 5 | SMC tender document, Tender Notice No. DMC/Drainage/03/2026-27, Aug 2026 (via Scribd) — https://www.scribd.com/document/1077043588/TB-42-MLD-Saroli-Saniya-Hemad-07082026-Final-R2 | Disclosed figure for STP-TAP-082 (tender estimate) |
| 6 | NGT OA 50/2018 order dated 21.09.2020 — https://indiankanoon.org/doc/52516629/ | Scheme-level NRCD Rs 971.25 cr, SUDA DPR Rs 591.67 cr, SMC DPR Rs 143.85 cr (NOTES only). Page could not be downloaded to `raw/`; cited to the URL |
| 7 | smartsurat.com report on the Jal Hi Amrit incentive — https://www.smartsurat.com/surat-turns-sewage-into-%e2%82%b9100-crore-success-surat-news/ | Incentive figure (NOTES only) |
| 8 | Fortress Infracon project page (Jalgaon sewerage scheme) | Figure NOT used — see "Figures not used and why" |
