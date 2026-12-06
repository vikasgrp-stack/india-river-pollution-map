# Cooum — STPs — NOTES

Build: `work/stps/build_stps_cooum.py` (run 2026-11-29). Outputs:
`stps.csv`, `stps.geojson`, `stp_budgets.csv` — 6 rows, 6 physical plants,
GeoJSON 1:1 with the CSV. IDs use the fresh prefix `STP-COO-001…006`.
Raw transcription: `work/stps/raw_mpr_july2026_cooum_stps.txt`.
Row order is capacity descending (Ghaggar convention); the MPR §IV serial
numbers are recorded in each row's `source` field.

## Headline numbers

| | Rows | Capacity (MLD) | Utilised (MLD) |
|---|---|---|---|
| Operational | 5 | 192.2 | 181.35 |
| Non-operational | 1 | 34.0 | 0.00 |
| **Total** | **6** | **226.2** | **181.35** |

- Utilisation: **80.2% of total installed capacity** (181.35 / 226.2);
  **94.4% of operating capacity** (181.35 / 192.2). The gap between
  capacity and utilisation is almost entirely the single non-operational
  34 MLD unit — the five running plants are near-full.
- NGT: **0 meet / 0 fail / 6 not assessed.** MoEFCC: **0 / 0 / 6.**
  No NGT or MoEFCC grade is published for any Cooum plant (see below).
- Budgets disclosed: **0 of 6** (see `stp_budgets_NOTES.md`).

| id | Plant | Tech | Cap (MLD) | Utilised (MLD) | Status | MPR S.No. |
|----|-------|------|-----------|----------------|--------|-----------|
| STP-COO-001 | Koyambedu STP Zone-III 120 MLD | ASP | 120 | 113.59 | operational | 2 |
| STP-COO-002 | Koyambedu STP Zone-III 60 MLD | ASP | 60 | 56.75 | operational | 1 |
| STP-COO-003 | Koyambedu STP Zone-III 34 MLD | ASP | 34 | 0.00 | non-operational | 6 |
| STP-COO-004 | CRRT – Langs Garden TTUF 10 MLD | TTUF | 10 | 9.18 | operational | 5 |
| STP-COO-005 | CRRT – Nungambakkam MSTP 1.2 MLD | — | 1.2 | 0.94 | operational | 4 |
| STP-COO-006 | CRRT – Chetpet MSTP 1.0 MLD | — | 1.0 | 0.89 | operational | 3 |

## Lead source and edition

- **TN Monthly Progress Report in NGT OA 673/2018, July 2026 (NMCG),
  §IV "Details of each existing STP", Cooum block** — the river-tagged,
  plant-by-plant list. All 6 rows, capacities and utilised figures are
  transcribed exactly as published; the printed subtotals (226.2 /
  181.35 MLD) reconcile exactly with the row sums.
- **Edition check (2026-11-29): July 2026 is the newest FULL MPR with a
  §IV plant table.** The "August 2026" TN file on NMCG is the GIST only
  (state totals 125 STPs / 2409.63 MLD, WQ ranges) — it carries NO §IV
  per-plant river table, so it cannot re-row the Cooum plants. No
  September or October 2026 full TN MPR was found on nmcg.nic.in.
  When a newer full MPR appears, re-pull §IV and re-check the river
  assignment (see trap below) — utilised figures move every month.
- Cross-edition stability: the Cooum 226.2 MLD total is unchanged from
  MPR Sept 2024 to July 2026. The Adyar list did move in the same period
  (181.6 → 158.6 MLD; a 23 MLD Nesapakkam unit dropped out) — see trap.

## Why NGT / MoEFCC are blank

The MPR marks every plant "Complied". That is the **TNPCB MPR compliance
status** — general compliance, not a published NGT grade. No BOD/COD/FSS
discharge values are given per plant in the MPR, so NGT compliance cannot
be independently graded from this document. `ngt_compliant` and
`moefcc_compliant` are therefore **blank on all 6 rows** (Vaigai/Cauvery
precedent: inventory "Compiled" is general compliance, not an NGT grade).
The CPCB 2021 inventory's "Compiled" is the same kind of general status.
No per-plant effluent lab values or inspection dates are published for
any Cooum plant — `inspection_date` is blank on all rows.

## Operators

- The MPR §IV Cooum block sits under a "CMWSSB" heading: the three
  Koyambedu units are operated by the **Chennai Metropolitan Water Supply
  and Sewerage Board (CMWSSB)**.
- The three modular units are named "CRRT – …" and are operated by the
  **Chennai Rivers Restoration Trust (CRRT)**.
- No private contractor names are given in the MPR for any of the 6 plants.

## Technology

- Koyambedu trio: **ASP**, per CPCB National Inventory of STPs 2021,
  §4.30 Tamil Nadu annexure rows 6–8 (commissioned 10-07-2005, 22-12-2014
  and 05-07-1978 respectively). The MPR §IV table has no technology column.
- Langs Garden: **TTUF** (tertiary treatment ultrafiltration) — in the MPR
  plant name itself; corroborated by CMWSSB's 2021 NGT OA 171/2021 filing
  calling it a 10 MLD ultrafiltration plant.
- Chetpet / Nungambakkam MSTP: **blank**. MSTP = modular STP — a form
  factor, not a process technology — and no process is published in either
  source.

## CPCB 2021 cross-check (fallback only — the MPR is newer and river-tagged)

- Corroborates the three Koyambedu units exactly (60 / 120 / 34 MLD, ASP,
  Operational, "Compiled") and gives their commissioning dates (above).
- **The three CRRT modular units do not appear in the 2021 inventory at
  all** ("Chetpet": zero matches in the whole document). Consistent with
  CMWSSB's 2021 filing in NGT OA 171/2021: Chetpet 1 MLD 95% complete,
  Nungambakkam 1.2 MLD 66%, Langs Garden 10 MLD 34% — under construction
  in 2021, operational by July 2026.
- **Status change, not a conflict:** the CPCB 2021 inventory lists the
  34 MLD Koyambedu unit as Operational (34 MLD utilised); the July 2026
  MPR lists it Non-Operational with flow diverted to the 120 + 60 MLD
  units in the same compound. The newer source is used. The exact date
  it stopped operating is not established (it was still Operational with
  25.67 MLD utilised in the May 2021 MPR).

## TRAPS — read before reusing these rows

1. **River assignment moves between MPR editions.** In MPR Sept 2024 the
   same plants were Cooum 226.2 MLD but Adyar **181.6 MLD** (including a
   23 MLD Nesapakkam unit then non-operational / under study for rehab);
   by July 2026 that 23 MLD unit has dropped out of the Adyar list
   entirely. Always cite the edition used (July 2026 here) and never mix
   editions.
2. **Buckingham Canal plants are NOT Cooum plants.** The MPR lists them
   separately under "III Buckingham Canal": **588 MLD / 395.05 utilised**
   (Kodungaiyur 2×120, Perungudi 60+54+60, Sholinganallur 18,
   Thiruvottriyur 31, Kodungaiyur Zone I & II 110, Villivakkam 5,
   Perungudi TTUF 10). Do NOT add them to Cooum totals. Cooum + Adyar +
   Buckingham Canal subtotal in the MPR: 972.8 MLD / 728.88 utilised
   (22 plants) — reconciles exactly (226.2 + 158.6 + 588).
3. **Do not build the Adyar from this file.** The Adyar's 6 rows (158.6
   MLD) are a separate dataset.
4. **"Choolaimedu" vs "Nungambakkam".** The CMWSSB APR 2023–24 modular
   list names the 1.2 MLD unit "Choolaimedu"; the MPR calls it
   "CRRT–Nungambakkam MSTP". Adjacent localities, same 1.2 MLD unit.
   The MPR name is used for the row.

## NOT rowed — two small plants the 2021 inventory links to the Cooum

The CPCB 2021 inventory (TN annexure) records two further plants with
Cooum discharge that the July 2026 MPR does **not** river-tag to the
Cooum, so they are NOT rowed here (the MPR's published Cooum subtotal is
exactly the 6 rows above; adding them would break it):

- **Tiruvallur Municipality STP, 6.208 MLD, ASP, Operational** (CPCB 2021
  row 54): "Discharged partly into Putlur Eri and remaining quantity
  into cooum river". The July 2026 MPR lists "Tiruvallur 6.20 MLD"
  (DMA section, row 42) with no river tag.
- **Thiruverkadu / Thirumazhisai Town Panchayat STP, 3 MLD, ASP,
  Operational** (CPCB 2021 row 56): "Cooum River near the [Tirumazhisai]".
  The July 2026 MPR lists "Thirumazisai TP(PRS) 3.0 MLD" (DTP section,
  row 107) with no river tag.

Flag for the coordinator: if a later MPR river-tags either plant to the
Cooum, it becomes a 7th/8th row. (Avadi's 36 + 4 MLD plants, listed
untagged in the same MPR, are in the Cooum catchment geographically but
are likewise not river-tagged to the Cooum in any source consulted —
not rowed, same flag.)

## City-wide cross-checks (alternates — do NOT merge into Cooum figures)

- **CMWSSB Annual Performance Report 2023–24: 899.8 MLD installed**
  across 5 clusters (Kodungaiyur 350, Koyambedu 214, Nesapakkam 154,
  Perungudi 126, Thiruvottriyur 31) + 4 modular units 6.8 MLD
  (Chetpet 1, Choolaimedu 1.2, Todd Hunter Nagar 4, Kotturpuram 0.6).
  Via Spirit of Chennai, "Chennai Sewage Treatment Capacity" (checked
  23 Oct 2026). Consistency check: Koyambedu 214 = 34+60+120, exactly
  the three MPR Cooum Koyambedu units (the 34 MLD counts in installed
  capacity even though non-operational in July 2026); modular 6.8 =
  the MPR's Cooum Chetpet 1.0 + Nungambakkam 1.2 plus the Adyar's
  Todd Hunter Nagar 4 + Kotturpuram 0.6.
- **The same APR repeats an older 727 MLD figure in a later section —
  internal inconsistency.** Use 899.8 MLD as the APR's headline capacity
  table; do not merge the two figures. The 727 MLD figure is CMWSSB's
  2021 report to NGT OA 171/2021 (727 MLD across 12 plants) — older,
  superseded by the APR.
- **Chennai sewage generation 680 MLD** (CMWSSB corrected estimate, TN MPR
  Feb 2021 — based on water consumption of the whole GCC population) is
  **city-wide, NOT a Cooum figure**. Never present it as one. No
  river-split sewage generation (Cooum vs Adyar separately) is published.
- State context (MPR July 2026 §IV): TN total 122 STPs / 2382.71 MLD;
  PRS 28 STPs / 503.41 MLD; PRS sewage generation 695.71 MLD.

## Coordinates

All 6 plants are in Chennai; no plant-gate coordinates are published.
Town centroid was used for all rows before the satellite pass below,
`coord_accuracy` "town-centroid":
**Chennai, Tamil Nadu, India — 13.08404, 80.28274** (map.geocode,
matched_level CITY, relevance 100, 2026-11-29). All 6 rows therefore
shared one coordinate pair; downstream wiring spreads same-centroid
plants on a tiny spiral (established convention). The plant localities
(Koyambedu, Chetpet, Nungambakkam, Langs Garden) are in the plant names.

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **3 of 6 plants are
now plotted at their actual site** (`coord_accuracy`:
"satellite-verified", 214.00 of 226.20 MLD, 94.6% of capacity), all
MEDIUM confidence: the campus is positively identified on satellite
imagery, but co-located units within the campus are not separately
attributable, so the campus's plants share one campus-centroid point.

- **Koyambedu campus (13.0664, 80.2009)** — STP-COO-001 (120 MLD ASP),
  STP-COO-002 (60 MLD ASP), STP-COO-003 (34 MLD ASP, non-operational).
  Large walled treatment campus on the Cooum's north bank: round
  clarifiers, rectangular aeration basins, digesters and green
  maturation ponds; Google Maps place pin "Koyambedu Sewage Treatment
  Plant" (13.0674, 80.2008) lands on the northern ponds, and the TNPCB
  consent puts the 34 MLD STP at S.F.No. 1/1, Kaliamman Koil St,
  Koyambedu — the same compound. The 34 MLD unit's flow is diverted to
  the 120 + 60 MLD units in the same compound (MPR remark), so sharing
  the campus point is consistent with the record.

Not verified (3 plants — coords left as the Chennai town centroid,
reason in each row's `notes`):
- **Langs Garden TTUF 10 MLD (STP-COO-004)** — no distinct treatment
  footprint in satellite search (2 z16 frames over Langs Garden Road,
  Pudupet and the Cooum bank); a compact tertiary ultrafiltration unit
  has no clarifier/basin signature identifiable from satellite.
- **Nungambakkam MSTP 1.2 MLD (STP-COO-005)** — modular packaged unit
  (near Choolaimedu railway bridge); no distinct footprint identifiable
  on satellite — no frames spent.
- **Chetpet MSTP 1.0 MLD (STP-COO-006)** — modular packaged unit; no
  distinct footprint identifiable on satellite — no frames spent.

## Biggest gaps

1. **No per-plant NGT/MoEFCC grade** — the MPR's "Complied" cannot be
   graded against NGT discharge standards without per-plant effluent
   values, which no public source gives for these plants.
2. **No per-plant build cost, contractor, or dates** — 0 of 6 disclose
   any budget figure (see `stp_budgets_NOTES.md`).
3. **No process technology for the two MSTP units** — only the form
   factor (modular) is published.
4. **No inspection/monitoring dates** for any Cooum plant in the MPR.
5. **Upstream Cooum-catchment plants (Tiruvallur, Thirumazhisai, Avadi)
   are not river-tagged in the lead source** — the Cooum list may be
   incomplete upstream of the city; the MPR's own river tagging is the
   constraint, and it is recorded above rather than worked around.
6. **Utilised figures are monthly snapshots** — they move every MPR
   edition (e.g. Cooum utilised was 177.91 in Mar 2026, 184.16 in Apr,
   187.42 in May, 181.35 in July). The July 2026 snapshot is the rowed
   value; do not treat it as an annual mean.
