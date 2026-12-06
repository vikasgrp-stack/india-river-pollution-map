# Son (Sone) — STPs — NOTES

Build: `build_stps_son.py` (run 2026-11-28). Outputs: `stps.csv`,
`stps.geojson`, `stp_budgets.csv` — 49 rows, 52 physical plants.
Geocoding: `geocode_son.py` → `geocode_son.json` (39 towns, Nominatim).

## Headline numbers

| | Rows | Physical plants | Capacity (MLD) | Utilised (MLD) |
|---|---|---|---|---|
| Madhya Pradesh | 28 | 29 | 78.69 | 0.00 |
| Chhattisgarh | 3 | 3 | 32.00 | 0.00 |
| Uttar Pradesh | 10 | 10 | 46.23 | 15.40 |
| Jharkhand | 4 | 4 | 14.00 | 0.00 |
| Bihar | 4 | 6 | 41.50 | 1.71 |
| **Total** | **49** | **52** | **212.42** | **17.11** |

- Operational: 2 rows / 25.23 MLD — Singrauli (NTPC) 18.73 MLD and Maner
  6.5 MLD. Utilised 17.11 MLD = **67.8% of operational capacity**.
- Under construction: 9 rows / 111.50 MLD — Singrauli municipal 3 plants
  (31 MLD), Shahdol 17 MLD, Ambikapur 3 plants (32 MLD), Dehri 21 MLD,
  Daudnagar 10.5 MLD.
- Proposed: 38 rows / 75.69 MLD — 24 MP rows, 9 UP SBM 2.0 rows,
  4 Jharkhand SBM 2.0 rows, Arwal 1 row.
- NGT: 0 meet / 0 fail / 49 not assessed. MoEFCC: 0 / 0 / 49. **No
  per-plant effluent lab value is published for any Son STP**, so no grade
  is recorded anywhere. Self-reported MPR "Compliant"/"Complying" flags
  (Maner, Singrauli NTPC, and the CG MPR's blanket claim for all 25 of its
  operational STPs) are recorded as artefacts only, never as grades.
- Utilisation is published for only two plants: Maner 1.71 MLD (Jul 2025)
  and Singrauli (NTPC) 15.4 MLD (Jul 2026). Every other row is blank.

## Sources and vintage

- Madhya Pradesh MPR in NGT OA 673/2018, Jul 2026 (NMCG) — the newest
  source; Annexure-I (operational), Annexure-II (under construction + SBM
  2.0 proposed), Annexure-III (proposed). `raw/mp_mpr_jul2026.pdf`.
- Chhattisgarh MPR, Jul 2026 (NMCG) — under-construction STP table.
  `raw/chhattisgarh_mpr_jul2026.pdf`.
- Jharkhand MPR, Jul–Aug 2026 (NMCG) — SBM 2.0 I&D/STP table.
  `raw/jharkhand_mpr_jul-aug2026.pdf`.
- Bihar MPR, Jul 2025 (NMCG) — STP tables, compliance table, drain table
  (status/progress). Bihar MPR, Feb–Mar 2025 (NMCG) — NMCG project table
  with costs/contractors (used for budgets). `raw/bihar_mpr_*.pdf`.
- Uttar Pradesh MPR, Sep 2024 (NMCG) — Annexure-3B (SBM 2.0 proposed).
  **Two years older than the MP MPR.** The nine Sonbhadra DPRs may have
  advanced since Sep 2024; a newer UP MPR should be checked at the next
  refresh.
- CPCB National Inventory of Sewage Treatment Plants, Mar 2021 (state
  annexures) — cross-check only; read via text fetch (cpcb.nic.in
  unreachable by curl, as in the Betwa build). No local copy in `raw/`.
- MPPCB "Proposed Action Plan for Rejuvenation of Sone River" (Regional
  Office Shahdol, NGT OA 673/2018 order 08.04.2019) — drainage routing for
  the upper Son towns; read via text fetch (mppcb.mp.gov.in unreachable by
  curl). No local copy in `raw/`.
- PIB release 29 Oct 2021 (38th NMCG Executive Committee, PRID 1767458) —
  Dehri 3-plant split and cost; Lok Sabha Unstarred Q882, answered
  04.12.2025 (PRID 2198914) — 23.85 MLD / 6 STPs cross-check for the
  Shahdol Lok Sabha constituency.

## Classification rule

SBM 2.0 rows marked "Work Started" or "Work Order Issued" in the MP MPR
Annexure-II are classified **proposed**, not under construction (Betwa
precedent: the same wording there denotes a scheme that has not broken
ground on the STP itself). This covers Anuppur (2 rows), Dhanpuri
(3 rows), Umaria (2 rows), Manpur (2 rows), Chandia, Khand (Bansagar),
Jaisinghnagar and Rampur Naikin. The MP MPR Annexure-II mixes genuine
under-construction plants (ADB / World Bank / AMRUT 1.0) with these SBM
2.0 rows in one table; the scheme column is what separates them.
UP Annexure-3B rows ("DPR under preparation") and Jharkhand SBM rows
("DPR under Administrative Approval") and Arwal ("DPR Submitted to NMCG")
are likewise **proposed**.

## Row order

IDs run upstream → downstream along the Son: upper-Son MP towns
(Kotma → Jaithari → Pasan → Amlai → Anuppur → Dumarkachar → Dola →
Burhar → Dhanpuri → Sohagpur → Shahdol → Umaria/Johila branch → Khand →
Jaisinghnagar → Majhauli → Churhat → Rampur Naikin → Sarai), then the
Son main stem at Obra, then the Rihand branch (Ambikapur → Singrauli →
Pipri/Renukoot → Anpara), then the Son main stem again (Dala Bazar →
Chopan → Robertsganj → Churk-Ghurma → Duddhi/Kanhar), then the North
Koel branch in Jharkhand (Garhwa → Hussainabad → Latehar → Shri
Bansidharnagar), then the lower Son in Bihar (Dehri → Daudnagar → Arwal
→ Maner at the Ganga confluence). Tributary towns are placed at the point
where their river joins the Son, so the order is a river order, not a
straight geographic north-to-south list.

## Grouped rows (one row, several physical plants)

- **STP-SON-013 Sohagpur — 2 physical plants.** Annexure-III #24 lists
  "Sohagpur, 2 STPs of 2.15 and 0.35 MLD, 2.5 MLD total". One row, 2.5 MLD.
- **STP-SON-046 Dehri-on-Sone — 3 physical plants.** 11 MLD near Shiv
  Mandir + 7 MLD near Dalmia Nagar + 3 MLD near Islam Ganj (PIB release,
  29 Oct 2021, 38th NMCG Executive Committee). The Bihar MPR carries the
  project as a single 21 MLD I&D and STP row. One row, 21 MLD, 3 plants.
- Every other row is a single physical plant. Physical-plant count for
  `analysis.json`: **52** (49 rows + 1 extra Sohagpur plant + 2 extra
  Dehri plants).

## Per-plant trace (ID order)

### Madhya Pradesh — upper Son

- **STP-SON-001 Kotma 3.4 MLD, proposed.** MP MPR Annexure-III #158
  (KOTMA, 1 STP, 3.4 MLD, DPR Approved By SLTC, SBM 2.0). Drainage: the
  Kewai River flows from Kotma town and joins the Sone at Cholna (MPPCB
  Sone Action Plan).
- **STP-SON-002 Jaithari 0.89 MLD, proposed.** Annexure-III #45
  (Jaithari (NP), 1 STP, 0.89 MLD, DPR Approved By SLTC, SBM 2.0). The
  Son flows through Jaithari (M.B. Power dam at Jaithari).
- **STP-SON-003 Pasan 1.75 MLD, proposed.** Annexure-III #17 (Pasan (M),
  1 STP, 1.75 MLD, DPR Approved By SLTC, SBM 2.0). Drainage: CGWB
  Anuppur district profile — except a small south-west Narmada belt in
  Pushprajgarh tehsil, the entire district is in the Ganga/Son basin; Son
  tributaries Johila, Gujar, Kewai, Tipan drain the district.
- **STP-SON-004 Bargaon (Amlai) 2.2 MLD, proposed.** Annexure-III #90
  (Bargaon (Amlai), 1 STP, 2.2 MLD, DPR Approved By SLTC, SBM 2.0).
  Amlai is on the Son (Orient Paper Mill intake on the river).
- **STP-SON-005 Anuppur 1.35 MLD, proposed.** Annexure-II #256
  (Anuppur (M), 1.35 MLD, 1 STP, 0%, Work Order Issued, completion
  Jul-27, SBM 2.0). Classified proposed (see Classification rule).
  Drainage: the Son flows through Anuppur; the Tipan joins the Sone
  behind the Collector's office (MPPCB Sone Action Plan).
- **STP-SON-006 Anuppur 0.6 MLD, proposed.** Annexure-II #257
  (Anuppur (M), 0.6 MLD, 1 STP, 0%, Work Order Issued, **no completion
  date in the MPR**, SBM 2.0). Classified proposed.
- **STP-SON-007 Dumarkachar 1 MLD, proposed.** Annexure-III #98
  (Dumarkachar, 1 STP, 1 MLD, DPR Approved By SLTC, SBM 2.0). The
  table's cumulative-capacity column shows **0.4** for this row — an
  apparent error (same pattern as Betwa Baldeogarh); the 1 MLD plant
  capacity is used. Dumarkachar (Doomar Kachhar) is a municipal council
  in Anuppur district (Jamuna–Kotma coalfield), Son basin by the Anuppur
  district finding above.
- **STP-SON-008 Dola 1 MLD, proposed.** Annexure-III #99 (Dola, 1 STP,
  1 MLD, DPR Approved By SLTC, SBM 2.0). Cumulative-capacity column also
  shows 0.4 — same discrepancy note. Dola is a census town in Kotma
  tehsil, Anuppur district, Son basin by the same finding.
- **STP-SON-009 Burhar 2.5 MLD, proposed.** Annexure-III #92
  (Burhar (NP), 1 STP, 2.5 MLD, DPR Prepared, SBM 2.0). Burhar is listed
  among the Sone local bodies in the MPPCB Sone Action Plan (Anuppur,
  Dhanpuri, Burhar, Shahdol, Khad).
- **STP-SON-010/011/012 Dhanpuri 0.7 + 0.5 + 0.5 MLD, proposed.**
  Annexure-II #212–214 (DHANPURI, 0.7 / 0.5 / 0.5 MLD, 1 STP each, 0%,
  Work Order Issued, completion Dec-27, SBM 2.0). Classified proposed.
  Drainage: Dhanpuri's two main sewer drains flow via Nargadha nalla to
  the Sone at Saboo village (MPPCB Sone Action Plan). The 2019 action
  plan's "proposal for STP at Dhanpuri" is now these three SBM rows.
- **STP-SON-013 Sohagpur 2.5 MLD (2 plants), proposed.** Annexure-III
  #24 (Sohagpur, 2 STPs of 2.15 and 0.35 MLD, DPR Approved By SLTC,
  SBM 2.0). The Son is the local river at Sohagpur. Grouped row — see
  above.
- **STP-SON-014 Shahdol 17 MLD, under construction, 85%, due Mar-27.**
  Annexure-II #38 (Shahdol, Near Murna Nalla, 17 MLD, 1 STP, 85%
  physical progress, Work in progress, completion Mar-27, World Bank).
  CPCB 2021 listed the same plant as Proposed 17 MLD — superseded by the
  Jul 2026 MPR. Drainage: Shahdol drains via Tanki nalla → Mudna river
  → Sone at Ksheersagar (MPPCB Sone Action Plan). The 2019 action plan's
  "tendering for construction of two STPs under process" is now this
  single 17 MLD plant.
- **STP-SON-015/016 Umaria 0.6 + 0.6 MLD, proposed.** Annexure-II
  #215–216 (UMARIYA, 0.6 MLD each, 1 STP each, 0%, Work Order Issued,
  completion Dec-27, SBM 2.0). Classified proposed. The MPR spells the
  town "UMARIYA"; the row names carry the Annexure-II entry numbers
  (#215 / #216) because the two plants are otherwise identical.
  Drainage: Umaria town is on the Johila River (Johila → Son; Birsinghpur
  Reservoir on the Johila).
- **STP-SON-017 Manpur 1 MLD, proposed.** Annexure-II #220 (Manpur,
  1 MLD, 1 STP, 5% physical progress, Work Started, completion Dec-27,
  SBM 2.0). Classified proposed. Manpur is the Umaria-district town,
  draining to the Johila (→ Son).
- **STP-SON-018 Manpur 0.5 MLD, proposed.** Annexure-II #246
  (Manpur (NP), 0.5 MLD, 1 STP, 10% physical progress, Work Started,
  completion Aug-26, SBM 2.0). Classified proposed.
- **STP-SON-019 Chandia 0.8 MLD, proposed.** Annexure-II #217
  (Chandia (NP), 0.8 MLD, 1 STP, 0%, Work Order Issued, completion
  Dec-27, SBM 2.0). Classified proposed. Drainage: Umaria-district
  sources place Chandia in the Johila catchment (Chechpur Johilla
  waterfall; Johila → Son).
- **STP-SON-020 Khand (Bansagar) 0.7 MLD, proposed.** Annexure-II #252
  (Khand(Bansagar) (NP), 0.7 MLD, 1 STP, 0%, Work Order Issued,
  completion Jul-27, SBM 2.0). Classified proposed. Khad (Bansagar) is a
  Sone local body in the MPPCB Sone Action Plan; Bansagar Dam is at
  Deolond and the Son marks the district boundary here. The 2019 action
  plan mentions an STP "costing about 9.5 lakh" for Khad nagar parishad
  under construction (25% civil work) — the figure is ambiguous (₹9.5
  lakh cannot build a 0.7 MLD STP) and is recorded here as an
  unresolved alternate, not used.
- **STP-SON-021 Jaisinghnagar 0.6 MLD, proposed.** Annexure-II #219
  (Jaisinghnagar (NP), 0.6 MLD, 1 STP, 0%, Work Order Issued, completion
  Dec-27, SBM 2.0). Classified proposed. Drainage: CGWB Shahdol district
  profile — the entire district is drained by the Son and its tributaries
  (Tipan, Chandas, Bakan, Banas); the Jhanpar River, a Son tributary via
  the Banas, flows through Jaisinghnagar tehsil.
- **STP-SON-022 Majhauli 1.5 MLD, proposed.** Annexure-III #88
  (Majhauli (NP), 1 STP, 1.5 MLD, DPR Approved By SLTC, SBM 2.0).
  Majhauli is on the banks of the Banas River (Banas → Son; the Banas
  confluences with the Son at the northernmost tip of Shahdol district).
- **STP-SON-023 Churhat 2 MLD, proposed.** Annexure-III #102
  (Churhat (NP), 1 STP, 2 MLD, DPR Under Preparation, SBM 2.0). Churhat
  is in the fertile plains bordered by the Kaimur Range and the Son
  River; the Sidhi district portal lists a "British era's bridge at Son
  River, Churhat".
- **STP-SON-024 Rampur Naikin 1 MLD, proposed.** Annexure-II #269
  (Rampur Naikin (NP), 1 MLD, 1 STP, 0%, Work Order Issued, completion
  Dec-27, SBM 2.0). Classified proposed. Rampur Naikin (Sidhi) is listed
  among the towns on the Sone.
- **STP-SON-025 Sarai 2.5 MLD, proposed.** Annexure-III #91 (Sarai,
  1 STP, 2.5 MLD, DPR Under Preparation, SBM 2.0). Sarai is a town and
  Nagar Parishad in Singrauli district. Drainage is indirect: Sarai
  tenders mention a road/drain to the Gopad river at Ward 09, Sarai; the
  Gopad is a right-bank Son tributary. Included, with the indirect
  drainage noted.

### Uttar Pradesh — Son main stem and Rihand branch

- **STP-SON-026 Obra 6 MLD, proposed.** UP MPR Annexure-3B #126
  (Obra (NP), 6.00 MLD, DPR under preparation, approval
  01.11.22/02.11.22). Obra is on the Son (Obra dam/barrage).
- **STP-SON-034 Pipari 1.6 MLD, proposed.** Annexure-3B #287
  (Pipari (NP), 1.60 MLD, DPR under preparation, approval 06.03.23).
  The MPR spells the town "Pipari"; the Rihand dam town is Pipri. The
  Rihand Dam is at Pipri, on the Rihand River (→ Son).
- **STP-SON-035 Renukoot 2.1 MLD, proposed.** Annexure-3B #290
  (Renukot (NP), 2.10 MLD, DPR under preparation, approval 06.03.23 —
  the MPR spells the town "Renukot"). Renukoot is the Rihand-dam town,
  5–8 km from the dam, on the Rihand reservoir (→ Son).
- **STP-SON-036 Anpara 7.5 MLD, proposed.** Annexure-3B #127
  (Anpara (NP), 7.50 MLD, DPR under preparation, approval
  01.11.22/02.11.22). Anpara is on the Rihand reservoir (→ Son).
- **STP-SON-037 Dala Bazar 1.1 MLD, proposed.** Annexure-3B #288
  (Dala Bazar (NP), 1.10 MLD, DPR under preparation, approval 06.03.23).
  Dala Bazar (Dalla) is in the Son/Rihand valley near Obra; the exact
  receiving water is not published — the weakest drainage link in this
  file, flagged here.
- **STP-SON-038 Chopan 1.3 MLD, proposed.** Annexure-3B #292
  (Chopan (NP), 1.30 MLD, DPR under preparation, approval 06.03.23).
  Chopan is situated on the Sone River (the UP MPR itself names the
  polluted stretch "River Son (Chaupan)").
- **STP-SON-039 Robertsganj 6.1 MLD, proposed.** Annexure-3B #128
  (Robertsganj (NPP), 6.10 MLD, DPR under preparation, approval
  01.11.22/02.11.22). Robertsganj is the Sonbhadra HQ; the Son flows at
  Chopan ~25 km south of Robertsganj, in the Son valley south of the
  Kaimur escarpment. Included — the town drains south to the Son.
- **STP-SON-040 Churk-Ghurma 0.7 MLD, proposed.** Annexure-3B #291
  (Churk-Ghurma (NP), 0.70 MLD, DPR under preparation, approval
  06.03.23). Churk is near Robertsganj on the Robertsganj–Churk road
  south toward the Son.
- **STP-SON-041 Duddhi 1.1 MLD, proposed.** Annexure-3B #293
  (Duddhi (NP), 1.10 MLD, DPR under preparation, approval 06.03.23).
  Duddhi is in the Kanhar valley (Kanhar → Son; the Kanhar Irrigation
  Project dam is at Amwar village in Duddhi tehsil).

### Chhattisgarh — Rihand branch

- **STP-SON-027/028/029 Ambikapur STP 1 (2 MLD), STP 2 (14 MLD),
  STP 3 (16 MLD) — total 32 MLD, under construction.** CG MPR "Details
  of under construction STP in the State" #8–10: work order issued
  23/07/2025, work progress 38% (one figure for the set), ETC 27 months
  from contract award, AMRUT 2.0. Ambikapur is on the Rihand river
  (Rihand → Son). No CPCB 2021 row for Ambikapur.

### Madhya Pradesh — Singrauli (Rihand reservoir)

- **STP-SON-030/031/032 Singrauli municipal 11 + 10 + 10 MLD
  (31 MLD), under construction.** MP MPR Annexure-II #33–35: Ward 43
  Near Nirvah 11 MLD, 95%, due Oct-26; Ward 29 Near Devera 10 MLD, 85%,
  due Nov-26; Ward 32 Navjivan Vihar 10 MLD, 98%, due Dec-26 — all
  "Balance Work in progress", Amrut 1.0. CPCB 2021 lists the same three
  as work-in-progress 11/10/10 MLD. Discharge to the Rihand reservoir
  (→ Son).
- **STP-SON-033 Singrauli (NTPC) 18.73 MLD, operational, utilised
  15.4 MLD, reuse 3.08 MLD.** MP MPR Annexure-I #73 (Singrauli (NTPC),
  18.73 MLD, utilised 15.4 MLD, reuse 3.08 MLD, NTPC, Operational,
  "Compliant" — the flag is a self-reported MPR artefact, not a grade).
  **State recorded as Uttar Pradesh**, although the MP MPR lists the
  plant under Madhya Pradesh: NTPC's own site places the Singrauli STPP
  at P.O. Shaktinagar-231222, Dist. Sonebhadra, Uttar Pradesh, water
  source Rihand Reservoir. Discharge to the Rihand reservoir (→ Son).
  See Conflicts for the 28.22 MLD alternate.

### Jharkhand — Son and North Koel branch

- **STP-SON-042 Garhwa 5 MLD, proposed.** Jharkhand MPR SBM 2.0 table
  #12 (Garhwa, 3 I&D, 1 STP, 5 MLD, DPR under Administrative Approval).
  Garhwa town is on the Son (the Sone enters Jharkhand in Garhwa
  district; the district is bound by the Sone to the north and drained
  by the North Koel, Kanhar and Danro).
- **STP-SON-043 Hussainabad 3 MLD, proposed.** SBM 2.0 table #19
  (Hussainabad, 3 I&D, 1 STP, 3 MLD, DPR under Administrative Approval).
  Hussainabad (Japla) is on the Son.
- **STP-SON-044 Latehar 3 MLD, proposed.** SBM 2.0 table #7 (Latehar,
  3 I&D, 1 STP, 3 MLD, DPR under Administrative Approval). Latehar is on
  the Auranga River (Auranga → North Koel → Son).
- **STP-SON-045 Shri Bansidharnagar 3 MLD, proposed.** SBM 2.0 table #17
  (Shri Bansidharnagar, 3 I&D, 1 STP, 3 MLD, DPR under Administrative
  Approval). Nagar Untari is on the Banki River; the Banki (54.08 km,
  originating in the Sagma hills) confluences with the North Koel
  (North Koel → Son, joining the Sone near Haidarnagar, Palamu).
- **Jharkhand capacity attribution.** The SBM 2.0 table's PDF text layer
  is badly garbled/OCR-scrambled (two copies of the table in the PDF).
  The four Son-basin capacities were attributed from the raw extraction
  cross-checked three ways: the table's own per-row lines ("19
  Hussainabad 3 1 3 MLD", "7 Latehar 3 1 3 MLD"); the ULB sequence, which
  puts Garhwa at #12 and Shri Bansidharnagar at #17 with 5 and 3 MLD;
  and the table's stated total of 113 MLD for 27 STPs. Residual
  uncertainty: the extracted capacity sequence sums to 111, not 113, so
  one value somewhere in the 27-row table is misread by 2 MLD — the
  discrepancy is not in the four Son-basin rows (Latehar and Hussainabad
  are confirmed by their own per-row lines; Garhwa and Bansidharnagar by
  sequence position), so it sits in a non-Son ULB. If a cleaner Jharkhand
  MPR vintage appears, re-check the table.

### Bihar — lower Son

- **STP-SON-046 Dehri-on-Sone I&D and STP 21 MLD (3 plants), under
  construction, 8% progress, due Jul 2026.** Bihar MPR Jul 2025
  under-construction STP table #1 (Dehri on Sone I&D and STP, 21.0 MLD,
  08.00% physical progress, due JULY-2026). Grouped row — see above.
  Dehri's drains flow to the Sone River (Bihar MPR drain table).
- **STP-SON-047 Daudnagar I&D and STP 10.5 MLD, under construction,
  0.00% progress, due Oct 2026.** Bihar MPR Jul 2025 #4 (LoA issued
  26.12.2024, agreement done). Daudnagar is a Sone-side town; the Bihar
  MPR groups it with the Dehri/Arwal Sone I&D projects.
- **STP-SON-048 Arwal I&D and STP 3.5 MLD, proposed.** Bihar MPR Jul
  2025 proposed STP table #1 (Arwal I&D and STP, 3.50 MLD, DPR Submitted
  to NMCG, under TPA at NIT Patna). Arwal's drains flow "Sone River →
  Ganga River" (Bihar MPR drain table).
- **STP-SON-049 Maner I&D and STP 6.5 MLD, SBR, operational, utilised
  1.71 MLD.** Bihar MPR Jul 2025 STP table #9 and compliance table
  (Maner "Complied", Apr 2025 — artefact, not a grade). CPCB 2021
  (Bihar annexure) records Maner 6.5 MLD SBR, agreement executed Jun-21.
  **Double-count warning:** the Jul 2025 MPR's Annexure-I labels Maner a
  "Ganga Town", but its drains are routed "Sone River Stream/Canal →
  Ganga River" and Maner sits at the Son–Ganga confluence. It is carried
  here as a Son plant; the coordinator should check whether the Ganga
  file already carries it and, if so, keep it in one file only.

## Status conflicts and alternates (kept figure / alternate)

1. **Singrauli (NTPC) capacity: 18.73 MLD used / 28.22 MLD alternate.**
   CPCB 2021 (MP annexure) and older MP MPRs (Apr 2023, Oct 2022, Dec
   2022) all list "Singrauli (NTPC) 28.22 MLD, utilised 9.09 MLD". The
   Jul 2026 MP MPR lists 18.73 MLD, utilised 15.4 MLD, reuse 3.08 MLD.
   No document found explaining the downward revision (possible
   de-rating, possible re-measurement, possible error). The newest
   figure is used; the older one is recorded here.
2. **Dehri progress: 8.00% used / 15% alternate.** Jul 2025 MPR: 8.00%.
   Feb–Mar 2025 MPR project table: 15%. The newest figure is used; a
   fall from 15% to 8% is implausible and suggests a re-baselining or a
   reporting error — flagged, not resolved.
3. **Daudnagar status: "under construction, 0.00%" (Jul 2025) vs
   "Sanctioned but not Started Projects" (Feb–Mar 2025).** Both are
   recorded; they reconcile (LoA issued 26.12.2024, agreement done, no
   physical work yet), so the row is "under construction" with 0.00%
   progress.
4. **Ambikapur status: under construction (detailed table) vs proposed
   (narrative).** The CG MPR's narrative (§II.d) still lists Ambikapur
   among AMRUT-proposed STPs, and its §III summary counts only 3 UC
   STPs / 26 MLD statewide — but the detailed "Details of under
   construction STP in the State" table gives work order 23/07/2025,
   38% progress and an ETC for all three plants. The detailed table
   outranks the summary (Dasna precedent: a direct, specific record
   outranks a summary figure).
5. **Maner utilisation: 1.71 MLD used (Jul 2025) / 1.90 MLD alternate
   (Feb–Mar 2025).** Newest used. The Mar 2025 MPR also says "Sampling
   not done" for Maner, contradicting the Jul 2025 "Complied" (Apr 2025)
   flag — both flags are artefacts; no grade is recorded.
6. **Dumarkachar / Dola capacity column: 1 MLD used / 0.4 alternate.**
   The MP MPR Annexure-III cumulative-capacity column shows 0.4 for
   both rows; the plant-capacity column shows 1 MLD. The plant capacity
   is used (same pattern as Betwa Baldeogarh).
7. **Shahdol: under construction 85% (Jul 2026) / Proposed (CPCB 2021).**
   Superseded by the newer MPR.
8. **Singrauli municipal: under construction (Jul 2026, 85–98%) /
   work-in-progress (CPCB 2021).** Consistent; the newer MPR's progress
   figures are used.
9. **Khand (Bansagar) 2019 cost: "about 9.5 lakh" (MPPCB Action Plan) —
   unresolved alternate.** The figure cannot build a 0.7 MLD STP; it is
   recorded here only, not used.

## Exclusions (checked, not included — with drainage reasoning)

- **Amarkantak 1.2 MLD (MP MPR Annexure-I #85, operational, utilised
  0.6 MLD).** EXCLUDED: the MPPCB Sone Action Plan states "domestic
  waste water of municipal area Amarkantak do not join Sone river" —
  the town drains west to the Narmada. It belongs in the Narmada file.
  (The 25 KLD BHEL Amarkantak STP is a power-station package plant, not
  the municipal STP. The 1.2 MLD plant was also under construction per
  NGT O.A. 71/2023(CZ), decided 01 Sep 2025, built at Rs 21.15 crore —
  a Narmada case, not a Son one.)
- **Ghorawal (NP) 0.80 MLD (UP Annexure-3B).** EXCLUDED: Ghorawal sits
  north of the Kaimur escarpment in the Belan valley; Belan → Tons →
  Ganga.
- **Kothi (NP) 1 MLD (MP Annexure-III #100).** EXCLUDED: Kothi is in
  Satna district; the Simrawal river flows south of Kothi and the Satna
  river is a Tons tributary; Tons → Ganga, not Son.
- **Rewa STPs (0.2 + 6.5 + 6.5 MLD operational; more under
  construction).** EXCLUDED: Tons/Bichiya → Ganga.
- **Satna STPs (15 + 11 + 16 MLD operational; more under
  construction).** EXCLUDED: Tons (Tamsa) → Ganga.
- **Katni / Murwara (6 + 7.5 trial + 11 MLD under construction).**
  EXCLUDED: Katni river → Mahanadi.
- **Sonepur I&D and STP 3.5 MLD.** EXCLUDED: the Bihar MPR labels it a
  "Ganga Town"; CPCB 2021 also lists it under Bihar/Ganga.
- **Ara I&D and STP 47 MLD (under tender).** EXCLUDED: Ara drains "Sone
  canal → Gangi River → Ganga" (Bihar MPR drain table); the Gangi is a
  Ganga tributary, not the Son.
- **Buxar 50 MLD (under tender), Lakhisarai 22 MLD.** EXCLUDED: Ganga
  towns.
- **Sasaram.** EXCLUDED: Durgauti → Karmanasa → Ganga. Also no per-town
  capacity — it appears only in the 17-project DPR-stage list (see
  Gaps).
- **Aurangabad (Bihar).** EXCLUDED: drains Aadri → Punpun.
- **Datia / Guna (Sindh), Sagar (Ken), Sehore (Narmada), Bhopal
  (divide-straddling, no per-plant routing).** EXCLUDED — same as Betwa.
- **Deori — two rows, NOT decided.** Annexure-III #55 Deori 1 MLD and
  #116 Deori (M) 3 MLD (2.85 cumulative), both DPR Approved By SLTC.
  Which Deori (Sagar-district Deori on the Sukhchain/Bina system vs
  Anuppur-district Deori) is unconfirmed — excluded until the district
  is confirmed.
- **Bakho 2.5 MLD (Annexure-III #89, DPR Under Preparation).** NOT
  decided — location/district unconfirmed; excluded without verification.
- **MP Annexure-III entries with blank town names (#46, #68, #78).**
  Not guessed; still unchecked.
- **UP MPR MRF / compost-pit tables (e.g. "Chopan (NP) 5 Operational",
  "Anapara 1 5 Under Construction Dec-24").** These are Material
  Recovery Facility capacities in TPD, NOT STPs. Trap avoided — none
  carried as STP rows.
- **Jharkhand FSTPs (Gumla, Latehar 0.010 MLD, Hussainabad 0.014 MLD).**
  Faecal sludge treatment plants, not STPs — not carried as rows.
  (Latehar and Hussainabad have separate SBM 2.0 STP rows above.)

## Gaps (no row — a real absence, not a miss)

- **Sidhi town (district HQ, on the Son).** No STP anywhere in the MP
  MPR Jul 2026 or CPCB 2021. The Sone Action Plan notes Sone water at
  entry to Sidhi district is "A" grade — the town's sewage is
  unaccounted for in the MPRs.
- **Koilwar (on the Son, Koilwar bridge).** No STP in the Bihar MPR —
  only solid-waste mentions (5.01 TPD generation, 2 compost plants
  1.3 TPD).
- **Dalmianagar (Dalmiyanagar, on the Son next to Dehri).** In the
  17-project DPR-stage list only, no capacity published.
- **Medininagar (Daltonganj).** No STP in the Jharkhand MPR (operational,
  UC or proposed lists). It is NOT visibly in the SBM 2.0 list, but
  entries 10–12 of that list are illegible, so this is not yet proven —
  note the uncertainty.
- **Beohari.** No MPR row; the AMRUT list for Beohari has no sewerage
  project. Beohari is on/near the Son (Son River view at Beohari;
  Bansagar Dam at Beohari).
- **17-project DPR-stage list (Bihar MPR Feb–Mar 2025).** 17 sewerage /
  septage projects worth Rs 5,195.360 crore, 297.8 MLD total, in
  Motihari, Begusarai, Munger, Jamalpur, Dehri, Dalmiyanagar,
  Muzaffarpur, Aurangabad, Bhagalpur, Siwan, Chhapra, Bodhgaya, Sasaram,
  Buxar, Biharsharif, Jehanabad, Hajipur — DPR stages, no per-town
  split. Recorded here only; no rows created from it.
- **No existing STP for any Sonbhadra town** in the UP MPR Sep 2024 and
  no CPCB 2021 rows for Robertsganj, Obra, Anpara, Renukoot, Chopan,
  Daltonganj, Sidhi or Anuppur. The entire Sonbhadra/Singrauli municipal
  capacity in this file is under construction or proposed.
- **No funds-released figures** for any plant (see stp_budgets_NOTES.md).
- **No per-plant lab data anywhere** — the compliance columns are blank
  for all 49 rows by design, not by omission.

## Cross-checks

- **Lok Sabha Unstarred Q882 (answered 04.12.2025).** Five sewage
  projects / six STPs totalling 23.85 MLD in the Shahdol Lok Sabha
  constituency (Shahdol, Anuppur, Kotma, Manpur): 17 + 1.35 + 0.6 + 3.4
  + 1 + 0.5 = 23.85 exactly — confirming both Manpur rows and the
  Anuppur split count.
- **Bihar totals.** The Jul 2025 MPR's STP table is consistent with the
  four Bihar rows here (Dehri 21 + Daudnagar 10.5 + Arwal 3.5 + Maner
  6.5 = 41.5 MLD).
- **Jharkhand SBM total.** Stated 113 MLD for 27 STPs; the four Son
  rows total 14 MLD. See the attribution note above for the 2 MLD
  discrepancy in the extracted sequence.

## Geocoding caveats

- All coordinates are `town-centroid` (no plant-gate coordinate is
  published for any Son STP).
- **Dumarkachar is a proxy coordinate.** No Nominatim or Photon result
  exists for the town (Overpass returned 406). The coordinate used is
  the Jamuna Colliery post office, 23.1733404, 81.9104396 — Doomar
  Kachhar is in Anuppur tehsil, PIN 484444 Jamuna Colliery; the Jamuna
  UG coal mine GPS is 23.16815, 81.942397. The `geocode_display_name`
  records the proxy explicitly.
- **Duddhi's coordinate is a CHC (community health centre)**, not a
  town centroid — kept, flag for review.
- **Pipari** was queried as Pipri (the Rihand dam town); **Churk-Ghurma**
  as Churk; **Majhauli's** first result is an administrative centroid.
- Town keys keep MPR spellings where they differ from the map spelling:
  Pipari (Pipri), Duddhi (Dudhi), Renukoot (MPR "Renukot"), Umaria (MPR
  "UMARIYA").
- The 39 geocoded towns include Sohagpur and Majhauli, which were
  geocoded as contingency before their MPR rows were located — both now
  have rows (STP-SON-013, STP-SON-022).

## Coordinates — satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **0 of 49 plants
verified — no plant is plotted at an actual site** (0 of 25.23 MLD
operational capacity). All 49 rows keep `coord_accuracy:
"town-centroid"` with the reason in each row's `notes`; the three
provenance columns (`coord_source`, `coord_confidence`, `notes`) were
added to `stps.csv` / `stps.geojson` by this pass. This is the first
river in the pass with a zero result, and it is an honest one: the
Son's only two operational plants are both small (6.5 and 18.73 MLD)
and neither could be found on imagery, and 38 of 49 rows are proposed
plants with nothing built.

- **Maner 6.5 MLD SBR (STP-SON-049, operational).** A Bihar State
  Pollution Control Board consent document gives the STP at
  Mauza-Mohanpur, 25.6385, 84.8972 — but that point lands in a village
  with no visible footprint (z17 close), and town-south z16 and
  north-to-rivers z15 frames show nothing either. The plant is small
  (5,496 sq m total area) and may be hidden under tree cover, or the
  imagery may predate its June 2024 completion.
- **Singrauli (NTPC) 18.73 MLD (STP-SON-033, operational).** No
  treatment footprint found in the z15 wide frame over NTPC
  Shaktinagar township and plant. See flag below — the capacity itself
  is in question.
- **Singrauli municipal, 3 plants (STP-SON-030/031/032, under
  construction, 95/85/98%).** One real treatment footprint WAS found:
  **24.0829, 82.6680** — a Google Maps "Sewage Treatment Plant" pin
  lands on it (2 large dark rectangular basins + green maturation pond
  + 4 round clarifiers, at the east edge of Navjivan Vihar by the
  railway). It is NOT plotted, because it cannot be attributed between
  Ward 32 Navjivan Vihar (10 MLD) and Ward 43 Near Nirvah Colony
  (11 MLD): Nirvah Colony has no locatable map presence (no place pin,
  no search hit), and no footprint was found at Waidhan town either.
  Ward 29 Near Devera (10 MLD) is ruled out — no footprint in the z15
  wide frame around Devra village (24.0580, 82.6059), ~6 km away. The
  candidate coordinates are recorded in the `notes` of STP-SON-030 and
  STP-SON-032; the next pass should verify it once Nirvah Colony is
  located (if Nirvah is elsewhere, the footprint is Ward 32's).
- **Shahdol 17 MLD (STP-SON-014, under construction, 85%).** No
  footprint in the z15 town-centre wide frame or the z15 west wide
  frame toward the Murna nalla.
- **Ambikapur 2 + 14 + 16 MLD (STP-SON-027/028/029, under
  construction, 38%).** No footprint in the z15 centre wide or z15
  south wide frames.
- **Dehri 21 MLD (STP-SON-046, under construction, 8%).** No
  construction footprint near the Shiv Mandir pin (24.9098, 84.1950,
  site of the 11 MLD plant) or in Dehri town — at 8% nothing is built
  yet in the imagery.
- **Daudnagar 10.5 MLD (STP-SON-047, under construction, 0.00%).**
  LoA issued Dec 2024, agreement done, no physical work started;
  nothing built to find, no frames spent.
- **Proposed, >1 MLD (22 rows).** DPR stage only (approved / under
  preparation / under administrative approval); nothing built, no
  frames spent.
- **Proposed, ≤1 MLD (16 rows).** Packaged units with no distinct
  footprint identifiable on satellite — structurally unverifiable,
  no frames spent.

Flags (data decisions for the user, not fixed in this pass):

- **Singrauli (NTPC) capacity conflict — 18.73 MLD (MP MPR Jul 2026)
  vs 1800 KLD (NTPC's own EC compliance report, Jun 2026).** NTPC
  states a "Sewage Treatment plant having capacity of 1800 KLD/day
  has already been established in plant and township of existing
  units", while every MP MPR since 2022 lists the plant at 28.22 MLD
  (revised to 18.73 in Jul 2026) with utilisation 15.4 MLD. Either the
  MPR row conflates several NTPC sewage streams or NTPC's EC figure
  covers only one of its STPs. The 18.73 MLD figure should not be
  quoted as a single plant's capacity until this is resolved.
- **Singrauli municipal candidate footprint (24.0829, 82.6680)** — see
  above; needs Nirvah Colony located before it can be plotted.
- **Devera progress history is erratic:** 10% for years, contract
  terminated Sep 2024, then 26% → 35% → 60% → 75% → 85% across
  successive MPRs. The Jul 2026 "85%" should be treated with caution
  given no footprint was found at Devra village.
- **Maner double-count warning stands** (see the per-plant trace):
  the Bihar MPR labels Maner a "Ganga Town"; check whether the Ganga
  file already carries it.
