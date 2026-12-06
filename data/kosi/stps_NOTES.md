# Kosi — STPs — NOTES

Build: `work/stps/build_stps_kosi.py` (run 2026-11-28). Outputs: `stps.csv`,
`stp_budgets.csv` — 3 rows, 3 physical plants. No GeoJSON (coordinator
assembles it). IDs use the fresh prefix `STP-KOS-001…` (the `STP-UP-###`
prefix was not reused — it already collides between the Hindon and Yamuna
files).
Geocoding: Nominatim + Photon cross-checks, Wikipedia town coordinates
where they conflict — `work/stps/raw/geocode_kosi.json`.

## Headline numbers

| | Rows | Physical plants | Capacity (MLD) | Utilised (MLD) |
|---|---|---|---|---|
| Bihar (all) | 3 | 3 | 41.52 | — |
| **Total** | **3** | **3** | **41.52** | **—** |

- Operational: **0 rows / 0 MLD** — there is no operational STP anywhere in
  the Bihar Kosi basin in any source consulted.
- Under construction: 1 row / 12.1 MLD — Supaul, 8–10% complete (see
  conflict #1).
- Proposed: 2 rows / 29.42 MLD — Saharsa (18.69) and Madhepura (10.73),
  both at DPR stage, both DPRs **returned by NMCG with observations**
  ("low priority stretches", "Non-Ganga Town").
- NGT: 0 meet / 0 fail / 3 not assessed. MoEFCC: 0 / 0 / 3. **No per-plant
  effluent lab value is published for any Kosi STP**, so no grade is
  recorded anywhere. The Bihar MPR compliance table lists only operational
  STPs; none of the three appears there.
- Utilisation is published for **no** plant. Every row is blank.
- Technology is published for **no** plant. Every row is blank.

## The routing caveat — read this before using the file

Inclusion of the three towns rests on **Kosi-sub-basin / Kosi Division**
grounds, NOT on a named outfall to the Kosi main stem — because no source
names one. The Bihar MPR drain table routes all three towns' drains to
"Low lying area": Saharsa rows 382–385, Supaul rows 412–416, Madhepura
rows 341–344. The basin evidence is:

- **Saharsa** — "situated near the eastern banks of the Kosi River"
  (Wikipedia, Saharsa); its district "falls in the Kosi Sub-basin" and is
  "by and large drained by Kosi and its tributaries" (Saharsa District
  Environment Plan).
- **Supaul** — "The river Kosi flows through the western parts of the
  district" and "Supaul district forms a part of the Kosi megafan" (Bihar
  Forest Department dolphin survey, Jan 2019); the Kosi's town list
  includes Supaul itself.
- **Madhepura** — the town "stands at the centre of the Kosi ravine"
  (Wikipedia, Madhepura); the district is part of Kosi division and "situated
  in the Plains of River Koshi" (Wikipedia, Madhepura district).

The Kosi in Bihar is a megafan river that has shifted its channel ~112 km
in 250 years, so a town's drains reaching the Kosi system via palaeochannels
and distributaries (Tilyuga, Bhenga, Sursar and others) is the normal
condition here, not an exception. If a future source names a different
receiving water for any of the three towns, that row moves. The full
routing evidence, with URLs, is in `work/stps/raw/routing_notes.txt`.

## Sources and vintage

- Bihar MPR in NGT OA 673/2018, **Jan 2026** (NMCG) — the newest Bihar MPR
  on NMCG; the primary source for all three rows.
  `work/stps/raw/bihar_mpr_jan2026.pdf` (+ `.txt`).
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/40_Bihar -
  MPR January 2026.pdf`
- Bihar MPR, **Sep 2025** (NMCG) — cross-check (Supaul 6.0%; Saharsa /
  Madhepura DPRs returned 27.02.2025). `work/stps/raw/bihar_mpr_sep2025.pdf`.
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/13_Bihar -
  MPR September 2025.pdf`
- Bihar MPR, **Jul 2025** (NMCG) — cross-check (Supaul 0.00%; Saharsa /
  Madhepura DPRs submitted, under TPA at NIT Patna).
  `work/stps/raw/bihar_mpr_jul2025.pdf`.
- Bihar MPR, **Feb–Mar 2025** (NMCG) — cross-check (Supaul sanction /
  contract figures identical; Saharsa / Madhepura DPR estimates identical).
  `work/stps/raw/bihar_mpr_feb-mar2025.pdf`.
  URL: `https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/53_Bihar -
  MPR Feb-March 2025.pdf`
- CPCB National Inventory of Sewage Treatment Plants, Mar 2021 (Bihar
  annexure, 25 rows) — cross-check only; read via text fetch (cpcb.nic.in
  unreachable by curl, as in the Son/Gandak builds). No local copy in
  `raw/`; findings transcribed in `work/stps/raw/cpcb_2021_bihar_note.txt`.
  **It contains no row for Saharsa, Supaul, Madhepura, Katihar, Forbesganj,
  Birpur, Nirmali, Triveniganj, Kursela or Jogbani** — consistent with the
  MPRs, since all three Kosi plants are post-2021.
- MoHUA AMRUT portal approved-project lists — Saharsa and Katihar fetched
  2026-11-28 (HTML copies in `raw/amrut_<town>_list.html`); Bihar ULB
  index copied from the Son build (`raw/amrut_ulb_BIHAR.html`). See
  stp_budgets_NOTES.md.
- Bihar Forest Department, "Status of Ganges River dolphins in Kosi River
  in Supaul District, Bihar" (Jan 2019) — Supaul routing.
  `https://forestonline.bihar.gov.in/Dolphin/Content/Technical Reports/2019_Final Report_Supaul Kosi survey.pdf`
- Saharsa District Environment Plan — Saharsa routing (Kosi Sub-basin).
  `https://cdn.s3waas.gov.in/s38eefcfdf5990e441f0fb6f3fad709e21/uploads/2023/08/2023082991.pdf`
- Wikipedia, Saharsa / Supaul / Madhepura / Madhepura district / Kosi
  division / Kosi River — town coordinates and river geography.
- UP MPR in NGT OA 673/2018, **Sep 2024** (NMCG) — the UP (western) Kosi
  exclusion only. `work/stps/raw/up_mpr_sep2024.txt`.

## Classification rule

Supaul is **under construction**: it sits in the MPR's own
"under Construction" table, with a sanctioned NMCG project, LoA issued
22.10.2024 and agreement done (Son/Dehri precedent: an MPR
under-construction row is under construction even at low progress —
Dehri was 8%). Saharsa and Madhepura are **proposed**: DPR-stage rows
whose DPRs were returned by NMCG with observations and have not been
re-submitted in any MPR since. "Proposed" is not "operational" — none of
the 41.52 MLD is operating capacity.

## Row order

IDs run upstream → downstream (north → south by latitude): Supaul
(26.12°N) → Madhepura (25.92°N) → Saharsa (25.88°N).

## Per-plant trace (ID order)

- **STP-KOS-001 Supaul I&D STP 12.1 MLD, under construction.** Jan 2026
  MPR under-construction table #3 (12.1 MLD, 10.00% physical progress,
  due OCT-2026) and project table #13 (sanctioned Rs 57.09 crore, AA
  07.09.2022; contract Rs 73.97 crore; M/s SG Construction & M/s SN
  Invirotech Pvt. Ltd. (JV); LoA 22.10.2024, agreement done; completion
  4.05.2026; physical progress 08%; financial Rs 0.0 crore). Progress
  history: 0.00% (Jul 2025) → 6.0% (Sep 2025) → 8–10% (Jan 2026) — slow
  but moving. At 8–10% in Jan 2026, the 4.05.2026 completion date looks
  unachievable and the summary table's OCT-2026 date is the more plausible
  one (see conflict #1). No technology, utilisation or compliance figure
  is published.
- **STP-KOS-002 Madhepura I&D STP 10.73 MLD, proposed.** Jan 2026 MPR DPR
  table #4 (10.73 MLD; "NMCG returned DPR with some observations because
  of low priority stretches. (Non-Ganga Town)"). DPR estimate Rs 26.51
  crore (see stp_budgets_NOTES.md). History: DPR submitted, under TPA at
  NIT Patna (Jul 2025) → returned 27.02.2025, sent to BUIDCo for
  compliance 10.03.2025 (Sep 2025) → still returned, no re-submission
  recorded (Jan 2026). No contractor, funds, dates, technology,
  utilisation or compliance figure is published.
- **STP-KOS-003 Saharsa I&D STP 18.69 MLD, proposed.** Jan 2026 MPR DPR
  table #2 (18.69 MLD; same "low priority stretches (Non-Ganga Town)"
  return). DPR estimate Rs 123.23 crore (see stp_budgets_NOTES.md). Same
  history as Madhepura (returned 27.02.2025, BUIDCo compliance letter
  no.88 dated 10.03.25). The MPR spells the town "Saharsha" in the DPR
  tables and "Saharsa" elsewhere; the standard spelling is used here.
  Saharsa is the largest of the three plants and the most expensive DPR
  estimate in the file — and the furthest from construction. No contractor,
  funds, dates, technology, utilisation or compliance figure is published.

## Status conflicts and alternates (kept figure / alternate)

1. **Supaul progress: 10.00% used in the STP row / 08% alternate.** Jan
   2026 MPR summary table ("STP & I&DS to be Completed (in 2 years)") says
   10.00%; the same MPR's detailed project table (#13) says 08%.
   The summary figure is used in the STP row because it is the MPR's own
   headline progress table; the project-table figure is recorded here and
   in the budget notes. Both agree the plant is barely started (Sep 2025:
   6.0%; Jul 2025: 0.00%).
2. **Supaul completion: 4.05.2026 (agreement/projected by BUIDCo) used in
   the budget file / OCT-2026 (summary table) alternate.** The project
   table's date is the agreement date, following the Gandak/Hajipur
   precedent; the summary table's later date is the MPR's current
   expectation and is arguably the realistic one at 8–10% progress.
3. **Supaul spelling: "Supaul" used / "Suupaul" (project table) alternate.**
   A typo in the MPR project table, also present in Feb–Mar 2025.
4. **Saharsa spelling: "Saharsa" used / "Saharsha" (DPR tables) alternate.**
5. **Supaul contract vs sanction: sanction Rs 57.09 crore used /
   contract Rs 73.97 crore recorded.** The contract exceeds the sanction by
   Rs 16.88 crore; not labelled a cost overrun — the contract price may
   include O&M (the MPR does not split it for Supaul). See
   stp_budgets_NOTES.md.

## Exclusions (checked, not included — with drainage reasoning)

The Mahananda group — all excluded because the Mahananda is a separate
Ganga tributary east of the Kosi, joining the Ganga in Bangladesh (not at
Kursela):

- **Katihar I&D and STP 55.50 MLD (tender stage; sanctioned Rs 356.99
  crore).** EXCLUDED — the biggest exclusion in the file, and the one most
  likely to be wrongly added. Katihar town's river is the **Mahananda**:
  the Mahananda "traverses Kishanganj, Purnia, and Katihar" (KnowBihar);
  the fish-biodiversity study is "in the river Mahananda near Katihar".
  The Kosi only touches Katihar district's west/south edge and meets the
  Ganga near Kursela, south of the town. Status (Jan 2026 MPR): tender
  stage, "Technical Bid Evaluation Report submitted by State, pending at
  NMCG"; project table #2 (sanctioned-but-not-started): 2 STPs (35 MLD &
  20.5 MLD), sewer network 15.67 km, sanctioned Rs 356.99 crore, AA
  15.10.2024. AMRUT list checked 2026-11-28 — water supply only, no
  sewerage project. Belongs in a future Mahananda file, not here.
- **Jogbani I&D and STP 4.25 MLD (DPR stage; estimate Rs 116.68 crore).**
  EXCLUDED. Jogbani's river is the **Parman (Parmar)**: it "enter[s]
  Bihar at Jogbani, forming the northern boundary of Forbesganj" in the
  "Mahananda-Panar Sub-basin" (KnowBihar), and the Parman is a Mahananda
  tributary (Second Bihar State Irrigation Commission 1994 basin table);
  the MPR's own water-quality table carries a station "RIVER PARMAR AT
  JOGBANI, ARARIA". Jan 2026 MPR DPR table #9: "DPR Submitted to NMCG".
  Estimate recorded in stp_budgets_NOTES.md for the future Mahananda file.
- **Kishanganj I&D and STP 20.71 MLD (DPR stage; estimate Rs 114.87
  crore).** EXCLUDED. The Mahananda "enters Bihar in Kishanganj district".
  Jan 2026 MPR DPR table #3: same "low priority stretches (Non-Ganga
  Town)" return as Saharsa/Madhepura. Estimate recorded in
  stp_budgets_NOTES.md.
- **Forbesganj.** No STP row in any MPR table (drains only, under
  Araria/Forbesganj headings). Its river is the Parman (see Jogbani).
  Gap, not a row.

The Ganga / Burhi Gandak edge:

- **Khagaria I&D and STP (DPR stage, NO capacity, NO cost).** EXCLUDED.
  Khagaria town stands on the Ganga at the Burhi Gandak mouth; the Kosi
  meets the Ganga near Kursela, ~25 km east of the town. No source routes
  Khagaria's drains to the Kosi (MPR drain table rows 323–324: "Low Lying
  Area"). CPCB 2021 lists a Khagaria 4.5 MLD **Wetland** STP at bid stage
  ("Three Bids received. Bid Evaluation under progress.", Dec-21 target)
  — recorded here as an excluded alternate, not rowed: the newest source
  (Jan 2026 MPR DPR table #13) carries Khagaria with no capacity and no
  cost ("DPR will be finalised"), so resurrecting the 2021 figure would
  present a stale bid-stage number as a current plant.
- **Purnia.** No STP row in any MPR table (one drain row only, Lalganj
  Drain → Harda River). Purnia is a Mahananda-basin town in any case.
  Gap, not a row.

The UP (western) Kosi — a different river (Trap 1):

- **Rampur STPs, UP (Benajeerpur 14 MLD UASB 2015; Paharigaon 15 MLD UASB
  2015; Rampur 5 MLD SBR 2017 — all operational, "Achieving").** EXCLUDED.
  These stand on the western Kosi at Rampur, UP, which joins the Ramganga
  — not the Bihar Kosi that joins the Ganga at Kursela. The UP MPR lists
  "Pilakhar (Rampur)" among the critically polluted stretches. 34 MLD of
  operating capacity, deliberately not counted here.
- **Rampur-district SBM 2.0 proposed NPs (Kemri, Tanda, Dariyal, Suar,
  Bilaspur, Maswasi, Milak, Narpat Nagar, Shahabad, Saifni — UP MPR
  Annexure-3B #94–103).** EXCLUDED, same river.
- **Kosi Kalan (Mathura) 12 MLD, 1 STP, LOA issued 18.06.2024, UPJN
  (Rural).** EXCLUDED. A Mathura-district town grouped in the UP MPR with
  Mathura/Vrindavan/Chhata/Hathras — Yamuna basin, ~800 km west of the
  Bihar Kosi. The shared name is coincidence.

Other Kosi-basin towns with no STP row (gaps, not rows):

- **Birpur** (drains rows 499–500 only; the town sits at the Kosi Barrage,
  Bhimnagar — the river's entry point into Bihar — and has no treatment
  project at any stage). **Nirmali** (drains rows 497–498 → Tilyuga River;
  the Tilyuga is a Kosi distributary). **Triveniganj** (no MPR mention at
  all). **Kursela** (no MPR mention at all — the Kosi–Ganga confluence
  town, no STP row anywhere). **Araria** (drains only). **Murliganj**
  (Madhepura district; drains rows 471–474 → Benga River, a Kosi
  distributary; no STP row). **Singheshwar, Udakishanganj** (no STP rows).
- **Khagaria** is covered above (excluded, not a gap).
- **Annexure-VI ("STPs Under Other Schemes") and Annexure-VII (17-project
  DPR list, Rs 5,195.360 crore, 297.8 MLD)** in the Jul 2025 MPR contain
  no Kosi town (Rajgir, Bodhgaya, Madhubani, Biharsharif, Muzaffarpur;
  Motihari, Begusarai, Munger, Jamalpur, Dehri, Dalmiyanagar, Muzaffarpur,
  Aurangabad, Bhagalpur, Siwan, Chhapra, Bodhgaya, Sasaram, Buxar,
  Biharsharif, Jehanabad, Hajipur). Checked, not rows.

## Ganga-file check (required by the task)

`grep -ri saharsa|supaul|madhepura data/ganga/stp_accountability.csv`
returns **zero matches** — the Ganga file holds no STP row for any of the
three Kosi towns, so there is no overlap and no double count. The Ganga
file's only "Kosi" mention anywhere is a single drain row (Rampur Drain,
Rampur, Uttar Pradesh — river "Kosi", tributary, 69.49 MLD, CPCB
Pre-Monsoon 2023): that is the UP (western) Kosi drain, not a Bihar Kosi
plant, and it is a drain row, not an STP row — it does not belong in this
file either.

## Gaps (no row — a real absence, not a miss)

- **No operational STP in the basin.** The entire Bihar Kosi has zero
  operating treatment capacity in the sources consulted; the only plant
  under construction (Supaul) is at 8–10% with ₹0.0 crore spent, and the
  other two are DPRs NMCG sent back as low-priority.
- **The Kosi's own riverside towns have nothing.** Birpur (at the barrage),
  Nirmali, Triveniganj and Kursela (at the Ganga confluence) have no STP
  row at any stage — the towns actually on the river are untreated, while
  the three projects that exist serve the inland division HQs.
- **No funds-released figures** for any plant (see stp_budgets_NOTES.md).
- **No per-plant lab data anywhere** — the compliance columns are blank
  for all 3 rows by design, not by omission.
- **No technology published** for any of the three plants.
- **Nepal stretch unmonitored.** No Indian public source carries
  Nepal-side STPs (the task's standing rule); no Nepal rows invented. The
  Kosi's largest upstream towns (in Nepal) are outside this file by design.
- **No receiving-water routing in the MPR.** The drain table's "Low lying
  area" for all three towns means the file cannot state, from the MPR
  alone, where any of the three plants will discharge. See "The routing
  caveat" above.

## Cross-checks

- **CPCB 2021 vs MPRs.** CPCB 2021 (Bihar annexure, 25 rows) lists no
  Saharsa, Supaul or Madhepura row — consistent, since Supaul was
  sanctioned in 2022 and the other two are DPR-stage. It lists Khagaria
  4.5 MLD (Wetland, bid stage) — excluded, see above. Bihar state totals
  in CPCB 2021: 2,276 MLD sewage generation, 10 MLD installed, 0 MLD
  operational.
- **Bihar MPR vintages agree.** Supaul sanction (57.09) and contract
  (73.97) are identical in Feb–Mar 2025, Sep 2025 and Jan 2026; Saharsa
  (18.69 MLD / Rs 123.23 crore) and Madhepura (10.73 MLD / Rs 26.51 crore)
  are identical in all four vintages (Feb–Mar 2025, Jul 2025, Sep 2025,
  Jan 2026). Only the statuses moved (DPR submitted → returned).
- **Jan 2026 MPR compliance table** (Nov 2025) lists 13 operational STPs
  statewide; none is a Kosi plant. Consistent with 0 operational here.

## Geocoding caveats

- All coordinates are `town-centroid` (no plant-gate coordinate is
  published for any Kosi STP).
- **Saharsa 25.8758962, 86.5926702** — Nominatim city node and Photon city
  node agree; Wikipedia 25.88, 86.6.
- **Supaul 26.1186598, 86.6008021** — Photon town node; agrees with the
  Wikipedia infobox (26.126, 86.605) within ~1 km and with Supaul railway
  station (26.1176, 86.603). The two Nominatim administrative points
  (26.2768, 86.7960 and 26.0846, 86.5785) are district/subdivision
  centroids, not the town — not used. Note the Wikipedia article body
  gives a conflicting 25.93N 86.25E, which matches a *different* settlement
  also called Supaul ~40 km WSW (Photon town node 25.9463, 86.2474) — the
  infobox coordinate is the town's and is used.
- **Madhepura 25.9174142, 86.7915907** — Photon town node; agrees with
  Wikipedia (25.920, 86.792) within ~0.3 km. The Nominatim administrative
  points (25.7806, 86.9365 and 25.9259, 86.8204) are district centroids —
  not used.

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **0 of 3 plants
verified** — there is no operational STP in the Bihar Kosi basin in any
source consulted, so no plant site exists to find on imagery.

- **Supaul 12.1 MLD (STP-KOS-001, under construction, 8–10%)** — no
  construction footprint found in satellite search (z15 town-centroid
  wide frame + z15 west frame toward the Kosi). At 8–10% physical
  progress (LoA issued Oct 2024) no basins may exist yet in the
  imagery.
- **Proposed (2):** Madhepura 10.73 MLD (STP-KOS-002), Saharsa 18.69 MLD
  (STP-KOS-003) — DPR-stage rows, DPRs returned by NMCG with
  observations and not re-submitted; nothing built; no satellite search
  made.
