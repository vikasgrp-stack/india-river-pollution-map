# Damodar — Coverage and Gaps

Built 2026-11-27 (backlog rank 5, after Hindon / Gomti / Musi / Chambal).
Verification: `python3 work/verify_damodar.py` — **68 passed, 0 failed, 3 findings**
(all three findings are towns/localities named in a data layer with no
`people.csv` row — villages and industrial localities, not errors; no town
row is added silently).

## Headline figures (all recomputed from the files; see `analysis.json`)

| Layer | Figure |
|---|---|
| River | OSM centreline **560.5 km** (published 592 km — 31.5 km short, unresolved, see § Gaps); 10 km corridor **10,102 km²**; GHSL corridor population **13,450,094** (WorldPop pending) |
| Drains | **81** — 3 measured (17.91 MLD / 0.76 TPD), 55 estimated (175.24 MLD / 43.82 TPD), 23 unmeasured; **all 81 untapped**; 0 drain courses |
| STPs | **14 rows, 30 physical plants, 284.44 MLD** — 6 operational (48.44 MLD), 7 under construction (232.00), 1 proposed (4.00); utilised 32.91 MLD = **69.4%** of assessed capacity (47.44 MLD, 5 plants); **NGT 0 meet / 0 fail / 14 not assessed**; MoEFCC 5 meet / 0 fail / 9 not assessed (see § Gaps — the 5 are a self-reported-flag artefact) |
| Water quality | **19 stations** (17 main stem + 2 Barakar); worst station Mujher Mana BOD max **5.8 mg/l (2010)**; worst stretch **Dishergarh to Burdwan, Priority V**; DO nil at **0** stations; FC max **1,000,000 MPN/100 ml** at Haldia D/S (2010) |
| Towns | **126 towns**, Census sum **5,092,472** (125 with a population, Rajrappa blank); MLAs 126/126 |
| Budgets | **0 of 14 plants disclose anything** (no per-plant cost, contractor, award date or funds figure) |
| Industries | **27 rows** (6 steel, 6 thermal, 12 coal-mine mine-water, 3 washeries); 12 rows carry a figure, 15 are existence/status only. **No single effluent total is claimed** — bases differ and are never blended: generation reported 79.44 MLD (Bokaro Steel only), generation expected 3.00 MLD (Tenughat TPS only), mine-water reported discharge 10.946 MLD (10 JSPCB rows). Consented discharge: 0 rows. Measured discharge: 0 rows. |

## Assembly corrections (made at assembly, logged here per the fix policy)

1. **STP physical plants 31 → 30.** The STP worker's headline said 31, but its
   own grouped-rows section says 2 grouped rows covering 18 plants (Bokaro 4,
   Dhanbad 14); 12 single-plant rows + 18 = 30. Recomputed from `stps.csv`
   and fixed in `analysis.json`. No source figure changed.
2. **FC stations 8 → 7.** The WQ worker's report said FC exists for 8
   stations; the file has `fc_latest` on exactly 7 (DAM-07, 08, 10, 15, 16,
   17, 19), all 2010 maxima. `analysis.json` records 7. No source figure
   changed.
3. **Duplicate drain name kept as printed.** The DC Dhanbad report lists TWO
   "Matkuria System" rows (5.480 and 32.627 MLD, one shared 2026 design flow
   of 60 MLD). Both are kept exactly as printed (Dasna precedent: the source
   is the authority, not the verifier). The verify script therefore checks
   drain uniqueness on (name, flow_raw), not on name alone.
4. **Towns-with-no-people-row counts.** Final files: drains 12 towns, STPs 1
   (Ramgarh), industries 16. (The drains worker's draft note said 13; the
   final file recomputes to 12.)

## Overlaps

- **Ganga file: none.** Zero "damodar" matches in `data/ganga/` — checked at
  assembly.
- **Hooghly:** not yet in the dataset, so there is no river-file overlap to
  resolve. The Damodar joins the Hooghly near Howrah; the future Hooghly
  worker must check the Damodar mouth (Haldia D/S station is plotted at the
  centreline end, flagged in `wq_NOTES.md`).
- **Barakar tributary:** folded in as 2 WQ stations only. Koderma TPS and
  Maithon Power are Barakar-side and are excluded from the industries file —
  flagged for a future Barakar worker.
- **Mine-water double-rowing:** the 12 mine-water industries rows are the
  same discharges the drains file rows as industrial drains. The 10.946 MLD
  must NOT be added to any drains total. IISCO outfalls are likewise rowed
  in both files with no figure in either.

## Gaps (honest statement of what is missing)

1. **Almost no measured drain data.** No CPCB drain-monitoring report for the
   Damodar was found. Only 3 measured drains exist, all in Phusro, and the
   measured total (0.76 TPD) rests on the Joriya BOD-54 reading, which has a
   documented alternative interpretation (measured total would fall to
   0.31 TPD). Dhanbad's biggest loads — Joriya Nalla 42.102 MLD → 10.53 TPD —
   are estimates (published flow × 250 mg/l).
2. **The basin's biggest untreated loads after Dhanbad have no rows at all.**
   The WB ADDA MPR (June 2020) counts 11 Damodar + 7 Barakar outfalls in
   Asansol–Durgapur without naming them; they cannot be rowed honestly.
3. **No STP effluent values anywhere.** NGT compliance is ungradeable for all
   14 plants. The 5 MoEFCC "meet" rest on a single self-reported MPR flag —
   flagged as a data artefact in `stps_NOTES.md`, not a finding.
4. **Budgets: 0/14 disclose anything.** Scheme-level figures exist (Dhanbad
   NMCG ₹808.33 cr for 5 STPs + I&D; Dhanbad AMRUT 2.0 ₹554.16 cr — overlap
   with the NMCG scheme unresolved; Phusro ~₹64 cr DPR for a superseded
   15 MLD scheme; Asansol AMRUT 2.0 PPP ₹260.49 cr with no published
   capacity) but cannot be assigned to individual plants; they are recorded
   in `stp_budgets_NOTES.md` only.
5. **No steel plant's actual discharge volume to the Damodar is published.**
   Bokaro Steel: SAIL's own documents disagree ~40× (79,440 m³/day
   *generated*, June 2024 NGT filing, vs EC compliance outfall spot flows of
   25–50 m³/hr, ~1.6–2.3 MLD if continuous). The discharged volume is not
   established by any published source. DSP's 8.304 MLD 2007 EC cap is NOT
   entered (superseded by the 2022 EC's zero-liquid-discharge condition).
   No basin aggregate exists (the Jharkhand MPR's 299.558 MLD / 379
   industries is state-wide, not basin-specific). No per-washery discharge
   volumes; no thermal-station trade-effluent or cooling-water volumes.
6. **Water quality is snapshots, not a series.** Per-year columns are blank by
   design: 2010 values are CPCB annual maxima, 2022 figures are 2019 & 2021
   window maxima — not method-comparable, so no trend is computed. No
   post-2021 NWMP maxima published; no faecal streptococci anywhere; FC for
   7 stations only, all 2010 maxima. Telmucho Bridge station is unplaceable
   (no row).
7. **River length unresolved.** OSM centreline 560.5 km vs 592 km published
   (31.5 km short), likely tied to the lower-course bifurcation at Beguahana:
   the OSM relation follows the Amta channel to the Hooghly, while most
   lower-course flow goes via the Mundeswari channel to the Rupnarayan, which
   is NOT in this centreline. See `river_NOTES.md`.
8. **WorldPop cross-check pending.** The 1.65 GB download failed at
   463,478,845 bytes (`Range downloading not supported by this server!`).
   `population.json` records the status honestly; re-run
   `work/build_population_damodar.py` once a complete copy is available.
9. **Towns / MLAs.** Dhanbad is Tier-2 (11.06 km from the centreline; its
   Jharia/Sindri wards are 3.9–5.4 km out) and Latehar Tier-2 (21.04 km);
   Purulia (50.72 km) is NOT a Damodar town and is excluded. West Bengal MLAs
   are the **2026** winners (election 23/29 April 2026, results 4 May 2026,
   BJP 207 seats) — confirmed at assembly, not 2021. 63 AC mappings are
   medium-confidence (PS/block basis, GP not directly verified).
10. **Drain courses: 0.** Five Overpass lookups found no named OSM way for any
    drain (the only matches were the Garga and Katri rivers — tributary
    rivers, not drains, so drawing them as drain courses would mislabel
    rivers). See `drain_courses_NOTES.md`.

## Wiring notes (for the worker that wires this river into the site)

- STP ids are `STP-DAM-001`…`STP-DAM-014` — no collision with any existing
  river (Hindon/Yamuna `STP-UP-###` collision is a separate, pre-existing
  issue and does not touch this river).
- `loadRiverData`'s `stp_budgets.csv` load currently fires only for Yamuna
  (and, per the Musi/Chambal notes, needs extending) — extend it to Damodar
  too. All 14 budget rows are `undisclosed`; the budget card will show the
  gap, which is the correct behaviour.
- `analysis.json` follows the Hindon/Gomti/Musi/Chambal structure; the
  industries section deliberately has NO single effluent total — the wiring
  worker must not sum the three basis figures.
- Drain name "Matkuria System" appears twice (5.480 and 32.627 MLD) — any
  keying by drain name alone will collide; key on (name, flow) or row index.
- WQ per-year columns are blank by design; the per-year chart will show "—"
  with the caveat in `analysis.json` (same pattern as Cauvery 2009).
