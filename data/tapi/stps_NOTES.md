# Tapi STPs — build notes

## Headline numbers

- **84 rows / 87 physical plants** (3 rows each cover 2 physical plants — see
  "Grouped rows" below).
- **Total capacity 2,777.39 MLD.** Gujarat 69 rows / 2,546.74 MLD; Maharashtra
  9 rows / 182.60 MLD; Madhya Pradesh 6 rows / 48.05 MLD.
- **Status split:** operational 44 rows / 2,111.15 MLD; under trial run 1 row /
  51.72 MLD (Varachha, Surat); under construction 5 rows / 96.60 MLD; proposed
  34 rows / 517.92 MLD; not in operation 0.
- **Utilised 1,387.09 MLD** — Gujarat 1,348.49, Maharashtra 27.3, Madhya Pradesh
  11.3 — **65.7% of operational capacity** (2,111.15 MLD). Utilisation is
  published for 28 of the 44 operational rows; the 14 Tapi Suddhikaran village
  plants (clusters 1–4) and Karjan have no utilisation figure.
- **NGT compliance: 0 meet / 0 fail / 84 not assessed. MoEFCC: 0 / 0 / 84.**
  No per-plant effluent lab value is published for any Tapi STP (see
  "Compliance is not graded" below).
- **Budgets: 3 of 84 rows disclosed, Rs 335.35 crore** — see
  `stp_budgets_NOTES.md`. No funds-released, funds-utilised or contractor
  figure is published for any plant except Chopda's contractor (Surjit
  Construction, work order 04.10.2024).

## Finding

Surat is the best-documented stretch of the Tapi and the only part of the
river with a large, functioning STP layer: 11 Surat city sites alone total
1,812.50 MLD of capacity (65% of the whole basin's 2,777.39 MLD) and treat
1,243.48 MLD. Even so, Surat's headline is a claim, not a grade — the
Gujarat MPR's Annexure-I(A) "Compliance" column marks every Surat plant
"Compliance", but no per-plant BOD/COD/TSS lab value is published anywhere
in the MPR, the CPCB 2021 inventory, or the SMC material consulted, so no
plant is graded compliant on either standard. Outside Surat the layer is
thin: the whole of Madhya Pradesh contributes 25.5 MLD of operating
capacity (Burhanpur) and Maharashtra 78 MLD (Jalgaon, Nandurbar, Shirpur),
with 5 plants under construction and 34 proposed — 29 of them village
plants under 3 MLD. The Tapi's treatment capacity is therefore
overwhelmingly a Surat story, and even in Surat the evidence base is
monthly utilisation figures from a self-reported MPR, not lab data.

## Sources

| # | Source | Vintage used | What it supplied |
|---|---|---|---|
| 1 | Gujarat MPR in NGT OA 673/2018 (NMCG), **Aug 2026** — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/5_Gujarat%20-%20MPR%20August-%202026.pdf | 2026-08 | Primary for all 69 Gujarat rows: Annexure-I(A) (operational + trial run, capacities, utilisation, compliance flags), Annexure-I(C) (proposed Surat plants), Table-1 (Tapi Suddhikaran — Surat sites, SUDA cluster, village clusters 1–9) |
| 2 | Gujarat MPR in NGT OA 673/2018 (NMCG), **Jul 2026** — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/35_Gujarat%20-%20MPR%20July%202026.pdf | 2026-07 | Vintage check only: every Gujarat capacity is identical in Jul and Aug; utilisation differs month-to-month (see "Utilisation" below) |
| 3 | Madhya Pradesh MPR in NGT OA 673/2018 (NMCG), **Jul 2026** — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/22_Madhya%20Pradesh%20-%20MPR%20July%202026.pdf | 2026-07 | Primary for all 6 MP rows: Annexure-I (operational), Annexure-II (under construction + proposed) |
| 4 | Maharashtra MPR in NGT OA 673/2018 (NMCG), **Jul 2025** — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/59_Mahrashtra%20-%20MPR%20July%202025.pdf | 2025-07 | Primary for all 9 MH rows: Annexure-II (existing STPs), under-construction and proposed tables, river-wise gap-analysis table. **No Jul 2026 Maharashtra MPR was found on the NMCG site** after two searches; the MH rows are a year older than the GJ/MP rows and should be re-checked if a newer MPR appears |
| 5 | CPCB National Inventory of Sewage Treatment Plants, Mar 2021 (Gujarat, Maharashtra and MP annexures) | 2021-03 | Baseline/vintage only: technology for the Surat sites, Nandurbar and Shirpur; commissioning years; superseded capacities and utilisation (see "Supersession table") |
| 6 | MoHUA AMRUT portal — approved-project lists for Jalgaon, Burhanpur, Dhule and Surat (fetched by curl 2026-11-28; HTML copies in `raw/`) | 2026 | Budget figures — see `stp_budgets_NOTES.md` |
| 7 | SMC tender document, Tender Notice No. DMC/Drainage/03/2026-27 (Aug 2026) — 42 MLD STP at Saniya Hemad, via Scribd https://www.scribd.com/document/1077043588/TB-42-MLD-Saroli-Saniya-Hemad-07082026-Final-R2 | 2026-08 | Budget figure for the Saniya Hemad 42 MLD proposed plant — see `stp_budgets_NOTES.md` |
| 8 | NGT OA 50/2018 order dated 21.09.2020 (Nav Yuva Sangathan v Secretary, NWRWS&K Dept) — https://indiankanoon.org/doc/52516629/ | 2020-09 | Scheme-level Tapi figures (NRCD sanction, SUDA/SMC DPRs) — NOTES only, see `stp_budgets_NOTES.md`. The indiankanoon page could not be downloaded to `raw/` (curl returned nothing); the figures come from the order's text as returned in search results and are cited to the indiankanoon URL, not to a local copy |
| 9 | SMC drainage pages (suratmunicipal.gov.in/Departments/DrainageIntroduction) | undated | Vintage cross-check only: the 9 old SMC plants (Anjana 82.5, Bhesan 100, Bhatar 120, Karanj 100, Singanpore 100, Bamroli 100, Asarama 15, Khajod 25, Variav 84 = 726.5 MLD) predate the MPR augmentations; not used as a source for any row |

## Compliance is not graded

`ngt_compliant` and `moefcc_compliant` are blank on all 84 rows. The
Gujarat MPR Annexure-I(A) has a "Compliance" column that marks every listed
Surat/Kamrej/Bardoli/Mandvi/Vyara/Songadh plant "Compliance"; the MP MPR
Annexure-I marks both Burhanpur plants "Compliant" (and its header claims
"Complying 95, Non-complying 0" across the state's 95 operational STPs);
the MH MPR Annexure-II marks Jalgaon and Nandurbar "Non-Comply" and Shirpur
"Comply". All of these are self-reported flags with **no per-plant lab
value attached** — no BOD, COD, TSS, faecal coliform or any other effluent
parameter is published for any Tapi STP in any source consulted. Per the
standing rule, a self-reported flag is an artefact, never a grade, so the
flags are recorded here and in the per-row `source` strings, not in the
compliance columns.

Two flag conflicts are worth recording:

- **Nandurbar (STP-TAP-008):** CPCB 2021 says "Comply"; MH MPR Jul 2025 says
  "Non-Comply". Utilisation is 9.3 MLD in both. Both flags are artefacts.
- **Jalgaon Shivajinagar (STP-TAP-007):** MH MPR Jul 2025 Annexure-II says
  "Non-Comply" at 12 MLD utilised of 48 MLD.

## Utilisation

Utilisation is a monthly MPR figure, and it swings month to month. Gujarat
capacities are identical in the Jul 2026 and Aug 2026 MPRs, but utilisation
moved at almost every Surat site:

| Plant | Jul 2026 utilised (MLD) | Aug 2026 utilised (MLD) |
|---|---|---|
| Singanpore 255 | 183.90 | 177.06 |
| Karanj 211 | 159.15 | 179.97 |
| Bhatar 277 | 171.40 | 156.51 |
| Anjana 122 | 119.51 | 112.81 |
| Bamroli 215 | 96.01 | 86.40 |
| Bhesan 200 | 149.61 | 149.96 |
| Khajod 55 | 51.13 | 43.57 |
| Asarama 37.5 | 32.45 | 19.00 |
| Dindoli 167 | 97.49 | 111.69 |
| Variav-Kosad 220 | 158.68 | 180.90 |
| Gavier 53 | 31.38 | 25.61 |
| Valak 43.24 | 22.53 | 27.59 |
| Kamrej 50.09 | 24.40 | 21.90 |
| Dungra 0.52 | 0.43 | 0.47 |
| Kolibharthana 0.36 | 0.30 | 0.32 |
| Pasodara 10.02 | 9.96 | 9.87 |
| Kathor 16 | 15.70 | 12.33 |
| Bhartana 22.7 | 19.77 | 15.32 |
| Kholeshwar 0.38 | 0.26 | 0.26 |
| Dhoran Pardi 13.18 | **10.42** | **0.19** |
| Bardoli 11.3 | 7.63 | 8.00 |
| Mandvi 3.5 | 1.75 | 1.75 |
| Vyara 6.5 | 4.80 | 4.80 |
| Songadh 4.5 | 3.50 | 2.21 |

The **Dhoran Pardi collapse (10.42 → 0.19 MLD in one month)** is the
sharpest single-figure swing in the dataset and is flagged in the row
source; no explanation is given in either MPR. Asarama (32.45 → 19.00)
and Kathor (15.70 → 12.33) also fell hard. The Aug 2026 figures are used
throughout; Jul figures are recorded in the row sources as vintage checks.
Do not read a one-month utilisation figure as a plant's steady-state
performance.

Overall utilisation: 1,387.09 MLD treated against 2,111.15 MLD of
operational capacity = 65.7%. Surat's 11 sites run at 68.6%
(1,243.48 / 1,812.50). Jalgaon runs at 25% (12 / 48), Nandurbar 53%
(9.3 / 17.5), Shirpur 48% (6 / 12.5), Burhanpur 44% (11.3 / 25.5).

## Judgement calls

- **Khandwa is NOT in the Tapi file.** Khandwa town drains north to the
  Narmada via the Abna River (East Nimar gazetteer), not to the Tapi. The
  Narmada dataset already includes Khandwa's plants (24 MLD operational +
  12 MLD under construction). Including them here would double-count. This
  is the file's main cross-file trap.
- **Surat site rows are site aggregates.** Each of the 11 Surat rows is one
  row per site, as in CPCB 2021 and the MPRs, with the capacity summing the
  original plant plus later augmentations (commissioning years listed in the
  source strings, e.g. Bhatar 1999/2014/2017/2022). The physical-plant count
  treats each site as 1 plant, so 87 is a **lower bound** — the true number
  of trains/phases is higher. CPCB 2021 capacities for the same sites are
  much lower (Singanpore 155 vs 255, Karanj 140 vs 211, Bhatar 162 vs 277,
  Bamroli 100 vs 215, Bhesan 100 vs 200, Khajod 25 vs 55, Asarama 15 vs 37.5,
  Variav-Kosad 134 vs 220) because the augmentations postdate 2021; the MPR
  figures supersede them.
- **Grouped rows (3 rows, 87 physical plants):** Kamrej 50.09 MLD
  (Kamrej-1 18.5 + Kolvad (Vav-1) 16.09 + 15.5 MLD "for future" — the 15.5
  future component is counted inside the 50.09 total, so the row's capacity
  overstates operating capacity by 15.5 MLD); Pasodara 10.02 MLD (Pasodara
  4.45 + Laskana 5.57); Dhoran Pardi 13.18 MLD (Dhoran Pardi-2 12.5 + Dhoran
  Creek 1.18 — the components sum to 13.68, not 13.18; the MPR's own
  arithmetic is wrong by 0.5 MLD and the Annexure total is used). The
  two-village schemes Punagam + Unn Kosadi (0.65), Gamtalav Bujrang +
  Uskhed Khurd (0.45) and Ushker & Togapur (0.15) are each one scheme and
  are counted as 1 physical plant each.
- **Khadsad 100 MLD proposed (Surat) is EXCLUDED as a row.** It appears in
  the Gujarat MPR Jul 2026 Annexure-I(C) (#12, Khadsad 100 MLD) but is
  absent entirely from the Aug 2026 MPR, where Valak 100 MLD appears in its
  place. No explanation is given. Per the Mahanadi precedent (Rourkela Koel
  Nagar), a plant that vanishes between MPR vintages without explanation is
  not carried as a row; it is recorded here.
- **Tarsadi 9 MLD under construction is EXCLUDED.** It appears only in the
  Gujarat MPR Annexure-I(B) under-construction table with no PRS attribution
  and no town. Two same-named villages exist in Surat district — Tarsadi in
  Mahuva taluka (PIN 394350, pop. 2,079 in 2011) and Tarsadi in Mangrol
  taluka (PIN 394120, near Kosamba). The larger Mangrol one is the plausible
  9 MLD site and sits in the **Kim river basin, not the Tapi**. Basin
  attribution is unresolved, so no row is carried; the plant is recorded
  here, not in the CSV. (Not to be confused with Tarsada 0.82 MLD, Mandvi —
  STP-TAP-052, a Tapi Suddhikaran village plant.)
- **Ankleshwar 14 MLD under construction is EXCLUDED.** It appears in the
  Gujarat MPR Annexure-I(B) but Ankleshwar is on the Narmada and the plant
  is already in the Narmada dataset.
- **MP classification follows the MPR's own tables.** Nepanagar 3 MLD and
  0.7 MLD and Multai 0.85 MLD sit in the MP MPR Annexure-II "Proposed STPs"
  table even though the table says "Work Started" (25% / 0% / 0% progress);
  they are classified "proposed", per the Mahanadi precedent. Burhanpur
  18 MLD sits in the Annexure-II "Under Construction" table (5% progress,
  completion Aug-27) and is classified "under construction".
- **Varachha 51.72 MLD (STP-TAP-055) is "under trial run".** Annexure-I(A)
  says Under Trial Run; Table-1 says "Work 100% Completed, Non-Operational"
  with the raw-sewage intake line (~50 m) pending on a private-land issue.
  Status follows Annexure-I(A). Town is Surat (Varachha is a Surat suburb),
  although Table-1 lists the plant under Kamrej.
- **Kolibharthana capacity conflict:** Annexure-I(A) says 0.36 MLD;
  Table-1 says 4.3 MLD. The Annexure figure is used.
- **Kholeshwar capacity/status conflict:** Annexure-I(A) says 0.38 MLD,
  Operational; Table-1 says 0.33 MLD, Under Trial Run. The Annexure figure
  and status are used.
- **Bhartana (STP-TAP-033):** Table-1 calls the entry "Bharthana SPS 1 at
  TPS-83" (an SPS, not an STP); Annexure-I(A) carries it as a 22.7 MLD STP
  row. The row is kept as an STP on the Annexure's authority and the
  ambiguity is flagged here. It is not the Jat Bharthana 0.17 MLD village
  plant (STP-TAP-043).
- **Karjan 0.76 MLD (STP-TAP-035)** appears only in Table-1, not in
  Annexure-I(A); capacity and status only, no utilisation.
- **Valak is two different plants.** Valak 43.24 MLD (STP-TAP-027) is an
  operational SUDA plant on Valak creek, town Kamrej. Valak 100 MLD
  (STP-TAP-078) is a separate proposed SMC plant in Surat, new in the Aug
  2026 Annexure-I(C). They are not the same plant.
- **Mandvi trap.** The Mandvi in this file is Mandvi in Surat district, on
  the Tapi (Annexure-I(A) "Mandvi_S", 3.5 MLD). The Kutch Mandvi plants
  (Mandvi-1 5.3 MLD, Mandvi-2 3.2 MLD, Annexure-I(A) #123–124) are a
  different town on a different coast and are excluded.
- **Tributary towns included on basin grounds.** Bardoli and Vyara are on
  the Mindhola River, a Tapi tributary; Songadh is in Tapi district on the
  Tapi/Mindhola drainage; Kadodara is in Surat district on the Mindhola
  drainage; Chopda is on the Ratnavati River, ~10 km from the Tapi;
  Jalgaon is on the Girna (a Tapi tributary); Dhule on the Panzara, Amalner
  on the Bori, Pachora on the Hivra (all Girna tributaries). All are carried
  because the MPRs' Tapi river-wise tables treat them as Tapi-basin towns.
- **Bhusawal 11 MLD (STP-TAP-014).** The gap-analysis table says proposed
  STP 11 MLD and "Proposal for closed drain system and STP is submitted to
  Government for approval"; the same table's text also mentions a 12.50 MLD
  figure "for future need". 11 MLD is used.
- **Jalgaon stale wording.** The MH MPR gap-analysis table says the Jalgaon
  STP "will be operational by June 2024", but Annexure-II (same MPR) lists
  it Operational at 12 MLD utilised. The Annexure status is used; the
  "will be operational" wording is stale.
- **Dhule 17 + 40 MLD.** The under-construction table's entries #11 and #12
  are a single combined entry ("92% construction work of 40 MLD STP
  completed and 90% construction work of 17 MLD STP completed, completion
  Apr 2026"); they are split into two rows because the gap-analysis table
  gives the split as the 57 MLD proposed total (17 + 40).
- **Dhule 40 MLD — DISCREPANCY FLAG (Dec 2026):** the Jun 2024 MPR listed this plant proposed; the Jul 2025 MPR lists it under construction (UC table #12, 92% complete, completion Apr 2026). Status follows the newer MPR; re-check against the next MPR.
- **Burhanpur's vanished 6 MLD plant.** CPCB 2021 lists a second Burhanpur
  plant of 6 MLD, Non-Operational, which does not appear in the MP MPR Jul
  2026 at all. No row is carried; the disappearance is unexplained and
  recorded here.
- **Shirpur utilisation superseded:** CPCB 2021 says 8.64 MLD; MH MPR Jul
  2025 says 6 MLD. The MPR figure is used.

## Supersession table (CPCB 2021 → MPR)

| Plant | CPCB 2021 | MPR (used) |
|---|---|---|
| Singanpore | 155 MLD, util 147.58 | 255 MLD, util 177.06 (Aug 2026) |
| Karanj | 140 MLD, util 136.59 | 211 MLD, util 179.97 |
| Bhatar | 162 MLD, util 165.25 | 277 MLD, util 156.51 |
| Anjana | 122 MLD, util 88.51 | 122 MLD, util 112.81 |
| Bamroli | 100 MLD, util 77.90 | 215 MLD, util 86.40 |
| Bhesan | 100 MLD, util 113.08 | 200 MLD, util 149.96 |
| Khajod | 25 MLD, util 21.36 | 55 MLD, util 43.57 |
| Asarama | 15 MLD, util 19.23 | 37.5 MLD, util 19.00 |
| Dindoli | 167 MLD, util 33.39 | 167 MLD, util 111.69 |
| Variav-Kosad | 134 MLD, util 119.64 | 220 MLD, util 180.90 |
| Gavier | 53 MLD, util 5.37 | 53 MLD, util 25.61 |
| Nandurbar | 17.5 MLD, util 9.3, "Comply" | 17.5 MLD, util 9.3, "Non-Comply" (flag artefact) |
| Shirpur | 12.5 MLD, util 8.64 | 12.5 MLD, util 6 |
| Burhanpur Boharda | 21 MLD, Work in progress, util 0 | 21 MLD, Operational, util 9 |
| Burhanpur 4.5 MLD | 4.5 MLD, Non-Operational, util 0 | 4.5 MLD, Operational, util 2.3 |

## Exclusions (not rows, recorded here)

- Khandwa plants (24 MLD operational + 12 MLD under construction) — Narmada
  basin, already in the Narmada dataset.
- Khadsad 100 MLD proposed, Surat — in Jul 2026 MPR Annexure-I(C), absent
  from Aug 2026 MPR, unexplained.
- Tarsadi 9 MLD under construction — basin attribution unresolved (likely
  Kim basin, Mangrol taluka).
- Ankleshwar 14 MLD under construction — Narmada basin, already in the
  Narmada dataset.
- Kutch Mandvi plants (Mandvi-1 5.3 MLD, Mandvi-2 3.2 MLD) — different town,
  different coast.
- Burhanpur 6 MLD (CPCB 2021) — vanishes from the MP MPR Jul 2026.
- Gujarat MPR Table-2 village STPs for other PRS (Kim, Baleshwar Khadi,
  etc.) — not the Tapi.
- Gap-only figures with no STP-table row: Shahada 2 MLD, Sakri 1.2 MLD,
  Navapur 2 MLD, Bhadgaon 2 MLD (MH MPR gap analysis; DPR not started /
  funds awaited).

## Geocoding

All coordinates are town centroids (`coord_accuracy` "town-centroid") from
Nominatim, stored in `geocode_tapi.json` (reproducible via
`geocode_tapi.py`). Four first-pass results were district/region centroids
~15–35 km off and were corrected to city centroids: Dhule 20.8980000,
74.7732000; Jalgaon 21.0100695, 75.5696003; Burhanpur 21.3118839,
76.2291992; Nandurbar 21.3637780, 74.2411418. Bhusawal's coordinate
(20.9946183, 75.8396297) is an administrative-boundary centroid ~9 km from
the town centre — kept and noted. Tarsadi has no geocode entry: the plant
is excluded (see above).

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **13 of 84 plants
are now plotted at their actual sites**
(`coord_accuracy: "satellite-verified"`, 1,794.59 of 2,111.15 MLD
operational, 85.0% of operational capacity). All 13 are MEDIUM
confidence: the campus is positively identified on satellite imagery,
but co-located units within a campus are not separately attributable,
so each campus's plants share one campus-centroid point. No plant-site
coordinates are published for any Tapi STP; the verified sites below
come from satellite imagery, not a published coordinate — except
Bamroli, where a published study's coordinates land on the campus.

- **Singanpore campus, Surat (21.2212, 72.8150)** — STP-TAP-016 (255 MLD). Place pin at campus west edge; two sub-clusters (upper round clarifiers + aeration, lower 4 dark clarifiers + SBR basins + 3 white digesters).
- **Karanj campus, Surat (21.2046, 72.8605)** — STP-TAP-017 (211 MLD). Place pin in middle of large campus (aeration grid, round clarifiers, white digesters).
- **Bhatar campus, Surat (21.1589, 72.8159)** — STP-TAP-018 (277 MLD). Place pin at NW edge; 115 MLD pin at east edge — same campus (augmentation).
- **Anjana campus, Surat (21.1824, 72.8503)** — STP-TAP-019 (122 MLD). Place pin at NE corner of tree-screened campus (round clarifiers, aeration grid, 3 white digesters).
- **Bamroli campus, Surat (21.1224, 72.8141)** — STP-TAP-020 (215 MLD). ResearchGate BTEX study coordinates (72º48'56"E, 21º7'24"N) land on the campus: 8 large dark round UASB reactors (2x4) + aeration blocks + TTP buildings.
- **Bhesan campus, Surat (21.2204, 72.7642)** — STP-TAP-021 (200 MLD). Place pin in middle of large campus (N cluster: 4 dark clarifiers + digesters + grid; S cluster: 2 large dark tanks + green circular tank + SBR basins). Jetpur dyeing CETP is a separate nearby site, not this plant.
- **Asarama campus, Surat (21.2001, 72.7333)** — STP-TAP-023 (37.5 MLD). Place pin at NE edge; small compound S of SH168 (2 dark round tanks, clarifier with arms, dark rectangular MBBR/SBR basins).
- **Dindoli campus, Surat (21.1464, 72.8617)** — STP-TAP-024 (167 MLD). Southern complex (4 dark rectangular SBR basins + round tanks + aeration grid). The "Dindoli Water Treatment Plant" pin ~500 m north is the separate WTP compound — NOT the STP.
- **Variav-Kosad campus, Surat (21.2577, 72.8437)** — STP-TAP-025 (220 MLD). The "Variyav sewage treatment plant" pin is in Variav village (no footprint); the plant is at the Chhaprabhatta/Ganeshpura pin (west edge of large campus: round clarifiers, aeration grids, dark basins).
- **Nandurbar campus (21.3862, 74.2148)** — STP-TAP-008 (17.5 MLD). Place pin lands exactly on small compound (2 round green clarifiers + small buildings, beside a nala); MPCB Aug 2023 gives 21.39N 74.21E. See flag below: CSV says SBR, footprint shows clarifiers.
- **Kamrej campus (21.2736, 72.9794)** — STP-TAP-028 (50.09 MLD, grouped row). Place pin at east edge of walled compound (rectangular basins, one dark basin, small white buildings). This is the Kamrej 1 unit (18.5 MLD); the Kolvad/Vav-1 unit (16.09 MLD) was not separately located and the 15.5 MLD future component is not built.
- **Kathor campus (21.2890, 72.9448)** — STP-TAP-032 (16 MLD). Place pin on village-edge road; small compound just south (2 green rectangular basins + small buildings).
- **Vyara campus (21.1066, 73.4002)** — STP-TAP-039 (6.5 MLD). Place listing pin lands on circular clarifier with rotating arms + small buildings/basins south; compact compound (~80x60 m).

Not verified (71 plants — coords left as town centroids, reason in each row's `notes`):
- **Surat, big plants not found:** Khajod 55 (no pin; landfill-adjacent candidate is a coal terminal), Gavier 53 (pin lands on a compound with no tanks; north-bank ponds are on the wrong bank), Varachha 51.72 under trial run (pins at a pumping station / in farmland; Gujarat MPR Aug 2026: work 100% complete but non-operational, private land issue for FP allotment).
- **Maharashtra towns:** Burhanpur Boharda 21 + Burhanpur 4.5 (no footprint in two wide frames), Jalgaon Shivajinagar 48 (MPCB May 2025 documented coords show only farmland; place pin lands in dense housing — contradictory leads), Shirpur 12.5 (place pin misplaced on the Tapi bank beside NMIMS college).
- **Kamrej cluster village plants:** Valak 43.24, Bhartana 22.7, Dhoran Pardi 13.18, Pasodara 10.02, Sevni 5.18, Ghala 1.39 — no place pins; no footprint in the two z15 wide frames covering the cluster; small SUDA village plants (completed 2022–24) not identifiable at this resolution.
- **Other towns:** Bardoli 11.3 (no footprint in two wide frames; white circle near the river bridge is a stadium), Mandvi 3.5 (no footprint in town wide frame), Songadh 4.5 (no footprint; completed Sep 2022, imagery may predate it; JK Paper mill SW is an ETP, not the municipal STP), Bodhan 1.3 (small village plant, no pin, no frames spent).
- **≤1 MLD (15):** Dungra 0.52, Kolibharthana 0.36, Kholeshwar 0.38, Karjan 0.76, Timba 0.75, Jat Bharthana 0.17, Maachi 0.16, Dhatva 0.34, Khanjroli 0.29, Vaghecha 0.28, Bhamaiya 0.17, Mori 0.15, Tarsada 0.82, Punagam/Unn Kosadi 0.65, Gamtalav Bujrang/Uskhed Khurd 0.45 — packaged/small village units, structurally unverifiable on satellite; no frames spent.
- **Under construction (5):** Burhanpur 18, Dhule 17 + 40, Amalner 12.6, Pachora 9 — no construction footprint found in the town wide frames.
- **Proposed (34):** Nepanagar 3 + 0.7, Multai 0.85, Bhusawal 11, Chopda 15, Mandvi villages 0.08–0.82 (18 rows), Bardoli villages 0.08–2.64 (4 rows), Surat Valak 100, Kosad 90, Gothan 42, Kanakpur-Kansad 53, Saniya Hemad 42, Mota Varachha 143, Kadodara 8 — nothing built; no frames spent.

Flags (data decisions for the user, not fixed in this pass):
- **Nandurbar technology mismatch:** file lists STP-TAP-008 as SBR, but the footprint shows round clarifiers with no rectangular SBR basins distinguishable. Worth a data check.
- **Jalgaon contradictory leads:** MPCB May 2025 gives 21.05887, 75.56490 (Gat No.413,390 Jalgaon Shiwar) but that point is farmland on imagery; the place pin (21.012369, 75.563782) lands in dense housing. Neither lead verifies.
- **Bhartana may be an SPS, not an STP:** Gujarat MPR Table-1 calls STP-TAP-033 "Bharthana SPS 1 at TPS-83".
- **Kamrej grouped row:** STP-TAP-028 (50.09 MLD) is a grouped row (Kamrej 1 18.5 + Kolvad/Vav-1 16.09 + 15.5 future); only the Kamrej 1 site was located. The point is the Kamrej 1 site, not a 50.09 MLD campus.
- **Varachha non-operational:** Gujarat MPR Aug 2026 says the 51.72 MLD plant is 100% complete but non-operational over a private land issue for FP allotment; only ~50 m of raw-sewage intake line pending. Its "under trial run" status should be re-checked.
- **Pachora town centroid ~1.5 km NW of the actual town** (town at ~20.646, 75.412); left as-is per protocol.
- **Dindoli WTP vs STP:** the "Dindoli Water Treatment Plant" place pin (~500 m north of the verified STP) is a separate WTP compound; do not merge the two.
- **Variav pin misplaced:** the "Variyav sewage treatment plant" pin sits in Variav village with no footprint; the plant is ~1.5 km SE at Chhaprabhatta/Ganeshpura.
- **Surat's five textile CETPs (322.2 MLD) do NOT discharge to the Tapi** and are not municipal STPs; no CETP footprint was used for any verification. Jetpur dyeing CETP near Bhesan is a separate site.

## Per-plant trace

| id | Plant | Town | Cap (MLD) | Util (MLD) | Status | Source table |
|---|---|---|---|---|---|---|
| STP-TAP-001 | Boharda STP 21 MLD | Burhanpur | 21 | 9 | operational | MP MPR Annexure-I #30 |
| STP-TAP-002 | Burhanpur STP 4.5 MLD | Burhanpur | 4.5 | 2.3 | operational | MP MPR Annexure-I #31 |
| STP-TAP-003 | Burhanpur STP 18 MLD | Burhanpur | 18 | — | under construction | MP MPR Annexure-II UC #22 |
| STP-TAP-004 | Nepanagar STP 3 MLD | Nepanagar | 3 | — | proposed | MP MPR Annexure-II Prop #99 |
| STP-TAP-005 | Nepanagar STP 0.7 MLD | Nepanagar | 0.7 | — | proposed | MP MPR Annexure-II Prop #100 |
| STP-TAP-006 | Multai STP 0.85 MLD | Multai | 0.85 | — | proposed | MP MPR Annexure-II Prop #231 |
| STP-TAP-007 | Shivajinagar STP 48 MLD | Jalgaon | 48 | 12 | operational | MH MPR Annexure-II #79 |
| STP-TAP-008 | Nandurbar STP 17.5 MLD | Nandurbar | 17.5 | 9.3 | operational | MH MPR Annexure-II #81 |
| STP-TAP-009 | Shirpur STP 12.5 MLD | Shirpur | 12.5 | 6 | operational | MH MPR Annexure-II #80 |
| STP-TAP-010 | Dhule STP 17 MLD | Dhule | 17 | — | under construction | MH MPR UC table #11 |
| STP-TAP-011 | Dhule STP 40 MLD | Dhule | 40 | — | under construction | MH MPR UC table #12 (FLAG Dec 2026: Jun 2024 MPR said proposed — see Judgement calls) |
| STP-TAP-012 | Amalner STP 12.6 MLD | Amalner | 12.6 | — | under construction | MH MPR UC table #10 |
| STP-TAP-013 | Pachora STP 9 MLD | Pachora | 9 | — | under construction | MH MPR UC table #3 |
| STP-TAP-014 | Bhusawal STP 11 MLD | Bhusawal | 11 | — | proposed | MH MPR gap-analysis (Tapi) |
| STP-TAP-015 | Chopda STP 15 MLD | Chopda | 15 | — | proposed | MH MPR proposed table #34 |
| STP-TAP-016 | Singanpore STP 255 MLD | Surat | 255 | 177.06 | operational | GJ Aug MPR Annexure-I(A) #178 |
| STP-TAP-017 | Karanj STP 211 MLD | Surat | 211 | 179.97 | operational | GJ Aug MPR Annexure-I(A) #179 |
| STP-TAP-018 | Bhatar STP 277 MLD | Surat | 277 | 156.51 | operational | GJ Aug MPR Annexure-I(A) #180 |
| STP-TAP-019 | Anjana STP 122 MLD | Surat | 122 | 112.81 | operational | GJ Aug MPR Annexure-I(A) #181 |
| STP-TAP-020 | Bamroli STP 215 MLD | Surat | 215 | 86.40 | operational | GJ Aug MPR Annexure-I(A) #182 |
| STP-TAP-021 | Bhesan STP 200 MLD | Surat | 200 | 149.96 | operational | GJ Aug MPR Annexure-I(A) #183 |
| STP-TAP-022 | Khajod STP 55 MLD | Surat | 55 | 43.57 | operational | GJ Aug MPR Annexure-I(A) #184 |
| STP-TAP-023 | Asarama STP 37.5 MLD | Surat | 37.5 | 19.00 | operational | GJ Aug MPR Annexure-I(A) #185 |
| STP-TAP-024 | Dindoli STP 167 MLD | Surat | 167 | 111.69 | operational | GJ Aug MPR Annexure-I(A) #186 |
| STP-TAP-025 | Variav-Kosad STP 220 MLD | Surat | 220 | 180.90 | operational | GJ Aug MPR Annexure-I(A) #187 |
| STP-TAP-026 | Gavier STP 53 MLD | Surat | 53 | 25.61 | operational | GJ Aug MPR Annexure-I(A) #188 |
| STP-TAP-027 | Valak STP 43.24 MLD | Kamrej | 43.24 | 27.59 | operational | GJ Aug MPR Annexure-I(A) #189 |
| STP-TAP-028 | Kamrej STP 50.09 MLD | Kamrej | 50.09 | 21.90 | operational | GJ Aug MPR Annexure-I(A) #194 |
| STP-TAP-029 | Dungra STP 0.52 MLD | Kamrej | 0.52 | 0.47 | operational | GJ Aug MPR Annexure-I(A) #192 |
| STP-TAP-030 | Kolibharthana STP 0.36 MLD | Kamrej | 0.36 | 0.32 | operational | GJ Aug MPR Annexure-I(A) #193 |
| STP-TAP-031 | Pasodara STP 10.02 MLD | Kamrej | 10.02 | 9.87 | operational | GJ Aug MPR Annexure-I(A) #195 |
| STP-TAP-032 | Kathor STP 16 MLD | Kamrej | 16 | 12.33 | operational | GJ Aug MPR Annexure-I(A) #196 |
| STP-TAP-033 | Bhartana STP 22.7 MLD | Kamrej | 22.7 | 15.32 | operational | GJ Aug MPR Annexure-I(A) #197 |
| STP-TAP-034 | Kholeshwar STP 0.38 MLD | Kamrej | 0.38 | 0.26 | operational | GJ Aug MPR Annexure-I(A) #198 |
| STP-TAP-035 | Karjan STP 0.76 MLD | Kamrej | 0.76 | — | operational | GJ Aug MPR Table-1 #13 |
| STP-TAP-036 | Dhoran Pardi STP 13.18 MLD | Kamrej | 13.18 | 0.19 | operational | GJ Aug MPR Annexure-I(A) #200 |
| STP-TAP-037 | Bardoli STP 11.3 MLD | Bardoli | 11.3 | 8.00 | operational | GJ Aug MPR Annexure-I(A) #190 |
| STP-TAP-038 | Mandvi STP 3.5 MLD | Mandvi | 3.5 | 1.75 | operational | GJ Aug MPR Annexure-I(A) #191 |
| STP-TAP-039 | Vyara STP 6.5 MLD | Vyara | 6.5 | 4.80 | operational | GJ Aug MPR Annexure-I(A) #145 |
| STP-TAP-040 | Songadh STP 4.5 MLD | Songadh | 4.5 | 2.21 | operational | GJ Aug MPR Annexure-I(A) #148 |
| STP-TAP-041 | Timba STP 0.75 MLD | Kamrej | 0.75 | — | operational | GJ Aug MPR Table-1 Cluster-1 #16 |
| STP-TAP-042 | Sevni STP 5.18 MLD | Kamrej | 5.18 | — | operational | GJ Aug MPR Table-1 Cluster-1 #17 |
| STP-TAP-043 | Jat Bharthana STP 0.17 MLD | Kamrej | 0.17 | — | operational | GJ Aug MPR Table-1 Cluster-1 #18 |
| STP-TAP-044 | Maachi STP 0.16 MLD | Kamrej | 0.16 | — | operational | GJ Aug MPR Table-1 Cluster-1 #19 |
| STP-TAP-045 | Dhatva STP 0.34 MLD | Kamrej | 0.34 | — | operational | GJ Aug MPR Table-1 Cluster-1 #20 |
| STP-TAP-046 | Ghala STP 1.39 MLD | Kamrej | 1.39 | — | operational | GJ Aug MPR Table-1 Cluster-2 #21 |
| STP-TAP-047 | Bodhan STP 1.3 MLD | Mandvi | 1.3 | — | operational | GJ Aug MPR Table-1 Cluster-2 #22 |
| STP-TAP-048 | Khanjroli STP 0.29 MLD | Mandvi | 0.29 | — | operational | GJ Aug MPR Table-1 Cluster-2 #23 |
| STP-TAP-049 | Vaghecha STP 0.28 MLD | Bardoli | 0.28 | — | operational | GJ Aug MPR Table-1 Cluster-3 #24 |
| STP-TAP-050 | Bhamaiya STP 0.17 MLD | Bardoli | 0.17 | — | operational | GJ Aug MPR Table-1 Cluster-3 #25 |
| STP-TAP-051 | Mori STP 0.15 MLD | Bardoli | 0.15 | — | operational | GJ Aug MPR Table-1 Cluster-3 #26 |
| STP-TAP-052 | Tarsada STP 0.82 MLD | Mandvi | 0.82 | — | operational | GJ Aug MPR Table-1 Cluster-3 #27 |
| STP-TAP-053 | Punagam and Unn Kosadi STP 0.65 MLD | Mandvi | 0.65 | — | operational | GJ Aug MPR Table-1 Cluster-4 #28 |
| STP-TAP-054 | Gamtalav Bujrang and Uskhed Khurd STP 0.45 MLD | Mandvi | 0.45 | — | operational | GJ Aug MPR Table-1 Cluster-4 #29 |
| STP-TAP-055 | Varachha STP 51.72 MLD | Surat | 51.72 | — | under trial run | GJ Aug MPR Annexure-I(A) #199 |
| STP-TAP-056 | Koliwad STP 0.23 MLD | Mandvi | 0.23 | — | proposed | GJ Aug MPR Table-1 Cluster-5 #31 |
| STP-TAP-057 | Ratania STP 0.18 MLD | Mandvi | 0.18 | — | proposed | GJ Aug MPR Table-1 Cluster-5 #32 |
| STP-TAP-058 | Vadod STP 0.14 MLD | Mandvi | 0.14 | — | proposed | GJ Aug MPR Table-1 Cluster-6 #33 |
| STP-TAP-059 | Munjalav STP 0.44 MLD | Mandvi | 0.44 | — | proposed | GJ Aug MPR Table-1 Cluster-6 #34 |
| STP-TAP-060 | Dharmapur STP 0.52 MLD | Mandvi | 0.52 | — | proposed | GJ Aug MPR Table-1 Cluster-6 #35 |
| STP-TAP-061 | Nogama STP 0.32 MLD | Mandvi | 0.32 | — | proposed | GJ Aug MPR Table-1 Cluster-6 #36 |
| STP-TAP-062 | Kolakui STP 0.15 MLD | Mandvi | 0.15 | — | proposed | GJ Aug MPR Table-1 Cluster-6 #37 |
| STP-TAP-063 | Ushker and Togapur STP 0.15 MLD | Mandvi | 0.15 | — | proposed | GJ Aug MPR Table-1 Cluster-6 #38 |
| STP-TAP-064 | Kharoli STP 0.54 MLD | Mandvi | 0.54 | — | proposed | GJ Aug MPR Table-1 Cluster-7 #39 |
| STP-TAP-065 | Gavachhi STP 0.45 MLD | Mandvi | 0.45 | — | proposed | GJ Aug MPR Table-1 Cluster-7 #40 |
| STP-TAP-066 | Kudashi STP 0.08 MLD | Mandvi | 0.08 | — | proposed | GJ Aug MPR Table-1 Cluster-7 #41 |
| STP-TAP-067 | Naren STP 0.46 MLD | Mandvi | 0.46 | — | proposed | GJ Aug MPR Table-1 Cluster-7 #42 |
| STP-TAP-068 | Pipariya STP 0.25 MLD | Mandvi | 0.25 | — | proposed | GJ Aug MPR Table-1 Cluster-7 #43 |
| STP-TAP-069 | Kevadia STP 0.21 MLD | Mandvi | 0.21 | — | proposed | GJ Aug MPR Table-1 Cluster-7 #44 |
| STP-TAP-070 | Godavadi STP 0.82 MLD | Mandvi | 0.82 | — | proposed | GJ Aug MPR Table-1 Cluster-8 #45 |
| STP-TAP-071 | Kamlapor STP 0.33 MLD | Mandvi | 0.33 | — | proposed | GJ Aug MPR Table-1 Cluster-8 #46 |
| STP-TAP-072 | Nanadpor STP 0.34 MLD | Mandvi | 0.34 | — | proposed | GJ Aug MPR Table-1 Cluster-8 #47 |
| STP-TAP-073 | Umarsadi STP 0.4 MLD | Mandvi | 0.4 | — | proposed | GJ Aug MPR Table-1 Cluster-8 #48 |
| STP-TAP-074 | Kadod-Haripura STP 2.64 MLD | Bardoli | 2.64 | — | proposed | GJ Aug MPR Table-1 Cluster-9 #49 |
| STP-TAP-075 | Jakhala STP 0.18 MLD | Bardoli | 0.18 | — | proposed | GJ Aug MPR Table-1 Cluster-9 #50 |
| STP-TAP-076 | Miyawadi STP 0.08 MLD | Bardoli | 0.08 | — | proposed | GJ Aug MPR Table-1 Cluster-9 #51 |
| STP-TAP-077 | Masad STP 0.46 MLD | Bardoli | 0.46 | — | proposed | GJ Aug MPR Table-1 Cluster-9 #52 |
| STP-TAP-078 | Valak STP 100 MLD | Surat | 100 | — | proposed | GJ Aug MPR Annexure-I(C) #5 |
| STP-TAP-079 | Kosad STP 90 MLD | Surat | 90 | — | proposed | GJ Aug MPR Annexure-I(C) #6 |
| STP-TAP-080 | Gothan STP 42 MLD | Surat | 42 | — | proposed | GJ Aug MPR Annexure-I(C) #7 |
| STP-TAP-081 | Kanakpur-Kansad STP 53 MLD | Surat | 53 | — | proposed | GJ Aug MPR Annexure-I(C) #8 |
| STP-TAP-082 | Saniya Hemad STP 42 MLD | Surat | 42 | — | proposed | GJ Aug MPR Annexure-I(C) #9 |
| STP-TAP-083 | Mota Varachha STP 143 MLD | Surat | 143 | — | proposed | GJ Aug MPR Annexure-I(C) #10 |
| STP-TAP-084 | Kadodara STP 8 MLD | Kadodara | 8 | — | proposed | GJ Aug MPR Annexure-I(C) #15 |

## Biggest gaps

1. **No per-plant effluent lab data anywhere** — not in the MPRs, not in
   CPCB 2021, not in SMC material. Surat's "Compliance" flags are
   unverifiable from the published record.
2. **No funds or contractor disclosure** — see `stp_budgets_NOTES.md`.
3. **Utilisation is a self-reported monthly figure** that swings hard
   (Dhoran Pardi 10.42 → 0.19 MLD in one month) with no explanation.
4. **Maharashtra data is a year older** (Jul 2025) than Gujarat/Madhya
   Pradesh (Aug/Jul 2026); Dhule's Apr 2026 completion date and Amalner/Pachora's
   Dec 2025 dates have already passed without a newer MPR to confirm them.
5. **Khadsad 100 MLD vanished** between the Jul and Aug 2026 Gujarat MPRs
   with no explanation; Tarsadi 9 MLD's basin is unresolved.
6. **The 14 village plants (clusters 1–4) have no utilisation, no
   technology and no budget** — they exist in one MPR table only.
7. **Khandwa sits in the Narmada file, not here** — the coordinator must not
   add it to the Tapi file as well.
