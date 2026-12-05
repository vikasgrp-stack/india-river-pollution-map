# Mahi STP budgets — build notes

## Headline numbers

- **54 budget rows, 1:1 with `stps.csv` on `stp_id`.**
- **Disclosed: 3 of 54 rows, Rs 242.31 crore total** (Undera 21 MLD Rs 39.81 cr; Tarsali under-construction Rs 101.25 cr; Sherkhi under-construction Rs 101.25 cr). All three figures are AMRUT portal approved-project costs.
- **Undisclosed: 51 of 54 rows.** No sanctioned cost, no funds released, no funds utilised and no contractor is published for any of them in any source consulted — missing disclosure is itself a finding.
- **Funds released / funds utilised: published for 0 of 54 plants. Contractor: published for 0 of 54 plants.**
- **Cost overrun / time overrun: computed for 0 plants** (no baseline + actual pairs exist).

## The three disclosed rows

| STP | Project (AMRUT portal, Vadodara list) | Sanctioned (Rs cr) | Milestone | Caveat |
|---|---|---|---|---|
| STP-MHI-014 Undera 21 MLD (operational) | "VMC: 21 MLD STP at Undera, Vadodara" | 39.81 | Project Completed | Second AMRUT entry for the same plant at Rs 6.42 cr — see below |
| STP-MHI-033 Tarsali 50 MLD (under construction) | "AMRUT 2.0: TRANCHE 2: VMC: 60 MLD STP Tarsali" | 101.25 | Contract Awarded | AMRUT says 60 MLD; MPR says the UC plant is 50 MLD (and the operational one 100 MLD) |
| STP-MHI-031 Sherkhi 100 MLD (under construction) | "AMRUT 2.0: TRANCHE 2.0: VMC: 60 MLD STP at Sherkhi" | 101.25 | Contract Awarded | AMRUT says 60 MLD; MPR says the UC plant is 100 MLD |

Source for all three: MoHUA AMRUT portal — List of Approved Projects, Vadodara (fetched by curl 2026-11-28; HTML copy in `work/stps/raw/amrut_vadodara_list.html`):
https://amrut.mohua.gov.in/approvedProjects/list/c3cwOVlFOG1BckF5cE9mQVVFbWhSdz09/OUplZzdIT2gxeVZvaE5KU29rMndRdz09

## Judgement calls — the disclosed three

- **Undera: Rs 39.81 cr vs Rs 6.42 cr.** The AMRUT Vadodara list carries the 21 MLD Undera STP twice: "VMC: 21 MLD STP at Undera, Vadodara" (Rs 39.81 cr, Project Completed) and "AMRUT 2.0: Construction of 21 MLD STP at Undera, Vadodara (Extension of Phase I)" (Rs 6.42 cr, Project Completed). Rs 39.81 cr is used as the plant cost: at ~Rs 1.9 cr/MLD it matches the norm for a 21 MLD plant, while Rs 6.42 cr (~Rs 0.3 cr/MLD) is implausibly low for a whole STP and reads as a Phase-I extension/network component. The Rs 6.42 cr entry is recorded here as the alternate. If the two entries are in fact two phases of one sanction, the plant's total sanctioned cost would be Rs 46.23 cr — that reading is not adopted because the portal gives no link between the entries.
- **Tarsali and Sherkhi: the AMRUT capacity does not match the MPR capacity.** Both AMRUT entries say 60 MLD; the MPR Annexure-I(B) says Tarsali UC is 50 MLD and Sherkhi UC is 100 MLD. The figures are attached to the under-construction rows (the AMRUT milestone "Contract Awarded" matches under-construction status, and there is no other Tarsali/Sherkhi plant under construction for them to belong to) with the mismatch stated in the row notes. They are **not** attached to the operational 100 MLD Tarsali plant (STP-MHI-013), whose cost remains undisclosed.
- **The identical Rs 101.25 cr.** Both the Tarsali and Sherkhi AMRUT entries are exactly Rs 101.25 crore. That may be a genuine coincidence (a standard sanction size for a 60 MLD package) or a portal duplication. It is recorded, not resolved. Do not add the two together as if they were one sanction — they are two rows for two plants.
- **No double-counting with network schemes.** The AMRUT Vadodara list carries ~20 further sewerage entries (gravity lines, pumping stations, drainage networks — e.g. Rs 74.25 cr for Sevasi & Bhayli, Rs 73.13 cr for Bil, Rs 39.49 cr for Gorwa/Undera/Karodiya). None is attached to any STP row: they are network costs, not plant costs. They are listed here so a reader can see what was deliberately left out.

## Scheme-level figures — recorded, not attached as plant costs

Whole-scheme costs are **not** STP-alone costs. They are recorded in the relevant budget-row notes (and here) with that caveat, never as the plant's cost:

- **Anand — Rs 90 crore Phase-2 sewerage scheme.** AMRUT Anand list: "Sewerage Management Project-Phase-2 at Anand Municipality", Sewerage/Septage, Rs 90 crore, Contract Awarded. Town-level scheme covering Anand-1/2/3/Karamsad and the network; not attributable to any single plant. (Noted on STP-MHI-015/016/017/018.)
- **Anand — Rs 14.0625 crore new 10 MLD STP, and the cancelled Anand-4.** AMRUT Anand list: "CONTRUCTION OF NEW STP- 10 MLD at T.P. 10, F.P.NO.248 IN ANAND MUNICIPALITY", Rs 14.0625 crore, Contract Awarded. The Gujarat MPR Annexure-I(B) #36 marks the Anand 10 MLD plant ("Anand-4") as **Project Cancelled**. The MPR (Aug 2026, STP-specific) is followed over the portal milestone: no Anand 10 MLD row is carried, and the Rs 14.0625 crore is not attached to any row. If the AMRUT project is a different, live 10 MLD STP, a row and a disclosed budget should be added on re-check.
- **Anand — other town-level entries (not plant costs).** Rs 5.0625 crore sewer raising main (Lotiya Bhagol pumping station → T.P-8 STP); Rs 29.25 crore augmentation of 3 sewerage pumping stations; Rs 31.5 crore transmission network of treated water "FROM LAMBHVEL STP" to Goya Talav. The "Lambhvel STP" name appears nowhere in the MPR — see `stps_NOTES.md` gap 8.
- **Godhra — Rs 48.375 crore sewerage project.** AMRUT Godhra list: "TRENCH 3: GODHRA SEWERAGE PROJECT", Sewerage/Septage, Rs 48.375 crore, Contract Awarded. Whole sewerage project, not the 27.6 MLD STP alone. (Noted on STP-MHI-021.)
- **Vadodara — Rs 317 crore Chhani reuse scheme.** AMRUT Vadodara list: "Reuse of 42 MLD Treated Waste Water from Chhani STP", Rs 317 crore, Contract Awarded. A treated-water reuse scheme (42 MLD from the 50 MLD Chhani plant), not the Chhani STP's construction cost. (Noted on STP-MHI-010.)
- **Banswara — Rs 10.44 crore, none of it sewerage.** AMRUT Banswara list has two projects, both water-body rejuvenation: "Rejuvenation of Nathelav and Dialab talab" (Rs 6.77 cr) and "Rejuvenation of Rajtalab Banswara" (Rs 3.672 cr). No sewerage project is listed for Banswara; both Banswara STP rows stay undisclosed.

## The Kaalol / Kalol portal mix-up — Rs 38.47 crore NOT used

The AMRUT portal's "KAALOL" list carries "Sewage Treatment Plant of 33.1 MLD for Kalol Nagarpalika with 5 Years O & M", Rs 38.47 crore, Project Completed, plus two further Kalol sewerage entries (Rs 35.41 cr, Rs 12.94 cr). This figure is **not** attached to the Kaalol 4.77 MLD plant (STP-MHI-028), for three reasons: (1) the MPR lists Kaalol (Panchmahal) at 4.77 MLD — a 33.1 MLD plant would be ~7× the town's sewage; (2) the portal's "KALOL" page (Gandhinagar district) itself carries water-supply projects named "Kaalol Nagarpalika", i.e. the two ULBs' data is crossed on the portal; (3) Kalol (Gandhinagar, Sabarmati basin) is a much larger industrial town where a 33.1 MLD STP is plausible. The Rs 38.47 crore almost certainly belongs to Kalol, Gandhinagar — not to this file. Recorded here and in the STP-MHI-028 budget note so a later check can confirm rather than rediscover the trap. (CPCB 2021 lists no STP for either Kalol or Kaalol, so it cannot break the tie.)

## What the AMRUT lists show for the other towns

AMRUT lists were fetched for every Mahi-basin town with an AMRUT ULB page (HTML copies in `work/stps/raw/`). None of the following towns has any sewerage/septage project on its AMRUT list — only water supply, water-body rejuvenation and parks — so their rows stay undisclosed: Khambhat (water supply Rs 47.54 cr + Rs 10.13 cr + Rs 20.99 cr; Nareshwar Lake Rs 9 cr + Rs 1 cr), Dahod (water supply Rs 11 cr), Balasinor (Sudarshan Talav Rs 4.2 cr; water supply Rs 10.13 cr + Rs 15.39 cr), Lunavada (Kishan Sagar Talav Rs 4.2 cr; water supply Rs 10.50 cr; garden Rs 1.69 cr), Chhota Udepur (Kusum Sagar Lake Rs 3 cr + Rs 1 cr; garden Rs 1.69 cr + Rs 0.30 cr; water supply Rs 2.45 cr), Jhalod (Bhoja Lake Rs 2.04 cr + Rs 1 cr; garden Rs 1.69 cr; water supply Rs 15.56 cr), Shahera (water supply Rs 2.25 cr + Rs 4.50 cr; talav Rs 3.6 cr + Rs 1 cr), Santrampur (Sant Lake Rs 4.2 cr; water supply Rs 11.88 cr; garden Rs 0.14 cr), Devgadh Baria (Man Sarovar Rs 4.2 cr; water supply Rs 2.81 cr + Rs 6.75 cr), Savli (water supply Rs 8.61 cr), Sojitra (garden Rs 1.13 cr; Moglai Talav Rs 4.2 cr), Kushalgarh (Pandvasath Talab Rs 3.61 cr; water supply Rs 4.00 cr). Sagwara and Dungarpur have no AMRUT ULB page at all; the ten MP towns (Jhabua, Alirajpur, Meghnagar, Petlawad, Jobat, Thandla, Ranapur, Sardarpur, Bhavra) are not AMRUT cities and have no AMRUT list — their SBM 2.0 programme costs are not published per plant in the MPR either.

## Other sources checked for costs (none found)

- **Gujarat MPR Aug 2026:** no per-STP cost table. Its only large money figure is a state-level Rs 2,147 crore approval (GR dated 26/11/2019) for river action plans as a whole — not attributable to any STP.
- **Rajasthan MPR Aug 2026:** the word "crore" does not appear once in the document. No STP cost, funds or contractor data of any kind.
- **MP MPR Jul 2026:** no per-plant cost data for the SBM 2.0 plants.
- **CPCB 2021 inventory:** no cost data.
- **Banswara ADB subproject (RSTDSP, May 2020 IEE):** the sewerage subproject exists (9.6 MLD STP, C-Tech) but no sanctioned-cost figure usable as an STP-alone cost was extracted in this build; the IEE's cost tables are scheme-level and were not fetched to `raw/`. A follow-up could fetch the IEE and record the scheme cost with the usual caveat.
- **Gujarat MPR Annexure-II "STPs Results" tables** carry GPCB sample IDs (e.g. Tarsali 90701, Gajarawadi 22903) but no financial data.

## Gaps

1. **51 of 54 plants have no published cost at all.** The three disclosed figures are all Vadodara AMRUT 2.0 costs; the entire Anas/Panam/Som/Mahi-stem tail of the file (39 plants outside Vadodara's three) has zero cost disclosure.
2. **Zero funds-released / funds-utilised / contractor figures** for any plant, including the three disclosed ones.
3. **The Tarsali/Sherkhi capacity mismatches** (60 MLD on AMRUT vs 50/100 MLD in the MPR) need the VMC sanction orders to resolve.
4. **Undera's second entry (Rs 6.42 cr)** needs the VMC records to confirm whether it is a separate phase or a component of the Rs 39.81 cr sanction.
5. **Anand 10 MLD (Rs 14.0625 cr) vs MPR "Project Cancelled"** — unresolved; see above.
6. **Banswara 9.6 MLD plant cost** — the RSTDSP/ADB IEE may carry a scheme cost; not extracted in this build.
7. **No O&M / annual budget figures** for any plant (the file's `project_name`/`sanctioned_cost_crore` columns are capital-cost only; annual O&M is a separate gap the map's accountability section will need).
