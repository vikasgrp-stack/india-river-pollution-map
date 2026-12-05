# Kosi — Coverage and Gaps

Short entry (backlog rank 17, last ranked river). Built 2026-11-28 by a
coordinator + 4 workers; assembled and verified by the coordinator
(`work/verify_kosi.py`). The Kosi is a **flood river, not a pollution
river** — its story is embankments, avulsion and displacement, which this
map's drains/STP/WQ schema is not built to tell. The dataset is thin
because the public record is thin, not because the build was short.

## Headline totals

- River: OSM centreline **224.5 km** (Indian stretch only, relation
  5702599, Bhimnagar → Ganga confluence near Kursela) vs published
  **260 km** (−35.5 km, −13.7%; unresolved — see river_NOTES.md).
  Corridor (10 km buffer): 4,540 km²; **GHSL 4,913,297** (2020);
  **WorldPop 5,161,684** (+5.1%, computed).
- Drains: **2** — 2 measured / 0 estimated / 0 unmeasured; measured
  **1.43 MLD / 0.03 TPD**; 0 tapped, 2 untapped. Both Nirmali, both to
  the Tilyuga River (Kosi-system channel).
- STPs: **3 rows, 41.52 MLD — 0 operational** (1 under construction,
  12.1 MLD Supaul; 2 proposed, 29.42 MLD); NGT 0/0/3; budgets **1 of 3
  disclose, ₹57.09 crore** (Supaul).
- Water quality: **3 stations** (NWMP 2024 snapshots). Worst BOD annual
  mean 1.6 mg/l (Madhepura and Kurshela tied) — **no station exceeds the
  3 mg/l bathing criterion**. Worst FC median Kurshela **15,950 MPN/100
  ml (6.4× the 2,500 criterion)**; Beerpur 2,250 is the only station
  meeting it. Lowest DO annual minimum 6.0 mg/l.
- **Worst stretch: NONE — the Bihar Kosi has no Priority class in any
  CPCB edition, not even Priority V.** It is unlisted because it never
  met the listing criterion (BOD > 3 mg/l). The PRS Priority III entries
  are all the western Kosi (Kashipur–Dadiyal), a different river. This
  corrects the brief's "Priority V at most".
- Towns: **10** (4 in-corridor + 6 flagged basin towns, district HQs);
  Census 2011 sum **1,017,152**; MLAs 10/10 verified (Bihar 2025).
- Industries: **1 row, 0 with a discharge figure, NO basin total** —
  Kosi sand-mining ghats aggregate (blank effluent by nature).
- Drain courses: **0**.

## What is covered

- Bihar MPR July 2025 Annexure-10 drain inventory fully searched for
  Kosi recipients; CPCB NWMP 2024 station tables; PRS 2022 and PRS 2025
  full-text searched for Kosi stretches; CPCB National Inventory of STPs
  2021 (Bihar annexure, 25 rows) cross-checked; four Bihar MPR vintages
  (Feb–Mar 2025, Jul 2025, Sep 2025, Jan 2026) for STP figures; MoHUA
  AMRUT portal lists checked for Saharsa and Katihar; Census 2011 DCHB
  Part B for all 8 Kosi districts parsed (28 towns); OSM relation
  5702599 verified as the Bihar Kosi (bbox 25.41–26.91N / 86.44–87.26E).

## Gaps (in order of value for a follow-up)

1. **No main-stem drain rows.** No Annexure-10 drain discharges directly
   to the Kosi main stem by name. The "Low lying area" load (13 rows /
   11.43 MLD in Supaul, Saharsa and Madhepura alone) reaches the fan
   through unnamed channels; the 21 excluded Annexure-10 Kosi-basin rows
   (18 flowing, 28.57 MLD / 0.94 TPD) are recorded with values in
   drains_NOTES.md.
2. **No station at the entry point** (Bhimnagar barrage/Birpur) and none
   in Nepal; the whole Nepal stretch (61,788 km² catchment at the
   barrage, 2008 Kusaha breach site) is unmonitored in Indian public
   data.
3. **CPCB real-time station** attested to exist (Hawapani + Lok Sabha
   Q.2626) but site name/coordinates unlocatable — recorded as a gap,
   not a row. A live-browser check of the RTWQM dashboard is the one
   step that could close it.
4. **NWMP 2023 not retrievable** (same timeout as Betwa/Son/Gandak) —
   would give a second year of WQ data.
5. **KOS-01 coordinate problem:** NWMP-published coordinates
   (25.386081, 87.092419) sit 125.8 km south of Birpur town — used as
   published, flagged in the row and in wq_NOTES.md.
6. **No per-plant lab data or technology** for any of the 3 STPs; 2 of 3
   budgets undisclosed; no discharge volume for any industry.
7. **No drain-mouth coordinates** for any Kosi drain; 3 towns ungeocoded
   (Raghunathpur, Nurpur, Shahjangi CTs); Nirmali's coordinate is a
   block-HQ administrative point only.
8. **Supaul distance discrepancy (unresolved):** the river worker's
   corridor note measured Supaul town at 10.1 km (just outside) against
   the 224.5 km clip, while the towns worker measured 7.22 km against a
   225.3 km clip of the same relation — different town points / clip
   endpoints. Supaul is in-corridor per the towns layer, which owns the
   measurement; the discrepancy is recorded in analysis.json.
9. **Length gap** (−13.7% vs published 260 km) unresolved — needs a
   channel-vintage check, not a geometry fix.
10. **No District Survey Report** (ghat inventory, lessee names,
    extraction volumes) located for the sand-mining row; the Bihar MPR
    annexure's 69 non-complying industries were not cross-checked
    unit-by-unit against the corridor.

## Overlaps and traps

- **Two rivers named Kosi.** The Ganga file holds exactly ONE Kosi row —
  Rampur Drain, Rampur, Uttar Pradesh, 69.49 MLD / 7.5 TPD (CPCB
  Pre-Monsoon 2023), plus a mapped 10.33 km drain course — which is the
  **western Kosi** (Uttarakhand/UP, joins the Ramganga), a different
  river. NOT re-rowed, NOT merged; recorded in drains_NOTES.md,
  river_NOTES.md and analysis.json.
- **Routing caveat on the STP rows:** the MPR drain table routes all
  three STP towns' drains to "Low lying area" — no source names a Kosi
  outfall for any of them. Inclusion rests on Kosi-sub-basin / Kosi
  Division grounds, stated in stps_NOTES.md. If a future source names a
  different receiving water, the row moves.
- **Katihar 55.50 MLD (₹356.99 cr sanctioned, tender stage) is a
  Mahananda town, not Kosi** — excluded, figures preserved in
  stp_budgets_NOTES.md for a future Mahananda file. Also excluded:
  Jogbani 4.25 MLD (Parman → Mahananda), Kishanganj 20.71 MLD
  (Mahananda), Khagaria (CPCB 2021's 4.5 MLD wetland bid-stage row
  recorded as a stale alternate, not rowed).
- **Purnia is on the Kosi's old course** (~46 km east of the present
  stem, near the Mahananda) and **Khagaria sits on the Burhi Gandak** —
  both flagged HQs only, routing stated on the rows. Jhanjharpur
  excluded on routing (Kamla, separate river).
- **Kursela, Simri Bakhtiarpur and Triveniganj are NOT Census 2011
  towns** — no rows, no invented populations. Bhimnagar is a hamlet.
- **Bihar election year is 2025, not 2020** — all 10 MLAs verified
  against 2025 winners.
- **Chopan possible double-count is a Son-file issue, not Kosi** — no
  equivalent found here.
- Ganga-file grep: zero Saharsa/Supaul/Madhepura mentions in
  `stp_accountability.csv` — no STP overlap or double count.
- STP ids use the fresh STP-KOS-001…003 prefix — no collision
  (STP-MAH is Mahanadi, STP-MHI is Mahi). WQ codes KOS-01…03.

## Wiring notes (for the next worker)

- Extend `loadRiverData`'s `stp_budgets.csv` load to Kosi.
- Lead with the flood-river framing and the no-Priority-class finding
  ("unlisted because it never met the listing criterion"), not a single
  worst number; state plainly the Kosi's problem is faecal contamination
  building downstream (Kurshela 6.4×), not organic load, and that the
  1.43 MLD drain load is a rounding error against the flood story.
- Industries have no discharge figures at all — do not present any
  industry number as a Kosi load; the sand-mining row is a pressure,
  not a discharge.
- WQ per-year columns are 2024 snapshots only; per-year chart shows
  "—" with the caveat.
- Never present the 2 proposed plants (29.42 MLD) or the under-
  construction Supaul 12.1 MLD as operating capacity; never present
  the western Kosi's Rampur figures as Bihar Kosi data.
- The Kosi is the LAST ranked river in the backlog (rank 17). After it:
  rank 18 Pennar & Vaigai (deprioritised), then the second wave —
  Ghaggar (needs a verification pass first), Brahmani, Cooum, Adyar,
  Bharathapuzha, Chaliyar (see `data/INDIA_RIVERS_BACKLOG.md`).
