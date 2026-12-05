# Chambal dataset — coverage and gaps summary

Built 27 November 2026 for the India River Pollution Map
(https://india-river-pollution-map.vercel.app). Schemas match the Ganga,
Yamuna, Sabarmati, Hindon, Gomti and Musi datasets exactly (string booleans
"True"/"False"/"" in GeoJSON, town centroids for STP locations, measured vs
estimated loads kept separate, every row carries `source` + `as_of`).

## Files (17 data files + 9 NOTES files + COVERAGE_AND_GAPS.md + work/)

| File | Rows |
|---|---|
| drains.csv / drains.geojson | 40 |
| stps.csv / stps.geojson | 62 (67 physical plants) |
| water_quality.csv / water_quality.geojson | 9 |
| people.csv / people.geojson | 24 |
| stp_budgets.csv | 62 |
| industries.csv / industries.geojson | 4 |
| drain_courses.csv / drain_courses.geojson | 0 |
| chambal_river.geojson | 1 line, 1,014.3 km |
| chambal_corridor_buffer.geojson | 1 polygon, 17,648 km² |
| population.json | corridor + 24 towns |
| analysis.json | totals |

## Headline totals

- **River**: 1,014.3 km (OSM relation 8385364; published 960 km — OSM is
  ~54 km LONGER, the opposite direction from Hindon; published figures
  themselves span 960–1,050 km, see gap 1), Janapav hills near Mhow,
  Madhya Pradesh to the Yamuna near Sahon village, Etawah district, Uttar
  Pradesh. 10 km corridor buffer 17,648 km².
- **Drains (40)**: 0 measured, 11 estimated, 29 unmeasured. Measured
  total is **0 MLD / 0 TPD** — no government source publishes a per-drain
  flow for any main-stem drain. Estimated (11, all Kshipra/Ujjain from
  1996 observed flows × 250 mg/l): **37.08 MLD / 9.26 TPD** — biggest
  Somwaria Nallah, 8.34 MLD → 2.08 TPD, then Hanuman Naka 7.73 → 1.93
  TPD. The 9.26 TPD figure is a lower-bound snapshot of a 1996 system
  and must not be presented as the current load. Unmeasured (29): no
  load — 21 Kota main-stem drains (8 with RSPCB BOD/COD, highest
  Kishorepura Gurjar Mohallah BOD 37.4 mg/l), 2 KSTPS mix drains,
  Kansua Nallah, Grasim drain at Nagda, Ganda Nallah, 3 Khan nallas.
  Measured and estimated totals are kept separate and are never summed
  into a single "total pollution" figure. Tapped: 0 fully, 1 partially
  (Sajidheda Nallah — a 1,200 m conduit to the 30 MLD STP exists, yet
  RSPCB sampled it as untrapped), 39 untapped. Groups: main stem 24,
  Kshipra 12, Khan 3, Chandraloi 1.
- **STPs (62 rows, 67 physical plants)**: capacity **1,441.18 MLD**
  (Madhya Pradesh 41 rows, Rajasthan 21; no Uttar Pradesh plant in the
  file — Etawah's 10.445 MLD plant discharges to the Yamuna and stays
  only in the Yamuna file). Operational 36 (946.20 MLD), under
  construction 22 (436.10 MLD), proposed 4 (58.88 MLD). Utilised
  **641.81 MLD (67.8% of the 946.20 MLD assessed capacity; all 36
  operational plants have a utilisation figure)**. **NGT: 6 meet, 4 fail,
  52 not assessed; MoEFCC: 36 meet, 0 fail, 26 not assessed.** The NGT
  verdicts rest only on lab evidence; the 36 MP plants are "reported
  compliant" via the MPR's single self-reported flag, so NGT is blank
  for them — a data artefact, not a finding. Indore dominates capacity
  (747.50 MLD, 52%): Kabitkhedi 245/78/12 MLD + 8 newer Khan/Saraswati
  plants; 5 more under construction (315 MLD). Kota: 8 STPs, 158 MLD,
  treating 102.60 of 236.17 MLD generated — ~134 MLD untreated; NGT
  fine ₹7.20 cr (₹3.6 cr Nagar Nigam Kota + ₹3.6 cr Kota Super Thermal
  Power Station), OA 189/2023(CZ), 16 Oct 2025. 5 rows are grouped
  aggregates covering 10 physical plants; headline capacity counts each
  aggregate once.
- **Water quality (9 stations)**: snapshots, not a series (see gap 7).
  Worst station: **Chambal at Nagda D/S (CHA-01) — max BOD 72.0 mg/l**
  (~7× the NGT STP-discharge norm, ~24× the bathing standard); no
  DO/pH/FC published for it. Worst stretch: **Nagda to Gandhisagar,
  Priority I** (CPCB 2022 Table 17). Second-worst reach: Keshoraipatan
  D/S (CHA-06) — BOD 5.56 (Apr 2020), lowest DO in the dataset
  **2.59 mg/l** (Apr 2021). Sanctuary contrast holds: Rameshwar Ghat
  BOD 1.85–2.70, Dholpur bridge BOD 2.06–2.81, DO 4.64–5.87. **No
  station has DO nil** (unlike Hindon). Only FC value in the file:
  Etawah 270,000 MPN/100 ml (2009 max — 17 years old).
- **Towns (24)**: Census 2011 population for 23 of 24 (sum
  **2,526,317**; Janapav blank — no verified 2011 figure); all 24 have a
  verified current MLA (21 Tier 1 MyNeta, 3 Tier 2 ECI/Wikipedia).
  Featured 6: Kota, Dholpur, Morena, Mandsaur, Ratlam, Nagda.
- **Corridor population (GHSL 2020): 6,146,302** in the 10 km buffer
  (22,771 cells). WorldPop cross-check pending (see gap 9).
- **Budgets: 0 of 62 plants disclose a per-plant cost.** No sanctioned
  cost, funds released/utilised, contractor, award date or overrun for
  any plant. Scheme-level figures recorded in the notes only: Kota RUIDP
  ₹584 cr (5 STPs, 78 MLD), Kota Namami Gange ₹258.48 cr, Indore Namami
  Gange ₹416 cr (₹511.12 cr variant incl. sewers), Ujjain AMRUT sewerage
  ₹305.80 cr. Funds released is blank for all 62.
- **Industries**: 4 rows, consented discharge total **12.195 MLD**
  (DCM Shriram Integrated Complex, Kota 8.07 MLD; Shriram Rayons, Kota
  4.125 MLD — flagged arithmetic gap in the Rayons table, see gap 10).
  Kota Super Thermal Power Station's 2,856 MLD is once-through cooling
  water, not trade effluent — excluded. Grasim Chemical Division, Nagda
  is ZLD since 2018 — no discharge. **Drain courses: 0** — none
  drawable (see gap 8).

## Sources (all public, all cited per row)

- NGT judgment OA 189/2023(CZ), 16 Oct 2025 (120 pp) — ₹7.20 cr fine,
  18 polluted drains cited, Kota 236.17 MLD generated / 80.84 treated /
  155.33 untreated, RSPCB table of 8 untrapped drains with BOD/COD,
  drain-by-drain inspection 07–08 Aug 2025 (sections I–XII), Kota STP
  capacities and utilisation, industrial discharge tables (DCM Shriram,
  Shriram Rayons, KSTPS).
- CPCB, "Polluted River Stretches for Restoration of Water Quality,
  2022" — Annexure I station maxima (Nagda D/S BOD 72.0), Tables 17/26
  (Nagda–Gandhisagar Priority I; Keshoraipatan Priority V); CPCB 2010
  report (Etawah 2009 max BOD 8.6).
- CPCB National Inventory of Sewage Treatment Plants, March 2021
  (Rajasthan, Madhya Pradesh, Uttar Pradesh sections) — STP capacity,
  technology, compliance flag.
- Rajasthan MPR July 2020; Rajasthan MPR Oct 2021; Rajasthan OA 606
  filing Jan 2025 — Kota STP utilisation, Kota generation conflict
  (236.17 vs 140.54 MLD).
- MP MPRs Mar 2025 / Mar 2026 — MP STP capacities, utilisation,
  self-reported compliance flag (81 of 81 Compliant).
- MDPI Water 2022, 14, 4040 Table 1 — 7 Rajasthan WQ stations, single-day
  April 2020 & 2021 samples (BOD/DO); Kuldeep et al. 2022 published GPS
  for the 4 Kota points.
- NGT orders OA 15/2024 (Shriram Rayons) and OA 02/2023 (Grasim, Nagda)
  — industrial discharge and ZLD findings.
- CSE SFD Indore 2020 — Indore sanitation context.
- Census of India 2011 (via Wikipedia infoboxes, citypopulation.de,
  census2011.co.in, DCHB PDFs) — town populations; MyNeta (ADR) Rajasthan
  2023 / MP 2023 / UP 2022 winners lists + ECI-compiled results — MLAs.
- GHSL GHS-POP R2023A (2020) via the JRC AWS mirror — corridor
  population.
- OpenStreetMap relation 8385364 (via the OSM API; Overpass returned
  HTTP 406) — river line, 7 ways / 6,149 nodes, 1 chain, zero gaps.

## Gaps left open (every one is stated in the relevant NOTES file too)

1. **River length: 1,014.3 km (OSM) vs 960 km published.** OSM is ~54 km
   LONGER — the opposite direction from Hindon. Published figures
   themselves span 960–1,050 km (965 and 1,024 also cited); OSM's
   1,014.3 km sits inside that range, likely meander-following vs a
   rounded published figure. Unresolved — the file reports 1,014.3 km
   and states 960 km here rather than forcing a match.
2. **Zero measured drains.** No per-drain flow for any main-stem drain.
   The RSPCB's one-time monitoring of 33 Kota drains is the likeliest
   source for a future worker; MPPCB action plans (Chambal-Nagda, Khan,
   Kshipra) could not be read — mppcb.mp.gov.in returns empty replies
   to curl and browser fetch; retry is the top follow-up. Keshoraipatan's
   6 drains are unnamed in all sources. Dholpur (~70 MLD reported
   dumped, 2005–06), Morena, Mandsaur, Ratlam, Shamgarh, Sheopur, Sawai
   Madhopur: no named drains found in any source. Nagda town sewage: no
   named drains, no STP (tender in progress, AMRUT 2.0).
3. **Kshipra flows are 1996 vintage.** The 9.26 TPD estimated total rests
   on 1996 observed flows × 250 mg/l — a lower-bound snapshot of a 1996
   system, flagged prominently in drains_NOTES.md; it must not be
   presented as the current load.
4. **Tapping claim vs inspection.** The State claimed 22 of 28 Kota drains
   tapped under Namami Gange; the Aug 2025 inspection photographed
   untreated flow from every inspected drain. Rows are Untapped (except
   Sajidheda partial), the claim recorded in drains_NOTES.md.
5. **Budgets: 0 of 62 disclosed** — no per-plant sanctioned cost, funds
   released/utilised, contractor, award date or overrun for any plant.
   The largest undisclosed blocks are Indore (747.50 MLD) and Kota
   (158 MLD).
6. **NGT compliance is a data limit, not a finding.** 52 of 62 plants
   have NGT blank — the 36 MP plants on a single self-reported MPR flag
   (which has flipped before: Kabitkhedi 12/78 MLD were Non-Compliant in
   Apr 2023, Compliant since Mar 2025), and the rest with no lab evidence
   in the sources used. No TN/TP values for any plant; no effluent values
   at all for the 41 MP plants; technology blank for 38 rows; operator
   known only for Indore's 3 Kabitkhedi plants.
7. **No water-quality time series.** Per-year columns are non-comparable
   snapshots (CPCB 2022 maxima; MDPI single-day April 2020 & 2021;
   CPCB 2010 for Etawah). No pH series and no faecal streptococci
   anywhere; FC exists for one station only (Etawah, 2009). Tal village
   NWMP station (CPCB stn 3309, max BOD 5.8) could not be placed — no
   geocoder hit, no published coordinates; recorded in wq_NOTES.md only.
   MPPCB's "Biomonitoring of river Chambal 2019-21" PDF could not be
   retrieved — the single most valuable re-try.
8. **No drain courses.** No published drain geometry; two Overpass lookups
   for Kansua Nallah / Chandraloi / Alania failed HTTP 502 (server at
   capacity) — query saved for re-run in
   work/overpass_kansua_query.txt.
9. **WorldPop cross-check pending** — data.worldpop.org does not serve
   HTTP range requests through this network (same failure as Hindon,
   Gomti, Musi, Sabarmati); the local India file
   (`../sabarmati/work/worldpop_ind_2020.tif`, 463,478,845 of
   1,650,056,866 bytes) is incomplete. Re-run
   `work/build_population_chambal.py` once a complete copy is available.
   No WorldPop figure is quoted anywhere.
10. **Industries: no basin-wide aggregate.** No district table equivalent
    to Hindon's UPPCB table was found; Ratlam/Ujjain units and Chambal
    Fertilisers (Gadepan) have no discharge-to-river source, so no rows.
    Shriram Rayons arithmetic gap: its 5 listed units sum to 5,365 KLD
    vs the judgment's stated 4,125 total — exactly the 1,240 KLD PVC
    figure, which also appears in the other complex's table; the stated
    total is used, the discrepancy documented in industries_NOTES.md.
11. **Unresolved conflicts recorded, not smoothed over.** Kota generation
    236.17 (NGT) vs 140.54 MLD (OA 606); Dhakadkeri 20 MLD utilisation
    17.82 MLD identical in Oct 2021 and Jan 2025; Indore 40 MLD plant's
    scheme label moved NMCG → AMRUT 2.0 between MPR vintages; Shivpuri
    GPS in the NGT judgment is identical to Shaji Dada's — likely a
    petition copying error. All recorded in the NOTES files.
12. **Etawah also appears in the Yamuna dataset** (town, and Etawah's
    10.445 MLD STP discharges to the Yamuna per the CPCB inventory, so
    the plant stays only in the Yamuna file — no double-counting).
    Etawah is a Tier-2 inclusion here at 10.97 km from the centreline
    (people.csv coordinate); the river-line worker measured 9.79 km from
    a different Nominatim hit — both figures are recorded in
    people_NOTES.md. Wiring must namespace ids by river.
13. **Shamgarh excluded by the method** (15.57 km from the centreline, no
    source places it on the bank, not a district HQ) despite being
    task-named. Janapav has no verified 2011 population (blank).
    Gujarkheda is included on a landmark proxy (Gujarkheda Square
    coordinates; town centroid unverified) — if its true centroid is
    >10 km, move it to excluded. Jaura Khurd (CT, Morena, pop 32,087)
    could not be geocoded at all.
14. **Banas basin excluded by judgement call.** The Banas (Jaipur/Tonk/
    Bhilwara/Chittorgarh/Sawai Madhopur/Karauli) is a major system in its
    own right that would triple the file; it deserves its own dataset.
    Kshipra/Khan (and Kalisindh, Parbati, Shivna, Mej) are folded in as
    tributary groups — a split would be mechanical later if wanted.
15. **No Uttar Pradesh STP in the file.** All 62 plants are in Madhya
    Pradesh (41) or Rajasthan (21). The UP stretch (Etawah confluence)
    has no Chambal-side plant in the sources used.
16. **STP ids are river-namespaced (STP-CHA-001…062)** — no collision
    with any other river file. Wiring note: the app's `loadRiverData`
    STP-budget loader currently gates on `river === 'yamuna'` (per the
    Musi notes); it will need extending to Chambal the same way.
