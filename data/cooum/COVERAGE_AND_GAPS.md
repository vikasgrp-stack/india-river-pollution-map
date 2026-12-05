# Cooum — Coverage and Gaps

**River:** Cooum, ~72 km, Chennai, Tamil Nadu. Urban-drain river, Kesavaram
Anaicut → Bay of Bengal at Napier Bridge. **Priority I in both CPCB editions**
(PRS 2022 stretch Avadi to Sathya Nagar, 31.70 km, max BOD 345 mg/l; PRS 2025
stretch Poonamalle to near Central Jail, max BOD 180 mg/l at Arumbakkam).
**Built:** 29 Nov 2026. **Status:** full entry (second wave, rank 2).

## What this file contains

- **River:** OSM centreline 73.1 km (relation 11901885 + Cooum-named way
  164799200 upstream) vs published 72 km (+1.1 km, +1.6%) — the closest
  agreement of any river built so far. Corridor 1,622 km² (10 km buffer).
- **Drains:** 17 rows, all measured, all untapped. Measured flow **10.80 MLD
  exact** (10,800 m³/day; the `flow_mld` column sums to 10.82 only because
  each inlet is rounded to 2 dp). **No BOD load** — no per-inlet BOD exists
  anywhere, so none is computed.
- **STPs:** 6 rows / **226.2 MLD**, 5 operational (192.2 MLD) / 1
  non-operational (34 MLD). Utilised **181.35 MLD** (80.2% of total capacity,
  94.4% of operating capacity). **NGT 0 meet / 0 fail / 6 not assessed;
  MoEFCC the same** — no per-plant grade or lab value published anywhere.
  Budgets **0 of 6 disclose**.
- **Water quality:** 7 NWMP stations (CPCB 10040–10046), 2024 annual
  means/medians/minima only. Worst BOD annual mean **Central Jail 26.8 mg/l**
  (8.9× the 3 mg/l bathing criterion); all 7 stations' means are 14.5–26.8,
  all failing. Worst FC median **Napier Bridge 1,516** (3.0× the 500
  criterion); every station exceeds 500. DO annual minimum 0.3 mg/l at five
  stations; Central Jail min = max = 0.3 — every 2024 sample at the floor,
  effectively anoxic all year. Worst BOD by vintage (all MAXIMA, never
  means): **345** at Amanjikarai (2019+2021, PRS 2022 — the highest BOD among
  all 603 rivers assessed in 2022); **180** at Arumbakkam (2022–23, PRS
  2025); **54** at Central Jail (2024, PRS 2025 Annexure XIV).
- **Towns:** 55 (54 in-corridor + 1 flagged: Sriperumbudur, taluk HQ,
  14.62 km). Census 2011 sum **7,268,227** (Chennai 4,646,732 town-proper).
  MLAs **55/55 verified**, all Tamil Nadu Assembly Election 2026, 11
  distinct ACs (54 TVK, 1 DMK).
- **Corridor population:** GHSL **8,447,869** (2020); WorldPop **8,062,978**
  computed (−4.6%).
- **Industries:** 1 row (Chennai industrial cluster aggregate, **0.4 MLD**,
  2008 vintage, second-hand provenance). **NO basin total.** The same source
  puts Cooum domestic sewage at **80 MLD — 200× the industrial figure**.
- **Drain courses:** 0 rows — no published geometry.

## The BOD 345 verdict

VERIFIED, with three qualifications (full text in `wq_NOTES.md`): it traces
to CPCB PRS 2022 (max BOD, 2019 + 2021 data, stretch Avadi → Sathya Nagar)
and was the highest BOD among all 603 rivers assessed in 2022. It is a
**maximum single-station reading, not an annual mean and not a current
reading** — the same programme's next maxima are 180 (2022–23) and 54
(2024). The temples-backlog line "Chennai–Cooum BOD 345 (115×)" is usable
as a dated headline ("CPCB 2022, max, 115× the 3 mg/l bathing standard")
and must NOT be scripted as today's level.

## Biggest gaps (in order)

1. **Only 17 of the 325 counted outfalls have a published
   name/location/flow.** The other ~308 have no published flow at all. The
   single most valuable follow-up is the **CRTCL 27.3 km DPR**
   (Paruthipattu → sea, tender Nov 2026, ₹9.89 cr — briefed to map every
   outlet; not yet published). If published, it may hold the first named
   per-outfall table and would supersede most of `drains.csv`.
2. **No per-inlet BOD exists anywhere** — no BOD load can be computed for
   any drain. No per-inlet tapped status can be stated post-2023 plugging
   (CMWSSB's 37 plugged Cooum outfalls use CL/CR IDs that cannot be mapped
   to the named inlets).
3. **No per-plant NGT/MoEFCC grade or effluent lab values anywhere** — the
   MPR's "Complied" is general TNPCB status only. **0 of 6 budgets
   disclose** — no cost, contractor, or dates for any plant.
4. **No annual-mean WQ series outside 2024.** No FC maxima in any PRS
   report. No FS or E.coli values for any station. No per-station split of
   the TN MPR monthly BOD ranges (Jun 2026: 7–69; Jul 2026: 16.2–51;
   Aug 2026: 9–30).
5. **No current (2020s) industrial discharge figure exists anywhere.** The
   regulator's current account is effectively "zero discharge" via ZLD,
   which sits uneasily with the NGT record of continuing illegal discharges
   and heavy metals (Pb, Zn, Cd) in Cooum sediments. The one figure (0.4
   MLD) is 2008-vintage and second-hand (Gowri et al. 2008 closed-access,
   not read in full).
6. **Upstream headwater above Kesavaram Anaicut** is unmapped as Cooum in
   OSM — the line correctly starts at the anaicut, but the
   Kallar/Kosasthalaiyar feed system behind it is outside this dataset's
   scope.
7. **Marginal towns:** Puzhal is IN at 9.96 km (by 40 m) and Kottivakkam is
   OUT at 10.12 km — both within coordinate error of the line; if the
   centreline is ever replaced, re-run distances and check these plus
   Tiruvottiyur (9.50), Manali (9.38), Chinnasekkadu (9.28) first.

## Traps caught (do not re-introduce)

- **The Mariappan 31-inlet gloss was wrong.** The paper's Table 1 covers
  "the Cooum river, Otteri nalla canal, Arumpakkam odai and Buckingham
  canal" with no per-row waterway label. The two largest inlets — Elephant
  Gate Bridge (3,039 m³/day) and Annai Kasthuriba Nagar (2,651) — are
  Buckingham Canal / Adyar-zone, NOT Cooum. Rowing all 31 would have
  misattributed ~19.7 MLD of canal flows to the Cooum.
- **The Buckingham Canal is a canal, not a PRS river.** Its plants
  (588 MLD), outfalls, and industries must never be merged into Cooum rows.
- **MPR "Complied" is not an NGT grade.** `ngt_compliant` /
  `moefcc_compliant` are blank on every STP row.
- **The 680 MLD Chennai-city sewage total is city-wide**, never a Cooum
  figure, and was NOT apportioned across invented drain rows.
- **The ₹735.08 cr CRRT sanction and the ₹7,500 cr Urban Challenge Fund
  figure are scheme-level, not plant budgets.** The ₹7,500 cr is an
  in-principle approval for the first phase of the whole CMIUTM, not a
  ring-fenced allocation for the three waterways, and no DPRs had been
  submitted. Never "₹7,500 cr for the Cooum."
- **Neer Vazhvu's Central Jail figures (BOD 35, FC 1,139) are
  (min+max)/2 midpoints, not CPCB means/medians** — not rowed.
- **Amanjikarai DO maximum 26.0 mg/l is as published and implausible**
  (likely a CPCB data-entry error) — only the DO minimum (1.3) is rowed.
- **Central Jail has no published coordinates** (CPCB prints 0,0) —
  geocoded flagged place point on the river at the jail's longitude.
- **CPCB spells it "COLLAGE ROAD"** in all sources; the file uses College
  Road.
- **"Poonamallee" vs "Poonamalle":** the WQ worker rowed the station as
  "Cooum at Poonamalle" following CPCB's spelling; the town is Poonamallee.
- **Tiruvallur 6.208 MLD and Thiruverkadu/Thirumazhisai 3 MLD** (CPCB 2021
  inventory) are NOT rowed — the July 2026 MPR does not river-tag them to
  the Cooum; the published 226.2 MLD subtotal stands.
- **Plugged-outfall counts conflict and are unresolved:** CMWSSB's Nov 2023
  report (37 Cooum outfalls plugged) vs 19th CMC minutes (1 Cooum outfall
  plugged). Recorded in `drains_NOTES.md`, neither picked.
- **Chennai row uses Harbour AC** (constituency containing the town
  coordinate, Fort/George Town). All 16 Chennai ACs and their 2026 MLAs are
  listed as alternates in `people_NOTES.md`. There is no single "Chennai"
  MLA.
- **MyNeta's TN 2026 file covers only 208/234 seats** and omits Thiruvallur
  and Harbour; both were verified against three independent ECI-based lists
  each.

## Overlaps

**None.** `grep -ri cooum` over `data/ganga/` and `data/yamuna/` returns
zero matches. STP ids use the fresh `STP-COO-001…006` prefix — no
collision. WQ codes `COO-01…07`. The Adyar is a separate dataset (second
wave, rank 3) — no Adyar rows here.

## Assembly corrections (coordinator, 29 Nov 2026)

1. **Perambakkam distance corrected 3.31 → 0.28 km** (people.csv notes +
   people_NOTES.md table) after re-measurement against the final 73.1 km
   centreline — the towns layer was built against the 62.87 km
   relation-only line; the added upstream way runs right past Perambakkam.
   **Zero in/out status changes** among all 134 candidate towns; marginal
   towns unchanged.
2. **population.json towns array filled at assembly** from people.csv
   (55 towns, Ghaggar format).
