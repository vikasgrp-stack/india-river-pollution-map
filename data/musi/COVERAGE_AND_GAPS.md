# Musi dataset — coverage and gaps summary

Built 27 November 2026 for the India River Pollution Map
(https://india-river-pollution-map.vercel.app). Schemas match the Ganga,
Yamuna, Sabarmati, Hindon and Gomti datasets exactly (string booleans
"True"/"False"/"" in GeoJSON, town centroids for STP locations, measured
vs estimated loads kept separate, every row carries `source` + `as_of`).

## Files (17 data files + 9 NOTES files + COVERAGE_AND_GAPS.md + work/)

| File | Rows |
|---|---|
| drains.csv / drains.geojson | 14 |
| stps.csv / stps.geojson | 108 |
| water_quality.csv / water_quality.geojson | 12 |
| people.csv / people.geojson | 30 |
| stp_budgets.csv | 108 |
| industries.csv / industries.geojson | 5 |
| drain_courses.csv / drain_courses.geojson | 0 |
| musi_river.geojson | 1 line, 295.7 km |
| musi_corridor_buffer.geojson | 1 polygon, 5,646 km² |
| population.json | corridor + 30 towns |
| analysis.json | totals |

## Headline totals

- **River**: 295.7 km (OSM relation 11083180; published 250 km — the
  ~46 km gap is unresolved, see gap 1), Ananthagiri Hills, Vikarabad
  district, to the Krishna at Vadapally/Wazirabad, Nalgonda district.
  10 km corridor buffer 5,646 km².
- **Drains (14)**: 0 measured, 1 estimated, 13 unmeasured. The headline
  finding is that the Musi has **no measured drain load at all** — there
  is no CPCB drain-monitoring report for the Musi, so no drain anywhere
  has a published BOD. The single estimated row is Kukatpally nala,
  50 MLD → 12.5 TPD, and it is a Hussain Sagar feeder (subsidiary):
  it reaches the Musi only via the lake's surplus channel, I&D diverts
  much of its flow to STPs, and the 50 MLD is a published peak-hour
  excess rate, not a daily average — so 12.5 TPD is an upper bound,
  kept in a separate subtotal. Direct measured and direct estimated
  totals are both 0. Tapped: 0 fully, 6 partially, 8 untapped.
- **STPs (108)**: capacity **2,971.76 MLD** (Hyderabad town 84 plants /
  2,850.3 MLD dominates); 47 operational (1,879.46 MLD), 42 under
  construction (1,027.45 MLD — of which 39 AMRUT 2.0 HAM plants are
  972 MLD), 17 proposed (52.85 MLD), 2 not in operation (12.00 MLD).
  Utilised **1,364.44 MLD (72.7% of the 1,876.96 MLD assessed capacity;
  46 plants have a utilisation figure, 62 do not)**. **0 meet NGT, 0
  fail NGT, 108 not assessed; 0 meet MoEFCC, 0 fail, 108 not assessed**
  — entirely a data limit (see gap 5), not a finding. Largest plants:
  Amberpet 339 MLD, Nagole 320 MLD, Amberpet 212.5 MLD, Nagole 172 MLD,
  Fathenagar-I 133 MLD.
- **Water quality (12 stations)**: snapshots, not a series (see gap 7).
  Worst station: **Moosarambagh Bridge, Hyderabad (MUS-03) — highest
  annual BOD 44.0 mg/l (2019); CPCB Annexure I maximum 66.0 mg/l
  (~22× the ≤3 mg/l bathing limit)**; latest BOD 11.0 mg/l, DO 0.3
  mg/l (Nov 2021). Worst stretch: Bapughat to Rudravelly, Kasaniguda
  to Valigonda, max BOD 66.0 mg/l (CPCB, Nov 2022, Table 28). **DO
  was Nil at 4 of 12 stations in 2017–2019** (Bapughat, Moosarambagh,
  Nagole, Pratapasingaram); none nil in the latest year (lowest DO
  0.3 mg/l at five Hyderabad stations, Nov 2021). Highest faecal
  coliform (latest): Nagole 110 MPN/100 ml (Nov 2021) — below the 500
  desirable bathing limit. Priority I continuously since at least 2010.
- **Towns (30)**: Census 2011 population for all 30 (sum **7,894,946**);
  all 30 have a verified current MLA (17 BRS, 12 INC, 1 AIMIM;
  Telangana Assembly 2023; 23 Tier 1 MyNeta, 7 Tier 2 Telangana
  Legislature list). Hyderabad population 6,855,180 (GHMC M Corp.+OG,
  per the District Census Handbook — see gap 10).
- **Corridor population (GHSL 2020): 8,500,352** in the 10 km buffer
  (6,904 cells). WorldPop cross-check pending (see gap 9).
- **Budgets: 3 of 108 plants have any disclosed cost** — Peddacheruvu
  ₹74.81 cr, Miryalaguda Ramnagar ₹85.52 cr, Suryapet Nalla Cheruvu
  ₹118.00 cr; sanctioned **₹278.33 crore** combined. The other 105
  plants have no sanctioned cost, funds released/utilised, contractor,
  award date or overrun published. Funds released is blank for all 108.
  The ₹7,345.12 crore Musi rejuvenation project (G.O.Rt.No.664,
  09-07-2026; ADB ₹4,500 cr + state ₹2,845.12 cr; 21 km, Zones 1A/1B;
  tenders finalising Nov 2026, start targeted Jan 2027) has no per-STP
  allocation published, so it appears in the notes only, not on any
  budget row.
- **Industries**: 5 rows — 1 aggregate (**520 units, 9.65 MLD**
  effluent generation, TSPCB 15.09.2020 via NGT OA 426/2018 order
  22.02.2021) plus 4 CETP rows with capacities but no effluent figure.
  **Drain courses: 0** — none drawable (see gap 8).

## Sources (all public, all cited per row)

- TSPCB compliance report 19.06.2020, filed in NGT OA 426/2018 (order
  29.06.2020) — the only government source naming individual Musi
  drains (27 drains; 7 named for in-situ remediation); WQ annual
  values 2017–2020; total-coliform table.
- Telangana Monthly Progress Reports in NGT OA 673/2018 (NMCG),
  Jun 2025–Feb 2026 — STP inventory (Annex-I, 44 Hyderabad/GHMC
  metro plants + others), under-construction (Annex-II), AMRUT 2.0 HAM
  and SBM 2.0 programmes (Annex-III); Musi subset reconciles exactly
  with the state totals in the same MPR.
- CPCB National Inventory of Sewage Treatment Plants, March 2021
  (Telangana annexure) — STP capacity, technology, commissioning year.
- CPCB polluted river stretches reports (Nov 2022, Table 28 and
  Annexure I) — worst stretch, Priority I class, BOD maxima 2019 &
  2021.
- HMWSSB (2021) — Kukatpally nala ~155 MLD total flow; HMDA/JICA
  Hussain Sagar project + IJEAB 2018 inflow table (Kukatpally 70,
  Picket 6, Banjara 6, Balkapur 13 MLD); TSPCB report to NGT (Southern
  Zone), Sept 2020 — Kukatpally ~50 MLD peak-hour excess into the lake.
- G.O.Rt.No.664, MA&UD Dept, 09-07-2026 — ₹7,345.12 crore Musi
  rejuvenation / riverfront project (ADB + state).
- CPCB National Water Quality Monitoring Programme (NWMP) data via
  TSPCB — WQ stations; TGPCB via Hyderabad Mail, 2 Nov 2026 (Musi BOD
  9 mg/l, Bapughat–Wadapally) and CWC Aug 2026 (Valigonda DO 1.28 /
  BOD 10.94) — stretch-level later figures, notes only.
- Census of India 2011 (District Census Handbooks, incl. Hyderabad
  DCHB Part B) — town populations; MyNeta (ADR) Telangana 2023 winners
  list (Tier 1) + Telangana Legislature members list, Nov 2026
  (Tier 2) — MLAs.
- GHSL GHS-POP R2023A (2020) via the JRC AWS mirror — corridor
  population.
- OpenStreetMap relation 11083180 (via the OSM API; Overpass returned
  HTTP 406) — river line.

## Gaps left open (every one is stated in the relevant NOTES file too)

1. **River length: 295.7 km (OSM) vs 250 km published.** Wikipedia's
   infobox says 250 km; other published summaries say ~240 km; OSM's
   own waterwaymap.org grouping gives 214 km. The OSM relation counts
   the full meander (sinuosity ~1.49 vs ~199 km straight line) and may
   include headwater-stream length. Unresolved — the file reports
   295.7 km and states the published figures here rather than forcing
   a match. (The simplified line recomputes to 290.9 km by haversine;
   the 295.7 km is LAEA on the full line — a method difference, not a
   data error.)
2. **Zero measured drain load — no CPCB drain-monitoring report for
   the Musi exists.** Unlike the Hindon, no drain anywhere in the
   basin has a published BOD, so no measured load can ever be computed
   until drain-quality monitoring exists. The entire drain-load picture
   is one estimated upper-bound row (Kukatpally, 12.5 TPD) and 13
   unmeasured rows with no load at all.
3. **20 of the official 27 drains are unnamed** in any retrievable
   public source. The full list is presumably in the TSPCB Musi Action
   Plan (OA 673/2018 filing), which is not retrievable from CPCB/TSPCB
   sites from this VM (both return no response). No drain inventory at
   all exists for Nalgonda, Suryapet, Bhongir, Vikarabad, Ghatkesar,
   Bibinagar or Valigonda. Muriki nalas were deliberately not rowed
   (discharge point unverified).
4. **Kukatpally flow conflicts, unresolved.** 70 MLD (2018 JICA table)
   vs ~155 MLD (HMWSSB 2021); the 155 figure is corroborated by the
   100 MLD I&D capacity + ~50 MLD slippage in the TSPCB report, so 70
   is treated as the older vintage. The row load uses only the
   published ~50 MLD reaching flow. Hussain Sagar total inflow is also
   unresolved: 95 MLD (JICA table) vs 400 MLD (TSPCB Sept 2020) — not
   used, not reconciled.
5. **No per-plant NGT/MoEFCC grading anywhere.** Both compliance
   columns are blank on all 108 plants rather than guessed. The
   state's single Complied/Meeting flag is recorded per plant in
   stps_NOTES.md — including a direct conflict for Amberpet 339 MLD
   (Annex-I "Complied" vs Annex-IIIA: COD/BOD/F-Coli exceeding
   standards Nov 2025–Feb 2026). Technology is unpublished for **80
   of 108 plants**. Attapur-2 40 MLD (target Apr 2026) and the two
   Annex-II 31-05-2026 targets had passed by Nov 2026 with no newer
   status found. Nalgonda Arjalabavi 2.55 MLD: CPCB 2021 says under
   construction; the municipality says "not grounded" — recorded as
   proposed, conflict noted.
6. **Budgets: 105 of 108 undisclosed** — no sanctioned cost, funds
   released/utilised, contractor, award date or overrun for any of the
   105. Funds released is blank for all 108. The ₹7,345.12 crore
   rejuvenation has no per-STP allocation published. The only
   money-in-the-ground figures are the three disclosed sanctions
   (₹278.33 crore combined).
7. **No water-quality time series.** Per-year columns are
   non-comparable snapshots (TSPCB annual values 2017–2020, whose
   report never states mean vs max; Nov 2021 single-month grabs). No
   per-station values for 2014–2016 or 2022–2025; no pH before 2021;
   no faecal coliform before 2021 (only total coliform 2017–2020); no
   faecal streptococci or TN/TP anywhere; no real-time or API stations.
   CPCB Annexure I maxima (2019 & 2021 combined) cannot be split by
   year, so they are in wq_NOTES.md, not the per-year columns. The
   2019→2020 fall in annual BOD is a lockdown-period sampling artefact,
   noted as a one-off, not an improvement trend.
8. **No drain courses.** Nominatim has no entry for any named Musi
   nala (8 names searched, 0 hits); Overpass is unreachable from this
   VM (HTTP 406). Needs a working Overpass query, GHMC storm-water
   GIS, or the MRDCL drone survey — see drain_courses_NOTES.md.
9. **WorldPop cross-check pending** — data.worldpop.org does not serve
   HTTP range requests through this network (same failure as
   Sabarmati/Hindon/Gomti); the local India file
   (`../sabarmati/work/worldpop_ind_2020.tif`, 463,478,845 of
   1,650,056,866 bytes) is incomplete. Re-run
   `work/build_population_musi.py` once a complete copy is available.
   No WorldPop figure is quoted anywhere.
10. **Hyderabad population: 6,855,180 (DCHB) used; 6,993,262 not used.**
    The District Census Handbook gives GHMC M Corp.+OG as
    Hyderabad-district part 3,718,651 + Rangareddy part 3,136,529 =
    6,855,180, confirmed by exact district-total arithmetic. The
    6,993,262 figure (citypopulation.de) is not reproduced by the DCHB
    and was not used. Three wrong-place traps were corrected during the
    build (Nereducherla, Moinabad, Pedda Amberpet — see
    people_NOTES.md). Literacy was corrected from DCHB illiterates
    tables for Shankarpalli (72.79%), Mothkur (70.54%) and Dameracherla
    (62.77%).
11. **Towns: 28 inside the 10 km buffer + 2 Tier-2 district HQs
    outside it.** Bhongir (11.67 km) and Nalgonda (30.70 km) are
    included as district headquarters, not as buffer towns — stated in
    people_NOTES.md. Ananthagiri (the Musi source village) has no 2011
    population found anywhere and has no row. Moinabad has no separate
    2011 village population. Tellapur M/F/area/literacy were not found
    (Medak DCHB not consulted). Literacy blank for Jalpally and
    Tellapur; sex ratio blank for Tellapur; area blank for Pedda
    Amberpet OG and Tellapur.
12. **Industries: 2019–2020 vintage; CETP geography caveat.** JETL
    (Jeedimetla) and PETL (Patancheru) are geographically in
    Nakkavagu/Manjira drainage, but TSPCB counts them in the Musi
    watershed reporting, so they are rowed here with the caveat in
    industries_NOTES.md. CETP plant-gate coordinates are unpublished
    (locality centroids used). `source_url` is blank on industry rows
    (no verified canonical URL). Industries town values carry locality
    qualifiers ("Jeedimetla, Hyderabad", "Mallapur, Uppal") — accurate
    as locality names, not normalised to bare town names.
13. **MUS-12 is the Krishna at Wadapally** — the confluence reference
    point at the end of TSPCB's Musi monitoring run, not a Musi
    station. No station exists upstream of Osman Sagar, so no origin
    row was invented. Gandipet and Bheemaram have no 2021 data;
    Valigonda and Bheemaram have no 2017 data.
14. **Verification finding — towns named in other layers but missing
    from people.csv (13 STP towns, 4 industry towns; no rows added).**
    STPs (13): Alair, Chandur, Chityal, Choutuppal, Devarakonda,
    Haliya, Huzurnagar, Kodada, Nakrekal, Nandikonda, Neredcherla,
    Tirumalagiri, Yadagirigutta. Industries (4): Balanagar,
    "Jeedimetla, Hyderabad", "Mallapur, Uppal", Patancheru. These are
    basin towns outside the 10 km corridor (the STP layer covers the
    basin; the people layer covers the corridor) and industrial
    localities, not Census towns in the people layer. All drains towns
    exist in people.csv. Listed here as a finding, not silently fixed.
15. **STP id prefix is fresh (STP-MUS-001…108) — no collision** with
    any other river file. The Hindon/Yamuna STP-UP-### collision
    stands as a wiring-stage flag for those rivers only; the app must
    still namespace STP ids by river at wiring time.
16. **Verification fix made during assembly.** `work/verify_musi.py`
    found 43 of 108 stp_budgets rows with blank `budget_source_name`
    (the build script's default for unmatched plants). Fixed in the
    build script (`work/build_stps_musi.py`: default `bsrc` now the
    sources named in the row's own UNDISC note — Telangana MPR in NGT
    OA 673/2018 + CPCB National Inventory of STPs, Mar 2021) and the
    STP files rebuilt from it; totals unchanged (capacity 2,971.76,
    utilised 1,364.44, 72.7%). No sourced figure was changed by
    verification. The two worker-report figures that did not survive
    the file check are corrected here: technology is unpublished for
    **80** of 108 plants (not 30), and the MLA party split is **17 BRS
    / 12 INC / 1 AIMIM** (not 16 / 13 / 1).

## What is genuinely unavailable publicly

- Per-drain BOD for any Musi drain; per-drain flows for 13 of 14
  drains; the names of 20 of the 27 official drains; any named Musi
  drain course geometry; per-plant NGT/MoEFCC grading; per-plant
  effluent values; TN/TP anywhere; FC series; real-time WQ; operator
  names; budgets for 105/108 plants; funds released for any plant;
  technology for 80/108 plants; the TSPCB Musi Action Plan document
  itself; WorldPop corridor cross-check; 2011 populations for
  Ananthagiri and Moinabad.

## Validation performed

- All GeoJSON/CSV/JSON files parse; feature counts match CSV row
  counts exactly (14 / 108 / 12 / 30 / 5 / 0).
- No JSON booleans in any GeoJSON properties (all "True"/"False"/""
  strings, `featured` included).
- Every drain/STP/WQ row has `source` + `as_of`; industries rows have
  `source_name` + `as_of`; budgets rows have `budget_source_name` +
  `budget_as_of`; people rows have `mla_source` + `data_vintage`.
- Estimated drain BOD recomputed from flow × 0.25 and matches exactly;
  no measured drains exist to recompute.
- STP capacity sum 2,971.76 MLD; utilised 1,364.44 MLD (72.7% of the
  1,876.96 MLD assessed capacity; 46 plants with a figure, 62 without);
  operational-status split recomputed and matches stps_NOTES.md; IDs
  unique; all coordinates in bounds (lat 8–37, lon 68–97); GeoJSON
  features match CSV rows by key and coordinates agree.
- stp_budgets.csv: exactly 108 rows joining 1:1 on stp_id; sanctioned
  sum ₹278.33 crore (3 disclosed).
- analysis.json numbers recomputed from the files by
  `work/build_analysis_musi.py` and re-checked independently by
  `work/verify_musi.py`: **68 checks passed, 0 failed**, 2 findings
  (the town cross-check, gap 14 above).
- population.json towns match people.csv row for row (30 towns, sum
  7,894,946); corridor values untouched (GHSL 8,500,352).
- River length 295.7 km and buffer area 5,646 km² from
  `work/river_stats.json` (22 ways, 1 chain, no gaps).

## Wiring needed after review (NOT done — per the task)

- Add a `musi` entry to the RIVERS registry in `app.js` (data folder
  `data/musi/`).
- Extend `loadRiverData`'s `stp_budgets.csv` load (currently
  `if (river === 'yamuna')`) to Musi.
- The app loads `stps.geojson` for Musi (Yamuna pattern), not the
  Ganga `stp_accountability.geojson`.
- The Musi's measured-BOD headline is 0 — the wiring text should state
  plainly that no Musi drain has a published BOD, and lead with the
  estimated load (12.5 TPD, upper bound) and the 0-of-108 NGT
  compliance picture instead of letting the measured figure understate it.
- Do not push to GitHub until reviewed.
