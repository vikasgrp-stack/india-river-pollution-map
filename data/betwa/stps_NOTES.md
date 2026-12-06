# Betwa STPs — build notes

## Headline numbers

- **24 rows / 26 physical plants** (the Vidisha 22.25 MLD row covers the
  action plan's 3 STPs — see "Grouped rows" below).
- **Total capacity 126.00 MLD.** Madhya Pradesh 19 rows / 84.25 MLD; Uttar
  Pradesh 5 rows / 41.75 MLD.
- **Status split:** operational 2 rows / 48.25 MLD; under construction 2 rows /
  12.10 MLD; proposed 20 rows / 65.65 MLD; not in operation 0; under trial
  run 0.
- **Utilised 33.20 MLD — 68.8% of operational capacity** (48.25 MLD).
  Utilisation is published for both operational rows (Vidisha 11.2 of 22.25;
  Jhansi 22 of 26).
- **NGT compliance: 0 meet / 0 fail / 24 not assessed. MoEFCC: 0 / 0 / 24.**
  No per-plant effluent lab value is published for any Betwa STP (see
  "Compliance is not graded" below).
- **Budgets: 1 of 24 rows disclosed, Rs 22.00 crore** — see
  `stp_budgets_NOTES.md`. No funds-released, funds-utilised or contractor
  figure is published for any plant.

## Finding

The Betwa has almost no functioning treatment layer. Two plants operate —
Vidisha (22.25 MLD, running at half capacity) and Jhansi (26 MLD, running
at 85%) — and everything else is paper: 2 plants under construction and
20 proposed, 17 of them small SBM 2.0 plants under 10 MLD, most still at
"DPR under preparation" or "DPR Prepared/Approved" stage. Mandideep, the
industrial town at the head of the CPCB Priority II stretch, has no STP
at all — its five proposed plants (10 MLD total) exist only as a DPR
approved by the state-level technical committee. The basin's two biggest
sewage sources sit outside this file for opposite reasons: Sagar's 43 MLD
plant drains to the Ken, not the Betwa, and Bhopal's 15 plants (178.53 MLD
operational) straddle the Betwa/Narmada divide with no published
per-plant discharge routing. The Betwa's treatment story is therefore a
thin one — two working plants, a long proposed list, and the two largest
loads unassignable from the published record.

## Sources

| # | Source | Vintage used | What it supplied |
|---|---|---|---|
| 1 | Madhya Pradesh MPR in NGT OA 673/2018 (NMCG), **Jul 2026** — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/22_Madhya%20Pradesh%20-%20MPR%20July%202026.pdf | 2026-07 | Primary for all 19 MP rows: Annexure-I (operational: Vidisha), Annexure-II (under construction: Sanchi, Khurai; SBM 2.0 proposed: Kurwai, Begumganj, Rahatgarh, Gairatganj), Annexure-III (proposed: Bina Etawa, Ganj Basoda, Tikamgarh ×3, Orchha, Baldeogarh, Mandideep ×5), Annexure-IV (household sewer connections — Vidisha 18,406 proposed / 18,406 done, balance 0) |
| 2 | Uttar Pradesh MPR in NGT OA 673/2018 (NMCG), **Sep 2024** — https://nmcg.nic.in/writereaddata/fileupload/ngtmpr/9_Uttar%20Pradesh%20-%20MPR%20September%202024.pdf | 2024-09 | Primary for all 5 UP rows: Annexure-1 (Jhansi 26 MLD existing), performance/compliance tables (Jhansi utilised 22, "Not-Achieving"), under-trial table (Jhansi listed under trial — alternate, see below), Annexure-3B (SBM 2.0 proposed: Hamirpur, Mauranipur, Baruasagar, Talbehat). **No newer UP MPR was found on the NMCG site**; the UP rows are two years older than the MP rows and should be re-checked if a newer MPR appears |
| 3 | MPPCB "Action Plan for Rejuvenation of River Betwa (Mandideep to Vidisha)" — http://www.mppcb.mp.gov.in/proc/poll-st-A-%20PLAN%2019/Action_Plan-Rejuvenation_of_River_Betwa.pdf | c. 2019 | Vidisha 3-plant design (7.75 + 7.75 + 6.75 = 22.25 MLD); Vidisha's old 7.02 MLD Karnal-technology plant; Mandideep had no STP in 2019 (scheme forwarded to MPUDC, ADB-funded, approval awaited); Bhopal's wastewater reaches the Betwa via the Kaliasot and via Patra nalla → Halali dam. mppcb.mp.gov.in was unreachable by curl on 2026-11-28, so the plan was read via the text-fetch cache of the same PDF; no local copy in `raw/` |
| 4 | CPCB National Inventory of Sewage Treatment Plants, Mar 2021 (MP and UP annexures) — https://cpcb.nic.in/openpdffile.php?id=UmVwb3J0RmlsZXMvMTIyOF8xNjE1MTk2MzIyX21lZGlhcGhvdG85NTY0LnBkZg== | 2021-03 | Baseline/vintage only: Vidisha 7.2 MLD operational + 22.25 MLD work-in-progress; Sagar 43 MLD work-in-progress (excluded — Ken basin); no row for Jhansi, Hamirpur (UP), Lalitpur, Mandideep, Orchha, Chhatarpur or Tikamgarh. cpcb.nic.in was unreachable by curl on 2026-11-28, so the inventory was read via the text-fetch cache of the same PDF |
| 5 | MoHUA AMRUT portal — approved-project list for Vidisha (fetched by curl 2026-11-28; HTML copy in `work/stps/raw/amrut_vidisha_list.html`) | 2026 | Budget figure — see `stp_budgets_NOTES.md` |
| 6 | NGT suo motu MP sewage case, reported 2026 (Free Press Journal via newspointapp) | 2026 | State-level context only: MP generates ~2,183.7 MLD of sewage against 1,311.99 MLD installed capacity and 696.03 MLD utilised; 3,629.65 km of sewer network exists, 7,166.93 km planned under AMRUT 2.0, none of it completed. No Vidisha-specific 2024 NGT order was located — see "NGT 2024 orders" below |

## Compliance is not graded

`ngt_compliant` and `moefcc_compliant` are blank on all 24 rows. The MP
MPR Annexure-I marks Vidisha "Compliant" (and its header claims
"Complying 95, Non-complying 0" across the state's 95 operational STPs);
the UP MPR performance table marks Jhansi "Not-Achieving". Both are
self-reported flags with **no per-plant lab value attached** — no BOD, COD,
TSS, faecal coliform or any other effluent parameter is published for any
Betwa STP in any source consulted. Per the standing rule, a self-reported
flag is an artefact, never a grade, so the flags are recorded here and in
the per-row `source` strings, not in the compliance columns.

## Utilisation

Utilisation is published for both operational rows only, as a single
monthly MPR figure each:

| Plant | Capacity (MLD) | Utilised (MLD) | % |
|---|---|---|---|
| Vidisha 22.25 (MP MPR Jul 2026) | 22.25 | 11.2 | 50% |
| Jhansi 26, Laxmi Tal (UP MPR Sep 2024) | 26 | 22 | 85% |
| **Operational total** | **48.25** | **33.2** | **69%** |

Vidisha runs at exactly half its design capacity with 4.48 MLD of reuse;
Jhansi at 85% with no reuse figure published. No utilisation figure exists
for any under-construction or proposed plant. Do not read a one-month
utilisation figure as a plant's steady-state performance (see the Tapi
file, where the same figure swung hard month to month).

## Judgement calls

- **Vidisha 22.25 MLD is one row covering 3 physical plants.** The MPPCB
  action plan (§V) says Vidisha's proposed scheme was "03 Nos. Capacities:
  7.75 MLD, 7.75 MLD & 6.75 MLD" — which sum to exactly 22.25 MLD — and
  CPCB 2021 carries the same 22.25 MLD as a single work-in-progress row.
  The Jul 2026 MPR carries a single operational row ("Vidisha (M)-Haripur
  Peria Nalla, 22.25 MLD"), so the file follows the MPR with one row and
  counts 3 physical plants. The old 7.02 MLD Karnal-technology plant the
  action plan describes is NOT the 22.25 MLD plant and its technology is
  not carried into the row.
- **Vidisha's vanished 7.2 MLD plant.** CPCB 2021 lists a second Vidisha
  plant — "Vidisha (M), Operational, 7.2 MLD, utilised 7.2" — which does
  not appear in the MP MPR Jul 2026 at all. It is presumably the old
  Karnal plant (the action plan gives its capacity as 7.02 MLD; CPCB
  rounds to 7.2). No row is carried; the disappearance is unexplained and
  recorded here (same treatment as Burhanpur's vanished 6 MLD plant in
  the Tapi file).
- **Jhansi status conflict (Dasna precedent).** The UP MPR carries the
  Jhansi 26 MLD plant three ways: Annexure-1 #48 (existing, 2021, SBR,
  26 MLD, UPJN Urban); the performance table #52 (26 MLD installed, 22
  MLD utilised, "Not-Achieving"); and the "Details of under trial STPs"
  table ("commissioned & is Under Trial", Nagar Nigam Jhansi). Annexure-1
  #142 also dates the same 26 MLD plant to 2024, against #48's 2021. The
  row is classified **operational** — a plant with a published 22 MLD
  utilisation figure is operating — and the under-trial listing and the
  2024 date are recorded as alternates in the row source and here. The
  commissioning-year conflict (2021 vs 2024) is unresolved.
- **SBM 2.0 "Work Started / Work Order Issued" rows are "proposed".**
  Kurwai (0%), Begumganj (28%), Rahatgarh (0%) and Gairatganj (0%) sit
  in the MP MPR Annexure-II SBM 2.0 section with "Work Started" or "Work
  Order Issued" status and completion dates in Sep/Dec-27. Per the
  Mahanadi/Tapi precedent (Nepanagar, Multai), SBM 2.0 rows at this stage
  are classified "proposed", not "under construction". The same applies
  to the UP MPR Annexure-3B rows, which the MPR itself labels proposed
  SBM 2.0 plants ("DPR under preparation").
- **Split rows follow the published split.** Mandideep (8 / 1.4 / 0.2 /
  0.1 / 0.3 MLD) and Tikamgarh (2 / 4.1 / 4.4 MLD) are split into one row
  per plant because the MP MPR Annexure-III publishes the per-plant
  capacities (Tapi/Dhule precedent). Chhatarpur's 23.4 MLD is NOT split —
  no split is published — and the town is excluded anyway (see below).
- **Baldeogarh capacity anomaly.** Annexure-III #134 gives Baldeogarh 1
  STP, capacity 1 MLD, but its cumulative-capacity column shows 0.9.
  The 1 MLD plant capacity is used; the 0.9 is an apparent MPR error,
  recorded here.
- **Baruasagar spelling.** The UP MPR spells the town "Barna Sagar"; the
  row uses the standard spelling "Baruasagar" (the town is named for
  Barua Sagar lake, on the bank of the Betwa).
- **Begumganj spelling.** The MP MPR spells the town "BEGUMGANJ";
  Nominatim knows it as "Begamganj" — the geocode uses that spelling
  (see "Geocoding") and the row keeps the MPR spelling.
- **Talbehat is included on valley drainage.** The Betwa itself is 16.5
  km from Talbehat town, but the town "is surrounded by stony ridges
  descending towards the Betwa River Valley" — its drainage runs to the
  Betwa valley, and no other river intervenes. Included, with this
  reasoning stated so the coordinator can strike it if a DEM check
  disagrees.
- **Baldeogarh is included on watershed grounds.** The Ur River
  rejuvenation documentation (RGICS, 2020) places Baldeogarh block in
  the Ur River watershed; the Ur is a tributary of the Dhasan, which is
  a tributary of the Betwa. Included on that basis.

## NGT 2024 orders

No Vidisha-specific NGT order from 2024 was located in the sources
consulted (searches on 2026-11-28 returned the 2019 MPPCB action plan,
the NGT OA 673/2018 framework, and a 2026 suo motu MP sewage case, but
no 2024 Vidisha STP order). Two claims from the task brief are therefore
**unverified and NOT used as row data**:

- "One Vidisha STP shut for years, the second often non-functional" —
  the published record says the opposite for the current plant: the
  action plan (c. 2019) describes the old 7.02 MLD Karnal plant treating
  the city's sewage, CPCB 2021 lists a 7.2 MLD plant as operational, and
  the Jul 2026 MPR lists the 22.25 MLD plant as operational at 11.2 MLD
  utilised. If a 2024 order says otherwise, it needs to be supplied and
  the row re-graded.
- "25,000 houses planned under AMRUT still unconnected" — the MP MPR
  Jul 2026 Annexure-IV gives Vidisha 18,406 household connections
  proposed under AMRUT and 18,406 done, balance 0. The 25,000 figure
  matches no figure in the MPR; it is not used.

The 2026 NGT suo motu case is used only for state-level context (see
Sources #6): MP's utilisation gap (696.03 of 1,311.99 MLD installed) and
the uncompleted AMRUT 2.0 sewer network (0 of 7,166.93 km completed)
frame the Betwa numbers but are not attributed to any plant.

## Exclusions (not rows, recorded here)

The Betwa basin is ringed by four other basins (Sindh, Ken, Yamuna,
Narmada) and the MPRs list plants by state, not by river — so basin
attribution is this file's main trap. Every exclusion below was checked
against a named drainage statement; where the town's drainage could not
be established at all, the row is excluded as unresolved (Tarsadi
precedent) rather than guessed.

**Sagar 43 MLD operational — Ken basin (the file's main trap).** Sagar
city's river is the Bewas (Bevas), which joins the Sonar (Sunar), which
joins the Ken: "Bewas river … joins Sunar river in Damoh district"
(Sunar River, Wikipedia) and "a subtributary of the Sonar River that
meets the Ken River in the Ken basin" (Bewas watershed delineation
study). CPCB 2021 lists Sagar 43 MLD as work-in-progress and the Jul
2026 MPR lists it operational at 18 MLD utilised — but it is a Ken-basin
plant and must not be double-counted in the Betwa file. (The Betwa's
tributary list in some sources includes a stream called "Sagar"; that is
a different stream from the Bewas that drains Sagar city.) Also excluded
on the same Ken-basin ground: **Sagar Cantt 5 MLD proposed** (Annexure-III
#5), **Deori 3 MLD proposed** (Annexure-III, Sagar district, Sonar
drainage) and **Rehli 3.4 MLD under construction** (Annexure-II #80,
Rehli is on the Sunar). **Ajaigarh 2 MLD, Shahgarh 2 MLD and Ratangarh
1 MLD proposed** (Panna/Sagar districts) are Ken-basin towns, excluded.

**Bhopal 15 operational STPs (178.53 MLD) + 3 under construction (95 MLD)
— divide-straddling city, no per-plant routing published.** The action
plan itself says Bhopal's wastewater reaches the Betwa two ways — the
central/southern city drains to the Kaliasot, which joins the Betwa
before Bhojpur, and the north-eastern city drains via Patra nalla to the
Halali dam, whose overflow joins the Betwa downstream of Vidisha. But
Bhopal also drains west/south to the Kolar River, a Narmada tributary:
the Sankhedi (Kolar) 32 MLD and Makshi (Kolar) 20.5 MLD plants are
named for the Kolar. The MPR publishes no discharge routing per plant,
so no Bhopal plant can be attributed to the Betwa (or to the Narmada)
from the published record. The full excluded list, MP MPR Annexure-I
#1–15 (all Operational, "Compliant" flags — artefacts): Maholi
Damkheda 35 (util 17.5), Bawariya Kalan 13 (13), Mata Mandir 4.5 (2),
BHEL 4.5 (4.5), Maholi Damkheda (BHEL) 25 (25), BHEL 2.5 (1), Badwai
16.67 (16.5), Gondarmau 2.36 (2.3), Kotra 10 (8), Ekant Park 8 (8),
Shirin River (Kohefiza) 5 (3.9), Char Imli (Shahpura) 4.5 (4.5),
Neelbad (Shahpura) 6 (4), Sankhedi (Kolar) 32 (21), Behind Bansal
Hospital (Shahpura) 9.5 (5); plus under-construction Bhopal 5, 30 and 60
MLD (Annexure-II #15–17, AMRUT 2.0). This is the file's biggest open
scope item: with a routing source (MPPCB discharge points or a DEM
check), the Kaliasot/Halali-side plants belong here and the Kolar-side
plants belong in the Narmada file. **Bhanpura (NP) 2 MLD proposed**
(Annexure-III #154) is a different town (Mandsaur district, Chambal
basin), not Bhopal's Bhanpur — not in scope either way.

**Datia 12 MLD operational — Sindh basin.** Datia town is on the Sindh,
which joins the Yamuna directly (20 km upstream of Auraiya), not the
Betwa. MP MPR Annexure-I #61 (Datia Ward 14, 12 MLD, utilised 5.1).
The MP MPR's proposed Datia 5.5 MLD (Annexure-III #7) is excluded on
the same ground.

**Guna 7.6 + 14.65 MLD operational — Sindh basin.** Guna town sits west
of the Betwa/Sindh divide; the Sindh flows through Guna district and
Guna town's drainage runs to it. MP MPR Annexure-I #62–63 (Guna PHE
Guest House 7.6, utilised 3.8; Guna Saketpura 14.65, utilised 9.1).
Note: one test-prep source lists "Guna" among towns "located on the
bank of the Betwa River" — that is not supported by the district
drainage (Sindh forms Guna district's western drainage; the Betwa's
Guna-district tributary is the Orr, east of the town) and is not used.

**Sehore 12 MLD operational — Narmada basin.** Sehore town drains to
the Siwan River, a Narmada tributary. MP MPR Annexure-I #69.

**Chhatarpur 23.4 MLD proposed (2 plants) — basin attribution
unresolved.** Chhatarpur district is split between the Ken basin (70%)
and the Dhasan–Betwa basin (30%) (CGWB district profile); the city sits
~19 km east of the Dhasan on the central plateau divide, with the
Singhari stream passing its eastern side, and its drainage direction
could not be established from the sources consulted. Per the Tarsadi
precedent, no row is carried. MP MPR Annexure-III #4 (2 STPs, 23.4 MLD
total, Tender in Progress, AMRUT 2.0). If a DEM/drainage check places
the city in the Dhasan catchment, add one grouped row of 23.4 MLD.
On the same unresolved ground: **Garhi-Malhera 0.9 MLD, Bada Malhera
1.3 MLD, Bijawar 1.5 MLD and Ghuwara 0.7 MLD proposed** (Chhatarpur
district, Annexure-III) and **Rajnagar/Bangawan 0.8 MLD proposed**.

**Ashoknagar 12 MLD proposed (2 plants of 4 + 8 MLD) — basin
attribution unresolved.** Ashoknagar district lies between the Sindh
(western boundary) and the Betwa (eastern boundary); the town sits
between the two rivers and its drainage direction could not be
established. MP MPR Annexure-III #60. Also excluded on the same ground:
**Isagarh 1.5 MLD proposed** (Annexure-III #64), **Chanderi 3 + 1 MLD
proposed** (Annexure-II #182–183), **Mungaoli 4 MLD proposed**
(Annexure-II #152) and **Shadora 1 MLD proposed** (Annexure-III #26),
all Ashoknagar district.

**Sironj 5.5 MLD proposed — unresolved.** Sironj (Vidisha district)
could not be tied to a Betwa tributary from the sources consulted.
MP MPR Annexure-III #266.

**Shamshabad 0.8 MLD proposed — unresolved.** Shamshabad (Vidisha
district) could not be tied to a Betwa tributary from the sources
consulted. MP MPR Annexure-II #205.

**Obedullaganj 2.7 MLD proposed — unresolved.** Obedullaganj (Raisen
district) sits at the Betwa's origin reach (the river rises near
Jhiri/Obedullaganj), but the town's own drainage could not be
established; it is the most likely of the unresolved towns to belong
here and should be DEM-checked first. MP MPR Annexure-II #104.

**Rath 6.78 MLD proposed — unresolved.** Rath (Hamirpur district) could
not be tied to the Betwa or a named tributary from the sources
consulted. UP MPR Annexure-3B #187.

**Chirgaon 2 MLD, Baragaon 1 MLD, Ranipur 2 MLD proposed — unresolved.**
Jhansi-district SBM 2.0 towns (UP MPR Annexure-3B #199, #195, #197);
no tributary attribution found. Baruasagar and Mauranipur (same
district, same table) are included because their Betwa/Dhasan
attribution is documented; these three are not.

**Mahoba 10.01 MLD proposed — unresolved.** Mahoba town (Mahoba
district) could not be tied to the Dhasan or another Betwa tributary
from the sources consulted. UP MPR Annexure-3B #232.

**Jalaun-district SBM 2.0 towns — unresolved as a group.** Madhogarh
1.30, Nadigaon 0.80, Umri 1.00, Kotra 0.80, Rampura 1.30, Kadaura 1.60,
Ait 1.33, Jalaun 6.00 and Konch 6.00 MLD proposed (UP MPR Annexure-3B
#188–194 and the 2022 DPR list #46–48, which also gives Kalpi 6.00).
Jalaun district lies between the Betwa (south) and the Yamuna (north);
no town-level drainage was established. **Kalpi 6.00 MLD proposed is
excluded on positive grounds: Kalpi stands on the Yamuna itself, not
the Betwa.** Kadaura and Madhogarh are the most likely of this group to
be Betwa-side and should be checked first.

**Gotegaon 3.5 MLD and Bareli 3.5 MLD proposed — Narmada basin.**
Gotegaon (Narsinghpur district) and Bareli (Raisen district) lie south
of the Betwa headwaters divide in Narmada drainage. MP MPR Annexure-II
#118–119.

**Silwani 2 MLD and Udaipura 1.7 MLD proposed — Narmada basin.** Both
Raisen-district towns drain south to the Narmada system, not north to
the Betwa. MP MPR Annexure-III #54 and #27.

**Lalitpur town — no STP row anywhere.** The district headquarters has
no STP in the UP MPR's existing, under-construction, tender/DPR or SBM
2.0 tables (only Talbehat 1.5 MLD appears for Lalitpur district). This
is a gap in the record, not an exclusion: if Lalitpur town has an STP
or a proposal, it is not in the Sep 2024 MPR.

**Sagar's 0.02 MLD plant (CPCB 2021 #119).** A 20 KLD operational plant
listed for Sagar (M Corp.) in CPCB 2021 with no location or scheme
detail. Excluded with Sagar (Ken basin) and in any case unidentifiable
as a municipal STP.

## Geocoding

All coordinates are town centroids (`coord_accuracy` "town-centroid")
from Nominatim, stored in `geocode_betwa.json` (reproducible via
`geocode_betwa.py`). Two first-pass results were corrected: plain
"Hamirpur, Uttar Pradesh" returned a district centroid (25.75, 80.0)
and was replaced with the town centroid (25.9516, 80.1511) from the
"Hamirpur town" query; "Begumganj" returns no result, so the query uses
the "Begamganj" spelling (23.6127559, 78.3500548) while the row keeps
the MPR spelling "Begumganj". Jhansi's first result is a hospital in
the city centre (25.4585, 78.5788) — kept as the town centroid. Bina's
coordinate (24.1712328, 78.1851809) is Bina Junction, in the town.

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **0 of 24 plants are
plotted at their actual sites** (`coord_accuracy: "satellite-verified"`,
0 of 48.25 MLD operational). Every row stays at its town centroid with
the reason in its `notes` field. This is the first pass to verify
nothing — the basin's two working plants could not be found on the
imagery, and the other 22 rows are under construction or proposed, i.e.
nothing built to find.

- **Vidisha 22.25 MLD (STP-BET-001, operational):** no treatment
  footprint found in 2 z15 wide frames over the town plus a z17 close
  frame on the one NE candidate (a dark patch that proved to be a
  ploughed field at 23.5378, 77.8155). No place pin exists and no
  published site description beyond the MPR's "Haripur Peria Nalla".
  The row covers 3 physical plants (7.75 + 7.75 + 6.75 MLD), so even a
  found campus would need attribution across 3 sites.
- **Jhansi 26 MLD, Laxmi Tal (STP-BET-020, operational):** no SBR
  footprint found in 2 z15 wide frames, a z16 frame south of Laxmi Tal,
  and z17 close frames on Dadiyapura (25.4568, 78.5991) and the NE
  compound. The documented site is solid — UPPCB CTO Apr 2026 puts the
  plant at Mauja Dadiyapura, and CSE 2023 (Map 3) labels the I&D STP
  26 MLD at Narayan Bagh, east of Laxmi Tal — but no treatment compound
  is visible there in the imagery. The plant has been operational since
  Jan 2022 (CSE 2023), so it may post-date the imagery, or sit inside
  dense housing with no distinct footprint. Worth one re-check when
  newer imagery is available; do not guess a point.
- **Under construction (2):** Sanchi 2.1 (5% progress) — no
  construction footprint in the z15 wide frame; Khurai 10 (73%
  progress) — no construction footprint in 2 z15 wide frames (town +
  SW outskirts). The only Khurai place lead is a water treatment plant
  pin (24.0344, 78.3139), a different facility. Khurai at 73% with
  nothing visible is the second imagery-vintage suspect after Jhansi.
- **Proposed (20):** nothing built, no frames spent — Bina Etawa 8,
  Ganj Basoda 9.5, Kurwai 1.25, Tikamgarh 2 / 4.1 / 4.4, Orchha 1.5,
  Mandideep 8 / 1.4, Begumganj 3.5, Rahatgarh 3.75, Hamirpur 5.75,
  Mauranipur 6, Baruasagar 2.5, Talbehat 1.5. Of these, 5 are also
  structurally unverifiable at ≤1 MLD even if built (Baldeogarh 1,
  Mandideep 0.2 / 0.1 / 0.3, Gairatganj 0.9 — packaged units with no
  distinct footprint).

Flags from the pass (data decisions, not moves):

- **Jhansi has a second 26 MLD STP.** CSE 2023 reports a second
  interception-and-diversion 26 MLD STP under construction near the
  Pahuj river (Smart City, Rs 75 crore capital) — the likely source of
  the UP MPR's 2024-dated 26 MLD entry (Annexure-1 #142) and the
  "under trial" listing that conflict with the Laxmi Tal plant's 2021
  date. The file's row is the Laxmi Tal / Narayan Bagh plant
  (operational since Jan 2022); the Pahuj plant is not a row and should
  not be added until the MPR confirms it operational.
- **Vidisha's 3-plant split is unlocated.** If a future pass finds a
  Vidisha campus, the single 22.25 MLD row still cannot be split
  without a per-plant capacity-to-site source.

## Per-plant trace

| id | Plant | Town | Cap (MLD) | Util (MLD) | Status | Source table |
|---|---|---|---|---|---|---|
| STP-BET-001 | Vidisha STP 22.25 MLD | Vidisha | 22.25 | 11.2 | operational | MP MPR Annexure-I #68 |
| STP-BET-002 | Sanchi STP 2.1 MLD | Sanchi | 2.1 | — | under construction | MP MPR Annexure-II UC #48 |
| STP-BET-003 | Khurai STP 10 MLD | Khurai | 10 | — | under construction | MP MPR Annexure-II UC #50 |
| STP-BET-004 | Bina Etawa STP 8 MLD | Bina | 8 | — | proposed | MP MPR Annexure-III #107 |
| STP-BET-005 | Ganj Basoda STP 9.5 MLD | Ganj Basoda | 9.5 | — | proposed | MP MPR Annexure-III #23 |
| STP-BET-006 | Kurwai STP 1.25 MLD | Kurwai | 1.25 | — | proposed | MP MPR Annexure-II #103 |
| STP-BET-007 | Tikamgarh STP 2 MLD | Tikamgarh | 2 | — | proposed | MP MPR Annexure-III #109 |
| STP-BET-008 | Tikamgarh STP 4.1 MLD | Tikamgarh | 4.1 | — | proposed | MP MPR Annexure-III #109 |
| STP-BET-009 | Tikamgarh STP 4.4 MLD | Tikamgarh | 4.4 | — | proposed | MP MPR Annexure-III #109 |
| STP-BET-010 | Orchha STP 1.5 MLD | Orchha | 1.5 | — | proposed | MP MPR Annexure-III #131 |
| STP-BET-011 | Baldeogarh STP 1 MLD | Baldeogarh | 1 | — | proposed | MP MPR Annexure-III #134 |
| STP-BET-012 | Mandideep STP 8 MLD | Mandideep | 8 | — | proposed | MP MPR Annexure-III #52 |
| STP-BET-013 | Mandideep STP 1.4 MLD | Mandideep | 1.4 | — | proposed | MP MPR Annexure-III #52 |
| STP-BET-014 | Mandideep STP 0.2 MLD | Mandideep | 0.2 | — | proposed | MP MPR Annexure-III #52 |
| STP-BET-015 | Mandideep STP 0.1 MLD | Mandideep | 0.1 | — | proposed | MP MPR Annexure-III #52 |
| STP-BET-016 | Mandideep STP 0.3 MLD | Mandideep | 0.3 | — | proposed | MP MPR Annexure-III #52 |
| STP-BET-017 | Begumganj STP 3.5 MLD | Begumganj | 3.5 | — | proposed | MP MPR Annexure-II #208 |
| STP-BET-018 | Rahatgarh STP 3.75 MLD | Rahatgarh | 3.75 | — | proposed | MP MPR Annexure-II #195 |
| STP-BET-019 | Gairatganj STP 0.9 MLD | Gairatganj | 0.9 | — | proposed | MP MPR Annexure-II #288 |
| STP-BET-020 | Jhansi STP 26 MLD (Laxmi Tal) | Jhansi | 26 | 22 | operational | UP MPR Annexure-1 #48 |
| STP-BET-021 | Hamirpur STP 5.75 MLD | Hamirpur | 5.75 | — | proposed | UP MPR Annexure-3B #186 |
| STP-BET-022 | Mauranipur STP 6 MLD | Mauranipur | 6 | — | proposed | UP MPR Annexure-3B #198 |
| STP-BET-023 | Baruasagar STP 2.5 MLD | Baruasagar | 2.5 | — | proposed | UP MPR Annexure-3B #196 |
| STP-BET-024 | Talbehat STP 1.5 MLD | Talbehat | 1.5 | — | proposed | UP MPR Annexure-3B #232 |

## Biggest gaps

1. **No per-plant effluent lab data anywhere** — not in the MPRs, not in
   CPCB 2021, not in the action plan. Vidisha's "Compliant" and Jhansi's
   "Not-Achieving" flags are unverifiable from the published record.
2. **No funds or contractor disclosure** — see `stp_budgets_NOTES.md`.
3. **Bhopal's 178.53 MLD is unassignable** — the city straddles the
   Betwa/Narmada divide and no per-plant discharge routing is published.
   Resolving it needs MPPCB discharge points or a DEM check, and it is
   the single largest swing factor in the basin's treatment picture.
4. **Sagar (43 MLD) is Ken, not Betwa** — the file's main trap; the
   coordinator must not add it here.
5. **UP data is two years older than MP data** (Sep 2024 vs Jul 2026);
   Jhansi's status conflict (operational vs under trial, 2021 vs 2024)
   is unresolved inside the UP MPR itself.
6. **The proposed list is mostly paper** — 17 of the 20 proposed rows
   are SBM 2.0 plants at "DPR under preparation / Prepared / Approved"
   stage with no construction progress published.
7. **Vidisha's old 7.2 MLD plant vanished** from the Jul 2026 MPR without
   explanation, and no 2024 NGT Vidisha order could be located to check
   the brief's "shut / non-functional" claims against.
8. **Lalitpur town (district HQ) has no STP row anywhere** in the UP
   MPR; Chhatarpur (23.4 MLD) and Ashoknagar (12 MLD) sit in unresolved
   basin attribution and need DEM checks before they can be added.
