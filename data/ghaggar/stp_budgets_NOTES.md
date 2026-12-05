# Ghaggar — STP budgets — NOTES

Build: `work/stps/build_stps_ghaggar.py` (run 2026-11-28). Output:
`stp_budgets.csv` — 146 rows, 1:1 with `stps.csv` on `stp_id`.

## Headline numbers

- **Disclosed: 0 of 146 rows.**
- **Undisclosed: 146 of 146 rows** — no per-plant sanctioned cost, funds
  released/utilised, contractor, award date or completion date is
  published for any Ghaggar STP in any source consulted. Missing
  disclosure is itself a finding.
- **Sanctioned cost published: for no plant. Funds released: for no
  plant. Funds utilised: for no plant. Contractors: for no plant.**
- The only money figures found anywhere in the three MPRs are NOT STP
  budgets (see "Money figures found — and why they are not in the
  file" below).
- `scheduled_completion` is filled for **16 rows** — the completion /
  likely-completion dates the MPRs themselves publish for
  under-construction and proposed plants (Haryana 12, Punjab 4).
  These are MPR timeline statements, not budget disclosures, and
  several are already past (see below).

## What was checked (before claiming "undisclosed")

- **Haryana MPR Feb 2025, full text** (`raw/haryana_mpr_feb2025.txt`):
  the only "crore" figures in the document are Rs 262.67 crore
  approved (Rs 181.59 crore released) for **bioremediation of legacy
  municipal solid waste** (§V) — not STPs — and a Rs 2.12 crore
  deposit in an unrelated section. The STP tables (Annexure-1,
  under-construction, proposed, §IX reuse lists) carry capacity,
  department, progress % and dates, but no cost, no contractor and
  no funds columns at all.
- **Punjab MPRs Mar / Apr / Aug 2026, full text**
  (`raw/punjab_mpr_mar2026.txt`, `punjab_mpr_apr2026.txt`,
  `punjab_mpr_aug2026.txt`): the only "crore" figures are flood
  works — Rs 107.10 crore of emergent flood-protection works,
  Rs 163 crore of proposed post-flood works and Rs 39.62 crore of
  embankment-raising works (§XIV in Mar 2026) — and a micro-irrigation
  subsidy figure (Rs 23.82 crore, §XV). The STP annexures (I, II, III)
  carry capacity, technology, department, progress % and dates, but
  no cost, no contractor and no funds columns at all.
- **Rajasthan MPR June 2026, full text**
  (`raw/rajasthan_mpr_jun2026.txt`): the word "crore" does not occur
  anywhere in the document. The STP tables carry capacity, utilisation,
  reuse, technology, CTO status and compliance columns — no money
  columns at all.
- The verification pass (`data/second_wave_verification/ghaggar.md`
  §3) independently records: "Operator/contractor/budget figures were
  NOT found in the sources read."
- No AMRUT-portal check was run for Ghaggar towns: unlike the Kosi
  build (where the MPRs carried DPR tables with cost estimates to
  cross-check), the Ghaggar MPRs carry no per-plant cost figure of
  any kind — sanctioned, estimated or otherwise — so there is no
  MPR figure for an AMRUT list to corroborate or contradict. If a
  future worker wants AMRUT costs, the Haryana/Punjab/Rajasthan ULB
  lists would be the place to look; nothing is asserted here either
  way.

## Money figures found — and why they are not in the file

- **Haryana legacy-waste bioremediation: Rs 262.67 crore approved,
  Rs 181.59 crore released** (Feb 2025 MPR §V). Solid-waste money,
  not STP money. Not entered for any STP row.
- **Punjab flood works: Rs 107.10 crore (emergent, FY 2025-26),
  Rs 163 crore (proposed additional works), Rs 39.62 crore (12
  embankment-raising works)** (Mar 2026 MPR §XIV). Flood-protection
  money, not STP money. Not entered for any STP row.
- **Punjab micro-irrigation subsidy: Rs 23.82 crore** (2023-24,
  §XV). Not STP money.
- **Rajasthan: no money figure of any kind in the MPR.**

## The 16 scheduled completions (timeline statements, not budgets)

- Haryana under construction (6): Ambala 12 Cross Road 31.12.2025;
  Ambala Khuda Khurd 31.12.2025; Shahpur Machhonda 31.07.2025;
  Pinjore Himshikha Colony 30.06.2026; Adampur 30.06.2025; Siwan
  30.06.2025. All six dates are as published in Feb 2025; the
  30.06.2025 / 31.07.2025 / 31.12.2025 dates are already past at
  build time (Nov 2026) and the Feb 2025 MPR is 21 months old — a
  newer Haryana MPR should be pulled before wiring, to confirm
  whether these plants are now operational.
- Haryana proposed (6): Ambala Cantt Sector-32 31.12.2027;
  Naraingarh 31.12.2026; Pinjore 31.12.2027; Hansi 31.12.2027;
  Hisar 10 MLD 31.12.2027; Hisar 5 MLD 31.12.2026.
- Punjab under construction (4): Sangrur 11 MLD 31.10.26 (Aug 2026;
  was 30.06.26 in Mar/Apr — slipped); Cheema 2.5 MLD 31.12.26;
  Lalru 3.5 MLD 31.01.28; Lalru 3 MLD 31.01.28.
- Patiala 26 MLD (Badi Nadi & Chhoti Nadi Project): NO completion
  date published anywhere; `scheduled_completion` is blank.
- Punjab proposed (8): no completion dates published;
  `scheduled_completion` is blank for all eight.

## Per-group notes

- **Haryana (87 rows).** `budget_source_name` is the Feb 2025 MPR
  Annexure-1 (operational), under-construction table, or proposed
  table as applicable. Progress % is recorded in the notes for the
  six under-construction rows (35%, 42%, 96%, 10%, 40%, 40%) and
  the project stage for the six proposed rows (DPR / revised
  estimate / EOI / estimate under preparation).
- **Punjab (57 rows).** `budget_source_name` is the Aug 2026 MPR
  Annexure-I / II / III as applicable, except the Patiala 26 MLD
  row, whose source is the Apr 2026 MPR Annexure-II remark (the
  plant is absent from Aug 2026 entirely — see stps_NOTES.md).
  Progress % is recorded for the four Aug under-construction rows
  (Sangrur 89%, Cheema 40%, Lalru 3.5/3 MLD "recently allotted,
  design under process") and the project stage for the eight
  proposed rows (Tender / DNIT / DPR). Funds are "arranged under
  SBM 2.0" for several proposed rows (Dera Bassi 3/3.5/7.5, Sirhind
  4) and "arranged by MC" for Zirakpur 22.5 — a funding SOURCE, not
  an amount, so no figure is entered; the notes record the source.
- **Rajasthan (2 rows).** No cost, funds, contractor or dates are
  published for either Hanumangarh plant. The Jodkiya Phatak
  upgradation (7.5 → 13 MLD, 97.40% complete, due Aug 2026) is
  recorded in the STP row's source text and in stps_NOTES.md; no
  cost is published for the upgrade either, so no second budget row
  is created for it.
- **No cost overruns, no time overruns are computed** — with zero
  sanctioned costs published, there is nothing to overrun against.
  The Sangrur 11 MLD completion slip (30.06.26 → 31.10.26) is a
  timeline move recorded in the notes, not a `time_overrun_months`
  value (no baseline sanction/completion against which to measure
  it in budget terms).

## Budget sources

- Haryana MPR in NGT OA 673/2018, Feb 2025 (NMCG) —
  `raw/haryana_mpr_feb2025.pdf`.
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/42_Haryana -
  MPR Feb 2025.pdf`
- Punjab MPR in NGT OA 673/2018, Aug 2026 (NMCG) —
  `raw/punjab_mpr_aug2026.pdf` (primary); Mar 2026 and Apr 2026 MPRs
  as cross-checks — `raw/punjab_mpr_mar2026.pdf`,
  `raw/punjab_mpr_apr2026.pdf`.
  URLs: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/11_Punjab -
  MPR August,2026.pdf`,
  `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/35_Punjab -
  MPR March 2026.pdf`,
  `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/44_Punjab -
  MPR April 2026.pdf`
- Rajasthan MPR in NGT OA 673/2018, June 2026 (NMCG) —
  `raw/rajasthan_mpr_jun2026.pdf`.
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/17_Rajasthan -
  MPR June 2026.pdf`
