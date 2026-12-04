# Gomti drains — notes

## What this file is

98 drains that discharge into the Gomti or its tributaries (Peeli Nadi,
Reth River, Garra Nala, Loni River, Behta River), built from four published
sources that complement each other:

- **Additional submissions by the Secretary, Environment, Forest & Climate
  Change, UP, in NGT OA 593/2017** (state-wide 1,385-drain table, 2025
  status, filed 2026) — per-drain flow (MLD), tapped/untapped status and
  discharge point for every ULB drain in UP. File:
  `raw/up_oa593_1385drains_2026.txt`. OA 593 serials used are listed in
  `work/oa593_gomti_rows.txt`.
- **JJM UP portal drains tables (jjm.up.gov.in), Namami Gange** — live
  district tables, fetched Jun 2026 vintage for Lucknow (updated
  16–17 Jun 2026), Jul–Aug 2024 for Jaunpur, May 2024 for Sultanpur,
  Aug 2025 for Barabanki, Aug 2024 for Amethi. For Lucknow the portal
  also publishes the tapped split (tapped to existing STP / tapped to
  proposed STP / total) that makes the residual-load method possible.
  Files: `raw/jjm_lucknow_all.html`, `raw/jjm_lucknow_partial.html`,
  `raw/jjm_jaunpur_all.html`, `raw/jjm_sultanpur_all.html`,
  `raw/jjm_barabanki_untapped.html`, `raw/jjm_amethi_all.html`,
  `raw/jjm_riverwise_summary.html`.
- **UPPCB, "Action Plan for Restoration of Polluted Stretch of River
  Gomti, from Sitapur to Kaithi (District Ghazipur)"** (prepared under the
  NGT order of 20 Sep 2018; 2019) — Appendix-1 pollution source mapping
  (pp. 71–75: per-drain treated/untreated sewage and industrial effluent,
  2019) and §6.1 drain sampling points (pp. 50–51: published coordinates
  for 47 drains). No standalone PDF was found; the document was read on
  Scribd (https://www.scribd.com/document/718242685/rivers-gomti) and the
  served page is saved as `raw/uppcb_gomti_action_plan_scribd.html`. The
  plan publishes **no drain-wise BOD values** — §6.1 lists sampling
  points only, and Appendix-7 is river water quality, not drain quality.
- **Joint Inspection Report (CPCB, UPPCB & District Administration,
  Jaunpur; visit 19 Sep 2024)**, Annexure R2/1 to the UPPCB affidavit
  dated 31 Oct 2024 in **NGT OA 1044/2024** — measured flow (m³/hr) +
  BOD + COD for the two untapped Bajrang Ghat drains, Jaunpur, with
  published sampling-point coordinates. File:
  `raw/ngt_oa1044_2024_affidavit.pdf` (+ `.txt`).

## Coverage

- **98 drains total**: 2 measured, 55 estimated, 41 unmeasured.
- **Measured (2)**: Bajrang Ghat Drain 1 — 0.096 MLD × 68.0 mg/l =
  **0.01 TPD**; Bajrang Ghat Drain 2 — 0.1584 MLD × 35.3 mg/l =
  **0.01 TPD**. Direct measured total: **0.25 MLD / 0.02 TPD** (sum of
  the rounded per-row loads; the unrounded sum is 0.012 TPD). Both
  discharge directly to the river at Jaunpur; no subsidiary drains.
- **Estimated (55)**: published flow (or untapped residual, see below) ×
  250 mg/l raw-sewage BOD (the Ganga v1.1 estimation method) = **429.26
  MLD / 107.36 TPD** (sum of rounded per-row loads). Biggest: GH Canal
  Nala residual 130.97 MLD → **32.74 TPD**; Sarkata Nala residual 54.18 →
  **13.55 TPD**; Nilmatha Drain 40.49 → **10.12 TPD**; Wazirganj Nala
  residual 30.35 → **7.59 TPD**; Jamuria Drain 30.0 → **7.50 TPD**.
- **Unmeasured (41)**: 30 tapped drains (flow published, no load — the
  flow does not reach the river), 5 dry Lucknow drains (0.00 MLD),
  Ghaila Drain (0.00 MLD in JJM), 4 Sitapur nalas with no published flow,
  and Kadu Nala (5.00 MLD treated industrial effluent — no 250 mg/l load
  is estimated on treated effluent, see caveats).
- **Tapped**: 30 fully tapped, 15 partially tapped, 53 untapped
  (including the 5 dry drains, Ghaila, and the 4 no-flow Sitapur nalas).
  The 15 partially tapped drains are all in Lucknow.
- **Measured and estimated totals are kept separate and are never summed
  into a single "total pollution" figure.**
- **No subsidiary drains** are identified: no published source maps any
  Gomti drain as joining another drain rather than the river (or its
  named tributary). The one judgement call is NER U/S + NER D/S
  (Lucknow): they may be upstream/downstream segments of one system
  rather than two drains, but JJM and OA 593 both list them as separate
  drains with separate flows (residuals 1.60 + 1.29 MLD), so both are
  rowed; the possible double-count is at most ~0.7 TPD.

## Estimation method (in full)

Load = flow (MLD) × BOD (mg/l) ÷ 1000 (TPD), rounded to 2 decimals
(half-up), computed in `work/drains/build_drains_gomti.py`, never
hand-typed. Estimated loads use the Ganga v1.1 method: published flow ×
250 mg/l raw-sewage BOD. The 250 mg/l figure is a standard raw-sewage
value, not a measurement for that drain; `bod_mg_l` is 250 on estimated
rows for that reason.

**Partially tapped drains — residual method (new vs Hindon).** Hindon
treated partially tapped OA 593 rows as unmeasured because the
intercepted share was unpublished. For Lucknow the JJM portal DOES
publish the split (tapped to existing STP / tapped to proposed STP /
total discharge), so the residual reaching the river is quantified:
residual = total − tapped-to-existing-STP. Shares assigned to a
**proposed** STP are counted as still reaching the river, because a
proposed STP diverts nothing today. This is the single biggest judgement
call in the dataset: for GH Canal the residual is 130.97 MLD (total
209.72 − 78.75 existing); if the 120.80 MLD "proposed" share were
counted as diverted, the residual would be 10.17 MLD and the GH Canal
load would fall from 32.74 to 2.54 TPD. For Sarkata the residual is
54.18 MLD (total 55.34 − 1.16 existing; 13.62 proposed); counting the
proposed share as diverted would give 40.56 MLD / 10.14 TPD instead of
13.55 TPD. Together the proposed-share judgement is worth 134.42 MLD /
33.60 TPD of estimated load. Both alternates are recorded here and in
the two rows' `flow_raw`.

**Treated-effluent shares carry no 250 mg/l load.** Jamuriya / Chini
Mill Nala (0.5 MLD sewage + 1.1 MLD treated sugar-mill effluent) and
Garra Nala (3.0 MLD sewage + 0.75 MLD industrial effluent), Loni Drain
(2.0 + 0.8) and Behta Drain (0.5 + 2.41) are loaded on the sewage share
only; the industrial share is recorded in `flow_raw` with no load, since
no BOD is published for it and it is (per the sources) treated effluent.
Kadu Nala (5.00 MLD, JJM: "Industrial Drain which meets Gomti River
after treatment") gets no load at all for the same reason.

## Reconciliation

- **Lucknow (45 rows) reconciles exactly with the JJM riverwise summary
  (24 Nov 2026)**: tapped 10 drains / 52.26 MLD; untapped 15 / 104.29;
  partially tapped 15 / 473.90 total discharge; not to be tapped 5 /
  0.00. The build script asserts all three sums.
- **Jaunpur**: OA 593 tapped total 24.72 MLD vs JJM total 23.44 MLD.
  The 1.28 MLD gap is Balua Ghat (1.26 vs 0.25) plus JJM rounding
  (Turtipur 5.00 vs 5.2, Ahyapur 6.00 vs 6.29). OA 593 (2025 status) is
  used as primary.
- **Sultanpur town**: OA 593 total 14.75 MLD vs JJM 14.57 MLD (gap
  0.18 MLD, driven by Karaudiya Nala 2: 1.4 vs 0.94).
- **JJM Gomti total is 71 drains / 791.46 MLD** (Lucknow 45, Jaunpur 14,
  Sultanpur 6, Barabanki 1, Amethi 1, Pilibhit 4). This dataset has 98
  rows: the 71, minus the 4 unnamed Pilibhit placeholders (see
  exclusions), plus 2 Bajrang Ghat drains (NGT), plus 24 OA 593 /
  appendix-only rows (Kerakat 8, Koeripur 4, Kadipur 1, Kunda 1,
  Maa Kamakhya 1, Mishrikh 3, Sidhauli 3, Subeha 3), plus 5 more
  appendix-only rows (Amahat, Jamuriya/Chini Mill, Garra, Loni, Behta).
- **UPPCB plan (2019) context**: 68 drains, 865 MLD total discharge
  (835 sewage + 30 industrial), 443 MLD treated, ~422 MLD untreated.
  Not a reconciliation target — 2019 vintage, includes the Sarayan
  tributary (24.03 MLD) and much larger Lucknow flows (e.g. Kukrail
  252.96 MLD then vs 86.72 MLD in JJM Jun 2026).
- **Press cross-check that does NOT reconcile**: a Namami Gange
  announcement (Aug 2026, via Free Press Journal) says Lucknow's 28
  untapped + partially tapped drains account for ~260 MLD. This
  dataset's Lucknow untapped (104.29) + partial residuals (273.88) =
  378.17 MLD. The gap is not explained by the sources (the article may
  use an older vintage or count only part of the GH Canal flow); the
  JJM June 2026 tables are used instead, and their sums reconcile
  exactly with the JJM summary.

## Per-drain source trace

### Lucknow (45)

| Drain | Flow (MLD) | BOD (mg/l) | Status | Source |
|---|---|---|---|---|
| Gaughat & Mohinipurwa | 6.16, tapped | — | unmeasured | JJM Jun 2026 (OA 593: 6.15) |
| China Bazar Nala | 0.13, tapped | — | unmeasured | JJM (OA 593: 0.12) |
| Daliganj-1 Nala | 6.10, tapped | — | unmeasured | JJM (OA 593: 5.98) |
| Daliganj-2 Nala | 1.44, tapped | — | unmeasured | JJM (OA 593: 1.41) |
| Jiamau Nala | 2.42, tapped | — | unmeasured | JJM (OA 593: 2.37) |
| Jopling Road Nala | 0.41, tapped | — | unmeasured | JJM (OA 593: 0.4, 'Japling Road') |
| Mohan Meakins Nala | 6.58, tapped | — | unmeasured | JJM (OA 593: 6.45) |
| Pata Nala | 26.67, tapped | — | unmeasured | JJM (OA 593: 26.62 partially tapped) |
| Ruppur Khadra Nala | 1.73, tapped | — | unmeasured | JJM (OA 593: 1.7) |
| Trans Gomti Nala | 0.62, tapped | — | unmeasured | JJM (OA 593: 0.61) |
| Ali Nagar | 3.20 | 250 | estimated | JJM (OA 593: 0.30 — see caveats) |
| Barikala Drain | 1.97 | 250 | estimated | JJM (OA 593: 1.89) |
| Deva Mau / Bagha Mau | 0.27 | 250 | estimated | JJM (OA 593: 0.26) |
| Ekana Drain | 1.82 | 250 | estimated | JJM (OA 593: 1.42) |
| Faizullahganj Downstream | 0.84 | 250 | estimated | JJM (OA 593: 0.79) |
| Faizullahganj Upstream | 9.79 | 250 | estimated | JJM (OA 593: 9.23) |
| Gomti Nagar Drain | 24.21 | 250 | estimated | JJM (OA 593: 22.82) |
| Gomti Nagar Extension Drain | 2.26 | 250 | estimated | JJM (OA 593: 2.13) |
| Khiro Devariya | 0.20 | 250 | estimated | JJM (not in OA 593) |
| Maheshganj | 8.99 | 250 | estimated | JJM (OA 593: 8.47 partially tapped) |
| Mastemau Drain | 1.51 | 250 | estimated | JJM (OA 593: 1.72) |
| Nilmatha Drain | 40.49 | 250 | estimated | JJM (OA 593: 49.6) |
| Pipraghat Drain | 0.44 | 250 | estimated | JJM (OA 593: 0.43) |
| Sahara City Drain | 8.30 | 250 | estimated | JJM (OA 593: 7.82) |
| Ghaila Drain | 0.00 | — | unmeasured | JJM (UPPCB 2019: 9 MLD) |
| Arts College Nala | 1.15 residual (1.35 total) | 250 | estimated | JJM partial table |
| Baba ka Purwa Nala | 0.26 residual (0.36) | 250 | estimated | JJM partial table |
| GH Canal Nala | 130.97 residual (209.72) | 250 | estimated | JJM partial table |
| Ghasiyari Mandi Nala | 5.70 residual (16.43) | 250 | estimated | JJM partial table |
| Hanuman Setu Nala | 3.93 residual (4.18) | 250 | estimated | JJM partial table |
| Kedarnath Nala | 1.09 residual (1.91) | 250 | estimated | JJM partial table |
| Kukrail Nala | 18.77 residual (86.72) | 250 | estimated | JJM partial table |
| Lamartinier Nala | 1.10 residual (2.04) | 250 | estimated | JJM partial table |
| Laplace Nala | 8.00 residual (9.34) | 250 | estimated | JJM partial table |
| Nagaria Drain | 14.94 residual (33.51) | 250 | estimated | JJM partial table |
| NER D/S Nala | 1.29 residual (2.62) | 250 | estimated | JJM partial table |
| NER U/S Nala | 1.60 residual (1.67) | 250 | estimated | JJM partial table |
| Nishatganj Nala | 0.55 residual (1.02) | 250 | estimated | JJM partial table |
| Sarkata Nala | 54.18 residual (55.34) | 250 | estimated | JJM partial table |
| Wazirganj Nala | 30.35 residual (47.69) | 250 | estimated | JJM partial table |
| 60 Feeta Road Nala | 0.00, dry | — | unmeasured | JJM |
| Chaurhiya Drain | 0.00, dry | — | unmeasured | JJM |
| Jehta Nala | 0.00, dry | — | unmeasured | JJM |
| Police Headquarter Drain | 0.00, dry | — | unmeasured | JJM |
| Sekhna Ghat Nala | 0.00, dry | — | unmeasured | JJM |

### Jaunpur (14 tapped + 2 measured) and Kerakat (8)

| Drain | Flow (MLD) | BOD (mg/l) | Status | Source |
|---|---|---|---|---|
| Mufti Mohalla Drain, Jaunpur | 0.8, tapped | — | unmeasured | OA 593 row 174 |
| Maluantola Drain, Jaunpur | 0.4, tapped | — | unmeasured | OA 593 row 175 |
| Turtipur Drain, Jaunpur | 5.2, tapped | — | unmeasured | OA 593 row 176 (JJM 5.00) |
| Hanuman Ghat Drain, Jaunpur | 1.86, tapped | 61.0 (sump sample) | unmeasured | OA 593 row 177; BOD/COD NGT OA 1044/2024 |
| Quila Mohalla Drain, Jaunpur | 0.25, tapped | — | unmeasured | OA 593 row 178 |
| Balua Ghat Drain, Jaunpur | 1.26, tapped | — | unmeasured | OA 593 row 179 (JJM 0.25) |
| Rasmandal Drain, Jaunpur | 1.41, tapped | — | unmeasured | OA 593 row 180 |
| Achla Devi Ghat Drain, Jaunpur | 0.45, tapped | — | unmeasured | OA 593 row 181 (JJM: partial) |
| Katghar Drain, Jaunpur | 1.97, tapped | — | unmeasured | OA 593 row 182 |
| Jogiapur Drain, Jaunpur | 0.69, tapped | — | unmeasured | OA 593 row 183 |
| Miyapur Drain, Jaunpur | 1.21, tapped | — | unmeasured | OA 593 row 184 |
| Haraipur Drain, Jaunpur | 1.86, tapped | — | unmeasured | OA 593 row 185 |
| Sekhupur Drain, Jaunpur | 1.07, tapped | — | unmeasured | OA 593 row 186 |
| Ahyapur Drain, Jaunpur | 6.29, tapped | — | unmeasured | OA 593 row 187 |
| Bajrang Ghat Drain 1, Jaunpur | 0.096 | 68.0 | measured | NGT OA 1044/2024 (4 m³/hr) |
| Bajrang Ghat Drain 2, Jaunpur | 0.1584 | 35.3 | measured | NGT OA 1044/2024 (6.6 m³/hr) |
| Rameshwar Ghat Nala, Kerakat | 0.45 | 250 | estimated | OA 593 row 1016 (UPPCB 2019: 0.18) |
| Nalapar Nala, Kerakat | 0.48 | 250 | estimated | OA 593 row 1017 |
| Sipah Nala, Kerakat | 0.41 | 250 | estimated | OA 593 row 1018 (UPPCB 2019: 0.18) |
| Nau Ghat Drain, Kerakat | 0.17 | 250 | estimated | UPPCB plan 2019 |
| Ravidash Ghat Drain, Kerakat | 0.19 | 250 | estimated | UPPCB plan 2019 |
| Narhan Khan Churaha Drain, Kerakat | 0.17 | 250 | estimated | UPPCB plan 2019 |
| Chandwak Ghat Drain, Kerakat | 0.19 | 250 | estimated | UPPCB plan 2019 |
| Balua Ghat Drain, Kerakat | 0.18 | 250 | estimated | UPPCB plan 2019 |

### Sultanpur (8), Koeripur (4), Kadipur (1)

| Drain | Flow (MLD) | BOD (mg/l) | Status | Source |
|---|---|---|---|---|
| Ghabadiya Drain, Sultanpur | 4.2, tapped | — | unmeasured | OA 593 row 200 (JJM 4.25) |
| Badaiyaveer Drain, Sultanpur | 1.5, tapped | — | unmeasured | OA 593 row 201 (JJM 1.69) |
| Hatiya Nala, Sultanpur | 4.5, tapped | — | unmeasured | OA 593 row 202 (JJM 4.52) |
| Ganda Nala, Sultanpur | 2.5, tapped | — | unmeasured | OA 593 row 203 (JJM 2.54) |
| Karaudiya Nala 2, Sultanpur | 1.4, tapped | — | unmeasured | OA 593 row 204 (JJM 0.94) |
| Karaudiya Nala 1, Sultanpur | 0.65 | 250 | estimated | OA 593 row 1125 (JJM 0.63, not to be tapped) |
| Amahat Nala, Sultanpur | 1.0, tapped | — | unmeasured | UPPCB plan 2019 |
| Jamuriya / Chini Mill Nala, Sultanpur | 0.5 (sewage) | 250 | estimated | UPPCB plan 2019 |
| Police Chowki Nala, Koeripur | 0.25 | 250 | estimated | OA 593 row 1129 (via Peeli Nadi) |
| Kanchan Nagar Nala, Koeripur | 0.25 | 250 | estimated | OA 593 row 1130 (via Peeli Nadi) |
| Gandhi Nagar Nala No. 1, Koeripur | 0.25 | 250 | estimated | OA 593 row 1131 (via Peeli Nadi) |
| Gandhi Nagar Nala No. 2, Koeripur | 0.20 | 250 | estimated | OA 593 row 1132 (via Peeli Nadi) |
| Sultanpur Road Drain, Kadipur | 1.0 | 250 | estimated | OA 593 row 1133 |

### Other towns (16)

| Drain | Flow (MLD) | BOD (mg/l) | Status | Source |
|---|---|---|---|---|
| Ibrahimpur Nala, Kunda (Pratapgarh) | 0.6 | 250 | estimated | OA 593 row 924 |
| Gomti Rajghat Drain, Subeha (Barabanki) | 0.53 | 250 | estimated | OA 593 row 1117 |
| Pakka Drain, Subeha (Barabanki) | 0.53 | 250 | estimated | OA 593 row 1118 |
| Alapur Drain, Subeha (Barabanki) | 0.71 | 250 | estimated | OA 593 row 1119 |
| Jamuria Drain, Nawabganj (Barabanki) | 30.0 | 250 | estimated | OA 593 row 1116 (JJM 18.0; UPPCB 2019: 14) |
| Near Naz Inter College Drain, Maa Kamakhya (Ayodhya) | 3.24 | 250 | estimated | OA 593 row 1094 |
| Misrikh (Dadhich Mandir to Hardoi Road) Drain, Sitapur | no flow | — | unmeasured | OA 593 row 1342 |
| Naimisharanya (Bibipur Road to Gomti River) Drain, Sitapur | 2.06 | 250 | estimated | OA 593 row 1343 |
| Misrikh (Tehsil Chauraha to Sitakund Ward No. 4) Drain, Sitapur | no flow | — | unmeasured | OA 593 row 1344 |
| Tehsildar Awas … Tulsinagar Puliya … Drain, Sidhauli (Sitapur) | 2.58 | 250 | estimated | OA 593 row 1347 |
| Mahmudabad Chauraha se power house tak, Sidhauli (Sitapur) | no flow | — | unmeasured | OA 593 row 1348 |
| Biswan Chauraha se Janta Bhatta tak, Sidhauli (Sitapur) | no flow | — | unmeasured | OA 593 row 1349 |
| Garra Nala, Sitapur | 3.0 (sewage) | 250 | estimated | UPPCB plan 2019 |
| Kadu Nala, Jagdishpur (Amethi) | 5.00, treated industrial | — | unmeasured | JJM Aug 2024 |
| Loni Drain, Unnao | 2.0 (sewage) | 250 | estimated | UPPCB plan 2019 |
| Behta Drain, Sandila (Hardoi) | 0.5 (sewage) | 250 | estimated | UPPCB plan 2019 |

## Coordinates

- **Published sampling-point coordinates** are used wherever the UPPCB
  plan prints them (§6.1 / Appendix-1): all 14 Jaunpur drains, all 7
  Kerakat drains with appendix rows, 33 of 45 Lucknow drains, 7 of 8
  Sultanpur drains, Jamuria Drain, Kadu Nala, Loni Drain and Behta
  Drain. These are confluence sampling points, not surveyed outfalls,
  and are flagged in each row's `flow_raw` with the printed DMS value.
  Two printed duplicates are kept as printed (Daliganj-2 Nala and
  Mahesh Ganj Nala share 26°52'7.3"N 80°55'36.0"E; Hathiya Nala and
  Amahat Nala share 26°16'02.7"N 82°05'29.9"E) — they are source
  artefacts, not corrections.
- **Bajrang Ghat drains** use the decimal sampling-point coordinates
  published in the NGT OA 1044/2024 joint inspection report, Table 1
  (25.750580, 82.682451 and 25.750280, 82.682619).
- **Town centroids via Nominatim** (cached in
  `work/drains/geocode_towns_results.json`, queries in
  `work/drains/geocode_towns_queries.json`) for the remaining rows:
  Lucknow (12 rows: Ali Nagar, Deva Mau/Bagha Mau, Ekana, Khiro
  Devariya, Mastemau, Nilmatha, Pipraghat and the 5 dry drains),
  Mishrikh (3), Sidhauli (3), Subeha (3), Kunda (1), Kadipur (1),
  Nalapar Nala (Kerakat centroid), Karaudiya Nala 2 (Sultanpur centroid),
  Garra Nala (Sitapur centroid — the plan's printed longitude
  80°37'144.0"E is invalid). Two fallbacks: Maa Kamakhya has no
  Nominatim entry, so the Ayodhya centroid is used; Koeripur has no
  entry, so the Sultanpur (district-town) centroid is used. Each such
  row's `flow_raw` says so.
- `coords_corrected` is False on every row (Hindon convention); no
  coordinate was corrected from an earlier published value.

## Overlaps and exclusions (read before reusing)

- **Saidpur / Ghazipur drains — EXCLUDED, flagged overlap.** The Gomti
  meets the Ganga at Kaithi/Saidpur (Ghazipur). Drains in Saidpur and
  Ghazipur towns discharge to the GANGA directly and are already in
  `data/ganga/drains.csv` (e.g. Kot Ghat, Pakka Ghat, Sangat Ghat,
  Mahaveer Ghat, Jauhargaj, Kuluhaghat drains at Saidpur; Bada Mahadev,
  DM Banglo, Dadri Ghat, Collector Ghat, Anzahi Ghat and others at
  Ghazipur). None is duplicated here. No OA 593 row assigns a
  Saidpur/Ghazipur drain to the Gomti.
- **Sai River drains — excluded.** The Sai is a Gomti tributary, but the
  task's filter is discharge point = Gomti, and the Sai has its own
  drain set (OA 593: 21 "Sai River" rows — Lucknow Kila Mohammadi
  56.44 MLD, Pratapgarh Bela 4 drains, Raebareli 4 drains, Unnao Mohan /
  Auras, Kunda Bithalpur / Pachras, Amethi Jais / Gauriganj). They are
  NOT in this dataset; a future Sai-tributary pass could add them as
  group "Sai River".
- **Sarayan River drains — excluded.** The Sarayan is a Gomti tributary
  joining at Kantain, Sitapur; OA 593 assigns Sitapur-city and Hargaon
  drains to the Sarayan (rows 1350–1352 and others), and the UPPCB plan
  states explicitly that the Sarayan "is not a drain, it carries natural
  water". Sitapur city itself has no direct-to-Gomti ULB drain in OA 593;
  the 6 Sitapur rows kept here (Mishrikh-Naimisharanya, Sidhauli) are
  the ones OA 593 assigns directly to the Gomti.
- **Deva River drains (Pilibhit) — excluded, unresolved.** OA 593
  assigns all 10 named Pilibhit ULB drains to the Deva River (e.g.
  Khakra Police Chauki 4.35 MLD, PWD Guest House 3.25 MLD). The JJM
  riverwise summary attributes 4 drains / 100 MLD to the Gomti in
  Pilibhit, but the JJM district table names them only "Drain-1" …
  "Drain-4" with round flows (20 / 30 / 40 / 10 MLD, Sep 2024) — unnamed
  placeholders that cannot be rowed as drains. Whether the Deva joins
  the Gomti (which would make its drains tributary-group rows) and what
  JJM's Drain-1…4 are is unresolved; do not add Pilibhit rows without a
  published Deva→Gomti confluence citation and named drains.
- **Minor Sharda Canal (Sitapur) — excluded.** The UPPCB plan lists it
  in Appendix-1, but it is an irrigation canal, not a drain.
- **Reth River and Sarayan River as rows — excluded.** They are rivers,
  not drains; the Reth is represented by the Jamuria Drain row (group
  "Reth River") and the Sarayan by no row (see above).
- **Kila Mohammadi Drain (Lucknow, 56.44 MLD, OA 593 row 766) —
  excluded**: discharge point is the Sai River, not the Gomti.
- **Sai / Sarayan / Deva / Ganga overlaps are the only ones found.**
  No Gomti row in this dataset also appears in the Ganga file.

## Caveats and conflicts between sources

- **GH Canal / Sarkata "proposed STP" shares** — see Estimation method.
  The 33.60 TPD at stake is the largest uncertainty in the dataset.
- **Ali Nagar flow: 3.20 vs 0.30 MLD (10x).** JJM Jun 2026 says 3.20
  MLD untapped; OA 593 row 771 says 0.30 MLD. JJM (newer) is used; the
  OA 593 figure is the alternate. If OA 593 were right, the Ali Nagar
  load would fall from 0.80 to 0.08 TPD.
- **Nilmatha flow: 40.49 vs 49.6 MLD.** JJM Jun 2026 vs OA 593 row 768.
  JJM is used; OA 593 is the alternate (load 10.12 vs 12.40 TPD).
- **Jamuria Drain flow: 30 vs 18 vs 14 MLD.** OA 593 row 1116 (Reth
  River) 30 MLD; JJM Aug 2025 (Gomti) 18.00 MLD; UPPCB plan 2019 14 MLD.
  OA 593 is used (task source order); the other two are alternates (loads
  7.50 vs 4.50 vs 3.50 TPD). JJM and OA 593 also disagree on the
  discharge point (Gomti vs Reth River); the row is grouped "Reth River"
  per OA 593.
- **Balua Ghat Drain (Jaunpur) flow: 1.26 vs 0.25 MLD.** OA 593 row 179
  vs JJM Jul 2024. OA 593 is used (tapped either way; no load either way).
- **Karaudiya Nala 2 flow: 1.4 vs 0.94 MLD.** OA 593 row 204 vs JJM May
  2024. OA 593 is used (tapped either way; no load either way).
- **Status conflicts, Lucknow (OA 593 vs JJM Jun 2026).** JJM is newer
  and is used throughout: Pata Nala (OA 593 partially tapped → JJM
  fully tapped); Maheshganj (OA 593 partially tapped → JJM untapped,
  so it carries an estimated load); Lamartinier, NER U/S, Nishatganj
  (OA 593 tapped → JJM partially tapped, so they carry residual loads);
  Baba ka Purwa (OA 593 tapped → JJM partially tapped, residual 0.26
  MLD). Ghasiyari Mandi is the reverse (OA 593 tapped → JJM partially
  tapped, residual 5.70 MLD). If OA 593's statuses were right, the
  estimated total would fall by ~4.6 TPD (Maheshganj 2.25 + Ghasiyari
  1.43 + Lamartinier 0.28 + NER U/S 0.40 + Nishatganj 0.14 + Baba ka
  Purwa 0.07, less Pata Nala which JJM already counts as zero).
- **Achla Devi Ghat Drain (Jaunpur) status.** OA 593 row 181 says
  tapped; JJM Aug 2024 says partially tapped "due to topographical
  constraint". OA 593 (2025) is used; no load either way (no tapped
  split is published for Jaunpur).
- **Kadu Nala flow: 5.00 vs 19.05 MLD.** JJM Aug 2024 (5.00 MLD,
  treated industrial effluent) vs UPPCB plan 2019 (14.05 industrial +
  5 sewage = 19.05). JJM is used; no load is estimated on either figure.
- **Ghaila Drain flow: 0.00 vs 9 MLD.** JJM Jun 2026 says 0.00 MLD
  (modular STP proposed); UPPCB plan 2019 lists 9 MLD untreated. JJM
  is used; the row is unmeasured. If the 2019 figure still held, it
  would add 2.25 TPD.
- **Kerakat ghat drains (appendix vs OA 593).** The UPPCB plan (2019)
  lists 7 Kerakat ghat drains at ~0.17–0.19 MLD each; OA 593 (2025)
  lists 3 Kerakat nalas (Rameshwar Ghat 0.45, Nalapar 0.48, Sipah 0.41).
  Rameshwar and Sipah appear in both (0.18 vs 0.45 / 0.41) — the OA 593
  rows are kept and the appendix figures are alternates; the other 5
  ghat drains (Nau, Ravidash, Narhan Khan Churaha, Chandwak, Balua)
  are rowed from the appendix alone, since no newer source lists them.
  It is possible OA 593 consolidated or renamed them; a field check in
  Kerakat would settle it.
- **Kukrail flow across vintages: 252.96 (2019) → 85.02 (OA 593, 2025)
  → 86.72 total / 18.77 residual (JJM, Jun 2026).** The fall is the
  tapping programme (67.95 MLD now diverted to Bharwara STP), not a
  measurement dispute; the JJM residual is used.
- **Sitapur row 1347 flow placement.** In the extracted OA 593 text the
  2.58 MLD figure for Sidhauli row 1347 is printed on the line following
  the row's name block (the table's wrapped layout puts the flow column
  on the next line for rows 1342–1349). The assignment (2.58 → row 1347,
  no flow → rows 1342, 1344, 1348, 1349; 2.06 → row 1343) follows the
  same line-order pattern as the legible rows elsewhere in the table,
  but a check against the OA 593 PDF page image would confirm it.
- **No measured BOD exists for any Lucknow (or other) drain.** The
  UPPCB plan monitors 47 drains but publishes sampling points, not
  results; no CPCB drain-monitoring report for the Gomti (of the kind
  that exists for the Hindon) was found. The only measured drain BOD in
  the basin is the two Bajrang Ghat drains (NGT OA 1044/2024). River
  water quality (e.g. Gomti at Lucknow D/S BOD 12–14.4 mg/l, DO 1.8
  mg/l, UPPCB Nov data) is river data, not drain data, and is not used
  here.
- **Hanuman Ghat Drain BOD 61.0 mg/l** is a sump sample from a tapped
  drain (NGT OA 1044/2024, Table 2); it is recorded on the row but no
  load is assigned, because the drain is tapped.
- **"Flow 0 m³/hr" does not occur here**; the five dry Lucknow drains
  are JJM "Not to be Tappd" rows with 0.00 MLD and an explicit "found
  dry" remark.
- **UPPCB plan Appendix-1 "Total" column is inconsistent**: for most
  rows it equals treated + untreated sewage + industrial effluent (e.g.
  Kukrail 252.96, Sarayan 24.03), but for Loni (2.0), Behta (0.5) and
  Reth (2.0) it equals the sewage total only. Only the sewage/industrial
  split columns are used here, never the printed total.
- **Barabanki district population in the plan's Appendix-2** (3,260,699)
  is the district population, not the town's; no population figures are
  used in this dataset (`population_2011` is blank on every row, as in
  Hindon).

## Files

- `drains.csv` (98 rows) and `drains.geojson` (98 features; properties
  mirror the CSV, string booleans "True"/"False"/"", numbers as numbers)
- `drains_NOTES.md` (this file)
- `raw/up_oa593_1385drains_2026.txt` — OA 593 1,385-drain table extract
  (the 55 MB PDF is in `../hindon/raw/`; only the text is duplicated here)
- `raw/jjm_lucknow_all.html`, `raw/jjm_lucknow_partial.html`,
  `raw/jjm_jaunpur_all.html`, `raw/jjm_sultanpur_all.html`,
  `raw/jjm_barabanki_untapped.html`, `raw/jjm_amethi_all.html`,
  `raw/jjm_riverwise_summary.html` — JJM portal pages as fetched
  27 Nov 2026
- `raw/uppcb_gomti_action_plan_scribd.html` — UPPCB Gomti Action Plan
  as served by Scribd (no standalone PDF found)
- `raw/ngt_oa1044_2024_affidavit.pdf` (+ `.txt`) — NGT OA 1044/2024
  joint inspection report (placed in the shared `raw/` by a sibling
  worker; read here, not modified)
- `work/drains/build_drains_gomti.py` — reproducible build script
  (also copied to `work/build_drains_gomti.py`); run it from
  `data/gomti/work/drains/` to regenerate `drains.csv` + `drains.geojson`
- `work/drains/geocode_towns.py`,
  `work/drains/geocode_towns_queries.json`,
  `work/drains/geocode_towns_results.json` — Nominatim town centroids
- `work/oa593_gomti_rows.txt` — OA 593 serials used

## Biggest gaps (for the coordinator)

1. **No drain-wise BOD anywhere except Bajrang Ghat.** All 107.36 TPD
   of estimated load rests on the 250 mg/l assumption; a CPCB/UPPCB
   drain-monitoring round for Lucknow's big untapped/partial drains
   (GH Canal, Sarkata, Nilmatha, Wazirganj, Gomti Nagar, Kukrail
   residual) would replace the largest estimates with measurements.
2. **The proposed-STP judgement (33.60 TPD).** Whether GH Canal's
   120.80 MLD and Sarkata's 13.62 MLD "tapped to proposed STP" shares
   are actually diverted yet needs a status check on the proposed
   Bharwara/Daulatganj works.
3. **Pilibhit.** 4 unnamed JJM placeholder drains (100 MLD) vs 10 named
   OA 593 Deva River drains — needs a Deva→Gomti confluence citation
   and named drains before any Pilibhit row can be added.
4. **Sai River tributary drains** (notably Lucknow Kila Mohammadi,
   56.44 MLD) are a separate pass, not included here.
5. **Kerakat ghat drains** may duplicate OA 593 nalas under different
   names; needs a field check.
6. **Sitapur row 1347 flow placement** should be confirmed against the
   OA 593 PDF page image (see caveats).

## Name disambiguation (assembly, 27 Nov 2026)

Two genuinely different drains share the published name "Balua Ghat Drain",
so the `name` field carries a town suffix to keep rows unique (the app keys
drains by name):

- **Balua Ghat Drain (Jaunpur)** — 1.26 MLD, tapped, unmeasured; OA 593 row 179
  (JJM portal Jul 2024 lists 0.25 MLD — disagreement recorded above).
- **Balua Ghat Drain (Kerakat)** — 0.18 MLD, untapped, estimated (0.05 TPD);
  UPPCB Gomti Action Plan 2019, Appendix-1 row 68.

No figure changed; only the two `name` values were disambiguated, in
`work/drains/build_drains_gomti.py` (lines 291 and 343) and re-built from the
script. `work/verify_gomti.py` now passes with no duplicate names.

## Cross-river same-name drains (assembly, 27 Nov 2026)

"Hanuman Ghat Drain" is a common ghat name and appears in three different
towns as three different physical drains — **not** a double-count:

- **Gomti: Hanuman Ghat Drain, Jaunpur** (25.7492, 82.6856) — 1.86 MLD,
  tapped, unmeasured; OA 593 row 177.
- **Ganga: Hanuman Ghat Drain, Mirzapur** (25.1750, 82.5974) — 0.0 MLD,
  measured.
- **Ganga: Hanuman Ghat Drain, Ramnagar** (25.2680, 83.0259) — unmeasured,
  tapped.

The Ganga file already contains the same name twice (Mirzapur + Ramnagar),
so same-name drains in different towns are a pre-existing pattern in the
live app; each river's data loads separately. No rename was applied — unlike
the two Balua Ghat drains, which were in the SAME file and had to be
disambiguated.
