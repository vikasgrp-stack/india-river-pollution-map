# Vaigai — Coverage and Gaps

Short entry (backlog rank 18, peninsular — deprioritised). Built
2026-11-28 by a single coordinator-worker run (`work/assemble_vaigai.py`,
`work/verify_vaigai.py`). The Vaigai is **Madurai's river, and a
seasonal one**: city sewage is the story, but published
per-drain/per-plant data is thin and the river is dry for much of
its length, which complicates the map's flow-based presentation.
The dataset is thin because the public record is thin, not because
the build was short.

## Headline totals

- River: OSM centreline **304.7 km** (relation 11546811, Varusanadu
  hills → Palk Bay coast) vs published **258 km** (+46.7 km, +18.1%;
  unresolved — see river_NOTES.md). Corridor (10 km buffer):
  5,637 km²; **GHSL 4,351,242** (2020); **WorldPop 4,138,469**
  (−4.9%, computed).
- Drains: **0** — 0 measured / 0 estimated / 0 unmeasured. TN MPR
  Aug 2026 counts **36 outfalls** but publishes no per-drain flow,
  BOD, name or town. Madurai's sewage-generation figure (~200+ MLD)
  is UNVERIFIED and is NOT quoted anywhere in this dataset.
- STPs: **7 rows, 212.48 MLD — all 7 operational** (Madurai ×2
  170.7 MLD, Theni district ×4 33.59 MLD, Ramanathapuram 8.19 MLD);
  utilised **52.6 MLD (24.8%)**; NGT 0/0/7 (blank — see
  stps_NOTES.md); budgets **0 of 7 disclose**.
- Water quality: **0 stations**. TN MPR Aug 2026 lists 2 monitoring
  locations, both **"No Flow"** (no BOD reading). Only quantitative
  figures are an academic study's single-month snapshots: BOD 24–32
  mg/l (Aug 2015) → 4.5–22.5 mg/l (Aug 2025), DO 0.9–1.5 → 4.3–9.6
  mg/l (IJRSR 2025, 5 sites, ranges only).
- **Worst stretch: Solavandan to Chakkudi, 42 km, Priority V**
  (CPCB, Sept 2025, on 2022–2023 data; TN MPR Aug 2026). The Vaigai
  was a NEW polluted stretch in 2025 — not in earlier PRS lists.
- Towns: **7** (Madurai, Theni, Andipatti, Usilampatti,
  Ramanathapuram, Manamadurai, Sholavandan); Census 2011 sum
  **1,290,099**; MLAs 7/7 verified (Tamil Nadu 2026).
- Industries: **0 rows, NO basin total** — no published per-unit
  effluent; the 177-location NGO finding is recorded, not rowed.
- Drain courses: **0**.

## What is covered

- CPCB National Inventory of STPs 2021 (Tamil Nadu annexure) fully
  searched for Vaigai-basin plants (7 rows; transcription in
  `work/raw/`); TN MPR Aug 2026 full-text searched for Vaigai
  (PRS V, 42 km, 36 outfalls, 2 stations "No Flow", ₹917 cr PPR);
  TN MPR Feb 2021 and Sep 2020 checked for STP figures; CPCB PRS
  2025 revision and the old NRCP listing checked; IJRSR 2015-vs-2025
  study read; Madras HC suo motu proceedings (Jan 2025) read;
  TNPCB water-quality page checked; Census 2011 populations for all
  7 towns from Wikipedia/Census sources; MyNeta Tamil Nadu 2026
  winners for all 7 MLAs (ADR TN 2026 report corroborates the party
  picture); OSM relation 11546811 verified as the Vaigai; Ganga-file
  grep for Vaigai overlap (zero hits).

## Gaps (in order of value for a follow-up)

1. **No per-drain data at all.** 36 outfalls, zero flows, zero BODs,
   zero names. A TNPCB/TN MPR annexure in the Bihar Annexure-10
   style, or the WRD rejuvenation action plan (in preparation after
   the 25.02.2026 PPR), is the single highest-value follow-up. Until
   one appears, no load number for the Vaigai can be honestly stated.
2. **No usable water-quality station series.** The official network
   returned "No Flow"; no NWMP 2024 Vaigai station table was
   retrievable. A live-browser check of the CPCB NWMP dashboard is
   the one step that could close it (recorded as a gap, not a row).
3. **No current Madurai sewage-generation figure.** The brief's
   ~200+ MLD is unverified; the only published figures are 2014
   academic ones (84.46 and 162.80 MLD) that disagree with each
   other. A citable current figure (Madurai Corporation / TNPCB)
   would unlock the Ganga v1.1 estimation for Madurai's drains.
4. **0 of 7 STP budgets disclose.** No sanctioned cost, contractor
   or dates for any plant. The ₹917 crore PPR is river-level, not
   plant-level.
5. **Length gap (+18.1% vs published 258 km)** unresolved — needs a
   channel-vintage check (does the published figure stop at the
   Ramnad Big Tank?), not a geometry fix.
6. **No per-plant effluent lab data, technology beyond SBR/ASP, or
   inspection dates**; utilisation figures conflict across vintages
   (Madurai-1 20 vs 24, Madurai-2 12 vs 15, Ramanathapuram 8.19/5
   vs 7.00/5.80) — recorded as alternates in stps_NOTES.md.
7. **No industry inventory.** The 177-location NGO finding has no
   unit names or effluent figures; the HC-directed action plan may
   produce one.
8. **Sakkimangalam STP plotted at the Madurai town centroid**
   (Nominatim returned nothing); exact site unlocated.
9. **No drain-mouth coordinates** for any of the 36 outfalls; no
   published drain geometry (0 courses).

## Overlaps and traps

- **Ganga-file grep: zero "Vaigai" hits** — no Vaigai-mouth rows,
  no STP overlap, nothing to move. The Vaigai never joins the Ganga
  system.
- **Routing caveat on the STP rows:** only Ramanathapuram's
  effluent is published as discharged to a Vaigai course; the other
  six discharge to land for irrigation. Inclusion rests on
  Vaigai-basin-town grounds (Kosi precedent). Do not present 212.48
  MLD as "Vaigai treatment capacity" without the caveat, and do not
  present 52.6 MLD utilised as sewage kept out of the river.
- **"Solavandan" = "Sholavandan"** (MPR vs Census spelling, same
  place). **There is no Theni Assembly constituency** — Theni town
  sits in Periyakulam AC. **Madurai spans four ACs** — the town row
  uses Madurai Central. **Andipatti 27,287 is the town panchayat**,
  not the 17,959 village.
- **Madurai population is the M Corp. figure (1,017,865)**, not the
  1,465,625 urban agglomeration.
- **STP ids use the fresh STP-VAI-001…007 prefix** — no collision.
  WQ codes: none (0 stations).
- **The "7.5× the BOD limit" line** in the temples backlog traces
  to the IJRSR worst 2025 BOD (22.5 mg/l ≈ 7.5× the 3 mg/l
  criterion) — a single-month maximum, not an annual mean. Do not
  present it as one.
- **Do not quote Madurai ~200+ MLD sewage generation** — unverified.

## Wiring notes (for the next worker)

- Lead with the seasonal-river framing and the "No Flow" finding,
  not a single worst number; state plainly the Vaigai's problem is
  sewage entering a river that often has no water to dilute it, and
  that no load number can be honestly stated until the 36 outfalls
  get flows.
- Drains, WQ, industries and drain courses are all EMPTY layers —
  the map must show the gaps (36 outfalls counted, 0 measured),
  not hide them or fill them with the unverified 200+ MLD figure.
- Never present the 7 operational plants (212.48 MLD) as treating
  the Vaigai: only Ramanathapuram discharges to a Vaigai course,
  and utilisation is 24.8%.
- WQ has no per-year columns to chart; the IJRSR ranges are
  single-month snapshots (Aug 2015 vs Aug 2025), not a trend.
- Extend `loadRiverData`'s `stp_budgets.csv` load to Vaigai.
- The Vaigai is the LAST ranked river in the backlog (rank 18,
  with Pennar). After it: the second wave — Ghaggar, Brahmani,
  Cooum, Adyar, Bharathapuzha, Chaliyar (see
  `data/INDIA_RIVERS_BACKLOG.md`).
