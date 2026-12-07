# Mahi STPs — build notes

## Headline numbers

- **54 rows / 54 physical plants** (no grouped rows — every row is one plant).
- **Total capacity 1,253.47 MLD.** Gujarat 39 rows / 1,214.58 MLD; Madhya Pradesh 10 rows / 14.35 MLD; Rajasthan 5 rows / 24.54 MLD.
- **Status split:** operational 33 rows / 848.52 MLD; under construction 10 rows / 383.60 MLD; proposed 11 rows / 21.35 MLD; not in operation 0; under trial run 0.
- **Utilised 603.49 MLD — 71.1% of operational capacity** (848.52 MLD). Utilisation is published for all 33 operational rows (every MPR Annexure-I row carries a "capacity being utilised" figure).
- **NGT compliance: 9 meet / 7 fail / 38 not assessed. MoEFCC: 13 meet / 3 fail / 38 not assessed.** Only 16 plants have a published per-plant lab value (14 Vadodara + Dahod + Jhalod) — see "Grading" below.
- **Budgets: 3 of 54 rows disclosed, Rs 242.31 crore** — see `stp_budgets_NOTES.md`. No funds-released, funds-utilised or contractor figure is published for any plant.

## Finding

The Mahi's treatment layer is one city plus a long tail. Vadodara alone is 683 MLD of operational capacity (80% of the basin's operating total) and 340 MLD of the 383.6 MLD under construction — and Vadodara's STPs do not even discharge to the Mahi: they drain to the Vishwamitri, which joins the Dhadhar, an independent catchment outside the Mahi basin (see "The Vadodara question" below). The Mahi main stem itself has **no STP at all** in Gujarat — the Gujarat MPR's Mahi action plan (Priority IV) lists "---" against STPs, and its Mahi PRS section states "There is no Existing STP at present". What the river does have is a thin line of small plants: Anand (60 MLD), Khambhat (11.3 MLD, at the estuary), Godhra (27.6 MLD, running at 27% of capacity), and a string of 3–14 MLD plants through Dahod, Jhalod, Devgadh Baria, Santrampur, Lunavada, Balasinor, Kaalol, Shahera and Chhota Udepur. Upstream, the MP origin towns have nothing operating — ten small SBM 2.0 plants (14.35 MLD total) exist only as "Work Started / Work Order Issued / DPR" entries — and Rajasthan contributes Banswara's two plants (15.94 MLD) plus two under construction. The mid-stretch towns the task flagged as data-poor split: Lunavada **does** have a 5.6 MLD operational plant, but Kadana and Sevalia have no STP in any inventory consulted.

## Sources

| # | Source | Vintage used | What it supplied |
|---|---|---|---|
| 1 | Gujarat MPR in NGT OA 673/2018 (NMCG), **Aug 2026** — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/5_Gujarat%20-%20MPR%20August-%202026.pdf | 2026-08 | Primary for all 39 Gujarat rows: Annexure-I(A) (operational: Vadodara ×14, Anand ×4, Khambhat ×2, Godhra, Dahod, Jhalod, Devgadh Baria, Santrampur, Lunavada, Balasinor, Kaalol, Shahera, Chhota Udepur), Annexure-I(B) (under construction: Vadodara ×4, Vallabh Vidyanagar, Sojitra, Savli, Waghodiya), Annexure-I(C) (proposed: Tarapur), Annexure-II PRS sections (Dhadhar + Vishwamitri STP Results tables, Anas STP Results, Nadiad STP Results, Mahi/Shedhi action-plan rows) |
| 2 | Gujarat MPR in NGT OA 673/2018 (NMCG), **Jul 2026** — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/35_Gujarat%20-%20MPR%20July%202026.pdf | 2026-07 | Vintage check only: every Gujarat capacity is identical in Jul and Aug; utilisation and lab values differ month-to-month (see "Utilisation" and "Grading") |
| 3 | Madhya Pradesh MPR in NGT OA 673/2018 (NMCG), **Jul 2026** — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/22_Madhya%20Pradesh%20-%20MPR%20July%202026.pdf | 2026-07 | Primary for all 10 MP rows: Annexure-II SBM 2.0 section (Meghnagar ×2, Alirajpur, Jhabua, Petlawad, Jobat, Thandla, Ranapur, Sardarpur), Annexure-III (Bhavra). Annexure-I confirms no operational STP in any Mahi-basin MP town (see "MP: nothing operating") |
| 4 | Rajasthan MPR in NGT OA 673/2018 (NMCG), **Aug 2026** — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/44_Rajasthan%20MPR%20August%202026.pdf | 2026-08 | Primary for all 5 Rajasthan rows: Annexure-1 (operational: Banswara ×2, Kushalgarh), Annexure-2 (under construction: Sagwara, Dungarpur). Annexure-3/4 (non-complying / under upgradation) contain no Mahi-basin town |
| 5 | CPCB National Inventory of Sewage Treatment Plants, Mar 2021 (Gujarat, MP, Rajasthan annexures) — https://cpcb.nic.in/openpdffile.php?id=UmVwb3J0RmlsZXMvMTIyOF8xNjE1MTk2MzIyX21lZGlhcGhvdG85NTY0LnBkZg== | 2021-03 | Baseline/vintage only: technology for the older Vadodara plants (Gajarawadi ASP, Kapurai UASB, Rajivnagar SBR, Sayaji Garden Extended Aeration/MBBR, Channi Extended Aeration, Atladara old/new UASB), Godhra SBR, Nadiad SBR; superseded capacities/utilisation (see "Supersession table"); Banswara Kushalgarh proposed 1 MLD (now operational) |
| 6 | MoHUA AMRUT portal — approved-project lists for Vadodara, Anand, Khambhat, Godhra, Dahod, Balasinor, Lunavada, Chhota Udepur, Jhalod, Kaalol, Shahera, Santrampur, Devgadh Baria, Savli, Sojitra, Banswara, Kushalgarh (fetched by curl 2026-11-28; HTML copies in `work/stps/raw/amrut_*_list.html`) | 2026 | Budget figures — see `stp_budgets_NOTES.md` |
| 7 | Rajasthan NGT compliance report, OA 606/2018 (Jan 2025) — https://www.greentribunal.gov.in/sites/default/files/news_updates/COMPLIANCE%20REPORT%20BY%20GOVT.%20OF%20RAJASTHAN%20IN%20OA%20NO.%20606%20of%202018%20(COMPLIANCE%20OF%20MSW%20MGT%20RULES,%202016%20AND%20OTHER%20ENVIRONMENTAL%20ISSUES).pdf | 2025-01 | Banswara cross-check: 1 operational plant 6.43 MLD + 1 under construction 9.6 MLD (total 16.03 MLD); by Aug 2026 the 9.6 MLD plant is listed operational — see "Banswara" below |
| 8 | MPPCB District Environmental Plan, Dhar district (mppcb.mp.gov.in) and CWC Mahi Basin report (India-WRIS) | undated | Basin membership: Dhar district's north-western part drains to the Mahi, southern part to the Narmada, north-eastern part to the Chambal; Mahi tributaries Som, Anas, Panam (left bank), Meshwo, Orsang (right bank); Mahi rises near Bhopawar, Sardarpur tehsil, Dhar district |
| 9 | CPCB "Status of Water Quality in India 2005", Mahi basin chapter; Dhadhar River / Vishwamitri River (Wikipedia, retrieved Nov 2026) | 2005 / 2026 | Basin membership: the Dhadhar "has its own independent catchment area (outside Mahi Basin) inclusive of its tiny tributary Viswamitri"; Vishwamitri joins the Dhadhar at Pingalwada, 5 km south of Vadodara city; the Mahi basin's important urban centres include Godhra, Vadodara, Dahod and Banswara |

## Scope rule — which towns are in, and why

The file covers the Mahi basin: the main stem plus its named tributaries (Som, Anas, Panam, Orsang). Two deliberate exceptions and three exclusions follow from that rule:

- **Vadodara is IN, flagged.** Vadodara's STPs discharge to the Vishwamitri → Dhadhar → Gulf of Khambhat, **not** to the Mahi (source 9). It is included because the build task explicitly scopes Vadodara's STPs into the Mahi file, and because CPCB's own Mahi-basin chapter lists Vadodara among the basin's important urban centres. Every Vadodara row's source string does **not** claim a Mahi discharge; the Dhadhar-basin fact is stated here and in `stp_budgets_NOTES.md`. If the wiring step decides Vadodara belongs to a future Dhadhar file instead, all 18 Vadodara rows (14 operational + 4 under construction) move as a block. Savli and Waghodiya (Vadodara-district satellites, same drainage area) are included on the same basis, with the same flag; their exact drainage (Mahi vs Vishwamitri) is unverified.
- **Shedhi-basin towns are OUT (Sabarmati file).** The Shedhi is a sub-tributary of the Vatrak → Sabarmati, **not** a Mahi tributary (CPCB, "Water Quality of River Sabarmati and its Tributary Stream Shedi — 2012"; Vatrak River, Wikipedia: "The river joins Shedhi and Meshwo near Kheda and finally drains into Sabarmati at Vautha"). Excluded on this ground, with the MPR figures preserved here so the Sabarmati file can be checked against them: **Nadiad 51.26 MLD operational, utilised 23.0, Compliance** (I(A) #143; CPCB 2021 SBR, utilised 20; Aug-2026 lab values BOD 2, COD 12, FC 21, SS 10, NH3-N 3.36 — would grade True/True), **Kheda 5.2 MLD operational, utilised 5.2** (I(A) #146; the MPR's Shedhi action-plan row attributes it to the Shedhi PRS), **Kapadvanj 6.2 MLD operational, utilised 3.5** (I(A) #148), **Umreth 6.1 MLD operational, utilised 6.1** (I(A) #144), **Mehemdabad 5.6 MLD operational, utilised 5.6** (I(A) #145), **Kanjari 3.3 MLD operational, utilised 3.3** (I(A) #147), plus under-construction **Chakalasi 4.9, Kathlal 4.5, Thasra 7 MLD** (I(B) #16–18) and proposed **Mahudha 4, Dakor 4.9, Nadiad 15 + 25 MLD** (I(C) #11–12, #18–19). The commonly repeated claim that the Meshwo joins the Mahi near Godhra is wrong on the same evidence (Meshwo is a Vatrak sub-tributary); Modasa/Bayad (Meshwo basin) are likewise Sabarmati, not Mahi.
- **Narmada-basin MP towns are OUT (Narmada file).** Dhar town's 12 MLD proposed plant (MP MPR Annexure-III #71, DPR Approved, SBM 2.0), Kukshi 3.5 MLD (Annexure-III #73) and Mandav 1.5 MLD (Annexure-III #76) are excluded: Dhar district's southern part — which covers Manawar and Kukshi tehsils — lies in the Narmada valley, and Dhar town drains south to the Narmada via the Karam/Bagh system (source 8). Basin membership for Dhar town itself is not conclusively published, so this is flagged as an exclusion to re-check rather than a certainty.
- **Ratlam is OUT (already in the Chambal file).** Ratlam's two operational plants (Khetalpur 16 MLD, Trenching Ground 21.5 MLD) are STP-CHA-040/041 in `data/chambal/stps.csv` (MP MPR Mar 2026). They are not duplicated here.
- **Halol 12.35 MLD operational (I(A) #85, utilised 1.52) is OUT.** Halol sits at the foot of Pavagadh, in the Dhadhar headwaters (the Dhadhar and the Vishwamitri both rise in the Pavagadh hills), outside both the Mahi basin and the Vadodara urban system. Flagged for the orchestrator to confirm.
- **Kadana and Sevalia have no STP** in any inventory consulted (Gujarat MPR Annexures I(A)/I(B)/I(C), CPCB 2021). Sevalia appears in the MPR only as a Mahi water-quality station. **Lunavada does have one** (5.6 MLD, row STP-MHI-026) — the MPR spells it "Lunavada".

## The Vadodara question (read before wiring)

Vadodara is 683 MLD of the file's 848.52 MLD operational capacity and 340 of its 383.6 MLD under-construction capacity. Its 14 operational plants discharge treated effluent to the Vishwamitri and its drains (the MPR's Vishwamitri PRS drain table lists 64 MLD of Vadodara-city drains, and its Dhadhar PRS drain table records the Vishwamitri at Pingalwada at ~409 MLD). The Mahi itself flows north of Vadodara city and receives none of this. The file keeps Vadodara because the task scopes it here and CPCB counts Vadodara as a Mahi-watershed urban centre — but any map copy that says "Vadodara's STPs treat Mahi sewage" would be wrong. The honest line is: "Vadodara, the basin's biggest city, treats 489 MLD — but its effluent reaches the Gulf via the Vishwamitri and Dhadhar, not the Mahi."

## Grading — only where a lab value exists

`ngt_compliant` / `moefcc_compliant` are graded **only** for the 16 plants with a published per-plant effluent lab value. Thresholds used:

- **NGT (2019 norms, OA 1069/2018):** BOD ≤ 10 mg/l, COD ≤ 50 mg/l, TSS ≤ 20 mg/l, NH4-N ≤ 5 mg/l, FC ≤ 230 MPN/100 ml. A plant grades True only if every published parameter passes.
- **MoEFCC (2017 norms):** BOD ≤ 30 mg/l, COD ≤ 100 mg/l, TSS ≤ 100 mg/l, FC ≤ 1,000 MPN/100 ml. (The metro variants BOD 20 / TSS 50 would not change any verdict in this file.)

The MPR Annexure-I(A) "Compliance" / "Non-Compliance" column is a self-reported flag with no lab value attached in that table, so it is recorded in the per-row `source` strings and here — never as a grade. (That is the Mahanadi/Krishna precedent; it differs from the Cauvery file, which mapped "Complying" to MoEFCC True. This file follows the task rule: no lab value, no grade.)

### Vadodara — August 2026 lab values (Dhadhar PRS table, primary)

| Plant | BOD | COD | FC | NGT | MoEFCC |
|---|---|---|---|---|---|
| Tarsali 100 | 17 | 74 | 13 | False | True |
| Gajarawadi 66 | 19 | 99 | 32 | False | True |
| Sayaji Garden 16 | 4 | 33 | 31 | True | True |
| Kapurai 43 | 5 | 26 | 24 | True | True |
| Rajivnagar 78 | 6 | 31 | 11 | True | True |
| Chhani 21 | 3 | 16 | 84 | True | True |
| Atladara-I (old) 43 | 9 | 224 | 120 | False | False |
| Atladara-II (new) 43 | 35 | 75 | 140 | False | False |
| Kapurai-New 60 | 1 | 9 | 21 | True | True |
| Chhani 50 | 5 | 34 | 11 | True | True |
| Bhayli 45 | 14 | 86 | 11 | False | True |
| Vemali 13 | 1 | 9 | 46 | True | True |
| Atladara 84 | 4 | 41 | 79 | True | True |
| Undera 21 | 1 | 12 | 70 | True | True |

### The second Vadodara result set — same month, different numbers

The same MPR publishes a **second** August-2026 results table for the same 14 plants in its Vishwamitri PRS section, and the two tables disagree. The Dhadhar table is used as primary (it is complete for all 14 plants and sits in the main Annexure-II flow); the Vishwamitri values are the alternates:

- **Kapurai 43:** Dhadhar gives BOD 5 / COD 26 (graded True/True); Vishwamitri says "Not in operation" (sampling-day note; the plant is listed operational with 21 MLD utilised in Annexure-I(A), so the row stays operational).
- **Vemali 13:** Dhadhar BOD 1 / COD 9 (True/True); Vishwamitri p.179 BOD 12 / COD 71 (would grade NGT False); Vishwamitri p.180 BOD 1 / COD 12 (True/True).
- **Atladara 84:** Dhadhar BOD 4 / COD 41 (True/True); Vishwamitri p.179 BOD 9 / COD 63 (would grade NGT False); Vishwamitri p.180 BOD 2 / COD 13 (True/True).
- **Bhayli 45:** Dhadhar and Vishwamitri p.179 agree (BOD 14 / COD 86, NGT False); Vishwamitri p.180 gives BOD 1 / COD 9 (would grade True/True).
- **Kapurai-New 60:** Dhadhar BOD 1 / COD 9 / FC 21; Vishwamitri p.180 BOD 3 / COD 23 / FC 150 — both pass either standard.
- **Chhani 50:** Dhadhar BOD 5 / COD 34 / FC 11; Vishwamitri p.180 BOD 2 / COD 14 / FC 48 — both pass either standard.
- **Undera 21:** both tables agree (BOD 1 / COD 12).
- **Chhani capacity conflict:** the Dhadhar table lists GPCB ID 77826 as "Chhani New — 60 MLD"; the Vishwamitri table lists the same GPCB ID as "Chhani New — 50 MLD"; Annexure-I(A) #215 lists "Vadodara Chhani — 50 MLD". Two sources say 50, one says 60: the row carries **50 MLD** and the 60 MLD figure is the alternate. There is no 15th Vadodara plant — the two tables' plant lists are otherwise identical.

### Month-to-month volatility (July vs August 2026)

Grades are single-month snapshots and they flip. July 2026 values for the same plants: Tarsali BOD 1 / COD 11 (would pass NGT; August fails); Gajarawadi BOD 10 / COD 60 (fails COD either month); Chhani 21 BOD 19 / COD 76 (July fails; August passes); Atladara-I BOD 14 / COD 78 (fails both months); Atladara-II BOD 18 / COD 95 (fails both months); Bhayli BOD 5 / COD 38 (July passes; August fails). Do not present a grade as a plant's settled performance.

### Dahod and Jhalod — 2024 samples, the only lab values published

- **Dahod 13.7:** sample 12/07/2024: BOD 7.0, SS 24, FC 540, TC >1,600 (no COD published). Grades NGT False (SS 24 > 20, FC 540 > 230), MoEFCC True. The samples are two years old; no 2025 or 2026 lab value for Dahod exists in the MPR.
- **Jhalod 4.6:** sample 28/04/2024: BOD <5, SS 20, FC 1,600, TC >1,600 (no COD published). Grades NGT False and MoEFCC False (FC 1,600 > 1,000).

### Ungraded plants (38 rows)

Every other operational plant carries only the Annexure-I(A) self-reported flag: "Compliance" (Anand ×4, Khambhat ×2, Godhra, Devgadh Baria, Lunavada, Kaalol, Shahera, Banswara ×2, Kushalgarh) or "Non-Compliance" (Santrampur, Balasinor, Chhota Udepur, Jhalod — Jhalod is graded from lab values, so its flag is moot). Under-construction and proposed plants are ungraded by definition.

## Utilisation

Utilisation is a monthly MPR figure and it swings month to month (Gujarat capacities are identical in the Jul and Aug 2026 MPRs, but utilisation moved at almost every Vadodara site — e.g. Kapurai 43: 32.0 in July, 21.0 in August; Gajarawadi 66: 66.0 both months; Tarsali 100: 58 in July, 54 in August). August 2026 is used throughout; July values are not tabulated here. Summary by town (operational only):

| Town | Capacity (MLD) | Utilised (MLD) | % |
|---|---|---|---|
| Vadodara | 683.00 | 489.00 | 71.6% |
| Anand | 60.00 | 50.00 | 83.3% |
| Khambhat | 11.30 | 8.50 | 75.2% |
| Godhra | 27.60 | 7.57 | 27.4% |
| Dahod | 13.70 | 9.87 | 72.0% |
| Jhalod | 4.60 | 3.50 | 76.1% |
| Devgadh Baria | 3.80 | 2.50 | 65.8% |
| Santrampur | 2.91 | 2.91 | 100% |
| Lunavada | 5.60 | 4.57 | 81.6% |
| Balasinor | 6.50 | 6.00 | 92.3% |
| Kaalol | 4.77 | 1.50 | 31.4% |
| Shahera | 2.80 | 2.00 | 71.4% |
| Chhota Udepur | 5.00 | 2.07 | 41.4% |
| Banswara | 15.94 | 12.50 | 78.4% |
| Kushalgarh | 1.00 | 1.00 | 100% |
| **Operational total** | **848.52** | **603.49** | **71.1%** |

Godhra runs at 27% and Kaalol at 31% of design capacity — the two worst-utilised operating plants in the file. Santrampur and Kushalgarh report 100% utilisation (2.91 of 2.91; 1.00 of 1.00).

## Judgement calls

- **SBM 2.0 "Work Started / Work Order Issued" rows are "proposed".** All ten MP rows sit in the MP MPR Annexure-II SBM 2.0 section with "Work Started" or "Work Order Issued" status and completion dates in Jun–Dec 2027 (Meghnagar 0.45 at 80% and Alirajpur at 22% are the furthest along). Per the Mahanadi/Tapi/Betwa precedent (Nepanagar, Multai, Kurwai, Begumganj), SBM 2.0 rows at this stage are classified "proposed", not "under construction".
- **Sayaji Garden capacity: 16 MLD (MPR) vs 8.5 MLD (CPCB 2021).** The Aug 2026 MPR is five years newer and agrees with the Jul 2026 MPR; 16 MLD is used, 8.5 MLD is the alternate. The plant was evidently augmented after 2021.
- **Kapurai / Rajivnagar / Atladara utilisation (CPCB 2021 vs MPR 2026).** CPCB 2021 gives Kapurai utilised 43, Rajivnagar 26, Atladara old/new 43 each; the Aug 2026 MPR gives 21, 54, 38 and 40. The MPR figures are used (current month); CPCB's are superseded.
- **Vallabh Vidyanagar: 21 MLD under construction (MPR) vs 15 MLD operational (CPCB 2021).** CPCB 2021 lists a 15 MLD oxidation-pond plant at Vallabh Vidhyanagar, operational, utilised 12. The Aug 2026 MPR lists no operational Vallabh Vidyanagar plant and a 21 MLD plant under construction at 90%. The file follows the MPR (21 MLD, under construction) and records the 15 MLD CPCB plant as superseded/replaced — the same treatment as Vidisha's vanished 7.2 MLD plant in the Betwa file. If the 15 MLD plant is still operating alongside the new build, the file understates Anand's operating capacity by 15 MLD.
- **Jhalod status tension.** Annexure-I(A) #78 lists Jhalod operational with 3.5 MLD utilised, but its own "Reason for non-compliance" column says "STP was not in operation during visit" and the Compliance column says Non-Compliance with an SCN issued. The row is classified operational (a plant with a published utilisation figure is operating) and the "not in operation during visit" note is recorded as the alternate, on the Dasna precedent (Betwa Jhansi).
- **Meghnagar CETP is not an STP.** The MP MPR (p. ~113) notes "Meghnagar, Jhabua — 10 MLD, 0.4 MLD approx., Operational, Compliant" for the CETP at Meghnagar, with the footnote "No discharge outlets from CETP Meghnagar Jhabua due to Multiple Effect Evaporator". It is a common effluent treatment plant for industry, not a municipal STP — no row is carried.
- **Banswara Ghamaniya 6.34 vs 6.43 MLD.** The Aug 2026 MPR Annexure-1 gives 6.34 MLD; the Jan 2025 NGT compliance report gives 6.43 MLD for the same Ghamaniya plant. The MPR figure is used; 6.43 is the alternate.
- **Banswara 9.6 MLD status change.** The Jan 2025 NGT compliance report lists Banswara as 1 operational plant (6.43 MLD) + 1 under construction (9.6 MLD). The Aug 2026 MPR Annexure-1 lists the 9.6 MLD SBR plant at Ghamaniya, Udaipur Road as operational with 6.9 MLD utilised. The row is operational; the change is recorded here. (The LSG Rajasthan standard-drawings page confirms a 9.60 MLD C-Tech STP at Banswara; it also lists a 0.60 MLD STP layout at Banswara, which appears in no inventory and is **not** carried as a row — see "Gaps".)
- **Sagwara's FSTP is not an STP.** The Rajasthan MPR's FSTP table lists Sagwara with 2.59 MLD sewage generation and a 10 KLD FSTP. That is faecal-sludge treatment, not a sewage treatment plant — no row. Sagwara's STP is the 3.6 MLD under-construction plant (row STP-MHI-053).
- **Two Tarsalis, two Atladaras, two Gajarawadis.** Vadodara has an operational 100 MLD Tarsali plant (I(A) #223) **and** a 50 MLD Tarsali plant under construction (I(B) #13); an operational 66 MLD Gajarawadi plant (I(A) #206) **and** a 130 MLD Gajarawadi plant under construction (I(B) #14); and three Atladara plants (43 old, 43 new, 84 new). All are carried as separate rows because the MPR publishes them separately. The 130 MLD Gajarawadi build would nearly triple that site's capacity.
- **Channi vs Chhani.** Annexure-I(A) lists "Vadodara Channi 21 MLD" (#210) and "Vadodara Chhani 50 MLD" (#215); the lab tables write "Chhani 21 MLD" and "Chhani New 50/60 MLD". They are treated as the same two localities (Chhani, a Vadodara suburb) with MPR spelling preserved per row.
- **Tarapur 7 MLD is the only Gujarat proposed row.** Annexure-I(C) #17: Tarapur, Anand district, 7 MLD, DPR under preparation, no likely completion date. Tarapur sits near the Mahi estuary; its drainage to the estuary is assumed, not published.
- **Coordinates are town centroids** (Nominatim, Nov 2026) for all 54 rows before the satellite pass below — no plant-site coordinate is published for any Mahi STP in any source consulted. `coord_accuracy` was "town-centroid" throughout. Kaalol's geocode resolves to "Kalol, Kalol Taluka, Panchmahal" (Nominatim spelling); the town field keeps the MPR spelling "Kaalol". Waghodiya's geocode resolves to "Waghodia" (Nominatim spelling); the town field keeps the MPR spelling "Waghodiya".

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see `../SATELLITE_PASS_PROTOCOL.md` for the method): **9 of 54 plants are now plotted at their actual sites** (`coord_accuracy: "satellite-verified"`, 294.94 of 848.52 MLD operational, 34.8% of operational capacity). All 9 are MEDIUM confidence: the campus is positively identified on satellite imagery, but co-located units within a campus are not separately attributable, so each campus's plants share one campus-centroid point.

- **Kapurai campus (22.2707, 73.2614)** — STP-MHI-002 (43 MLD UASB), STP-MHI-008 (60 MLD SBR). Two compounds ~300 m apart: upper with 2 large round clarifiers + rectangular grid (43 MLD UASB), lower with 4 rectangular SBR basins (60 MLD, place pin lands on it); Water Today case study gives the 60 MLD plant at 22°16'11"N 73°15'37"E.
- **Rajivnagar campus (22.3262, 73.2319)** — STP-MHI-003 (78 MLD SBR). Walled compound with 4 large dark rectangular SBR basins (2x2) by the airport; place pin "Rajivnagar Sewage Treatment Plant" lands on it.
- **Bhayli campus (22.2755, 73.1228)** — STP-MHI-009 (45 MLD SBR). Walled compound SW of Bhayli village with 4 dark rectangular SBR basins (2x2) + round clarifier in farmland; matches Zenodo SBR paper (Bhayali 45 MLD, 4 basins, 2022).
- **Vemali campus (22.3543, 73.1788)** — STP-MHI-011 (13 MLD SBR). Walled compound with exactly 2 large dark rectangular SBR basins, matching Zenodo SBR paper (Vemali 13 MLD, 2 basins, 2021); a second, larger compound ~200 m north with round clarifiers beside a lake is judged a water-treatment plant.
- **Lambhvel campus (22.5807, 72.9441)** — STP-MHI-015 (Anand-1, 33 MLD). Walled compound with 4 dark rectangular SBR basins beside Anand's landfill, ~600 m SW of Lambhvel village; the Nov 2026 O&M tender names the 33 MLD plant as the Lambhvel STP — this resolves gap item 8 (the Lambhvel STP name).
- **Karamsad campus (22.5351, 72.8958)** — STP-MHI-017 (7 MLD). Small compound with rectangular tanks on Petlad-Karamsad Rd at the "Karamsad STP Plant" place pin; footprint compact.
- **Banswara Ghamaniya campus (23.5711, 74.4173)** — STP-MHI-050 (6.34 MLD HSSCW), STP-MHI-051 (9.6 MLD SBR). Two large constructed-wetland cells + grid of dark SBR basins + admin compound; place pin "Sewage Treatment Plant" lands on the site.

Not verified (45 plants — coords left as town centroids, reason in each row's `notes`):
- **Vadodara operational (9, 444 MLD):** Gajarawadi 66, Sayaji Garden 16, Chhani 21 + 50, Atladara 43 old + 43 new + 84 new, Tarsali 100, Undera 21 — no footprint found despite full search budgets; the three biggest campuses (Gajarawadi 66, Tarsali 100, Atladara 170 MLD) could not be found on Esri imagery at all.
- **Anand (2, 20 MLD):** Anand-2 13.5, Anand-3 6.5 — no pin, no footprint in Anand town wide frame.
- **Khambhat (2, 11.3 MLD):** no pin, no footprint; the one pond candidate is a historic town tank.
- **Godhra 27.6:** no pin, no footprint in 2 wide frames.
- **Small towns (9, 49.68 MLD):** Dahod 13.7 (pin lands on a small lakeside compound with no basin footprint, may be a pumping station), Jhalod 4.6, Devgadh Baria 3.8, Santrampur 2.91, Lunavada 5.6, Balasinor 6.5, Kaalol 4.77, Shahera 2.8, Chhota Udepur 5 — no pin, no footprint in town wide frames.
- **Kushalgarh 1:** ≤1 MLD, structurally unverifiable, no frames spent.
- **Under construction (10, 383.6 MLD):** Sherkhi 100, Khalipur 60, Tarsali 50, Gajarawadi 130, Vallabh Vidyanagar 21, Sojitra 2.5, Savli 2.5, Waghodiya 10, Sagwara 3.6, Dungarpur 4 — no construction footprint found for any; several MPRs claim 73–95% progress, so the imagery likely predates construction.
- **Proposed (11, 21.35 MLD):** Tarapur 7 + ten MP SBM 2.0 plants — nothing built, no frames spent.

Flags (data decisions for the user, not fixed in this pass):
- **Three town centroids are wrong.** Anand's centroid (22.474, 72.736) is ~25 km SW of the real town (22.56, 72.93); Dahod's (22.9194, 74.1343) is ~13 km NW of the real town (22.83, 74.25); Banswara's (23.4915, 74.3502) is ~11 km SW of the real town/site (23.55, 74.44). Unverified rows still sit on the wrong centroids per protocol (centroids are not corrected for unverified plants); the verified Lambhvel, Karamsad and Banswara plants are at their real sites. Re-geocoding the three town centroids is a data decision.
- **Vadodara's three biggest campuses not found.** Gajarawadi 66 (2003), Tarsali 100 and Atladara 170 MLD could not be located on Esri imagery despite full search budgets; the old plants should predate the imagery. Possible imagery-vintage or siting puzzle, not a data error — flag for a re-check against newer imagery.
- **AMRUT vs MPR capacity naming differs** for Tarsali (60 vs 100 MLD) and Sherkhi (60 vs 100 MLD); the Dhadhar results table also lists Chhani New as 60 MLD vs 50 MLD in Annexure-I(A). Not resolved in this pass.
- **Khalipur candidate is a precast yard**, not an STP; **Vemali's northern compound is likely a WTP**; **GSFC ponds at Chhani are industrial** — recorded in row notes so they are not mistaken for plants later.
- **Anand "Lambhvel STP" resolved.** Gap item 8 is closed: the Nov 2026 O&M tender names the 33 MLD plant as the Lambhvel STP, and the site is verified at (22.5807, 72.9441).

## MP: nothing operating

No MP town in the Mahi basin has an operational STP in the Jul 2026 MPR Annexure-I. The basin's MP towns (Jhabua, Alirajpur, Meghnagar, Petlawad, Jobat, Thandla, Ranapur, Sardarpur, Bhavra) have only the ten proposed SBM 2.0 plants above, totalling 14.35 MLD. The Mahi rises near Bhopawar village, Sardarpur tehsil, Dhar district — Sardarpur's own 0.5 MLD plant is still at 5% progress with a Dec-2027 completion date. CPCB 2021 likewise lists no operational STP for any of these towns (its only Mahi-basin MP entry is Banswara-adjacent Kushalgarh, proposed 1 MLD, now operational).

## Per-row sourcing

Every row's `source` field cites the exact MPR annexure and serial number (Gujarat I(A)/I(B)/I(C), MP Annexure-II/III, Rajasthan Annexure-1/2), plus the CPCB 2021 cross-check where it adds technology or a superseded figure, plus the lab table for the 16 graded plants. Two rows deserve a second look:

- **STP-MHI-010 (Vadodara Chhani 50 MLD):** capacity 50 MLD per Annexure-I(A) #215 and the Vishwamitri results table; the Dhadhar results table says 60 MLD for the same GPCB ID 77826. See "Grading". DISCREPANCY FLAG (Dec 2026): the 50 vs 60 MLD alternate is unresolved — needs a check against a newer MPR; capacity stays 50 MLD.
- **STP-MHI-023 (Jhalod 4.6 MLD):** operational per Annexure-I(A) but "not in operation during visit" per the same table's reason column. See "Judgement calls".

## Gaps — what is missing

1. **No STP on the Mahi main stem in Gujarat.** The river's Priority IV stretch (Sevalia and downstream) has no STP; Kadana has no STP; Sevalia has no STP. The whole main-stem load in Gujarat is untreated at the point of discharge (or handled by the Anand/Khambhat plants, which sit off the main stem).
2. **No per-plant lab value for 38 of 54 plants.** Anand (60 MLD), Khambhat (11.3 MLD), Godhra, Santrampur, Balasinor, Lunavada, Kaalol, Shahera, Chhota Udepur, Devgadh Baria, Banswara ×2 and Kushalgarh have no published effluent BOD/COD/FC at all — only the self-reported Annexure-I(A) flag. Godhra, the basin's second-largest operating plant outside Vadodara (27.6 MLD), has no lab value in any source consulted.
3. **No funds, contractor or cost data for 51 of 54 plants** — see `stp_budgets_NOTES.md`.
4. **No technology published for 40 of 54 plants.** Only the CPCB 2021 entries (older Vadodara plants, Godhra) and the Rajasthan MPR (HSSCW, SBR) give a process. The 100 MLD Tarsali, 84 MLD Atladara, 60 MLD Kapurai-New, 45 MLD Bhayli, 13 MLD Vemali and 21 MLD Undera plants have no published technology.
5. **No utilisation figure for any under-construction or proposed plant** (expected), and no reuse figure except where the MPR publishes one (Vidisha-style reuse is not published for Mahi plants; the AMRUT Chhani reuse scheme is a separate project — see budgets notes).
6. **Banswara 0.60 MLD STP (LSG standard drawings)** — a 0.60 MLD STP layout at Banswara appears in the Rajasthan LSG standard-drawings list but in no inventory (MPR, CPCB, NGT report). It may be a small package plant or a drawing standard only. Not carried as a row; needs a check on the ground.
7. **Vallabh Vidyanagar 15 MLD plant** — see "Judgement calls". If still operating, Anand's operating capacity is understated by 15 MLD.
8. **Anand "Lambhvel STP"** — the AMRUT portal's Anand list mentions treated-water transmission "FROM LAMBHVEL STP". No STP of that name appears in the MPR. It may be another name for Anand-1/2/3 or a plant the MPR misses. Unresolved.
9. **MP completion dates are all 2027.** Every MP proposed plant claims completion in Jun–Dec 2027; the Jul 2026 MPR gives no evidence of progress beyond the stated percentages (0–80%). Re-check against the next MPR.
10. **Rajasthan MPR has no compliance column** in its Annexure-1 table (capacity / utilised / treated / process only), and no lab values for Banswara or Kushalgarh. Its Annexure-3 (non-complying) lists only Balotra 9 MLD statewide; Annexure-4 (under upgradation) lists ten plants, none in the Mahi basin.
11. **Halol 12.35 MLD** — excluded as Dhadhar-basin headwaters (see "Scope rule"); if the orchestrator rules Halol into the Mahi file, add it as operational, utilised 1.52, Compliance flag, no lab value.
12. **Dhar 12 MLD / Kukshi 3.5 MLD / Mandav 1.5 MLD** — excluded as Narmada-basin (see "Scope rule"); if the Narmada file does not claim them, they are unassigned.
