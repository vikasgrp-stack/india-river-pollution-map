# Pennar — STP budgets notes

## Headline: 0 of 21 plants disclose a per-plant sanctioned cost
`stp_budgets.csv` has one row per STP (21 rows): **0 disclosed, 6 partially
disclosed, 15 undisclosed**. Sanctioned cost disclosed: **Rs 0.00 crore**.
Funds released disclosed: Rs 0.00 crore. Funds utilised disclosed:
Rs 0.00 crore. The AP MPR Feb 2026 — the primary source for every plant in
this file — publishes NO costs at all: no sanctioned costs, no funds
released or utilised, no contractors, no award dates for any Pennar STP.
That missing disclosure is itself the finding.

## Partially disclosed (6 rows) — joint figures only, never entered as per-plant sanctions
1. **STP-PEN-011 Kadapa Nanepally 20 MLD** — G.O.MS.No.205 (MA&UD,
   03-07-2018) awards the Kadapa 20 MLD STP contract to M/s Khillari
   Infrastructure Pvt. Ltd., Navi Mumbai: IBM value Rs 34.93 crore, L1 bid
   Rs 36.50 crore. The bid/contract value is NOT a sanctioned cost, so
   `sanctioned_cost_crore` is left blank and the contractor + award date
   are recorded. The AMRUT portal separately lists the whole "Kadapa
   Sewerage and septage management" scheme at Rs 70.82 crore (Contract
   Awarded) — a scheme total (sewers + STP), not the STP alone, so it is
   not entered either. No funds released/utilised published.
2. **STP-PEN-007/008/009 (Nellore APTIDCO trio)** — MoHUA AMRUT portal:
   "Providing 3.90 MLD STP at Akkacheruvupadu-II, Kallurupalli-II &
   Kondlapudi-II & III at Nellore, Rs 13.86 crore, Project Completed".
   One joint figure for three plants; no per-plant split is published, so
   no `sanctioned_cost_crore` is entered on any of the three rows and the
   Rs 13.86 crore must NOT be summed across them.
3. **STP-PEN-014/015 (Kadapa APTIDCO pair)** — MoHUA AMRUT portal:
   "Providing 2.00 MLD STP at Chinnachowk-I & Chalamareddypalli-II at
   Kadapa, Rs 8.04 crore, Contract Awarded". Same treatment: joint figure,
   no per-plant split, not entered, not summable across the two rows.

## Undisclosed (15 rows)
Nellore Janardhan Reddy Colony, Allepuram, Drivers Colony; Tadipatri
Gannevaripalle x3 (CP Colony, Yellanur, APTIDCO); Pulivendula Rotarypuram;
Anantapuramu Thadakaleru 10 MLD; Dharmavaram 4 MLD; Hindupur Kotipi-II;
Anantapur Pandameru-3; Dharmavaram Regatipalli-II; Anantapuramu Tadakaleru
25 MLD (proposed); Hindupur RTC Colony 28 MLD (proposed); Kadapa 15 MLD
(proposed). No cost, funds or contractor figure for any of them was found
in the MPR, the 2021 inventory, the AMRUT portal lists checked, or the
Kadapa GO.

## What was NOT used as a budget
- The Nellore UGD network project (Rs 96.18 crore, AMRUT portal, Contract
  Awarded) is a sewer network, not an STP — not attributed to any plant.
- DPR-stage estimates: none published for any Pennar STP in the sources
  read (unlike the Kosi file, where DPR estimates existed and were kept out
  of the CSV). There is nothing to keep out here.
- The Feb 2026 MPR's statewide totals (e.g. UIDF, AMRUT 2.0) are statewide
  and cannot be apportioned to Pennar plants.

## Sources
- AP MPR Feb 2026 (no costs — the gap itself).
- G.O.MS.No.205, 03-07-2018 (GOAP MA&UD): https://ia601605.us.archive.org/34/items/in.gov.andhra.goir.2018-07-03.E-414228/E-414228.pdf
- MoHUA AMRUT portal, approved-project lists for Nellore and Kadapa
  (URLs in stp_budgets.csv).
