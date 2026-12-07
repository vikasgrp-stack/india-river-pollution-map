# Mahanadi STPs — notes

Built 2026-11-28 (STPs worker, Mahanadi dataset). Scope: sewage treatment
plants + plant budgets only. `stps.csv` (40 rows) + `stp_budgets.csv`
(40 rows, 1:1 join on `stp_id`), build script
`build_stps_mahanadi.py`, geocoding `geocode_mahanadi.json`.
Raw sources in `raw/` with a `stps_` prefix.

## Headline numbers (recomputed by the build script, not typed here)

- **40 rows, 40 physical plants, 893.20 MLD total capacity** — every row is
  one named plant; there are no grouped rows in this file.
  - Operational: 27 rows / 525.30 MLD
  - Not in operation: 1 row / 33.00 MLD (Cuttack Mattagajpur 33 MLD, shut down)
  - Under trial run: 1 row / 6.00 MLD (Bilaspur Mangla D)
  - Under construction: 3 rows / 170.00 MLD (Nava Raipur Zone 1, Bilaspur Mangla B, Bhilai 150)
  - Proposed: 8 rows / 158.90 MLD
- By state: **Odisha 4 rows / 125.00 MLD; Chhattisgarh 36 rows / 768.20 MLD.**
- By town (largest): Bhilai 2 rows / 180 MLD (30 operational + 150 under construction);
  Raipur 4 rows / 206 MLD; Bilaspur 6 rows / 94 MLD; Durg 2 rows / 77 MLD;
  Cuttack 3 rows / 85 MLD; Rajnandgaon 3 rows / 47.2 MLD; Nava Raipur 5 rows /
  48.2 MLD; Sambalpur 1 row / 40 MLD; Korba 1 row / 33 MLD; Raigarh 3 rows /
  37 MLD.
- Utilised: **355.71 MLD across the 28 rows that have a published figure**
  (27 operational + the shut-down plant at 0) — **67.7% of the 525.30 MLD
  operational capacity.** Every utilised figure is a *published MLD value*
  from the Jul 2026 MPRs — none is derived from a percentage (unlike the
  Subarnarekha file, where all three were derived).
- **NGT: 0 meet / 0 fail / 40 not assessed. MoEFCC: 0 meet / 0 fail / 40 not
  assessed.** No per-plant effluent lab value is published for any Mahanadi
  STP in any source read, so nothing is graded — see "How compliance was
  (not) graded" below.
- Budgets: **3 of 40 disclosed** (Sambalpur Rs 394.32 crore, Bhilai Rs 189.57
  crore, Korba Rs 104.40 crore — all whole-scheme totals, see
  `stp_budgets_NOTES.md`). No funds-released, funds-utilised or contractor
  figure is published for any plant.

## The finding: the basin's treatment is real but thin, and a sixth of it is still paper

Unlike the Subarnarekha file, the Mahanadi basin does have working plants:
27 of 40 rows are operational and they treat 355.71 MLD. But the shape is
lopsided. **158.90 MLD of the 893.20 MLD (17.8%) is proposed**, and it is
concentrated in exactly the cities that have no working plant at all: Durg
(77 MLD) and Rajnandgaon (41 MLD) together account for 118 MLD of the
proposed total, while Bhilai's only working plant is the steel plant's 30 MLD
township STP (its 150 MLD municipal plant is under construction — see the Dec 2026 correction below). The four Raipur plants (206 MLD, SBR)
are the basin's biggest working asset, and they sit on the Kharun, a
tributary — as do Nava Raipur's five plants (38.2 MLD). On the main stem
itself the working plants are small: Nawapara 7.6, Rajim 2.8, Dhamtari 19.6,
Sambalpur 40, Cuttack 52 (of 85). Cuttack's oldest plant — the 33 MLD
waste-stabilisation pond commissioned in 2006 — is shut down while the JICA
drainage work goes on, so Cuttack's working capacity is 52 MLD against
88.57 MLD of sewage generated. The two towns at the river's mouth end have
nothing: Paradeep's port-trust STPs have been "being built" since 2018 with
no confirmation they were ever finished, and Subarnapur (Sonepur) has never
had an STP proposal at all.

## Sources (raw files in `raw/`, all with a `stps_` prefix)

| Source | File | Used for |
|---|---|---|
| Odisha MPR, Jul 2026 (NMCG, OA 673/2018) | `stps_odisha_mpr_jul2026.pdf` + `.txt` | PRIMARY for the 4 Odisha rows: per-plant table (Cuttack 36/33/16, Sambalpur 40, with utilised MLD), UC/partly-commissioned table (commissioning dates, house-sewer connections to Jun 2027), state totals (12 STPs / 373.50 MLD, utilisation 188.2 MLD) |
| Odisha MPR, Feb 2026 (NMCG) | `stps_odisha_mpr_feb2026.pdf` + `.txt` | Vintage check: per-plant table identical to Jul 2026 (same capacities, same utilisation, same shutdown wording) |
| Odisha MPR, Jan 2026 (NMCG) | `stps_odisha_mpr_jan2026.pdf` | Downloaded; not separately extracted — Feb 2026 already confirms stability |
| Chhattisgarh MPR, Jul 2026 (NMCG, OA 673/2018) | `stps_chhattisgarh_mpr_jul2026.pdf` + `.txt` | PRIMARY for all 36 Chhattisgarh rows: operational table (25 plants / 458.3 MLD / 306.25 MLD utilised), UC table (12 entries / 359 MLD), proposed/state-budget table (4 plants / 10.7 MLD), polluted-stretch table (town assignments, work-order dates, progress %) |
| Chhattisgarh MPR, Jun 2025 (NMCG) | `stps_chhattisgarh_mpr_jun2025.pdf` + `.txt` | Vintage check + cleanest read of the narrative: operational table (22 plants / 446 MLD / 304.83 MLD), SBR technology for the four Raipur plants, AMRUT 63.2 MLD / state-budget 58.2 MLD groupings |
| Chhattisgarh MPR, Dec 2024 (NMCG) | `stps_chhattisgarh_mpr_dec2024.pdf` + `.txt` | Vintage check only: 20 operational STPs / 435.5 MLD / 315.7 MLD utilised |
| CPCB National Inventory of Sewage Treatment Plants, Mar 2021 | `stps_cpcb_inventory_2021.pdf` + `.txt` (copy of the file already on disk in the Subarnarekha raw folder — the CPCB site returned an empty reply to direct download) | Baseline + alternates: Chhattisgarh annexure (3 rows: Bilaspur Chilhati 17 ASP, Domuhani 54 ASP, Kawardha 2.1 ASP; state 73 MLD / 3 STPs); Odisha annexure (14 rows: Bhubaneswar 5, Cuttack 3, Puri 2, Sambalpur 40 UC, Rourkela 2, Talcher 2; state 378 MLD / 14 STPs) |
| NIUA (2018), Urban Wastewater Management in Odisha | `stps_niua_odisha_2018.pdf` + `.txt` | 2018 baseline: Cuttack 33 MLD plant "defunct for a long time", JICA Phase II ~Rs 2,291 crore (Cuttack + Bhubaneswar), Sambalpur 42 MLD DPR + ASP technology + Rs 324.32 crore initial budget + Rs 70 crore AMRUT, Paradeep PPT STPs (2 + 2.5 MLD building, due Aug 2018; one more 2 MLD planned), Subarnapur no STP proposal |

## How compliance was (not) graded — read this before using the flags

**No row is graded on either standard.** No per-plant effluent lab value is
published for any Mahanadi STP in any source read:

- The Odisha Jul 2026 MPR claims "No. of Complying STPs: 12, non-complying:
  Nil" and its detail table says "Running Smoothly" for every plant. That is
  a single self-reported state-return claim with no BOD/COD/TSS value behind
  it. Per the task rule it is recorded here as an **artefact, not a grade** —
  and it sits next to the MPR's own admission that the 33 MLD Mattagajpur
  plant is shut down with zero utilisation, which is not reconcilable with a
  12/12 compliance claim for the state.
- The Chhattisgarh Jul 2026 MPR marks every one of its 25 operational plants
  "Complied" and claims "No. of Complying STPs: 25, Non-Complying: 0" — again
  a single self-reported flag per plant with no lab value behind it. Artefact,
  not a grade. (The same 25/0 claim appears in the Jun 2025 MPR for its 22
  plants.)
- CPCB 2021 marks every Odisha row "Partially Comply" — the same flag
  repeated down the whole annexure, including plants that were still under
  construction — and leaves every Chhattisgarh row blank ("Chhattisgarh ...
  has not provided the status of compliance", CPCB 2021 ch. 5). Neither is a
  per-plant lab value. Artefacts, not grades.

`inspection_date` is blank on every row: no per-plant inspection date is
published for any Mahanadi STP.

## Utilisation — all published, none derived

The Jul 2026 MPRs publish utilisation as **MLD per plant**, so every
`utilised_mld` in this file is transcribed, not calculated:

- Odisha (Jul 2026 detail table): CDA-Bidanasi 28.42, Mattagajpur 33 MLD 0
  (shut down), Mattagajpur 16 MLD 14.64, Sambalpur 22. State total 188.2 MLD
  across the 12 plants; the four in-basin plants sum to 65.06 MLD.
- Chhattisgarh (Jul 2026 operational table): all 25 plants carry a utilised
  figure; the 24 in-basin plants sum to 290.65 MLD (state total 306.25 MLD
  minus Jagdalpur Balikota 15.6). The 12 proposed / under-construction rows
  have no utilisation published → blank.

One internal conflict is kept, not resolved: the Odisha MPR's
partly-commissioned table says the Sambalpur plant is "treating around
25 MLD wastewater from Dhobijore nallah", while its own detail table gives
utilised capacity as 22 MLD. The 22 MLD is used (it is the table headed
"Capacity Being Utilized"); the 25 MLD is recorded in the row's source string.

## Judgement calls

1. **Cuttack Mattagajpur 33 MLD is "not in operation", not "operational".**
   The Jul 2026 MPR (and Feb 2026, same wording) says it is "under shut down
   as drainage work is going on [on the] JICA project" with utilised 0. CPCB
   2021 still lists it operational (2006, utilised 33) — superseded. NIUA
   2018 already called the 33 MLD facility "defunct for a long time". The
   MPR's own summary line "No. of Operational STPs: 12" counts it as
   operational — an internal contradiction in the source, flagged here and in
   the row source string. `utilised_mld` is 0 (a published figure, not blank).
2. **Sambalpur is 40 MLD, not the DPR's 42 MLD.** NIUA 2018 describes the
   OWSSB DPR plant as 42 MLD (to be augmented to 52 MLD by 2045); CPCB 2021
   lists Dhanupalli 40 MLD under construction; the Jul 2026 MPR lists 40 MLD
   commissioned Dec 2022. The as-built 40 MLD is used. Technology ASP is
   taken from NIUA's DPR description ("The technology adopted for the
   Sewerage Treatment Plant is Activated Sludge Process (ASP)") — the only
   published technology for this plant.
3. **Chhattisgarh "proposed" vs "under construction" follows the MPR's own
   section III summary, not its UC table.** Section III says 3 UC STPs
   (26 MLD) and 13 proposed STPs (343.7 MLD). The UC table that follows lists
   12 entries totalling 359 MLD: the 3 genuinely under-construction plants
   (Nava Raipur Zone 1 10, Mangla B 10, Mangla D 6 = 26 MLD) plus 9 AMRUT 2.0
   schemes (Durg 47 + 30, Bhilai 150, Korba 33, Ambikapur 2 + 14 + 16,
   Rajnandgaon 15 + 26 = 333 MLD). 333 + 10.7 (state-budget four) = 343.7 =
   the 13 proposed. So Durg, Bhilai, Korba and Rajnandgaon rows are
   "proposed" even though work orders are issued and civil work has started —
   Korba is 50% complete and Rajnandgaon Zone 2 is 27% complete. That is the
   MPR's classification, and the progress figures are carried in each row's
   source string so the tension is visible. A later MPR that moves them into
   the UC count should flip the status. Exception, Dec 2026: Bhilai 150 was flipped to 'under construction' on press evidence that construction has begun near Kachandur village (30 Nov 2025) — the MPR's own UC table already listed it with a work order and 7% progress. Durg, Korba and Rajnandgaon stay 'proposed' under this rule until a later MPR or equivalent evidence moves them.
4. **Mangla D (Bilaspur) 6 MLD is "under trial run".** The UC table says
   "100% Under Trail Run" (sic) with ECT 31/12/2025 — the same asterisk
   convention the Subarnarekha file used for Ranchi Zone-1 (trial run, not
   operational, not under construction).
5. **Bade Atarmoda is a Raigarh plant.** The Jul 2026 operational table
   lists it without a town; the Jun 2025 operational table gives it explicitly
   as "(Raigarh)", and the Jul 2026 polluted-stretch table lists it under
   Raigarh ULB on the River Kelo. Town = Raigarh.
6. **Kirodimalnagar is a Raigarh plant.** Kirodimal Nagar is a locality of
   Raigarh city (on the Kelo). The MPR lists it without a town; town =
   Raigarh, flagged in the source string.
7. **Bhilai Steel Plant 30 MLD is included.** It is a steel-plant township
   STP, not a municipal-corporation plant — but it is listed in the state's
   own operational STP table (26 MLD utilised, the highest utilisation rate
   in the file at 87%), and the Damodar file's precedent includes the Bokaro
   Steel 31.5 MLD lagoon STP on the same basis. Its industrial-township
   character is flagged in the source string; it is not presented as a
   municipal plant.
8. **Koni (6 MLD), Pachrighat (1 MLD) and Champa (5.3 MLD) are new listings.**
   None appears in the Jun 2025 MPR (22 plants / 446 MLD) or in CPCB 2021.
   The Jul 2026 total (25 plants / 458.3 MLD) is exactly 446 + 6 + 1 + 5.3,
   so they are additions to the state's count, not reclassifications. No
   commissioning date is published for any of the three.
9. **Raipur SBR technology rests on the Jun 2025 MPR narrative.** The Jul
   2026 MPR's narrative section is too badly OCR-garbled to cite for the SBR
   sentence, but the Jun 2025 MPR states it cleanly ("04 STPs of combined
   capacity 206 MLD based on SBR technology at Chandandih-75 MLD, Kara-35
   MLD, Nimora-90 MLD and Bhatagaon-6.0 MLD"), and the Dec 2024 MPR carries
   the same sentence. All four Raipur rows cite the Jun 2025 narrative for
   technology and the Jul 2026 MPR for capacity, status and utilisation.
10. **Basin calls for the Chhattisgarh towns.** Kanker: on the Dudh River,
    which rises ~15 km from Kanker and joins the Mahanadi (Chhattisgarh
    Tourism; Testbook rivers list) — in. Sakti: on the Borai, "in the drainage
    system of Mand river" (Wikipedia, Sakti) — in. Chandrapur: at the
    Mand–Mahanadi confluence in Janjgir-Champa district (Wikipedia, Mand
    River) — in. Shivrinarayan: at the Mahanadi–Shivnath–Jonk confluence — in.
    Simga: on the Shivnath (MPR stretch table lists it under River Seonath) —
    in. Champa: on the Hasdeo (MPR stretch table) — in. Rajnandgaon/Durg/
    Bhilai: on the Shivnath — in. Raigarh: on the Kelo, a Mahanadi tributary —
    in. Bilaspur: on the Arpa — in. Raipur/Nava Raipur: on the Kharun — in.
    Kawardha: on the Sakri, a Shivnath tributary — in (the MPR lists Kawardha
    among the state's STP towns; the Sakri joins the Shivnath).
11. **Cross-checks that hold the Chhattisgarh table together.** Jun 2025
    narrative: "04 STPs of 63.2 MLD under AMRUT in Raigarh, Rajnandgaon &
    Jagdalpur" = Banjipali 25 + Bade Atarmoda 7 + Mohad 6.2 + Balikota 25
    (Kirodimalnagar 5 is not AMRUT). "07 STPs of 58.2 MLD from the state
    budget in Nawapara, Rajim, Dhamtari & Nava Raipur" = 7.6 + 2.8 + 19.6 +
    10 + 7 + 10 + 1.2. Both sums reconcile exactly, which corroborates the
    plant list and the town assignments.
12. **Coordinates.** Town centroids from Nominatim, with the first hit
    replaced where it was a district/region centroid rather than the town:
    Sambalpur (21.4765, 84.0077 — the first hit was 21.557, 84.153, ~15 km
    off), Rajnandgaon (21.0965, 81.0292), Korba (22.3547, 82.7111), Durg
    (21.1896, 81.2851), Sakti (22.0263, 82.9598), Bilaspur (22.0786,
    82.1476). Dhamtari (20.7065, 81.5493), Shivrinarayan (21.7216, 82.5935),
    Chandrapur (21.7099, 83.2335 — the Dabhara-tehsil Chandrapur on the
    Mahanadi, not the Balrampur village or Maharashtra's Chandrapur) and
    Nawapara (20.9729, 81.8647, as Gobra Nawapara) came from the second
    geocoder after Nominatim returned no usable town hit. All are
    town-centroid (`coord_accuracy` = "town-centroid").

### Satellite-verification pass, 5 December 2026

Satellite-verification pass, 5 December 2026 (see
`../SATELLITE_PASS_PROTOCOL.md` for the method): **6 of 40 plants
are now plotted at their actual sites**
(`coord_accuracy: "satellite-verified"`, 139.0 of 525.3 MLD
operational, 26.5% of operational capacity; 172.0 MLD including the
shut-down Mattagajpur WSP). All 6 are MEDIUM confidence: each campus
is positively identified on satellite imagery, by a Google Maps
place pin landing on a treatment footprint and/or a named project
document.

- **Cuttack CDA-Bidanasi campus (20.4836, 85.8099)** — STP-MAH-001 (36 MLD ASP). Two large dark-green circular clarifiers with rotating bridges + rectangular basins and sludge drying beds west of the road, in CDA Sector 1; WABAG: 36 MLD ASP + anaerobic sludge digestion, dedicated Dec 2018.
- **Cuttack Mattagajpur campus (20.4432, 85.9366 / 20.4406, 85.9383)** — STP-MAH-002 (33 MLD WSP, not in operation) and STP-MAH-003 (16 MLD ASP). The 33 MLD is a large rectangular waste-stabilisation pond field (Google Maps "MLD Sewage Treatment Plant" pin lands on it); the 16 MLD is a modern compound ~300 m SE with rectangular basins + round clarifiers (WABAG "STP 2 Plant" pin). The 33 MLD plant is SHUT DOWN per Odisha MPR Jul 2026 — footprint verified, status unchanged.
- **Sambalpur campus, Bhatra/Dhanupali (21.4319, 83.9892)** — STP-MAH-004 (40 MLD ASP). Walled compound by the Mahanadi: rectangular basins, round clarifier, green water; place pin "Sewage Treatment Plant" lands on it; WATCO tender puts the 40 MLD STP Campus at Bhatra, Dhanupali.
- **Chilhati campus (22.0711, 82.2173)** — STP-MAH-005 (17 MLD ASP). Compact walled compound on the north bank of the Arpa at Chilhati village: dark round clarifier (~30 m) + rectangular basins; "Sewerage Treatment Plant Chilhati" place pin lands on the compound. Footprint is small for 17 MLD but pin, place and structures agree.
- **Bhilai Steel Plant campus, Sector-5 (21.1796, 81.3582)** — STP-MAH-025 (30 MLD). Treatment compound in the Sector-5 greenbelt: two large dark circular clarifiers + rectangular basins and sludge beds; "30 MLD Sewage Treatment Plant BSP" place pin lands on the clarifiers; SAIL compliance report confirms a 30 MLD sewage recycling plant treating township sewage.

Not verified (34 plants — coords left as town centroids, reason in each row's `notes`):
- **Raipur (206 MLD, 4 plants):** Bhatagaon 6, Kara 35, Nimora 90, Chandandih 75 — no footprint found in an extensive search (12+ wide/close frames over the city, the Kharun corridor and the named villages). Kara: CECB consent gives Plot No. 233, Village Kara — village frame shows fields + steel-industry buildings, no SBR basins. Nimora: two villages of that name (Abhanpur and Dharsiwa) plus a "Nimora Road, Rawabhata" geocode — none shows an STP. Chandandih: village frame shows only polyhouse/shade-net agriculture. Bhatagaon: 6 MLD biotower cannot be distinguished from the adjacent Bhatagaon water filter plant complex — identity ambiguous, not verified per protocol.
- **Bilaspur:** Domuhani 54 (no footprint in city + east Arpa + south frames; one riverbank candidate was ponds/scrub), Koni 6 (not distinguishable at z15), Pachrighat 1 (≤1 MLD, structurally unverifiable, no frames spent); Mangla B 10 (under construction, 90%) and Mangla D 6 (trial run, 100%) — no footprint found; Mangla locality not separately identifiable.
- **Raigarh:** Banjipali 25 and Bade Atarmoda 7 (no footprint in city + south frames; NGT Joint Committee Oct 2024 confirms both operational since May/Jun 2022 — sites unlocated); Kirodimalnagar 5 (no footprint in town frame — see flag).
- **Rajnandgaon:** Mohad 6.2 (no footprint in town + SE/Mohar frames; "Mohad" site name ambiguous — see flag).
- **Nawapara 7.6 / Rajim 2.8 / Dhamtari 19.6:** no footprint found (Dhamtari: CECB consent site is Village Mujgahan, Khasra 1348/1372; wide frame + z17 close on the one candidate compound showed shade-net/solar agriculture, not an STP).
- **Nava Raipur:** Zone 2 10, Zone 3 7, Zone 4 10, Sector 19 1.2 — no footprint identified in two wide frames over the central/southern sectors; Zone 1 10 (under construction, 98%, High Court stay) — no construction footprint found.
- **Kanker 7.7 / Simga 2.8 / Champa 5.3:** no footprint found in town-wide frames (Kanker and Champa also carry a status discrepancy — see flags).
- **Kawardha:** Mini Mata Chowk 2.1 — no footprint in town-wide frame (candidate complex crop-zoomed: sheds/fields).
- **Proposed (8):** Durg Zone 1 47, Durg Zone 2 30, Korba Pragati Nagar 33, Rajnandgaon Zone 1 15, Rajnandgaon Zone 2 26, Sakti 4, Shivrinarayan 2.2, Chandrapur 1.7 — nothing built to verify; no frames spent. Note several already have construction underway per CG MPR Jul 2026 (Korba 50%, Rajnandgaon Zone 2 27%, Durg zones 5%) — re-check in a later pass.
- **Under construction (3):** Nava Raipur Zone 1 10, Bilaspur Mangla B 10, Bhilai 150 — Bhilai moved here Dec 2026 (was proposed; CG MPR Jul 2026 UC table #6, work order 10/07/2025, 7% progress, construction begun near Kachandur village per press, 30 Nov 2025).

Flags (data decisions for the user, not fixed in this pass):
- **Nawapara town-centroid is wrong:** the row's centroid (20.9729, 81.8647) points at Rajim, ~25 km south of Gobra Nawapara (~21.20, 81.86). Left as-is per protocol §6; re-geocode in a data fix.
- **Raigarh town-centroid is wrong:** the three Raigarh rows share centroid (22.2362, 83.3530), ~38 km north of Raigarh city (21.897, 83.394). Left as-is per protocol §6.
- **Kirodimalnagar is a separate town, not a Raigarh locality:** the file's source note calls it "a locality of Raigarh city", but Kirodimal Nagar is a separate nagar panchayat ~15 km west of Raigarh city. Town assignment worth a data check.
- **Rajnandgaon "Mohad" site name is ambiguous:** two Mohad villages exist in the district (Ambagarh tehsil 20.7530, 80.8002; Dongargaon tehsil 20.9582, 80.8163), both 30–60 km from the city and implausible for a city STP. A nearby village Mohar (21.06, 81.07), ~5 km SE of town on the Shivnath, shows no STP footprint either; the MPR stretch table also names "Mohara near Sindai" as the site of the proposed Rajnandgaon Zone 2 plant. The 6.2 MLD plant's site is unlocated.
- **Kanker 7.7 MLD status discrepancy:** older CG MPRs list it as under construction (13–35% through 2022–2024); the Jul 2026 MPR lists it operational (utilised 3.18). File follows Jul 2026.
- **Champa 5.3 MLD status discrepancy:** CG MPR Jul 2024 stretch table lists it as under construction; the Jul 2026 MPR lists it operational (utilised 0.75). File follows Jul 2026.
- **Raipur's four SBR plants (206 MLD) are documented but unlocated on imagery:** all four are confirmed operational and complying in CG MPR Jul 2026 (utilised 5.77 + 33.85 + 68.57 + 56.78 MLD) and the NGT Joint Committee report places them "near River Kharun", but no treatment footprint was found in 12+ frames. Either the imagery vintage predates them or they sit outside the searched corridors — worth a targeted re-search along the Kharun's full course.
- **Chilhati scale note:** the verified Chilhati compound is small for a 17 MLD ASP plant (round clarifier ~30 m); the pin, the village name and the structures agree, but a ground check would settle it.

## Vintage conflicts and superseded figures

| Plant | Used | Alternate (superseded) |
|---|---|---|
| Cuttack CDA 36 | 36 MLD ASP, operational, utilised 28.42, commissioned 27.11.2019 (MPR Jul 2026) | 36 MLD ASP, Under Construction, utilised 10 (CPCB 2021) |
| Cuttack Mattagajpur 33 | 33 MLD WSP, not in operation, utilised 0 (MPR Jul 2026 + Feb 2026) | 33 MLD WSP, Operational 2006, utilised 33, to Kathajodi (CPCB 2021); "defunct for a long time" (NIUA 2018) |
| Cuttack Mattagajpur 16 | 16 MLD ASP, operational, utilised 14.64, commissioned 01.03.2022 (MPR Jul 2026) | 16 MLD ASP, Under Construction (CPCB 2021) |
| Sambalpur 40 | 40 MLD ASP, operational, utilised 22, commissioned Dec 2022 (MPR Jul 2026) | 42 MLD DPR capacity, to be augmented to 52 MLD by 2045 (NIUA 2018); 40 MLD Under Construction (CPCB 2021); "around 25 MLD" treated (MPR UC table) |
| Bilaspur Chilhati 17 | 17 MLD ASP, operational, utilised 14.68 (MPR Jul 2026) | Utilised 2.5 (CPCB 2021); utilised 14.32 (MPR Jun 2025) |
| Bilaspur Domuhani 54 | 54 MLD ASP, operational, utilised 24.66 (MPR Jul 2026) | Utilised 1.5 (CPCB 2021); utilised 23.41 (MPR Jun 2025) |
| Kawardha 2.1 | 2.1 MLD ASP, operational, utilised 1.8 (MPR Jul 2026) | Utilised 1.65 (CPCB 2021) |
| Raipur Kara 35 | 35 MLD SBR, operational, utilised 33.85 (MPR Jul 2026) | Utilised 35.0 (MPR Jun 2025) |
| Raipur Nimora 90 | 90 MLD SBR, operational, utilised 68.57 (MPR Jul 2026) | Utilised 83.0 (MPR Jun 2025) |
| Raipur Chandandih 75 | 75 MLD SBR, operational, utilised 56.78 (MPR Jul 2026) | Utilised 50 (MPR Jun 2025) |
| Raigarh Banjipali 25 | 25 MLD, operational, utilised 19.47 (MPR Jul 2026) | Utilised 22.5 (MPR Jun 2025) |
| Rajnandgaon Mohad 6.2 | 6.2 MLD, operational, utilised 4.71 (MPR Jul 2026) | Utilised 3.0 (MPR Jun 2025) |
| Kanker 7.7 | 7.7 MLD, operational, utilised 3.18 (MPR Jul 2026) | Utilised 1.0 (MPR Jun 2025) |
| State totals, Chhattisgarh | 25 operational / 458.3 MLD / 306.25 MLD utilised (MPR Jul 2026) | 22 / 446 / 304.83 (Jun 2025); 20 / 435.5 / 315.7 (Dec 2024); 3 STPs / 73 MLD installed, utilised 6 MLD (CPCB 2021) |
| State totals, Odisha | 12 STPs / 373.50 MLD / 188.2 MLD utilised (MPR Jul 2026) | 14 STPs / 378 MLD, operational 55 MLD (CPCB 2021) |

## Per-plant trace

| id | Plant | Capacity | Status | Basis |
|---|---|---|---|---|
| STP-MAH-001 | Cuttack CDA-Bidanasi | 36 | operational | Odisha MPR Jul 2026 detail #1 (28.42) |
| STP-MAH-002 | Cuttack Mattagajpur | 33 | not in operation | Odisha MPR Jul 2026 detail #2 (0, shut down) |
| STP-MAH-003 | Cuttack Mattagajpur | 16 | operational | Odisha MPR Jul 2026 detail #3 (14.64) |
| STP-MAH-004 | Sambalpur | 40 | operational | Odisha MPR Jul 2026 detail #12 (22) |
| STP-MAH-005 | Bilaspur Chilhati | 17 | operational | CG MPR Jul 2026 op #1 (14.68) |
| STP-MAH-006 | Bilaspur Domuhani | 54 | operational | CG MPR Jul 2026 op #2 (24.66) |
| STP-MAH-007 | Bilaspur Koni | 6 | operational | CG MPR Jul 2026 op #3 (3.52) |
| STP-MAH-008 | Bilaspur Pachrighat | 1 | operational | CG MPR Jul 2026 op #4 (1.0) |
| STP-MAH-009 | Kawardha Mini Mata Chowk | 2.1 | operational | CG MPR Jul 2026 op #5 (1.8) |
| STP-MAH-010 | Raipur Bhatagaon | 6 | operational | CG MPR Jul 2026 op #6 (5.77) |
| STP-MAH-011 | Raipur Kara | 35 | operational | CG MPR Jul 2026 op #7 (33.85) |
| STP-MAH-012 | Raipur Nimora | 90 | operational | CG MPR Jul 2026 op #8 (68.57) |
| STP-MAH-013 | Raipur Chandandih | 75 | operational | CG MPR Jul 2026 op #9 (56.78) |
| STP-MAH-014 | Raigarh Banjipali | 25 | operational | CG MPR Jul 2026 op #10 (19.47) |
| STP-MAH-015 | Raigarh Bade Atarmoda | 7 | operational | CG MPR Jul 2026 op #11 (5.10) |
| STP-MAH-016 | Raigarh Kirodimalnagar | 5 | operational | CG MPR Jul 2026 op #22 (1.0) |
| STP-MAH-017 | Rajnandgaon Mohad | 6.2 | operational | CG MPR Jul 2026 op #13 (4.71) |
| STP-MAH-018 | Nawapara | 7.6 | operational | CG MPR Jul 2026 op #14 (2.8) |
| STP-MAH-019 | Rajim | 2.8 | operational | CG MPR Jul 2026 op #15 (1.2) |
| STP-MAH-020 | Dhamtari | 19.6 | operational | CG MPR Jul 2026 op #16 (6.8) |
| STP-MAH-021 | Nava Raipur Zone 2 | 10 | operational | CG MPR Jul 2026 op #17 (2.1) |
| STP-MAH-022 | Nava Raipur Zone 3 | 7 | operational | CG MPR Jul 2026 op #18 (0.7) |
| STP-MAH-023 | Nava Raipur Zone 4 | 10 | operational | CG MPR Jul 2026 op #19 (4.0) |
| STP-MAH-024 | Nava Raipur Zone Sector 19 | 1.2 | operational | CG MPR Jul 2026 op #20 (1.2) |
| STP-MAH-025 | Bhilai Steel Plant | 30 | operational | CG MPR Jul 2026 op #21 (26) |
| STP-MAH-026 | Kanker | 7.7 | operational | CG MPR Jul 2026 op #23 (3.18) |
| STP-MAH-027 | Simga | 2.8 | operational | CG MPR Jul 2026 op #24 (1.01) |
| STP-MAH-028 | Champa | 5.3 | operational | CG MPR Jul 2026 op #25 (0.75) |
| STP-MAH-029 | Nava Raipur Zone 1 | 10 | under construction | CG MPR Jul 2026 UC #1 (98%, stay order, ECT 31/12/2026) |
| STP-MAH-030 | Bilaspur Mangla B | 10 | under construction | CG MPR Jul 2026 UC #2 (90%, ECT 30/11/2026) |
| STP-MAH-031 | Bilaspur Mangla D | 6 | under trial run | CG MPR Jul 2026 UC #3 (100%, under trial run, ECT 31/12/2025) |
| STP-MAH-032 | Durg Zone 1 | 47 | proposed | CG MPR Jul 2026 UC #4 (WO 04/12/2025, 5%, ETC 27 mo) |
| STP-MAH-033 | Durg Zone 2 | 30 | proposed | CG MPR Jul 2026 UC #5 (WO 04/12/2025, 5%, ETC 27 mo) |
| STP-MAH-034 | Bhilai | 150 | under construction | CG MPR Jul 2026 UC #6 (WO 10/07/2025, 7%, ETC 27 mo) — status corrected Dec 2026 from proposed; construction begun near Kachandur village (press, 30 Nov 2025) |
| STP-MAH-035 | Korba Pragati Nagar | 33 | proposed | CG MPR Jul 2026 UC #7 (WO 05/08/2025, 50%, ETC 27 mo) |
| STP-MAH-036 | Rajnandgaon Zone 1 | 15 | proposed | CG MPR Jul 2026 UC #11 (WO 11/07/2025, ETC 27 mo) |
| STP-MAH-037 | Rajnandgaon Zone 2 | 26 | proposed | CG MPR Jul 2026 UC #12 (WO 11/07/2025, 27%, ETC 27 mo) |
| STP-MAH-038 | Sakti | 4 | proposed | CG MPR Jul 2026 proposed #1 (tendering, state budget) |
| STP-MAH-039 | Shivrinarayan | 2.2 | proposed | CG MPR Jul 2026 proposed #3 (tendering, state budget) |
| STP-MAH-040 | Chandrapur | 1.7 | proposed | CG MPR Jul 2026 proposed #4 (tendering, state budget) |

## Excluded — read before asking where they are

- **Bhubaneswar (5 plants, 183.5 MLD) — not Mahanadi basin.** Drains via
  the Gangua nallah to the Daya River and Chilika Lake. In the Odisha MPR
  Jul 2026 detail table (#6–#10: Meherpalli 56, Basuaghai 28, Kochilaput
  43.5, Paikarapur 8, Rokat 48) and in CPCB 2021 (5 plants, 183.5 MLD) — out
  on river grounds.
- **Puri (2 plants, 25 MLD) — not Mahanadi basin.** Mangalaghat 15 MLD and
  Bankimuhan 10 MLD (CPCB 2021 said Bankimuhan 5 MLD — capacity changed by
  2026) discharge to the Mangala River / the sea. Out on river grounds.
- **Rourkela Ruptala 40 MLD — not Mahanadi basin.** On the Koel River,
  Brahmani basin. (CPCB 2021 also listed a Koel Nagar 8 MLD plant for
  Rourkela; it does not appear in any 2026 MPR table — gone, unremarked.)
- **Talcher Mandapal 2 MLD — not Mahanadi basin.** CPCB 2021 (WSP,
  operational, to the Brahmani); the Odisha MPRs list it as a 2 MLD grey-water
  WWTP, not an STP. Brahmani basin either way — out.
- **Jagdalpur Balikota 25 MLD — not Mahanadi basin.** CG MPR Jul 2026
  operational table #12 (25 MLD, utilised 15.6 MLD). Jagdalpur is on the
  Indravati River, Godavari basin — out on river grounds. It is the only
  operational plant dropped from the CG state total (458.3 → 433.3 MLD
  in-basin).
- **Ambikapur STPs 1–3 (2 + 14 + 16 = 32 MLD) — not Mahanadi basin.**
  Ambikapur is on the Rihand River, Sone/Ganga basin. CG MPR Jul 2026 UC
  table #8–#10, work orders issued 23/07/2025 — out on river grounds.
- **Dantewada 2.8 MLD (proposed, state budget) — not Mahanadi basin.**
  Dantewada is on the Indravati (Godavari basin). CG MPR Jul 2026 proposed
  table #2 — out on river grounds. (It is one of the four state-budget
  10.7 MLD plants; the other three are in.)
- **Paradeep — no confirmed STP.** NIUA 2018: the Paradeep Port Trust had
  two STPs since 1981–82, "abandoned for more than a decade", and was
  "currently building two STPs of 2 MLD and 2.5 MLD capacities respectively,
  construction work for which is supposed to be over by August 2018", plus
  one more 2 MLD plant at planning stage; four industrial establishments had
  STPs inside their complexes (5,815 KLD combined). No later source confirms
  any of them was completed, and the Odisha MPRs (2026) do not list Paradeep
  among the five sewered cities — it is FSTP-only by state policy. **No row**:
  an eight-year-old "building" claim with no completion evidence. If the
  MPR or OWSSB ever lists a Paradeep STP, add it then.
- **Subarnapur (Sonepur) — no STP and no plan.** NIUA 2018: "Subarnapur, has
  neither any plan for STPs nor for SeTP." The town sits at the Mahanadi–Tel
  confluence. Gap, not a row.
- **Boudh, Athmallik and the other Mahanadi-bank towns in Odisha — no STP.**
  The Odisha MPR Jul 2026 states the only sewered cities are Bhubaneswar,
  Cuttack, Sambalpur, Rourkela and Puri; the other 110 ULBs are FSTP-only by
  policy. No Mahanadi-bank town besides Cuttack and Sambalpur has a plant.
- **Raipur's six decentralised STPs (25.4 MLD, BHEL, Rs 64+ crore, 2017) —
  unmatched, no rows.** BHEL won a Raipur Development Authority order in Nov
  2017 for six decentralised SBR STPs totalling 25.4 MLD. They do not appear
  in any Chhattisgarh MPR table (which lists only the four 206 MLD plants for
  Raipur plus Nava Raipur's five). Whether they were built, and where, is
  unpublished — they may be small neighbourhood plants, or they may overlap
  the Nava Raipur zones. Creating rows would risk double-counting. Recorded
  here and in `stp_budgets_NOTES.md` only.
- **Risali, Durg (city) operational plants — none.** Durg's only plants are
  the two proposed AMRUT zones. Risali is listed by the MPR only as using
  nearby STPs for septage co-treatment.
