# Adyar — STPs — NOTES

Build: `work/stps/build_stps_adyar.py` (run 2026-11-29). Outputs:
`stps.csv`, `stps.geojson`, `stp_budgets.csv` — 6 rows, 6 physical plants,
GeoJSON 1:1 with the CSV. IDs use the fresh prefix `STP-ADY-001…006`.
Raw transcription: `work/stps/raw_mpr_july2026_adyar_stps.txt`.
Raw PDF + extraction: `work/stps/raw/tn_mpr_july2026.pdf(.txt)`.
Row order is capacity descending (Ghaggar convention); the MPR §IV serial
numbers are recorded in each row's `source` field.

## Headline numbers

| | Rows | Capacity (MLD) | Utilised (MLD) |
|---|---|---|---|
| Operational | 6 | 158.6 | 152.48 |
| Non-operational | 0 | 0.0 | 0.00 |
| **Total** | **6** | **158.6** | **152.48** |

- Utilisation: **96.1% of total installed capacity** (152.48 / 158.6) —
  and the same 96.1% of operating capacity, since all 6 plants are
  operational. The Adyar plants run nearer full than any other river
  built so far (Cooum 80.2% of total / 94.4% of operating).
- NGT: **0 meet / 0 fail / 6 not assessed.** MoEFCC: **0 / 0 / 6.**
  No NGT or MoEFCC grade is published for any Adyar plant (see below).
- Budgets disclosed: **0 of 6** (see `stp_budgets_NOTES.md`).

| id | Plant | Tech | Cap (MLD) | Utilised (MLD) | Status | MPR S.No. |
|----|-------|------|-----------|----------------|--------|-----------|
| STP-ADY-001 | Nesapakkam STP Zone-IV 54 MLD | ASP | 54 | 47.34 | operational | 8 |
| STP-ADY-002 | Nesapakkam STP Zone-IV 50 MLD | — | 50 | 52.11 | operational | 9 |
| STP-ADY-003 | Nesapakkam STP Zone-IV 40 MLD | ASP | 40 | 39.50 | operational | 7 |
| STP-ADY-004 | Nesapakkam TTUF 10 MLD | TTUF | 10 | 9.33 | operational | 10 |
| STP-ADY-005 | CRRT – Todd Hunter Nagar MSTP 4 MLD | — | 4 | 3.61 | operational | 11 |
| STP-ADY-006 | CRRT – Kotturpuram MSTP 0.6 MLD | — | 0.6 | 0.59 | operational | 12 |

## Lead source and edition

- **TN Monthly Progress Report in NGT OA 673/2018, July 2026 (NMCG),
  §IV "Details of each existing STP", Adyar block** — the river-tagged,
  plant-by-plant list. All 6 rows, capacities and utilised figures are
  transcribed exactly as published; the printed subtotals (158.6 /
  152.48 MLD) reconcile exactly with the row sums.
- **Edition check (2026-11-29): July 2026 is the newest FULL MPR with a
  §IV plant table.** The "August 2026" TN file on NMCG is the GIST only
  (state totals 125 STPs / 2409.63 MLD, WQ ranges) — it carries NO §IV
  per-plant river table, so it cannot re-row the Adyar plants. No
  September or October 2026 full TN MPR was found on nmcg.nic.in.
  When a newer full MPR appears, re-pull §IV and re-check the river
  assignment (see trap below) — utilised figures move every month.

## Why NGT / MoEFCC are blank

The MPR marks every plant "Complied". That is the **TNPCB MPR compliance
status** — general compliance, not a published NGT grade. No BOD/COD/FSS
discharge values are given per plant in the MPR, so NGT compliance cannot
be independently graded from this document. `ngt_compliant` and
`moefcc_compliant` are therefore **blank on all 6 rows** (Cooum/Vaigai/
Cauvery precedent: inventory "Compiled" is general compliance, not an
NGT grade). The CPCB 2021 inventory's "Compiled" is the same kind of
general status. No per-plant effluent lab values or inspection dates are
published for any Adyar plant — `inspection_date` is blank on all rows.

## Operators

- The MPR §IV Adyar block sits under a "CMWSSB" heading: the four
  Nesapakkam units are operated by the **Chennai Metropolitan Water Supply
  and Sewerage Board (CMWSSB)**.
- The two modular units are named "CRRT – …" and are operated by the
  **Chennai Rivers Restoration Trust (CRRT)**.
- No private contractor names are given in the MPR for any of the 6 plants.
  (P&C Adyar Water Projects Pvt Ltd is the concessionaire of the Adyar
  *restoration PPP project*, not the operator of these existing STPs.)

## Technology

- Nesapakkam 54 MLD: **ASP**, per CPCB National Inventory of STPs 2021,
  §4.30 Tamil Nadu annexure row 10 (commissioned 01-10-2014).
- Nesapakkam 40 MLD: **ASP**, per CPCB 2021 annexure row 9 (commissioned
  20-05-2006). The MPR §IV table has no technology column.
- Nesapakkam 50 MLD: **blank** — no matching row in the CPCB 2021
  inventory (only the 40 / 54 / 23 MLD Nesapakkam units appear there),
  so the 50 MLD unit post-dates the inventory and no process technology
  is published.
- Nesapakkam TTUF: **TTUF** (tertiary treatment ultrafiltration) — in the
  MPR plant name itself (Cooum Langs Garden precedent). Absent from the
  CPCB 2021 inventory (zero "TTUF" matches in the whole document).
- Todd Hunter Nagar / Kotturpuram MSTP: **blank**. MSTP = modular STP —
  a form factor, not a process technology — and no process is published
  in either source. Both are absent from the CPCB 2021 inventory (zero
  matches for "Todd Hunter" and "Kotturpuram").

## CPCB 2021 cross-check (fallback only — the MPR is newer and river-tagged)

- Corroborates the Nesapakkam 40 and 54 MLD units exactly (ASP,
  Operational, "Compiled") and gives their commissioning dates (above).
- **The 23 MLD Nesapakkam unit (CPCB 2021 row 11, Apr-74, ASP,
  irrigation use) is the unit that dropped out of the Adyar list** —
  see trap 1. It is NOT rowed here.
- **The 50 MLD unit, the TTUF unit and both MSTP units do not appear in
  the 2021 inventory at all.**

## TRAPS — read before reusing these rows

1. **River assignment moves between MPR editions — and the Adyar is the
   river that moved.** In MPR Sept 2024 the Adyar list was **181.6 MLD /
   7 rows**, including a 23 MLD Nesapakkam unit (S.No. 13,
   Non-operational, "Under study for Rehab", **Not Complied**, 0 MLD
   utilised; 100.01 MLD utilised in total that month). By July 2026
   that unit has dropped out of the Adyar list entirely (158.6 = 181.6
   − 23). The 23 MLD unit is CPCB 2021 row 11 (Nesapakkam, Apr-74,
   ASP, irrigation use) — the oldest Nesapakkam unit. Always cite the
   edition used (July 2026 here) and never mix editions. The Sept 2024
   edition was re-pulled and verified 2026-11-29; its Adyar utilised
   figures (24.34 / 37.57 / 35.81 / – / 1.70 / 0.59 / 0) sum exactly
   to its printed 100.01.
2. **Buckingham Canal plants are NOT Adyar plants.** The MPR lists them
   separately under "III Buckingham Canal": **588 MLD / 395.05 utilised**
   (Kodungaiyur 2×120, Perungudi 60+54+60, Sholinganallur 18,
   Thiruvottriyur 31, Kodungaiyur Zone I & II 110, Villivakkam 5,
   Perungudi TTUF 10). Do NOT add them to Adyar totals. Cooum + Adyar +
   Buckingham Canal subtotal in the MPR: 972.8 MLD / 728.88 utilised
   (22 plants) — reconciles exactly (226.2 + 158.6 + 588).
3. **Do not build the Cooum from this file.** The Cooum's 6 rows (226.2
   MLD) are a separate dataset (`data/cooum/`).
4. **Utilised exceeds capacity on one row — as published.** The 50 MLD
   Nesapakkam unit is shown utilised 52.11 MLD (104.2% of capacity).
   Recorded exactly as published, not corrected. The same over-capacity
   pattern appears in the same §IV table's Buckingham Canal block
   (Perungudi 54 → 54.82, 60 → 63.38, Sholinganallur 18 → 20.14), so
   it is a reporting pattern in this MPR, not a transcription error.
5. **The Adyar PPP project's 14 new STPs (110 MLD) are NOT these rows.**
   The CRRT Apr 2026 restoration project proposes 14 STPs of 110 MLD
   capacity alongside 605 wet-outfall interceptions and 89 km of trunk
   sewer, under a PPP concession with P&C Adyar Water Projects Pvt Ltd.
   Those are proposed plants; the 6 rows here are the *existing* STPs.
   Do not merge the two lists.

## NOT rowed — Adyar-catchment plants the MPR does not river-tag to the Adyar

- **Tambaram STP, 30 MLD, Operational** (MPR July 2026 §IV, DMA section,
  row 69; 30.0 MLD utilised). Tambaram is on the Adyar, but the MPR
  lists it untagged in the DMA section, not in the Adyar block. Not
  rowed — same flag as Cooum's Tiruvallur / Thirumazhisai.
- **Pammal & Anagaputhur STP, 27 MLD** (DMA section, row 70; 2.5 MLD
  utilised, "under Trial run"). Pammal is on the Adyar; likewise
  untagged. Not rowed. (In MPR Sept 2024 it was still under construction,
  85% complete, due Nov 2024.)
- Flag for the coordinator: if a later MPR river-tags either plant to
  the Adyar, it becomes a 7th/8th row.

## City-wide cross-checks (alternates — do NOT merge into Adyar figures)

- **CMWSSB Annual Performance Report 2023–24: 899.8 MLD installed**
  across 5 clusters (Kodungaiyur 350, Koyambedu 214, Nesapakkam 154,
  Perungudi 126, Thiruvottriyur 31) + 4 modular units 6.8 MLD
  (Chetpet 1, Choolaimedu 1.2, Todd Hunter Nagar 4, Kotturpuram 0.6).
  Via Spirit of Chennai, "Chennai Sewage Treatment Capacity" (checked
  23 Oct 2026). Consistency checks: Nesapakkam 154 = 54+40+50+10 TTUF,
  exactly the four MPR Adyar Nesapakkam rows; modular 6.8 = the MPR's
  Cooum Chetpet 1.0 + Nungambakkam 1.2 plus the Adyar's Todd Hunter
  Nagar 4 + Kotturpuram 0.6.
- **The same APR repeats an older 727 MLD figure in a later section —
  internal inconsistency.** Use 899.8 MLD as the APR's headline capacity
  table; do not merge the two figures. The 727 MLD figure is CMWSSB's
  2021 report to NGT OA 171/2021 (727 MLD across 12 plants) — older,
  superseded by the APR.
- **Chennai sewage generation 680 MLD** (CMWSSB corrected estimate, TN MPR
  Feb 2021 — based on water consumption of the whole GCC population) is
  **city-wide, NOT an Adyar figure**. Never present it as one. No
  river-split sewage generation (Cooum vs Adyar separately) is published.
- State context (MPR July 2026 §IV): TN total 122 STPs / 2382.71 MLD;
  PRS 28 STPs / 503.41 MLD; PRS sewage generation 695.71 MLD.
- Outfall context (MPR July 2026 §X): Adyar **369 outfalls**; Cooum 325;
  839 across TN's 9 PRS. Counts only — no per-drain flows are published.

## Coordinates

All 6 plants are in Chennai; no plant-gate coordinates are published.
Town centroid was used for all rows before the satellite pass below,
`coord_accuracy` "town-centroid":
**Chennai, Tamil Nadu, India — 13.08404, 80.28274** (same Chennai town
centroid as `data/cooum/`; map.geocode, matched_level CITY, relevance
100, 2026-11-29). All 6 rows therefore shared one coordinate pair;
downstream wiring spreads same-centroid plants on a tiny spiral
(established convention). The plant localities (Nesapakkam, Todd Hunter
Nagar, Kotturpuram) are in the plant names.

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **4 of 6 plants are
now plotted at their actual site** (`coord_accuracy`:
"satellite-verified", 154.00 of 158.60 MLD, 97.1% of capacity), all
MEDIUM confidence: the campus is positively identified on satellite
imagery, but co-located units within the campus are not separately
attributable, so the campus's plants share one campus-centroid point.

- **Nesapakkam campus (13.0346, 80.1932)** — STP-ADY-001 (54 MLD ASP),
  STP-ADY-002 (50 MLD), STP-ADY-003 (40 MLD ASP), STP-ADY-004 (10 MLD
  TTUF). Large 45-acre walled campus near Jafferkhanpet: round
  clarifiers, white digester domes, rectangular basins; the CSE India
  Nesapakkam STP page gives the site as 13°02'10.0"N 80°11'37.4"E,
  landing inside the campus. The 23 MLD Nesapakkam unit is NOT in this
  file (it vanished from the July 2026 MPR without note) and is not
  rowed — the campus point covers only the four rowed units.

Not verified (2 plants — coords left as the Chennai town centroid,
reason in each row's `notes`):
- **Todd Hunter Nagar MSTP 4 MLD (STP-ADY-005)** — modular packaged
  unit (10 x 0.4 MLD, Saidapet); no distinct footprint in satellite
  search (z16 frame over Todd Hunter Nagar) — packaged units have no
  identifiable footprint.
- **Kotturpuram MSTP 0.6 MLD (STP-ADY-006)** — modular packaged unit;
  no distinct footprint identifiable on satellite — no frames spent.

## Biggest gaps

1. **No per-plant NGT/MoEFCC grade** — the MPR's "Complied" cannot be
   graded against NGT discharge standards without per-plant effluent
   values, which no public source gives for these plants.
2. **No per-plant build cost, contractor, or dates** — 0 of 6 disclose
   any budget figure (see `stp_budgets_NOTES.md`).
3. **No process technology for the 50 MLD Nesapakkam unit or the two
   MSTP units** — only the form factor (modular) or nothing is published.
4. **No inspection/monitoring dates** for any Adyar plant in the MPR.
5. **Utilised figures are monthly snapshots** — they move every MPR
   edition (e.g. Adyar utilised was 100.01 in Sept 2024, 152.48 in July
   2026; the Sept 2024 TTUF unit was even "Under Maintenance" with no
   utilisation recorded). The July 2026 snapshot is the rowed value;
   do not treat it as an annual mean. The 50 MLD unit's over-capacity
   utilisation (52.11 on 50) is as published — see trap 4.
6. **Adyar-catchment plants (Tambaram, Pammal & Anagaputhur) are not
   river-tagged in the lead source** — the Adyar list may be incomplete
   upstream of the city; the MPR's own river tagging is the constraint,
   and it is recorded above rather than worked around.
7. **The 23 MLD Nesapakkam unit's fate is unexplained** — non-operational
   and "Under study for Rehab" in Sept 2024, absent from the July 2026
   list with no note of decommissioning, rehab or re-assignment in either
   edition. A future MPR may restore it; re-check at each re-pull.
