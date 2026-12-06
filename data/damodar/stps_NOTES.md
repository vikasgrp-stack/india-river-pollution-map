# Damodar STPs — notes

Built 2026-11-27 (worker 3 of 5, Damodar dataset). Scope: sewage treatment
plants + plant budgets only. `stps.csv` (14 rows) + `stps.geojson`,
`stp_budgets.csv` (14 rows, 1:1 join on `stp_id`), build script
`work/build_stps_damodar.py`, geocoding `work/geocode_results.json`.

## Headline numbers (recomputed by the build script, not typed here)

- **14 rows, 31 physical plants, 284.44 MLD total capacity**
  - Operational: 6 rows / 48.44 MLD (BSL Bokaro 31.5, Bokaro 1.3 grouped,
    Dhanbad 0.64 grouped, Phusro 10 + 4, Durgapur City Centre 1.0)
  - Under construction: 7 rows / 232.00 MLD (Ramgarh 17 + 23, Dhanbad 5 × 192)
  - Proposed: 1 row / 4.00 MLD (Durgapur/Asansol)
- By state: Jharkhand 12 rows / 279.44 MLD; West Bengal 2 rows / 5.00 MLD
- Utilised: **32.91 MLD across 5 of the 6 operational rows — 69.4% of the
  47.44 MLD assessed capacity** (Durgapur's 1 MLD has no published utilisation
  figure, so it is excluded from the assessed denominator)
- **NGT: 0 meet / 0 fail / 14 not assessed. MoEFCC: 5 meet / 0 fail / 9 not
  assessed.**
- Budgets: **0 of 14 disclosed** (see `stp_budgets_NOTES.md`).

## Town table

| Town | State | Rows | Capacity (MLD) | Status |
|---|---|---|---|---|
| Bokaro Steel City | Jharkhand | 2 (1 + 4 plants) | 32.80 | operational |
| Dhanbad | Jharkhand | 6 (14 small + 5 × 192 MLD) | 192.64 | 0.64 operational, 192 under construction |
| Phusro | Jharkhand | 2 | 14.00 | operational |
| Ramgarh | Jharkhand | 2 | 40.00 | under construction |
| Durgapur | West Bengal | 2 | 5.00 | 1 operational, 4 proposed |

## Sources (raw files in `raw/`)

| Source | File | Used for |
|---|---|---|
| CPCB National Inventory of Sewage Treatment Plants, Mar 2021 | `cpcb_inventory_2021.pdf` | Baseline: Jharkhand rows Dhanbad 144 MLD, Phusro 15 MLD, Ramgarh 40 MLD (all proposed); West Bengal annexure has NO Damodar town |
| Jharkhand MPR, Jul-Aug 2026 (NMCG, OA 673/2018) | `jharkhand_mpr_jul-aug2026.pdf` + `.txt` | PRIMARY for all Jharkhand rows: Bokaro 32.8 (80%), Dhanbad 0.64 (80%), Phusro 14 operational (44%), Ramgarh 40 MLD UC 66% (Dec 2026), Dhanbad 192 MLD UC (Dec 2028), 40 operational STPs / 40 complying / 0 non-complying |
| Jharkhand MPR, Jan 2026 | `jharkhand_mpr_jan2026.pdf` | Vintage check: Phusro 14 MLD UC 86% (Mar 2026), Ramgarh 40 MLD 55% (Jun 2026) |
| Jharkhand MPR, May 2025 | `jharkhand_mpr_may2025.pdf` + `.txt` | Vintage check: same Bokaro/Dhanbad aggregates; Phusro 14 MLD UC 65% (Sep 2025), Ramgarh 40 MLD 31% (Mar 2026), Dhanbad 192 MLD (Jul 2028) |
| Jharkhand MPR, Jun-Aug 2023 | `jharkhand_mpr_jun-aug2023.pdf` + `.txt` | Vintage check: Ramgarh 40 MLD "Under Tendering Process"; Dhanbad 192 MLD "Under Tendering Process" |
| Jharkhand MPR, Feb-Mar 2022 | `jharkhand_mpr_feb-mar2022.pdf` + `.txt` | Vintage check: Bokaro 1 STP 31.5 MLD, Dhanbad 1 STP 0.05 MLD; Phusro 15 MLD tender (NIT 19.03.21, 10 bids) |
| Jharkhand MPR, Sep 2020 (NMCG) | (browser read only) | "31.5 MLD Lagoon Based STP is under operation by Bokaro Steel Limited" — technology source for the BSL plant |
| UD&HD, Govt. of Jharkhand, report in NGT OA 200/2014 | `udhd_ngt_oa200_report.pdf` + `.txt` | Phusro = TWO STPs of 4 MLD and 10 MLD, sanction 15/12/2020, construction from 28.06.2023 |
| NGT OA 200/2014 compliance affidavit, Govt. of Jharkhand, 27-Nov-2025 | `ngt_oa200_2014_affidavit_jharkhand_20251127.pdf` + `.txt` | Ramgarh = TWO STPs of 17 MLD and 23 MLD (NMCG, Mar 2026 target); Chas STPs proposed, no capacities published |
| NMCG 46th Executive Committee, 23-Dec-2022 (PIB PRID 1886724) | (browser read only; PIB URL in `raw/SOURCES.md`) | Dhanbad: 5 STPs of total 192 MLD (18+21+75+60+18), I&D and other works, Rs 808.33 cr |
| West Bengal MPR, Dec 2025-Feb 2026 (NMCG, OA 673/2018) | `westbengal_mpr_feb2026.pdf` + `.txt` | PRIMARY for West Bengal: Durgapur City Centre 1.00 MLD operational (#59); Durgapur/Asansol 4.00 MLD under tendering (#12) |
| ADDA MPR, Jun 2020 (NMCG, OA 673/2018) | (browser read only) | Durgapur existing STP/ETP 13.82 MLD split (DMC 1, DSP 6, DPL 5, ABL 0.5, DVC 1.32); 2035 plan figures DMC 80 MLD, AMC 175 MLD, Asansol existing 0 |

Raw files shared with the other Damodar workers live in the same `raw/`
directory (OSM/Nominatim/Overpass, NGT order 13-Sep-2024, supplementary
affidavit, scientific-report XML, Wikipedia page) and are NOT used by this file.

## Compliance grading

- **NGT: nothing is graded.** No per-plant effluent lab values exist for any
  Damodar STP in any source read, so every row has `ngt_compliant` blank.
  This is the same rule as the Chambal file: a self-reported "compliant"
  flag is not lab evidence.
- **MoEFCC: 5 True, 9 blank.** The five Jharkhand operational rows (BSL
  Bokaro, Bokaro 1.3 MLD, Dhanbad 0.64 MLD, Phusro 10, Phusro 4) are marked
  MoEFCC True on the sole evidence of the Jul-Aug 2026 MPR's blanket
  self-reported flag ("No. of Complying STPs: 40, Non-complying: 0" — the
  detail table also marks each listed plant "Yes / Yes" for compliance).
  This is the Chambal MP-group precedent: the flag is recorded, but it is
  flagged here as a **self-reported artefact, not a lab-verified grade** —
  no BOD/COD/SS values back it. Durgapur City Centre 1 MLD is blank on both
  flags: the West Bengal MPR publishes no compliance information at all
  (no compliance column in its STP tables).
- `inspection_date` is blank on every row: no per-plant inspection date is
  published for any Damodar STP.

## Grouped rows (2 rows, 18 physical plants)

- **Bokaro 1.3 MLD (4 STPs)** — the Jul-Aug 2026 MPR counts "Bokaro 5 STPs
  32.8 MLD". The 31.5 MLD plant is the BSL lagoon STP (Sep 2020 MPR). The
  remaining 4 JSPCB-counted plants total 1.3 MLD with no per-plant breakdown
  published; they are preserved as one grouped row so the published total is
  not lost. Their nature (municipal STP vs septage/FSTP units) is not
  specified in the MPRs.
- **Dhanbad 0.64 MLD (14 STPs)** — same pattern: the MPRs count "Dhanbad 14
  STPs 0.64 MLD" with no per-plant breakdown. The pre-2023 MPRs listed a
  single Dhanbad unit of 50 KLD (0.05 MLD); the 14-unit JSPCB count
  supersedes it. Again, the units' exact nature is not specified.

## Derived utilisation figures (flagged, not measured)

The MPRs publish utilisation as a **percentage per town**, not per plant.
Where a town's plants share one published percentage, the row's
`utilised_mld` is derived from that percentage and flagged here:

- Bokaro 80% → BSL 31.5 × 0.80 = **25.20 MLD**; Bokaro 1.3 × 0.80 = **1.04 MLD**
- Dhanbad 80% → 0.64 × 0.80 = **0.51 MLD**
- Phusro 44% → 10 × 0.44 = **4.40 MLD**; 4 × 0.44 = **1.76 MLD** (44% of the
  combined 14 MLD = 6.16 MLD, split proportionally)

If a later source publishes per-plant utilisation, replace these derived
values with the published ones and update this note.

## Vintage conflicts and superseded figures

- **Phusro 15 MLD → 14 MLD.** CPCB 2021 and the Feb-Mar 2022 MPR list a
  15 MLD Phusro plant (proposed / tendering). The built project is 14 MLD
  (10 + 4). The June 2020 MPR DPR note describes a 15 MLD scheme as
  SBR 14 MLD + Phytorid 1 MLD; the built 10 + 4 split is from the UD&HD
  NGT report (2023 construction). Technology for the built plants is NOT
  published, so both Phusro rows have `technology` blank — the SBR/Phytorid
  description belongs to the superseded 15 MLD DPR, not the built plants.
- **Ramgarh completion slipped Mar 2026 → Dec 2026.** The NGT affidavit
  (27-Nov-2025) targets March 2026; the Jul-Aug 2026 MPR lists Dec 2026 at
  66% progress (Jan 2026 MPR had Jun 2026 at 55%; May 2025 MPR had Mar 2026
  at 31%). The 17 + 23 MLD split is from the affidavit; the MPRs only ever
  publish the combined 40 MLD. Which capacity serves the northern zone
  (8 drains, 9.15 MLD) vs the southern zone (13 drains, 12.61 MLD) is NOT
  published — do not assign zones to capacities.
- **Dhanbad 192 MLD completion slipped Jul 2028 → Dec 2028.** May 2025 MPR
  (Jul 2028) vs Jul-Aug 2026 MPR (Dec 2028). No physical-progress % is
  published for the Dhanbad scheme in any MPR read.
- **Dhanbad CPCB 144 MLD superseded.** CPCB 2021 row 7 proposes a 144 MLD
  Dhanbad plant; the approved scheme is the NMCG 192 MLD five-plant project
  (46th EC, Dec 2022). The 144 MLD figure is not used.
- **CPCB 2021 misses live plants.** The inventory's Jharkhand annexure
  (12 rows) has no Bokaro entry at all — the 31.5 MLD BSL plant, operational
  since at least 2020, and the 50 KLD Dhanbad unit are both absent. Its West
  Bengal annexure (65 rows) has no Damodar-basin town (no Asansol, Durgapur,
  Raniganj or Bardhaman). CPCB 2021 therefore contributes zero West Bengal
  rows and only the three proposed Jharkhand rows (of which the 144 MLD
  Dhanbad figure is superseded — see above).

## Per-plant trace

| id | Plant | Capacity | Status | Basis |
|---|---|---|---|---|
| STP-DAM-001 | BSL Bokaro | 31.5 | operational | Sep 2020 MPR (lagoon, operational); Jul-Aug 2026 MPR (Bokaro 32.8, 80%) |
| STP-DAM-002 | Bokaro (4 STPs) | 1.3 | operational | Jul-Aug 2026 MPR (Bokaro 5 / 32.8 MLD, 80%) |
| STP-DAM-003 | Dhanbad (14 STPs) | 0.64 | operational | Jul-Aug 2026 MPR (Dhanbad 14 / 0.64 MLD, 80%) |
| STP-DAM-004 | Phusro 10 MLD | 10 | operational | UD&HD report (10 + 4 split); Jul-Aug 2026 MPR (14 MLD, 44%); NMCG IG 20-Jan-2026 (10 MLD commissioned) |
| STP-DAM-005 | Phusro 4 MLD | 4 | operational | UD&HD report (10 + 4 split); Jul-Aug 2026 MPR (operational); NMCG IG 06-Feb-2026 (final stage, deadline 25-Feb-2026) |
| STP-DAM-006 | Ramgarh 17 MLD | 17 | under construction | NGT affidavit 27-Nov-2025 (17 + 23); Jul-Aug 2026 MPR (40 MLD, 66%, Dec 2026) |
| STP-DAM-007 | Ramgarh 23 MLD | 23 | under construction | Same as 006 |
| STP-DAM-008 | Dhanbad 18 MLD | 18 | under construction | NMCG 46th EC (18+21+75+60+18); Jul-Aug 2026 MPR (192 MLD, Dec 2028) |
| STP-DAM-009 | Dhanbad 21 MLD | 21 | under construction | Same as 008 |
| STP-DAM-010 | Dhanbad 75 MLD | 75 | under construction | Same as 008 |
| STP-DAM-011 | Dhanbad 60 MLD | 60 | under construction | Same as 008 |
| STP-DAM-012 | Dhanbad 18 MLD | 18 | under construction | Same as 008 — second 18 MLD plant; the two are indistinguishable in the sources (same capacity, no names/locations) |
| STP-DAM-013 | Durgapur City Centre | 1 | operational | WB MPR Feb 2026 (#59, DMC, 1.00 MLD); ADDA Jun 2020 (DMC 1 MLD) |
| STP-DAM-014 | Durgapur/Asansol | 4 | proposed | WB MPR Feb 2026 (#12, MED, under tendering/proposal) |

## Checked and excluded (no row)

- **Durgapur industrial ETPs** — DSP 6 MLD, DPL 5 MLD, ABL 0.5 MLD,
  DVC 1.32 MLD (ADDA Jun 2020, total 13.82 MLD incl. DMC 1 MLD). These are
  industrial effluent plants, not municipal STPs; excluded, figures recorded
  here. (DVC's treated effluent is planned for re-use after the upcoming
  Asansol/Durgapur STP project, per the WB MPR.)
- **Chirkunda FSTP 0.012 MLD** — faecal-sludge plant, trial run, 9%
  utilised (May 2025 MPR detail table). Micro-unit / FSTP scale, excluded
  per the Chambal micro-unit precedent.
- **Chas septage plant 0.089 MLD** — under construction (Jul 2026 target),
  septage/FSTP scale, excluded. Chas **municipal** STPs are proposed
  (affidavit: land identified, funds awaited, operational by Dec 2026) but
  **no capacities are published anywhere** — no row can be built. This is
  the biggest gap in the Jharkhand file: Chas drains carry 12.44 MLD.
- **Raniganj** — no STP; Asansol MC's existing capacity is 0 MLD (ADDA Jun
  2020), the 175 MLD figure is a 2035 planning target.
- **Bardhaman (Burdwan)** — no STP found in any source; AMRUT shows no
  sewerage project for Bardhaman (water supply only).
- **Purulia** — Kangsabati basin, not Damodar; out of scope.
- **Sindri** — HURL Sindri ETP/STP is industrial (fertiliser plant, zero
  liquid discharge); excluded.
- **Katras, Chandrapura** — no municipal STP found in any source.
- **BSL "30 MGD SBR STP, Rs 50 cr" press claim** (bharathorizon.com,
  ~Oct 2025) — uncorroborated: no SAIL / Steel Ministry corroboration
  found; the Ministry's Jan 2026 post is about a 1,750 m³/hr (42 MLD)
  industrial effluent treatment plant, not a sewage STP; the article itself
  says Rs 50 cr is annual savings, not project cost. NOT included.
- **WB private STPs, ~78 MLD** — the WB MPR notes "Sewage treatment
  capacity in Private STP is approximately 78 MLD" with no breakdown; cannot
  be attributed to any plant or town, so no rows. Recorded here only.
- **Durgapur/Asansol 2035 plan figures (DMC 80 MLD, AMC 175 MLD)** — ADDA
  Jun 2020 planning targets, not sanctioned projects; not rowed.

## Coordinates

All rows are town centroids from Nominatim (`coord_accuracy`
"town-centroid"), saved in `work/geocode_results.json`. No public source
gives plant-site coordinates; none were invented. Towns: Bokaro Steel City
(23.6579595, 86.0839161), Dhanbad (23.7952809, 86.4309638), Phusro
(23.7601823, 85.9755003), Ramgarh (23.6934790, 85.5215989), Durgapur
(23.5350475, 87.3380425). The Durgapur/Asansol proposed row is geocoded to
Durgapur (listed first in the MPR).

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **0 of 14 plants are
plotted at their actual sites** — every row stays a town centroid, with the
reason recorded in its `notes` field (`coord_source` /
`coord_confidence` left blank). **0 of 48.44 MLD operational capacity
verified.**

- **BSL Bokaro 31.5 MLD lagoon plant (STP-DAM-001)** — no lagoon footprint
  found in three z15 wide frames (township centre; south toward Garga Dam;
  west toward Chas), and no place pin exists. The SAIL EC compliance
  report confirms the lagoon plant's capacity (31.972 MLD) but gives no
  site location. The steel plant's own water reservoirs are a confusion
  risk, so no candidate was claimed.
- **Phusro 10 + 4 MLD (STP-DAM-004, STP-DAM-005)** — no treatment
  footprint found (z15 wide centre + z16 town centre + z15 riverbank
  offset toward the Damodar). Both plants were only commissioned in
  Jan–Feb 2026 (NMCG), so the imagery may predate the build.
- **Ramgarh 17 + 23 MLD, under construction (STP-DAM-006, STP-DAM-007)**
  — no construction footprint found (z15 wide centre + z16 town centre +
  z15 south offset); no published site location for either plant.
- **Grouped small units (STP-DAM-002 Bokaro 1.3 MLD / 4 units; STP-DAM-003
  Dhanbad 0.64 MLD / 14 units)** — no per-plant breakdown is published;
  individual units are sub-1 MLD scale with no distinct footprint
  identifiable on satellite. No frames spent.
- **Dhanbad 192 MLD, under construction (STP-DAM-008–012)** — no plant
  names or locations are published for any of the five plants (NMCG 46th
  EC capacity-only approval), so no satellite search was possible.
- **Durgapur City Centre 1 MLD (STP-DAM-013)** — sub-1 MLD packaged
  unit, no distinct footprint identifiable on satellite; no place pin or
  published site location. No frames spent.
- **Durgapur/Asansol 4 MLD, proposed (STP-DAM-014)** — nothing built; no
  satellite search (WB MPR: under tendering/proposal stage).

The `coord_source`, `coord_confidence` and `notes` columns were added to
`stps.csv` and `stps.geojson` by this pass (CSV↔GeoJSON cross-check: 0
mismatches; no other column changed). Local verification (local server +
Playwright, Damodar filter) still to run: with no verified plants, all 14
markers remain stacked on the 5 town centroids, as before.

## Biggest gaps (for the coordinator)

1. No per-plant effluent lab values for ANY Damodar STP — NGT compliance
   cannot be graded at all; the MoEFCC "5 meet" rests on a single
   self-reported MPR flag.
2. No operator names except BSL (Bokaro Steel Ltd); no technology published
   except the BSL lagoon plant.
3. Chas municipal STPs: proposed with land identified and a Dec 2026 target
   but no published capacities — no row possible.
4. Dhanbad's 14 small units (0.64 MLD) and Bokaro's 4 small units (1.3 MLD)
   have no per-plant breakdown; grouped rows preserve the totals.
5. The five Dhanbad 192 MLD plants have no names or locations; the two
   18 MLD plants are indistinguishable.
6. No per-plant utilisation figures — all utilisation is town-level % and is
   split proportionally (derived, see above).
7. Durgapur City Centre 1 MLD has no utilisation, technology or compliance
   figure in any source.
