# Gandak — STPs — NOTES

Build: `build_stps_gandak.py` (run 2026-11-28). Outputs: `stps.csv`,
`stps.geojson`, `stp_budgets.csv` — 4 rows, 4 physical plants.
Geocoding: `geocode_gandak.py` → `geocode_gandak.json` (22 towns queried;
Nominatim + Photon cross-checks for the disputed points).

## Headline numbers

| | Rows | Physical plants | Capacity (MLD) | Utilised (MLD) |
|---|---|---|---|---|
| Uttar Pradesh | 3 | 3 | 6.6 | — |
| Bihar | 1 | 1 | 22.0 | — |
| **Total** | **4** | **4** | **28.6** | **—** |

- Operational: **0 rows / 0 MLD** — there is no operational STP anywhere
  in the Gandak basin in India in any source consulted.
- Under construction: 1 row / 22.0 MLD — Hajipur, 93.05% complete.
- Proposed: 3 rows / 6.6 MLD — Chhitauni, Khadda, Dudahi (all SBM 2.0,
  DPR under preparation).
- NGT: 0 meet / 0 fail / 4 not assessed. MoEFCC: 0 / 0 / 4. **No
  per-plant effluent lab value is published for any Gandak STP**, so no
  grade is recorded anywhere. The Bihar MPR compliance table lists only
  operational STPs; Hajipur is not operational, so it does not appear
  there at all.
- Utilisation is published for **no** plant. Every row is blank.

## The brief's town list was checked, not taken on trust

The brief named Muzaffarpur, Hajipur, Sonepur, Motihari, Gorakhpur,
Deoria and Bettiah as "towns on the Indian stretch". Only **Hajipur**
survives as a Gandak-basin STP town. The rest fail on drainage (see
Exclusions), and the file is much smaller than the brief implied —
that is the finding, not a miss. The decisive authority is the Bihar
Water Resources Department (FMIS) river-basin page: the Gandak's
tributaries in Bihar are Bhabsa (left), Harha (left) and Kakra (right);
the **Burhi Gandak is a separate basin** whose tributaries include
Masan, Balor, Pandai, Sikta, Tilawe, Tiur, **Dhanauti, Kohra** and
Danda, and which "outfalls into the Ganga near Khagaria" — it does not
join the Gandak at all. The Chhoti Gandak likewise joins the Ghaghara,
not the Gandak (NMCG Small River Rejuvenation Team site-visit report,
04–06 May 2026). Every exclusion below traces to one of these
published routings, or to the Bihar MPR's own drain table (which names
the receiving water per town).

## Sources and vintage

- Bihar MPR in NGT OA 673/2018, **Jan 2026** (NMCG) — the newest Bihar
  MPR on NMCG; the primary source for Hajipur. `raw/bihar_mpr_jan2026.pdf`.
  Bihar MPR, **Sep 2025** (NMCG) — cross-check (Hajipur 93.05% in both
  May and Sep 2025). `raw/bihar_mpr_sep2025.pdf`. Bihar MPR, **Jul 2025**
  (NMCG) — the vintage the Son build used; superseded for Hajipur by Jan
  2026 but still the source of the drain-table routing used here.
  `raw/bihar_mpr_jul2025.pdf`. Bihar MPR, **Feb–Mar 2025** (NMCG) — NMCG
  project table with costs/contractors (used for budgets) and the DPR
  table. `raw/bihar_mpr_feb-mar2025.pdf`.
- Uttar Pradesh MPR in NGT OA 673/2018, **Sep 2024** (NMCG) —
  Annexure-3B (SBM 2.0 proposed STPs). **Two years old.** No newer UP
  MPR is on NMCG as of 2026-11-28 (the Sep 2024 file is still the one
  NMCG hosts); the three Kushinagar DPRs may have advanced since Sep
  2024 — a newer UP MPR should be checked at the next refresh.
  `raw/up_mpr_sep2024.pdf`.
- CPCB National Inventory of Sewage Treatment Plants, Mar 2021 (Bihar
  annexure) — cross-check only; read via text fetch (cpcb.nic.in
  unreachable by curl, as in the Son build). No local copy in `raw/`.
- Toshiba Water Solutions press release (Water Today magazine) — Hajipur
  STP contract and technology (ASP, 15-year O&M, NGT norms 30-Apr-2019).
  `raw/toshiba_hajipur_stp.html`.
- Bihar WRD FMIS river-basin page — Gandak vs Burhi Gandak basin
  separation and tributary lists. `raw/fmis_bihar_riverbasin.html`.
- NMCG "Site Visit Report for Pollution and Siltation Issues in Chhoti
  Gandak River, Deoria, Uttar Pradesh" (04–06 May 2026) — Chhoti Gandak
  course and Ghaghara confluence. `raw/nmcg_chhoti_gandak_report_2026.pdf`.
- NMCG "Action Plan for Restoration & Conservation of Sariswa (Sirsiya)
  River, Bihar" — Sirsiya is "a small tributary of Sikrahna (Burhi
  Gandak)" joining it east of Sugauli. `raw/nmcg_sirsiya_action_plan.pdf`.
- Bihar Forest Department "Action Plan for Restoration & Conservation of
  Harbaura River, Bihar" — Harbaura is "a tributary of Sikrahna (Burhi
  Gandak)" (via the Balaur, outfalling just downstream of Lauria).
  Read via text fetch; no local copy in `raw/`.
- MoHUA AMRUT portal approved-project lists — 5 ULB lists fetched
  2026-11-28 (HTML copies in `raw/amrut_<town>_list.html`): Hajipur,
  Khadda, Chhitauni, Maharajganj, Ramkola. See stp_budgets_NOTES.md.

## Classification rule

UP Annexure-3B rows ("DPR under preparation") are **proposed** (Son /
Betwa precedent: a DPR-stage SBM 2.0 row is a scheme that has not
broken ground on the STP itself). Hajipur is **under construction** as
the Bihar MPR states it (93.05% physical progress, in the MPR's own
"under Construction" table).

## Row order

IDs run upstream → downstream along the Gandak: Chhitauni (upper
Kushinagar, 27.15°N) → Khadda (26.93°N) → Dudahi (26.80°N) → Hajipur
at the Ganga confluence (25.69°N).

## Per-plant trace (ID order)

### Uttar Pradesh — Kushinagar (Gandak main stem)

- **STP-GAN-001 Chhitauni 2.5 MLD, proposed.** UP MPR Annexure-3B #63
  (Chhitauni (NP), 2.50 MLD, DPR under preparation, approval
  01.11.22/02.11.22). Drainage: the town sits on the Gandak's west
  bank at 27.148°N, 83.956°E — the Chhitauni embankment of the Gandak
  is named for it (flood report, Sep 2026: bodies recovered "near
  Siswagopal village, close to the Chhitauni embankment of the Gandak
  river in Kushinagar district"). **Disambiguation:** a separate
  Hata-block village also called Chhitauni sits 2.1 km from the Small
  (Chhoti) Gandak and 41.6 km from the Gandak — that is a different
  settlement in the Ghaghara basin; the Annexure-3B row is for the
  nagar panchayat on NH727 by the Gandak. The coordinate used is the
  Nominatim/Photon station point on NH727, used as the town-centroid
  proxy.
- **STP-GAN-002 Khadda 1.6 MLD, proposed.** UP MPR Annexure-3B #65
  (Khadda (NP), 1.60 MLD, DPR under preparation, approval
  01.11.22/02.11.22). Drainage: "The Gandaki River, a tributary of the
  Ganges, passes 4 kilometres from the town" (Wikipedia, Khadda).
  Coordinate: **26.925265, 83.946909 (Wikipedia)** — Nominatim/Photon
  place a "Khadda" node at 27.1784, 83.8715 (PIN 273415); the town's
  own PIN is 274802 and the article's "18 km from the Nepal border"
  fits 26.925 (border ~20 km north) and contradicts 27.178 (~2 km).
  The Wikipedia coordinate is used; the OSM node is recorded here as
  an unresolved alternate.
- **STP-GAN-003 Dudahi 2.5 MLD, proposed.** UP MPR Annexure-3B #64
  (Dudahi (NP), 2.50 MLD, DPR under preparation, approval
  01.11.22/02.11.22). Drainage: Dudahi (26.799°N, 84.141°E) sits on
  the Gandak's west bank in eastern Kushinagar (Tamkuhi Raj tehsil);
  the Chhoti Gandak runs ~22 km west of the town, so the Gandak is
  the town's river. The coordinate is the Nominatim/Photon village
  point, used as the town-centroid proxy.

### Bihar — Hajipur (confluence)

- **STP-GAN-004 Hajipur Sewerage Network and STP 22 MLD, ASP, under
  construction, 93.05%, due date passed.** Bihar MPR Jan 2026
  under-construction table #2 (22.0 MLD, 93.05% May 2025, 93.05% Jan
  2026, expected completion "--") and project table #5 (sanctioned
  Rs 305.19 crore, revised Rs 385.09 crore, contract Rs 316.28 crore,
  Toshiba (JV), agreement 03.07.2021, completion per agreement
  02.07.2023, financial progress Rs 312.54 crore — see
  stp_budgets_NOTES.md). CPCB 2021 (Bihar annexure #14) listed the
  same plant as "Not yet finalized", 22 MLD, Dec-22 target —
  superseded. Technology ASP per the Toshiba Water Solutions release
  ("As part of the activated sludge process, the new plant employs the
  latest technology in order to remove nitrogen and phosphorus from
  sewage to achieve NGT's latest norms dated 30-Apr-2019"); CPCB 2021
  lists the technology as "--". **The brief's "Hajipur 22 MLD ~93%
  complete" is confirmed** — and the Jan 2026 MPR adds the sting: the
  figure has not moved in eight months (93.05% in May 2025 and again
  in Jan 2026) and the MPR no longer gives any expected completion
  date. The Jul 2025 MPR's "Sept-25" due date has passed with no
  progress. Drainage: Hajipur town stands on the Gandak's east bank
  at its mouth; the Bihar MPR drain table carries no Hajipur drain
  rows (a gap in the MPR, not evidence against inclusion). The
  Toshiba release calls Hajipur "a city located along the Ganges" —
  loose wording for a confluence town; the STP serves Hajipur town,
  whose river is the Gandak. The Ganga file carries no Hajipur STP
  (see Ganga-file check below).

## Status conflicts and alternates (kept figure / alternate)

1. **Hajipur progress: 93.05% used / 94.50% alternate.** Jul 2025 MPR
   (Annexure-II): 93.05% (May 2025). Feb–Mar 2025 MPR project table:
   94.50%. Sep 2025 MPR: 93.05% (May and Sep 2025). Jan 2026 MPR:
   93.05% (May 2025 and Jan 2026). The 94.50% figure is the outlier;
   the newest and twice-repeated figure is used. A fall from 94.50%
   to 93.05% is implausible and suggests a re-baselining or a
   reporting error — flagged, not resolved.
2. **Hajipur due date: none (Jan 2026) / Sept-25 (Jul 2025) /
   02.07.2023 (agreement).** The agreement date passed first; the
   Jul 2025 MPR's Sept-25 date then passed with the plant still at
   93.05%; the Jan 2026 MPR lists no date at all. All three are
   recorded; the row carries the agreement date in the budget file
   with the stall noted.
3. **Khadda coordinate: 26.925265, 83.946909 used / 27.1784, 83.8715
   alternate** (OSM/Photon node, PIN 273415). See the Khadda trace
   above — the town's PIN and its stated distance from the Nepal
   border favour the Wikipedia coordinate.
4. **Hajipur sanctioned cost: Rs 305.19 crore used / Rs 385.09 crore
   (revised) and Rs 231.67 crore (AMRUT portal) alternates.** See
   stp_budgets_NOTES.md.

## Exclusions (checked, not included — with drainage reasoning)

The Burhi Gandak group — all excluded because the Burhi Gandak joins
the **Ganga** near Khagaria and is not a Gandak tributary (Bihar WRD
FMIS; Springer, "The Burhi Gandak: Most Sinuous River"; Wikipedia,
Burhi Gandak River):

- **Motihari I&D and STP 23 MLD (under construction, 0%, due
  Dec-2026).** EXCLUDED. **The brief's "Motihari 23 MLD proposed" is
  wrong twice over:** the MPRs confirm a 23 MLD project exists, but it
  is *under construction* (LoA 26.12.2024, agreement executed
  22.04.2025, sanctioned Rs 149.15 crore, contract Rs 106.73 crore,
  M/s Satish Kr. and Co. / M/s EMS Ltd. (JV) — Bihar MPR Jan 2026
  project table #15), and it is a **Burhi Gandak** plant, not a
  Gandak one: the Bihar MPR drain table routes Motihari's drains to
  Motijheel / Kararia Mann / Dhanwati Mann, and the Dhanauti (Dhanwati)
  "meets Sikrana near Pakridayal village, Motihari and after this
  confluence is renamed Burhi Gandak" — the Dhanauti is a right-bank
  tributary of the Burhi Gandak (FMIS; Springer). It belongs in a
  future Burhi Gandak file, not here. Budget figures recorded in
  stp_budgets_NOTES.md for that file's use.
- **Bettiah I&D and STP 33.0 MLD (DPR stage).** EXCLUDED. The Bihar
  MPR drain table routes Bettiah's drains to the **Kohra River**, and
  the Kohra is a right-bank tributary of the Burhi Gandak (FMIS;
  Wikipedia). Status update from the Jan 2026 MPR: "NMCG returned DPR
  with some observations because of low priority stretches.
  (Non-Ganga Town)". DPR estimate Rs 351.92 crore (Feb–Mar 2025 MPR
  DPR table #8) — recorded in stp_budgets_NOTES.md.
- **Raxaul I&D and STP 12.0 MLD (2 STPs: 7 + 5 MLD; under
  construction, survey done, NOC blocked).** EXCLUDED. The Bihar MPR
  drain table routes Raxaul's drains to the **Sirsiya River**, and the
  Sirsiya is "a small tributary of Sikrahna (Burhi Gandak)" joining it
  east of Sugauli (NMCG Sirsiya action plan; Wikipedia, Raxaul).
  Jan 2026 MPR: sanctioned Rs 62.1 crore, contract Rs 76.45 crore,
  M/s Iron Triangle Limited, Ahmedabad; NOC not received "due to CWJC
  No-3343 of 2025, Amarnath & other vs State of Bihar". Recorded in
  stp_budgets_NOTES.md.
- **Muzaffarpur STP 53 MLD (Annexure-VI, "Ongoing under AMRUT & SMART
  city") and Muzaffarpur 16 MLD (under tender, NIT issued 03 Jan
  2026).** EXCLUDED. The Bihar MPR drain table routes Muzaffarpur's
  drains to the **Burhi Gandak** (Sikandarpur, Kamra/BaluGhat,
  Harpur-Lohri drains) and the Fardo River. Muzaffarpur is a Burhi
  Gandak town, not a Gandak town — despite the brief listing it. (The
  53 MLD figure is also stale: the Jan 2026 MPR's tender table carries
  a 16 MLD Muzaffarpur project instead; the relationship between the
  two figures is unresolved — recorded here only.)
- **Narkatiaganj.** EXCLUDED (and no STP row exists for it). Drains
  to the **Harbaura River** (Bihar MPR drain table); the Harbaura is
  "a tributary of Sikrahna (Burhi Gandak)" (Bihar Forest Department
  Harbaura action plan).
- **Bagaha, Ramnagar.** No STP rows in any MPR table; both drain to
  Burhi Gandak tributaries (Ramrekha → Sikrahna for Ramnagar).
  Gaps, not rows.

The Chhoti Gandak / Ghaghara group — all excluded because the Chhoti
Gandak "flows via Kushinagar district before entering Deoria district
… [and] finally meets the Ghaghara River near village Churia" (NMCG
site-visit report, May 2026); the Gandak Sub Basin in UP covers only
parts of Maharajganj and Kushinagar (IJETAE 2020):

- **Ramkola (NP) 8.00 MLD, Kushinagar (UP Annexure-3B #66, DPR under
  preparation).** EXCLUDED. Ramkola (26.905°N, 83.837°E) sits on the
  Chhoti Gandak's course, ~16 km west of the Gandak main stem.
- **Lar 3.00 MLD, Deoria (UP Annexure-3B #32, DPR prepared, approval
  awaited).** EXCLUDED. Lar stands "on the western bank of river
  Chhoti Gandak" (Wikipedia, Lar).
- **Gaura Barhaj 5.00 MLD, Deoria (UP Annexure-3B #33, DPR prepared,
  approval awaited).** EXCLUDED. Barhaj stands on the Ghaghara.
- **Bariyarpur (NP) 7.84 MLD, Deoria (UP Annexure-3B #31, DPR under
  preparation).** EXCLUDED. Deoria district lies outside the Gandak
  sub-basin (its rivers are Ghaghara, Rapti and Chhoti Gandak); no
  Nominatim/Photon coordinate could be established for the town
  itself — recorded here as an unlocated exclusion.
- **Gorakhpur STPs (Mahadev Jharkhandi 15 MLD SBR 2010; Ramgarhtal 30
  MLD SBR 2015; Gorakhpur 5 MLD 2023; Gorakhpur 10 MLD 2024 — UP MPR
  operational tables).** EXCLUDED. Gorakhpur is on the **Rapti**,
  which joins the Ghaghara — not the Gandak. The brief's Gorakhpur is
  wrong.

The Rohin / Rapti group (Maharajganj district) — excluded:

- **Maharajganj (NPP) 6.50 MLD, Nichlaul (NP) 2.00 MLD, Nautanwa (NPP)
  3.64 MLD, Sonauli (NP) 2.21 MLD (UP Annexure-3B #70–73, all DPR
  under preparation).** EXCLUDED. All four towns sit 35–45 km west of
  the Gandak main stem: Maharajganj town 27.145°N, 83.562°E; Nichlaul
  27.147°N, 83.564°E; Nautanwa ~27.444°N, 83.422°E; Sonauli 27.474°N,
  83.469°E (Wikipedia). Sonauli and Nautanwa stand on the **Rohin
  (Rohini) River**, which flows south through Maharajganj district to
  the Rapti; Maharajganj town and Nichlaul sit in the Chhoti Gandak
  headwaters (the Chhoti Gandak "originates near the Maharajganj
  side"). None drains to the Gandak. (Maharajganj district's own
  page lists its major rivers as "Gandak, Rapti and Rohin" — the
  Gandak forms the district's eastern edge; its towns are in the other
  two catchments.)

Other exclusions:

- **Sonepur I&D and STP 3.5 MLD, operational, SBR, utilised 0.97 MLD
  (Jul 2025 MPR).** NOT re-rowed: the Ganga file already carries it
  (STP-BH-100). The Bihar MPR labels Sonepur a "Ganga Town" and its
  drains go to the Mehura River. Note for the coordinator: the Jan
  2026 MPR compliance table now lists Sonepur as "Complied" (Nov
  2025), a flip from "Non-compliance w.r.t. TSS & FC" (Apr 2025) —
  the Ganga file's row may want the update; not changed here.
- **Chhapra I&D and STP 32 MLD.** EXCLUDED: Ganga/Ghaghara town
  (Ghaghara confluence), not Gandak.
- **Siwan.** EXCLUDED: drains to the Daha River, a Ghaghara
  tributary (Bihar MPR drain table; FMIS Ghaghra basin table). No STP
  row in any case — Siwan appears only in the 17-project DPR list.
- **Deoria town (district HQ).** No STP row in the UP MPR
  Annexure-3B — gap, not a row.
- **UP MPR MRF / compost-pit tables** (e.g. "Kushinagar — Padrauna 2
  pits, 2 TPD"). Material Recovery Facility / compost capacities in
  TPD, NOT STPs. Trap avoided — none carried as STP rows.
- **Hajipur CETP (proposed, Hajipur Industrial Area).** A common
  effluent treatment plant for industry, not a municipal STP — not
  carried as a row; recorded here (Bihar MPR Jul 2025 §III).

## Ganga-file check (required by the task)

`grep -ri gandak data/ganga/` returns **no matches at all** — the Ganga
file holds no Gandak-basin plant rows and no "Gandak" mention. Town
grep on `data/ganga/stp_accountability.csv` for
sonepur|hajipur|muzaffarpur|bettiah|motihari|gopalganj returns exactly
one row: **STP-BH-100, Sonepur STP 3.5 MLD** (operational per the Ganga
file's CPCB 2022 source; "non-operational" at CPCB inspection
09.08.2022). Sonepur is therefore carried in the Ganga file only and
is not double-counted here. Hajipur, the one Gandak-basin STP in this
file, is absent from the Ganga file — no overlap, no move needed.

## Gaps (no row — a real absence, not a miss)

- **Gopalganj (on the Gandak's west bank).** No STP anywhere: not in
  the Bihar MPR STP tables, not in CPCB 2021, not in the 17-project
  DPR list. The Bihar MPR drain table routes Gopalganj's drains to
  "Gandaki Nala" — the town's sewage reaches the Gandak untreated,
  with no treatment project even at DPR stage. The Jan 2026 MPR
  carries only a Gopalganj crematorium project (Rs 4.93 crore) and a
  completed river-front development (Rs 8.25 crore). This is the
  biggest gap in the file.
- **No operational STP in the basin.** The entire Indian Gandak has
  zero operating treatment capacity in the sources consulted; the only
  plant under construction (Hajipur) has been stalled at 93.05% for
  eight months with no completion date.
- **Nepal stretch unmonitored.** No Indian public source carries
  Nepal-side STPs (the task's standing rule); no Nepal rows invented.
  The Gandak's largest towns upstream of the border (e.g. in Nepal)
  are outside this file by design.
- **Valmikinagar / Bagaha / Narkatiaganj / Ramnagar (West Champaran,
  on or near the Gandak main stem).** No STP rows in any MPR table.
  Bagaha and Narkatiaganj drain to Burhi Gandak tributaries anyway;
  Valmikinagar (at the barrage) has no STP record at all.
- **No funds-released figures** for any plant (see
  stp_budgets_NOTES.md).
- **No per-plant lab data anywhere** — the compliance columns are
  blank for all 4 rows by design, not by omission.
- **17-project DPR-stage list (Bihar MPR Annexure-VII).** 17 sewerage /
  septage projects worth Rs 5,195.360 crore, 297.8 MLD total, in
  Motihari, Begusarai, Munger, Jamalpur, Dehri, Dalmiyanagar,
  Muzaffarpur, Aurangabad, Bhagalpur, Siwan, Chhapra, Bodhgaya,
  Sasaram, Buxar, Biharsharif, Jehanabad and Hajipur — DPR stages, no
  per-town split. Recorded here only; no rows created from it. (Its
  Hajipur entry is separate from the 22 MLD NMCG project; see
  stp_budgets_NOTES.md for the AMRUT-portal figure.)

## Cross-checks

- **CPCB 2021 vs MPRs.** CPCB 2021 lists Hajipur 22 MLD "Not yet
  finalized" and Sonepur 3.5 MLD at 15% progress; it lists **no**
  Bettiah, Motihari, Gopalganj, Raxaul, Khadda, Chhitauni, Dudahi or
  Ramkola row. Consistent with the MPRs (all of those are post-2021
  or SBM 2.0 DPR-stage).
- **Bihar totals.** The Jan 2026 MPR's under-construction table is
  consistent with the single Bihar row here (Hajipur 22 MLD of the
  73.0 MLD "more than 70–90% complete" group).
- **UP totals.** The three Kushinagar rows total 6.6 MLD of the UP
  Annexure-3B programme; the Annexure-3B table's Gandak-basin rows
  are exactly these three plus the excluded Maharajganj/Deoria/
  Ramkola rows documented above.

## Geocoding caveats

- All coordinates are `town-centroid` (no plant-gate coordinate is
  published for any Gandak STP).
- **Hajipur 25.6905702, 85.2090351** — Nominatim and Photon agree; the
  town sits just north of the Ganga at the Gandak's mouth, ~7 km east
  of Sonepur (25.7095, 85.1355), which matches the confluence
  geography.
- **Khadda** uses the Wikipedia coordinate (26.925265, 83.946909),
  not the Nominatim/Photon node (27.1784, 83.8715) — see the trace
  above and conflict #3.
- **Chhitauni's** coordinate is the NH727 station point (27.1481993,
  83.9561010); **Dudahi's** is the village point (26.7989136,
  84.1405532) — both used as town-centroid proxies, flagged for
  review if a plant-gate coordinate is ever published.
- **Bariyarpur** could not be geocoded (no Nominatim/Photon result);
  it is excluded on district-basin grounds without a coordinate.

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **0 of 4 plants
verified** — there is no operational STP in the Gandak file, so no
plant site exists to find on imagery.

- **Hajipur 22 MLD (STP-GAN-004, under construction, 93.05%)** — no
  treatment or construction footprint found in satellite search (z15
  town-centroid wide frame + z15 south-west frame toward the Gandak
  bank). The MPR says 93% complete, so the plant should exist; either
  the imagery predates construction or the site lies outside the two
  frames. Worth a re-check against newer imagery or a published site.
- **Proposed (3):** Chhitauni 2.5 MLD (STP-GAN-001), Khadda 1.6 MLD
  (STP-GAN-002), Dudahi 2.5 MLD (STP-GAN-003) — DPR-stage rows under
  SBM 2.0, nothing built; no satellite search made.
