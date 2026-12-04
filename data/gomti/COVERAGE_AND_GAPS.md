# Gomti dataset — coverage and gaps summary

Built 27 November 2026 for the India River Pollution Map
(https://india-river-pollution-map.vercel.app). Schemas match the Ganga,
Yamuna, Sabarmati, Cauvery, Godavari and Hindon datasets exactly (string
booleans "True"/"False"/"" in GeoJSON, town centroids for STP locations,
measured vs estimated loads kept separate, every row carries `source` +
`as_of`).

## Files (17 data files + 9 NOTES files + COVERAGE_AND_GAPS.md + work/)

| File | Rows |
|---|---|
| drains.csv / drains.geojson | 98 |
| stps.csv / stps.geojson | 21 |
| water_quality.csv / water_quality.geojson | 29 |
| people.csv / people.geojson | 36 |
| stp_budgets.csv | 21 |
| industries.csv / industries.geojson | 7 |
| drain_courses.csv / drain_courses.geojson | 0 |
| gomti_river.geojson | 1 line, 902.3 km |
| gomti_corridor_buffer.geojson | 1 polygon, 11,345 km² |
| population.json | corridor + 36 towns |
| analysis.json | totals |

## Headline totals

- **River**: 902.3 km (OSM relation 325822; published 940 km — the 37.7 km
  gap is unresolved, see gap 1; Wikipedia infobox says 960 km and the
  UPPCB action plan says ~821 km, both unexplained), Gomat Taal,
  Pilibhit district, to the Ganga at Kaithi, Ghazipur district. 10 km
  corridor buffer 11,345 km².
- **Drains (98)**: 2 measured, 55 estimated, 41 unmeasured. Direct
  measured (both drains reach the river): **0.25 MLD / 0.02 TPD** — the
  only two Gomti drains anywhere with a published BOD reading (Bajrang
  Ghat Drain 1 and Drain 2, Jaunpur, NGT OA 1044/2024 joint inspection,
  Sep 2024). Estimated (55): **429.26 MLD / 107.36 TPD** (published flow
  × 250 mg/l raw-sewage BOD). Unmeasured (41): no load; the 97.08 MLD on
  those rows is tapped flow only (30 Tapped rows) and does not reach the
  river. All measured and estimated totals are kept separate and are
  never summed into a single "total pollution" figure. Tapped: 30 fully,
  15 partially, 53 untapped. Groups: main stem 90, Peeli Nadi 4, Reth
  River 1, Garra Nala 1, Loni River 1, Behta River 1. Biggest: GH Canal
  Nala, Lucknow, 130.97 MLD → 32.74 TPD (estimated), then Sarkata Nala
  54.18 → 13.55 and Nilmatha Drain 40.49 → 10.12 (both Lucknow,
  estimated).
- **STPs (21)**: capacity **1,233.00 MLD** (Lucknow 1,185.0 across 16
  plants, Jaunpur 30.0, Sultanpur 17.0, Madho Tanda 1.0); 12 operational
  (671.50 MLD), 3 under construction (153.50 MLD), 6 proposed (408.00
  MLD). Utilised **620.62 MLD (92.4% of the 671.50 MLD operational
  capacity; all 12 operational plants have a utilisation figure)**.
  **0 meet NGT, 12 fail NGT, 9 not assessed; 12 meet MoEFCC, 0 fail, 9
  not assessed.** 0 shown meeting NGT is the JJM Nov 2026 effluent
  actuals graded per-parameter — the JJM portal's own "Compliant" flag
  reflects MoEFCC-style limits, not an NGT verdict. No STP at all exists
  in Sitapur, Hardoi, Barabanki, Lakhimpur Kheri, Shahjahanpur city,
  Jagdishpur or Kerakat — their sewage is untreated.
- **Water quality (29 stations)**: snapshots, not a series (see gap 9).
  Worst station: **Bharwara, Lucknow (GOM-15) — lowest DO in the
  dataset, 1.2 mg/l (Dec 2023); BOD 13.0 mg/l (Dec 2024); faecal
  coliform 94,000–130,000 MPN/100 ml** (~38–52× the bathing limit).
  Highest single BOD: **Sitapur–Hardoi Bypass (GOM-10), 26.0 mg/l**
  (pre-monsoon 2022). Worst stretch: **Lucknow city, Kudiyaghat →
  Pipraghat/Bharwara (GOM-12–17)** — every reading since 2021 is
  Category E / Below E. The river recovers downstream (Jaunpur DO
  ~7.5–7.9, BOD ~3). CPCB Priority III, Sitapur–Varanasi stretch (BOD
  3.1–18.0 mg/l, Sept 2018).
- **Towns (36)**: Census 2011 population for all 36 (sum **3,704,748** —
  35 distinct towns + Lucknow as two Census rows, M Corp. 2,817,105 and
  Cantonment Board 63,003); all 36 have a verified current MLA (30 Tier 1
  MyNeta/ADR, 6 Tier 2 ECI-compiled; 5 medium-confidence AC mappings
  flagged in people_NOTES.md).
- **Corridor population (GHSL 2020): 14,747,956** in the 10 km buffer
  (14,843 cells). WorldPop cross-check pending (see gap 13).
- **Budgets: 8 of 21 plants have any disclosed cost** — sanctioned
  **₹1,132.86 crore** combined (each project counted once), financial
  progress ₹162.38 crore (3 ongoing Lucknow projects only). The other 13
  plants have no sanctioned cost, funds released/utilised, contractor,
  award date or overrun published. Funds released is blank for all 21.
- **Industries**: 7 district aggregate rows (**30 units, 29.847 MLD**
  consented effluent discharge, UPPCB Gomti Action Plan, NGT OA
  673/2018, Appendix-3A, 2019 vintage). ~3.35 MLD of the total is
  actually domestic sewage (HAL Korwa 2.750 + BHEL 0.600 MLD);
  industrial-only ≈ 26.5 MLD. **Drain courses: 0** — none drawable
  (see gap 12).

## Sources (all public, all cited per row)

- UP government OA 593 1,385-drain table (2026) + JJM UP portal drains
  tables (Lucknow riverwise summary, Jul–Nov 2026) — drain flows and
  tapped splits.
- NGT OA 1044/2024 joint inspection (19 Sep 2024) — the only two
  measured drain BOD readings in the basin.
- CPCB National Inventory of Sewage Treatment Plants, Mar 2021 — STP
  capacities and technologies.
- JJM UP portal, Existing STP Details (Nov 2026) — STP utilisation and
  effluent actuals.
- NGT OA 403/2024 (Jalkal reply) — Lucknow STP status and costs.
- UPPCB, "Action Plan for Restoration of Polluted Stretch of River
  Gomti, Sitapur to Kaithi" (NGT OA 673/2018) — industry aggregates
  (Appendix-3/3A) and the 2019-vintage basin picture.
- UPPCB monthly advisories (Oct 2021, Nov 2022, Dec 2023, Dec 2024) +
  UPPCB "Water Quality of River Gomti in UP, Year 2025" — WQ stations.
- CPCB polluted river stretches reports — Priority III, Sitapur–Varanasi.
- Census of India 2011 — town populations, district urban/rural and
  livelihood shares.
- MyNeta (ADR) UP 2022 winners list + ECI-compiled results — MLAs.
- GHSL GHS-POP R2023A, epoch 2020 — corridor population.
- OpenStreetMap relation 325822 — river centreline and buffer.

## Gomti / Ganga overlaps — none found

- Verified: zero plants in the Ganga file
  (`data/ganga/stp_accountability.csv`) in Lucknow, Jaunpur, Sultanpur,
  Saidpur, Ghazipur, Barabanki, Sitapur, Hardoi, Lakhimpur Kheri,
  Pilibhit or Shahjahanpur, and zero "Gomti" mentions in the Ganga
  drains file.
- Saidpur/Ghazipur town drains discharge to the Ganga directly and are
  already Ganga rows — they were NOT claimed as Gomti drains.
- Same-name drains across rivers are NOT double-counts: "Hanuman Ghat
  Drain" exists as three different drains (Gomti Jaunpur 1.86 MLD;
  Ganga Mirzapur 0.0 MLD; Ganga Ramnagar unmeasured). The Ganga file
  already holds the name twice. See drains_NOTES.md.
- Gomti STP ids are STP-GOM-001…021 (new prefix). Hindon and Yamuna
  collide on STP-UP-001…040 for different plants; the Gomti ids do not
  collide with either. The wiring stage should still namespace STP ids
  by river, as flagged for Hindon.

## Assembly fix (27 Nov 2026)

- **Duplicate drain name fixed**: two different drains were both published
  as "Balua Ghat Drain" (Jaunpur 1.26 MLD tapped; Kerakat 0.18 MLD
  estimated). Both `name` values now carry a town suffix
  ("Balua Ghat Drain (Jaunpur)" / "(Kerakat)") so drain names are unique.
  No figure changed. `work/verify_gomti.py` passes 66/66 after the fix.

## Gaps

1. **River length unresolved** — OSM 902.3 km vs published 940 km
   (Wikipedia text), 960 km (Wikipedia infobox), ~821 km (UPPCB action
   plan). No source reconciles them.
2. **Almost no measured drain data** — only 2 of 98 drains have a
   published BOD reading (0.25 MLD / 0.02 TPD). The entire 107.36 TPD
   estimated load rests on the 250 mg/l raw-sewage assumption. A CPCB
   drain-monitoring round for the Gomti (like the Hindon source-mapping
   report) would change this picture completely.
3. **Partial-tap residual method** — partially tapped drains carry load
   on the untapped residual only; shares assigned to a *proposed* STP
   still count as reaching the river. The judgement is worth 134.42 MLD
   / 33.60 TPD of the estimated total; both alternates are recorded in
   drains_NOTES.md and in the rows' `flow_raw`.
4. **Pilibhit unresolved** — JJM attributes 100 MLD via 4 unnamed
   "Drain-1…4" placeholders; OA 593 assigns all named Pilibhit drains
   to the Deva River. No Pilibhit rows were added.
5. **Jamuria Drain (Barabanki) three-way flow disagreement** — 30 vs 18
   vs 14 MLD; OA 593's 30 MLD used, the others recorded in NOTES.
6. **Sai River drains excluded** — notably Lucknow Kila Mohammadi,
   56.44 MLD. The Sai is a Gomti tributary; its drains need a separate
   tributary pass.
7. **No STP in seven towns** — Sitapur, Hardoi, Barabanki, Lakhimpur
   Kheri, Shahjahanpur city, Jagdishpur, Kerakat have no plant at all
   (confirmed across CPCB 2021, JJM portal and the UPPCB action plan).
   Their sewage is untreated and unquantified in the drains file beyond
   the named drains.
8. **Budgets thin** — 13 of 21 undisclosed. Bharwara 345 MLD has three
   conflicting published cost figures (₹360 cr CSE, ₹400 cr design
   paper, ₹263.04 cr Phase-2 scheme sanction) — none recorded as the
   per-plant sanction. Jaunpur's components sum to ₹192.17 cr vs the
   published sanction ₹206.05 cr (₹13.88 cr gap, flagged not adjusted).
9. **NGT OA 298/2022 filings not retrieved** — the single most valuable
   follow-up source for both STPs and water quality. Compliance here
   rests on JJM Nov 2026 actuals + the NGT OA 403/2024 reply.
10. **Water quality is snapshots, not a series** — per-year columns mix
    2021 full-year averages, single winter months, a Sep 2023–Aug 2024
    mean, a single-day NGT inspection, single research samples and
    Jan–Jun-only 2025 averages. `bod_trend` is blank for all 29
    stations. 2021 annual averages are unrecovered for Bharwara,
    Bairaj, Pipraghat, D/s Jaunpur and Rajwari (monthly values are in
    wq_NOTES.md instead). No faecal streptococci data anywhere; no
    values before 2021; no pH before 2022. 9 stations have estimated
    coordinates. UPPCB's annual tables have the Gaughat and Manjhighat
    columns transposed — the build follows the monthly advisories
    (evidence in wq_NOTES.md).
11. **Towns: 13 Census towns could not be geocoded** (5 Sultanpur CTs —
    Kathaura, Kasba Sultanpur, Nihal Garh Chak Jangla, Korwa, Palpur —
    cluster near the river and could plausibly be IN; Obaree, a
    Barabanki-city CT, is the most likely missing 37th row). 5
    medium-confidence AC mappings need confirmation against the ECI
    delimitation schedule. Borderline IN towns within 1 km of the edge:
    Barel 9.61, Pihani 9.56, Sidhauli 9.50, Siddhaur 9.39, Khutar 9.17 km.
12. **Drain courses: 0** — Overpass unreachable from this VM (HTTP 406);
    Nominatim has no entry for any named Gomti drain except Kadu Nala,
    whose OSM way was rejected (tagged `stream` not `drain`; ends stop
    7 km and 14 km short of the Gomti; no published BOD/flow).
13. **WorldPop cross-check pending** — remote read failed ("Range
    downloading not supported by this server!"); local India file is
    incomplete (463,478,845 of 1,650,056,866 bytes). GHSL-only corridor
    figure until then.
14. **Industries are 2019 vintage** — Appendix-3 and 3A disagree on 18
    of 30 units (3A used throughout; alternates recorded). No CETP
    exists in the sources used. Jaunpur has zero water-polluting
    industries in the plan — its load is sewage. Unnao's Brindawan
    Bottlers discharges to the Sai tributary, not the Gomti directly.
15. **STP identity judgements (all in stps_NOTES.md)** — Daulatganj is
    ONE 56 MLD plant, not two (JJM's 42 + 14 rows have identical
    effluent values); Barikala 3.5 MLD (two JJM sources + NGT body text)
    over the NGT annexure table's 1.00 MLD; CG City 19 MLD coded
    operational on the live JJM Compliant table (26-Nov-2026) against
    NGT Sep 2025 non-operational — conflict flagged; the 50 MLD
    under-construction plant is named Loniapurwa (NGT body text +
    weekly table) with the annexure's "Ghaila 50 MLD proposed" recorded
    as an unresolved alternate identity.
