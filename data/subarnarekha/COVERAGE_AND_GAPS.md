# Subarnarekha — Coverage and Gaps

Built Nov 28, 2026 (coordinator + 5 workers + assembly). Verified by
`work/verify_subarnarekha.py`. Data only: nothing wired into `app.js` /
`index.html`, nothing pushed, nothing uploaded.

## Headline totals

- **River:** 489.3 km OSM centreline (relation 330736, Piska/Nagri near
  Ranchi → Bay of Bengal near Kirtania), published ~395 km (+94.3 km,
  +23.9%, flagged in river_NOTES.md — the river meanders far more than
  the published smoothed figure; see "Traps caught"). 10 km corridor
  8,402 km²; **GHSL corridor population 7,118,127 (2020)**; WorldPop
  pending (remote read fails; local file incomplete — not faked).
- **Drains: 27** — 0 measured / 25 estimated / 2 unmeasured. Estimated
  178.50 MLD / 44.63 TPD (NEERI approximate flows × 250 mg/l
  raw-sewage BOD — an estimate, never presented as measured). Tapped 0
  / partial 0 / untapped 27 (no source states any drain is tapped —
  absence of evidence, flagged). Biggest by flow and load: East Plant
  Basti Drain, Jamshedpur, 30 MLD → 7.50 TPD. Groups: main stem 21,
  Kharkai 6.
- **STPs: 14 rows, 27 physical plants with a known count (lower bound),
  532.02 MLD** — 3 operational (89.02 MLD) / 2 under trial run
  (53 MLD) / 1 under construction (36 MLD) / 8 proposed (354 MLD).
  Utilised 69.98 MLD = 78.6% of operational capacity (derived from
  published percentages, not published MLD; the trial-run Ranchi
  Zone-1 plant adds 5.92 MLD, 75.90 MLD total with a published basis).
  **NGT 0 meet / 0 fail / 14 not assessed; MoEFCC 0 meet / 0 fail / 14
  not assessed** (no per-plant lab value published anywhere).
  Budgets: **1 of 14 disclosed, ₹255.15 crore** (Adityapur scheme
  total — STPs + network, 2020 vintage, not the STPs alone).
- **Water quality: 28 stations** (25 main stem + 3 tributaries).
  Worst by BOD: SUB-28 Harmu before meeting Subarnarekha 9.3 mg/l
  (2024 annual mean, tributary); worst on the main stem: SUB-01 Ring
  Road Bridge, Sembo, Nagri, 2.6 mg/l — every main-stem 2024 annual
  mean is within the 3 mg/l bathing limit. Worst by FC: SUB-24
  Lakhannath 9,200 MPN/100 ml median (n=3 only, range 140–920,000).
  Lowest DO: SUB-03 Hatia Road Bridge 2.9 mg/l annual minimum (whole
  2024 range 2.9–3.4 mg/l — never once reached 4 mg/l). Worst stretch:
  **Hatia Road Bridge, Ranchi to Ghatshila Bridge, Priority IV**
  (PRS 2025, max BOD 6.1 mg/l in 2022–23 at Namkum Road Bridge).
  0 stations with a genuine multi-year series; 28 snapshots only
  (2024).
- **Towns: 17**, Census 2011 sum 2,481,667 (Ranchi 1,073,427 = 43%,
  Jamshedpur 677,350 = 27%). **MLAs verified 17/17** — Jharkhand 2024
  (Ghatsila rows use the 2025 by-election winner), Odisha 2024,
  West Bengal 2026 (Gopiballavpur — the brief's "2021" is stale).
  Balasore excluded (see below).
- **Industries: 13 rows, 6 carry a figure, no basin total.** DERIVED
  discharge Tata Steel Main Works 11.3 MLD; REPORTED discharge
  Jamshedpur Region 92.743 MLD, Ranchi Region 5.5 MLD, Adityapur CETP
  0.045 MLD; REPORTED generation Jamshedpur city ~40 MLD; CAPACITY
  Tupudana CETP 3.5 MLD. Bases are never blended.
- **Drain courses: 0** (no published geometry for any drain).

## The finding

This is a paper-treatment river. Jamshedpur, the basin's industrial
core, reports 71.22 MLD of STP capacity at 80% utilisation on paper —
while the NGT's own record says the municipal body's 18 drains
discharge 122.05 MLD, all of it untreated, and its plants "are not
functioning". The 71.22 MLD is (mostly) the Tata Steel / JUSCO
township system, not the municipal system that discharges to the
river. Mango (30.24 MLD), Jugsalai (5.4 MLD) and Kapali
(unquantified) have no treatment at all; the Odisha and West Bengal
stretches have no municipal STP by state policy / absence; 354 of
the 532.02 MLD (66.5%) is proposed, including a single 265 MLD
Ranchi scheme still at inception-report stage. The river's 2024 BOD
annual means are all within the bathing limit on the main stem — the
story is the oxygen-poor Ranchi urban reach (SUB-03 never reached
4 mg/l DO in 2024), the sewage-laden Harmu tributary (9.3 and
7.6 mg/l), faecal counts with no Jharkhand data at all, and the
1 Apr 2026 mass fish kill at Babudih that the NGT is now seized of.

## Biggest gaps

1. **No per-drain BOD anywhere in the basin.** All 25 flowed drains
   are estimated at 250 mg/l. The NEERI reports say samples were to
   be collected and analysed as step (a) of the proposed work — if
   those results were ever published (NEERI DPRs, JUIDCO, or a later
   MPR), they would convert estimated rows to measured ones.
2. **At least 10 Jamshedpur drains and 4 Mango drains are counted but
   unnamed.** NEERI visited 8 (82 MLD); NGT OA 144/2023 counts 18
   (122.05 MLD); the Assembly reply counts 21 across Jamshedpur +
   Mango. The ULB drain-wise survey the NGT directed is the fix —
   if it was ever filed, it is not in the sources retrieved.
3. **No bacteriological data for any Jharkhand station — the biggest
   WQ gap.** 24 of 28 stations have no FC/FS/TC in NWMP 2024 (the
   bectological table contains no Jharkhand Subarnarekha station at
   all). The NGT case's bathing-fitness question cannot be answered
   from this file for Ranchi or Jamshedpur.
4. **No annual water-quality values for 2021–2023 for any station**
   (only PRS maxima, NOTES only) and no 2014 values; no monthly
   series — only 2024 annual means/medians, plus a 2012 snapshot
   (NOTES only) and a single-season 2026 Ranchi snapshot (NOTES
   only).
5. **No per-unit measured discharge to the river is published anywhere
   found** — every industrial volume is generation, capacity, a
   regional aggregate, or a derivation. Current JSPCB consents
   (ocmms.nic.in) for Tata Steel, Tata Motors, Tinplate and UCIL are
   the single most valuable next pull.
6. **The Jamshedpur 71.22 MLD aggregate has no published per-plant
   split:** two named plants (Bara 30 + Kharkai 10 = 40 MLD) leave
   ~31 MLD and one plant unexplained, and the 45 MLD JNAC STP's place
   inside or outside the aggregate is unknown. The 4.8 MLD collision
   (Ranchi 3 STPs vs Jamshedpur 11 PSTPs) is unresolved.
7. **The 92.743 vs 40 MLD industrial conflict is unresolved:** reported
   regional discharge is more than double reported city generation;
   the 92.743 figure is repeated verbatim in three MPRs while the
   industry count moves 141 → 149.
8. **No per-plant effluent lab values for ANY Subarnarekha STP** — NGT
   and MoEFCC compliance cannot be graded at all; the MPR's "40
   complying / 0 non-complying" statewide flag contradicts the NGT
   record and is recorded as an artefact, not a grade.
9. **No stations** on the ~55 km Chandil–Jamshedpur reach between
   Chandil Bridge and Before-Kharkai, between Ghatshila and Baharagora
   (~30 km), or on any tributary except Kharkai and Harmu. No named
   drains at all for Ghatshila, Muri, Chandil, Jhargram or the Odisha
   reach (Balasore).
10. **WorldPop cross-check pending** (remote read fails; local India file
    incomplete at 463,478,845 of 1,650,056,866 bytes).
11. **Post-2020/2023 status unverified:** the NEERI in-situ treatment
    proposals and the NGT's 15.04.2024 STP deadline have no verified
    outcome in the sources retrieved. If the Mango 1.2 MLD Phase One
    plant, the Jamshedpur 44 MLD STP, the Adityapur 36 MLD STPs or the
    31.5 MLD STP go live, tapped_status for the affected drains
    changes.
12. Town-level: Mango → Jugsalai (SC) and Dhalbhumgarh → Ghatsila (ST)
    MLA mappings rest on delimitation extent + block location, not a
    single explicit source (flagged in people_NOTES.md).

## Traps caught

- **The +23.9% length gap is real, not a chaining error.** OSM
  centreline 489.3 km vs published ~395 km. The river's sinuosity is
  extreme: the Ranchi-plateau way 263312115 runs 72.9 km for a
  37.2 km straight-line distance (1.96×), the lower estuary way
  44571449 runs 79.4 km for 48.1 km (1.65×), and even simplified at
  0.01° the line is 437.4 km — still above 395. The published figure
  measures a much smoother course. The line is validated against the
  WQ stations: 25 of 28 within 1 km, 18 within 100 m, in downstream
  order. (Periyar +6.9%, Narmada +5.4% — this river is the outlier.)
- **Balasore excluded — the big call.** It is on the Budhabalanga,
  NOT the Subarnarekha. The earlier working assumption (~12 km west
  of the river) was never measured and is WRONG: ~44 km straight-line
  to the nearest Subarnarekha reach. It fails the 10 km corridor test
  by a wide margin. DCHB figures are on record in people_NOTES.md if
  it is ever reinstated as a flagged non-river row.
- **West Bengal 2026 election:** the brief said 2021 MLAs, but West
  Bengal held its Assembly election in 2026 (polling 23 & 29 Apr
  2026, results 4 May 2026). Gopiballavpur uses the 2026 winner
  Rajesh Mahata (BJP), not the 2021 winner Khagendra Nath Mahata
  (AITC). Same pattern as Kerala/Assam 2026.
- **Ghatsila by-election 2025:** Ramdas Soren (JMM), 2024 winner, died
  15 Aug 2025; by-election 11 Nov 2025 won by Somesh Chandra Soren
  (JMM). The four Ghatsila rows use `mla_election_year` 2025, NOT
  2024.
- **Jaleswar MLA is BJD, not BJP; "Aswini", not "Ashwini"/"Aswani".**
- **Dhalbhumgarh pop 314 is Namulepa village** — the Dhalbhumgarh-block
  census unit is Palashbani 364062, pop 415.
- **Saraikela vs Seraikela:** the STPs worker used the MPR/district
  spelling "Saraikela" for STP-SUB-014; people.csv uses the Census
  town spelling "Seraikela". The assembly normalised the STP
  `town`/`plant_name` (stps.csv, stp_budgets.csv, stps.geojson) to
  "Seraikela" so the town join works — see "Assembly corrections".
  Source strings quoting the MPR keep "Saraikela".
- **Susungharia / Susangharia / Sunsungharia** — three spellings, one
  Tata Steel works drain; one row.
- **Jamshedpur 71.22 MLD is NOT "Jamshedpur's sewage is treated"** —
  see "The finding". The NGT contradiction is carried in the row's
  source string and in stps_NOTES.md judgement call #1, not resolved.
- **The 45 MLD JNAC STP gets no row of its own** — plausibly inside
  the 71.22 MLD aggregate; a separate row would double-count.
- **Mango 24.8 + 1.2 MLD are two rows with an overlap warning** — the
  532.02 MLD total may double-count up to 1.2 MLD.
- **The 44 vs 31.5 MLD Jamshedpur proposals are one row (44 MLD)** —
  two government sources agree on 44; the 31.5 MLD + Rs 72 crore is
  the newspaper-reported alternate, recorded at scheme level in
  stp_budgets_NOTES.md, NOT attributed to any budget row.
- **SUB-03 Hatia Road Bridge is misclassified in the NWMP 2024 table**
  (River=Damodar, Basin=Ganga) — a CPCB table error; the station
  name, coordinates and PRS annexures all agree it is Subarnarekha.
  Kept as Subarnarekha.
- **Uranium (Jaduguda) — the hard rule, applied.** UCIL rowed with NO
  effluent figure and NO health/radiation/incident claim, sourced
  only to JSPCB's NGT filing and UCIL/CPCB/AERB-class primary
  material. No press or activist claim about Jaduguda is used
  anywhere in the file.
- **HCL Moubhandar is closed (since 2019) but rowed** as a historical
  marker — same treatment Periyar gives HIL.
- **The 92.743 MLD regional figure is carried forward, not
  re-measured** (identical in three MPRs while the count moves).
- **HSM Drain, Jugsalai Nalla and Ram Mandir Nalla get NO drain rows**
  (receiving river unstated / zero-discharge condition, not a
  current discharge). **Harmu River is NOT rowed as a drain.**
- **Unverified lead figure NOT used:** the 0.61–2.85 mg/l JSPCB lead
  figure cited second-hand in the Acta Biology Forum 2026 paper —
  the JSPCB survey itself was not retrieved.
- **The 10.0 mg/l BOD is a 2019–21 maximum, not a current value:**
  D/S Jamshedpur's 2024 maximum was 3.0 mg/l and its 2024 mean
  2.4 mg/l. Do not quote 10.0 as the river's current BOD.
- **FC medians are thinly sampled:** Lakhannath 9,200 rests on n=3
  (range 140–920,000); do not compare it silently against Rajghat's
  n=9 median of 340. 2012 FC values are means, not medians — do not
  compare them against 2024 medians.
- **BOD readings are floored at 1.0** in NWMP 2024 — treat a 1.0
  minimum/mean as "≤1.0".
- **Kharkai folded in, not a separate dataset:** the 6 Adityapur drains
  are group "Kharkai" (Damodar Garga/Nalkari/Konar precedent);
  the Kharkai's 10 OSM ways are excluded from the river line as
  tributary ways.

## Overlaps

**None.** `grep -ri subarnarekha` over `data/ganga/` returns zero
matches (exit 1, re-verified at assembly). STP ids use the fresh
STP-SUB-001…014 prefix — no collision with any existing river.

## Assembly corrections (logged here)

- **STP-SUB-014 town/plant spelling normalised Saraikela →
  Seraikela** in `stps.csv`, `stp_budgets.csv` and `stps.geojson`
  (`town` and `plant_name` fields only) to match people.csv's Census
  town spelling so the town join works. The Nominatim
  `geocode_display_name` ("Saraikela, Seraikela-Kharsawan…") and the
  source strings quoting the MPR keep "Saraikela". No figure changed.
  (During this fix a first attempt truncated `stps.csv` to its header
  — a CRLF header-split bug in the fix script. The file was restored
  in full by re-running the worker's own `work/build_stps_subarnarekha.py`,
  whose printed totals (14 rows, 532.02 MLD, 3 operational / 89.02,
  utilised 69.98, 1 budget disclosed) match the independent recompute
  exactly; the fix was then re-applied correctly. No data was lost.)
- **River headwaters/mouth endpoints recorded as mapped, not as
  published:** OSM source end (85.2123E/23.3167N) sits ~3 km east of
  Wikipedia's source point (23.300N/85.183E); OSM mouth end
  (87.3658E/21.5674N) sits ~2.8 km west of Wikipedia's mouth point
  (21.555N/87.39194E). Both are documented in river_NOTES.md; the
  line was not extended by hand to the published points.
- **Centreline cross-check resolved three WQ ordering flags:** the
  river-km projection confirms SUB-03 → SUB-04 → SUB-05 in the
  Hatia cluster, SUB-10 before SUB-11, and SUB-24 Lakhannath before
  SUB-25 Rajghat — the WQ worker's geography/latitude-based ordering
  is right. Recorded in river_NOTES.md.
- `population.json` towns array was filled from `people.csv` (17 rows);
  corridor total unchanged (7,118,127).
- Two extra keys that would have broken the Periyar analysis.json
  structure (`worst_station_main_stem`, `trial_run_utilised_mld`) were
  removed during assembly; the information is carried in the section
  notes instead (main-stem worst SUB-01 2.6 mg/l; trial-run 5.92 MLD,
  75.90 MLD total with a published basis). The final analysis.json key
  set matches Periyar's exactly (modulo value-dependent Counter keys).

## Verification findings (verify_subarnarekha.py: 77 pass / 0 fail / 1 finding)

- Industries towns with no people.csv row (2): Gamharia, Jaduguda —
  industrial localities, not Census towns (Gamharia is the Tata
  Growth Shop locality near Adityapur; Jaduguda is the UCIL township
  spelling for the Jadugora area). No rows added silently.

No rows added silently anywhere; the Saraikela/Seraikela normalisation
above is the only cross-layer name change, and it is logged.

## Wiring notes (for the next worker)

- STP ids are STP-SUB (no collision); extend `loadRiverData`'s
  `stp_budgets.csv` load to Subarnarekha (1 of 14 rows disclosed).
- Industries have **no single effluent total** — do not sum the
  generation / capacity / estimate bases. The wiring text must lead
  with the Jamshedpur contradiction (71.22 MLD "operational" vs
  122.05 MLD untreated per the NGT record) and the zero-treatment
  towns, not with BOD means (all main-stem means within the bathing
  limit).
- WQ per-year columns are 2024 snapshots only; the per-year chart will
  show "—" with the caveat (same pattern as Cauvery 2009 / Periyar
  2024).
- The Jamshedpur 71.22 MLD "operational" row must not be presented as
  treated sewage (NGT finding in its source string).
- The 532.02 MLD STP total may double-count up to 1.2 MLD (Mango
  Phase One vs the 24.8 MLD Mango scheme) and rests on 354 MLD of
  proposals — quote it only with that caveat.
- The Rs 72 crore Jamshedpur figure describes money that was never
  made available for a plant that does not exist — it is NOT a
  sanctioned cost on any budget row.
- MLAs are Jharkhand 2024 / Odisha 2024 / West Bengal **2026** (plus the
  Ghatsila 2025 by-election); do not relabel any of them 2021.
- The river line is 489.3 km OSM vs 395 km published (+23.9%) — the
  gap is sinuosity, documented in river_NOTES.md; do not "correct"
  the line to 395 km.
- Balasore is excluded from the towns list (Budhabalanga, ~44 km from
  the river) — do not re-add it as a riverside town.
