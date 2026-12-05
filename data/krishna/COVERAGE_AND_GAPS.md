# Krishna dataset — coverage and gaps summary

Built 27 November 2026 for the India River Pollution Map
(https://india-river-pollution-map.vercel.app). Schemas match the Ganga,
Yamuna, Sabarmati, Hindon, Gomti, Musi, Chambal and Damodar datasets
exactly (string booleans "True"/"False"/"" in GeoJSON, town centroids for
STP locations, measured vs estimated loads kept separate, every row
carries `source` + `as_of`).

## Files (17 data files + 9 NOTES files + COVERAGE_AND_GAPS.md + work/)

| File | Rows |
|---|---|
| drains.csv / drains.geojson | 36 |
| stps.csv / stps.geojson | 73 |
| water_quality.csv / water_quality.geojson | 35 |
| people.csv / people.geojson | 42 |
| stp_budgets.csv | 73 |
| industries.csv / industries.geojson | 8 |
| drain_courses.csv / drain_courses.geojson | 0 |
| krishna_river.geojson | 1 line, 1,362.9 km |
| krishna_corridor_buffer.geojson | 1 polygon, 23,926 km² |
| population.json | corridor + 42 towns |
| analysis.json | totals |

## Headline totals

- **River**: 1,362.9 km (OSM relation 337204; published ~1,400 km — the
  ~37 km gap is unresolved, see gap 12), Mahabaleshwar, Maharashtra to
  the Bay of Bengal near Hamsaladeevi, Andhra Pradesh. 10 km corridor
  buffer 23,926 km².
- **Drains (36)**: 28 measured, 0 estimated, 8 unmeasured. Measured
  total **100.10 MLD / 3.18 TPD** — all 28 measured drains are in
  Maharashtra, from the MPCB 2019 action plan Tables 8 & 9, the only
  per-drain flow+BOD table found for the whole basin. Biggest: Sheri
  Nalla, Sangli 27 MLD → 0.89 TPD (BOD avg 33 mg/l). No drain has a
  published flow without a BOD, so the 250 mg/l estimation method was
  never invoked. Tapped: 0 fully, 0 partially, 36 untapped.
- **STPs (73 rows, 79 physical plants)**: capacity **631.77 MLD**
  (Maharashtra 165.30 / 19 rows, Karnataka 14.32 / 3, Telangana 66.00 /
  17, Andhra Pradesh 386.15 / 34); 28 operational (220.95 MLD) / 18
  under construction (236.90) / 23 proposed (141.62) / 4 not in
  operation (32.30). Utilised **196.38 MLD (88.9% of operational
  capacity; all 28 operational plants have a figure)**. **NGT: 0 meet /
  0 fail / 73 not assessed** — no per-parameter lab evidence exists for
  any plant, so no NGT grading was possible anywhere. **MoEFCC: 23 meet
  / 2 fail (Karad 12.5, Sangli Miraj 9) / 48 not assessed** — all 23
  "meet" grades rest on a single self-reported state-return flag,
  flagged as a data artefact (same treatment as Chambal's 36 MP
  plants). Budgets: **1 of 73 disclosed, ₹14.89 crore** (Vijayawada
  Jakkampudi APTIDCO I–IV, 3.3 MLD, AMRUT list, Project Completed);
  funds released blank on all 73.
- **Water quality (35 stations)**: worst by BOD **KRI-04
  Krishna-Venna Sangam, Mahuli — 4.3 mg/l annual mean, 2024** (CPCB
  NWMP 2024, n=12). Highest BOD maximum anywhere: 17 mg/l at Asangi
  (PRS 2025, 2022–2023 window). Worst by FC: five Karnataka stations
  tied at FC median **920 MPN/100 ml, 2024** (Ankali Bridge, U/S
  Ugarkhurd, Almatti Dam, D/S Alamatti, D/S Narayanpura) — 920 is very
  likely an MPN reporting cap, flagged as "≥920" in wq_NOTES.md.
  Highest single snapshot: FC 1,840 at D/S Alamatti and D/S
  Narayanpura, Mar 2023 (KSPCB). Lowest DO minimum: 4.2 mg/l at D/S
  Narayanpura (2024). Worst stretch by FC: Karnataka Ankali Bridge →
  D/S Narayanpura Dam (KRI-10…KRI-15). PRS 2025: Karnataka
  Ankali→Devasagar Priority III; Maharashtra Ganpati Ghat→Kurundwad
  Priority IV; Telangana Gadwal→Wadapally Priority III; Andhra Pradesh
  Amravathi→Hamsaladeevi delisted in 2025. Years are honestly
  non-comparable snapshots, NOT a series — `bod_trend` blank for all 35.
- **Towns (42)**: 34 Tier 1 (≤10 km) + 8 Tier 2 district HQs; Census
  2011 sum **4,250,273** (38 towns with a figure); MLAs verified
  **42/42** (36 Tier 1 MyNeta, 6 Tier 2 ECI). Featured = 6 (Vijayawada,
  Sangli, Kurnool, Suryapet, Karad, Satara).
- **Corridor population (GHSL 2020): 9,476,354** (29,173 cells);
  WorldPop cross-check pending honestly (remote read failed, local
  India file incomplete at 463 MB of 1.65 GB — no figure faked).
- **Industries (8 rows)**: 1 row carries an effluent figure — MPCB
  June 2019 Sangli-district aggregate, **9.818 MLD GENERATION basis**
  (131 units). No basin-wide industrial effluent total exists in any
  source found. **Drain courses: 0.**

## Gaps (numbered)

1. **Suryapet FC 160,000 (CWC Aug 2026) NOT retrievable from the
   bulletin itself.** The figure (Krishna at Suryapet, 160,000 MPN/100
   ml, 320× the 500 benchmark, up >1,600% from June ~9,200) is
   reported by secondary sources only (Trity Enviro 26 Oct 2026,
   ToI/NewsPoint, News Anek) — the CWC monthly bulletin itself could
   not be found. It is in wq_NOTES.md only as unverified, NOT in the
   CSV. Discrepancies flagged: brief says ~9,600 in 2025, Trity says
   ~9,200 in June 2026; Bharat Horizon reported 9,200 as *total*
   coliform, not faecal. The Vijayawada contrast is recorded honestly:
   CPCB 2024 FC median at Vijayawada itself is 14 (15 in Jan 2025) —
   different stations, both can be true.
2. **No per-drain data at all downstream of Sangli.** Vijayawada
   (~157 MLD sewage), Kurnool, Amaravati, Tadepalli, Macherla,
   Jaggayyapet, Avanigadda, Nagayalanka are all named in NGT OA
   27/2016 as Krishna polluters, yet not one named drain with a flow
   exists for any of them in any public source found. Most likely
   closers: the APPCB/VMC per-outfall list and the Kurnool AMRUT DPR
   (₹150.11 cr diversion scheme).
3. **Kurnool's 14 Tungabhadra outfalls unnamed** (14 identified, 5
   intercepted, 0 named — NGT OA 13/2021).
4. **No TN/TP or per-plant effluent values for any plant** — NGT
   grading impossible for all 73 plants; all compliance is
   single-flag.
5. **Technology blank for 44 of 73 plants; no operator names for any
   of the 73 rows.**
6. **Budgets: 72 of 73 undisclosed.** Scheme money exists but is
   un-split: Kurnool ₹131.84 cr AMRUT 2.0, Vijayawada ₹89.65 cr +
   ₹47.3 cr upgradations, AP small-ULB ₹1,372.68 cr, TG SBM ₹3,769.34
   cr — all in stp_budgets_NOTES.md, none attributed to a plant.
7. **Telangana has no operational Krishna STP at all** (17 SBM 2.0
   proposals, tenders drew no bidders 3×); **Guntur has no operational
   STP at all** (124.50 MLD, all under construction / not in
   operation, due Mar 2026).
8. **WQ: no per-station values for 2014–2022 except PRS maxima; no
   2025 values for the 18 Karnataka/Maharashtra stations; no FS for 5
   stations; no single pH value for 2024 (min–max only); no NWMP
   station upstream of Wai (Mahabaleshwar reach unmonitored); the
   cKrishna/NIT Warangal 2024 basin profile was not mined for station
   numbers; the KSPCB Mar-2023 PDF could not be saved into raw/
   (server returns empty reply — values verified by direct read, URL
   recorded in NOTES).**
9. **Vijayawada flip:** CPCB 2021 graded all seven plants "Partially
   comply… except BOD" (utilised 13.5–39.5); AP MPR Jan 2025 grades
   them "Complied" with utilised exactly equal to capacity at all
   seven (130/130 MLD). Freshest source used, but the 100%-everywhere
   utilisation is implausible and needs APPCB lab data to re-grade.
   Karad, Hanumannagar and Narasaraopet also flipped between vintages.
10. **Towns:** 4 towns have no 2011 population figure (Kirloskarwadi,
    Kupwad, Kudalasangama, Amaravati); 13 towns have no area figure;
    Nandyal excluded by the method (59.62 km, sits on the Kunderu,
    not the Krishna main stem) despite being task-named — widening the
    buffer for it would be a scope change, not a data correction;
    Gadwal MLA party conflict (BRS per MyNeta 2023 vs INC per
    Wikipedia — likely a later switch; election result stands);
    medium-confidence constituency assignments flagged in row notes
    (Kupwad → Sangli AC, Madhavnagar → Miraj AC, Malkapur → Karad
    South AC).
11. **Industries:** no Telangana/AP PCB industrial aggregate for the
    Krishna main stem was locatable; no current discharge volumes for
    Harihar Polyfibres or the two Vijayapuri North units; the KSPCB
    plan's Terdal population (5,548) contradicts Census 2011 (26,088)
    — 26,088 used and flagged.
12. **River length unresolved:** OSM 1,362.9 km vs published ~1,400 km
    (Krishna RAG 2024; KSPCB says "almost 1,300 km"). Delta: built
    mouth is the eastern distributary; three western-distributary
    main_stream ways excluded (branch mid-way, 1.1–4.5 km apart, ~27 km
    gap to the main-chain end; no connectors invented). The towns
    worker's centreline file concatenates all four delta chains with
    straight segments including a ~27 km jump — the river file is
    main-stem only, which is correct.
13. **WorldPop pending** (see population section above).
14. **Guntathippa drain deliberately excluded**: it discharges into the
    Ryves canal, a distributary taking water *out* of the Krishna; no
    source shows the canal rejoining the main stem, so its sewage
    can't be shown to reach the Krishna. It carries a current published
    BOD (10.2–18.0 mg/l, 2024) and should be added as group "Ryves
    canal" if the canal's tail-end confluence is ever verified.
    Gadwal is a documented non-discharge (NGT OA 27/2016: sewage
    stagnates ~4 km from the river) — correctly no row, not a gap.
15. **Tributaries Bhima, Tungabhadra, Manjira, Dindi, Koyna,
    Panchganga, Kundu, Munneru, Palleru**: no named drains found for
    any. Only tributary-path drain row is Ranmala Nalla (group Venna
    → Krishna at Karad).

## Overlaps

- **Musi:** checked read-only against data/musi/. No Musi drain at or
  near the Wadapally/Wazirabad confluence; no shared STP. Waddepalle
  (Musi confluence, 2.0 MLD proposed) is NOT in the Musi file, so it
  sits here (STP-KRI-030); Suryapet stays only in the Musi file. The
  Musi file was not edited. Future Krishna/Musi wiring must namespace
  ids by river (Krishna uses STP-KRI-001…073; Musi uses STP-MUS-001…108
  — no collision).
- **Ganga:** no overlap (Krishna flows to the Bay of Bengal, not the
  Ganga basin).
- **Hanuman Ghat Drain note (from Gomti):** same-name drains exist on
  other rivers; the Krishna file has no "Hanuman Ghat Drain" row.

## Assembly corrections (logged here, not hidden)

1. **Physical plant count 78 → 79 (coordinator, at assembly).** The
   STP worker's NOTES said "3 grouped rows, 8 physical plants" and 78
   total, but the three grouped rows cover 2 + 3 + 4 = 9 plants
   (Bhoothpur 2, Kurnool 3, Jakkampudi I–IV 4). Fixed in
   stps_NOTES.md (heading + paragraph) and in analysis.json (79).
   No sourced figure changed.
2. **Population towns reconciled:** worker 4's population.json was
   built on a provisional 17-town list (people.csv did not exist
   yet). Re-ran work/build_population_krishna.py after people.csv
   landed — corridor total unchanged (9,476,354), towns now 42 from
   people.csv.
3. **Sangli geocode trap:** Nominatim's first "Sangli" hit (17.1727N)
   is 21 km from the river. The towns worker caught it and used the
   corrected Wikipedia coordinate (16.8524N, 0.66 km); Sangli is
   correctly in people.csv. (Worker 4's provisional candidate list had
   used the wrong hit — superseded by the re-run in item 2.)

## Verification

`work/verify_krishna.py` exits 0 — **61 passed, 0 failed, 3
findings** (towns named in drains/STPs/industries with no people.csv
row — villages/localities/industrial areas, e.g. Miraj, Jamakhandi,
Nandyal, Bhoothpur, Waddepalle — listed as findings, no rows added).
CSV↔GeoJSON counts match on all six layers; all headers byte-identical
to Chambal; all drain BODs recompute; all analysis.json figures
recompute from the files; no JSON booleans; all coordinates inside
India; every row carries source + as_of.
