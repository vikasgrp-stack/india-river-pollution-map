# Chambal STPs — notes

## What this file is

62 rows (67 physical plants — 5 rows are grouped aggregates, see below) in the
Chambal basin, across Madhya Pradesh (41 rows, 1,216.18 MLD) and Rajasthan
(21 rows, 225.00 MLD). Total designed capacity **1,441.18 MLD**; operational
capacity **946.20 MLD** (36 plants); under construction **436.10 MLD**
(22 rows); proposed **58.88 MLD** (4 rows). Utilised **641.81 MLD**
(67.8% of the 946.20 MLD of assessed capacity — all 36 operational plants
have a utilisation figure).

Town totals (this dataset, plant-level sums):

| Town | Rows | Capacity (MLD) | Utilised (MLD) |
|---|---:|---:|---:|
| Kota | 8 | 158.00 | 102.60 |
| Indore | 15 | 747.50 | 351.96 |
| Ujjain | 4 | 207.88 | 100.00 |
| Dewas | 4 | 49.50 | 9.72 |
| Ratlam | 2 | 37.50 | 22.31 |
| Morena | 2 | 46.00 | 8.10 |
| Bhind | 2 | 29.90 | 7.00 |
| Dholpur | 3 | 23.00 | 11.55 |
| Neemuch | 3 | 18.35 | 5.61 |
| Bundi | 2 | 14.50 | 8.00 |
| Sanwer | 1 | 12.00 | — |
| Shajapur | 1 | 11.20 | 7.00 |
| Baran | 2 | 11.00 | — |
| Jhalawar | 2 | 7.50 | 5.46 |
| Sheopur | 1 | 6.00 | — |
| Rawatbhata | 1 | 4.00 | — |
| Badnagar | 1 | 4.00 | — |
| Keshoraipatan | 2 | 4.00 | — |
| Jhalrapatan | 1 | 3.00 | 2.50 |
| Mhowgaon | 1 | 3.00 | — |
| Mandsaur | 1 | 24.00 | — |
| Nagda | 3 | 19.35 | — |
| **Total** | **62** | **1,441.18** | **641.81** |

Indore dominates the file (747.50 MLD, 52% of basin capacity) and Kota is the
accountability core (see below). Note the utilisation pattern: Dewas treats
only 9.72 of 48 MLD (20%), Ujjain's Salsa Village plant only 22.00 of
92.50 MLD (24%), Nagda has no operational plant at all yet.

## Sources

- CPCB National Inventory of Sewage Treatment Plants, March 2021 (Rajasthan,
  Madhya Pradesh and Uttar Pradesh annexures) — capacity, utilisation,
  technology, commissioning year, single compliance flag. File:
  `raw/cpcb_inventory_2021.pdf` (+ `.txt`). **Primary where it disagrees with
  other sources on capacity/technology for the 2021-vintage plants.**
- NGT OA 189/2023(CZ), Babu Lal Jajoo vs State of Rajasthan & Ors., judgment
  16-Oct-2025 (hearing concluded 10-Oct-2025), Central Zonal Bench, Bhopal —
  the 8 Kota STPs (p. 32 table), the Rs 7.20 crore fine, generation vs
  treatment, sewer coverage, RSPCB Feb 2024 sampling of all 8 Kota STPs.
  File: `raw/ngt_oa189_2023_judgment_20251016.pdf` (+ `.txt`); the p. 32
  table is rendered as `raw/ngt_p32-032.png` because pdftotext drops it.
- Govt. of Rajasthan compliance report in NGT OA 606/2018, filed 28-Jan-2025
  — Annexure-1 (town STP flow data), Annexure-2 (operational STPs, per-plant
  capacity/technology/utilisation/reuse), Annexure-3 (under-construction
  STPs), Annexure-8 (compliance report: per-plant BOD/COD/TSS/FC at the
  discharge point + "Under Limit" / "As per Designed Parameters" verdicts).
  File: `raw/rajasthan_oa606_compliance_20250128.pdf` (+ `.txt`).
- Rajasthan MPR, Oct 2021 (NMCG, NGT OA 673/2018) — the RUIDP Kota scheme
  (5 STPs, 78 MLD, Rs 584 crore, completion June 2022) and Oct 2021
  utilisation for Jhalawar, Jhalrapatan and Kota. File:
  `raw/rajasthan_mpr_oct2021.pdf` (+ `.txt`).
- MP MPR, Mar 2026 (NMCG, NGT OA 673/2018) — Annexure-I (81 operational
  STPs, per-plant capacity/utilisation/reuse/scheme/compliance), Annexure-II
  (254 under-construction STPs), Annexure-III (proposed STPs). **Primary for
  all Madhya Pradesh rows.** File: `raw/mp_mpr_mar2026.pdf` (+ `.txt`).
  MP MPR, Mar 2025 (`raw/mp_mpr_mar2025.pdf`) used to check compliance
  vintages (see "The compliance flip" below).
- CSE SFD Lite Report, Indore, Sep 2020 (`raw/sfd_indore_2020.pdf`) —
  Kabitkhedi technologies and operators (12 MLD UASB 2006, 78 MLD UASB 2006,
  245 MLD SBR 2016; 245 MLD run by Enviro Control Associates, 12/78 MLD by
  Aqua Gases).

## The Kota fine — the accountability core

NGT OA 189/2023(CZ), judgment 16-Oct-2025 (Justice Sheo Kumar Singh,
Expert Member Sudhir Kumar Chaturvedi):

- **Environmental compensation Rs 7.20 crore, split equally: Rs 3.60 crore
  on Nagar Nigam Kota and Rs 3.60 crore on Kota Super Thermal Power Station
  (KSTPS)**, at Rs 5 lakh per month per offending drain/STP from 1-Apr-2020,
  recoverable by RSPCB. KSTPS was also directed to stop discharging polluted
  water into the Chambal immediately, install cooling towers and complete
  treatment facilities by March 2026.
- **Kota generates 236.17 MLD of sewage** (Nagar Nigam Kota (North) letter,
  15-Feb-2024) but treats only **80.84 MLD through 8 STPs totalling 158 MLD
  capacity**, leaving **155.33 MLD untreated** (Feb 2024 position). By Jan
  2025 the same 8 plants were treating **102.60 MLD** (OA 606 Annexure-1) —
  on the Feb 2024 generation figure that leaves ~133.57 MLD untreated
  (derived, not a published figure).
- **Sewerage coverage is the binding constraint:** only 49,890 of 141,568
  households connected to the main sewer line; 750 km of 1,053 km of sewer
  laid. The Tribunal directed all households to be connected by March 2026.
  18 polluted drains were identified; RSPCB issued s.33A Water Act
  directions on 15-Feb-2024 to stop untreated discharge and divert all
  nallahs to STPs.
- The judgment repeatedly cites Times of India reporting on Chambal
  pollution and the threat to the gharial sanctuary and Gangetic dolphins.

### The 8 Kota STPs (NGT judgment p. 32 table — totals 158 MLD)

| # | Plant | Capacity | Status in judgment |
|---|---|---:|---|
| 1 | Oxizone Park | 2 MLD | Operational |
| 2 | Sajidehra | 30 MLD | Operational |
| 3 | Balita | 30 MLD | Operational |
| 4 | Balita | 6 MLD | Operational |
| 5 | Balita | 15 MLD | Operational |
| 6 | Kala Talab | 15 MLD | Operational |
| 7 | Dhakadkeri | 40 MLD | Operational |
| 8 | Dhakadkeri | 20 MLD | Under upgradation since Jan 2024 |

Three (Oxyzone 2, Balita 15, Dhakadkeri 40) "have come into operation in
last month" (Jan 2024). The five RUIDP STPs of 78 MLD (Oct 2021 MPR:
"Total 05 STP's are proposed under different scheme with the total capacity
of 78 MLD… Budget: Total cost is 584 Crore… RUIDP Fund", completion June
2022) reconcile exactly as **Balita 6 + Balita 15 + Kala Talab 15 +
Dhakadkeri 40 + Oxizone 2 = 78 MLD**. That reconciliation is ours (the
sources never list the five by name together); it is flagged as such, not
stated as a sourced fact. The Oct 2021 MPR's progress table supports it:
Balita Ladpura 6 (48%), Dhakarkheri 40 (42%), Kala Talab 15 (58%),
IL Township 2 (14%) were all under construction then.

### RSPCB sampling of all 8 Kota STPs, 07/12/13-Feb-2024

6 meet the prescribed standards; 2 fail:

| Plant | Failing parameter(s) |
|---|---|
| Balita 30 MLD | Phosphate 1.48 mg/l vs prescribed 1 mg/l |
| Sajidheda 30 MLD | TSS 39 mg/l vs 20; nitrogen 12.72 mg/l vs 10 |

The cited limits (TP 1, TSS 20, N 10) are the NGT 2019 norms, so the 6/2
split is graded as NGT compliance in this file (`inspection_date`
2024-02). For MoEFCC 2017 (BOD 30, TSS <100, FC <1,000; no TP/TN limit)
all 8 pass — the two failures are on NGT-only parameters — so MoEFCC is
"True" for all 8. **Tension, stated plainly:** the Jan 2025 OA 606
Annexure-8 water-quality table calls all 8 Kota STPs "Under Limit"
(Balita 30 COD 28.0; Sajidheda 30 COD 35.6; the rest COD 21.2–44.0) —
but that table reports BOD/COD only against design/MoEFCC-style limits,
not the TP/TN/TSS-20 parameters that failed in Feb 2024. The two
assessments measure different things; both are preserved here and in each
plant's `source` field. Dhakadkeri 20 MLD is coded operational although the
judgment lists it as under upgradation since Jan 2024: RSPCB sampled it in
Feb 2024 as one of the 8, and it was among the 6 meeting standards.

## How compliance was graded — read this before using the flags

Standards: NGT 2019 norms (BOD 10, COD 50, TSS 20, TN 10, TP 1, faecal
coliform 230 MPN/100 ml) vs MoEFCC notification 13.10.2017 (BOD 30,
TSS <100, faecal coliform <1,000; no COD/TP/TN limit). Four evidence
groups, in priority order:

1. **Kota 8 → NGT per the Feb 2024 RSPCB sampling** (6 True, 2 False),
   MoEFCC True for all 8 (see above). `inspection_date` 2024-02.
2. **Jhalawar 6 MLD + Jhalrapatan 3 MLD → NGT False / MoEFCC True,
   per-parameter** from the OA 606 Annexure-8 lab values (Jhalawar: BOD
   15.0, COD 85.0, TSS 55.0, FC 97; Jhalrapatan: BOD 13.4, COD 84.0,
   TSS 44.0, FC 230). Both exceed NGT BOD 10 and TSS 20 but sit inside
   MoEFCC BOD 30 / TSS 100 / FC 1,000. The report's own verdict for both
   is "As per Designed Parameters (Under Upgradation)" — the per-parameter
   NGT grading is ours and is recorded as such. `inspection_date` 2025-01
   (report vintage; sampling date not stated).
3. **Dholpur 10 + 3 MLD, Bundi 8 MLD → MoEFCC True, NGT blank.** OA 606
   Annexure-8 calls each "Under Limit" with BOD/COD/TSS/FC all inside
   MoEFCC limits (Bundi: BOD 8.6, COD 30.05, TSS 9.44, FC 165; Dholpur
   Tagawali: BOD 7.8, COD 31.47). TN/TP are not reported, so NGT
   compliance cannot be proven and is left blank — the Hindon/Sabarmati
   convention for a single-flag "Compliant" source.
4. **All 36 operational MP plants → MoEFCC True, NGT blank.** Their only
   compliance evidence is the MP MPR's single "Compliant" flag (self-reported
   state return). Meeting that flag cannot prove NGT compliance.
5. **22 under-construction + 4 proposed rows → both flags blank.**

Result: NGT meet 6 / fail 4 / not assessed 52; MoEFCC meet 36 / fail 0 /
not assessed 26. **Zero MP plants are shown as meeting NGT norms** — that
is a data artefact (group 4 is ungraded against NGT), not a finding that
no MP plant meets NGT norms.

### The compliance flip — Indore Kabitkhedi 12 and 78 MLD

The MP MPR of Apr 2023 lists Kabitkhedi 12 MLD and 78 MLD as
**Non-Compliant** (245 MLD Compliant). The Mar 2025 and Mar 2026 MPRs
list all three as **Compliant**, with no explanation of what changed
(rehabilitation was proposed for the two UASB plants in the 2020 SFD
report). This file follows the freshest MPR (Mar 2026). The flip is
recorded because the MPR flag is self-reported and has moved before.

### Other vintage conflicts (all recorded, none silently resolved)

- **Kota sewage generation:** 236.17 MLD (Nagar Nigam letter Feb 2024,
  adopted by the NGT) vs **140.54 MLD** (OA 606 Annexure-1, Jan 2025).
  Both are government-filed figures; the gap (95.63 MLD) is unexplained.
  This file uses 236.17 MLD as the Tribunal-adopted figure.
- **Kota utilisation:** 80.84 MLD (Feb 2024, NGT) vs 102.60 MLD (Jan 2025,
  OA 606, per-plant sum 22.73+30.00+17.82+12.00+4.00+1.80+2.90+11.35 =
  102.60 exactly). Per-plant figures are the Jan 2025 ones.
- **Dhakadkeri 20 MLD utilisation is 17.82 MLD in both Oct 2021 and Jan
  2025** — an identical repeat across 3+ years, suggesting a stale
  carried-forward figure rather than two measurements. Flagged, not
  adjusted.
- **Dholpur Shekhupur 3 MLD:** CPCB 2021 says utilised 3.00; OA 606 Jan
  2025 says 1.75. Freshest used.
- **Bundi Devpura 8 MLD:** CPCB 2021 says utilised 2–3 MLD and
  Non-Complying; OA 606 Jan 2025 says utilised 8.00 and Under Limit.
  Freshest used; the swing is unexplained in the sources.
- **Sajidheda 30 MLD utilisation:** CPCB 2021 7–8 MLD → Oct 2021 MPR
  22.00 → Jan 2025 30.00 (at full capacity). The rise tracks the sewer
  connections reaching the plant; recorded as published.
- **Indore NMCG scheme label:** the Jan 2025 MPR lists "Indore 3 STPs,
  195 MLD, NMCG, LoA issued" (= 35+120+40); the Mar 2026 MPR lists the
  40 MLD plant under AMRUT 2.0 and the 35 + 120 MLD plants under NMCG.
  The scheme label moved between vintages; the plants and capacities are
  the same.
- **Jhalawar 3 MLD WSP:** CPCB 2021 lists it operational (2015, utilised
  1.7, Non-Complying). The Jan 2025 OA 606 filing counts Jhalawar
  operational as exactly 1 STP / 6 MLD (Gagron Road) and the 3 MLD WSP
  appears nowhere in it. It is excluded from this file on the fresher
  source; it may have been decommissioned or merged — unresolved, see
  "Plants checked and EXCLUDED".

## Overlap with the Yamuna file (data/yamuna/stps.csv, read-only)

**Zero overlaps.** The Yamuna file was checked town by town (Kota,
Dholpur, Bundi, Jhalawar, Jhalrapatan, Keshoraipatan, Rawatbhata, Baran,
Indore, Ujjain, Dewas, Neemuch, Ratlam, Nagda, Morena, Bhind, Mandsaur,
Shajapur, Sanwer, Mhowgaon, Sheopur, Badnagar) — no Chambal-basin plant
sits in it. The one near-miss:

- **Etawah 10.445 MLD (Yamuna file STP-UP-038)** — Etawah town sits at the
  Chambal–Yamuna confluence, but the CPCB inventory (Uttar Pradesh) states
  its treated sewage "is discharge[d] into river yamuna". It is a Yamuna
  plant, correctly filed there, and is NOT duplicated here. No capacity is
  double-counted in any headline.

The Yamuna file was not edited.

## The fold-in question: Kshipra, Khan — and where the boundary falls

**Decision: the Kshipra and Khan STPs are folded INTO this file; the Banas
basin is NOT.**

- **Kshipra (Ujjain, Dewas) and Khan (Indore, via Saraswati) are in.**
  They are first-order Chambal tributaries: the Khan joins the Kshipra,
  and the Kshipra meets the Chambal near Alot (Ratlam–Mandsaur–Jhalawar
  tri-junction). Indore (747.50 MLD) is by far the largest sewage source
  in the basin and Ujjain is the pilgrimage city on the Kshipra (Simhastha
  2028 is the stated driver of the current Indore cleanup programme) —
  leaving them out would gut the basin account. The MP MPR itself treats
  the Khan as its model river ("For River Khan, total quantity of sewage
  affecting the river is 350 MLD… 9 STPs"). The same first-order logic
  covers the Kalisindh (Jhalawar, Shajapur via the Chillar), the Parbati
  (Baran, Sheopur via the Seep), the Shivna (Mandsaur) and the Mej
  (Bundi). A future split into a standalone Kshipra dataset is possible —
  the rows are grouped by town and carry their tributary in the notes, so
  a split would be mechanical — but basin-level accounting keeps them
  here, following the Hindon precedent (Kali West, a Hindon tributary,
  folded into the Hindon file).
- **Banas basin is out.** The Banas is itself a major river system
  (Jaipur 513 MLD operational alone, plus Tonk, Bhilwara, Chittorgarh,
  Sawai Madhopur) — including it would triple this file and swamp the
  Chambal account. It deserves its own dataset if ever built. Excluded on
  this basis: Jaipur, Tonk, Bhilwara, Chittorgarh (Berach → Banas),
  Sawai Madhopur, Karauli, Hindaun City, Gangapur City. Note the
  asymmetry is a judgement call: Banas and Kshipra are both first-order
  Chambal tributaries; the distinction is scale and the existence of a
  standalone reporting identity, not hydrology. A coordinator revisiting
  this should re-examine it.
- **Sanwer** (2 proposed STPs, 12 MLD) is on the Kshipra upstream of
  Ujjain and is included on the same basis.

## Grouped rows (5 rows, 10 physical plants)

Where only an aggregate capacity is published for a set of plants, the
file carries one row naming the count, rather than inventing per-plant
capacities:

| Row | Plants | Aggregate |
|---|---|---|
| STP-CHA-045 | Indore 120 MLD (2 STPs), under construction, AMRUT 2.0 | 120 MLD |
| STP-CHA-059 | Ujjain 24.38 MLD (2 STPs), proposed, NMCG, re-tendered | 24.38 MLD |
| STP-CHA-060 | Dewas 1.5 MLD (2 STPs), proposed, AMRUT 2.0 | 1.5 MLD |
| STP-CHA-061 | Morena 21 MLD (2 STPs), proposed, AMRUT 2.0 | 21 MLD |
| STP-CHA-062 | Sanwer 12 MLD (2 STPs), proposed, Vishesh Nidhi | 12 MLD |

Physical plant count is therefore 67 (62 rows − 5 grouped rows + 10
plants). Headline capacity (1,441.18 MLD) counts each grouped aggregate
once, so nothing is double-counted.

## Per-plant trace (capacity / utilisation / compliance / technology)

| Id | Plant | Capacity source | Utilisation source | Compliance source | Technology source |
|---|---|---|---|---|---|
| STP-CHA-001 | Oxizone Park 2, Kota | NGT Oct 2025 p.32 | OA 606 Jan 2025 (1.80) | RSPCB Feb 2024 (meet) | OA 606 (SBR) |
| STP-CHA-002 | Sajidehra 30, Kota | NGT Oct 2025 p.32; CPCB 2021 | OA 606 Jan 2025 (30.00) | RSPCB Feb 2024 (fail) | CPCB 2021 (SBR) |
| STP-CHA-003 | Balita 30, Kota | NGT Oct 2025 p.32 | OA 606 Jan 2025 (22.73) | RSPCB Feb 2024 (fail) | OA 606 (SBR) |
| STP-CHA-004 | Balita 6, Kota | NGT Oct 2025 p.32; CPCB 2021 | OA 606 Jan 2025 (4.00) | RSPCB Feb 2024 (meet) | CPCB 2021 (SBR) |
| STP-CHA-005 | Balita 15, Kota | NGT Oct 2025 p.32 | OA 606 Jan 2025 (2.90) | RSPCB Feb 2024 (meet) | OA 606 (SBR) |
| STP-CHA-006 | Kala Talab 15, Kota | NGT Oct 2025 p.32; CPCB 2021 prop. | OA 606 Jan 2025 (12.00) | RSPCB Feb 2024 (meet) | CPCB 2021 prop. (SBR) |
| STP-CHA-007 | Dhakadkeri 40, Kota | NGT Oct 2025 p.32; CPCB 2021 prop. | OA 606 Jan 2025 (11.35) | RSPCB Feb 2024 (meet) | CPCB 2021 prop. (SBR) |
| STP-CHA-008 | Dhakadkeri 20, Kota | NGT Oct 2025 p.32; CPCB 2021 | OA 606 Jan 2025 (17.82) | RSPCB Feb 2024 (meet) | CPCB 2021 (ASP) |
| STP-CHA-009 | Tagawali 10, Dholpur | CPCB 2021 | OA 606 Jan 2025 (9.80) | OA 606 Annexure-8 (Under Limit) | CPCB 2021 (UASB) |
| STP-CHA-010 | Shekhupur 3, Dholpur | CPCB 2021 | OA 606 Jan 2025 (1.75) | OA 606 Annexure-8 (Under Limit) | CPCB 2021 (SBR) |
| STP-CHA-011 | Devpura 8, Bundi | CPCB 2021 | OA 606 Jan 2025 (8.00) | OA 606 Annexure-8 (Under Limit) | CPCB 2021 (SBR) |
| STP-CHA-012 | Gagron Road 6, Jhalawar | CPCB 2021 | OA 606 Jan 2025 (5.46) | OA 606 Annexure-8 (per-parameter) | CPCB 2021 (ASP) |
| STP-CHA-013 | Girdharpura 3, Jhalrapatan | Raj MPR Oct 2021 | OA 606 Jan 2025 (2.50) | OA 606 Annexure-8 (per-parameter) | OA 606 (ASP) |
| STP-CHA-014–021 | Raj. under-construction 8 | OA 606 Annexure-3 | — (UC) | — (UC) | OA 606 (SBR) |
| STP-CHA-022 | Kabit Khedi 12, Indore | CPCB 2021; MP MPR Mar 2026 | MP MPR Mar 2026 (10.07) | MP MPR Mar 2026 (Compliant) | SFD 2020 (UASB) |
| STP-CHA-023 | Kabit Khedi 245, Indore | CPCB 2021; MP MPR Mar 2026 | MP MPR Mar 2026 (206.86) | MP MPR Mar 2026 (Compliant) | SFD 2020 (SBR) |
| STP-CHA-024 | Kabit Khedi 78, Indore | CPCB 2021; MP MPR Mar 2026 | MP MPR Mar 2026 (67.94) | MP MPR Mar 2026 (Compliant) | SFD 2020 (UASB) |
| STP-CHA-025–032 | Indore new 8 (7–35 MLD) | MP MPR Mar 2026 | MP MPR Mar 2026 | MP MPR Mar 2026 (Compliant) | not published |
| STP-CHA-033–035 | Dewas 14/12/22 | MP MPR Mar 2026; CPCB 2021 | MP MPR Mar 2026 | MP MPR Mar 2026 (Compliant) | not published |
| STP-CHA-036 | Ujjain 83 | CPCB 2021; MP MPR Mar 2026 | MP MPR Mar 2026 (78.00) | MP MPR Mar 2026 (Compliant) | not published |
| STP-CHA-037 | Salsa Village 92.5, Ujjain | CPCB 2021; MP MPR Mar 2026 | MP MPR Mar 2026 (22.00) | MP MPR Mar 2026 (Compliant) | not published |
| STP-CHA-038–039 | Neemuch 7 / 9.5 | CPCB 2021; MP MPR Mar 2026 | MP MPR Mar 2026 | MP MPR Mar 2026 (Compliant) | not published |
| STP-CHA-040–041 | Ratlam 16 / 21.5 | CPCB 2021; MP MPR Mar 2026 | MP MPR Mar 2026 | MP MPR Mar 2026 (Compliant) | not published |
| STP-CHA-042 | Morena 25 | CPCB 2021; MP MPR Mar 2026 | MP MPR Mar 2026 (8.10) | MP MPR Mar 2026 (Compliant) | not published |
| STP-CHA-043 | Bhind 12 | CPCB 2021; MP MPR Mar 2026 | MP MPR Mar 2026 (7.00) | MP MPR Mar 2026 (Compliant) | not published |
| STP-CHA-044 | Shajapur 11.2 | CPCB 2021; MP MPR Mar 2026 | MP MPR Mar 2026 (7.00) | MP MPR Mar 2026 (Compliant) | not published |
| STP-CHA-045–058 | MP under-construction 14 | MP MPR Mar 2026 Annexure-II | — (UC) | — (UC) | not published |
| STP-CHA-059–062 | MP proposed 4 (grouped) | MP MPR Mar 2026 Annexure-III | — (proposed) | — (proposed) | not published |

Notes on the trace:

- **Dhakadkeri 20 MLD identification.** The NGT table names it only
  "Dhakadkeri 20 MLD"; the CPCB 2021 row 44 is "Kota 20 MLD ASP, 2013,
  utilised 12–18". It is the only 20 MLD Kota plant in the inventory, and
  OA 606 lists "Dhakarkhedi 20 MLD ASP, utilised 17.82" — the ASP match
  confirms the identification.
- **Oxizone Park = I L Township.** The NGT table calls the 2 MLD plant
  "Oxizone Park"; OA 606 calls the only 2 MLD Kota plant "I L Township".
  Same capacity, same 8-plant set — treated as one plant, both names kept.
- **Kota Balita 30 MLD** has no CPCB 2021 row; it is a post-2021 plant.
  Its technology (SBR) comes from OA 606.
- **Operator names:** only Indore's are published — Kabitkhedi 245 MLD
  run by Enviro Control Associates in 2020 (SFD), now by Va Tech Wabag
  (IMC fined Wabag Rs 5 lakh in Nov 2026 for delayed maintenance, per
  Times of India); Kabitkhedi 12/78 MLD run by Aqua Gases in 2020 (SFD —
  may be stale). No operator is published for the other 59 plants. (The
  CSV schema has no operator column; this is recorded here only.)
- **Indore's seven new STPs** (Hukma Khedi 7, Prateek Setu 8, Radhaswami 6,
  Zoo 35, Naharbhandara 11, C.P. Shekhar Nagar 10, Sirpur 20) were built
  along the Khan/Saraswati under AMRUT 1.0 / Smart City; the CPCB 2021
  inventory already listed the 35 and 11 MLD ones as work in progress.
  Pipliyana 0.5 MLD is an IMC plant with no earlier record.

## Plants checked and EXCLUDED (with reasons)

- **Etawah 10.445 MLD, Uttar Pradesh** — in the Yamuna file
  (STP-UP-038); CPCB inventory says it discharges to the Yamuna, not the
  Chambal. Excluded; see "Overlap" above.
- **Jhalawar 3 MLD WSP (CPCB 2021, operational 2015, utilised 1.7)** —
  absent from the Jan 2025 OA 606 filing, which counts Jhalawar operational
  as exactly 1 STP / 6 MLD. Excluded on the fresher source; may be
  decommissioned or merged — unresolved.
- **Bundi 0.5 + 0.5 MLD proposed (CPCB 2021, Bibnawa Road / Gandhi Gram)**
  — absent from the Jan 2025 OA 606 filing, which lists Bundi's pipeline
  as a single 6.5 MLD under-construction plant. Excluded as superseded.
- **Nagda 12.62 MLD proposed, Scheme II (CPCB 2021)** — superseded by the
  Mar 2026 MPR's under-construction rows for Nagda (16 + 2 MLD NMCG,
  1.35 MLD AMRUT 2.0). Excluded as superseded.
- **Ratlam under-construction row, capacity NA (MP MPR Mar 2026
  Annexure-II row 230)** — listed as work in progress (26%) with no
  capacity and no plant count. No row can be built from it; recorded here.
- **Morena 0.0012 MLD "operational" (CPCB 2021 row 118)** and the other
  MP micro-units under 0.1 MLD — faecal-sludge-scale units, not municipal
  STPs. Excluded.
- **Sehore 12 MLD (MP MPR Mar 2026 Annexure-I row 55)** — Sehore town
  most likely drains to the Kolar (Narmada basin), not to the Parbati /
  Chambal. Excluded; the basin assignment is the open question, not the
  plant's existence.
- **Shivpuri 20 MLD under construction (CPCB 2021 row 100)** — Shivpuri
  drains to the Sindh, a different Yamuna tributary. Excluded.
- **Banas-basin towns** — Jaipur, Tonk, Bhilwara, Chittorgarh, Sawai
  Madhopur, Karauli, Hindaun City, Gangapur City (see "fold-in question").
  Karauli's 5 MLD UASB plant (CPCB 2021 row 25, operational, utilised 1,
  Complying) is the only one of these with a CPCB row; it is Banas-basin
  and excluded.
- **Baran district's other towns** (Atru, Chhabra, Mangrol, etc.) — no STP
  in any source read. **Mhow** itself — no STP in any source read (only
  Mhowgaon 3 MLD under construction, included). **Sheopur district** has no
  operational STP (only the 6 MLD under-construction plant, included).

## Coordinates

Before the satellite pass below, all 62 points were **town centroids**
(`coord_accuracy: "town-centroid"`), geocoded via Nominatim
27 Nov 2026 (`work/geocode_results.json`). No plant-site coordinates are
published for any Chambal STP; the verified site below comes from
satellite imagery, not a published coordinate. Plants in the same town share a
centroid; the site's marker-spread logic separates them on the map.
Exceptions:
**Mhowgaon** has no Nominatim entry, so it is plotted at **Mhow**
(22.5586725, 75.7686558), ~3 km away, and the display name says so.
**Badnagar** is plotted at the Badnagar Tahsil centroid (23.0640179,
75.4493728) — the first Nominatim hit for "Badnagar, Madhya Pradesh" was
a different place and was discarded. Name variants seen in sources:
Sajidheda/Sajidehra/Sajidhera; Dhakar Kheri/Dhakadkeri/Dhakadkhedi;
Oxizone/Oxizone Park/Oxyzone; Sanwer/Sawer; Kshipra/Shipra; Khan/Kanh.

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **3 of 62 plants
are now plotted at their actual site**
(`coord_accuracy: "satellite-verified"`, 335.00 of 946.20 MLD
operational, 35.4% of operational capacity). All 3 are MEDIUM
confidence: the campus is positively identified on satellite imagery,
but co-located units within the campus are not separately
attributable, so the three plants share one campus-centroid point.

- **Kabit Khedi campus, Indore (22.7699, 75.8723)** — STP-CHA-022 (12 MLD UASB), STP-CHA-023 (245 MLD SBR), STP-CHA-024 (78 MLD UASB). Large treatment campus on the Khan: rectangular SBR basins east of the road, UASB/clarifier compound with 3 round clarifiers west, long lagoon between; Google Maps place pin "Kabit Khedi Sewerage Treatment Plant" (22.769945, 75.872272) lands on the campus.

Not verified (59 plants — coords left as town centroids, reason in each row's `notes`):
- **Kota (8 operational):** Oxizone Park 2, Sajidehra 30, Balita 30 + 6 + 15, Kala Talab 15, Dhakadkeri 40 + 20 — no footprint found in 6 z15 wide frames over the city and the southern/SW outskirts (one rectangular compound south of the city, 25.1185, 75.8497, checked at z17 and ruled out as a plotted residential colony); no place pin found for any Kota plant.
- **Dholpur (2):** Tagawali 10, Shekhupur 3 — no footprint found in the town-wide frame (partial cloud cover).
- **Bundi (1):** Devpura 8 — no footprint found in the town-wide frame.
- **Jhalawar (1):** Gagron Road 6 — no footprint found (city frame + frame at the CSV centroid).
- **Jhalrapatan (1):** Girdharpura 3 — no footprint found in the town-wide frame.
- **Indore, small riverside plants (7):** Hukma Khedi 7, Prateek Setu 8, Radhaswami 6, Naharbhandara 11, C.P. Shekhar Nagar 10 — no footprint found in the city-wide, Bijalpur/Saraswati and Zoo frames; no place pins. Zoo 35 — no compound where the Khan enters Kamla Nehru Zoo (CZA annual report location). Sirpur 20 — no footprint around Sirpur Lake; the STP is reported within 50 m of the lake's full tank level and contested before NGT (OA 57/2024). Pipliyana 0.5 — ≤1 MLD packaged unit, structurally unverifiable.
- **Dewas (3):** Nanda Nagar Mendki 14, Balawali 12, Saroday Nagar 22 — no footprint found (frame at the CSV centroid + frame over the real city).
- **Ujjain (2):** Ujjain 83, Salsa Village 92.5 — no footprint found (city frame + z17 close frame over the NW pond complex, which proved to be irrigation/fish ponds + south frame toward Salsa village).
- **Neemuch (2):** Bus Stand 7, Ravanrundi 9.5 — no footprint found (frame at the CSV centroid + frame over the real city).
- **Ratlam (2):** Khetalpur 16, Trenching Ground 21.5 — no footprint found (frame at the CSV centroid + frame over the real city).
- **Morena (1):** Ward 4 Atarsuma 25 — no footprint found (city frame + south frame).
- **Bhind (1):** Bhind 12 — no footprint found in the city frame.
- **Shajapur (1):** Shajapur 11.2 — no footprint found in 3 wide frames.
- **Under construction (22):** Bundi 6.5, Dholpur 10, Jhalawar 1.5, Keshoraipatan 1.5 + 2.5, Rawatbhata 4, Baran 4 + 7, Indore 120 (2 STPs) + 40 + 35 + 120, Nagda 16 + 2 + 1.35, Ujjain 8, Bhind 17.9, Neemuch 1.85, Mandsaur 24, Mhowgaon 3, Sheopur 6, Badnagar 4 — no construction footprint found for any of the ones with a checkable site; Ujjain 8, Bhind 17.9, Neemuch 1.85, Mhowgaon 3, Sheopur 6 and Badnagar 4 are at 0% physical progress per MP MPR Mar 2026, so nothing is built to find; the four Indore plants have no published site locality.
- **Proposed (4):** Ujjain 24.38 (2 STPs), Dewas 1.5 (2 STPs), Morena 21 (2 STPs), Sanwer 12 (2 STPs) — nothing built.

**Flag — town centroids that are not the town:** the pass found the
Nominatim centroid lands far from the actual town for 8 towns (all
left as-is per protocol §6 — the centroid is only corrected when a
plant at that town is verified). Real town vs CSV centroid: Dewas
22.96, 76.06 vs 22.8057, 76.2940 (~28 km); Neemuch 24.47, 74.87 vs
24.6306, 75.1829 (~36 km); Ratlam 23.33, 75.04 vs 23.5022, 74.9552
(~19 km); Jhalawar 24.60, 76.16 vs 24.3132, 76.5221 (~40 km);
Mandsaur 24.072, 75.069 (Wikipedia) vs 24.2628, 75.3857 (~28 km);
Baran 25.10, 76.51 vs 24.9208, 76.6822 (~25 km, centroid in the
Parbati floodplain); Morena 26.50, 78.00 vs 26.3850, 77.8613 (~18 km);
Bhind 26.56, 78.79 vs 26.3519, 78.6863 (~25 km). Shajapur's centroid
is ~2 km off (town centre ~23.44, 76.62) and Bundi's ~9 km east of the
town. Every other town's centroid was confirmed on imagery (Kota,
Dholpur, Jhalrapatan, Indore, Ujjain, Keshoraipatan, Rawatbhata,
Nagda). Sheopur and Mhowgaon were not frame-checked (both plants at
0% progress, nothing built to find). The wrong centroids mean the map's
marker-spread dots for those towns sit in farmland, not in the town —
a data fix for a later pass, not this one.

## Gaps — what is genuinely unpublished

- **No TN or TP value** for any plant anywhere. No per-plant effluent
  values except the Feb 2024 RSPCB sampling (Kota, 2 failing parameters)
  and the OA 606 Annexure-8 table (BOD/COD/TSS/FC for 6 Rajasthan plants).
  No effluent values at all for any of the 41 MP plants.
- **No operator names** for 59 of 62 rows (only Indore's three Kabitkhedi
  plants, above).
- **No per-plant budget, contractor, award date or overrun figures** for
  any of the 62 plants — see `stp_budgets_NOTES.md` (0 of 62 disclosed).
- **Technology is blank for 38 plants** — not stated in any source read
  (all of the MP rows except the three Kabitkhedi plants).
- **Utilisation is unpublished for the 22 under-construction and 4
  proposed rows** by definition; all 36 operational plants have one.
- **The 12 inspected-but-unnamed problem does not arise here** — but the
  MP MPR's blanket "81 of 81 Complying" (Mar 2026) is a self-reported
  state return with no per-plant lab values behind it in the document,
  and it has flipped before (see above). Treat MP compliance as
  "reported compliant", not lab-verified.
- **No STP row for Keshoraipatan's faecal-sludge proposal** (Oct 2021 MPR:
  FSTP concept note made, funds not allocated) — the two SBR plants now
  under construction there are a different, later scheme.
