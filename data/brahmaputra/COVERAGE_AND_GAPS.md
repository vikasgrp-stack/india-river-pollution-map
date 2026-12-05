# Brahmaputra dataset — coverage and gaps summary

Built 27 November 2026 for the India River Pollution Map
(https://india-river-pollution-map.vercel.app). Schemas match the Ganga,
Yamuna, Sabarmati, Hindon, Gomti, Musi, Chambal, Damodar and Krishna
datasets exactly (string booleans "True"/"False"/"" in GeoJSON, town
centroids for STP locations, measured vs estimated loads kept separate,
every row carries `source` + `as_of`).

## Files (17 data files + 8 NOTES files + COVERAGE_AND_GAPS.md + work/)

| File | Rows |
|---|---|
| drains.csv / drains.geojson | 27 |
| stps.csv / stps.geojson | 43 |
| water_quality.csv / water_quality.geojson | 16 |
| people.csv / people.geojson | 24 |
| stp_budgets.csv | 43 |
| industries.csv / industries.geojson | 4 |
| drain_courses.csv / drain_courses.geojson | 0 |
| brahmaputra_river.geojson | 1 line, 951.4 km |
| brahmaputra_corridor_buffer.geojson | 1 polygon, 17,491 km² |
| population.json | corridor + 24 towns |
| analysis.json | totals |

## Headline totals

- **River**: 951.4 km (OSM relation 1067987, India stretch only — from first
  vertex below 29°N in the Dihang gorge near Tuting/Gelling to first vertex
  below 26°N just south of Dhubri; Tibet/Yarlung Tsangpo and Bangladesh/Jamuna
  portions excluded, no connectors invented; published India stretch 916 km —
  the +35.4 km / +3.9% gap is unresolved, see gap 9). 10 km corridor buffer
  17,491 km².
- **Drains (27)**: 0 measured, 0 estimated, 27 unmeasured. Measured total
  **0 MLD / 0 TPD**; estimated total **0 MLD / 0 TPD**. 17 rows carry a
  published BOD (highest: Jonali Drain 52.8, Ulubari Mazar Drain 52.2,
  Bharalu River 52.0 mg/l); 10 are name-only. No flow is published for any
  drain, so no BOD load is assigned to any row. Tapped: 0 fully, 0 partially,
  27 untapped.
- **STPs (43 rows, 43 physical plants)**: capacity **246.80 MLD** on the 21
  rows with a published capacity (22 rows carry no capacity — named SBM 2.0
  Phase-III projects published only as group totals, never split); 2
  operational (4.00 MLD) / 11 under construction (25.80 MLD) / 30 proposed
  (217.00 MLD on 8 rows). Utilised **unknown** — no figure is published for
  either operational plant. **NGT: 0 meet / 0 fail / 43 not assessed;
  MoEFCC: same** — no compliance statement or lab evidence exists anywhere.
  Budgets: **0 of 43 disclosed, ₹0 crore at plant level** (one scheme-level
  figure: ₹1,460.37 cr approved for the three Guwahati JICA STPs, 187 MLD
  combined — kept at scheme level, never attributed to a plant).
- **Water quality (16 stations)**: worst **Bharalu at Guwahati (BRA-14) —
  BOD 31.9 mg/l annual mean 2024, DO 0.3 mg/l (effectively anoxic), FC 2,800
  MPN/100 ml median**. Worst on the main stem: Pandu, Guwahati — BOD 2.5
  mg/l, 2024. Lowest DO on the main stem: 5.3 mg/l (Dibrugarh, Chandrapur).
  Worst stretch: main stem Bogibeel–Sualkuchi, 373 km, Priority IV (delisted
  in PRS 2025); Bharalu, Guwahati to Chilarai Nagar, Priority I. 6 stations
  have a genuine multi-year series (2016–2019 + 2024); 10 are snapshots only.
- **Towns (24)**: 2 Arunachal Pradesh (Tuting, Pasighat) + 22 Assam, Tuting
  to Dhubri. Census 2011 sum **2,021,000** (23 towns with a figure; Majuli
  has no Census town — marker row, blank population). MLAs verified **24/24**
  (21 Tier 1 MyNeta Assam 2026 winners, 3 Tier 2 ECI-compiled). Featured = 6
  (Guwahati, Dibrugarh, Jorhat, Tezpur, Dhubri, Nagaon).
- **Corridor population (GHSL 2020): 6,852,383** (22,438 cells); WorldPop
  cross-check pending (remote read failed, local India file incomplete at
  463 MB of 1.65 GB — no figure faked).
- **Industries (4 rows)**: no basin total — generation vs discharge bases
  are never blended. Dhenukhana Pahar 0 (ZLD); Kacharighat 0.08254 MLD waste
  GENERATION (not a discharge); Bongaigaon Refinery 0 (measured zero
  discharge, 100% reuse); Guwahati Refinery blank (discharge to the
  Brahmaputra confirmed, no published volume).
- **Drain courses: 0.**

## Gaps

1. **No published per-drain inventory for the Brahmaputra.** Not one named
   drain has both a published flow and a published BOD. The whole drains
   layer is 27 unmeasured rows; the measured and estimated load totals are
   both zero. A CPCB drain-monitoring round for the Brahmaputra would change
   this picture completely.
2. **Guwahati's sewage cannot be split across drains.** The city sewage
   total (~134.53 MLD, 2021 MPR; ~154 MLD per PCB reports — the 154 figure
   could NOT be verified against any source read and is not used as a fact)
   cannot be apportioned: feeder drains flow into the Bharalu / Borsola /
   Silsako channels, so apportioning would double-count, and the Ganga v1.1
   estimation trigger (neither flow nor BOD) never fires cleanly. Two
   near-miss "flows" were deliberately not used: Bharalu 75 MLD (a disposal
   quantity, not a measurement) and Borsola 13.176 MLD (computed from
   population, not measured).
3. **The STP gap is the story.** CPCB 2021 recorded zero STPs in Assam; 4.5
   years later the state has 4 MLD operational against 435.53 MLD generated
   by its ULBs (99.1% gap on STP capacity alone). Guwahati has no citywide
   sewerage; its only "treatment" beyond the 2 MLD Borsola plant is
   bacterial dosing in beels. No technology is published for any plant; no
   plant-site coordinates exist anywhere (all points are town centroids).
4. **Utilisation and compliance are unknowable from the public record.**
   No utilisation figure for either operational plant; the MPR headline
   "106.59 MLD utilised" mixes STPs + hospital in-situ treatment +
   bioremediation and is not used. No compliance statement or lab evidence
   for any plant, either norm.
5. **Budgets: 0 of 43 disclosed.** The only money figure is scheme-level
   (₹1,460.37 cr for the three Guwahati JICA STPs; original 2013 approval
   ₹1,178.75 cr for the whole project incl. 874 km sewers). The MPR's own
   gap arithmetic is internally inconsistent (see stps_NOTES.md); the
   187-vs-189 MLD discrepancy on the Guwahati JICA total is recorded, not
   smoothed over.
6. **Water quality is snapshots, not a series, for 10 of 16 stations.**
   bod_trend is blank throughout (the 2024 table's unexplained ~2 mg/l floor
   vs frequent 0.4–1.5 values in 2016–2019 would make a single trend label
   misleading). No source publishes a flood-vs-lean split for the main-stem
   stations; seasonal evidence is Guwahati-urban only (IIT Guwahati 2025).
   THMs 235.92–260.42 µg/l in drinking water (USEPA limit 80) are in
   wq_NOTES.md, not in the table.
7. **CPCB NWMP 2024 scrambles longitudes for 9 of the 14 Assam stations**
   (e.g. Nimatighat plots in Bangladesh, Kacharighat in Nagaland). Plotted
   points use Action Plan (PCBA) station coordinates, Nominatim place
   centroids, or the NWMP value where it checks out — each verified against
   the OSM centreline (0.1–2.4 km, except Dhubri town centroid at 5.3 km),
   with every published-but-rejected value recorded in wq_NOTES.md. The
   readings themselves cross-check cleanly against PCBA WQI and Assam MPR
   snapshots, so the scrambling appears confined to coordinate columns.
8. **PCBA Bharalu Priority-I action plan PDF could not be fetched**
   (browser fetch failed; not retried through another tool). Its drain
   inventory (if any beyond the DPR's seven) is unchecked; a later worker
   with PCBA access should re-check it plus the Guwahati Sewerage Zone 1 DPR
   appendices. Later MPRs (e.g. Nov 2025) may carry newer feeder BOD months
   than the April 2021 values used here.
9. **River length unresolved** (OSM India stretch 951.4 km vs published 916
   km, +3.9%; full relation line 3,262.9 km vs published total ~2,900 km).
   OSM main_stream follows every meander of a braided river; published
   figures are rounded/smoothed with unstated convention. The India stretch
   is clipped with documented latitude proxies (relation carries no border
   geometry).
10. **Towns:** areas missing for 14 of 24 towns (DCHB Town Directory Part A
    would fill them); only Dibrugarh's district worker shares were DCHB
    cross-checked; Majuli is a marker row (no Census town). Tuting's Census
    2011 figure is unverified and was not used.
11. **Industries:** PCBA Action Plan says industrial impact on the main stem
    is negligible — no unit discharges directly to the river. Guwahati
    Refinery discharge volume unpublished (ETP design flow 8.76/13.2 MLD is
    design capacity, not a discharge, and was NOT used as one); its source
    is a student report, not an official compliance report — a stronger
    official source would be worth finding. No basin industrial total exists.
12. **No drain courses** (no published drain-course geometry or verifiable
    OSM way for any Brahmaputra drain). WorldPop cross-check pending.
13. **Overlaps: none found.** `grep -ri brahmaputra|bharalu|borsola|silsako`
    over `data/ganga/` returns zero matches. Bharalu, Borsola and Silsako
    are folded in as tributary groups inside this dataset (not split out).
    STP ids use the fresh STP-BRA-001…043 prefix — no collision with any
    other river file.

## Verification

`work/verify_brahmaputra.py` exits 0 — see its header for the check list.
Findings (warnings, not failures): 24 STP towns (Barpeta, Basugaon, Bijni,
Bilasipara, Chapar, Dergaon, Dhing, Digboi, Doboka, Golaghat, Kampur,
Kharupetia, Lakhipur, Mangaldai, Margherita, Mariani, Naharkatia, Nalbari,
Pathsala, Rangia, Silapathar, Tangla, Titabar, Udalguri) have no row in
people.csv — these are smaller ULBs whose proposed/under-construction SBM 2.0
plants are plotted at town centroids, while the people.csv layer covers the
24 main-stem towns. Their populations and MLAs are not in the dataset; no
town row was added silently. Mechanical errors are fixed by hand and logged
here; a sourced figure is never changed by verification.
