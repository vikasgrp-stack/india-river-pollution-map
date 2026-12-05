# Bharathapuzha — Coverage and Gaps

SHORT entry, built 2026-11-29. Second wave, rank 5 (last of the second
wave; Chaliyar deprioritised). The drain layer is empty by design: no
named drain with a published flow exists in any public source checked.

## Headline totals

- **River:** OSM relation 20748018, centreline 98.8 km (Parli confluence
  of the Kannadipuzha and Kalpathipuzha → Ponnani mouth, Arabian Sea).
  Published 90.97 km for the same Parli–Ponnani stretch (FOB Nila)
  (+7.8 km, +8.6%). Published ~209 km (Wikipedia) is the whole-system
  total including ~116 km of Chitturpuzha/Kannadipuzha headwaters
  upstream of Parli — NOT comparable with this line; the OSM
  whole-system total (Aliyar→Ponnani) is 218.0 km, +4.3% vs 209.
  10 km corridor, 1,971 km².
- **Drains:** 0 rows — 0 measured, 0 estimated, 0 unmeasured; 0.00 MLD /
  0.00 TPD. No drain course (0 courses — no published geometry, and no
  drains at all).
- **STPs:** 3 rows / 1.63 MLD total — the smallest STP layer of any river
  built so far. Yakkara FSTP 0.1 MLD (AMRUT-1.0, operational — a
  septage plant, NOT a sewage STP); Ottappalam 1.50 MLD (SBR,
  co-treatment, IMPACT Kerala Ltd, under construction ~60%, Mar 2026,
  due 30.06.2026); Palakkad Municipal Buildings 0.030 MLD (AMRUT-2.0,
  DPR stage). **Operational municipal sewage STP capacity in the basin
  is 0 MLD.** Utilisation published for 0 of 3 plants. NGT/MoEFCC
  compliance: null on all 3 — no per-plant grade is published anywhere.
- **Budgets:** 0 of 3 disclose — no sanctioned cost, funds
  released/utilised, or works contractor for any plant.
- **Water quality:** 2 stations (BHA-01 Pattambi 2332, BHA-02
  Kuttippuram 2331), CPCB NWMP 2024 annual means/medians/minima only —
  no multi-year series anywhere. Worst by 2024 annual mean BOD:
  Pattambi 2.5 mg/l; Kuttippuram 2.2 — BOTH means are below the 3 mg/l
  bathing criterion. Worst by maximum: Pattambi 4.8 mg/l (2024, ~1.6×).
  Worst FC median: Pattambi 260 MPN/100 ml — below the 500 criterion.
  DO annual minima below the 5.0 mg/l bathing minimum at both stations
  (Pattambi 4.1, Kuttippuram 3.9).
- **Priority:** IV (2018, BOD 6.6, "Along Patambi") → DELISTED (2022,
  meeting bathing BOD < 3) → V (2025, Pattambi to Kuttippuram, max BOD
  3.9). One class of net improvement with a delist-and-relist in
  between — NOT a steady improvement.
- **Towns:** 17 (14 in-corridor + 3 flagged basin), Census 2011 sum
  659,596 (in-corridor 444,079; flagged 215,517). All 17 MLAs verified
  (Kerala Assembly Election 2026, polling 9 Apr, results 4 May).
  7 featured.
- **Corridor population:** GHSL GHS-POP R2023A 2020: 2,445,185;
  WorldPop 2020 100 m UN-adjusted cross-check: 2,334,556 (computed,
  −4.5%).
- **Industries:** 1 row, with the only effluent figure in the file:
  United Breweries Ltd, Kanjikode West, ~0.4 MLD total discharge,
  **2016 vintage** — and the 2022 record in the same NGT case says the
  brewery was no longer discharging to the river. **No basin total.**

## What is covered

- Full WQ layer: 2 NWMP 2024 stations with annual means/medians/
  minima, BOD/DO/pH/FC/FS where published, plus the PRS 2018 / 2022 /
  2025 trajectory in the per-row `source` strings.
- Full STP layer for the basin's three plants, with the Ottappalam
  progress series verified across three MPRs (Dec 2025 → Feb 2026 →
  Mar 2026) and the Yakkara "By-law operational" wording corrected
  against the MPR texts.
- Full town layer with Census 2011 populations, MLAs (2026), and
  centreline distances measured at assembly and independently
  re-measured by the coordinator (every figure reproduces exactly).
- River line + 10 km corridor + GHSL/WorldPop populations, both
  computed (WorldPop is a real computation, not a placeholder).
- The 2019 KSPCB action plan was chased four ways (live page, direct
  fetch, Wayback, CDX) and its non-retrieval is documented, not
  assumed away.

## Biggest gaps

1. **No drain inventory exists.** No drain is named and no flow or BOD
   is given in any MPR checked; CPCB PRS reports carry stretch/class/
   BOD only. The 2019 KSPCB action-plan PDF remains the single most
   valuable follow-up document — it may hold the first named
   per-drain table and would supersede most of `drains.csv`. A
   live-browser visit to the KSPCB action-plan page (or a copy via
   KSPCB/NMCG/NGT filings) is the remaining route: the site refuses
   connections from this VM and the listing loads via AJAX, so no PDF
   link is archived anywhere.
2. **No town sewage totals** (Pattambi/Shoranur/Ottappalam/Palakkad/
   Kuttippuram), blocking any future estimation — with no total to
   apportion, nothing was modelled (Brahmani/Kosi/Pennar precedent).
3. **No STP budgets for any plant.** 0 of 3 disclose a sanctioned cost,
   funds, contractor or dates. Ottappalam is the entire forward
   pipeline (1.50 MLD due 30.06.2026) — if it slips, the basin still
   has zero sewage treatment. Next check: the MPR covering June 2026.
4. **No NGT/MoEFCC compliance grade for any plant** and no utilisation
   figure for any plant.
5. **No multi-year WQ series.** Both stations are 2024 snapshots;
   `bod_trend` is null everywhere. The only history is the PRS
   stretch-level maxima (2018 / 2022–23 / 2024).
6. **No current industrial discharge figure.** The only number is
   2016-era and the 2022 record says discharge had stopped. A current
   KSPCB consent for UBL Kanjikode is the single most valuable next
   pull. Receiving-water naming unresolved: Korayar (NGT record) vs
   Narugampally River (2013–14 academic study) — flagged, not
   reconciled.
7. **No current FC published in PRS 2025** (BOD-only classification).
   The NWMP 2024 medians (260 / 210) are filed instead; the 2022 Lok
   Sabha claim (FC < 500) is dated context only.
8. **Tributary PRS rows kept out of the main stem** (values parsed and
   recorded in `wq_NOTES.md` only): Kalpathi Puzha (PRS V 3.1; 2024 max
   7.6 — the basin's highest 2024 reading — mean 3.0, DO min 1.0) and
   Kannadipuzha (PRS V 3.2; 2024 max 4.2, mean 2.8, DO min 2.0).
   Malampuzha reservoir station (NWMP 2328) parsed but not rowed
   (reservoir, not a main-stem river station).
9. **Palakkad is borderline**: 11.31 km from the centreline, 1.31 km
   outside the corridor, a point call — its edge may straddle the
   buffer; test the town polygon, not just the point.
10. **Kerala's septic-tank model matters here:** sewage is
    overwhelmingly handled by septic tank/soak pit (KSPCB Dec 2025
    MPR), not sewers — "0 operational sewage STPs" does NOT mean
    "0 sewage"; it means no centralised plant. Statewide context (CPCB
    Mar 2021: Kerala 4,256 MLD generation vs 120 MLD installed, 7
    STPs) is in the NOTES, not the rows.

## Corrections made at assembly (all verified against the source text)

- **PRS Annexure II attribution:** the verification brief's "3.7 at
  Pattambi" is swapped. `pdftotext -bbox` on PRS 2025 p. 70 shows
  Pattambi 3.9 and Kuttippuram 3.7 — Annexure VIII stretch max 3.9
  therefore EQUALS the Pattambi location max. There is NO 0.2
  stretch-vs-location discrepancy; that note is withdrawn in
  `wq_NOTES.md` and the rows carry the corrected attribution
  (BHA-01: 3.9, BHA-02: 3.7). Same class of correction as the
  Brahmani triple.
- **Yakkara "By-law operational":** that wording does not exist in the
  MPR. Dec 2025 actually says the plant was physically complete
  (inaugurated 27/10/2025) but the by-law was yet to be placed before
  the new Council, with operation expected by 28.02.2026.
  "Operational" now rests on the Feb + Mar 2026 MPRs listing it
  "Functional", with the Dec 2025 wording preserved in the source
  string.
- **Town classifications:** measured at assembly and independently
  re-measured by the coordinator — every figure reproduces the river
  worker's measurement exactly. Palakkad (11.31 km) flips from
  provisional in-corridor to flagged; the other 14 in-corridor and 2
  flagged calls stand. See `people_NOTES.md`.
- **Ottappalam progress:** ~50% (Dec 2025) → 60% (Feb 2026) → 60%
  (Mar 2026, unchanged); the "~50% complete" in the towns worker's
  river-context paragraph is updated to ~60% (Mar 2026).

## Overlaps checked

- **Ganga file:** zero Bharathapuzha mentions (recursive grep over
  `data/ganga/`, 2026-11-29). Nothing to move.
- **Yamuna file:** zero Bharathapuzha rows in the data files
  (2026-11-29). Nothing to move.
- **Periyar file:** zero Bharathapuzha rows in the data files
  (2026-11-29). The only hits anywhere are the shared CPCB NWMP 2024
  raw text files under `periyar/raw/` (source material listing the
  Bharathapuzha stations), not Periyar rows. Nothing to move.
- **Bharathapuzha vs Brahmaputra/Brahmani ids:** this file uses
  STP-BHA-001…; STP-BRA belongs to the Brahmaputra file and STP-BRM
  to the Brahmani file. No collision.
- **Do NOT sum Bharathapuzha + Periyar corridor populations without
  checking overlap** — the mouths are ~90 km apart and no overlap is
  expected, but it was not measured in this build.
- **Do NOT present 209 km as this line's length** — 209 km is the
  whole-system total; this line is the 98.8 km Bharathapuzha proper,
  Parli→Ponnani.
