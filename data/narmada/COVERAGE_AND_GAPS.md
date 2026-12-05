# Narmada — Coverage and Gaps

Built 28 Nov 2026 (backlog rank 8). Verified by `work/verify_narmada.py`:
**64 pass / 0 fail / 3 findings** (towns with no `people.csv` row — villages
and localities, plus the Narmadapuram/Hoshangabad naming case below).
Nothing wired into `app.js`/`index.html`, nothing pushed.

## Headline totals

| Layer | Total |
|---|---|
| River | OSM centreline **1,382.7 km** (relation 5405552), published ~1,312 km (+70.7 km, +5.4%, flagged); 10 km corridor 24,429 km²; **GHSL corridor population 7,215,292** (2020; WorldPop pending) |
| Drains | **47** — 0 measured / 41 estimated / 6 unmeasured; estimated direct **188.43 MLD / 41.60 TPD**; Moti Nallah subsidiary 32 MLD / 8.00 TPD kept separate; tapped 2 / partial 0 / untapped 45; biggest Khandari Nallah, Jabalpur 60 MLD → 15.00 TPD |
| STPs | **52 rows, 62 physical plants, 554.32 MLD** — 32 operational (294.27 MLD) / 4 under trial run / 14 under construction / 1 proposed (Jabalpur AMRUT 2.0, 11 plants, 124 MLD) / 1 not in operation; utilised 159.95 MLD = **54.4%** of operational capacity; **NGT 0 meet / 0 fail / 52 not assessed; MoEFCC same**; budgets **0 of 52 disclose** |
| Water quality | **63 stations** (56 main stem + 7 tributaries); worst by BOD NAR-62 Hiran after mixing Pariyat river 3.1 mg/l (2024 mean); worst on the main stem 1.9 mg/l; worst by FC NAR-55 Bharuch/Zadeshwar 53 MPN/100 ml (n=12); worst stretch Hanuwantia, Priority IV (PRS 2025, max BOD 7.4 in 2022–23); DO nil at 0 stations |
| Towns | **30**, Census 2011 sum **2,415,798**, MLAs verified **30/30** (BJP 25 / INC 5) |
| Industries | **21 rows**, 19 carry an effluent figure; **no basin total** (bases never blended) |
| Drain courses | **0** (no published geometry) |

## What the build found

- **The named per-nallah list exists after all.** The NGT order of
  01.09.2025 (OA 71/2023) reproduces a full CPCB per-drain sewage table
  for the 14 MP towns — the list the backlog pass thought did not exist.
  Town sums reconcile exactly to the CPCB table (see `analysis.json` /
  `drains_NOTES.md` for the Jabalpur 142.55 + 0.43 + 0.7 reconciliation).
- **The main stem looks mild on BOD; the pollution story is the
  nallahs.** All 56 main-stem 2024 BOD means are ≤ 1.9 mg/l, yet 102
  nallahs discharge polluted water and 24 cities discharge without any
  treatment (NGT OA 71/2023).
- **The Ankleshwar chemical belt does NOT discharge to the Narmada.**
  Treated effluent goes to the Arabian Sea via the Narmada Clean Tech
  pipeline (FETP Ankleshwar 40 MLD + FETP Jhagadia 35 MLD consented).
  River-relevant numbers are ~42 MLD in-house treated effluent to
  drains/rivers, GNFC 21.1 MLD generation to the Bhukhi (2015 vintage),
  and unquantified storm-drain/khadi leakage.
- **Two brief figures corrected.** (1) "44 STPs, 1,136.41 MLD, gap
  1,047.24 MLD, Dec 2021" is verified — but it is **statewide Madhya
  Pradesh**, not the Narmada basin (Narmada subset: 4 plants / 51.55
  MLD). (2) The NRCP Jabalpur/Hoshangabad figure (**₹14.33 cr
  sanctioned / ₹4.85 cr utilised) could NOT be verified** against any
  published source read — recorded as unverified at scheme level in
  `stp_budgets_NOTES.md`, never in the CSV, never attributed to a plant.
- **Hoshangabad/Narmadapuram 21 MLD is the missed deadline**: 43.58%
  complete Mar 2026, contractor stopped work Jul 2022, past the NGT's
  31/12/2025 completion deadline.
- **Three plants vanish from the MPRs without explanation** and are kept
  as flagged legacy rows (as_of 2022-12): Jabalpur Kathonda 50 MLD,
  Jabalpur Gulauatal 0.5 MLD (utilised 1.43 > capacity — artefact),
  Mandla old 0.5 MLD (not in operation per the NGT 01/09/2025 order).

## Biggest gaps

1. **~55 of the 102 nallahs still have no published names** (Mandla's 16
   small nallas, Bharuch's 12 petition drains, Dhar/Dharmapuri's unnamed
   outfall). No names were invented.
2. **No per-drain BOD anywhere on the MP stretch**; no flow/BOD for
   Amlakhadi/Chhaprakhadi (Ankleshwar industrial khadis) or FETP spill
   volumes; no named drains for the Maharashtra stretch or Gujarat towns
   between the border and Bharuch (Rajpipla/Kevadia/Jhagadia/Panoli).
3. **No per-plant effluent/lab evidence anywhere** — NGT and MoEFCC
   compliance is ungradeable for all 52 plants. The MPRs' blanket
   "compliant" flags are single self-reported state-return flags with no
   lab evidence, recorded as a data artefact, not graded. Bharuch and
   Dabhoi are reported "Non-Compliance (AR not within norms)" in the
   Gujarat MPR — noted as reported non-compliance, not graded False,
   since the norm tested is unstated.
4. **Budgets: 0 of 52 disclose anything** at plant level. Only verified
   scheme-level money: JNNURM Jabalpur sewerage Phase-I ₹78.01 cr +
   Phase-II ₹70.81 cr (Rajya Sabha USQ 1631, 2010, city-level,
   historical). The Ankleshwar 14 MLD "₹8.9 cr" is a bank guarantee, not
   a sanctioned cost.
5. **Narsinghpur 1,006 MLD is an extreme outlier** (~20× the next-largest
   MP district in the same compilation). Reproduced exactly as published
   with a flag; most plausibly NTPC Gadarwara cooling water counted as
   industrial generation, or a data error. Must be verified against the
   Narsinghpur DEP before citing; never use as a river load.
6. **No MPPCB annual data for 2021–2023** — the MPPCB Narmada reports
   (2021-22, 2023-24) could not be retrieved (server blocks/drops; web
   fetch also failed). No MP-station annual values exist for those
   years. Years are snapshots, not a series (CPCB 2014 means + NWMP
   2024 means, 10 years apart).
7. **No estuary station** — GPCB monitors Bhadbhut but there is no NWMP
   2024 station there; the dataset ends at Zanor (river-km ~1,331 of
   1,384). No Katni station in 2024 (2014 reading only). FS unpublished
   for 43 of 63 stations.
8. **GNFC current figures missing** — the 21.1 MLD is a 2015
   pre-expansion generation figure. The GNFC EC compliance report
   (Oct 2024–Mar 2025) could not be opened from this VM; needs a
   live-browser read. Jabalpur–Richhai volume missing; Indore industrial
   load is "Data Not Available" in cNarmada — the largest middle-basin
   gap.
9. **WorldPop cross-check pending** (remote read fails; local India file
   incomplete at 463 MB of 1.65 GB). GHSL total 7,215,292 is computed,
   not cross-checked.
10. **River length unresolved** (OSM 1,382.7 km vs published ~1,312 km).
11. **Town areas blank for 28 of 30 towns**; no Maharashtra towns (no
    Census town on the main stem there).

## Verification findings (3 — warnings, not errors)

- Drains towns with no `people.csv` row (6): Badwani, Barmanghat,
  Bheraghat, Kannod, Khategaon, **Narmadapuram**.
- STPs towns with no `people.csv` row (8): Anjad, Badwani, Nandurbar,
  Nasrullaganj, Saikheda, Sanavad, Sendhwa, Sihora.
- Industries towns with no `people.csv` row (4): Betul, Chhindwara,
  Dhar, Panoli.
- All are villages/localities outside the 30-town layer, except
  **Narmadapuram**: the drains file uses Narmadapuram (current official
  name — Hoshangabad renamed 2022) while `people.csv`/`stps.csv` use
  Hoshangabad (Census 2011 name). Same town. The wiring worker must
  join Narmadapuram drains to the Hoshangabad town row.

## Assembly corrections (logged here, no sourced figure changed)

- Jabalpur reconciliation wording in `analysis.json` corrected: the
  file's Jabalpur-town rows sum 142.55 MLD; the CPCB table total of
  143.68 MLD is reached with Panchwati Ghat 0.43 (filed under
  Bheraghat) and Barmanghat 0.7 (no dry-season discharge, no flow in
  the file). The earlier wording implied the file itself summed to
  143.68.
- `population.json` towns array filled by the assembler from
  `people.csv` (30 rows); corridor total unchanged (7,215,292).
- A shell backtick-eating glitch in the drains naming note (added by
  hand during assembly) was repaired with the file tool; wording
  verified after the fix.

## Overlaps

- **Ganga file: none** — zero "narmada" matches in `data/ganga/`
  (checked by the coordinator before the build started).
- The Narmada is independent, west-flowing into the Gulf of Khambhat;
  no other river file can overlap it. The future Tapi worker should
  note the two rivers share the Gulf of Khambhat estuary region but
  have separate mouths.

## Wiring notes (for the next worker)

- STP ids `STP-NAR-001`…`052` — no collision with any existing river.
- `loadRiverData`'s `stp_budgets.csv` load must be extended to Narmada
  (all 52 rows are `undisclosed` — the budget card will correctly show
  the gap).
- The industries section has **no single effluent total** — the wiring
  worker must not sum the generation/consented/discharge bases.
- The drains story is the 102-nallah count and the 24 untreated cities,
  not the main-stem BOD means (all ≤ 1.9 mg/l) — wiring text must lead
  with the nallahs, and state plainly that the NRCP ₹14.33 cr / ₹4.85
  cr figure is unverified, not a budget in the file.
- Join Narmadapuram drains to the Hoshangabad town row (renamed 2022).
- WQ per-year columns are snapshots (2014 + 2024); the per-year chart
  will show "—" with the caveat (same pattern as Cauvery 2009).
- The Moti Nallah subsidiary row (32 MLD / 8.00 TPD) must never be
  added to the estimated direct total (188.43 MLD / 41.60 TPD).
