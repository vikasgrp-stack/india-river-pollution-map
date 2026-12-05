# Betwa STP budgets — build notes

## Headline numbers

- **1 of 24 rows disclosed, total Rs 22.00 crore** — and the figure is a
  whole-scheme figure, **not an STP-alone cost**:
  - Vidisha 22.25 MLD (STP-BET-001) — **Rs 22.00 crore** (AMRUT
    sewerage scheme for the whole town).
- **23 of 24 rows undisclosed.** No per-plant sanctioned cost, funds
  released, or funds utilised is published for any Betwa STP.
- **No contractor is published for any plant.** No award date, no
  completion date (other than the MPRs' own scheduled completions), no
  cost-overrun or time-overrun figure is published for any plant.
- **No funds-released or funds-utilised figure exists for any plant.**
  That is the single largest accountability gap in this layer: the state
  MPRs publish capacities and monthly utilisation but no money per plant.

## Disclosed rows

| id | Plant | Figure | What the figure actually is | Source |
|---|---|---|---|---|
| STP-BET-001 | Vidisha STP 22.25 MLD | Rs 22.00 cr | AMRUT approved project "Sewerage scheme Vidisha", Sewerage/Septage, milestone "Contract Awarded" — whole-town sewerage scheme, not the 22.25 MLD STP alone | MoHUA AMRUT portal, approved-project list for Vidisha — https://amrut.mohua.gov.in/approvedProjects/list/NjFYOGJ5OG5hb2NJZ1pmSWMxUUFldz09/MGluZ2hIOVNHK2dFcWpkaXJ1SFJLQT09 — verified by direct fetch 2026-11-28 (HTML copy in `work/stps/raw/amrut_vidisha_list.html`) |

## Scheme-level figures NOT in the CSV

These exist in public sources but cannot be attributed to one plant, so
they are recorded here only — never in `stp_budgets.csv`:

- **Vidisha water-body rejuvenation, Rs 1.2155 crore × 2** — the same
  AMRUT Vidisha list carries "Rejuvnation of chorghat nallah" (Rs 1.2155
  crore, Contract Awarded) and "Rejuvnation of Neemtal Lake" (Rs 1.2155
  crore, Contract Awarded). These are drain/lake works, not STP costs;
  the Chorghat nallah is one of the drains the action plan says was
  diverted to the Vidisha STP, but the spend cannot be tied to the STP
  row.
- **Mandideep integrated scheme (ADB)** — the MPPCB action plan (c.
  2019) says Mandideep's integrated sewage treatment and disposal scheme
  was forwarded to the ED, MPUDC for approval and "entire scheme has
  been included in ADB", with approval expected after elections. No cost,
  no contractor and no approval outcome is published anywhere consulted.
  The five Mandideep rows (STP-BET-012–016) therefore stay undisclosed.
- **An AMRUT sewerage figure of Rs 374.41 crore was found but NOT used.**
  A second AMRUT approved-project list (fetched 2026-11-28) shows a
  "Sewerage System" project of Rs 374.41 crore, milestone "NIT Issued"
  (HTML copy in `work/stps/raw/amrut_unknown_list.html`), but the list
  page names no city and the ULB code cannot be tied to any Betwa town
  from the published record. It is recorded here so a later check can
  attribute it if the city is identified — it is not in any row.

## Figures not used and why

- **The Rs 374.41 crore AMRUT sewerage figure** — see above; city
  unattributed.
- **Vidisha's Rs 22.00 crore is a scheme figure, not an STP cost.** The
  AMRUT portal lists one sewerage project for the whole town; the
  22.25 MLD STP, the sewer network and the house connections are all
  inside it. It is carried in the Vidisha row as the scheme's sanctioned
  cost with that caveat in the row note, following the Tapi precedent
  (Burhanpur/Jalgaon AMRUT scheme figures).
- **No per-plant cost exists in either state MPR.** The MP MPR Jul 2026
  and the UP MPR Sep 2024 publish no sanctioned cost, funds
  released/utilised or contractor column for any STP. That absence is
  the finding, not a gap in this build.

## Undisclosed rows (23)

Every other row in `stp_budgets.csv` has `budget_status` "undisclosed"
and blank cost/funds/contractor columns, with the MPR that is the
plant's primary source as `budget_source_name`:

- **Madhya Pradesh (18 rows):** STP-BET-002, 003 (Sanchi, Khurai — under
  construction; scheduled completions Jan-28 and Mar-28 from the MPR),
  004, 005 (Bina Etawa, Ganj Basoda), 006 (Kurwai — scheduled completion
  Sep-27), 007, 008, 009 (Tikamgarh ×3), 010 (Orchha), 011 (Baldeogarh),
  012, 013, 014, 015, 016 (Mandideep ×5), 017 (Begumganj — scheduled
  completion Sep-27), 018 (Rahatgarh — Sep-27), 019 (Gairatganj —
  scheduled completion Dec-27) — MP MPR Jul 2026.
- **Uttar Pradesh (5 rows):** STP-BET-020 (Jhansi 26 MLD operational),
  021 (Hamirpur), 022 (Mauranipur), 023 (Baruasagar), 024 (Talbehat) —
  UP MPR Sep 2024. The four SBM 2.0 proposed plants are all at "DPR
  under preparation" stage, so no cost, contractor or date exists to
  publish yet.

## Sources

| # | Source | Used for |
|---|---|---|
| 1 | Madhya Pradesh MPR in NGT OA 673/2018, Jul 2026 (NMCG) — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/22_Madhya%20Pradesh%20-%20MPR%20July%202026.pdf | `budget_source_name` for all 18 MP undisclosed rows; scheduled completions for Sanchi, Khurai, Kurwai, Begumganj, Rahatgarh, Gairatganj; confirms no per-plant cost is published |
| 2 | Uttar Pradesh MPR in NGT OA 673/2018, Sep 2024 (NMCG) — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/9_Uttar%20Pradesh%20-%20MPR%20September%202024.pdf | `budget_source_name` for all 5 UP rows; confirms no per-plant cost is published |
| 3 | MoHUA AMRUT portal approved-project list — Vidisha (fetched by curl 2026-11-28; HTML copy in `work/stps/raw/amrut_vidisha_list.html`) | Disclosed figure for STP-BET-001 (Rs 22.00 crore); Chorghat nallah and Neemtal Lake figures (NOTES only) |
| 4 | MoHUA AMRUT portal approved-project list, city unattributed (fetched by curl 2026-11-28; HTML copy in `work/stps/raw/amrut_unknown_list.html`) | Rs 374.41 crore sewerage figure NOT used — see "Scheme-level figures NOT in the CSV" |
| 5 | MPPCB "Action Plan for Rejuvenation of River Betwa (Mandideep to Vidisha)" — http://www.mppcb.mp.gov.in/proc/poll-st-A-%20PLAN%2019/Action_Plan-Rejuvenation_of_River_Betwa.pdf | Mandideep ADB scheme, no cost published (NOTES only) |
