# Ghaggar — coverage and gaps

Built 2026-11-29 (coordinator + 6 workers; `work/verify_ghaggar.py`).
Second wave, rank 1 — BUILD, top 8 (verification pass:
`data/second_wave_verification/ghaggar.md`).

## What is covered

- **River line:** OSM relation 5388381, source (Shivalik Hills near
  Dagshai/Parwanoo) to Ottu barrage, **417.3 km** (published ~320 km, +30.4%
  — the OSM line is highly sinuous; verified, not a mapping artefact).
  Clipped at Ottu: downstream it is the Hakra, a largely dry desert channel.
- **Drains:** 25 rows — 23 measured drains (536.07 MLD / 24.22 TPD) + 1
  Markanda tributary row (60.15 MLD / 1.38 TPD, never a drain load) + 1
  unmeasured (Bagna Drain). Punjab Feb 2020 (12 drains) + Haryana Feb 2025
  (11 drains + Markanda) + HP list (unquantified). 0 tapped.
- **STPs:** 146 rows / 1,130.95 MLD — the largest STP layer of any river
  built so far. 120 operational (950.25 MLD), 11 under construction (88.7),
  14 proposed (90.0), 1 non-operational. Full per-plant lists for Haryana
  (87), Punjab (57) and Rajasthan (2).
- **Water quality:** 28 NWMP 2024 stations (9 Haryana + 18 Punjab + 1
  Rajasthan). Worst BOD annual mean 109.1 mg/l (Sukhana Choe confluence,
  Mubarakpur); worst FC median 120,000; DO minimum 0.3 at three stations.
  PRS 2025 max BOD retrieved at build: Haryana 108, Punjab 115, both
  Priority I.
- **Towns:** 52 towns, Census 2011 sum 3,592,857, MLAs 52/52 (Haryana 2024,
  Punjab 2022, Rajasthan 2023, HP 2022). 25 in-corridor + 27 flagged basin
  towns (after the assembly correction — see below).
- **Corridor population:** GHSL 4,021,768 (2020); WorldPop cross-check
  computed 4,218,077 (+4.9%).
- **Industries:** 11 rows (6 Haryana town aggregates = the published 419
  units / 19.1 MLD; 3 Kala Amb rows routed via Markanda; Punjab + Parwanoo
  aggregates). 8 rows carry an effluent figure; **no basin total**.
- **Overlaps:** none — grep -ri ghaggar over data/ganga/ and data/yamuna/
  returns zero matches. STP ids STP-GHA-001…146 (fresh prefix).

## The headline

Priority I in both CPCB editions, on two separate state stretches — and the
only second-wave river with a quantified drain inventory in both main states,
a river-split STP list, and 28 NWMP stations. The river enters Haryana
nearly clean (BOD 4.8 at the HP border) and degrades stepwise at each drain.
All 28 WQ stations exceed the 3 mg/l bathing criterion on annual mean.

## Assembly corrections (2026-11-29)

1. **Town distances re-measured against the final Ottu-clipped line.**
   The towns worker measured against a provisional line that included the
   natural Nali course past Ottu. Six towns changed: Ellenabad 8.49 → 23.23
   km, Rania 6.76 → 17.83 km, Mandi Dabwali 46.51 → 50.53 km, Hanumangarh
   2.65 → 60.06 km, Rawatsar 10.15 → 53.74 km, Pilibanga 2.99 → 78.85 km
   (furthest flagged inclusion in the project so far, beyond Gandak's
   Gorakhpur 69.99 km). In-corridor 29 → 25, flagged 23 → 27. Full detail in
   people_NOTES.md §10.
2. **Two STP-effluent drain rows overruled to untapped.** The Panchkula
   Sec-28 and Ellenabad STP discharges were first marked tapped="True";
   treated effluent reaches the river by design and is not an intercepted
   drain. All 25 drains are untapped; the two rows are distinguished by
   tapped_status. See drains_NOTES.md.
3. **Haryana drain row 1 corrected.** The verification pass read STP Sec-28
   Panchkula as 12 MLD / BOD 8.5; a bounding-box check of the PDF proves
   **8.50 MLD, BOD 12 mg/l** (corroborated by Haryana MPR Jul 2020). Load
   unchanged (0.10 TPD).

## Gaps (full detail in the per-layer NOTES files)

1. **PRS 2025 max BOD is retrieved (108 Haryana / 115 Punjab)** — but the
   2024 maximum at GHA-04 (142 mg/l) already exceeds the Punjab stretch's
   2025 maximum; the 2025 figure is a 2022–23 maximum, not a 2024 value.
2. **Sagarpara + Kaithal drains appear in BOTH state tables** — the combined
   536.07 MLD total double-counts them (Kaithal: 2.641 Punjab vs 39.25
   Haryana MLD, 15× disagreement, unresolved; Sukhna Choe: 1.23 Punjab vs
   100 Haryana 2020 MLD, unresolved).
3. **Punjab's drain table is Feb 2020 (6 years old)** — May/July 2026 Punjab
   MPRs carry no per-drain table at all.
4. **No drain-mouth coordinates** for any Ghaggar drain except the Haryana
   rows (sampling-point coordinates in the MPR itself). No interception
   evidence for any drain.
5. **HP has no quantified drain table** — the Interim Report Table 2 is the
   Punjab list, not an HP list; hppcb.nic.in was unreachable during the
   build.
6. **Haryana non-complying-STP discrepancy unresolved:** summary says 2,
   Annexure-1 header says 5 and names the same 5 plants, Oct 2023 MPR said
   19 of 72. Recorded, not resolved — the 19→5 drop looks like a reporting
   change, not a demonstrated improvement.
7. **Budgets: 0 of 146 disclose.** No sanctioned cost, funds released /
   utilised, contractor, or award date is published for any plant in any
   source read.
8. **Utilisation published per plant for 2 rows only** (Hanumangarh); Haryana
   per town only (461.6 of 594.75 MLD, 77.6%); Punjab none.
9. **Haryana STP vintage is Feb 2025 (21 months old)** — all six
   under-construction completion dates already past. A newer Haryana MPR
   should be pulled before wiring.
10. **Patiala 26 MLD (Badi Nadi & Chhoti Nadi) has no row of its own** in the
    Aug 2026 Punjab MPR and is rowed under construction on Mar/Apr 2026
    evidence only; status after Apr 2026 unknown.
11. **WQ: FC/TC/FS withheld for GHA-05 (30015) and GHA-10 (30016)** — printed
    medians (tens of millions to billions) are not credible; the corruption
    is in CPCB's source table, not the extraction. No NWMP station in
    Himachal Pradesh. GHA-28 (Rajasthan) is n=1 for every statistic.
    Coordinate caveats on GHA-07, GHA-17, GHA-18, GHA-19/GHA-20 (used as
    published).
12. **Industries: Punjab has no Ghaggar-split figure newer than Jan 2019
    and no volume at all; Rajasthan (Hanumangarh) has no industry figure
    found.** Jind CETP discrepancy (12.5 MLD claimed vs 1.6 MLD named)
    unresolved. Hisar's 3 high-volume units unidentified.
13. **13 of 125 parsed Census towns have no coordinate** (corridor status
    unverified); Kala Amb is a locality, not a Census town.
14. **The Markanda is a separate tributary** — its historic 590/1,025 mg/l
    Kala Amb figures are NOT Ghaggar BOD (current Markanda Priority II,
    BOD 16–28). No Markanda course geometry is published, so
    drain_courses.csv has 0 rows; nothing fabricated.
15. **No operator/contractor/budget figures were found** — check MPR
    annexures again at wiring time before claiming accountability fields.

## Wiring notes (for the next worker)

- Extend `loadRiverData`'s `stp_budgets.csv` load to Ghaggar.
- Lead with the Priority I story and the clean-entry/stepwise-degradation
  gradient, not a single worst number. State plainly the Punjab drain table
  is 2020 vintage, 0 of 146 budgets disclose, and only 1 of 146 plants has a
  published pass/fail grade.
- Do NOT present the 206/210 (PRS 2022) figures as 2025 values — the 2025
  maxima are 108 (Haryana) / 115 (Punjab).
- Do NOT sum the Sagarpara/Kaithal double-counted drains into a single
  basin drain total without the caveat; do NOT present the Markanda's load
  as a Ghaggar drain load; do NOT present the 145 MLD-scale industry
  figures as a basin total (no basin total exists).
- WQ per-year columns are 2024 snapshots (+ 2013 means for 15 matched
  stations as a two-point comparison, not a series).
- Never present the 11 under-construction + 14 proposed plants (178.7 MLD)
  as operating capacity.
- Hanumangarh, Pilibanga, Rawatsar, Ellenabad and Rania are FLAGGED basin
  towns (the river line ends at Ottu) — their town cards must say so.
- The Haryana STP layer is Feb 2025 vintage — pull a newer Haryana MPR
  before wiring if one exists.
