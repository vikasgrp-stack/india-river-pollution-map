# Yamuna dataset — audit 27 Nov 2026 (re-pull)

Audit of the live Yamuna dataset in `data/yamuna/` (original build:
`~/workspace/yamuna-river-pollution-map/data/`, Nov 2026). The user noticed
the Yamuna side has far fewer data points than the Ganga side and asked for
a check that everything is correct and a proper re-pull. This file records
what the audit verified, what it found wrong, and what it fixed. The
re-pull work (towns expansion; drains/STPs/WQ/courses/industries/budgets)
is recorded in `work/towns_expansion/` and `work/repull/` (see
`COVERAGE_AND_GAPS.md` for the final counts).

## Verified correct (recomputed from the live files, 27 Nov 2026)

- **Drains: 50 rows** (38 measured, 2 estimated, 10 unmeasured).
  Measured flow **4,664.41 MLD**, measured BOD **358.42 TPD** — exact match
  to the NOTES. By state (measured BOD): Delhi **271.58**, Haryana 86.52,
  UP 0.32. Top 5: Najafgarh + Supplementary 111.77, Panipat 61.84,
  Shahdara 52.71, Sarita Vihar 24.45, Yamuna Nagar 23.98. Tapped 14,
  untapped 35, partially tapped 1. CSV and GeoJSON agree on all 50 rows
  (counts and coordinates).
- **STPs: 115 rows, capacity 5,226.56 MLD, 113 operational** (non-operational:
  Rithala Phase I, Firozabad 67 MLD). Utilisation 3,979.67 MLD = 76.1% of
  capacity. NGT-compliant **3** (Coronation Pillar New, Nilothi Phase II,
  Behrampur II) — outlet values re-checked against Annexure-II and all pass
  every NGT parameter including faecal coliform (Coronation Pillar New:
  BOD 8, COD 37, FC 49; Nilothi II: BOD 6, COD 34, FC 20; Behrampur II:
  BOD 4, COD 48, FC 20). MoEFCC-compliant 15; compliance null for 7.
  CSV and GeoJSON agree on all 115 rows.
- **Budgets: 2 disclosed, 36 partially disclosed, 77 undisclosed**;
  funds released/utilised 0 of 115; contractor named 0 of 115. The two
  disclosed figures were re-checked against the NMCG source text
  ("Namami Gange at a Glance", Jul 2020, pp. 37–40): Coronation Pillar
  318 MLD ₹515.07 crore and Pagal Baba 4 MLD ₹42.82 crore — both exact.
- **Water quality: 35 stations.** The 35 station names match the parsed
  Rajya Sabha Q.2649 annexure exactly (33 stations) + Asagarpur and
  Hasanpur from the NGT report Table 1. Spot-check: ISBT BOD 50.3 (2022)
  → 30.4 (2025); DO 2025 midpoint (0.3+4.2)/2 = 2.25; FC 960580 — all
  match the annexure parse. CSV and GeoJSON agree on all 35 rows.
- **Towns: 45 rows; 39 with a 2011 population, summing to 27,380,320**
  (matches the NOTES). MLA present for 44 of 45 (Delhi blank by design —
  NCT, 70 constituencies). `population.json` town list and `people.csv`
  agree exactly (45 towns, same figures, no diffs). CSV and GeoJSON agree
  on all 45 rows.
- **Corridor population: GHSL 36,588,118 vs WorldPop 34,326,101** (2020),
  buffer 23,347 km², centreline 1,504.4 km — matches the NOTES.
- **Drain courses: 2** (Najafgarh 114.51 km, Barapulla 2.76 km) with the
  documented OSM methods. **Industries: 4 plotted clusters** in the
  geojson + 1 aggregate row (189 GPIs) that exists only in the original
  build's `industries.csv` (no coordinates, correctly not plotted).
- No overlap between the Ganga and Yamuna **industries** (25 vs 4) or
  **drain courses** (20 vs 2). Prayagraj is the only town in both
  `people.csv` files — by design (confluence town, one card per river).

## Found wrong and fixed

### 1. DOUBLE COUNT — 21 drains in both the Ganga and Yamuna files (FIXED)

The CPCB Ganga drain inventory is a **basin** inventory: its 609 rows
include a 21-row "UP — Yamuna" section (Prayagraj 20, Fatehpur 1) for
drains that discharge into the Yamuna. Those same 21 rows were also in
`data/yamuna/drains.csv`, so on the combined map they were plotted twice
and counted twice: combined header read 670 drains for 649 unique drains,
and measured BOD was double-counted by 0.32 TPD (estimated by 41.16 TPD).
The Ganga file itself already labelled those rows `river` = "Yamuna".

**Fix (27 Nov 2026):** the 21 rows were removed from
`data/ganga/drains.csv` + `data/ganga/drains.geojson` and now live only
under the Yamuna, the river they discharge into. Removed rows preserved
verbatim in `data/ganga/work/yamuna_section_drains_removed_20261127.csv`
(reversible). See `data/ganga/drains_NOTES_addendum_20261127.md` for the
new Ganga totals and the app.js numbers that must change:
Ganga 609 → **588** drains (364 measured / 62 estimated / 162 unmeasured),
measured 14,083.31 MLD / **584.85 TPD**; combined **649** drains
(403 measured / 72 estimated / 174 unmeasured), measured BOD **954.07
t/day**. The CPCB published totals (609 rows, 14,097.48 MLD / 585.17 TPD)
still describe the full 609-row inventory; this file now holds the 588
rows that discharge to the Ganga or its other tributaries.

### 2. WRONG STATE — 5 Gurugram (Haryana) STPs filed as Uttar Pradesh (FIXED)

`Farrukhnagar` (3 MLD), `Hailly Mandi` (5.5 MLD), `Pataudi` (4.5 MLD),
`Behrampur I` (50 MLD) and `Behrampur II` (120 MLD) were filed with
`state` = "Uttar Pradesh" in `stps.csv`, `stps.geojson` and
`stp_budgets.csv`. The NGT report itself lists all five under
**"State: Haryana"** (Table 3 rows 62–66, Gurugram; Behrampur I/II
discharge to the Badshahpur drain, Gurugram; the report's compliance
narrative lists Behrampur I/II among the Haryana plants). Their
Nominatim geocodes (Gurugram, Haryana) were correct all along — the
state field was wrong, not the coordinates.

**Fix (27 Nov 2026):** state corrected to "Haryana" for all five rows
in all three files. State counts are now **Delhi 37, Haryana 41,
Uttar Pradesh 35, Himachal Pradesh 2** (was Haryana 36 / UP 40).
Capacity by state: Delhi 3,077.07, Haryana 890.10, UP 1,257.95, HP 1.44
MLD. Total capacity unchanged: 5,226.56 MLD. No app.js text states these
counts, so no app.js change is needed for this fix.

### 3. WQ NOTES year error — ISBT earliest BOD is 2022, not 2021 (FIXED in notes)

The original `wq_NOTES.md` "Key readings" line says "ISBT 50.3 (2021)".
The annexure has **no 2021 value for ISBT** (its series starts 2022);
50.3 is the 2022 annual mean. The data file is correct
(`bod_earliest_year` = 2022); only the NOTES prose was wrong. Same
applies to ITO (53.7 is 2022) and Wazirabad (8.5 is 2022, already
labelled correctly in the NOTES). Corrected here; the data is unchanged.

## Not errors (checked, left as-is)

- **Gocchi Drain (Ballabhgarh) is in the file.** An early grep suggested
  it was missing; it is row 50 in `drains.csv` (unmeasured, NGT Table 2:
  no flow Sept or Dec 2023), plotted at the Ballabhgarh centroid.
- **The 189-GPI aggregate industry row is not plotted.** It has no
  coordinates by design (CPCB publishes no per-unit locations); it lives
  in `industries.csv` (copied into the Vercel dataset by the re-pull).
  The 4 plotted clusters are the located records.
- **Prayagraj STPs stay in the Ganga file.** All 10 Prayagraj plants
  (including Numayadahi 50 MLD, which discharges to the Yamuna) are in
  the Ganga accountability file and excluded from the Yamuna file, to
  avoid double-counting. This is inconsistent with the drain rule
  (drains are assigned by receiving river) and is flagged as an open
  decision for the parent: moving Numayadahi alone to the Yamuna file
  would also move its budget/operator/party-attribution rows out of the
  Ganga accountability dataset (Ganga 145 → 144 plants, Yamuna 115 →
  116). Not moved unilaterally — see COVERAGE_AND_GAPS.md.
- **"63 drains were unmeasured" in the Ganga Data-tab text** (app.js)
  vs 64 estimated rows in the file (62 after the overlap fix) — a
  pre-existing app.js wording nit, flagged for the parent's wiring edit.

## Re-pull results (merged into the live files 27 Nov 2026)

Full detail in `work/repull/repull_NOTES.md` (build script
`work/repull/build_repull.py`).

- **Drains 50 → 56** (41 measured, 2 estimated, 13 unmeasured).
  Measured flow 4,664.41 → **4,961.64 MLD**, BOD 358.42 → **368.07 TPD**
  (+297.23 MLD / +9.65 TPD — exactly the CPCB 2026 figure). By state
  (measured BOD): Delhi 271.58 unchanged, Haryana 86.52 → 96.17, UP 0.32
  unchanged. New rows: Budhiya Nala (Faridabad, 152.1 MLD / 4.715 TPD),
  Alipur Drain (Faridabad, 44.13 / 1.5), Dhanaura Escape (Karnal, 101 /
  3.434) — all measured, from a CPCB reply to an RTI (joint CPCB–HSPCB
  pre-monsoon inspection 15–23 Apr 2026, reported PTI/Times of India
  18 Nov 2026); Drain No. 2 (Panipat, unmeasured, blocked/stagnant);
  Moat Drain (Vijay Ghat) and Tehkhand Drain (Delhi, unmeasured, tapped
  per NGT order 16 Feb 2023). All 25 NGT Table 4 rows re-verified
  (flow/BOD/COD match exactly). Drain No. 8 deliberately excluded — it
  is Delhi's potable-water channel (nil flow), not a wastewater drain.
- **STPs 115 → 117, capacity 5,226.56 → 5,476.56 MLD**, 113 operational,
  3 NGT-compliant (new rows blank/not assessed). New rows: Rithala New
  STP 159 MLD (₹509.54 cr) and Sen Nursing Home Drain Outfall STP
  91 MLD (₹362.95 cr), NMCG empowered committee 12 Nov 2026 (The
  Tribune 20 Nov 2026; no PIB release found). IDs STP-DL-NEW-001/002,
  non-operational, NULL geometry, `data_status` "approved" (new enum
  value — app.js does not branch on STP data_status; the card shows the
  operational_status badge, so this is safe). The 5-row Haryana state
  fix from the audit is in the merged baseline.
- **Budgets 115 → 117 rows: 4 disclosed / 36 partially / 77
  undisclosed.** The 2 new plants' sanctioned costs are disclosed.
  10 rows' project status → completed (Okhla Ph I/III/IV/V/VI, Rithala
  Ph I, Kondli Ph I/II/III, actual_completion 2026-10, JICA press
  release 22 Oct 2026 — new 564 MLD Okhla WWTP inaugurated; JICA's
  184 vs 182 MLD Rithala and 205 vs 205.3 MLD Kondli noted in the rows;
  Coronation Pillar New → completed, no date, NMCG newsletter Feb–Apr
  2022). The `status` column is PROJECT status, so all rows sharing the
  Okhla project (including Ph V/VI, which the new plant does not
  replace) take the completed status — the row notes explain this.
  Funds released/utilised still 0 of 117; contractor still 0 of 117.
  The 564 MLD Okhla plant was NOT added as a new STP row — it replaces
  Phases I–IV; adding it would double-count capacity.
- **Water quality: 35, unchanged** — all 159 year-cells re-verified
  against the RSQ annexure + NGT Table 1, 0 mismatches. Files are
  byte-identical to the pre-audit live files.
- **Drain courses 2 → 3.** Najafgarh extended 114.51 → **122.48 km**
  via OSM way 1036479526 "Sahibi River" (alt_name "Najafgarh Nallah"),
  ending 0.17 km from the Yamuna centreline (the drains.csv point stays
  at the Wazirabad station, ~2.7 km north of the OSM mouth — a deliberate
  original choice, noted). **Shahdara Drain added, 12.54 km,
  `course_status` "approximate"** (unnamed OSM waterway=drain ways
  76702782 + 31395303, Shahdara → Mayur Vihar → Kalindi Kunj, ending
  0.60 km from the centreline at the known outfall area — corroborated
  by the "Okhla after Shahdara Drain" WQ station sitting just downstream
  of the confluence). The ways' tags were re-checked live (both
  `waterway=drain`, unnamed); no satellite-imagery check was possible
  from this VM, so the course stays marked approximate and the notes say
  a visual check is still wanted.
- **Industries 5 rows / 4 plotted → 18 rows / 17 plotted.** All 13
  Delhi CETPs added as individual rows (Delhi Dept of Industries
  capacities sum exactly 212.3 MLD; Feb 2026 DPCC treated flows where
  published — 7 of 13 have a flow figure, totalling 19.36 MLD; 4 failed
  norms: Naraina, Badli, GT Karnal Road, Lawrence Road). Coordinates are
  industrial-area centroids (SMA is an Azadpur metro proxy — no
  Nominatim hit for the estate; Mayapuri/Okhla are locality centroids).
  The 189-GPI aggregate row stays unplotted (no location).
  **Panipat cluster row corrected:** drain attribution changed from
  "Drain No. 6" (13.45 MLD, Sonipat) to "Panipat Drain" (858.88 MLD,
  61.84 TPD). The same conflation exists in the Panipat town row's
  notes in `people.csv` ("Panipat Drain No. 6") — flagged to the towns
  workstream to fix in the rebuilt file.
- **Budgets source note:** no post-2020 per-plant budget disclosure was
  found beyond the two new plants and the JICA inauguration statuses.

## Sources re-checked in this audit

- CPCB Status Report in OA No. 06/2012, 06.12.2023 (NGT): Tables 1, 2,
  4; Table 3; Table 5; Annexure-II Table 2 — raw PDF in
  `~/workspace/yamuna-river-pollution-map/data/raw/cpcb_ngt_yamuna_2023.pdf`,
  text dump in `work/ngt_text.txt`.
- Rajya Sabha Unstarred Q. 2649 (answered 16.03.2026), annexure "Water
  Quality Data of River Yamuna During 2021-2025" — raw PDF + parsed
  tables in `work/rsq2649_tables.json`, `work/wq_parsed.json`.
- CPCB National Inventory of STPs, March 2021 (plant list, capacities).
- NMCG, "Namami Gange at a Glance", 31 July 2020, Yamuna project tables
  pp. 37–40 — raw PDF in `raw/nmcg_at_a_glance_2020.pdf`, text in
  `work/nmcg_glance_p37_48.txt`.
- CPCB Pre-Monsoon 2023 drain inventory (Ganga file QA totals).

## Towns expansion — merged 27 Nov 2026 (work/towns_expansion/)

The towns workstream rebuilt the people layer the Ganga v2 way: every
Census 2011 town (statutory + census town) in Uttarakhand, HP, Haryana,
Delhi and UP whose centre falls inside the 10 km corridor buffer, plus the
19 existing Tier 2 towns outside it. Deliverables in
`work/towns_expansion/`: `people_new.csv` + `people_new.geojson`,
`people_NOTES_addendum.md`, `build_people_new.py` (reproducible),
`CORRECTIONS_LOG.md`. Merged into the live `people.csv`/`people.geojson`
after verification (see below); the addendum was also copied to
`people_NOTES_addendum_20261127.md`.

- **Towns 45 → 120** (75 new: UP 68, Haryana 5, Uttarakhand 2). Corridor
  town population (sum of town populations, 2011) **28,665,980** — old 45:
  27,246,277; new 75: 1,419,703. Blank population: 5 (Bateswar, Hanuman
  Chatti, Kalsi, Naugaon, Yamunotri); **Gokul filled, 4,916**. Blank MLA:
  Delhi only. Featured: the same 13.
- **182 corrections to the old 45** (CORRECTIONS_LOG.md): population 13,
  literacy 35, sex ratio 32, urban_pct 22, mla_source 10, mla_name 6,
  density 7, area_km2 1, notes (population) 2, notes (distance) 19,
  notes (drain name) 1. Substantive: Mathura 441,894 → 349,909 (old
  figure was the UA, new is the NPP town row); Ghaziabad 1,729,000 →
  1,648,643 (Wikipedia provisional → MC final); Gharaunda and Nilokheri
  old figures were 2001, now 2011; Gannaur/Goverdhan/Asandh literacy was
  wrong by spelling (PI rows missed); Sonipat/Karnal district urban
  shares were wrong in v1 (22.17% → 31.27%, 26.00% → 30.21%).
  Livelihoods for all 45 upgraded from qualitative-only to the
  4-category district worker shares.
- **Parent correction applied:** the Panipat town notes now say "Panipat
  Drain (858.88 MLD, 61.84 TPD BOD)" (was "Panipat Drain No. 6").
- **Reviewer fix (not in the worker's delivery): Prayagraj population.**
  The worker changed Prayagraj 1,112,544 → 1,168,385 (populationindia.com
  M Corp + OG town row) with area 365.00 sq km — but Prayagraj is the one
  town in both river files, and the Ganga file uses the Municipal
  Corporation within its 2011 limits (1,112,544, 82 sq km; the 365 sq km
  is the expanded 2020 boundary). The row was reverted to the Ganga
  figure (pop 1,112,544, area 82, density 13,568, literacy 84.8, SR 853)
  in `build_people_new.py` (Prayagraj override) and the files rebuilt;
  the rebuild was deterministic (only the Prayagraj row changed) and the
  CORRECTIONS_LOG now holds a single clean dated section (182 rows).
  The other six towns in both files (Allahabad Cantonment, Arail Uparhar,
  Baswar, Chak Imam Ali, Jhusi, Jhusi Kohna) already matched the Ganga
  figures exactly.
- **Verification by the reviewer before merging:** schema identical (23
  columns); CSV rows = GeoJSON features = 120; all 45 old towns present;
  featured exactly 13; blank population only the 5 expected; blank MLA
  Delhi only; all livelihoods sum to 100; all densities = pop/area;
  CSV/GeoJSON match on every field; no buffer violations (shapely test
  against `yamuna_corridor_buffer.geojson`); spot-checked new-town
  distances (Kundli 9.79 km, Gangoh 9.61, Jhinjhana 9.98, Nakur ~9 km)
  and MLA winners (Kairana Nahid Hasan SP 2022; Gangoh Kirat Singh BJP;
  Chhaprauli Ajay Kumar RLD; Kundli → Rai, Krishna Gahlawat BJP 2024;
  Tilpat → Badkhal, Dhanesh Adlakha BJP 2024; Jagadhri, Akram Khan INC
  2024; Vikasnagar, Munna Singh Chauhan BJP 2022).
- **Bugs the worker found and fixed during validation:** Agra/Mathura
  slug collisions (PI slug `agra` is the Cantonment row 53,053, not the
  city 1,585,704; same for Mathura CB vs NPP); three old towns missed
  their PI rows by spelling; Jhinjhana AC conflict resolved to Thana
  Bhawan (Ashraf Ali Khan, RLD) per the ECI Delimitation Order 2008.
- **Still unavailable / known gaps:** 31 Census 2011 towns have no
  coordinates found (Nominatim/Wikidata/Wikipedia/Maps of India all
  failed) and could not be buffer-tested — several Prayagraj ones are
  very likely inside the buffer, so the true count is above 120.
  Dakpathar/Ballabhgarh have no PI town row (v1 figures kept, noted).
  Rampura (Jalaun) has no PI town row (pop from citypopulation.de).
  Jhusi/Jhusi Kohna AC (Phaphamau) flagged for ECI-schedule
  confirmation. 19 new + 6 old towns have medium-confidence AC
  mappings, flagged in notes. Old rows' areas (Agra 121, Mathura 39,
  etc.) are carried from v1 Wikipedia infoboxes, not independently
  re-verified.


## Post-audit correction — Govindpuram capacity (2026-11-27)

- **Govindpuram STP (STP-UP-034) capacity 26.0 → 56.0 MLD.** The audit had read 26.0 from CPCB Status Report OA 06/2012 (NGT), Dec 2023, Table 5. The Hindon build flagged the discrepancy; a head-to-head check found 56 MLD corroborated three ways: JJM UP portal, Existing STP Details (Nov 2026, capacity 56.00, utilisation 15.00, compliant, Development Authority) in two separate crawls; GDA e-procurement tender for a 56 MLD Govindpuram STP pumping station (deadline 18 Dec 2026); CPCB National Inventory of STPs Mar 2021 (technology SBR, commissioned 2014). Corrected in stps.csv, stps.geojson and stp_budgets.csv.
- **Knock-on figures:** Yamuna total designed capacity 5,476.56 → **5,506.56 MLD**; utilisation 3,979.67 of 5,506.56 = **72.3%** (was 72.7%); app.js KPI and method paragraph updated accordingly. Utilised figure 12.38 MLD for Govindpuram kept (Dec 2023 vintage, as sourced).
- **Loni technology — no correction needed.** The Hindon report flagged 'MBR' (Yamuna file) vs 'MBBR' (CPCB 2021), but the Hindon file itself records the 5 MLD Tronica City / Trans Delhi Signature City plant as MBR (CPCB 2021, commissioned 2019) — both files agree. The 30 MLD MBBR plant at Loni (Triveni case study, UP Jal Nigam) is a different plant.
