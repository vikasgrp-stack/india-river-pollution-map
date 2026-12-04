# Hindon dataset — coverage and gaps summary

Built 27 November 2026 for the India River Pollution Map
(https://india-river-pollution-map.vercel.app). Schemas match the Ganga,
Yamuna and Sabarmati datasets exactly (string booleans "True"/"False"/""
in GeoJSON, town centroids for STP locations, measured vs estimated
loads kept separate, every row carries `source` + `as_of`).

## Files (17 data files + 9 NOTES files + COVERAGE_AND_GAPS.md + work/)

| File | Rows |
|---|---|
| drains.csv / drains.geojson | 76 |
| stps.csv / stps.geojson | 35 |
| water_quality.csv / water_quality.geojson | 25 |
| people.csv / people.geojson | 20 |
| stp_budgets.csv | 35 |
| industries.csv / industries.geojson | 13 |
| drain_courses.csv / drain_courses.geojson | 0 |
| hindon_river.geojson | 1 line, 323.9 km |
| hindon_corridor_buffer.geojson | 1 polygon, 4,439 km² |
| population.json | corridor + 20 towns |
| analysis.json | totals |

## Headline totals

- **River**: 323.9 km (OSM relation 10303405; published 400 km — the
  76 km gap is unresolved, see gap 1), Shakumbhari Devi Range (Upper
  Shivalik foothills, Saharanpur) to the Yamuna at Sector-150, Noida.
  10 km corridor buffer 4,439 km².
- **Drains (76)**: 29 measured, 19 estimated, 28 unmeasured. Direct
  measured (25 drains whose flow reaches the river): **1,030.94 MLD /
  203.61 TPD** — biggest Dhandera drain, 130.16 MLD → 98.60 TPD
  (paper-mill effluent, Muzaffarnagar), then Dasna 412.06 MLD → 30.08
  TPD and Kishanpur 95 MLD → 19.57 TPD. Subsidiary measured (4 drains
  whose flow joins another drain, not the river): 53.95 MLD / 21.95 TPD,
  kept separate — adding it would double-count. Estimated (19):
  **119.56 MLD / 29.88 TPD** (published flow × 250 mg/l raw-sewage
  BOD). Unmeasured (28): no load; the 36.08 MLD on those rows is tapped
  / partially tapped flow only and does not reach the river. All
  measured and estimated totals are kept separate and are never summed
  into a single "total pollution" figure. Tapped: 2 fully, 7 partially,
  67 untapped.
- **STPs (35)**: capacity **1,475.00 MLD** (Saharanpur 193, Muzaffarnagar
  97, Shamli 60, Ghaziabad 535, Noida 411, Greater Noida 179); 29
  operational (1,260 MLD), 6 under construction (215 MLD). Utilised
  **870.12 MLD (69.6% of the 1,250.00 MLD assessed capacity; 28 plants
  have a utilisation figure, 7 do not — the 6 under-construction plants
  plus Budhana 10 MLD)**. **0 meet NGT, 23 fail NGT, 12 not assessed;
  10 meet MoEFCC, 19 fail, 6 not assessed.** 0 shown meeting NGT is
  partly a data limit (see gaps), not a finding. 4 plants report
  utilisation above design capacity (JJM portal, as published).
- **Water quality (25 stations)**: snapshots, not a series (see gap 7).
  Worst station: **Janta Bridge, Saharanpur (HIN-02) — BOD 369 mg/l,
  DO Nil** (~37× the NGT discharge norm, ~123× the bathing standard).
  Worst stretch: Janta Bridge–Maheshpur (DO Nil–0.9, BOD 14–369).
  **DO is Nil at 12 of 25 stations.** Highest faecal coliform (UPPCB
  2022 annual average): Chijarsi 834,167 MPN/100 ml (~330× the bathing
  limit). Priority I continuously since 2015 (CPCB max BOD 126 mg/l,
  2022).
- **Towns (20)**: Census 2011 population for all 20 (sum **5,918,089**);
  all 20 have a verified current MLA (12 BJP, 5 SP, 3 RLD;
  Ghaziabad is the one 2024 by-election seat, the rest 2022).
- **Corridor population (GHSL 2020): 10,505,559** in the 10 km buffer
  (5,822 cells). WorldPop cross-check pending (see gap 9).
- **Budgets: 6 of 35 plants have any disclosed cost** — all six
  under-construction NMCG projects, sanctioned **₹1,119.33 crore**
  combined, financial progress ₹199.30 crore. The other 29 plants
  (all operational) have no sanctioned cost, funds released/utilised,
  contractor, award date or overrun published. Funds released is blank
  for all 35.
- **Industries**: 13 rows — 7 district aggregates (**358 units,
  70.8189 MLD** effluent generation, UPPCB 09.07.2024) plus 6
  cluster/CETP rows with no effluent figure. **Drain courses: 0** — none
  drawable (see gap 8).

## Sources (all public, all cited per row)

- CPCB, "Pollution Source Mapping of River Hindon & its Tributaries and
  Restoration Plan for Polluted Stretches" (monitoring Nov 2022–Mar 2023;
  filed in NGT OA 569/2023 and as Annexure-III to the CPCB report dated
  09.07.2024 in OA 512/2024) — measured drain flow/BOD/COD, drain→river
  mapping, GPI inventory, WQ snapshot rounds.
- Secretary, Environment, Forest & Climate Change, UP, submissions in
  NGT OA 593/2017 (state-wide 1,385-drain table, 2025 status, filed
  2026) — per-drain flow, tapped/untapped status, discharge point.
- CPCB National Inventory of Sewage Treatment Plants, March 2021 (UP
  annexure) — STP capacity, utilisation ranges, technology, compliance
  flag (primary where it disagrees with other sources).
- UPPCB affidavit in NGT OA 859/2022, 31-Oct-2026 — joint CPCB–UPPCB
  inspection of 20 Hindon-basin STPs, Sep–Oct 2026 (8 non-compliant,
  with outlet values), and the 13 Water Act s.43 complaints.
- CPCB report in OA 512/2024 (filed 09-Jul-2024), Ch. 6 — 15 STPs
  monitored Nov 2022, per-plant NGT compliance; CPCB Status Report in
  OA 06/2012 (NGT), Dec 2023 — per-plant NGT/MoEFCC flags for
  Ghaziabad/Noida plants.
- JJM UP portal (jjm.up.gov.in), "Existing STP Details" per district,
  fetched 27 Nov 2026, and UP Jal Nigam "Weekly Progress of Namami
  Gange Ongoing Projects", updated 23-Nov-2026 — the 6
  under-construction NMCG projects (sanction, contractor, dates).
- NGT orders: 15 Dec 2023 (OA 859/2022), 11 Jul 2024 (OA 859/2022 &
  OA 512/2024, reproducing the UPPCB 09.07.2024 district report),
  17 Mar 2023 (OA 859/2022).
- UPPCB, "Water Quality of River Hindon in UP, Year-2022" — annual
  averages at 7 stations; Gupta et al. (2021) benchmarking study
  (site coordinates H1–H19); CCME WQI study sites S1–S8; Singh (2024)
  CWC Galheta station ranges 2009–2020.
- Census of India 2011 (via Wikipedia infoboxes, citypopulation.de,
  census2011.co.in, village directories) — town populations; MyNeta
  (ADR) UP 2022 winners list + Wikipedia constituency articles (ECI
  results) — MLAs.
- GHSL GHS-POP R2023A (2020) via the JRC AWS mirror — corridor
  population.
- OpenStreetMap relation 10303405 (via the OSM API; Overpass returned
  HTTP 406) — river line.

## Gaps left open (every one is stated in the relevant NOTES file too)

1. **River length: 323.9 km (OSM) vs 400 km published.** The OSM
   relation starts ~3–4 km downstream of the named origin and
   simplifies meanders; the published figure may count upper ephemeral
   reaches. Unresolved — the file reports 323.9 km and states 400 km
   here rather than forcing a match. The mouth matches within ~300 m.
2. **Dasna drain flow conflict: 412.06 vs 40.17 MLD — resolved as a
   genuine two-source disagreement; row kept as-is.** The CPCB annexure
   was produced: CPCB, "Pollution Source Mapping of River Hindon & its
   Tributaries and Restoration Plan for Polluted Stretches" (monitoring
   Nov 2022–Mar 2023; forwarded 11 Aug 2023; filed in NGT OA 569/2023
   and OA 512/2024), `raw/cpcb_response_oa569_2023.pdf`, prints 412.06
   MLD twice — narrative ("Flow, BOD and COD in Dasna drain were
   412.06 MLD, 73 mg/l and 356 mg/l") and Table 6 (§4.5, p. 127), which
   derives 30.07 TPD from it. The OA 593 figure is also genuine: row
   529 of the OA 593 1,385-drain table (`raw/up_oa593_1385drains_2026.txt`
   line 2198), corroborated on the JJM UP portal, July 2024. CPCB is
   used (direct measurement at the mouth, with BOD/COD, after the drain
   gathers Gaur City and Ghaziabad flows); OA 593 is the alternate. A
   decimal typo (41.206 → 412.06) is possible but unprovable, and the
   figure is internally consistent inside the CPCB report. If the OA
   593 figure were the true mouth flow, the Dasna load would fall from
   30.08 to ~3.0 TPD. (Same pattern, smaller: Shamli drain 93.41
   vs 33.5 MLD — CPCB used; the OA 593 figure looks like district
   sewage generation, not a drain measurement.)
3. **100 OA 593 micro-nalas not rowed individually.** The OA 593 table
   lists 139 Hindon-basin rows (512.1 MLD); 39 are rowed here or covered
   by a CPCB row, and the remaining 100 rows (140.04 MLD) are
   Saharanpur Nagar Nigam micro-nalas identified only by a landmark
   ("Near Jai General store – Link Road", "Shanti Nagar-1", …). One row
   per landmark nala at a town centroid would be noise; their counts
   and flows are recorded in drains_NOTES.md with OA 593 serials for a
   future worker to expand.
4. **Sahibabad / Indirapuri / Banthala drains excluded as Yamuna
   drains.** Sahibabad (OA 593: 90 MLD, tapped, "Hindon River") is
   placed by the CPCB source-mapping report under "Ghaziabad District
   – River Yamuna": it discharges to Shahdara drain, which meets the
   Yamuna near Okhla Barrage. Shahdara Drain is in the Yamuna file
   (see the Yamuna re-check below). Indirapuri and Banthala likewise
   discharge via Shahdara. The exclusion is verified against the
   current Yamuna file; the spelling trap stands (Indirapuram drain,
   Hindon, is a different drain from Indirapuri drain, Yamuna).
5. **12 inspected-but-compliant plants unnamed.** The joint CPCB–UPPCB
   inspection of Sep–Oct 2026 covered 20 STPs and named 8 as
   non-compliant; the other 12 are NOT named in the filed affidavit
   copy (its Annexure-2 is the MoEFCC notification, not the 20 lab
   reports). No plant is graded "compliant" on the basis of that
   inspection. The 8 named plants' MoEFCC failure also rests on total
   coliform (1,700–4,900 MPN/100 ml), for which the MoEFCC 2017
   notification prescribes no limit — the flags follow the affidavit's
   own categorisation and the tension is recorded in stps_NOTES.md.
6. **Budgets: 29 of 35 undisclosed** — no sanctioned cost, funds
   released/utilised, contractor, award date or overrun for any of the
   29 operational plants. Funds released is blank for all 35; the only
   money-in-the-ground figure is the UPJN portal's "Financial Progress"
   (₹199.30 crore) for the 6 ongoing NMCG projects. The Noida/Greater
   Noida plants (590 MLD) are the largest undisclosed block.
7. **No water-quality time series.** Per-year columns are
   non-comparable snapshots (UPPCB 2022 annual averages; CPCB 2022–23
   snapshot maxima/minima; one 2024 reading; Galheta 2009–2020 ranges
   only; Oct 2026 spot FC at 3 points). No faecal coliform series (7
   stations have one 2022 average, 3 have one Oct 2026 spot value),
   no TN/TP series, no faecal streptococci data anywhere, no real-time
   or API stations.
8. **No drain courses.** Nominatim has no entry for any named Hindon
   drain; Overpass is unreachable from this VM (HTTP 406); the two
   candidate OSM channels found (Jawli corridor chain ~10.5 km;
   named "Bhuriya Nala" way 296633331) were both rejected with reasons
   in drain_courses_NOTES.md.
9. **WorldPop cross-check pending** — data.worldpop.org does not serve
   HTTP range requests through this network (same failure as
   Sabarmati); the local India file
   (`../sabarmati/work/worldpop_ind_2020.tif`, 463,478,845 of
   1,650,056,866 bytes) is incomplete. Re-run
   `work/build_population_hindon.py` once a complete copy is available.
   No WorldPop figure is quoted anywhere.
10. **6 WQ stations are estimated centreline points** (HIN-12
    Meerut–Baghpat Road, HIN-16 a/c Karedha/Hindon Vihar, HIN-17 d/s
    Kaila Bhatta, HIN-18 d/s Arthala, HIN-22 Yusufpur, HIN-24
    Gharbara) — CPCB gives these points by flow order and drain name
    only, with no coordinates. Each is labelled "Estimated" in
    `coord_source`. HIN-01 Barsani has the longest snap (14.61 km:
    the OSM main stem starts ~14 km downstream of the true origin).
11. **Shimlana and Barnawa have no town rows.** Shimlana
    (Muzaffarnagar cancer-cluster village, 100+ cancer deaths in a
    decade per the CPCB reply) could not be placed — no coordinates or
    Census 2011 population verified. Barnawa (Krishni confluence, WQ
    station HIN-09) has no Census 2011 population found. Both are
    recorded in the NOTES files, not invented.
12. **STP id collision with the Yamuna file — wiring-stage flag, do
    NOT renumber.** Hindon ids `STP-UP-001`…`STP-UP-035` collide with
    Yamuna `STP-UP-001`…`STP-UP-040` for **different** plants (all 35
    Hindon ids collide; verified against the current Yamuna file —
    see below). Hindon `STP-UP-028` is NOT Yamuna `STP-UP-028`. The
    app must namespace STP ids by river (or the Hindon ids must be
    remapped at wiring time). Nothing was renumbered here.
    **Resolved at wiring, 4 Dec 2026:** remapped to `STP-HIN-001` …
    `STP-HIN-035` in `stps.csv`, `stps.geojson` and `stp_budgets.csv`
    (the app keys budgets by id globally). The `STP-UP-` ids in this
    file and in `stps_NOTES.md` are the build-time ids; Yamuna ids
    are unchanged. Build scripts in `work/` still emit `STP-UP-` ids.
13. **Industries: 357 vs 358 units, 72,170 vs 70,818.9 KLD.** The
    widely quoted "357 industries discharging 72,170 KLD" comes from a
    Down to Earth item (16.11.2024) quoted by the NGT; the closest
    published table is the UPPCB 09.07.2024 return used here: **358
    units / 70,818.9 KLD** — one unit and 1,351 KLD apart, unresolved
    (likely a slightly different UPPCB return). 72.17 MLD is not
    entered as an effluent figure anywhere. No per-factory effluent
    volumes, discharge quality or locations are published; the Tronica
    City CETP has no published capacity, treated flow or outlet
    quality; Haridwar's 10 GPIs sit outside this single-state file.
14. **No per-plant effluent values** (BOD/COD/TSS/FC/TC) except the 8
    plants in the Oct 2026 affidavit table. No TN or TP value for any
    plant anywhere. **No operator names** for 33 of 35 plants (only
    the two Va Tech Wabag O&M plants, Saharanpur 38 MLD and
    Muzaffarnagar old 32.5 MLD). Technology is blank for 9 plants.
15. **District aggregates that do not reconcile.** Ghaziabad capacity
    here is 535 MLD vs 531.5 MLD in the task brief (3.5 MLD
    unexplained); Gautam Buddh Nagar capacity here is 590 MLD vs 287
    MLD in the brief (unreconciled to any plant subset in the sources
    read). Plant rows are all individually sourced; the filing
    aggregates are quoted for context, not adopted.
16. **Verification finding — towns named in other layers but missing
    from people.csv (15 distinct names, no rows added).** Drains (9):
    Banat, Dasna, Jalalabad, Khatauli, Khekada, Kinauni, Ramala,
    Roorkee, Thana Bhawan. STPs (4): Banat, Bantikhera, Modinagar,
    Thanabhawan. Industries (3): Sahibabad, Surajpur, Tronica City.
    (Thana Bhawan / Thanabhawan are spelling variants of one place.)
    These are villages, localities and industrial areas, not Census
    towns in the people layer; Dasna and Modinagar were explicitly
    excluded from people.csv (outside 10 km, no Tier 2 justification),
    Roorkee is in Uttarakhand, and Sahibabad is a Yamuna-side locality.
    Listed here as a finding, not silently fixed.
17. **population.json towns: no urban agglomerations.** people.csv
    carries no urban-agglomeration column, so
    `urban_agglomeration_2011` is null for all 20 towns (Muzaffarnagar
    UA 495,543 and Meerut UA 1,424,908 appear only as prose in
    people_NOTES.md and were not entered). Town `source` is "Census of
    India 2011" — the underlying census named in every row's
    population_basis — not the Sabarmati build script's templated
    "Wikipedia '<town>', citing Census of India 2011", which would
    misattribute Hindon towns whose basis names another publisher
    (citypopulation.de, villageinfo.in, vill.co.in, onefivenine.com,
    mapsofindia.com).

## Yamuna overlap re-check (addendum, 27 Nov 2026, against the current Yamuna files)

The Yamuna audit landed at 04:00 PST, after some layer workers had
read the Yamuna files. Every flagged Hindon/Yamuna overlap was
re-checked against the CURRENT `data/yamuna/drains.csv` and
`data/yamuna/stps.csv` (read-only; nothing in `data/yamuna/` was
edited). Verified Yamuna counts: **56 drains (41 measured), 117 STPs
/ 5,476.56 MLD, 120 towns, 3 drain courses, 18 industry rows**;
Ganga drains now **588** (21 'UP — Yamuna' rows removed).

- **STP overlap (18 plants): all 18 mappings resolve to live Yamuna
  rows — no row-id correction was needed.** Hindon STP-UP-012→Yamuna
  STP-UP-028, 013→029, 014→030, 015→032, 016→031, 017→034, 018→033,
  019→036, 020→035, 021→037, 023→016, 024→015, 025→020, 026→019,
  027→021, 028→022, 029→017, 030→018 (capacities match in every case;
  the "74" vs "74.0" differences are formatting only). Two name
  differences are real but do not break the mapping: Yamuna
  STP-UP-036 is named "Ankur Vihar" (the Hindon row is "Loni
  Sadullabad 30 MLD" — Ankur Vihar is the Loni locality) and Yamuna
  STP-UP-037 is "Trans Delhi Signature City, Loni" (the Hindon row is
  "Tronica City Loni 5 MLD"). Both pairs agree on capacity, town and
  technology family.
- **Govindpuram capacity discrepancy persists:** Yamuna STP-UP-034
  still says 26 MLD; CPCB inventory Mar 2021, CPCB Dec 2023 and JJM
  Nov 2026 all say 56 MLD. Hindon uses 56 MLD. The Yamuna file's
  26 MLD still looks like an error there (not fixed here — the Yamuna
  file was read-only).
- **Loni Sadullabad technology discrepancy persists:** Yamuna says
  "MBR"; CPCB inventory Mar 2021 says "M.B.B.R". Hindon uses MBBR.
- **Sahibabad exclusion confirmed:** Shahdara Drain is present in the
  current Yamuna file (Delhi, measured, 521.85 MLD / 52.71 TPD,
  CPCB Dec 2023). Note the figure differs from the 111.81 MLD / BOD
  155 mg/l quoted in drains_NOTES.md, which is the older CPCB
  annexure figure for the Shahdara drain; the Yamuna audit now carries
  the Dec 2023 CPCB status-report figure (Sept 2023: 518.4; Dec 2023:
  521.85). The exclusion decision is unaffected — Sahibabad drains
  via Shahdara to the Yamuna — but the drains_NOTES.md Shahdara
  figure is stale relative to the current Yamuna file and is flagged
  here, not silently edited. Indirapuri and Banthala have no rows in
  either file (they discharge via Shahdara); their exclusion from
  Hindon is consistent.
- **ID collision confirmed against the current file:** the Yamuna file
  still occupies STP-UP-001…STP-UP-040, so all 35 Hindon ids collide
  (see gap 12).

## What is genuinely unavailable publicly

- Per-drain BOD for the 19 estimated drains (estimated at 250 mg/l)
  and for 28 unmeasured drains; per-plant effluent values except the
  8 Oct 2026 affidavit plants; TN/TP anywhere; FC series; real-time
  WQ; operator names for 33/35 plants; budgets for 29/35 plants;
  funds released for any plant; the 12 unnamed inspected plants; the
  100 micro-nalas as individual rows; any named Hindon drain course
  geometry; WorldPop corridor cross-check (file incomplete);
  urban-agglomeration populations per town in the people file.

## Validation performed

- All GeoJSON/CSV/JSON files parse; feature counts match CSV row
  counts exactly (76 / 35 / 25 / 20 / 13 / 0).
- No JSON booleans in any GeoJSON properties (all "True"/"False"/""
  strings, `featured` included).
- Every drain/STP/WQ row has `source` + `as_of`; industries rows have
  `source_name` + `as_of`; budgets rows have `budget_source_name` +
  `budget_as_of`; people rows have `mla_source` + `data_vintage`.
- Estimated drain BODs recomputed from flow × 0.25 and match exactly;
  measured drain BODs recomputed from flow × BOD / 1000 and match
  exactly (tolerance 0.01 TPD). Direct vs subsidiary measured totals
  recomputed: 25 direct 1,030.94 MLD / 203.61 TPD; 4 subsidiary
  53.95 MLD / 21.95 TPD.
- STP capacity sum 1,475.00 MLD; utilised 870.12 MLD (69.6% of the
  1,250.00 MLD assessed capacity; 28 plants with a figure, 7 without);
  district subtotals recomputed and match stps_NOTES.md; IDs unique;
  all coordinates in bounds (lat 8–37, lon 68–97); GeoJSON features
  match CSV rows by key and coordinates agree.
- stp_budgets.csv: exactly 35 rows joining 1:1 on stp_id; sanctioned
  sum ₹1,119.33 crore (6 disclosed).
- analysis.json numbers recomputed from the files by
  `work/build_analysis_hindon.py` and re-checked independently by
  `work/verify_hindon.py`: **68 checks passed, 0 failed**, 3 findings
  (the town cross-check, gap 16 above).
- population.json towns match people.csv row for row (20 towns, sum
  5,918,089); corridor values untouched (GHSL 10,505,559).
- River length 323.9 km and buffer area 4,439 km² from
  `work/river_stats.json` (24 ways, 1 chain, no gaps).

## Fixes made during assembly/verification

**None — no data file was edited.** Verification found zero
mechanical errors in the layer files (no wrong counts, no malformed
rows, no JSON parse failures), so there was nothing to fix. Two
NOTES-file inconsistencies were found and are flagged here rather
than silently edited, because they are documentation, not data rows:

- **stps_NOTES.md says "34 plants have a utilisation figure".** The
  files show **28** plants with a utilisation figure (29 operational
  minus Budhana 10 MLD, which has none) and 7 without (the 6
  under-construction plants plus Budhana). The assessed capacity
  (1,250.00 MLD) and utilisation (69.6%) in the same NOTES file are
  correct; only the "34 plants" count is wrong.
- **drains_NOTES.md quotes Shahdara Drain at 111.81 MLD / BOD
  155 mg/l.** The current Yamuna file carries 521.85 MLD / 52.71 TPD
  (CPCB Dec 2023). Different vintages of the same drain; the Hindon
  exclusion is unaffected.

## Wiring needed after review (NOT done — per the task)

- Add a `hindon` entry to the RIVERS registry in `app.js` (data folder
  `data/hindon/`).
- Extend `loadRiverData`'s `stp_budgets.csv` load (currently
  `if (river === 'yamuna')`) to Hindon.
- **Namespace STP ids by river before wiring** (gap 12): Hindon
  `STP-UP-001`…`STP-UP-035` collide with Yamuna `STP-UP-001`…`STP-UP-040`
  for different plants. Do not join the two files on `id` alone.
- The app loads `stps.geojson` for Hindon (Yamuna pattern), not the
  Ganga `stp_accountability.geojson`.
- Do not push to GitHub until reviewed.
